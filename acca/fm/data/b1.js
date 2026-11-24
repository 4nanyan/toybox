// ACCA FM part B1: The economy and government policy. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).b1 = {
  lessons: {
    b1a: {
      cap: "Macroeconomic policy",
      tldr: "Governments aim for growth, low inflation, full employment and a sound balance of payments, using fiscal, monetary and exchange rate policy.",
      icon: "globe",
      points: [
        { h: "Four main targets", t: "Most governments aim for **sustained economic growth**, **low and stable inflation**, **full employment** and **balance of payments equilibrium** (no lasting deficit on trade with the rest of the world)." },
        { h: "Fiscal policy", t: "**Fiscal policy** uses government spending, taxation and borrowing. Spending more or taxing less is **expansionary**: it raises demand. Spending less or taxing more is **contractionary**." },
        { h: "The budget balance", t: "When spending exceeds tax revenue the government runs a **budget deficit** and must borrow, for example by issuing bonds. A surplus lets it repay debt." },
        { h: "Monetary policy", t: "**Monetary policy** works on the money supply and the price of money. Central banks set a **policy interest rate**, buy or sell government securities (open market operations) and may buy bonds on a large scale (quantitative easing)." },
        { h: "Interest rates", t: "Higher interest rates make borrowing dearer and saving more attractive, so spending and investment fall and inflation eases. Lower rates do the opposite. Many central banks target an inflation rate." },
        { h: "Exchange rate policy", t: "A currency may **float**, be **fixed** or be **managed** within a band: to hold it up, the central bank **buys its own currency** with its reserves or raises rates. A weaker currency makes exports cheaper abroad and imports dearer." },
        { h: "Targets can clash", t: "Pushing unemployment down can raise wage and price inflation; raising interest rates to curb inflation can slow growth and strengthen the currency, hurting exporters." },
        { h: "Real and nominal", t: "The **Fisher formula** links them: (1 + nominal rate) = (1 + real rate) x (1 + inflation). A nominal rate of 6% with inflation of 4% is a real rate of about 1.9%, not exactly 2%." }
      ],
      visual: {
        kind: "compare", title: "Policies and how they work",
        cols: ["Tools", "To cool the economy"],
        rows: [
          { h: "Fiscal policy", cells: ["Spending, taxation, borrowing", "Cut spending or raise taxes"] },
          { h: "Monetary policy", cells: ["Money supply, open market operations", "Sell securities, slow money growth"] },
          { h: "Interest rate policy", cells: ["The central bank's policy rate", "Raise the policy rate"] },
          { h: "Exchange rate policy", cells: ["Float, fix or manage the currency", "Allow the currency to rise"] },
          { h: "Supply-side policy", cells: ["Training, tax incentives, deregulation", "Raises capacity over the long run"] }
        ]
      },
      terms: [
        { t: "Fiscal policy", d: "Government decisions on spending, taxation and borrowing, used to influence demand in the economy." },
        { t: "Monetary policy", d: "Action by the central bank on the money supply and interest rates to influence demand and inflation." },
        { t: "Budget deficit", d: "The amount by which government spending exceeds tax revenue in a year, financed by borrowing." },
        { t: "Balance of payments", d: "The record of a country's transactions with the rest of the world, including trade in goods and services." },
        { t: "Floating exchange rate", d: "An exchange rate set by supply and demand in the foreign exchange market, without a government target." },
        { t: "Fisher formula", d: "The link between interest rates and inflation: (1 + nominal rate) = (1 + real rate) x (1 + inflation rate)." }
      ],
      example: {
        scenario: "The central bank of a country sets its policy rate at 5.5%. Inflation is expected to be 2.0% over the next year. What real rate of interest does this give savers?",
        steps: [
          "Fisher formula: (1 + i) = (1 + r)(1 + h), where i is the nominal rate and h is inflation.",
          "1 + r = 1.055 ÷ 1.020 = 1.0343.",
          "Real rate r = 0.0343, or 3.43%.",
          "The shortcut 5.5% - 2.0% = 3.5% is close, but the formula gives the exact answer."
        ],
        answer: "Savers earn a real return of about 3.43% a year: the policy rate is above inflation, which restrains spending."
      },
      traps: [
        { wrong: "Monetary policy is about taxation.", right: "Taxation is fiscal policy; monetary policy works on money and interest rates." },
        { wrong: "A weaker currency helps importers.", right: "It makes imports dearer; it helps exporters, whose goods become cheaper abroad." },
        { wrong: "All four targets can always be met together.", right: "They often clash, so governments trade one off against another." },
        { wrong: "Real rate = nominal rate - inflation, exactly.", right: "That is an approximation; the Fisher formula divides (1 + i) by (1 + h)." }
      ],
      check: {
        q: "Which of these is a tool of fiscal policy?",
        options: ["The central bank's policy rate", "The rate of income tax", "The exchange rate band"],
        answer: 1,
        why: "Fiscal policy is government spending, taxation and borrowing; interest rates and the exchange rate belong to monetary and exchange rate policy."
      }
    },
    b1b: {
      cap: "Policy and business",
      tldr: "Interest rates, taxes, public spending and exchange rates change a business's demand, costs, cost of finance and the value of its projects.",
      icon: "building",
      points: [
        { h: "Demand", t: "Tax rises, spending cuts and higher interest rates reduce what households and firms spend, so **sales fall**, most of all for goods bought on credit or with income elastic demand." },
        { h: "Cost of finance", t: "Higher interest rates raise the cost of **floating-rate debt** at once and the cost of new borrowing. Investors also want higher returns, so the **cost of capital** rises and fewer projects have a positive NPV." },
        { h: "Taxation", t: "**Corporation tax** and tax allowances change after-tax cash flows, so they change project NPVs and the choice between debt and equity, since interest is tax deductible." },
        { h: "Exchange rates", t: "A **stronger home currency** makes exports dearer abroad, imports cheaper and foreign earnings worth less at home. A weaker one does the reverse." },
        { h: "Inflation", t: "High or uncertain inflation makes **forecasting harder**, raises costs and nominal interest rates, and erodes the real value of fixed-rate debt and of money owed by customers." },
        { h: "Planning for policy", t: "Managers build expected policy changes into forecasts, use **sensitivity analysis** for the uncertain ones, and may fix interest or exchange rates in advance to limit the damage." }
      ],
      visual: {
        kind: "flow", title: "A rise in interest rates works through a business",
        steps: [
          { h: "Policy rate rises", t: "The central bank raises its rate to curb inflation" },
          { h: "Borrowing costs rise", t: "Floating-rate interest and new loans cost more" },
          { h: "Demand falls", t: "Customers spend less, especially on credit" },
          { h: "Currency strengthens", t: "Foreign funds flow in; exports become dearer abroad" },
          { h: "Fewer projects", t: "A higher cost of capital cuts NPVs; investment is delayed" }
        ]
      },
      terms: [
        { t: "Floating-rate debt", d: "Borrowing whose interest rate moves with a market or base rate, so its cost changes when rates change." },
        { t: "Cost of capital", d: "The return a company's investors require, used as the discount rate for its projects." },
        { t: "Contractionary policy", d: "Government or central bank action that reduces demand, such as higher taxes or interest rates." },
        { t: "Expansionary policy", d: "Government or central bank action that raises demand, such as tax cuts, more spending or lower interest rates." }
      ],
      example: {
        scenario: "Brannavell Co has a $6,000,000 loan at the bank's base rate plus 2.5%. Base rate is 3.0% and the central bank raises it to 3.75%. Brannavell's export sales of 900,000 Varnish crowns (VC) a year are converted at a rate that moves from 1.50 VC per $1 to 1.60 VC per $1.",
        steps: [
          "Interest before = $6,000,000 x 5.5% = $330,000; after = $6,000,000 x 6.25% = $375,000.",
          "Extra interest a year = $375,000 - $330,000 = $45,000 (or $6,000,000 x 0.75%).",
          "Export receipts before = 900,000 ÷ 1.50 = $600,000; after = 900,000 ÷ 1.60 = $562,500.",
          "Export receipts fall by $37,500 a year: the dollar has strengthened against the crown."
        ],
        answer: "The two policy effects together cut Brannavell's annual profit before tax by $82,500, before any change in demand."
      },
      traps: [
        { wrong: "A rate rise affects only companies that borrow.", right: "It also cuts customers' spending, strengthens the currency and raises the cost of capital." },
        { wrong: "More foreign currency per $1 means a weaker dollar.", right: "If $1 buys more of the foreign currency, the dollar has strengthened." },
        { wrong: "Inflation always hurts borrowers.", right: "Unexpected inflation cuts the real burden of fixed-rate debt, so it helps borrowers at lenders' expense." },
        { wrong: "Policy changes can be ignored in plans.", right: "Expected changes belong in the forecasts; uncertain ones in sensitivity analysis." }
      ],
      check: {
        q: "Interest rates rise. What happens to the annual interest on a floating-rate loan?",
        options: ["It rises", "It falls", "It stays the same"],
        answer: 0,
        why: "Floating-rate interest is set by reference to a market or base rate, so it rises when rates rise."
      }
    },
    b1c: {
      cap: "Rules that shape plans",
      tldr: "Competition law, state aid, green policies and governance rules limit what a business may do and change the costs and benefits of its plans.",
      icon: "law",
      points: [
        { h: "Competition policy", t: "Competition authorities act against **anti-competitive agreements** (such as price fixing), **abuse of a dominant position** (such as pricing below cost to drive out rivals) and **mergers** that would weaken competition." },
        { h: "Mergers and planning", t: "A company planning growth by takeover must allow for the deal being **investigated, delayed, blocked** or allowed only if it sells parts of the business." },
        { h: "Government help", t: "Governments help businesses with **grants**, cheap or guaranteed **loans**, **tax reliefs** and special zones, often to create jobs in poorer regions or support small firms and research." },
        { h: "Help has conditions", t: "Aid usually comes with conditions, such as jobs created or a location kept for some years; missing them can mean **repaying** the aid. Include both the aid and its conditions in appraisals." },
        { h: "Green policies", t: "Governments use **carbon taxes**, **emissions trading** (cap and trade), regulations and **subsidies for clean energy**. They raise the cost of polluting and reward cleaner processes." },
        { h: "Sustainability and value", t: "Customers, lenders and investors increasingly favour sustainable businesses. Green rules can **strand** polluting assets early but open markets for cleaner products." },
        { h: "Corporate governance", t: "Codes and listing rules for listed companies require things such as **independent non-executive directors**, a split between chair and chief executive, and audit and remuneration committees." },
        { h: "Cost and benefit", t: "Governance rules cost money and limit managers' freedom, but they **reduce agency problems** and build investor confidence, which can lower the cost of capital." }
      ],
      visual: {
        kind: "forces", title: "Rules around a company's plans",
        centre: { h: "The business plan", t: "Growth, investment and financing decisions" },
        around: [
          { h: "Competition policy", t: "Limits mergers, cartels and abuse of dominance" },
          { h: "Government help", t: "Grants, cheap loans and tax reliefs, with conditions" },
          { h: "Green policies", t: "Carbon taxes, permits, rules and clean subsidies" },
          { h: "Governance rules", t: "Boards, committees and disclosure for listed firms" }
        ]
      },
      terms: [
        { t: "Competition policy", d: "Laws and authorities that stop businesses from weakening competition through agreements, abuse of dominance or mergers." },
        { t: "Dominant position", d: "A firm's market power strong enough to act largely without regard to its competitors and customers." },
        { t: "Carbon tax", d: "A tax charged on each tonne of carbon dioxide (or equivalent) a business emits." },
        { t: "Emissions trading", d: "A cap and trade scheme: firms need permits to emit, receive or buy a limited number, and may sell spare permits." },
        { t: "Non-executive director", d: "A board member who is not an employee and brings independent judgement to the board's decisions." }
      ],
      example: {
        scenario: "Carrowby Co is appraising a factory in a development zone at a discount rate of 10%. Without help the project has an NPV of -$180,000. The government offers a grant of $250,000, paid one year after the start, provided 60 jobs are kept for five years.",
        steps: [
          "Present value of the grant = $250,000 x 0.909 (the 10%, year 1 factor from the present value tables) = $227,250.",
          "NPV with the grant = -$180,000 + $227,250 = $47,250.",
          "The grant turns a negative NPV positive, so it changes the decision.",
          "Check the condition: if Carrowby may cut jobs within five years, it risks repaying the grant, which would make the NPV negative again."
        ],
        answer: "Accept the project with the grant, as long as Carrowby is confident it can keep the 60 jobs for five years."
      },
      traps: [
        { wrong: "Competition authorities only act after harm is done.", right: "They also review proposed mergers before they happen and can block them." },
        { wrong: "A grant is free money.", right: "Most aid has conditions, and breaking them can mean repaying it." },
        { wrong: "Green policies matter only to energy firms.", right: "Carbon prices and rules raise costs across supply chains and change customer demand." },
        { wrong: "Governance rules are pure cost.", right: "They can lower the cost of capital by reducing agency risk for investors." }
      ],
      check: {
        q: "Two rivals agree to charge customers the same high price. Which kind of policy deals with this?",
        options: ["Competition policy", "Fiscal policy", "Green policy"],
        answer: 0,
        why: "Price fixing is an anti-competitive agreement, which competition law forbids."
      }
    }
  },
  questions: [
    // b1a: targets of macroeconomic policy and the policies that pursue them
    {
      id: "b1a-01", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT usually one of the main targets of a government's macroeconomic policy?",
      options: [
        "Low and stable inflation",
        "Sustained growth in national output",
        "Rising prices on the stock market",
        "A low level of unemployment"
      ],
      answer: 2,
      wrong: { 0: "Price stability is a central target, often given to the central bank as an inflation target.", 1: "Economic growth is one of the main targets.", 3: "Full employment, or low unemployment, is one of the main targets." },
      why: "The usual targets are economic growth, low inflation, full employment and balance of payments equilibrium. Share prices may reflect how the economy is doing, but they are not a policy target.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-02", o: "b1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are tools of fiscal policy?",
      options: [
        "The central bank's policy interest rate",
        "The level of government spending on roads and hospitals",
        "The purchase of government bonds by the central bank",
        "The rate of sales tax charged on goods",
        "The band within which the currency may move"
      ],
      answer: [1, 3],
      wrong: { 0: "The policy rate is set by the central bank as part of monetary policy.", 2: "Bond purchases by the central bank are open market operations or quantitative easing: monetary policy.", 4: "A currency band is exchange rate policy." },
      why: "Fiscal policy is the government's decisions on spending, taxation and borrowing. Public spending and sales tax rates are both fiscal tools.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-03", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "The government and central bank of Larrovia have announced the following measures. Classify each as fiscal or monetary policy.",
      rows: [
        "Raising the standard rate of sales tax",
        "The central bank buying government bonds from banks",
        "Reducing the tax allowances on new machinery",
        "The central bank raising its policy interest rate"
      ],
      cols: ["Fiscal policy", "Monetary policy"],
      answer: [0, 1, 0, 1],
      why: "Taxes and tax allowances are fiscal tools, set by the government. Buying bonds (open market operations or quantitative easing) and setting the policy rate are monetary tools, used by the central bank.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-04", o: "b1a", type: "num", marks: 2, diff: 2,
      stem: "The central bank of Ostrevia has set its policy rate at 6.5% a year. Inflation is expected to be 2.5% a year. Using the Fisher formula, what real rate of interest does the policy rate give? Give your answer as a percentage to two decimal places.",
      answer: { value: 3.9, dp: 2, unit: "%" },
      steps: [
        "Fisher formula: (1 + i) = (1 + r)(1 + h).",
        "1 + r = 1.065 ÷ 1.025 = 1.03902.",
        "Real rate r = 3.902%, which is 3.90% to two decimal places."
      ],
      why: "The Fisher formula on the formulae sheet links nominal and real rates. Subtracting inflation (6.5% - 2.5% = 4.00%) is only an approximation and overstates the real rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-05", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "The economy of Pellmarsh is in recession, with unemployment rising and inflation well below the central bank's target. Which of the following policies is most likely to reduce unemployment?",
      options: [
        "Raising the rate of income tax",
        "Cutting the central bank's policy rate",
        "Reducing government spending on infrastructure",
        "Selling government bonds to the banks"
      ],
      answer: 1,
      wrong: { 0: "Higher income tax leaves households less to spend, so demand and jobs fall further.", 2: "Lower public spending reduces demand: a contractionary fiscal policy.", 3: "Selling bonds takes money out of the banking system and pushes interest rates up, which is contractionary." },
      why: "A cut in the policy rate makes borrowing cheaper and saving less attractive, so spending and investment rise, raising output and employment. With inflation below target, there is room to do so.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-06", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "When a government's spending exceeds its tax revenue, the gap is a budget deficit, which it finances by ________. Which words correctly complete this sentence?",
      options: [
        "running a surplus on foreign trade in goods",
        "raising interest rates",
        "borrowing, for example by issuing bonds",
        "cutting the money supply"
      ],
      answer: 2,
      wrong: { 0: "A trade surplus concerns exports and imports, not the government's own finances.", 1: "Interest rates are a monetary tool; they do not fund the deficit.", 3: "Cutting the money supply is a monetary measure; it does not pay for the deficit." },
      why: "A budget deficit is the amount by which spending exceeds revenue. The government covers it by borrowing, mostly by issuing government bonds and bills.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-07", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a rise in a central bank's policy interest rate. (1) It tends to make the country's currency stronger. (2) It tends to increase consumer spending. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: dearer borrowing and better returns on saving reduce consumer spending.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: higher interest rates attract foreign funds, raising demand for the currency." },
      why: "Higher rates attract funds from abroad, so demand for the currency rises and it strengthens. They also make credit dearer and saving more rewarding, so spending falls; that is why rate rises curb inflation.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-08", o: "b1a", type: "num", marks: 2, diff: 1,
      stem: "The consumer price index of Venbury stood at 214.0 at the end of last year and at 222.6 at the end of this year. What was the rate of inflation this year? Give your answer as a percentage to two decimal places.",
      answer: { value: 4.02, dp: 2, unit: "%" },
      steps: [
        "Inflation = (222.6 - 214.0) ÷ 214.0 x 100.",
        "= 8.6 ÷ 214.0 x 100 = 4.019%.",
        "To two decimal places: 4.02%."
      ],
      why: "The inflation rate is the percentage change in the price index over the year, measured against the starting value.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-09", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Inflation in Tarrowmere has risen well above target because consumer demand is growing faster than the economy can supply. The government wants to bring inflation down without changing taxes. Which policy is it most likely to rely on?",
      options: [
        "A cut in the central bank's policy interest rate",
        "A rise in public spending on housing",
        "Allowing the currency to weaken",
        "A rise in the central bank's policy rate"
      ],
      answer: 3,
      wrong: { 0: "A rate cut would add to demand and push inflation higher.", 1: "More public spending adds to demand: an expansionary fiscal policy.", 2: "A weaker currency makes imports dearer, which adds to inflation." },
      why: "Demand-pull inflation is tackled by reducing demand. A higher policy rate makes borrowing dearer, cuts spending and tends to strengthen the currency, making imports cheaper.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-10", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Draymoor has a persistent deficit on the current account of its balance of payments, because its imports exceed its exports. Which movement in its currency would help to reduce the deficit, other things being equal?",
      options: [
        "A fall in the value of its currency",
        "A rise in the value of its currency",
        "Fixing its currency at today's value",
        "A fall in the price of foreign currencies"
      ],
      answer: 0,
      wrong: { 1: "A stronger currency makes exports dearer abroad and imports cheaper, so the deficit widens.", 2: "Holding the rate where it is does nothing to change the balance between exports and imports.", 3: "A fall in the price of foreign currencies is the same as a rise in Draymoor's currency, which widens the deficit." },
      why: "A depreciation makes Draymoor's exports cheaper for foreign buyers and imports dearer at home, so export volumes rise and import volumes fall.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-11", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about supply-side policies true or false?",
      rows: [
        "They aim to raise the productive capacity of the economy.",
        "Cutting income tax to encourage people to work more can be a supply-side policy.",
        "Raising the central bank's policy rate is a supply-side policy.",
        "They usually take effect within a few months."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Supply-side policies (training, incentives to work and invest, deregulation) raise what the economy can produce. Interest rates are demand-side monetary policy. Supply-side measures work slowly, over years.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-12", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Why may a government find that pushing unemployment down conflicts with keeping inflation low?",
      options: [
        "Lower unemployment always reduces the government's tax revenue",
        "Strong demand for labour pushes up wages and then prices",
        "Lower unemployment always weakens the currency",
        "Employers cut prices when they hire more staff"
      ],
      answer: 1,
      wrong: { 0: "Lower unemployment raises tax revenue, as more people earn and spend.", 2: "There is no such automatic link; the currency depends on many factors.", 3: "Hiring more staff raises costs; it gives no reason to cut prices." },
      why: "As unemployment falls, firms compete for scarce workers and wages rise. Higher wages raise costs and spending, which pushes prices up: the targets of full employment and low inflation clash.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-13", o: "b1a", type: "num", marks: 2, diff: 2,
      stem: "Investors in Halvenor want a real return of 3% a year on government bonds. Inflation is expected to be 4% a year. Using the Fisher formula, what nominal interest rate must the bonds offer? Give your answer as a percentage to two decimal places.",
      answer: { value: 7.12, dp: 2, unit: "%" },
      steps: [
        "Fisher formula: (1 + i) = (1 + r)(1 + h).",
        "1 + i = 1.03 x 1.04 = 1.0712.",
        "Nominal rate i = 7.12%."
      ],
      why: "The nominal rate must compensate for inflation as well as give the real return. Multiplying (1 + r) by (1 + h) gives 7.12%; adding them gives only 7%.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-14", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "The central bank of Morvany keeps its currency within a band against the currencies of its main trading partners. The currency is falling towards the bottom of the band. What is the central bank most likely to do?",
      options: [
        "Sell its own currency in exchange for foreign currency",
        "Buy its own currency using its foreign currency reserves",
        "Cut its policy interest rate",
        "Buy government bonds from the banks"
      ],
      answer: 1,
      wrong: { 0: "Selling its own currency adds to the supply of it and pushes it down further: the action to stop it rising above the band.", 2: "A rate cut makes deposits in the currency less attractive, so it would weaken further.", 3: "Buying bonds adds money to the banking system and tends to lower interest rates, which weakens the currency." },
      why: "Under a managed rate the central bank buys its own currency with its reserves when it nears the floor of the band. The extra demand holds the price up; raising interest rates would help in the same direction.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-15", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Under a floating exchange rate system, the value of a currency is set by ________. Which words correctly complete this sentence?",
      options: [
        "a target chosen by the central bank",
        "the government's annual budget",
        "supply and demand in the foreign exchange market",
        "an agreement between the governments of trading partners"
      ],
      answer: 2,
      wrong: { 0: "A central bank target describes a fixed or managed rate, not a floating one.", 1: "The budget is fiscal policy; it may influence the rate but does not set it.", 3: "An agreed rate between countries is a fixed exchange rate system." },
      why: "A floating rate moves freely with supply and demand. A fixed rate is held at a target, and a managed rate is kept within a band by the central bank buying and selling currency.",
      rev: ["solve", "fact"]
    },
    // b1b: how government economic policy affects a business
    {
      id: "b1b-01", o: "b1b", type: "num", marks: 2, diff: 1,
      stem: "Ferrisdale Co has a $4,000,000 bank loan at base rate plus 2%. The central bank raises base rate from 3.50% to 4.25%. By how much will Ferrisdale's annual interest cost rise? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Interest rate before = 3.50% + 2% = 5.50%; after = 4.25% + 2% = 6.25%.",
        "Rise in rate = 0.75 percentage points.",
        "Extra interest = $4,000,000 x 0.75% = $30,000 a year."
      ],
      why: "Floating-rate debt reprices when base rate changes, so a rise in the policy rate feeds straight into the company's interest cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-02", o: "b1b", type: "num", marks: 2, diff: 2,
      stem: "Quenmarta Co sells goods abroad for 600,000 Merran dinars (MD) a year, invoiced in dinars. The exchange rate moves from MD1.50 = $1 to MD1.60 = $1. By how much will Quenmarta's annual receipts in dollars fall? Give your answer to the nearest $.",
      answer: { value: 25000, dp: 0, unit: "$" },
      steps: [
        "Receipts before = MD600,000 ÷ 1.50 = $400,000.",
        "Receipts after = MD600,000 ÷ 1.60 = $375,000.",
        "Fall = $400,000 - $375,000 = $25,000."
      ],
      why: "When $1 buys more dinars, the dollar has strengthened, so each dinar earned converts into fewer dollars. Divide the foreign currency by the number of dinars per $1.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-03", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Harrowind Co buys most of its raw materials from abroad, priced in a foreign currency, and sells only at home. What is the most likely effect on Harrowind of a rise in the value of its home currency?",
      options: [
        "Its materials will cost less in home currency",
        "Its materials will cost more in home currency",
        "Its home sales will rise because exports fall",
        "It will be unaffected, as it does not export"
      ],
      answer: 0,
      wrong: { 1: "A stronger home currency buys more foreign currency, so imports become cheaper, not dearer.", 2: "Harrowind sells at home; it may in fact face more competition from cheaper imports.", 3: "It imports, so the price of its materials in home currency changes with the exchange rate." },
      why: "A stronger home currency buys more units of foreign currency, so the home-currency cost of imported materials falls, raising Harrowind's margins.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-04", o: "b1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely effects on a typical company of a rise in the central bank's policy interest rate?",
      options: [
        "Lower demand for goods that customers buy on credit",
        "A weaker home currency, helping exporters",
        "A higher cost of capital, so fewer projects have a positive NPV",
        "Lower returns required by the company's investors",
        "Lower interest charges on its overdraft"
      ],
      answer: [0, 2],
      wrong: { 1: "Higher rates usually strengthen the currency, which hurts exporters.", 3: "Investors require higher returns when rates rise, not lower.", 4: "Overdraft interest is usually linked to base rate, so it rises." },
      why: "Dearer credit reduces spending, especially on goods bought on credit. Higher rates also raise the returns investors want, so the discount rate rises and NPVs fall.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-05", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "The government of Brevonia cuts the rate of corporation tax from 25% to 20%. Which is the most likely effect on companies' investment decisions?",
      options: [
        "Pre-tax cash flows of projects rise",
        "The tax saving on debt interest increases",
        "After-tax cash flows of projects rise",
        "Capital allowances become worth more"
      ],
      answer: 2,
      wrong: { 0: "The tax rate does not change pre-tax cash flows; it changes the tax paid on them.", 1: "A lower tax rate makes the tax saving on interest smaller, not larger.", 3: "Each $1 of allowance saves tax at the rate, so allowances are worth less at 20%." },
      why: "Projects are appraised on after-tax cash flows. A lower tax rate leaves more of each project's profit with the company, so NPVs rise and more projects may be accepted.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-06", o: "b1b", type: "num", marks: 2, diff: 1,
      stem: "Vostrelle Co expects profit before tax of $2,400,000 next year. The government raises the rate of corporation tax from 20% to 25%. By how much will Vostrelle's profit after tax fall? Give your answer to the nearest $.",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: [
        "Profit after tax at 20% = $2,400,000 x 0.80 = $1,920,000.",
        "Profit after tax at 25% = $2,400,000 x 0.75 = $1,800,000.",
        "Fall = $1,920,000 - $1,800,000 = $120,000 (5% of $2,400,000)."
      ],
      why: "Fiscal policy changes the share of profit the company keeps: each percentage point of tax on $2,400,000 of profit costs $24,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-07", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Lenmore Co sells family cars, most of them bought with car loans. Show whether each policy change is likely to raise or reduce its sales.",
      rows: [
        "Income tax rates are raised",
        "The central bank cuts its policy rate",
        "The sales tax on new cars is cut",
        "Banks must hold more reserves, so they lend less"
      ],
      cols: ["Raise sales", "Reduce sales"],
      answer: [1, 0, 0, 1],
      why: "Higher income tax cuts disposable income. Lower rates make car loans cheaper. A lower sales tax cuts the price paid. Tighter reserve rules reduce the credit available to buyers.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-08", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) High and uncertain inflation makes it harder for a company to forecast its costs and prices. (2) Unexpected inflation reduces the real cost to a company of its fixed-rate debt. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: fixed repayments are worth less in real terms when prices rise faster than expected.", 1: "Statement 1 is also correct: uncertainty about inflation makes forecasts less reliable.", 3: "Both statements are correct." },
      why: "Uncertain inflation makes forecasts of costs, prices and interest rates less reliable. Fixed interest and repayments lose real value when inflation is higher than expected, which benefits the borrower.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-09", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Priya, finance director of Zandorell Co, plans to borrow $20m next month for a ten-year project. She expects the central bank to raise interest rates several times over the next two years. Which is the most suitable response?",
      options: [
        "Borrow at a floating rate linked to base rate",
        "Borrow at a fixed rate for the life of the project",
        "Fund the project with a bank overdraft",
        "Delay borrowing until rates have risen"
      ],
      answer: 1,
      wrong: { 0: "A floating rate would rise with each increase in base rate.", 2: "An overdraft is short-term, repayable on demand and floating-rate: unsuitable for a ten-year project.", 3: "Waiting means borrowing at the higher rates she expects." },
      why: "If rates are expected to rise, fixing the rate now locks in today's cost for the life of the project and makes interest payments certain.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-10", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "A government that raises taxes and cuts its spending to reduce its budget deficit is following a ________ fiscal policy, which is likely to reduce demand for many companies' products. Which word correctly completes this sentence?",
      options: ["expansionary", "monetary", "supply-side", "contractionary"],
      answer: 3,
      wrong: { 0: "An expansionary policy raises demand: lower taxes or more spending.", 1: "Taxes and spending are fiscal tools, not monetary ones.", 2: "Supply-side policies aim to raise productive capacity, not to cut demand." },
      why: "Higher taxes and lower public spending take demand out of the economy: a contractionary (tight) fiscal policy. Companies selling to households and the public sector see sales fall.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-11", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a likely effect on a company of a fall in the value of its home currency?",
      options: [
        "Its exports become cheaper for buyers in other countries",
        "Its imported materials become dearer",
        "Its foreign currency loans cost more to repay",
        "Its foreign profits convert into less home currency"
      ],
      answer: 3,
      wrong: { 0: "A weaker home currency makes exports cheaper in foreign currency: a likely effect.", 1: "Each unit of foreign currency costs more home currency, so imports are dearer: a likely effect.", 2: "Repaying foreign currency needs more home currency: a likely effect." },
      why: "When the home currency weakens, each unit of foreign currency is worth more at home, so foreign profits convert into more home currency, not less.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-12", o: "b1b", type: "num", marks: 2, diff: 2,
      stem: "Orbelinx Co sells a product abroad at a price of 100 Varnesian pesos (CP), set when the exchange rate was CP2.50 = $1. The rate has moved to CP2.20 = $1. What dollar price must Orbelinx now charge to keep the price at CP100? Give your answer in $ to two decimal places.",
      answer: { value: 45.45, dp: 2, unit: "$" },
      steps: [
        "Old dollar price = CP100 ÷ 2.50 = $40.00.",
        "New dollar price = CP100 ÷ 2.20 = $45.4545.",
        "To two decimal places: $45.45."
      ],
      why: "The dollar has weakened: $1 now buys fewer pesos. Orbelinx can raise its dollar price to $45.45 without raising the peso price, so the weaker dollar improves its margin.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-13", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "The government of Arnsley has said it will review the tax allowances on investment in new plant, but has not said when or how. Otterlune Co was about to order new machinery. What is the most likely effect of the announcement on Otterlune's plans?",
      options: [
        "It may delay the order until the new rules are clear",
        "It will cut its discount rate to allow for the risk",
        "It will order more machinery to use the old rules",
        "It will ignore the review until the rules change"
      ],
      answer: 0,
      wrong: { 1: "Extra uncertainty would make Otterlune more cautious, not justify a lower discount rate.", 2: "Otterlune does not know whether the review will make allowances more or less generous.", 3: "Ignoring a possible change in tax cash flows would leave the appraisal incomplete." },
      why: "Policy uncertainty makes the after-tax cash flows of a project less certain. Companies often postpone investment, or test it with sensitivity analysis, until the policy is settled.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-14", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the effects of government policy on business true or false?",
      rows: [
        "A cut in interest rates can lower the discount rate a company uses, so more projects may be accepted.",
        "Higher public spending benefits only companies that sell to the government.",
        "A strong home currency makes exporters' goods more competitive abroad.",
        "A higher sales tax tends to cut demand most for goods with elastic demand."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Lower rates reduce investors' required returns. Public spending raises incomes, which spread through the economy. A strong currency makes exports dearer abroad. Buyers of elastic goods respond most to a price rise.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-15", o: "b1b", type: "mc", marks: 2, diff: 3,
      stem: "Tavrinor Co, a builder of new homes, sells mainly to buyers who need mortgages. The government announces higher taxes on property purchases at the same time as the central bank raises interest rates. Which is the most likely combined effect on Tavrinor?",
      options: [
        "Higher demand, as buyers rush to buy before prices rise",
        "No change, as fiscal and monetary effects cancel out",
        "Higher demand, as a stronger currency attracts buyers",
        "Lower demand, as both measures raise the cost of buying"
      ],
      answer: 3,
      wrong: { 0: "Any rush would be brief; both measures raise the cost of buying a home.", 1: "Both measures are contractionary, so they add together rather than cancel.", 2: "A stronger currency does not make homes cheaper for buyers who need mortgages." },
      why: "The property tax raises the price of buying and higher interest rates raise mortgage costs. Both are contractionary for Tavrinor's market, so demand for new homes is likely to fall.",
      rev: ["solve", "fact"]
    },
    // b1c: competition policy, government help, green policies and governance rules
    {
      id: "b1c-01", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "The two largest suppliers of glass bottles in Rendavia plan to merge, which would give them 45% of the market. What is the competition authority most likely to do?",
      options: [
        "Approve it, as a merger is a matter for shareholders",
        "Investigate it, and possibly block it or set conditions",
        "Set the prices the merged company may charge its customers",
        "Order the merged company to pay a fine"
      ],
      answer: 1,
      wrong: { 0: "A merger creating a large market share is exactly what merger control reviews, whatever shareholders decide.", 2: "Competition authorities assess whether the merger weakens competition; they do not set the merged firm's prices.", 3: "Fines punish breaches such as cartels; a proposed merger is reviewed, not fined." },
      why: "Merger control lets the authority examine a deal that may weaken competition. It may clear it, block it, or clear it on conditions such as selling part of the business.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-02", o: "b1c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are forms of government help for business?",
      options: [
        "A grant towards new machinery for firms in a region of high unemployment",
        "A fine on companies that fix prices together",
        "A tax charged on each tonne of carbon emitted",
        "A government guarantee on bank loans to small businesses",
        "A rule that listed companies have an audit committee"
      ],
      answer: [0, 3],
      wrong: { 1: "A fine for price fixing is competition policy, a penalty rather than help.", 2: "A carbon tax is a green policy that raises costs.", 4: "An audit committee rule is corporate governance regulation." },
      why: "Grants and loan guarantees are both ways the state supports business: the grant cuts the cost of investment, and the guarantee lets small firms borrow more easily or more cheaply.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-03", o: "b1c", type: "num", marks: 2, diff: 2,
      stem: "Kelzimar Co is appraising a project at a cost of capital of 10%. Without help, its NPV is -$140,000. The government offers a grant of $200,000, to be received two years after the project starts. Using the 10% discount factor for year 2 from the present value tables (0.826), what is the project's NPV with the grant? Give your answer to the nearest $.",
      answer: { value: 25200, dp: 0, unit: "$" },
      steps: [
        "10% discount factor for year 2 = 0.826.",
        "Present value of the grant = $200,000 x 0.826 = $165,200.",
        "NPV = -$140,000 + $165,200 = $25,200."
      ],
      why: "Government help is a cash flow of the project and is discounted like any other. Here the grant turns the NPV positive, so it changes the decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-04", o: "b1c", type: "num", marks: 2, diff: 1,
      stem: "Ulvenza Co emits 12,000 tonnes of carbon dioxide a year and pays a carbon tax of $35 a tonne. A new filter would cut its emissions by 40%. How much carbon tax would the filter save each year? Give your answer to the nearest $.",
      answer: { value: 168000, dp: 0, unit: "$" },
      steps: [
        "Emissions saved = 12,000 x 40% = 4,800 tonnes.",
        "Tax saved = 4,800 x $35 = $168,000 a year."
      ],
      why: "A carbon tax puts a price on each tonne emitted, so cutting emissions saves cash that belongs in the appraisal of the filter.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-05", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Under an emissions trading (cap and trade) scheme, what can a company do if it cuts its emissions below the level its permits allow?",
      options: [
        "Claim a grant equal to the emissions saved",
        "Pay a lower rate of corporation tax",
        "Sell its spare permits to other companies",
        "Return the permits for a cash refund from the state"
      ],
      answer: 2,
      wrong: { 0: "The scheme rewards cuts through the value of spare permits, not through grants.", 1: "Emissions trading is separate from corporation tax.", 3: "Permits are traded between firms in the market; the state does not buy them back." },
      why: "The total of permits is capped. A firm that emits less than its permits allow can sell the spare ones, so cutting emissions earns cash and polluting has a cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-06", o: "b1c", type: "match", marks: 2, diff: 2,
      stem: "Match each practice to the part of competition law that deals with it.",
      rows: [
        "Rival builders agree to divide the country into regions and not compete",
        "A dominant supplier refuses to supply shops that stock a rival brand",
        "Two leading airlines plan to combine their businesses",
        "A dominant firm prices below cost to drive a new rival out"
      ],
      cols: ["Anti-competitive agreements", "Abuse of a dominant position", "Merger control"],
      answer: [0, 1, 2, 1],
      why: "Sharing out markets is an agreement between rivals. Refusing to supply and pricing below cost to exclude rivals are abuses by a dominant firm. A combination of two businesses is reviewed under merger control.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-07", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a typical requirement of corporate governance codes for listed companies?",
      options: [
        "The chief executive sets the directors' pay",
        "The board is made up only of executive directors employed by the company",
        "The roles of chair and chief executive are held by different people",
        "The chief executive appoints the external auditor"
      ],
      answer: 2,
      wrong: { 0: "Codes give pay decisions to a remuneration committee of independent non-executive directors.", 1: "Codes require independent non-executive directors on the board.", 3: "Auditors are appointed by shareholders, usually on the audit committee's recommendation." },
      why: "Splitting the roles of chair and chief executive stops one person dominating the board, a core principle of governance codes aimed at reducing agency problems.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-08", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A competition authority can fine companies that agree with their rivals to fix prices. (2) Government grants are normally given without any conditions. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: grants usually require jobs, a location or spending to be kept for a period.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: price fixing is an anti-competitive agreement, which competition law punishes with fines." },
      why: "Price fixing between rivals is an anti-competitive agreement, and authorities can fine the companies involved. Grants usually carry conditions, and breaking them can mean repaying the money.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-09", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a green policy that a government might use to cut carbon emissions?",
      options: [
        "A tax on each tonne of carbon emitted",
        "Tradeable permits to emit carbon",
        "Subsidies for renewable energy",
        "A cut in the tax on petrol and diesel"
      ],
      answer: 3,
      wrong: { 0: "A carbon tax puts a price on emissions: a green policy.", 1: "Tradeable permits cap emissions: a green policy.", 2: "Subsidies make clean energy cheaper: a green policy." },
      why: "Cutting fuel tax makes burning fossil fuels cheaper, so it would raise emissions. The other three raise the cost of polluting or lower the cost of clean alternatives.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-10", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Lucas, finance director of Fenmoral Co, learns that a new factory would qualify for lower tax in a development zone if it employs at least 200 people for six years. How should he treat this in the factory's appraisal?",
      options: [
        "Ignore it, as tax reliefs are not cash flows of the project",
        "Include the tax saving only after the six years",
        "Treat it as a cut in the cost of capital",
        "Include it, testing the effect of missing the job target"
      ],
      answer: 3,
      wrong: { 0: "Lower tax payments are real cash savings, so they belong in the appraisal.", 1: "The relief saves tax during the six years; it is not delayed until afterwards.", 2: "A tax saving changes the cash flows, not the return investors require." },
      why: "Government help is a relevant cash flow. Because it depends on keeping 200 jobs, the appraisal should also test what happens if the condition is missed and the relief is lost or repaid.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-11", o: "b1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about green and sustainability policies true or false?",
      rows: [
        "Stricter emission limits may force a company to replace plant earlier than planned.",
        "A carbon tax makes polluting processes cheaper than cleaner ones.",
        "Concern about sustainability among customers and investors can raise demand for greener products.",
        "Green policies affect only companies that produce energy."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "New limits can make old plant unusable before the end of its life. A carbon tax raises the cost of polluting. Customers and investors increasingly reward sustainability, and carbon costs pass along supply chains to all sectors.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-12", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "Listing rules that require a company to have an audit committee of independent non-executive directors are an example of ________. Which words correctly complete this sentence?",
      options: [
        "competition policy",
        "corporate governance regulation",
        "fiscal policy",
        "a green policy"
      ],
      answer: 1,
      wrong: { 0: "Competition policy deals with cartels, dominance and mergers.", 2: "Fiscal policy is government spending, taxation and borrowing.", 3: "Green policies deal with emissions and the environment." },
      why: "Corporate governance rules set how listed companies are directed and controlled, for example with board committees, so that managers act in shareholders' interests.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-13", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Marisquel Co plans to grow by taking over its largest competitor. Why must its plans allow for competition policy?",
      options: [
        "The deal may be delayed, blocked or allowed only if parts are sold",
        "The competition authority will decide the price that Marisquel must pay",
        "Competition law forbids all takeovers of competitors",
        "Marisquel's shareholders cannot approve a takeover by law"
      ],
      answer: 0,
      wrong: { 1: "The price is agreed between the companies and their shareholders, not set by the authority.", 2: "Many takeovers of competitors are cleared; only those that weaken competition are blocked.", 3: "Shareholders can approve takeovers; the authority's review is in addition." },
      why: "A merger that may weaken competition can be investigated, which takes time and may end with the deal blocked or cleared on conditions. Marisquel's timetable, costs and expected gains must allow for this.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-14", o: "b1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely effects on a listed company of stricter corporate governance regulation?",
      options: [
        "Extra costs, such as fees for independent directors and more reporting",
        "The end of all agency costs between managers and shareholders",
        "A guaranteed rise in profit",
        "Greater investor confidence, which may lower its cost of capital",
        "More freedom for directors to set their own pay"
      ],
      answer: [0, 3],
      wrong: { 1: "Governance reduces agency problems but cannot remove them completely.", 2: "Governance rules do not guarantee higher profit; they add costs.", 4: "Codes give pay decisions to an independent remuneration committee, which reduces directors' freedom." },
      why: "Governance rules add costs and limit managers' freedom, but better monitoring reduces the agency risk investors bear, so they may accept a lower return.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-15", o: "b1c", type: "num", marks: 2, diff: 1,
      stem: "To support small businesses, the government of Carvenia offers Dunmarrow Co a five-year loan of $1,000,000 at 2% a year. Dunmarrow's bank would charge 7% a year for the same loan. How much interest will Dunmarrow save each year by taking the government loan? Give your answer to the nearest $.",
      answer: { value: 50000, dp: 0, unit: "$" },
      steps: [
        "Interest at the bank's rate = $1,000,000 x 7% = $70,000.",
        "Interest on the government loan = $1,000,000 x 2% = $20,000.",
        "Saving = $70,000 - $20,000 = $50,000 a year."
      ],
      why: "A cheap loan is a form of government help: its value to the business is the interest saved against the market rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-16", o: "b1a", type: "mr", marks: 2, diff: 2,
      stem: "The central bank of Ardenia has an inflation target of 2% a year, and inflation has stayed between 1.5% and 2.5% for six years. The finance minister says this stability is worth protecting even though some voters want faster growth. Which TWO of the following are reasons why governments aim for low and stable inflation?",
      options: [
        "Firms can plan, price and invest with more confidence",
        "The real value of savings and fixed incomes is less eroded",
        "It guarantees that unemployment stays low",
        "It weakens the currency, which helps exporters"
      ],
      answer: [0, 1],
      wrong: { 2: "Low inflation does not guarantee full employment; policies that hold inflation down can even raise unemployment for a time.", 3: "Low inflation tends to keep a currency's value up, not weaken it; and helping exporters is not why inflation is targeted." },
      why: "High or unpredictable inflation makes future costs and prices uncertain, discourages investment, erodes savings and fixed incomes and makes exports less competitive. Low, stable inflation removes these costs, which is why it is a main target of policy.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-17", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Inflation in Corvania has risen to 7%. In response the central bank raises its policy rate from 3% to 4.5%, and the government raises sales tax and cuts its spending on new roads. Corvania's currency floats freely. Which of the following is the most likely result of these policies over the next year?",
      options: [
        "A weaker currency, making Corvania's exports cheaper abroad",
        "Cheaper borrowing for businesses that want to invest",
        "Slower growth in consumer spending and in national output",
        "Faster growth in demand and in prices"
      ],
      answer: 2,
      wrong: { 0: "Higher interest rates attract foreign funds and tend to strengthen a floating currency.", 1: "A higher policy rate makes borrowing dearer, not cheaper.", 3: "Both policies are contractionary: they cut demand, which slows inflation rather than raising it." },
      why: "A higher interest rate (tight monetary policy) and higher taxes with lower spending (tight fiscal policy) both reduce demand. Spending, output and inflation slow: the price of curbing inflation is slower growth.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-16", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Tessaly Co makes machine tools in its home country and sells 60% of its output abroad. It is financed partly by a floating-rate bank loan. Its government has just raised interest rates sharply, and the home currency has strengthened by 10%. For each statement, is it a likely effect of these changes on Tessaly?",
      rows: [
        "The interest it pays on its floating-rate loan rises",
        "Its exports become dearer to foreign buyers in their own currencies",
        "Projects it appraises face a higher cost of capital",
        "Customers at home who buy on finance may delay orders"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 0],
      why: "Higher rates raise floating-rate interest, the cost of capital and the cost of buying on credit at home. A stronger home currency makes exports dearer abroad. Every statement is a likely effect, so a business must plan for all of them together.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b1-01", area: "b", o: ["b1a", "b1b", "b1c"],
      scenario: "Corvane Co makes kitchen appliances in Sellandia and sells them at home and abroad. It has a $10,000,000 bank loan at base rate plus 2.5%; base rate is 3.0%. About a third of its sales are exports invoiced in Daralian marks (DM), and the exchange rate is DM2.00 = $1. Inflation in Sellandia has risen to 6%, well above the central bank's target of 2%. Economists expect the central bank to raise base rate to 4.0%. The government also plans a carbon tax of $40 a tonne from next year; Corvane's factory emits 5,000 tonnes a year.",
      table: { caption: "Corvane Co: key figures", head: ["Item", "Amount"], rows: [["Bank loan", "$10,000,000"], ["Interest rate", "Base rate + 2.5%"], ["Base rate now / expected", "3.0% / 4.0%"], ["Annual export sales", "DM8,000,000"], ["Exchange rate now", "DM2.00 = $1"], ["Annual emissions", "5,000 tonnes"]] },
      items: [
        {
          id: "mtq-b1-01-1", type: "num", marks: 2, diff: 1,
          stem: "If base rate rises to 4.0% as economists expect, by how much will Corvane's annual interest cost rise? Give your answer to the nearest $.",
          answer: { value: 100000, dp: 0, unit: "$" },
          steps: [
            "Rate before = 3.0% + 2.5% = 5.5%; after = 4.0% + 2.5% = 6.5%.",
            "Extra interest = $10,000,000 x 1.0% = $100,000 a year."
          ],
          why: "The loan is at a floating rate, so the full rise in base rate passes through to Corvane's interest cost.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Why is the central bank expected to raise base rate?",
          options: [
            "To weaken the currency and so help the country's exporters",
            "To cut government borrowing costs",
            "To reduce demand and bring inflation back towards 2%",
            "To raise tax revenue from savers"
          ],
          answer: 2,
          wrong: { 0: "A rate rise tends to strengthen the currency, not weaken it.", 1: "Higher rates raise the cost of government borrowing.", 3: "Interest rates are a monetary tool; raising tax revenue is fiscal policy." },
          why: "Inflation of 6% is well above the 2% target. Higher rates make borrowing dearer and saving more attractive, which cuts spending and eases price pressure.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "If the rate rise strengthens Sellandia's currency to DM2.20 = $1, what will Corvane's annual export sales be worth in dollars?",
          options: ["$4,000,000", "$3,636,364", "$17,600,000", "$4,400,000"],
          answer: 1,
          wrong: { 0: "This converts at the old rate of DM2.00.", 2: "This multiplies by the exchange rate instead of dividing.", 3: "This raises the old dollar value by 10%, as if a stronger dollar raised receipts." },
          why: "DM8,000,000 ÷ 2.20 = $3,636,364. Each dollar now costs more marks, so the same mark sales convert into fewer dollars.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b1-01-4", type: "num", marks: 2, diff: 1,
          stem: "What will the planned carbon tax cost Corvane each year if its emissions do not change? Give your answer to the nearest $.",
          answer: { value: 200000, dp: 0, unit: "$" },
          steps: [
            "Carbon tax = 5,000 tonnes x $40 = $200,000 a year."
          ],
          why: "A carbon tax charges a set amount for each tonne emitted, so the cost is emissions times the rate.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Corvane's position true or false?",
          rows: [
            "The carbon tax is an example of fiscal policy used for a green aim.",
            "The rate rise is likely to raise demand for Corvane's appliances at home.",
            "Fixing the rate on its loan now would protect Corvane from the expected rise.",
            "At today's loan rate of 5.5% and inflation of 6%, the real cost of Corvane's loan is negative."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "A carbon tax is a tax, a fiscal tool, used for an environmental aim. Higher rates cut demand for goods often bought on credit. A fixed rate locks in today's cost. By the Fisher formula, 1.055 ÷ 1.06 = 0.9953, a real rate of about -0.47%.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
