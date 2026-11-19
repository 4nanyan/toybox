// ACCA BT part A4: macroeconomic factors. Original content written for this app (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).a4 = {
  lessons: {
    a4a: {
      points: [
        "Macroeconomics looks at the whole economy: total output, the general price level, total employment and trade with the rest of the world.",
        "Governments usually pursue four main objectives: **economic growth**, **low and stable inflation**, **full employment** (low unemployment) and **a sustainable balance of payments** (no persistent large deficit on the current account).",
        "**Economic growth** means a rise in real GDP over time: output measured at constant prices, so that price rises are stripped out. Growth raises living standards and tax revenue.",
        "**Low and stable inflation** is usually defined by a target (often about 2% a year). A small positive rate is preferred to zero because it leaves a margin of safety against deflation.",
        "**Full employment** does not mean zero unemployment: some people are always between jobs (frictional unemployment), so the aim is the lowest rate that does not push up inflation.",
        "Objectives can **conflict**. Faster growth and lower unemployment raise demand, which can push up inflation (the short-run trade-off shown by the Phillips curve) and draw in imports, worsening the current account.",
        "Cutting demand to reduce inflation or a current account deficit usually slows growth and raises unemployment in the short run.",
        "The **instruments** used to pursue the objectives are fiscal policy (spending and tax), monetary policy (interest rates and money supply), exchange rate policy and supply-side policy (raising productive capacity, e.g. training, deregulation, lower taxes on enterprise).",
        "Demand-side policies (fiscal and monetary) change total spending in the short run; supply-side policies change what the economy can produce in the long run."
      ],
      terms: [
        { t: "Gross domestic product (GDP)", d: "The total value of goods and services produced within a country in a period." },
        { t: "Real GDP", d: "GDP measured at constant prices, so that changes show changes in output rather than in prices." },
        { t: "Phillips curve", d: "The observed short-run relationship in which lower unemployment goes with higher inflation." },
        { t: "Supply-side policy", d: "Policy that raises the productive capacity of the economy, such as training, competition and incentives to work and invest." }
      ],
      example: {
        scenario: "The government of a made-up country cuts income tax to bring down unemployment of 8%. Two years later unemployment is 4%, inflation has risen from 2% to 5% and imports have grown faster than exports.",
        steps: ["The tax cut raised disposable income and spending, so firms hired more workers.", "As spending approached the economy's capacity, prices rose faster.", "Part of the extra spending went on imported goods."],
        answer: "Progress on employment and growth came at the cost of the inflation and balance of payments objectives: a typical policy conflict."
      },
      traps: [
        "Thinking a growth figure in money terms proves output has grown: nominal GDP can rise purely because prices rose.",
        "Treating interest rates or tax rates as objectives: they are instruments used to reach the objectives.",
        "Assuming full employment means nobody is unemployed: frictional unemployment always remains."
      ]
    },
    a4b: {
      points: [
        "The **business cycle** (trade cycle) is the regular pattern of rises and falls in economic activity around the long-run growth trend.",
        "A common order of phases is **recession**, **depression**, **recovery** and **boom**, after which the cycle turns down again.",
        "**Recession**: output, spending and confidence fall. A common working definition is two consecutive quarters of falling real GDP. Firms see falling sales, spare capacity, stock build-ups, late payment by customers and more business failures.",
        "**Depression**: a deep and prolonged trough with high unemployment, very low business confidence, low investment and many failures.",
        "**Recovery**: output starts to rise, confidence returns, firms restock, bring idle capacity back into use and begin hiring again.",
        "**Boom**: demand is high and capacity is stretched. Shortages of skilled labour and materials push up wages and prices, so inflation rises; profits are high but costs climb.",
        "Businesses selling luxuries, durables and capital goods are hit hardest in a recession; sellers of basic necessities and discount ranges are hit least and may even gain.",
        "Investment swings more than consumption because firms invest to meet the growth in demand, not its level (the **accelerator** principle): a slowdown in the growth of sales can cut investment sharply.",
        "**Automatic stabilisers** soften the cycle without new decisions: in a recession tax receipts fall and benefit payments rise, supporting demand; in a boom the opposite happens."
      ],
      terms: [
        { t: "Business cycle", d: "The recurring pattern of expansion and contraction in economic activity over time." },
        { t: "Recession", d: "A phase of falling output, commonly taken as two consecutive quarters of falling real GDP." },
        { t: "Accelerator", d: "The idea that investment depends on the rate of change of demand, so it moves more than demand does." },
        { t: "Automatic stabilisers", d: "Taxes and benefits that change with the cycle by themselves and so dampen swings in demand." }
      ],
      example: {
        scenario: "A made-up kitchen maker sells high-end fitted kitchens. Real GDP has fallen for two quarters, unemployment is rising and customers are cancelling orders.",
        steps: ["Two quarters of falling real GDP point to recession.", "Fitted kitchens are a costly, postponable purchase, so demand falls more than average.", "The firm faces spare capacity and a risk of bad debts from trade customers."],
        answer: "The firm should conserve cash, tighten credit control and avoid large new investment until signs of recovery appear."
      },
      traps: [
        "Placing rising inflation and labour shortages in recovery: these are signs of a boom, when capacity is stretched.",
        "Thinking every business suffers equally in a recession: sellers of necessities and low-price ranges are far less affected.",
        "Confusing recession and depression: a depression is a deeper, longer trough."
      ]
    },
    a4c: {
      points: [
        "**Fiscal policy** is the government's use of public spending, taxation and borrowing to influence the economy.",
        "A **budget deficit** arises when government spending in a year exceeds its revenue; the gap is met by borrowing. A **budget surplus** is the reverse. The national debt is the total built up from past deficits.",
        "**Expansionary** fiscal policy (higher spending or lower taxes) raises total demand, output and employment. **Contractionary** policy (lower spending or higher taxes) restrains demand and inflation.",
        "**The multiplier**: an injection of spending raises national income by more than the injection, because each round of spending becomes someone else's income. Multiplier = 1 / (1 - MPC), or 1 / (total marginal propensity to withdraw: save + tax + import).",
        "The larger the leakages (saving, tax, imports) from each round, the smaller the multiplier.",
        "**Direct taxes** are levied on income and wealth and paid by the person taxed (income tax, corporation tax, capital gains tax, inheritance tax). **Indirect taxes** are levied on spending and collected through sellers (VAT, excise duties on fuel, alcohol and tobacco).",
        "A **progressive** tax takes a rising proportion of income as income rises (income tax with higher-rate bands). A **proportional** tax takes the same proportion at every income. A **regressive** tax takes a falling proportion as income rises, so it bears hardest on low earners (a flat charge per person; indirect taxes on basics are regressive in effect).",
        "Heavy government borrowing may push up interest rates and reduce private investment: this is called **crowding out**.",
        "For business: tax changes alter disposable income and so demand, indirect tax rises can be passed on as higher prices (cutting sales volume) or absorbed (cutting margins), and government contracts are a major source of demand for some sectors."
      ],
      terms: [
        { t: "Budget deficit", d: "The amount by which government spending exceeds government revenue in a year." },
        { t: "Marginal propensity to consume (MPC)", d: "The share of each extra unit of income that is spent." },
        { t: "Multiplier", d: "The ratio of the final change in national income to the initial change in spending that caused it." },
        { t: "Crowding out", d: "The fall in private spending caused when government borrowing raises interest rates or takes up funds." }
      ],
      example: {
        scenario: "A government spends an extra $10 billion on roads. Households spend 0.8 of each extra unit of income.",
        steps: ["Multiplier = 1 / (1 - 0.8) = 1 / 0.2 = 5.", "Final rise in national income = $10 billion x 5 = $50 billion."],
        answer: "National income rises by $50 billion, five times the injection."
      },
      traps: [
        "Calling VAT a direct tax because the business pays it over: it is an indirect tax on spending, borne mostly by the customer.",
        "Thinking a regressive tax means lower earners pay a larger amount: it means they pay a larger proportion of their income.",
        "Confusing the deficit (one year's shortfall) with the national debt (the total stock of borrowing)."
      ]
    },
    a4d: {
      points: [
        "**Monetary policy** controls the money supply and the price of money (interest rates). In most economies it is run by the **central bank**, often independent of government and given an inflation target.",
        "The central bank sets a short-term official (base) interest rate, which feeds through to the rates banks charge and pay.",
        "**Higher interest rates** make borrowing dearer and saving more rewarding, cut consumer spending (especially on credit-financed goods and housing), reduce business investment, tend to make the currency **appreciate** (foreign funds flow in) and so reduce inflation. Lower rates work the other way.",
        "Firms with variable-rate debt face higher interest costs when rates rise; sellers of houses, cars and durables see demand fall.",
        "**Open market operations**: buying government bonds puts money into the banking system (expansionary); selling bonds takes money out (contractionary).",
        "**Quantitative easing (QE)**: the central bank creates new money electronically to buy financial assets, mainly government bonds. It is used when interest rates are already close to zero, to lower long-term interest rates and raise the money supply and spending.",
        "Other central bank roles: issuing notes and coins, banker to the government, lender of last resort to commercial banks, managing foreign currency reserves and supervising the stability of the financial system.",
        "Monetary policy works with time lags (often a year or more), so decisions are based on forecasts of inflation, not today's figure.",
        "An independent central bank is thought more **credible**: it can raise rates when needed without short-term political pressure, so inflation expectations stay low."
      ],
      terms: [
        { t: "Central bank", d: "The institution that issues a country's currency and conducts its monetary policy." },
        { t: "Base rate", d: "The official short-term interest rate set by the central bank." },
        { t: "Quantitative easing", d: "Central bank purchases of financial assets with newly created money to raise the money supply." },
        { t: "Lender of last resort", d: "The central bank's role of lending to banks that cannot obtain funds elsewhere, to prevent a banking collapse." }
      ],
      example: {
        scenario: "Inflation is forecast at 4% against a 2% target. The central bank raises its base rate from 3% to 4%.",
        steps: ["Mortgage and loan repayments rise, leaving households less to spend.", "Firms delay investment financed by borrowing.", "Higher returns attract foreign funds, so the currency appreciates and import prices fall."],
        answer: "Demand and import prices both ease, pulling inflation back towards the target over the following year or two."
      },
      traps: [
        "Thinking QE means the government prints money to pay its bills directly: the central bank buys existing financial assets from the markets.",
        "Thinking higher interest rates weaken a currency: other things equal, they attract foreign funds and strengthen it.",
        "Confusing monetary policy (central bank, interest rates) with fiscal policy (government, tax and spending)."
      ]
    },
    a4e: {
      points: [
        "**Inflation** is a sustained rise in the general price level, usually measured by the annual change in a consumer price index.",
        "**Demand-pull inflation**: total demand grows faster than the economy's capacity to produce, so prices are bid up (typical of a boom).",
        "**Cost-push inflation**: rising costs of production, such as wages, energy, raw materials or dearer imports after a currency fall, push prices up even without excess demand.",
        "**Expectations** keep inflation going: workers expecting higher prices demand higher wages, and firms raise prices to match (a wage-price spiral).",
        "Costs of inflation: **menu costs** (changing prices and price lists), **shoe-leather costs** (time spent managing cash), uncertainty that discourages investment, loss of international competitiveness, and redistribution: savers, lenders and those on fixed incomes lose while borrowers gain.",
        "**Deflation** is a sustained fall in the general price level. Consumers may delay purchases expecting lower prices, the real burden of debt rises and firms cut output. **Disinflation** is only a fall in the rate of inflation.",
        "**Stagflation** is high inflation together with stagnant output and high unemployment, often caused by a cost shock such as a sharp rise in oil prices.",
        "Unemployment rate = unemployed people seeking work / labour force (employed + unemployed) x 100.",
        "Kinds of unemployment: **frictional** (between jobs, searching), **structural** (skills or location no longer match jobs after an industry declines or technology changes; technological unemployment is one form), **cyclical** or demand-deficient (too little demand in a recession) and **seasonal** (work that depends on the time of year).",
        "Remedies follow the cause: better job information for frictional; retraining and help to relocate for structural; raising demand (fiscal or monetary) for cyclical. Costs of unemployment: lost output, lower tax revenue, higher benefit spending, and social costs such as poverty and loss of skills."
      ],
      terms: [
        { t: "Demand-pull inflation", d: "Inflation caused by total demand exceeding the economy's capacity to supply." },
        { t: "Cost-push inflation", d: "Inflation caused by rising costs of production passed on in prices." },
        { t: "Stagflation", d: "A combination of high inflation with low growth and high unemployment." },
        { t: "Structural unemployment", d: "Unemployment caused by a lasting mismatch between workers' skills or location and the jobs available." }
      ],
      example: {
        scenario: "A made-up town's shipyard closes after orders move overseas. Its welders cannot find work locally, while software firms in a distant city cannot fill vacancies.",
        steps: ["The jobs lost are not coming back when the economy picks up.", "The workers' skills and location do not match the vacancies."],
        answer: "This is structural unemployment; retraining and help with relocation fit it better than a general boost to demand."
      },
      traps: [
        "Treating disinflation as deflation: prices still rise during disinflation, only more slowly.",
        "Thinking borrowers lose from unexpected inflation: the real value of what they owe falls, so they gain.",
        "Dividing the unemployed by the whole population: the rate uses the labour force only."
      ]
    },
    a4f: {
      points: [
        "The **balance of payments** records all transactions between residents of a country and the rest of the world over a period. Under the international (IMF) framework it has three parts: the current account, the capital account and the financial account. Some older texts call the investment flows the capital account; questions here use the three-part framework.",
        "**Current account**: trade in goods (visible trade), trade in services (invisible trade, e.g. tourism, banking, insurance, shipping), primary income (wages, interest, profits and dividends from abroad) and secondary income (current transfers such as foreign aid and money sent home by workers).",
        "**Capital account**: capital transfers (such as debt forgiveness) and the purchase or sale of non-produced, non-financial assets (such as land for an embassy). It is usually small.",
        "**Financial account**: flows of investment, including foreign direct investment (buying or building factories and companies abroad), portfolio investment (shares and bonds), loans and deposits, and changes in official reserves.",
        "Overall the accounts balance (apart from errors and omissions): a current account deficit must be matched by a net surplus on the capital and financial accounts, meaning the country borrows or sells assets to pay for it.",
        "A **floating** exchange rate is set by supply of and demand for the currency in the foreign exchange market. A **fixed** rate is held by the central bank buying or selling the currency from its reserves and setting interest rates; a **managed float** mixes the two.",
        "Fixed rates give certainty for trade and pricing but tie up reserves and interest rate policy; floating rates adjust by themselves to trade imbalances but create exchange risk for business.",
        "**Appreciation** (home currency buys more foreign currency): exports become dearer to foreign buyers and imports cheaper at home. Exporters lose competitiveness; importers and firms buying foreign materials gain; inflation pressure eases.",
        "**Depreciation**: exports become cheaper abroad and imports dearer at home. Exporters gain competitiveness; importers face higher costs; imported cost-push inflation may follow.",
        "Conversion: amount in currency B = amount in currency A x (units of B per unit of A). If 1 euro = 1.25 dollars, a $50,000 invoice costs 50,000 / 1.25 = 40,000 euros."
      ],
      terms: [
        { t: "Current account", d: "The part of the balance of payments recording trade in goods and services, income flows and current transfers." },
        { t: "Financial account", d: "The part of the balance of payments recording flows of direct, portfolio and other investment and of reserves." },
        { t: "Appreciation", d: "A rise in the value of a currency against other currencies under a floating rate." },
        { t: "Depreciation", d: "A fall in the value of a currency against other currencies under a floating rate." }
      ],
      example: {
        scenario: "A made-up exporter sells machines priced at 100,000 euros each to a buyer in the USA. The euro rises from $1.10 to $1.20.",
        steps: ["Before: the buyer pays 100,000 x 1.10 = $110,000.", "After: the buyer pays 100,000 x 1.20 = $120,000.", "The same machine is now dearer to the American buyer."],
        answer: "The euro's appreciation makes the exporter less competitive unless it cuts its euro price and accepts a lower margin."
      },
      traps: [
        "Putting foreign direct investment in the current account: it is a financial account flow; only the dividends and profits it earns later are current account income.",
        "Thinking a strong currency always helps business: it hurts exporters and firms competing with imports.",
        "Thinking a current account deficit means the balance of payments does not balance: the financial account finances it."
      ]
    },
    a4g: {
      points: [
        "**Absolute advantage**: a country can produce a good using fewer resources than another. **Comparative advantage**: a country can produce a good at a lower **opportunity cost** (less of other goods given up) than another.",
        "If each country specialises in the goods where it has a comparative advantage and trades, total world output rises, even if one country has an absolute advantage in everything.",
        "Benefits of free trade: higher total output, lower prices and wider choice for consumers, economies of scale from larger markets, and more competition that spurs efficiency.",
        "**Protectionism** restricts imports to shield domestic producers. Arguments for it: protecting infant industries, protecting jobs in declining industries, preventing **dumping** (selling exports below cost or below the home price), national security, and correcting a trade deficit.",
        "**Tariff**: a tax on imports that raises their price. **Quota**: a physical limit on the quantity imported. **Embargo**: a total ban on trade in a good or with a country. Other barriers: subsidies to home producers and non-tariff barriers such as complex standards, licensing and customs red tape.",
        "Costs of protection: higher prices and less choice for consumers, dearer imported inputs for firms, less pressure to be efficient, and the risk of retaliation by other countries.",
        "**Free trade area**: members remove barriers between themselves but each keeps its own tariffs on non-members (rules of origin stop goods being routed through the lowest-tariff member).",
        "**Customs union**: a free trade area plus a **common external tariff** on goods from outside.",
        "**Single (common) market**: a customs union plus free movement of labour and capital and common rules and standards. An **economic union** goes further with common economic policies and possibly a single currency.",
        "The **World Trade Organization (WTO)** promotes freer trade through negotiated agreements and settles trade disputes between members."
      ],
      terms: [
        { t: "Comparative advantage", d: "The ability to produce a good at a lower opportunity cost than another producer." },
        { t: "Tariff", d: "A tax charged on imported goods." },
        { t: "Quota", d: "A limit on the quantity of a good that may be imported in a period." },
        { t: "Customs union", d: "A group of countries with free trade between them and a common external tariff." }
      ],
      example: {
        scenario: "In made-up Country North one worker-day makes 12 shirts or 4 tables. In Country South one worker-day makes 6 shirts or 3 tables.",
        steps: ["North: 1 table costs 12 / 4 = 3 shirts. South: 1 table costs 6 / 3 = 2 shirts.", "South gives up fewer shirts per table, so it has the comparative advantage in tables.", "North: 1 shirt costs 4 / 12 = 0.33 tables; South: 3 / 6 = 0.5 tables, so North has the comparative advantage in shirts."],
        answer: "North should make shirts and South tables, even though North is better at both in absolute terms."
      },
      traps: [
        "Deciding comparative advantage by who makes more of a good: that is absolute advantage; compare opportunity costs.",
        "Thinking members of a free trade area share one tariff against outsiders: that is a customs union.",
        "Confusing a quota (a limit on quantity) with a tariff (a tax on price)."
      ]
    }
  },

  questions: [
    // a4a: objectives of macroeconomic policy
    { id: "a4a-01", o: "a4a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following lists the four main objectives of macroeconomic policy?",
      options: [
        "Low taxes, high interest rates, rising share prices and a strong currency",
        "A balanced budget, a fixed exchange rate, low interest rates and fast-rising exports",
        "Economic growth, low inflation, full employment and a sustainable balance of payments",
        "Rising wages, low imports, a budget surplus and falling house prices"
      ],
      answer: 2,
      wrong: {
        0: "Tax and interest rates are policy instruments, and share prices are not a usual target.",
        1: "A balanced budget and a fixed exchange rate are ways of running policy, not the four core aims.",
        3: "These may be side effects, but none is one of the four standard objectives."
      },
      why: "Governments aim for growth in real output, low and stable inflation, full employment and a balance of payments position that can be sustained.",
      rev: ["solve", "fact"] },
    { id: "a4a-02", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "A government cuts income tax to reduce unemployment quickly. As spending approaches the economy's full capacity, which objective is most likely to be put at risk?",
      options: [
        "Full employment",
        "Low and stable inflation",
        "Economic growth"
      ],
      answer: 1,
      wrong: {
        0: "Higher spending raises demand for labour, so employment improves rather than suffers.",
        2: "Extra spending raises output in the short run, which helps growth."
      },
      why: "When demand rises close to capacity, firms cannot raise output fast enough and prices are bid up. This is the short-run conflict between employment and inflation.",
      rev: ["solve", "fact"] },
    { id: "a4a-03", o: "a4a", type: "mc", marks: 1, diff: 1,
      stem: "Economic growth, as a policy objective, is best measured by which of the following?",
      options: [
        "A rise in GDP at current prices",
        "A rise in real GDP over time",
        "A rise in the value of exports",
        "A rise in average share prices"
      ],
      answer: 1,
      wrong: {
        0: "GDP at current prices can rise only because prices have risen, with no extra output.",
        2: "Exports are one part of demand, not total output.",
        3: "Share prices reflect investor views and can move without any change in output."
      },
      why: "Growth means more output. Real GDP is measured at constant prices, so its rise shows a rise in the volume of goods and services produced.",
      rev: ["solve", "fact"] },
    { id: "a4a-04", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Why do most governments and central banks aim for a low positive rate of inflation rather than zero?",
      options: [
        "A small positive rate gives a margin of safety against deflation",
        "Positive inflation raises the real value of household savings",
        "Zero inflation would make the balance of payments impossible to balance",
        "Inflation reduces the menu costs that firms face when changing prices"
      ],
      answer: 0,
      wrong: {
        1: "Inflation reduces the real value of savings; it does not raise it.",
        2: "The balance of payments balances by definition, whatever the inflation rate.",
        3: "Inflation creates menu costs; it does not reduce them."
      },
      why: "Aiming at zero risks slipping into deflation, which can lead people to delay spending and raises the real burden of debt. A low positive target, such as 2%, avoids this.",
      rev: ["solve", "fact"] },
    { id: "a4a-05", o: "a4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are generally regarded as benefits of sustained economic growth?",
      options: [
        "Higher average living standards",
        "A guaranteed current account surplus",
        "Higher tax revenue without higher tax rates",
        "A lower general price level each year",
        "Less pressure on natural resources"
      ],
      answer: [0, 2],
      wrong: {
        1: "Growth often draws in more imports, which can worsen the current account.",
        3: "Growth does not cause prices to fall; rapid growth can raise inflation.",
        4: "More output usually uses more resources, not fewer."
      },
      why: "More output per person means higher living standards, and higher incomes and spending raise tax receipts at unchanged rates.",
      rev: ["solve", "fact"] },
    { id: "a4a-06", o: "a4a", type: "match", marks: 2, diff: 1,
      stem: "Match each policy objective to the figure a government would watch to judge progress.",
      rows: [
        "Economic growth",
        "Price stability",
        "Full employment",
        "External balance"
      ],
      cols: [
        "Annual change in a consumer price index",
        "Current account balance",
        "Percentage change in real GDP",
        "Unemployment rate"
      ],
      answer: [2, 0, 3, 1],
      why: "Growth is judged by real GDP, price stability by the consumer price index, employment by the unemployment rate and external balance by the current account.",
      rev: ["solve", "fact"] },
    { id: "a4a-07", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "The made-up country of Varnland has a large and growing current account deficit. Its government raises taxes to cut household spending, including spending on imports. Which other objective is most likely to suffer in the short run?",
      options: [
        "Low and stable inflation",
        "A smaller budget deficit",
        "Full employment"
      ],
      answer: 2,
      wrong: {
        0: "Lower demand tends to ease inflation, so this objective is helped.",
        1: "Higher taxes raise revenue, which tends to shrink the deficit, not harm it."
      },
      why: "Cutting total demand reduces imports but also reduces spending on home output, so firms cut production and jobs: a conflict between external balance and employment.",
      rev: ["solve", "fact"] },
    { id: "a4a-08", o: "a4a", type: "mc", marks: 1, diff: 2,
      stem: "Which statement about the objective of full employment is correct?",
      options: [
        "It means every adult of working age has a paid job",
        "It allows for some people being between jobs at any time",
        "It is achieved whenever there are more vacancies than workers",
        "It can only be reached under a fixed exchange rate"
      ],
      answer: 1,
      wrong: {
        0: "Some adults are not in the labour force, and frictional unemployment always exists.",
        2: "Vacancies may exceed job seekers yet skills and location may still not match.",
        3: "Employment does not depend on the exchange rate system."
      },
      why: "Full employment is the lowest unemployment that can be sustained. Frictional unemployment remains because people always take time to move between jobs.",
      rev: ["solve", "fact"] },
    { id: "a4a-09", o: "a4a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is an example of supply-side policy?",
      options: [
        "Cutting the base rate of interest",
        "Raising spending on unemployment benefits",
        "Funding training to raise workers' skills",
        "Buying government bonds with new money"
      ],
      answer: 2,
      wrong: {
        0: "This is monetary policy, which works on demand.",
        1: "This adds to demand; it does not raise productive capacity.",
        3: "This is quantitative easing, a monetary policy measure."
      },
      why: "Supply-side policy raises what the economy can produce, for example by improving the skills and productivity of the workforce.",
      rev: ["solve", "fact"] },
    { id: "a4a-10", o: "a4a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are instruments of macroeconomic policy rather than objectives?",
      options: [
        "Changing the rate of income tax",
        "Low and stable inflation",
        "Steady growth in real output",
        "Changing the official interest rate",
        "Balance of payments equilibrium"
      ],
      answer: [0, 3],
      wrong: {
        1: "Low inflation is an objective that instruments aim to reach.",
        2: "Growth in real output is an objective.",
        4: "A sustainable external position is an objective."
      },
      why: "Tax rates (fiscal policy) and interest rates (monetary policy) are tools the authorities change to pursue the four objectives.",
      rev: ["solve", "fact"] },
    { id: "a4a-11", o: "a4a", type: "num", marks: 2, diff: 2,
      stem: "A country's real GDP was $400 billion last year and $412 billion this year. What is its rate of economic growth, as a percentage to one decimal place?",
      answer: { value: 3.0, dp: 1, unit: "%" },
      steps: [
        "Increase in real GDP = 412 - 400 = $12 billion.",
        "Growth rate = 12 / 400 x 100 = 3.0%."
      ],
      why: "Growth is the percentage change in real GDP. Because the figures are already real, no adjustment for inflation is needed.",
      rev: ["solve", "fact"] },
    { id: "a4a-12", o: "a4a", type: "mc", marks: 2, diff: 3,
      stem: "The short-run Phillips curve suggests which relationship between two policy objectives?",
      options: [
        "Lower unemployment tends to come with higher inflation",
        "Faster growth tends to come with a current account surplus",
        "Lower inflation tends to come with lower unemployment",
        "Higher interest rates tend to come with faster growth"
      ],
      answer: 0,
      wrong: {
        1: "Faster growth usually raises imports, worsening the current account.",
        2: "This is the opposite of the trade-off the curve shows.",
        3: "Interest rates are not part of the Phillips curve, and higher rates usually slow growth."
      },
      why: "The Phillips curve shows an inverse short-run link between unemployment and inflation, so pushing unemployment down tends to raise inflation.",
      rev: ["solve", "fact"] },

    // a4b: the business cycle
    { id: "a4b-01", o: "a4b", type: "mc", marks: 1, diff: 1,
      stem: "Which sequence shows the phases of the business cycle in the usual order, starting from a downturn?",
      options: [
        "Recovery, recession, boom, depression",
        "Boom, recovery, depression, recession",
        "Depression, boom, recession, recovery",
        "Recession, depression, recovery, boom"
      ],
      answer: 3,
      wrong: {
        0: "Recovery follows the trough; it does not come before a recession.",
        1: "Recovery leads into a boom, not away from one.",
        2: "A boom cannot follow straight after a depression without a recovery."
      },
      why: "Activity falls in recession, reaches its lowest point in depression, picks up in recovery and peaks in a boom before turning down again.",
      rev: ["solve", "fact"] },
    { id: "a4b-02", o: "a4b", type: "mc", marks: 1, diff: 1,
      stem: "Which is a common working definition of a recession?",
      options: [
        "Two consecutive quarters of falling real GDP",
        "Any year in which inflation exceeds its target",
        "A quarter in which unemployment rises at all",
        "A year in which the budget is in deficit"
      ],
      answer: 0,
      wrong: {
        1: "High inflation is a different problem from falling output.",
        2: "Unemployment can rise slightly while output still grows.",
        3: "Governments often run deficits in years of growth."
      },
      why: "Recession is about falling output. The widely used rule of thumb is two quarters in a row in which real GDP falls.",
      rev: ["solve", "fact"] },
    { id: "a4b-03", o: "a4b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is most typical of the boom phase of the business cycle?",
      options: [
        "Large stocks of unsold goods",
        "Many firms with idle capacity",
        "Shortages of skilled workers",
        "Falling business confidence"
      ],
      answer: 2,
      wrong: {
        0: "Stocks build up when sales fall, as in recession.",
        1: "Idle capacity marks recession and depression; in a boom capacity is stretched.",
        3: "Confidence is high in a boom and falls as recession arrives."
      },
      why: "In a boom demand is high and the economy is close to capacity, so labour and materials run short and wages and prices rise.",
      rev: ["solve", "fact"] },
    { id: "a4b-04", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "How does a depression differ from a recession?",
      options: [
        "It is a phase in which output grows faster than trend",
        "It is a deeper and longer fall in activity",
        "It is a fall in prices with no change in output",
        "It is a fall in output limited to one industry"
      ],
      answer: 1,
      wrong: {
        0: "Above-trend growth describes a boom.",
        2: "A fall in prices is deflation, which may or may not occur in a depression.",
        3: "Both recession and depression affect the whole economy, not one industry."
      },
      why: "A depression is the trough of the cycle at its worst: a severe, prolonged slump with high unemployment, low investment and many business failures.",
      rev: ["solve", "fact"] },
    { id: "a4b-05", o: "a4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are most likely to be seen during the recovery phase?",
      options: [
        "Firms begin to restock and recruit staff",
        "Severe wage pressure as capacity runs out",
        "A rising number of business failures",
        "Business and consumer confidence improve",
        "Firms cancel investment plans"
      ],
      answer: [0, 3],
      wrong: {
        1: "Capacity running out is a feature of the boom, later in the cycle.",
        2: "Rising failures belong to recession and depression.",
        4: "Investment plans are cancelled when demand is falling, not recovering."
      },
      why: "In recovery output starts to rise from the trough: confidence returns, firms rebuild stocks, use idle capacity and start hiring again.",
      rev: ["solve", "fact"] },
    { id: "a4b-06", o: "a4b", type: "match", marks: 1, diff: 1,
      stem: "Match each phase of the business cycle to the effect it most typically has on firms.",
      rows: [
        "Boom",
        "Recession",
        "Recovery"
      ],
      cols: [
        "Sales fall and bad debts rise",
        "Idle capacity is brought back into use",
        "Capacity is stretched and costs rise"
      ],
      answer: [2, 0, 1],
      why: "Boom stretches capacity and raises costs; recession cuts sales and makes customers pay late or fail; recovery lets firms use capacity left idle in the downturn.",
      rev: ["solve", "fact"] },
    { id: "a4b-07", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Ashgrove Yachts builds luxury sailing boats. Real GDP has fallen for two quarters and unemployment is rising. Which is the most likely effect on Ashgrove?",
      options: [
        "Demand falls more sharply than for most goods",
        "Demand rises as buyers switch from dearer goods",
        "Demand is unchanged because buyers are wealthy",
        "Wage costs rise because of labour shortages"
      ],
      answer: 0,
      wrong: {
        1: "Switching towards a product happens with cheap substitutes, not luxury boats.",
        2: "Even wealthy buyers postpone large luxury purchases when confidence falls.",
        3: "Labour shortages are a boom feature; in recession unemployment rises."
      },
      why: "In recession incomes and confidence fall, and luxuries and postponable purchases are cut first, so a luxury boat builder is among the hardest hit.",
      rev: ["solve", "fact"] },
    { id: "a4b-08", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is an example of an automatic stabiliser during a recession?",
      options: [
        "The government announces a new road-building programme",
        "The central bank decides to cut its base rate",
        "Tax receipts fall and benefit payments rise without new decisions",
        "Firms reduce their prices to clear stocks of unsold goods"
      ],
      answer: 2,
      wrong: {
        0: "A new programme is a discretionary decision, not automatic.",
        1: "A rate cut is a deliberate monetary policy decision.",
        3: "This is a business response, not a feature of the tax and benefit system."
      },
      why: "Automatic stabilisers are built into taxes and benefits: as incomes fall, less tax is paid and more benefits are claimed, which supports demand without any new policy.",
      rev: ["solve", "fact"] },
    { id: "a4b-09", o: "a4b", type: "mc", marks: 1, diff: 2,
      stem: "During a recession, which of the following businesses is likely to be least affected?",
      options: [
        "A dealer in new luxury cars",
        "A builder of holiday homes",
        "A discount food supermarket",
        "A maker of factory machinery"
      ],
      answer: 2,
      wrong: {
        0: "New luxury cars are costly and easy to postpone, so demand falls sharply.",
        1: "Holiday homes are a luxury that buyers delay in hard times.",
        3: "Capital goods suffer most as firms cut investment (the accelerator)."
      },
      why: "Basic food is a necessity, and in a recession shoppers trade down to cheaper stores, so a discount supermarket may hold or gain sales.",
      rev: ["solve", "fact"] },
    { id: "a4b-10", o: "a4b", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are likely effects of a recession on a typical business?",
      options: [
        "More customers paying late or failing to pay",
        "Difficulty recruiting staff at current wages",
        "Spare capacity in plant and equipment",
        "Ease in raising selling prices"
      ],
      answer: [0, 2],
      wrong: {
        1: "Unemployment rises in a recession, so recruiting is easier, not harder.",
        3: "With demand falling, firms find it harder to raise prices."
      },
      why: "Falling demand leaves firms with idle capacity, and customers short of cash pay late or fail, raising bad debts.",
      rev: ["solve", "fact"] },
    { id: "a4b-11", o: "a4b", type: "num", marks: 1, diff: 1,
      stem: "Real GDP was $500 billion in the first quarter and $495 billion in the second quarter. What was the percentage change in real GDP? Give a negative figure for a fall, to one decimal place.",
      answer: { value: -1.0, dp: 1, unit: "%" },
      steps: [
        "Change = 495 - 500 = -$5 billion.",
        "Percentage change = -5 / 500 x 100 = -1.0%."
      ],
      why: "The percentage change is the change divided by the starting value. A fall in a second quarter in a row would meet the common definition of recession.",
      rev: ["solve", "fact"] },
    { id: "a4b-12", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "Why does business investment usually rise and fall more sharply over the cycle than consumer spending?",
      options: [
        "Investment is set by government and changes with each budget",
        "Investment depends on the growth of demand, not its level",
        "Investment is paid for only from retained profits",
        "Investment is mostly in imported goods and services"
      ],
      answer: 1,
      wrong: {
        0: "Most investment is decided by private firms, not set in the budget.",
        2: "Firms also borrow and issue shares to invest.",
        3: "Import content does not explain why investment swings more."
      },
      why: "Under the accelerator principle firms add capacity to meet growth in sales. When growth merely slows, the need for new capacity falls away, so investment can drop sharply.",
      rev: ["solve", "fact"] },

    // a4c: fiscal policy
    { id: "a4c-01", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "Fiscal policy is best described as the use of which of the following?",
      options: [
        "Interest rates and the money supply",
        "Exchange rates and the central bank's official reserves",
        "Government spending, taxation and borrowing",
        "Tariffs, quotas and trade agreements"
      ],
      answer: 2,
      wrong: {
        0: "These are the tools of monetary policy.",
        1: "These belong to exchange rate policy.",
        3: "These are trade policy measures."
      },
      why: "Fiscal policy is the government's budget: what it spends, what it raises in taxes and how much it borrows to cover the gap.",
      rev: ["solve", "fact"] },
    { id: "a4c-02", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "A government has a budget deficit when which of the following is true?",
      options: [
        "Imports exceed exports in a year",
        "Total past borrowing exceeds the value of GDP",
        "Tax rates are cut during the year",
        "Spending exceeds revenue in a year"
      ],
      answer: 3,
      wrong: {
        0: "This describes a trade deficit, part of the balance of payments.",
        1: "Past borrowing is the national debt, not the deficit.",
        2: "A tax cut may cause a deficit but does not define one."
      },
      why: "The budget deficit is the shortfall of government revenue below government spending in a single year, financed by borrowing.",
      rev: ["solve", "fact"] },
    { id: "a4c-03", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is an example of expansionary fiscal policy?",
      options: [
        "Cutting the basic rate of income tax",
        "Raising the rate of value added tax",
        "Freezing public sector pay and hiring",
        "Raising the central bank's base rate"
      ],
      answer: 0,
      wrong: {
        1: "A VAT rise takes spending power away, which is contractionary.",
        2: "Cutting public spending is contractionary.",
        3: "This is monetary policy, and a rate rise is contractionary."
      },
      why: "A cut in income tax leaves households more disposable income to spend, which raises total demand.",
      rev: ["solve", "fact"] },
    { id: "a4c-04", o: "a4c", type: "match", marks: 2, diff: 1,
      stem: "Classify each tax as direct or indirect.",
      rows: [
        "Corporation tax",
        "Value added tax",
        "Excise duty on fuel",
        "Income tax",
        "Inheritance tax"
      ],
      cols: [
        "Direct tax",
        "Indirect tax"
      ],
      answer: [0, 1, 1, 0, 0],
      why: "Direct taxes fall on income and wealth (corporation, income and inheritance tax). Indirect taxes fall on spending and are collected through sellers (VAT and excise duties).",
      rev: ["solve", "fact"] },
    { id: "a4c-05", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "A tax is progressive when which of the following is true?",
      options: [
        "Everyone pays the same amount of tax",
        "It takes a rising share of income as income rises",
        "It takes the same share of every income",
        "It is collected through the sellers of goods and services"
      ],
      answer: 1,
      wrong: {
        0: "The same amount for everyone is regressive, as it is a larger share of a small income.",
        2: "The same share at every income is a proportional tax.",
        3: "This describes an indirect tax, not how the burden varies with income."
      },
      why: "A progressive tax takes a higher proportion of income from those who earn more, as income tax with higher-rate bands does.",
      rev: ["solve", "fact"] },
    { id: "a4c-06", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following taxes is regressive?",
      options: [
        "Income tax with a higher rate on high earnings",
        "A tax of 10% on every unit of income earned",
        "A tax on profits charged at a single rate",
        "A flat charge of the same amount per adult"
      ],
      answer: 3,
      wrong: {
        0: "Higher rates on higher income make the tax progressive.",
        1: "The same percentage of all income is proportional.",
        2: "A single rate on profits is proportional to profit."
      },
      why: "A flat charge is the same amount for everyone, so it takes a larger proportion of a low income than of a high one: the definition of a regressive tax.",
      rev: ["solve", "fact"] },
    { id: "a4c-07", o: "a4c", type: "num", marks: 2, diff: 2,
      stem: "Households spend 0.75 of every extra dollar of income they receive. The government spends an extra $40 million on new hospitals. Using the simple multiplier, by how much will national income rise, in $ million?",
      answer: { value: 160, dp: 0, unit: "$ million" },
      steps: [
        "Multiplier = 1 / (1 - MPC) = 1 / (1 - 0.75) = 1 / 0.25 = 4.",
        "Rise in national income = $40 million x 4 = $160 million."
      ],
      why: "Each round of spending becomes someone's income, of which 0.75 is spent again, so the injection is multiplied by 1 / (1 - MPC).",
      rev: ["solve", "fact"] },
    { id: "a4c-08", o: "a4c", type: "num", marks: 2, diff: 3,
      stem: "In an economy, out of each extra dollar of income, 0.10 is saved, 0.20 is paid in tax and 0.10 is spent on imports. Investment rises by $12 billion. By how much will national income rise, in $ billion?",
      answer: { value: 30, dp: 0, unit: "$ billion" },
      steps: [
        "Total marginal propensity to withdraw = 0.10 + 0.20 + 0.10 = 0.40.",
        "Multiplier = 1 / 0.40 = 2.5.",
        "Rise in national income = $12 billion x 2.5 = $30 billion."
      ],
      why: "Saving, tax and imports all leak out of each round of spending, so the multiplier is 1 divided by the sum of the three marginal propensities.",
      rev: ["solve", "fact"] },
    { id: "a4c-09", o: "a4c", type: "mr", marks: 2, diff: 2,
      stem: "Other things being equal, which TWO of the following would reduce a government's budget deficit?",
      options: [
        "Cutting the rate of corporation tax",
        "Raising the standard rate of VAT",
        "Raising unemployment benefit rates",
        "Cutting public spending on new roads",
        "Raising the state pension"
      ],
      answer: [1, 3],
      wrong: {
        0: "A tax cut lowers revenue and widens the deficit.",
        2: "Higher benefits add to spending and widen the deficit.",
        4: "A higher pension adds to spending and widens the deficit."
      },
      why: "The deficit shrinks when revenue rises or spending falls: a VAT rise adds revenue, and less road building cuts spending.",
      rev: ["solve", "fact"] },
    { id: "a4c-10", o: "a4c", type: "mr", marks: 2, diff: 2,
      stem: "Corrin Electricals is a retailer of household appliances. The government raises VAT from 20% to 22%. Which TWO of the following are likely effects on Corrin?",
      options: [
        "The rate of corporation tax on its profits rises",
        "Its prices to customers rise unless it absorbs the tax",
        "Its sales volumes may fall as customers spend less",
        "VAT becomes a direct tax on Corrin's own income",
        "Its profit margins rise automatically"
      ],
      answer: [1, 2],
      wrong: {
        0: "A VAT change does not alter the corporation tax rate.",
        3: "VAT remains an indirect tax on spending, whoever collects it.",
        4: "If Corrin absorbs any of the rise, its margin falls rather than rises."
      },
      why: "An indirect tax rise is either passed on as higher prices, which cuts demand, or absorbed by the seller, which cuts its margin.",
      rev: ["solve", "fact"] },
    { id: "a4c-11", o: "a4c", type: "mc", marks: 1, diff: 2,
      stem: "What is meant by crowding out in fiscal policy?",
      options: [
        "Government borrowing raises interest rates and cuts private investment",
        "Imports replace home-produced goods when taxes are cut",
        "Public sector workers leave for better-paid private jobs",
        "Higher taxes push some firms to move production abroad"
      ],
      answer: 0,
      wrong: {
        1: "This is a leakage into imports, not crowding out.",
        2: "This is a labour market movement, not the fiscal concept.",
        3: "This describes relocation in response to tax, not crowding out."
      },
      why: "When the government borrows heavily it competes for funds, which can push up interest rates and reduce borrowing and investment by private firms.",
      rev: ["solve", "fact"] },
    { id: "a4c-12", o: "a4c", type: "mc", marks: 2, diff: 3,
      stem: "Other things being equal, if a country's marginal propensity to import rises, what happens to the size of its multiplier?",
      options: [
        "It rises, because trade adds to demand",
        "It does not change, because imports are excluded",
        "It falls, because more income leaks abroad",
        "It rises, because tax revenue increases"
      ],
      answer: 2,
      wrong: {
        0: "Imports are spending on foreign output, which does not raise home income.",
        1: "Imports are one of the leakages that set the multiplier.",
        3: "The multiplier depends on leakages, and more tax would also reduce it."
      },
      why: "The multiplier is 1 divided by the total leakages. A higher propensity to import is a larger leakage, so each round of spending adds less to home income.",
      rev: ["solve", "fact"] },

    // a4d: monetary policy
    { id: "a4d-01", o: "a4d", type: "mc", marks: 1, diff: 1,
      stem: "Monetary policy is mainly concerned with which of the following?",
      options: [
        "The level of public spending and taxation",
        "Interest rates and the supply of money",
        "The rules on competition between firms",
        "Tariffs and quotas on imported goods"
      ],
      answer: 1,
      wrong: {
        0: "Spending and taxation are fiscal policy.",
        2: "Competition rules are a supply-side or legal matter.",
        3: "Tariffs and quotas are trade policy."
      },
      why: "Monetary policy controls the price of money (interest rates) and its quantity (the money supply), usually through the central bank.",
      rev: ["solve", "fact"] },
    { id: "a4d-02", o: "a4d", type: "mc", marks: 1, diff: 1,
      stem: "What is the most likely effect of a rise in interest rates on consumer spending?",
      options: [
        "It rises because savers earn more",
        "It is unaffected because rates affect only firms",
        "It rises because the currency weakens",
        "It falls because borrowing costs more"
      ],
      answer: 3,
      wrong: {
        0: "Higher rates encourage saving instead of spending.",
        1: "Households with mortgages and loans are directly affected.",
        2: "Higher rates tend to strengthen the currency, not weaken it."
      },
      why: "Higher rates raise loan and mortgage repayments and reward saving, so households have less to spend and borrow less for purchases.",
      rev: ["solve", "fact"] },
    { id: "a4d-03", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes quantitative easing?",
      options: [
        "The government raises taxes to reduce the money in circulation",
        "Banks are made to hold a larger share of their deposits as reserves",
        "The central bank buys financial assets using newly created money",
        "The central bank sells government bonds to commercial banks"
      ],
      answer: 2,
      wrong: {
        0: "Tax changes are fiscal policy, and this would reduce, not ease, money.",
        1: "Higher reserve requirements restrict lending; QE is meant to expand it.",
        3: "Selling bonds takes money out of the system: the reverse of QE."
      },
      why: "In QE the central bank creates money electronically and uses it to buy assets such as government bonds, raising the money supply and lowering long-term interest rates.",
      rev: ["solve", "fact"] },
    { id: "a4d-04", o: "a4d", type: "mr", marks: 2, diff: 2,
      stem: "Which THREE of the following are usually functions of a central bank?",
      options: [
        "Setting the official short-term interest rate",
        "Setting the rates of income tax",
        "Acting as lender of last resort to banks",
        "Approving government spending plans",
        "Managing the country's foreign currency reserves",
        "Lending to households to buy homes"
      ],
      answer: [0, 2, 4],
      wrong: {
        1: "Tax rates are set by the government as part of fiscal policy.",
        3: "Spending plans are approved by the government and legislature.",
        5: "Mortgage lending is done by commercial banks and building societies."
      },
      why: "A central bank runs monetary policy through the base rate, supports the banking system as lender of last resort and holds and manages the official reserves.",
      rev: ["solve", "fact"] },
    { id: "a4d-05", o: "a4d", type: "mc", marks: 1, diff: 2,
      stem: "Other things being equal, what is the likely effect on a country's floating exchange rate if its central bank raises interest rates?",
      options: [
        "It appreciates as foreign funds flow in",
        "It depreciates as exports become dearer",
        "It is unchanged, as rates affect only prices",
        "It depreciates as savers move funds abroad"
      ],
      answer: 0,
      wrong: {
        1: "A dearer export price follows appreciation; it does not cause depreciation here.",
        2: "Interest rates strongly influence flows of funds and so the currency.",
        3: "Higher home rates attract funds; savers have less reason to move abroad."
      },
      why: "Higher interest rates make deposits in the currency more rewarding, so foreign investors buy it, raising demand and its value.",
      rev: ["solve", "fact"] },
    { id: "a4d-06", o: "a4d", type: "match", marks: 2, diff: 2,
      stem: "Classify each central bank action as expansionary or contractionary.",
      rows: [
        "Cutting the base rate",
        "Selling government bonds in the open market",
        "Quantitative easing",
        "Raising the reserves banks must hold"
      ],
      cols: [
        "Expansionary",
        "Contractionary"
      ],
      answer: [0, 1, 0, 1],
      why: "Cheaper borrowing and buying assets with new money add to spending. Selling bonds drains money from banks, and higher reserve requirements cut what banks can lend.",
      rev: ["solve", "fact"] },
    { id: "a4d-07", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Mardale Homes builds houses for first-time buyers, most of whom need mortgages. The central bank raises its base rate by 1.5 percentage points. Which is the most likely effect on Mardale?",
      options: [
        "More buyers, as savers have more to spend",
        "Fewer buyers, as mortgages cost more",
        "No change, as house prices are fixed",
        "More buyers, as the currency appreciates"
      ],
      answer: 1,
      wrong: {
        0: "Higher returns encourage saving rather than spending.",
        2: "House prices are set in the market and tend to fall when rates rise.",
        3: "A stronger currency does not make mortgages cheaper."
      },
      why: "Higher rates raise mortgage repayments, so fewer first-time buyers can afford or qualify for a loan, and demand for new homes falls.",
      rev: ["solve", "fact"] },
    { id: "a4d-08", o: "a4d", type: "mc", marks: 1, diff: 2,
      stem: "What is the main argument for giving a central bank independence over interest rates?",
      options: [
        "It allows rates to be cut before elections",
        "It removes the need for an inflation target",
        "It lets the government fund its spending more cheaply",
        "It keeps rate decisions free of short-term politics"
      ],
      answer: 3,
      wrong: {
        0: "Independence is meant to prevent politically timed rate cuts.",
        1: "Independent central banks usually work to an inflation target.",
        2: "Independence is about credibility, not cheap government funding."
      },
      why: "An independent bank can raise rates when inflation requires it, even if unpopular, which makes its commitment to low inflation credible and keeps expectations low.",
      rev: ["solve", "fact"] },
    { id: "a4d-09", o: "a4d", type: "mc", marks: 1, diff: 2,
      stem: "A central bank targets inflation of 2%. Its forecast shows inflation at 3.5% in eighteen months' time. What is it most likely to do?",
      options: [
        "Raise its base rate",
        "Cut its base rate",
        "Start quantitative easing"
      ],
      answer: 0,
      wrong: {
        1: "A cut would add to demand and push inflation further above target.",
        2: "QE adds to the money supply and is used when inflation is too low."
      },
      why: "Monetary policy works with a lag, so the bank acts on forecasts. Inflation forecast above target calls for higher rates to slow demand.",
      rev: ["solve", "fact"] },
    { id: "a4d-10", o: "a4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely results of a cut in interest rates?",
      options: [
        "A stronger exchange rate",
        "More business investment",
        "A greater incentive to save",
        "Lower repayments on variable-rate loans",
        "Falling house prices"
      ],
      answer: [1, 3],
      wrong: {
        0: "Lower rates make the currency less attractive, so it tends to weaken.",
        2: "Lower rates reduce the reward for saving.",
        4: "Cheaper mortgages raise demand for homes, pushing prices up."
      },
      why: "Cheaper borrowing makes more investment projects worthwhile and cuts the cost of existing variable-rate debt, raising spending.",
      rev: ["solve", "fact"] },
    { id: "a4d-11", o: "a4d", type: "num", marks: 2, diff: 1,
      stem: "Brennick Ltd has a $2 million bank loan at a variable rate. The rate rises from 4% to 5.5% a year. By how much will its annual interest cost rise, in dollars?",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Old interest = $2,000,000 x 4% = $80,000.",
        "New interest = $2,000,000 x 5.5% = $110,000.",
        "Increase = $110,000 - $80,000 = $30,000."
      ],
      why: "On a variable-rate loan the whole balance reprices, so a rise of 1.5 percentage points costs 1.5% of $2 million each year.",
      rev: ["solve", "fact"] },
    { id: "a4d-12", o: "a4d", type: "mc", marks: 2, diff: 3,
      stem: "In which situation is a central bank most likely to use quantitative easing?",
      options: [
        "Inflation is well above target and rising",
        "Interest rates are near zero and demand is weak",
        "The currency is falling fast on the markets",
        "The government has a large budget surplus"
      ],
      answer: 1,
      wrong: {
        0: "QE adds to demand, so it would worsen high inflation.",
        2: "QE tends to weaken a currency further, not support it.",
        3: "A budget surplus is a fiscal position and is no reason for QE."
      },
      why: "When rates cannot be cut much further, QE is a way to keep easing policy: it adds money and lowers long-term rates to support weak demand.",
      rev: ["solve", "fact"] },

    // a4e: inflation and unemployment
    { id: "a4e-01", o: "a4e", type: "mc", marks: 1, diff: 1,
      stem: "Demand-pull inflation is caused by which of the following?",
      options: [
        "Rising costs of imported raw materials and fuel",
        "Workers winning large pay rises",
        "Total demand exceeding productive capacity",
        "A fall in the value of the currency"
      ],
      answer: 2,
      wrong: {
        0: "Rising input costs cause cost-push inflation.",
        1: "Pay rises push up costs, a cost-push cause.",
        3: "A weaker currency raises import costs, which is cost-push."
      },
      why: "Demand-pull inflation arises when spending grows faster than output can, so buyers bid up prices, typically in a boom.",
      rev: ["solve", "fact"] },
    { id: "a4e-02", o: "a4e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is most likely to cause cost-push inflation?",
      options: [
        "A cut in income tax rates",
        "A boom in consumer borrowing",
        "A rise in government spending",
        "A sharp rise in world oil prices"
      ],
      answer: 3,
      wrong: {
        0: "A tax cut raises spending power, which is a demand-side cause.",
        1: "More borrowing to spend raises demand.",
        2: "More government spending raises demand."
      },
      why: "Oil is an input to transport, energy and production, so a sharp price rise increases firms' costs, which they pass on as higher prices.",
      rev: ["solve", "fact"] },
    { id: "a4e-03", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following describes stagflation?",
      options: [
        "High inflation with low growth and high unemployment",
        "Falling prices with rising output and employment",
        "Low inflation with rapid growth and full employment",
        "A fall in the rate of inflation that is still positive"
      ],
      answer: 0,
      wrong: {
        1: "Falling prices are deflation, and here growth is strong.",
        2: "This is the ideal combination, not stagflation.",
        3: "This describes disinflation."
      },
      why: "Stagflation combines stagnation (weak output, high unemployment) with inflation, often after a cost shock such as an oil price rise.",
      rev: ["solve", "fact"] },
    { id: "a4e-04", o: "a4e", type: "mc", marks: 2, diff: 3,
      stem: "Why can a sustained fall in the general price level harm an economy?",
      options: [
        "Savers lose as the real value of deposits falls",
        "Exporters lose as their prices rise abroad",
        "Consumers delay buying as they expect lower prices",
        "The real burden of existing debts becomes smaller"
      ],
      answer: 2,
      wrong: {
        0: "With falling prices, money buys more, so savers gain in real terms.",
        1: "Falling home prices make exports cheaper, not dearer.",
        3: "Deflation makes debts larger in real terms, not smaller."
      },
      why: "In deflation people put off purchases in the hope of lower prices, so demand, output and jobs fall, and the real burden of debt rises.",
      rev: ["solve", "fact"] },
    { id: "a4e-05", o: "a4e", type: "match", marks: 2, diff: 1,
      stem: "Match each case to the kind of unemployment it shows.",
      rows: [
        "A graduate spends six weeks searching for a first job",
        "Miners lose jobs when the last pits close for good",
        "Ski instructors have no work during the summer",
        "Factory staff are laid off as demand falls in a recession"
      ],
      cols: [
        "Seasonal",
        "Frictional",
        "Cyclical",
        "Structural"
      ],
      answer: [1, 3, 0, 2],
      why: "Searching between jobs is frictional; a lasting decline of an industry is structural; work tied to the time of year is seasonal; job losses from weak demand are cyclical.",
      rev: ["solve", "fact"] },
    { id: "a4e-06", o: "a4e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are most likely to lose from an unexpected rise in inflation?",
      options: [
        "Borrowers with fixed-rate loans",
        "Savers with fixed-interest deposits",
        "A government with large debts",
        "Pensioners on incomes not linked to prices",
        "Owners of property that rises in price"
      ],
      answer: [1, 3],
      wrong: {
        0: "Borrowers gain, because what they repay is worth less in real terms.",
        2: "A debtor government gains as the real value of its debt falls.",
        4: "Property usually keeps or gains value as prices rise."
      },
      why: "Inflation erodes the real value of fixed sums of money, so those receiving fixed interest or fixed incomes lose purchasing power.",
      rev: ["solve", "fact"] },
    { id: "a4e-07", o: "a4e", type: "num", marks: 1, diff: 1,
      stem: "A consumer price index stood at 125 a year ago and stands at 130 today. What is the annual rate of inflation, as a percentage to one decimal place?",
      answer: { value: 4.0, dp: 1, unit: "%" },
      steps: [
        "Change in index = 130 - 125 = 5.",
        "Inflation = 5 / 125 x 100 = 4.0%."
      ],
      why: "The inflation rate is the percentage change in the price index over the year, measured from the starting value.",
      rev: ["solve", "fact"] },
    { id: "a4e-08", o: "a4e", type: "num", marks: 2, diff: 2,
      stem: "A country has a working-age population of 50 million, of whom 32 million are in the labour force. Of the labour force, 1.6 million are unemployed and seeking work. What is the unemployment rate, as a percentage to one decimal place?",
      answer: { value: 5.0, dp: 1, unit: "%" },
      steps: [
        "Unemployment rate = unemployed / labour force x 100.",
        "= 1.6 / 32 x 100 = 5.0%."
      ],
      why: "The unemployment rate is measured against the labour force (those working or seeking work), not the whole working-age population.",
      rev: ["solve", "fact"] },
    { id: "a4e-09", o: "a4e", type: "mc", marks: 1, diff: 2,
      stem: "Which policy is best suited to reducing structural unemployment?",
      options: [
        "Cutting interest rates to boost demand",
        "Retraining workers and helping them relocate",
        "Raising government spending on defence equipment",
        "Cutting VAT to encourage spending"
      ],
      answer: 1,
      wrong: {
        0: "More demand helps cyclical unemployment but does not fix a skills mismatch.",
        2: "General spending does not give workers the skills new jobs need.",
        3: "A VAT cut raises demand, which suits cyclical unemployment."
      },
      why: "Structural unemployment comes from a mismatch of skills or location, so the remedy is to give workers new skills and help them move to where the jobs are.",
      rev: ["solve", "fact"] },
    { id: "a4e-10", o: "a4e", type: "mc", marks: 1, diff: 2,
      stem: "In the study of inflation, what are menu costs?",
      options: [
        "The losses savers suffer as money loses value",
        "The extra wages firms pay to keep staff",
        "The costs to firms of changing prices and price lists",
        "The rise in import prices after a currency fall"
      ],
      answer: 2,
      wrong: {
        0: "This is the redistribution cost of inflation, not menu costs.",
        1: "Wage rises are a cause or effect of inflation, not menu costs.",
        3: "This is imported inflation."
      },
      why: "Menu costs are the time and money firms spend reprinting price lists, updating systems and relabelling goods as prices keep changing.",
      rev: ["solve", "fact"] },
    { id: "a4e-11", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Telford Bakeries faces a 9% rise in flour prices after poor harvests abroad and a 6% rise in staff wages. It raises its bread prices, although demand for bread has not grown. What kind of inflation does this show?",
      options: [
        "Demand-pull inflation",
        "Deflation",
        "Cost-push inflation",
        "Disinflation"
      ],
      answer: 2,
      wrong: {
        0: "Demand has not grown, so prices are not being pulled up by demand.",
        1: "Prices are rising, not falling.",
        3: "Disinflation is a fall in the rate of inflation, not a firm raising prices."
      },
      why: "Prices rise because input and labour costs rise, with no increase in demand: the defining feature of cost-push inflation.",
      rev: ["solve", "fact"] },
    { id: "a4e-12", o: "a4e", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are costs of high unemployment to the economy as a whole?",
      options: [
        "Output is lost that could have been produced",
        "Wage pressure pushes up inflation",
        "Tax revenue falls while benefit spending rises",
        "Firms struggle to fill vacancies"
      ],
      answer: [0, 2],
      wrong: {
        1: "High unemployment weakens wage pressure rather than raising it.",
        3: "Vacancies are easier to fill when many people are out of work."
      },
      why: "Unused labour means output forgone, and the government collects less tax while paying more in benefits.",
      rev: ["solve", "fact"] },

    // a4f: balance of payments and exchange rates
    { id: "a4f-01", o: "a4f", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following does the current account of the balance of payments record?",
      options: [
        "Purchases of foreign companies and shares",
        "Trade in goods and services, income and transfers",
        "Changes in the central bank's foreign currency reserves",
        "Government borrowing from domestic savers"
      ],
      answer: 1,
      wrong: {
        0: "Direct and portfolio investment is recorded in the financial account.",
        2: "Reserves are part of the financial account.",
        3: "Domestic borrowing is not a transaction with the rest of the world."
      },
      why: "The current account covers trade in goods and services plus primary income (such as dividends and interest) and secondary income (current transfers).",
      rev: ["solve", "fact"] },
    { id: "a4f-02", o: "a4f", type: "match", marks: 2, diff: 3,
      stem: "Using the current, capital and financial accounts of the balance of payments (the IMF framework), match each transaction to the account where it is recorded.",
      rows: [
        "A home firm exports machinery to a foreign buyer",
        "A home firm builds a new factory abroad",
        "Dividends are received from an overseas subsidiary",
        "The government forgives a debt owed by another country",
        "A home pension fund buys shares in foreign companies"
      ],
      cols: [
        "Current account",
        "Capital account",
        "Financial account"
      ],
      answer: [0, 2, 0, 1, 2],
      why: "Exports and investment income are current account items; debt forgiveness is a capital transfer; building a factory abroad (direct investment) and buying foreign shares (portfolio investment) are financial account flows.",
      rev: ["solve", "fact"] },
    { id: "a4f-03", o: "a4f", type: "mc", marks: 1, diff: 1,
      stem: "Under a floating exchange rate system, how is the exchange rate set?",
      options: [
        "By supply and demand in the currency market",
        "By the government in its annual budget",
        "By agreement between trading partners",
        "By the central bank buying and selling reserves"
      ],
      answer: 0,
      wrong: {
        1: "Governments do not set floating rates in the budget.",
        2: "Agreed rates between countries describe a fixed system.",
        3: "Buying and selling reserves to hold a rate is how a fixed rate is kept."
      },
      why: "A floating rate is free to move with the market supply of and demand for the currency, without the central bank defending a set level.",
      rev: ["solve", "fact"] },
    { id: "a4f-04", o: "a4f", type: "mc", marks: 1, diff: 1,
      stem: "A country's currency appreciates. What is the most likely effect on its exporters?",
      options: [
        "Their goods become cheaper for foreign buyers",
        "Their foreign sales rise as demand grows",
        "Their imported materials cost more at home",
        "Their goods become dearer for foreign buyers"
      ],
      answer: 3,
      wrong: {
        0: "Cheaper exports follow depreciation, not appreciation.",
        1: "Dearer prices abroad tend to reduce, not raise, foreign sales.",
        2: "A stronger currency makes imports cheaper at home."
      },
      why: "Each unit of foreign currency now buys less of the home currency, so foreign buyers must pay more of their own currency for the same goods.",
      rev: ["solve", "fact"] },
    { id: "a4f-05", o: "a4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely results of a depreciation of a country's currency?",
      options: [
        "Imported raw materials cost more in home currency",
        "Foreign holidays become cheaper for residents",
        "Exporters can cut prices in foreign currency",
        "Pressure on inflation eases",
        "Import prices fall in home currency"
      ],
      answer: [0, 2],
      wrong: {
        1: "A weaker currency buys less abroad, so holidays cost more.",
        3: "Dearer imports add to inflation rather than easing it.",
        4: "Import prices rise in home currency after depreciation."
      },
      why: "After depreciation each unit of home currency buys less foreign currency: imports cost more, while exporters can charge less abroad and still receive the same in home currency.",
      rev: ["solve", "fact"] },
    { id: "a4f-06", o: "a4f", type: "num", marks: 1, diff: 1,
      stem: "A company in the eurozone buys goods invoiced at $50,000. The exchange rate is 1 euro = 1.25 US dollars. What do the goods cost in euros?",
      answer: { value: 40000, dp: 0, unit: "euros" },
      steps: [
        "Each euro buys 1.25 dollars, so divide the dollar amount by 1.25.",
        "$50,000 / 1.25 = 40,000 euros."
      ],
      why: "To turn dollars into euros when the rate is quoted as dollars per euro, divide by the rate.",
      rev: ["solve", "fact"] },
    { id: "a4f-07", o: "a4f", type: "num", marks: 2, diff: 3,
      stem: "Halberd Tools, based in the eurozone, is owed $100,000 by a US customer, payable in three months. When the sale was made, 1 euro = 1.15 dollars; when the cash arrives, 1 euro = 1.25 dollars. By how many euros has the value of the receipt fallen? Give your answer to the nearest euro.",
      answer: { value: 6957, dp: 0, unit: "euros" },
      steps: [
        "Value at the sale date = $100,000 / 1.15 = 86,956.52 euros.",
        "Value at receipt = $100,000 / 1.25 = 80,000 euros.",
        "Fall = 86,956.52 - 80,000 = 6,956.52, which is 6,957 euros to the nearest euro."
      ],
      why: "The euro appreciated, so each dollar buys fewer euros. An exporter paid in foreign currency receives less in home currency: this is transaction exchange risk.",
      rev: ["solve", "fact"] },
    { id: "a4f-08", o: "a4f", type: "mc", marks: 2, diff: 2,
      stem: "Lindqvist Motors assembles cars for its home market using engines bought from abroad and priced in a foreign currency. Its home currency appreciates by 10%. What is the most likely effect on Lindqvist?",
      options: [
        "The home-currency cost of its engines falls",
        "Its home sales fall as imported cars get dearer",
        "The home-currency cost of its engines rises",
        "Its export earnings in home currency rise"
      ],
      answer: 0,
      wrong: {
        1: "Appreciation makes imported cars cheaper, not dearer.",
        2: "Costs rise in home currency after a depreciation, not an appreciation.",
        3: "Lindqvist sells at home; in any case, appreciation cuts export earnings in home currency."
      },
      why: "A stronger home currency buys more foreign currency, so the same foreign-priced engines cost less in home currency, cutting Lindqvist's costs.",
      rev: ["solve", "fact"] },
    { id: "a4f-09", o: "a4f", type: "mc", marks: 1, diff: 2,
      stem: "How does a central bank keep a fixed exchange rate at its target level when the currency is under pressure to fall?",
      options: [
        "It sells its own currency and cuts interest rates",
        "It buys its own currency with reserves and raises rates",
        "It lets the market set the rate for a time",
        "It cuts taxes to attract foreign investors"
      ],
      answer: 1,
      wrong: {
        0: "Selling the currency and cutting rates would push it down further.",
        2: "Letting the market set the rate abandons the fixed rate.",
        3: "Tax policy is set by government and is not the usual tool."
      },
      why: "Buying the currency with foreign reserves raises demand for it, and higher interest rates attract foreign funds, both supporting the currency's value.",
      rev: ["solve", "fact"] },
    { id: "a4f-10", o: "a4f", type: "mc", marks: 2, diff: 3,
      stem: "A country has a current account deficit. Ignoring errors and omissions, which of the following must be true?",
      options: [
        "Its government must have a budget deficit",
        "Its exchange rate must be falling",
        "Its capital and financial accounts must be in net surplus",
        "Its exports of services must be below its imports of services"
      ],
      answer: 2,
      wrong: {
        0: "The budget and the current account are separate balances.",
        1: "A deficit may persist with a stable or even rising currency.",
        3: "The deficit could come from goods trade or income while services are in surplus."
      },
      why: "The balance of payments always balances: a current account deficit is paid for by a net inflow of funds on the capital and financial accounts, such as borrowing or selling assets.",
      rev: ["solve", "fact"] },
    { id: "a4f-11", o: "a4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of a fixed exchange rate for businesses that trade abroad?",
      options: [
        "Prices in foreign contracts can be set with more certainty",
        "Trade imbalances are corrected automatically by rate changes",
        "Interest rates are free to target home conditions only",
        "Less needs to be spent on protecting against exchange risk",
        "The central bank needs no foreign currency reserves"
      ],
      answer: [0, 3],
      wrong: {
        1: "Automatic adjustment through the rate is an advantage of floating rates.",
        2: "Under a fixed rate, interest rates may have to defend the currency.",
        4: "A fixed rate needs reserves to defend it."
      },
      why: "A stable rate reduces exchange risk, so firms can price contracts with confidence and spend less on hedging.",
      rev: ["solve", "fact"] },
    { id: "a4f-12", o: "a4f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is invisible trade in the current account?",
      options: [
        "Steel sold to an overseas car maker",
        "Grain shipped to a foreign food firm",
        "Insurance sold to overseas clients",
        "Cars bought from a foreign factory"
      ],
      answer: 2,
      wrong: {
        0: "Steel is a physical good, so this is visible trade.",
        1: "Grain is a physical good, so this is visible trade.",
        3: "Imported cars are goods, so this is visible trade."
      },
      why: "Invisible trade is trade in services, such as insurance, banking, tourism and shipping; visible trade is trade in physical goods.",
      rev: ["solve", "fact"] },

    // a4g: international trade, protectionism and trading blocs
    { id: "a4g-01", o: "a4g", type: "mc", marks: 1, diff: 1,
      stem: "A country has a comparative advantage in a good when which of the following is true?",
      options: [
        "It produces more of the good than any other country",
        "It produces the good at a lower opportunity cost",
        "It exports more of the good than it imports",
        "It uses fewer workers in total than other countries"
      ],
      answer: 1,
      wrong: {
        0: "Producing more describes size or absolute advantage, not comparative advantage.",
        2: "Trade patterns are an outcome, not the definition.",
        3: "Fewer resources per unit is absolute advantage."
      },
      why: "Comparative advantage compares opportunity costs: the amount of other goods given up to make one more unit of the good.",
      rev: ["solve", "fact"] },
    { id: "a4g-02", o: "a4g", type: "mc", marks: 2, diff: 3,
      stem: "In Country A one worker-day makes 10 metres of cloth or 5 tonnes of wheat. In Country B one worker-day makes 6 metres of cloth or 4 tonnes of wheat. Which statement is correct?",
      options: [
        "Country A has a comparative advantage in both goods",
        "Country A has a comparative advantage in wheat",
        "Neither country gains from specialising",
        "Country B has a comparative advantage in wheat"
      ],
      answer: 3,
      wrong: {
        0: "A has an absolute advantage in both, but comparative advantage cannot lie in both goods.",
        1: "A gives up 2 metres of cloth per tonne of wheat against B's 1.5, so A's cost is higher.",
        2: "Opportunity costs differ, so both gain from specialising and trading."
      },
      why: "A tonne of wheat costs A 10/5 = 2 metres of cloth but costs B 6/4 = 1.5 metres. B's lower opportunity cost gives it the comparative advantage in wheat.",
      rev: ["solve", "fact"] },
    { id: "a4g-03", o: "a4g", type: "match", marks: 2, diff: 1,
      stem: "Match each trade measure to its name.",
      rows: [
        "A tax of 12% on the value of imported bicycles",
        "A limit of 50,000 imported cars a year",
        "A complete ban on trade with a named country",
        "Testing rules designed to delay foreign goods at the border"
      ],
      cols: [
        "Quota",
        "Non-tariff barrier",
        "Tariff",
        "Embargo"
      ],
      answer: [2, 0, 3, 1],
      why: "A tariff is a tax on imports, a quota limits the quantity, an embargo bans trade outright, and administrative hurdles such as testing rules are non-tariff barriers.",
      rev: ["solve", "fact"] },
    { id: "a4g-04", o: "a4g", type: "match", marks: 1, diff: 2,
      stem: "Match each form of trading bloc to its description.",
      rows: [
        "Free trade area",
        "Customs union",
        "Single market"
      ],
      cols: [
        "Free trade plus a common external tariff",
        "Free trade, each member setting its own tariffs on outsiders",
        "A common external tariff plus free movement of labour and capital"
      ],
      answer: [1, 0, 2],
      why: "Each step adds to the one before: a free trade area removes internal barriers; a customs union adds a common external tariff; a single market adds free movement of factors and common rules.",
      rev: ["solve", "fact"] },
    { id: "a4g-05", o: "a4g", type: "mc", marks: 1, diff: 2,
      stem: "What distinguishes a customs union from a free trade area?",
      options: [
        "Members charge a common tariff on goods from outside",
        "Members remove tariffs on trade with one another",
        "Members allow workers to move freely between them",
        "Members adopt a single currency"
      ],
      answer: 0,
      wrong: {
        1: "Removing internal tariffs is common to both forms.",
        2: "Free movement of labour is a feature of a single market.",
        3: "A single currency belongs to economic and monetary union."
      },
      why: "Both remove barriers between members, but only a customs union adds a common external tariff, so goods from outside face the same tariff wherever they enter.",
      rev: ["solve", "fact"] },
    { id: "a4g-06", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Which feature does a single market add to those of a customs union?",
      options: [
        "The removal of tariffs between members",
        "A shared tariff on imports from outside",
        "Free movement of labour and capital",
        "Membership of the World Trade Organization"
      ],
      answer: 2,
      wrong: {
        0: "Internal tariffs are already removed in a free trade area and a customs union.",
        1: "A common external tariff is what defines a customs union.",
        3: "WTO membership is separate from any regional bloc."
      },
      why: "A single market goes beyond a customs union by letting labour and capital move freely and by harmonising rules and standards among members.",
      rev: ["solve", "fact"] },
    { id: "a4g-07", o: "a4g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are arguments used in favour of protectionism?",
      options: [
        "It lowers prices paid by consumers",
        "It shields infant industries while they grow",
        "It widens the choice of goods available",
        "It counters dumping by foreign producers",
        "It makes fuller use of comparative advantage"
      ],
      answer: [1, 3],
      wrong: {
        0: "Protection raises prices for consumers.",
        2: "Restricting imports narrows choice.",
        4: "Protection works against specialisation by comparative advantage."
      },
      why: "New industries may need time to reach efficient scale, and protection can stop foreign firms selling below cost to win the home market.",
      rev: ["solve", "fact"] },
    { id: "a4g-08", o: "a4g", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are benefits of free trade?",
      options: [
        "Jobs in declining home industries are protected",
        "Specialisation raises total world output",
        "Governments earn more revenue from tariffs",
        "Larger markets allow economies of scale"
      ],
      answer: [1, 3],
      wrong: {
        0: "Free trade exposes declining industries to competition rather than protecting them.",
        2: "Free trade removes tariffs, so tariff revenue falls."
      },
      why: "Countries specialising by comparative advantage produce more in total, and access to wider markets lets firms grow and cut unit costs.",
      rev: ["solve", "fact"] },
    { id: "a4g-09", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Okafor Textiles exports shirts to the made-up country of Pellara. Pellara imposes a 15% tariff on imported shirts. What is the most likely effect on Okafor?",
      options: [
        "Its sales in Pellara rise as the tariff signals quality",
        "Its shirts become dearer to buyers in Pellara",
        "It may sell any number of shirts but at a fixed price",
        "Its shirts are banned from sale in Pellara"
      ],
      answer: 1,
      wrong: {
        0: "A tariff is a tax that raises the price; it does not signal quality.",
        2: "A tariff does not fix prices or limit quantity.",
        3: "A ban is an embargo, not a tariff."
      },
      why: "A tariff is a tax on imports. It raises the price of Okafor's shirts in Pellara, making them less competitive against local producers, unless Okafor cuts its own price.",
      rev: ["solve", "fact"] },
    { id: "a4g-10", o: "a4g", type: "mc", marks: 1, diff: 2,
      stem: "What is the most likely effect of an import quota on the home market for a good?",
      options: [
        "Imports are taxed and prices stay the same",
        "Imports are unlimited and prices fall",
        "Home producers face more competition from foreign firms",
        "Supply is restricted and home prices tend to rise"
      ],
      answer: 3,
      wrong: {
        0: "A quota limits quantity rather than taxing imports.",
        1: "A quota sets a limit on imports, so they are not unlimited.",
        2: "Home producers face less competition when imports are capped."
      },
      why: "A quota caps the quantity of imports, so total supply is lower than under free trade and the home price tends to rise.",
      rev: ["solve", "fact"] },
    { id: "a4g-11", o: "a4g", type: "mc", marks: 1, diff: 1,
      stem: "What is the main role of the World Trade Organization?",
      options: [
        "To promote freer trade and settle trade disputes",
        "To lend to member countries with balance of payments problems",
        "To set the exchange rates of member countries",
        "To fund development projects in poorer nations"
      ],
      answer: 0,
      wrong: {
        1: "Lending for payments problems is the role of the International Monetary Fund.",
        2: "The WTO does not set exchange rates.",
        3: "Development lending is the role of the World Bank."
      },
      why: "The WTO provides rules for international trade, hosts negotiations to reduce barriers and settles disputes between member countries.",
      rev: ["solve", "fact"] },
    { id: "a4g-12", o: "a4g", type: "num", marks: 2, diff: 3,
      stem: "In Country North one worker-day makes 12 shirts or 4 tables. In Country South one worker-day makes 9 shirts or 6 tables. What is the opportunity cost of one table in Country South, in shirts, to one decimal place?",
      answer: { value: 1.5, dp: 1, unit: "shirts" },
      steps: [
        "In South, one worker-day gives 9 shirts or 6 tables.",
        "Opportunity cost of 1 table = 9 / 6 = 1.5 shirts."
      ],
      why: "Opportunity cost is what is given up. A table in South costs 1.5 shirts, against 3 shirts in North, so South has the comparative advantage in tables.",
      rev: ["solve", "fact"] }
  ],

  mtq: [
    { id: "mtq-a4-01", area: "a", o: ["a4b", "a4d", "a4e", "a4f"],
      scenario: "Kestrel Components makes precision parts in the made-up country of Ostravia, which has a floating currency, the crown. Kestrel exports 60% of its output and buys most of its steel from abroad, priced in dollars. Ostravia's economy is growing well above its long-run trend: unemployment is at a record low, firms report shortages of skilled engineers and household spending is rising fast. Inflation has reached 6% against the central bank's target of 2%, although import prices have been steady. The central bank has just raised its base rate from 3% to 4.5%, and since then the crown has risen against the dollar.",
      items: [
        { id: "mtq-a4-01-1", type: "mc", marks: 1, diff: 1,
          stem: "Which phase of the business cycle is Ostravia in?",
          options: ["Recession", "Recovery", "Boom", "Depression"],
          answer: 2,
          wrong: {
            0: "Output is growing strongly, not falling.",
            1: "Recovery starts from spare capacity; here capacity is stretched.",
            3: "A depression has very high unemployment, the opposite of this case."
          },
          why: "Growth well above trend, record low unemployment, skill shortages and rising inflation are the signs of a boom.",
          rev: ["solve", "fact"] },
        { id: "mtq-a4-01-2", type: "mc", marks: 1, diff: 2,
          stem: "Which kind of inflation does the scenario mainly describe?",
          options: ["Cost-push inflation", "Demand-pull inflation", "Imported inflation"],
          answer: 1,
          wrong: {
            0: "The scenario stresses fast-rising spending and full capacity, not a cost shock.",
            2: "Import prices have been steady, so inflation is not coming from abroad."
          },
          why: "Spending is rising fast while the economy is short of labour and capacity, so demand is pulling prices up.",
          rev: ["solve", "fact"] },
        { id: "mtq-a4-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following are likely effects on Kestrel of the rise in the crown against the dollar?",
          options: [
            "Its parts become dearer for foreign buyers",
            "Its steel costs fall in crowns",
            "Its parts become cheaper for foreign buyers",
            "Its steel costs rise in crowns",
            "Its export receipts in crowns rise at unchanged dollar prices"
          ],
          answer: [0, 1],
          wrong: {
            2: "Cheaper exports would follow a fall in the crown, not a rise.",
            3: "A stronger crown buys more dollars, so dollar-priced steel costs fewer crowns.",
            4: "Each dollar received now converts into fewer crowns, so receipts fall."
          },
          why: "Appreciation makes exports dearer abroad and imports cheaper at home: Kestrel loses price competitiveness on exports but pays less for its steel.",
          rev: ["solve", "fact"] }
      ],
      rev: ["solve", "fact"] }
  ]
};
