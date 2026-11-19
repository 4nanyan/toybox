// ACCA BT part A4: macroeconomic factors. Original content written for this app (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).a4 = {
  lessons: {
    a4a: {
      points: [
        "Macroeconomics looks at the whole economy: total output, the general price level, total employment and trade with the rest of the world.",
        "**Aggregate demand** is total planned spending on the economy's output: consumer spending + investment + government spending + (exports - imports). It is the exam's term; most policy questions turn on whether a measure raises or cuts it.",
        "Governments usually pursue four main objectives: **economic growth**, **low and stable inflation**, **full employment** (low unemployment) and **a sustainable balance of payments** (no persistent large deficit on the current account).",
        "**Economic growth** means a rise in real GDP over time: output measured at constant prices, so that price rises are stripped out. Growth raises living standards and tax revenue.",
        "**Low and stable inflation** is usually defined by a target (often about 2% a year). A small positive rate is preferred to zero because it leaves a margin of safety against deflation.",
        "**Full employment** does not mean zero unemployment: some people are always between jobs (frictional unemployment), so the aim is the lowest rate that does not push up inflation.",
        "Objectives can **conflict**. Faster growth and lower unemployment raise demand, which can push up inflation (the short-run trade-off shown by the Phillips curve) and draw in imports, worsening the current account.",
        "Cutting demand to reduce inflation or a current account deficit usually slows growth and raises unemployment in the short run.",
        "The **instruments** used to pursue the objectives are fiscal policy (spending and tax), monetary policy (interest rates and money supply), exchange rate policy and supply-side policy (raising productive capacity, e.g. training, deregulation, lower taxes on enterprise).",
        "Demand-side policies (fiscal and monetary) change aggregate demand (total spending) in the short run; supply-side policies change what the economy can produce in the long run.",
        "**Judge a measure by its effect on aggregate demand, not by the mood of the scenario**: a measure that raises aggregate demand (tax cuts, more public spending, lower interest rates) tends to raise growth and inflation and cut unemployment; one that cuts it (tax rises, spending cuts, higher rates) does the opposite, even when unemployment is already high."
      ],
      terms: [
        { t: "Aggregate demand", d: "Total planned spending on a country's output: consumption, investment, government spending and net exports." },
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
        "Assuming full employment means nobody is unemployed: frictional unemployment always remains.",
        "Ruling out 'unemployment rises' because the scenario says unemployment is already high: a measure that cuts aggregate demand makes it higher still, whatever the government's reason for it."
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
        "**Expansionary** fiscal policy (higher spending or lower taxes) raises aggregate demand, output and employment. **Contractionary** policy (lower spending or higher taxes) cuts aggregate demand, which restrains inflation but slows growth and raises unemployment.",
        "**Raising direct taxes** (income tax, corporation tax) cuts disposable income and profits, so aggregate demand falls: growth slows, inflation pressure eases and unemployment rises. This holds even when unemployment is already high, for example when a government raises taxes to cut its budget deficit.",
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
        "Thinking a tax rise cannot raise unemployment because unemployment is already high: the tax rise cuts aggregate demand, so unemployment rises further; the government has simply put another objective (a smaller deficit, lower inflation) first.",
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
        "**Demand-pull inflation**: aggregate demand grows faster than the economy's capacity to produce, so prices are bid up (typical of a boom).",
        "**Cost-push inflation**: rising costs of production, such as wages, energy, raw materials or dearer imports after a currency fall, push prices up even without excess demand.",
        "**Expectations** keep inflation going: workers expecting higher prices demand higher wages, and firms raise prices to match (a wage-price spiral).",
        "Costs of inflation: **menu costs** (changing prices and price lists), **shoe-leather costs** (time spent managing cash), uncertainty that discourages investment, loss of international competitiveness, and redistribution: savers, lenders and those on fixed incomes lose while borrowers gain.",
        "**Who gains and who loses from unexpected inflation**: borrowers gain (the real value of their debt falls), and so does a government with large debts; lenders and savers on fixed returns lose; people on fixed incomes (pensions or salaries not linked to prices) lose; owners of assets whose prices rise with inflation, such as property, tend to keep their real wealth.",
        "**Deflation** is a sustained fall in the general price level. Consumers may delay purchases expecting lower prices, the real burden of debt rises and firms cut output. **Disinflation** is only a fall in the rate of inflation.",
        "**Stagflation** is high inflation together with stagnant output and high unemployment, often caused by a cost shock such as a sharp rise in oil prices.",
        "Unemployment rate = unemployed people seeking work / labour force (employed + unemployed) x 100.",
        "Kinds of unemployment: **frictional** (people between jobs, searching; short and always present), **structural** (an industry declines or technology changes for good, so skills or location no longer match the jobs; technological unemployment is one form), **cyclical** or demand-deficient (too little aggregate demand in a recession; the jobs return in the recovery) and **seasonal** (work that depends on the time of year, such as tourism, farming or retail at holidays).",
        "To tell them apart, ask: will the job come back? Next season: seasonal. When the economy recovers: cyclical. Never, because the industry or skill is gone: structural. The person is simply between two jobs: frictional.",
        "Remedies follow the cause: better job information for frictional; retraining and help to relocate for structural; raising demand (fiscal or monetary) for cyclical. Costs of unemployment: lost output, lower tax revenue, higher benefit spending, and social costs such as poverty and loss of skills."
      ],
      terms: [
        { t: "Demand-pull inflation", d: "Inflation caused by aggregate demand exceeding the economy's capacity to supply." },
        { t: "Cost-push inflation", d: "Inflation caused by rising costs of production passed on in prices." },
        { t: "Stagflation", d: "A combination of high inflation with low growth and high unemployment." },
        { t: "Structural unemployment", d: "Unemployment caused by a lasting mismatch between workers' skills or location and the jobs available." },
        { t: "Cyclical unemployment", d: "Unemployment caused by too little aggregate demand in a downturn of the business cycle." }
      ],
      example: {
        scenario: "A made-up town's shipyard closes after orders move overseas. Its welders cannot find work locally, while software firms in a distant city cannot fill vacancies.",
        steps: ["The jobs lost are not coming back when the economy picks up.", "The workers' skills and location do not match the vacancies."],
        answer: "This is structural unemployment; retraining and help with relocation fit it better than a general boost to demand."
      },
      traps: [
        "Treating disinflation as deflation: prices still rise during disinflation, only more slowly.",
        "Thinking borrowers lose from unexpected inflation: the real value of what they owe falls, so they gain.",
        "Dividing the unemployed by the whole population: the rate uses the labour force only.",
        "Calling job losses in a recession structural: if the jobs return when demand recovers, the unemployment is cyclical; it is structural only when the industry or skill is gone for good.",
        "Thinking everyone loses from inflation: borrowers and debtor governments gain, while savers, lenders and people on fixed incomes lose."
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
        "Under a fixed rate, a deliberate cut in the official value of the currency is a **devaluation** and a rise is a **revaluation**; depreciation and appreciation are the terms for market movements under a floating rate.",
        "Conversion: amount in currency B = amount in currency A x (units of B per unit of A). If 1 euro = 1.25 dollars, a $50,000 invoice costs 50,000 / 1.25 = 40,000 euros."
      ],
      terms: [
        { t: "Current account", d: "The part of the balance of payments recording trade in goods and services, income flows and current transfers." },
        { t: "Financial account", d: "The part of the balance of payments recording flows of direct, portfolio and other investment and of reserves." },
        { t: "Appreciation", d: "A rise in the value of a currency against other currencies under a floating rate." },
        { t: "Depreciation", d: "A fall in the value of a currency against other currencies under a floating rate." },
        { t: "Devaluation", d: "A deliberate cut by the authorities in the official value of a currency under a fixed exchange rate." }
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
        "According to **David Ricardo's** theory of comparative advantage, if each country specialises in the goods where it has a comparative advantage and trades, total world output rises, even if one country has an absolute advantage in everything.",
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
      stem: "The four main objectives of macroeconomic policy are economic growth, low and stable inflation, full employment and ________. Which word(s) correctly complete this sentence?",
      options: [
        "a sustainable balance of payments",
        "a balanced government budget",
        "a stable exchange rate"
      ],
      answer: 0,
      wrong: {
        1: "A balanced budget is a way of running fiscal policy, not one of the four core objectives.",
        2: "The exchange rate is a policy instrument or influence; the objective is the external position, the balance of payments."
      },
      why: "Governments aim for growth in real output, low and stable inflation, full employment and a balance of payments position that can be sustained.",
      rev: ["solve", "fact"] },
    { id: "a4a-02", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Marek Novotny is finance minister of a made-up country where unemployment has reached 8%. To bring it down quickly he cuts the basic rate of income tax. Over the next year spending grows strongly and aggregate demand rises towards the economy's full capacity. As capacity runs out, which objective is MOST likely to be put at risk?",
      options: [
        "Full employment",
        "Higher living standards",
        "Economic growth",
        "Low and stable inflation"
      ],
      answer: 3,
      wrong: {
        0: "Higher spending raises demand for labour, so employment improves rather than suffers.",
        1: "More output and income per person raise living standards in the short run.",
        2: "Extra spending raises output in the short run, which helps growth."
      },
      why: "When aggregate demand rises close to capacity, firms cannot raise output fast enough and prices are bid up. This is the short-run conflict between employment and inflation.",
      rev: ["solve", "fact"] },
    { id: "a4a-03", o: "a4a", type: "mc", marks: 1, diff: 1,
      stem: "As a policy objective, economic growth is best measured by a rise in ________ over time. Which word(s) correctly complete this sentence?",
      options: [
        "nominal GDP",
        "real GDP",
        "the value of exports"
      ],
      answer: 1,
      wrong: {
        0: "Nominal GDP (at current prices) can rise only because prices have risen, with no extra output.",
        2: "Exports are one part of aggregate demand, not total output."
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
      stem: "Ilse Marten is finance minister of the made-up country of Varnland, which has a large and growing current account deficit. She raises income tax to cut household spending, including spending on imports. Which of the following are likely in Varnland in the short run?\n1. Unemployment rises\n2. Inflationary pressure eases",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 2,
      wrong: {
        0: "Lower aggregate demand also eases inflation, so statement 2 is true as well.",
        1: "Lower spending on home output makes firms cut production and jobs, so statement 1 is true as well.",
        3: "A tax rise cuts aggregate demand, which has both effects."
      },
      why: "A tax rise cuts aggregate demand. That reduces imports and eases inflation, but firms also sell less at home and cut jobs: a conflict between external balance and employment.",
      rev: ["solve", "fact"] },
    { id: "a4a-08", o: "a4a", type: "mc", marks: 1, diff: 2,
      stem: "Which statement about the objective of full employment is correct?",
      options: [
        "It means every adult of working age has a paid job",
        "It allows for some people being between jobs at any time",
        "It is achieved whenever real GDP is rising"
      ],
      answer: 1,
      wrong: {
        0: "Some adults are not in the labour force, and frictional unemployment always exists.",
        2: "Output can grow while unemployment stays high, so rising real GDP does not by itself mean full employment."
      },
      why: "Full employment is the lowest unemployment that can be sustained. Frictional unemployment remains because people always take time to move between jobs.",
      rev: ["solve", "fact"] },
    { id: "a4a-09", o: "a4a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is an example of supply-side policy?",
      options: [
        "Cutting the base rate of interest",
        "Raising spending on unemployment benefits",
        "Funding training to raise workers' skills"
      ],
      answer: 2,
      wrong: {
        0: "This is monetary policy, which works on demand.",
        1: "This adds to demand; it does not raise productive capacity."
      },
      why: "Supply-side policy raises what the economy can produce, for example by improving the skills and productivity of the workforce.",
      rev: ["solve", "fact"] },
    { id: "a4a-10", o: "a4a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are instruments of macroeconomic policy rather than objectives?",
      options: [
        "Changing the rate of income tax",
        "Low and stable inflation",
        "Changing the official interest rate"
      ],
      answer: [0, 2],
      wrong: {
        1: "Low inflation is an objective that instruments aim to reach."
      },
      why: "Tax rates (fiscal policy) and interest rates (monetary policy) are tools the authorities change to pursue the four objectives.",
      rev: ["solve", "fact"] },
    { id: "a4a-11", o: "a4a", type: "num", marks: 2, diff: 2,
      stem: "A country's real GDP was $400 billion last year and $412 billion this year. What is its rate of economic growth, as a percentage to one decimal place?",
      answer: { value: 3, dp: 1, unit: "%" },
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
    { id: "a4a-13", o: "a4a", type: "mc", marks: 1, diff: 1,
      stem: "Expansionary fiscal and monetary policies work mainly by raising ________, which tends to increase growth and inflation and reduce unemployment. Which word(s) correctly complete this sentence?",
      options: [
        "aggregate supply",
        "potential output",
        "aggregate demand"
      ],
      answer: 2,
      wrong: {
        0: "Aggregate supply is what the economy can produce; supply-side policy, not demand-side policy, works on it.",
        1: "Potential output is the economy's capacity, raised by supply-side policy over the long run."
      },
      why: "Tax cuts, higher public spending and lower interest rates all add to total spending, aggregate demand. Contractionary policies cut it and have the opposite effects.",
      rev: ["solve", "fact"] },
    { id: "a4a-14", o: "a4a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT an objective of macroeconomic policy?",
      options: [
        "A set level of the base rate",
        "Steady growth in real GDP",
        "Low and stable inflation"
      ],
      answer: 0,
      wrong: {
        1: "Growth in real output is one of the four main objectives.",
        2: "Price stability is one of the four main objectives."
      },
      why: "The base rate is an instrument of monetary policy, changed to reach objectives such as low inflation; it is not an aim in itself.",
      rev: ["solve", "fact"] },
    { id: "a4a-15", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about conflicts between macroeconomic objectives true or false?",
      rows: [
        "Raising aggregate demand to cut unemployment can push up inflation",
        "Cutting aggregate demand to reduce a current account deficit tends to raise unemployment",
        "Faster growth in output always improves the current account",
        "Supply-side policies can raise output with less pressure on prices"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 0, 1, 0],
      why: "Demand-side measures move growth, employment and inflation together, and faster growth draws in imports, so it can worsen the current account. Supply-side policy raises capacity, easing the trade-off.",
      rev: ["solve", "fact"] },
    { id: "a4a-16", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Kwame Asante advises the government of a made-up country whose growth has been slow for a decade. He sends two statements to the minister.\n1. Supply-side policies such as funding training raise the economy's productive capacity over the long run.\n2. Cutting the official interest rate is a supply-side policy.\nWhich of his statements is correct?",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 0,
      wrong: {
        1: "An interest rate cut is monetary policy: it works on aggregate demand, not on capacity.",
        2: "Statement 2 is false: changing interest rates is a demand-side (monetary) measure.",
        3: "Statement 1 is true: training raises what the economy can produce."
      },
      why: "Supply-side policy raises productive capacity (training, competition, incentives). Fiscal and monetary policy, including interest rate changes, work on aggregate demand in the short run.",
      rev: ["solve", "fact"] },
    // a4b: the business cycle
    { id: "a4b-01", o: "a4b", type: "mc", marks: 1, diff: 1,
      stem: "Which sequence shows the phases of the business cycle in the usual order, starting from a downturn?",
      options: [
        "Recovery, recession, boom, depression",
        "Boom, recovery, depression, recession",
        "Recession, depression, recovery, boom"
      ],
      answer: 2,
      wrong: {
        0: "Recovery follows the trough; it does not come before a recession.",
        1: "Recovery leads into a boom, not away from one."
      },
      why: "Activity falls in recession, reaches its lowest point in depression, picks up in recovery and peaks in a boom before turning down again.",
      rev: ["solve", "fact"] },
    { id: "a4b-02", o: "a4b", type: "mc", marks: 1, diff: 1,
      stem: "A common working definition of a recession is ________ of falling real GDP. Which word(s) correctly complete this sentence?",
      options: [
        "one quarter",
        "two consecutive quarters",
        "two consecutive years"
      ],
      answer: 1,
      wrong: {
        0: "A single quarter's fall is not enough under the usual working definition.",
        2: "The usual definition counts quarters, not years; two years of decline would point to a deep recession or depression."
      },
      why: "Recession is commonly taken as two consecutive quarters in which real GDP falls.",
      rev: ["solve", "fact"] },
    { id: "a4b-03", o: "a4b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is most typical of the boom phase of the business cycle?",
      options: [
        "Large stocks of unsold goods",
        "Many firms with idle capacity",
        "Shortages of skilled workers"
      ],
      answer: 2,
      wrong: {
        0: "Stocks build up when sales fall, as in recession.",
        1: "Idle capacity marks recession and depression; in a boom capacity is stretched."
      },
      why: "In a boom demand is high and the economy is close to capacity, so labour and materials run short and wages and prices rise.",
      rev: ["solve", "fact"] },
    { id: "a4b-04", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the phases of the business cycle true or false?",
      rows: [
        "A depression is a deeper and longer trough than a recession",
        "Rising inflation and labour shortages are typical of recovery",
        "In a recession firms are left with spare capacity",
        "A recession is commonly taken as one quarter of falling real GDP"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 1, 0, 1],
      why: "A depression is a deep, prolonged trough. Labour shortages and rising inflation mark a boom, not recovery. Recession brings spare capacity and is commonly defined as two consecutive quarters of falling real GDP.",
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
      stem: "Fenella Ashby is sales director of Ashgrove Yachts, which builds luxury sailing boats that cost more than most homes. Real GDP has fallen for two consecutive quarters, unemployment is rising and banks have tightened their lending to households. Fenella is preparing next year's sales forecast. Which is the most likely effect on Ashgrove?",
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
      stem: "During a recession, which of the following businesses is likely to be LEAST affected?",
      options: [
        "A dealer in new luxury cars",
        "A discount food supermarket",
        "A maker of factory machinery"
      ],
      answer: 1,
      wrong: {
        0: "New luxury cars are costly and easy to postpone, so demand falls sharply.",
        2: "Capital goods suffer most as firms cut investment (the accelerator)."
      },
      why: "Basic food is a necessity, and in a recession shoppers trade down to cheaper stores, so a discount supermarket may hold or gain sales.",
      rev: ["solve", "fact"] },
    { id: "a4b-10", o: "a4b", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are likely effects of a recession on a typical business?",
      options: [
        "More customers paying late or failing to pay",
        "Difficulty recruiting staff at current wages",
        "Spare capacity in plant and equipment"
      ],
      answer: [0, 2],
      wrong: {
        1: "Unemployment rises in a recession, so recruiting is easier, not harder."
      },
      why: "Falling demand leaves firms with idle capacity, and customers short of cash pay late or fail, raising bad debts.",
      rev: ["solve", "fact"] },
    { id: "a4b-11", o: "a4b", type: "num", marks: 1, diff: 1,
      stem: "Real GDP was $500 billion in the first quarter and $495 billion in the second quarter. What was the percentage change in real GDP? Give a negative figure for a fall, to one decimal place.",
      answer: { value: -1, dp: 1, unit: "%" },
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
    { id: "a4b-13", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the effects of a recession true or false?",
      rows: [
        "Households tend to put off buying durable goods such as cars and furniture",
        "Government tax receipts rise as more people claim benefits",
        "Sellers of basic necessities are usually hit less than sellers of luxuries",
        "Firms find it easier to raise their selling prices"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 1, 0, 1],
      why: "Incomes and confidence fall, so postponable purchases are cut first while necessities hold up. Tax receipts fall and benefits rise (automatic stabilisers), and weak demand makes price rises harder.",
      rev: ["solve", "fact"] },
    { id: "a4b-14", o: "a4b", type: "mc", marks: 1, diff: 2,
      stem: "The idea that business investment depends on the rate of change of demand rather than its level is known as the ________ principle. Which word(s) correctly complete this sentence?",
      options: [
        "multiplier",
        "crowding-out",
        "accelerator"
      ],
      answer: 2,
      wrong: {
        0: "The multiplier is the rise in national income from an injection of spending, not what drives investment.",
        1: "Crowding out is the fall in private spending caused by government borrowing."
      },
      why: "Under the accelerator, firms invest to meet growth in demand, so a slowdown in that growth can cut investment sharply. This is why investment swings more than consumption.",
      rev: ["solve", "fact"] },
    { id: "a4b-15", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Dmitri Hollis is finance director of a builders' merchant. After two years of decline, real GDP has started to rise, order books are filling slowly and unemployment, though still high, has stopped rising. He makes two statements about this phase of the cycle.\n1. Firms are likely to bring idle capacity back into use before investing in new plant.\n2. Wage and price pressure is likely to be at its strongest in this phase.\nWhich of his statements is correct?",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 0,
      wrong: {
        1: "Wage and price pressure peaks in the boom, when capacity is stretched, not in recovery.",
        2: "Statement 2 describes a boom; in recovery there is still spare capacity and unemployment.",
        3: "Statement 1 is true: in recovery firms first use the capacity left idle in the downturn."
      },
      why: "This is recovery: output rises from a trough with spare capacity still available. Firms restock and use idle plant first; shortages and rising wages come later, in the boom.",
      rev: ["solve", "fact"] },
    { id: "a4b-16", o: "a4b", type: "match", marks: 2, diff: 3,
      stem: "Leah Brennan's firm makes packaging machinery for food producers. Sales growth in her customers' industries has slowed from 6% a year to 2%, although their sales are still rising. Leah has noticed that customers are postponing orders for new machines, and she wants to understand why. Are the following statements true or false?",
      rows: [
        "Orders for Leah's machines may fall even though her customers' sales are still rising",
        "This effect is explained by the multiplier",
        "Investment usually swings more than consumer spending over the cycle",
        "Automatic stabilisers work only when the government takes new decisions"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 1, 0, 1],
      why: "Under the accelerator, firms invest to meet growth in demand, so slower growth can cut machinery orders. That is why investment swings more than consumption. Automatic stabilisers need no new decisions.",
      rev: ["solve", "fact"] },
    // a4c: fiscal policy
    { id: "a4c-01", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "Fiscal policy is the government's use of ________ to influence the economy. Which word(s) correctly complete this sentence?",
      options: [
        "interest rates and the money supply",
        "public spending, taxation and borrowing",
        "tariffs, quotas and trade agreements"
      ],
      answer: 1,
      wrong: {
        0: "Interest rates and the money supply are the tools of monetary policy.",
        2: "Tariffs and quotas are tools of trade policy."
      },
      why: "Fiscal policy is about the government's budget: what it spends, what it raises in tax and how it borrows to cover any gap.",
      rev: ["solve", "fact"] },
    { id: "a4c-02", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "A government has a budget deficit when which of the following is true?",
      options: [
        "Imports exceed exports in a year",
        "Total past borrowing exceeds the value of GDP",
        "Spending exceeds revenue in a year"
      ],
      answer: 2,
      wrong: {
        0: "This describes a trade deficit, part of the balance of payments.",
        1: "Past borrowing is the national debt, not the deficit."
      },
      why: "The budget deficit is the shortfall of government revenue below government spending in a single year, financed by borrowing.",
      rev: ["solve", "fact"] },
    { id: "a4c-03", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is an example of expansionary fiscal policy?",
      options: [
        "Cutting the basic rate of income tax",
        "Raising the rate of value added tax",
        "Raising the central bank's base rate"
      ],
      answer: 0,
      wrong: {
        1: "A VAT rise takes spending power away, which is contractionary.",
        2: "This is monetary policy, and a rate rise is contractionary."
      },
      why: "A cut in income tax leaves households more disposable income to spend, which raises aggregate demand.",
      rev: ["solve", "fact"] },
    { id: "a4c-04", o: "a4c", type: "match", marks: 2, diff: 1,
      stem: "Classify each tax as direct or indirect.",
      rows: [
        "Corporation tax",
        "Value added tax",
        "Excise duty on fuel",
        "Income tax"
      ],
      cols: [
        "Direct tax",
        "Indirect tax"
      ],
      answer: [0, 1, 1, 0],
      why: "Direct taxes fall on income and wealth and are paid by the person taxed (corporation and income tax). Indirect taxes fall on spending and are collected through sellers (VAT and excise duties).",
      rev: ["solve", "fact"] },
    { id: "a4c-05", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "A tax is progressive when it takes ________ of income as income rises. Which word(s) correctly complete this sentence?",
      options: [
        "the same proportion",
        "a rising proportion",
        "a falling proportion"
      ],
      answer: 1,
      wrong: {
        0: "Taking the same proportion at every income is a proportional tax.",
        2: "Taking a falling proportion as income rises is a regressive tax."
      },
      why: "A progressive tax, such as income tax with higher-rate bands, takes a larger share of income from those who earn more.",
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
    { id: "a4c-07", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Lucia Ferrante, an economist at a made-up finance ministry, estimates that households spend 0.75 of every extra dollar of income they receive. The government plans to spend an extra $40 million on new hospitals and asks her for the effect on the economy as a whole. Using the simple multiplier, by how much will national income rise?",
      options: [
        "$30 million",
        "$53 million",
        "$120 million",
        "$160 million"
      ],
      answer: 3,
      wrong: {
        0: "This is only the first round of extra spending (40 x 0.75), not the final rise.",
        1: "This divides the injection by the MPC instead of by (1 - MPC).",
        2: "This is the rise beyond the first $40 million; the total rise is $40 million x 4."
      },
      why: "Multiplier = 1 / (1 - MPC) = 1 / 0.25 = 4. Each round of spending becomes someone's income, so national income rises by $40 million x 4 = $160 million.",
      rev: ["solve", "fact"] },
    { id: "a4c-08", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Other things being equal, which of the following would make an economy's multiplier larger?",
      options: [
        "A rise in the rate of income tax",
        "A rise in the marginal propensity to withdraw",
        "A rise in the share of extra income spent on imports",
        "A fall in the marginal propensity to save"
      ],
      answer: 3,
      wrong: {
        0: "Tax is a leakage: a higher rate takes more out of each round, so the multiplier falls.",
        1: "Saving, tax and imports together are the withdrawals; more withdrawal means a smaller multiplier.",
        2: "Imports are a leakage abroad, so more spending on them makes the multiplier smaller."
      },
      why: "The multiplier is 1 divided by the marginal propensity to withdraw (save + tax + import). If less of each extra dollar is saved, more is passed on as spending and the multiplier rises.",
      rev: ["solve", "fact"] },
    { id: "a4c-09", o: "a4c", type: "mr", marks: 2, diff: 2,
      stem: "Jonas Berg is a budget official in a made-up country whose government has promised to cut its budget deficit next year. He has been given a list of possible measures and must point out those that would help to meet the promise. Other things being equal, which TWO of the following would reduce the government's budget deficit?",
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
      stem: "Bella Corrin owns Corrin Electricals, a retailer of household appliances whose customers are mostly families on middle incomes. To reduce its budget deficit, the government raises the standard rate of VAT from 20% to 22%. Bella is reviewing her prices and sales forecast for next year. Which TWO of the following are likely effects on Corrin?",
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
        "Higher taxes push some firms to move production abroad"
      ],
      answer: 0,
      wrong: {
        1: "This is a leakage into imports, not crowding out.",
        2: "This describes relocation in response to tax, not crowding out."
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
    { id: "a4c-13", o: "a4c", type: "match", marks: 2, diff: 3,
      stem: "Ruth Achterberg is finance minister of the made-up state of Calvoria. Unemployment is 9% and growth is weak, but investors are worried about the size of the budget deficit, so she raises corporation tax and the higher rate of income tax. Are the following likely short-run effects of her measures true or false?",
      rows: [
        "Aggregate demand falls",
        "Unemployment rises further",
        "Inflationary pressure increases",
        "The budget deficit narrows, other things being equal"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 0, 1, 0],
      why: "Higher direct taxes cut disposable income and profits, so aggregate demand falls: unemployment rises even though it is already high, and inflation pressure eases. The minister has put the deficit first.",
      rev: ["solve", "fact"] },
    { id: "a4c-14", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about a rise in income tax is correct?\n1. It reduces households' disposable income and so cuts aggregate demand.\n2. It lowers unemployment when unemployment is already high.",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 0,
      wrong: {
        1: "A cut in aggregate demand raises unemployment; it does not lower it.",
        2: "Statement 2 is false: the level unemployment starts from does not change the direction of the effect.",
        3: "Statement 1 is true: higher income tax leaves households less to spend."
      },
      why: "Judge a tax change by its effect on aggregate demand. A rise in income tax cuts spending, so output and jobs fall, whatever the starting level of unemployment.",
      rev: ["solve", "fact"] },
    { id: "a4c-15", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "Value added tax (VAT) is an example of ________ tax. Which word(s) correctly complete this sentence?",
      options: [
        "a direct",
        "a progressive",
        "an indirect"
      ],
      answer: 2,
      wrong: {
        0: "A direct tax is levied on income or wealth and paid by the person taxed, such as income tax.",
        1: "VAT takes a larger share of income from low earners, who spend more of what they earn, so it is not progressive."
      },
      why: "VAT is charged on spending and collected through sellers, so it is an indirect tax, borne mostly by the final customer.",
      rev: ["solve", "fact"] },
    { id: "a4c-16", o: "a4c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following would NOT raise aggregate demand, other things being equal?",
      options: [
        "A cut in the basic rate of income tax",
        "A rise in public spending on schools",
        "A rise in the rate of corporation tax"
      ],
      answer: 2,
      wrong: {
        0: "A tax cut raises disposable income and consumer spending.",
        1: "Higher government spending is itself part of aggregate demand."
      },
      why: "A rise in corporation tax cuts firms' profits after tax and so their spending and investment: it is contractionary fiscal policy.",
      rev: ["solve", "fact"] },
    { id: "a4c-17", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Grace Mwangi, a tax adviser, writes two statements for a client's newsletter.\n1. A flat charge of the same amount for every adult is a regressive tax.\n2. Income tax with higher-rate bands for higher earners is a proportional tax.\nWhich of her statements is correct?",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 0,
      wrong: {
        1: "Higher-rate bands take a rising share of income, which makes the tax progressive, not proportional.",
        2: "Statement 2 is false: a proportional tax takes the same share of every income.",
        3: "Statement 1 is true: the same amount is a larger share of a small income."
      },
      why: "A flat charge takes a falling proportion of income as income rises, so it is regressive. Income tax with higher-rate bands takes a rising proportion, so it is progressive.",
      rev: ["solve", "fact"] },
    // a4d: monetary policy
    { id: "a4d-01", o: "a4d", type: "mc", marks: 1, diff: 1,
      stem: "Monetary policy is mainly concerned with ________. Which word(s) correctly complete this sentence?",
      options: [
        "public spending and taxation",
        "interest rates and the supply of money",
        "tariffs and quotas on imports"
      ],
      answer: 1,
      wrong: {
        0: "Public spending and taxation are fiscal policy.",
        2: "Tariffs and quotas are trade policy."
      },
      why: "Monetary policy works through the price of money (interest rates) and its quantity, and is usually run by the central bank.",
      rev: ["solve", "fact"] },
    { id: "a4d-02", o: "a4d", type: "mc", marks: 1, diff: 1,
      stem: "What is the most likely effect of a rise in interest rates on consumer spending?",
      options: [
        "It rises because savers earn more",
        "It is unaffected because rates affect only firms",
        "It falls because borrowing costs more"
      ],
      answer: 2,
      wrong: {
        0: "Higher rates encourage saving instead of spending.",
        1: "Households with mortgages and loans are directly affected."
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
      stem: "Which TWO of the following are usually functions of a central bank?",
      options: [
        "Setting the official short-term interest rate",
        "Setting the rates of income tax",
        "Acting as lender of last resort to banks",
        "Approving government spending plans",
        "Lending to households to buy homes"
      ],
      answer: [0, 2],
      wrong: {
        1: "Tax rates are set by the government as part of fiscal policy.",
        3: "Spending plans are approved by the government and legislature.",
        4: "Mortgage lending is done by commercial banks and building societies."
      },
      why: "A central bank runs monetary policy through the base rate and supports the banking system as lender of last resort; it also issues currency and manages the official reserves.",
      rev: ["solve", "fact"] },
    { id: "a4d-05", o: "a4d", type: "mc", marks: 1, diff: 2,
      stem: "Other things being equal, what is the likely effect on a country's floating exchange rate if its central bank raises interest rates?",
      options: [
        "It appreciates as foreign funds flow in",
        "It depreciates as exports become dearer",
        "It depreciates as savers move funds abroad"
      ],
      answer: 0,
      wrong: {
        1: "A dearer export price follows appreciation; it does not cause depreciation here.",
        2: "Higher home rates attract funds; savers have less reason to move abroad."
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
      stem: "Priya Mardale is managing director of Mardale Homes, which builds houses for first-time buyers, most of whom need a mortgage to buy. To bring inflation back to its target, the central bank raises its base rate by 1.5 percentage points. Priya is reviewing next year's building programme. Which is the most likely effect on Mardale?",
      options: [
        "More buyers, as savers have more to spend",
        "More buyers, as the currency appreciates",
        "No change, as house prices are fixed",
        "Fewer buyers, as mortgages cost more"
      ],
      answer: 3,
      wrong: {
        0: "Higher returns encourage saving rather than spending.",
        1: "A stronger currency does not make mortgages cheaper.",
        2: "House prices are set in the market and tend to fall when rates rise."
      },
      why: "Higher rates raise mortgage repayments, so fewer first-time buyers can afford or qualify for a loan, and demand for new homes falls.",
      rev: ["solve", "fact"] },
    { id: "a4d-08", o: "a4d", type: "mc", marks: 1, diff: 2,
      stem: "What is the main argument for giving a central bank independence over interest rates?",
      options: [
        "It allows rates to be cut before elections",
        "It lets the government fund its spending more cheaply",
        "It keeps rate decisions free of short-term politics"
      ],
      answer: 2,
      wrong: {
        0: "Independence is meant to prevent politically timed rate cuts.",
        1: "Independence is about credibility, not cheap government funding."
      },
      why: "An independent bank can raise rates when inflation requires it, even if unpopular, which makes its commitment to low inflation credible and keeps expectations low.",
      rev: ["solve", "fact"] },
    { id: "a4d-09", o: "a4d", type: "mc", marks: 1, diff: 2,
      stem: "Tobias Lund sits on the monetary policy committee of a made-up central bank with an inflation target of 2%. Inflation today is 2.2%, but the committee's forecast shows it reaching 3.5% in eighteen months' time as wage growth picks up. Tobias must cast his vote on the base rate. What is he most likely to vote for?",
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
    { id: "a4d-11", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "Anna Brennick is finance director of Brennick Ltd, which has a $2 million bank loan at a variable rate of interest. After a rise in the central bank's base rate, the bank raises the loan's rate from 4% to 5.5% a year. Anna must update the budget for interest. By how much will Brennick's annual interest cost rise?",
      options: [
        "$30,000",
        "$80,000",
        "$110,000",
        "$300,000"
      ],
      answer: 0,
      wrong: {
        1: "$80,000 is the old annual cost at 4%, not the rise.",
        2: "$110,000 is the new annual cost at 5.5%, not the rise.",
        3: "This treats a rise of 1.5 percentage points as 15%."
      },
      why: "On a variable-rate loan the whole balance reprices: 1.5% of $2 million is $30,000 a year ($110,000 - $80,000).",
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
    { id: "a4d-13", o: "a4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about a rise in the central bank's base rate true or false?",
      rows: [
        "Firms with variable-rate loans face higher interest costs",
        "The home currency tends to depreciate",
        "Aggregate demand tends to fall",
        "The full effect on inflation is usually felt within a month"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 1, 0, 1],
      why: "Dearer borrowing cuts spending and investment, so aggregate demand falls. Higher rates attract foreign funds, so the currency tends to appreciate. Monetary policy works with lags of a year or more.",
      rev: ["solve", "fact"] },
    { id: "a4d-14", o: "a4d", type: "mc", marks: 2, diff: 3,
      stem: "Sofia Lindgren, treasurer of Harrowby Retail, reads that the central bank has begun quantitative easing because its base rate is already close to zero. She notes two points for the board.\n1. The central bank is buying government bonds with newly created money.\n2. The aim is to raise long-term interest rates.\nWhich of her points is correct?",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 0,
      wrong: {
        1: "QE aims to lower long-term rates, not raise them.",
        2: "Point 2 is wrong: buying bonds pushes their prices up and long-term rates down.",
        3: "Point 1 is right: QE means buying financial assets, mainly government bonds, with new money."
      },
      why: "Under QE the central bank creates money electronically to buy assets, mainly government bonds. This raises the money supply and lowers long-term interest rates, supporting spending.",
      rev: ["solve", "fact"] },
    { id: "a4d-15", o: "a4d", type: "mc", marks: 1, diff: 1,
      stem: "The central bank's role of lending to commercial banks that cannot obtain funds elsewhere is known as ________. Which word(s) correctly complete this sentence?",
      options: [
        "banker to the government",
        "open market operations",
        "lender of last resort"
      ],
      answer: 2,
      wrong: {
        0: "As banker to the government the central bank holds the government's accounts and manages its borrowing.",
        1: "Open market operations are the buying and selling of government bonds to change the money supply."
      },
      why: "As lender of last resort, the central bank lends to banks that cannot borrow elsewhere, so that one bank's failure does not bring down the system.",
      rev: ["solve", "fact"] },
    { id: "a4d-16", o: "a4d", type: "match", marks: 2, diff: 2,
      stem: "Owen Pryce runs a car dealership. Most of his customers buy on credit, and he finances his stock of cars with a variable-rate bank loan. The central bank cuts its base rate from 5% to 4%. Are the following likely effects true or false?",
      rows: [
        "Demand for Owen's cars is likely to rise",
        "Saving becomes more attractive to households",
        "The home currency tends to appreciate",
        "The interest on Owen's stock loan falls"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 1, 1, 0],
      why: "Lower rates make credit cheaper, so spending on cars rises and variable-rate costs fall. Saving earns less, and lower rates tend to make foreign funds leave, so the currency tends to depreciate.",
      rev: ["solve", "fact"] },
    // a4e: inflation and unemployment
    { id: "a4e-01", o: "a4e", type: "mc", marks: 1, diff: 1,
      stem: "Demand-pull inflation occurs when ________ grows faster than the economy's capacity to produce. Which word(s) correctly complete this sentence?",
      options: [
        "aggregate demand",
        "aggregate supply",
        "the wage bill"
      ],
      answer: 0,
      wrong: {
        1: "Aggregate supply growing faster than demand would ease prices, not raise them.",
        2: "Rising wage costs cause cost-push inflation, not demand-pull."
      },
      why: "When aggregate demand outruns what the economy can produce, as in a boom, buyers bid up prices.",
      rev: ["solve", "fact"] },
    { id: "a4e-02", o: "a4e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is most likely to cause cost-push inflation?",
      options: [
        "A cut in income tax rates",
        "A boom in consumer borrowing",
        "A sharp rise in world oil prices"
      ],
      answer: 2,
      wrong: {
        0: "A tax cut raises spending power, which is a demand-side cause.",
        1: "More borrowing to spend raises demand."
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
      stem: "Inflation in a made-up economy jumps unexpectedly from 2% to 7%. Maria Costa, a journalist, is writing about who has lost out. She has a list of groups and wants to name only those whose real position has worsened. Which TWO of the following are most likely to lose from the unexpected rise in inflation?",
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
      answer: { value: 4, dp: 1, unit: "%" },
      steps: [
        "Change in index = 130 - 125 = 5.",
        "Inflation = 5 / 125 x 100 = 4.0%."
      ],
      why: "The inflation rate is the percentage change in the price index over the year, measured from the starting value.",
      rev: ["solve", "fact"] },
    { id: "a4e-08", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Daniel Osei, a labour market analyst, is given these figures for a made-up country: a working-age population of 50 million, of whom 32 million are in the labour force. Of the labour force, 1.6 million are unemployed and seeking work. He must report the unemployment rate on the usual definition. What is the unemployment rate?",
      options: [
        "3.2%",
        "5.0%",
        "5.3%",
        "64.0%"
      ],
      answer: 1,
      wrong: {
        0: "This divides by the whole working-age population, not the labour force.",
        2: "This divides by the employed (30.4 million) only; the labour force includes the unemployed.",
        3: "This is the share of the working-age population in the labour force, not the unemployment rate."
      },
      why: "Unemployment rate = unemployed / labour force x 100 = 1.6 / 32 x 100 = 5.0%. The labour force is those working or seeking work.",
      rev: ["solve", "fact"] },
    { id: "a4e-09", o: "a4e", type: "mc", marks: 1, diff: 2,
      stem: "Which policy is best suited to reducing structural unemployment?",
      options: [
        "Cutting interest rates to boost demand",
        "Retraining workers and helping them relocate",
        "Cutting VAT to encourage spending"
      ],
      answer: 1,
      wrong: {
        0: "More demand helps cyclical unemployment but does not fix a skills mismatch.",
        2: "A VAT cut raises demand, which suits cyclical unemployment."
      },
      why: "Structural unemployment comes from a mismatch of skills or location, so the remedy is to give workers new skills and help them move to where the jobs are.",
      rev: ["solve", "fact"] },
    { id: "a4e-10", o: "a4e", type: "mc", marks: 1, diff: 2,
      stem: "In the study of inflation, the costs to firms of changing prices and price lists are called ________ costs. Which word(s) correctly complete this sentence?",
      options: [
        "shoe-leather",
        "menu",
        "transaction"
      ],
      answer: 1,
      wrong: {
        0: "Shoe-leather costs are the time and effort spent managing cash to avoid holding money that loses value.",
        2: "Transaction costs are the general costs of making an exchange, not a named cost of inflation."
      },
      why: "Menu costs are the costs of reprinting price lists, menus and labels and updating systems each time prices change.",
      rev: ["solve", "fact"] },
    { id: "a4e-11", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Sam Telford owns Telford Bakeries. This year the bakery faces a 9% rise in flour prices after poor harvests abroad and a 6% rise in staff wages. Sam raises bread prices to protect the bakery's margin, although demand for bread in the town has not grown. What kind of inflation does this show?",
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
        "Tax revenue falls while benefit spending rises"
      ],
      answer: [0, 2],
      wrong: {
        1: "High unemployment weakens wage pressure rather than raising it."
      },
      why: "Unused labour means output forgone, and the government collects less tax while paying more in benefits.",
      rev: ["solve", "fact"] },
    { id: "a4e-13", o: "a4e", type: "match", marks: 2, diff: 2,
      stem: "Inflation in a made-up economy rises unexpectedly from 2% to 8%. Are the following statements true or false?",
      rows: [
        "A household repaying a fixed-rate mortgage gains",
        "A bank that has lent at a fixed rate of interest loses",
        "A pensioner whose pension is not linked to prices gains",
        "A saver earning a fixed 3% on deposits loses in real terms"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 0, 1, 0],
      why: "Unexpected inflation cuts the real value of fixed money sums. Borrowers repay debts worth less, so they gain; lenders, savers on fixed returns and people on fixed incomes lose.",
      rev: ["solve", "fact"] },
    { id: "a4e-14", o: "a4e", type: "match", marks: 2, diff: 2,
      stem: "Prices start rising faster than anyone expected. Is each of the following most likely to gain or lose in real terms?",
      rows: [
        "A government with large debts at fixed interest",
        "An employee on a salary fixed for the next three years",
        "A company that has issued long-term fixed-rate bonds",
        "A retired couple living on interest from fixed-rate savings"
      ],
      cols: [
        "Gains",
        "Loses"
      ],
      answer: [0, 1, 0, 1],
      why: "Debtors with fixed repayments gain as inflation cuts the real value of what they owe. Those whose income is fixed in money terms, from a salary or from interest, lose purchasing power.",
      rev: ["solve", "fact"] },
    { id: "a4e-15", o: "a4e", type: "match", marks: 2, diff: 3,
      stem: "Nadia Ferreira is studying job losses in the made-up region of Westmarch. Match each case to the kind of unemployment it shows.",
      rows: [
        "Staff at a coal-fired power station lose their jobs as the country switches to wind power for good",
        "Hotel cleaners at a beach resort are laid off every winter",
        "Car-plant workers are laid off as sales fall across the economy, and expect to be rehired when demand recovers",
        "A nurse who has moved to another city is looking for a new post"
      ],
      cols: [
        "Structural",
        "Cyclical",
        "Frictional",
        "Seasonal"
      ],
      answer: [0, 3, 1, 2],
      why: "Ask whether the job comes back: never (the industry has gone) is structural; next season is seasonal; when aggregate demand recovers is cyclical; a person between two jobs is frictional.",
      rev: ["solve", "fact"] },
    { id: "a4e-16", o: "a4e", type: "mc", marks: 1, diff: 1,
      stem: "Unemployment caused by too little aggregate demand during a recession is ________ unemployment. Which word(s) correctly complete this sentence?",
      options: [
        "structural",
        "frictional",
        "cyclical"
      ],
      answer: 2,
      wrong: {
        0: "Structural unemployment comes from a lasting change in industry or technology; those jobs do not return when demand recovers.",
        1: "Frictional unemployment is people between jobs, which exists even when demand is strong."
      },
      why: "Cyclical (demand-deficient) unemployment rises in a downturn and falls as aggregate demand recovers, so measures that raise demand fit it.",
      rev: ["solve", "fact"] },
    { id: "a4e-17", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Hana Novak is an economist at a bank. Inflation in her country has fallen from 5% to 2% over the year. She makes two statements in a briefing.\n1. Because inflation has fallen, the general price level is now falling.\n2. If prices did start to fall, the real burden of existing debts would rise.\nWhich of her statements is correct?",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 1,
      wrong: {
        0: "Statement 1 is false: a fall from 5% to 2% is disinflation; prices still rise, only more slowly.",
        2: "Statement 1 confuses disinflation with deflation, so only statement 2 holds.",
        3: "Statement 2 is true: under deflation the money owed is worth more in real terms."
      },
      why: "Disinflation is a fall in the rate of inflation, with prices still rising. Deflation is a fall in the price level, which raises the real value of debts and can make buyers delay spending.",
      rev: ["solve", "fact"] },
    // a4f: balance of payments and exchange rates
    { id: "a4f-01", o: "a4f", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following does the current account of the balance of payments record?",
      options: [
        "Purchases of foreign companies and shares",
        "Trade in goods and services, income and transfers",
        "Changes in the central bank's foreign currency reserves"
      ],
      answer: 1,
      wrong: {
        0: "Direct and portfolio investment is recorded in the financial account.",
        2: "Reserves are part of the financial account."
      },
      why: "The current account covers trade in goods and services plus primary income (such as dividends and interest) and secondary income (current transfers).",
      rev: ["solve", "fact"] },
    { id: "a4f-02", o: "a4f", type: "match", marks: 2, diff: 3,
      stem: "Using the current, capital and financial accounts of the balance of payments (the IMF framework), match each transaction to the account where it is recorded.",
      rows: [
        "A home firm exports machinery to a foreign buyer",
        "A home firm builds a new factory abroad",
        "Dividends are received from an overseas subsidiary",
        "The government forgives a debt owed by another country"
      ],
      cols: [
        "Current account",
        "Capital account",
        "Financial account"
      ],
      answer: [0, 2, 0, 1],
      why: "Exports and investment income are current account items; debt forgiveness is a capital transfer; building a factory abroad (direct investment) is a financial account flow.",
      rev: ["solve", "fact"] },
    { id: "a4f-03", o: "a4f", type: "mc", marks: 1, diff: 1,
      stem: "Under a floating exchange rate system, the exchange rate is set by ________. Which word(s) correctly complete this sentence?",
      options: [
        "the central bank buying and selling reserves",
        "supply and demand in the currency market",
        "the government in its annual budget"
      ],
      answer: 1,
      wrong: {
        0: "Central bank buying and selling to hold a target rate describes a fixed rate system.",
        2: "The budget sets spending and taxes, not the exchange rate."
      },
      why: "A floating rate moves freely with the supply of and demand for the currency in the foreign exchange market.",
      rev: ["solve", "fact"] },
    { id: "a4f-04", o: "a4f", type: "mc", marks: 1, diff: 1,
      stem: "A country's currency appreciates. What is the most likely effect on its exporters?",
      options: [
        "Their goods become cheaper for foreign buyers",
        "Their imported materials cost more at home",
        "Their goods become dearer for foreign buyers"
      ],
      answer: 2,
      wrong: {
        0: "Cheaper exports follow depreciation, not appreciation.",
        1: "A stronger currency makes imports cheaper at home."
      },
      why: "Each unit of foreign currency now buys less of the home currency, so foreign buyers must pay more of their own currency for the same goods.",
      rev: ["solve", "fact"] },
    { id: "a4f-05", o: "a4f", type: "mr", marks: 2, diff: 2,
      stem: "Sara Lindahl runs an engineering firm that sells most of its output abroad and buys some of its raw materials from foreign suppliers. Over six months her country's floating currency depreciates by 15% against the currencies of its main trading partners. She asks her finance team what this means. Which TWO of the following are likely results of the depreciation?",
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
    { id: "a4f-06", o: "a4f", type: "mc", marks: 1, diff: 1,
      stem: "A company in the eurozone buys goods invoiced at $50,000. The exchange rate is 1 euro = 1.25 US dollars. What do the goods cost in euros?",
      options: [
        "40,000 euros",
        "50,000 euros",
        "62,500 euros"
      ],
      answer: 0,
      wrong: {
        1: "This ignores the exchange rate: a dollar is worth less than a euro here.",
        2: "This multiplies by the rate; to turn dollars into euros at dollars per euro, divide."
      },
      why: "Each euro buys 1.25 dollars, so the cost in euros is $50,000 / 1.25 = 40,000 euros.",
      rev: ["solve", "fact"] },
    { id: "a4f-07", o: "a4f", type: "mc", marks: 1, diff: 2,
      stem: "Halberd Tools, based in the eurozone, is owed $100,000 by a US customer, payable in three months. Its finance manager, Ines Vogt, has not hedged the debt. Before the cash arrives, the euro strengthens from $1.15 to $1.25. Ines must report the effect to the board. What happens to the euro value of the receipt?",
      options: [
        "It falls",
        "It rises",
        "It is unchanged"
      ],
      answer: 0,
      wrong: {
        1: "A stronger euro means each dollar converts into fewer euros, not more.",
        2: "The dollar amount is fixed, but its euro value moves with the exchange rate."
      },
      why: "When the home currency appreciates, a fixed amount of foreign currency buys less of it: $100,000 is worth about 86,957 euros at 1.15 but 80,000 euros at 1.25. This is transaction exchange risk.",
      rev: ["solve", "fact"] },
    { id: "a4f-08", o: "a4f", type: "mc", marks: 2, diff: 2,
      stem: "Karin Lindqvist is purchasing director of Lindqvist Motors, which assembles cars for its home market using engines bought from abroad and priced in a foreign currency. Over the quarter the home currency appreciates by 10% against that currency. Karin is updating the budget for engine costs. What is the most likely effect on Lindqvist?",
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
        "It lets the market set the rate for a time"
      ],
      answer: 1,
      wrong: {
        0: "Selling the currency and cutting rates would push it down further.",
        2: "Letting the market set the rate abandons the fixed rate."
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
      stem: "Insurance sold to overseas clients is an example of ________ trade in the current account. Which word(s) correctly complete this sentence?",
      options: [
        "invisible",
        "visible",
        "financial"
      ],
      answer: 0,
      wrong: {
        1: "Visible trade is trade in goods, such as steel or cars.",
        2: "There is no financial trade in the current account; investment flows are in the financial account."
      },
      why: "Services such as insurance, banking, tourism and shipping are invisible trade, recorded with goods in the current account.",
      rev: ["solve", "fact"] },
    { id: "a4f-13", o: "a4f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the balance of payments true or false?",
      rows: [
        "Ignoring errors, a current account deficit is matched by a net surplus on the capital and financial accounts",
        "Foreign direct investment is recorded in the current account",
        "Money sent home by workers abroad is secondary income in the current account",
        "A floating exchange rate keeps the current account in balance at all times"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 1, 0, 1],
      why: "The accounts balance overall, so a current account deficit is financed by capital and financial inflows. FDI is a financial account flow; transfers sent home are secondary income. A floating rate adjusts over time, not instantly.",
      rev: ["solve", "fact"] },
    { id: "a4f-14", o: "a4f", type: "mc", marks: 2, diff: 2,
      stem: "Joaquim Duarte imports wine priced in euros into a made-up country with a floating currency, the florin. Over the year the florin depreciates by 12% against the euro, while euro wine prices do not change.\n1. His wine costs more in florins.\n2. Home-produced wines become more price-competitive against his imports.\nWhich of the statements is correct?",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 2,
      wrong: {
        0: "Dearer imports also make home-produced rivals relatively cheaper, so statement 2 is true too.",
        1: "Each euro now costs more florins, so statement 1 is true too.",
        3: "Depreciation makes imports dearer at home, so both statements hold."
      },
      why: "When the home currency depreciates, imports cost more in home currency. Importers like Joaquim face higher costs, and home producers competing with imports gain.",
      rev: ["solve", "fact"] },
    { id: "a4f-15", o: "a4f", type: "mc", marks: 1, diff: 2,
      stem: "A fall in the value of a floating currency against other currencies, caused by market forces, is called ________. Which word(s) correctly complete this sentence?",
      options: [
        "devaluation",
        "appreciation",
        "depreciation"
      ],
      answer: 2,
      wrong: {
        0: "Devaluation is a deliberate cut in the official value under a fixed rate, not a market fall.",
        1: "Appreciation is a rise in the value of a currency, not a fall."
      },
      why: "Under a floating rate, market falls and rises are depreciation and appreciation; devaluation and revaluation are official changes under a fixed rate.",
      rev: ["solve", "fact"] },
    { id: "a4f-16", o: "a4f", type: "match", marks: 2, diff: 3,
      stem: "Elena Petrova's firm sells machine parts to customers in a made-up country whose central bank holds a fixed exchange rate against the dollar. Elena prices her contracts in that country's currency and is deciding whether she needs to protect herself against exchange risk. Are the following statements true or false?",
      rows: [
        "To stop the currency falling, the central bank buys it with its reserves",
        "Exchange risk on Elena's contracts is lower than under a floating rate",
        "The fixed rate leaves interest rates free to target home conditions only",
        "A deliberate cut in the fixed rate is called a depreciation"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [0, 0, 1, 1],
      why: "A fixed rate is held by buying or selling the currency from reserves and by setting interest rates, so rates are tied to the exchange rate. It gives traders more certainty. An official cut is a devaluation.",
      rev: ["solve", "fact"] },
    // a4g: international trade, protectionism and trading blocs
    { id: "a4g-01", o: "a4g", type: "mc", marks: 1, diff: 1,
      stem: "A country has a comparative advantage in a good when which of the following is true?",
      options: [
        "It produces more of the good than any other country",
        "It produces the good at a lower opportunity cost",
        "It exports more of the good than it imports"
      ],
      answer: 1,
      wrong: {
        0: "Producing more describes size or absolute advantage, not comparative advantage.",
        2: "Trade patterns are an outcome, not the definition."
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
        "Members allow workers to move freely between them"
      ],
      answer: 0,
      wrong: {
        1: "Removing internal tariffs is common to both forms.",
        2: "Free movement of labour is a feature of a single market."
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
        "Larger markets allow economies of scale"
      ],
      answer: [1, 2],
      wrong: {
        0: "Free trade exposes declining industries to competition rather than protecting them."
      },
      why: "Countries specialising by comparative advantage produce more in total, and access to wider markets lets firms grow and cut unit costs.",
      rev: ["solve", "fact"] },
    { id: "a4g-09", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Chidi Okafor is export manager of Okafor Textiles, which sells shirts to retailers in the made-up country of Pellara. To protect its own clothing makers, Pellara's government imposes a 15% tariff on imported shirts. Chidi must explain to the board what this means for the firm. What is the most likely effect on Okafor?",
      options: [
        "Its sales in Pellara rise as the tariff signals quality",
        "Its shirts are banned from sale in Pellara",
        "It may sell any number of shirts but at a fixed price",
        "Its shirts become dearer to buyers in Pellara"
      ],
      answer: 3,
      wrong: {
        0: "A tariff is a tax that raises the price; it does not signal quality.",
        1: "A ban is an embargo, not a tariff.",
        2: "A tariff does not fix prices or limit quantity."
      },
      why: "A tariff is a tax on imports. It raises the price of Okafor's shirts in Pellara, making them less competitive against local producers, unless Okafor cuts its own price.",
      rev: ["solve", "fact"] },
    { id: "a4g-10", o: "a4g", type: "mc", marks: 1, diff: 2,
      stem: "What is the most likely effect of an import quota on the home market for a good?",
      options: [
        "Imports are taxed and prices stay the same",
        "Home producers face more competition from foreign firms",
        "Supply is restricted and home prices tend to rise"
      ],
      answer: 2,
      wrong: {
        0: "A quota limits quantity rather than taxing imports.",
        1: "Home producers face less competition when imports are capped."
      },
      why: "A quota caps the quantity of imports, so total supply is lower than under free trade and the home price tends to rise.",
      rev: ["solve", "fact"] },
    { id: "a4g-11", o: "a4g", type: "mc", marks: 1, diff: 1,
      stem: "What is the main role of the World Trade Organization?",
      options: [
        "To promote freer trade and settle trade disputes",
        "To lend to member countries with balance of payments problems",
        "To fund development projects in poorer nations"
      ],
      answer: 0,
      wrong: {
        1: "Lending for payments problems is the role of the International Monetary Fund.",
        2: "Development lending is the role of the World Bank."
      },
      why: "The WTO provides rules for international trade, hosts negotiations to reduce barriers and settles disputes between member countries.",
      rev: ["solve", "fact"] },
    { id: "a4g-12", o: "a4g", type: "mc", marks: 2, diff: 3,
      stem: "In Country North one worker-day makes 12 shirts or 4 tables. In Country South one worker-day makes 9 shirts or 6 tables. What is the opportunity cost of one table in Country South?",
      options: [
        "0.7 shirts",
        "1.5 shirts",
        "3.0 shirts",
        "9.0 shirts"
      ],
      answer: 1,
      wrong: {
        0: "This is the number of tables given up for one shirt (6 / 9), turned the wrong way round.",
        2: "This is the opportunity cost of a table in North (12 / 4), not South.",
        3: "This is the number of shirts a worker-day makes, not the cost of one table."
      },
      why: "Opportunity cost is what is given up: in South a table costs 9 / 6 = 1.5 shirts, against 3 in North, so South has the comparative advantage in tables.",
      rev: ["solve", "fact"] },
    { id: "a4g-13", o: "a4g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about trade policy true or false?",
      rows: [
        "Members of a free trade area all charge the same tariff on imports from outside",
        "A customs union has a common external tariff",
        "A quota limits the quantity of a good that may be imported",
        "A tariff on imported steel lowers costs for home car makers that use it"
      ],
      cols: [
        "True",
        "False"
      ],
      answer: [1, 0, 0, 1],
      why: "In a free trade area each member keeps its own tariffs on outsiders; a common external tariff marks a customs union. A quota limits quantity, and a tariff makes imported inputs dearer.",
      rev: ["solve", "fact"] },
    { id: "a4g-14", o: "a4g", type: "mc", marks: 1, diff: 1,
      stem: "Selling exports abroad at a price below cost, or below the price charged at home, is known as ________. Which word(s) correctly complete this sentence?",
      options: [
        "an embargo",
        "a subsidy",
        "dumping"
      ],
      answer: 2,
      wrong: {
        0: "An embargo is a total ban on trade in a good or with a country.",
        1: "A subsidy is a payment to producers; it may make dumping possible but is not the pricing itself."
      },
      why: "Dumping is pricing exports below cost or below the home price. Preventing it is one of the arguments used for protection.",
      rev: ["solve", "fact"] },
    { id: "a4g-15", o: "a4g", type: "mc", marks: 2, diff: 3,
      stem: "According to David Ricardo's theory of comparative advantage, which of the following statements is correct?\n1. Two countries can both gain from trade even if one of them is better at producing every good.\n2. Each country should produce only the goods in which it has an absolute advantage.",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 0,
      wrong: {
        1: "Specialising by absolute advantage is the idea Ricardo's theory goes beyond; statement 1 is the core of it.",
        2: "Statement 2 is false: specialisation should follow comparative, not absolute, advantage.",
        3: "Statement 1 is true: gains from trade depend on differences in opportunity cost."
      },
      why: "Ricardo showed that what matters is opportunity cost. If each country specialises where its opportunity cost is lower and trades, total output rises, even when one country is better at everything.",
      rev: ["solve", "fact"] },
    { id: "a4g-16", o: "a4g", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a cost of protectionism?",
      options: [
        "Support for infant industries",
        "Higher prices for consumers",
        "Retaliation by other countries"
      ],
      answer: 0,
      wrong: {
        1: "Tariffs and quotas raise the prices consumers pay, a cost of protection.",
        2: "Other countries may respond with barriers of their own, a cost of protection."
      },
      why: "Shielding infant industries while they grow is an argument used for protection, not a cost of it.",
      rev: ["solve", "fact"] },
    { id: "a4g-17", o: "a4g", type: "mc", marks: 2, diff: 3,
      stem: "Arjun Mehta's company makes bicycles in a made-up country that has just joined a customs union. He notes two points for his board.\n1. Bicycles the company sells to other members of the union will face no tariffs.\n2. His country can still set its own tariff on bicycle parts imported from outside the union.\nWhich of his points is correct?",
      options: [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      answer: 0,
      wrong: {
        1: "Point 2 is false: members of a customs union charge a common external tariff.",
        2: "Point 2 describes a free trade area, not a customs union.",
        3: "Point 1 is true: trade between members of a customs union is free of tariffs."
      },
      why: "A customs union is a free trade area plus a common external tariff, so members trade freely with each other but cannot set their own tariffs on outsiders.",
      rev: ["solve", "fact"] }
  ],

  mtq: [
    { id: "mtq-a4-01", area: "a", o: ["a4b", "a4d", "a4e", "a4f"], off: true,
      scenario: "Kestrel Components makes precision parts in the made-up country of Ostravia, which has a floating currency, the crown. Kestrel exports 60% of its output and buys most of its steel from abroad, priced in dollars. Ostravia's economy is growing well above its long-run trend: unemployment is at a record low, firms report shortages of skilled engineers and household spending is rising fast. Inflation has reached 6% against the central bank's target of 2%, although import prices have been steady. The central bank has just raised its base rate from 3% to 4.5%, and since then the crown has risen against the dollar.",
      items: [
        { id: "mtq-a4-01-1", type: "mc", marks: 1, diff: 1,
          stem: "Which phase of the business cycle is Ostravia in?",
          options: [
            "Recession",
            "Recovery",
            "Boom",
            "Depression"
          ],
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
          options: [
            "Cost-push inflation",
            "Demand-pull inflation",
            "Imported inflation"
          ],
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
      rev: ["solve", "fact"] },
    { id: "mtq-a4-02", area: "a", o: ["a4b", "a4d", "a4e", "a4f"],
      scenario: "Marta Ilves is finance director of Kestrel Components, which makes precision parts in the made-up country of Ostravia. Ostravia has a floating currency, the crown. Kestrel exports 60% of its output and buys most of its steel from abroad, priced in dollars. Ostravia's economy is growing well above its long-run trend: unemployment is at a record low, firms report shortages of skilled engineers and household spending is rising fast. Inflation has reached 6% against the central bank's target of 2%, although import prices have been steady. The central bank has just raised its base rate from 3% to 4.5%, and since then the crown has risen against the dollar.",
      items: [
        { id: "mtq-a4-02-1", type: "match", marks: 2, diff: 2,
          stem: "Marta has written four statements for Kestrel's board. Is each statement true or false?",
          rows: [
            "Ostravia is in the boom phase of the business cycle",
            "The inflation is mainly cost-push",
            "The rise in the base rate is meant to reduce aggregate demand",
            "The rise in the base rate is likely to weaken the crown"
          ],
          cols: [
            "True",
            "False"
          ],
          answer: [0, 1, 0, 1],
          why: "Growth above trend, record low unemployment and skill shortages mark a boom; spending outrunning capacity with steady import prices is demand-pull inflation. Higher rates cut aggregate demand and attract foreign funds, strengthening the crown.",
          rev: ["solve", "fact"] },
        { id: "mtq-a4-02-2", type: "mr", marks: 2, diff: 2,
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
