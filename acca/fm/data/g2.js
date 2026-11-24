// ACCA FM part G2: Why exchange and interest rates move. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).g2 = {
  lessons: {
    g2a: {
      cap: "Why currencies move",
      tldr: "Exchange rates follow supply and demand for a currency: trade, capital flows, inflation and interest rates, linked by four-way equivalence.",
      icon: "arrows",
      points: [
        { h: "Supply and demand", t: "An exchange rate is the **price of one currency in another**. It rises when demand for the currency grows (foreigners buying exports or assets) and falls when supply grows (residents buying imports or assets abroad)." },
        { h: "Balance of payments", t: "A **current account deficit** (imports exceed exports) means more of the currency is sold than bought for trade, pushing it **down** unless capital inflows fill the gap." },
        { h: "Capital flows", t: "Investors move money to where **real returns** are higher. High interest rates or an attractive stock market draw capital in and **strengthen** the currency; speculation and government intervention also move rates." },
        { h: "Purchasing power parity", t: "**PPP** says exchange rates adjust so that goods cost the same everywhere: the currency with **higher inflation** is expected to **weaken** by the inflation difference." },
        { h: "Interest rate parity", t: "**IRP** says the **forward rate** differs from spot by the interest rate difference, so no one can profit by borrowing in one currency and lending in another with the risk hedged. The higher-interest currency trades at a forward **discount**." },
        { h: "The Fisher effect", t: "**(1 + i) = (1 + r)(1 + h)**: the nominal interest rate i reflects the real rate r and expected inflation h. If real rates are equal everywhere, interest differences mirror inflation differences." },
        { h: "Four-way equivalence", t: "Put together: **interest differences = inflation differences = expected change in spot = forward premium or discount**. So the forward rate is an unbiased forecast of the future spot rate, in theory." },
        { h: "In practice", t: "PPP holds only over the **long term**; trade barriers, transport costs, non-traded goods, speculation and intervention push rates away from it. IRP holds closely, because banks set forwards from interest rates." }
      ],
      visual: {
        kind: "cycle", title: "Four-way equivalence",
        steps: [
          { h: "Interest difference", t: "Nominal rates differ between two currencies" },
          { h: "Inflation difference", t: "Fisher: equal real rates, so inflation differs alike" },
          { h: "Expected spot change", t: "PPP: higher-inflation currency weakens" },
          { h: "Forward rate", t: "IRP: forward reflects the interest difference" }
        ]
      },
      terms: [
        { t: "Purchasing power parity", d: "The theory that exchange rates move so that the same goods cost the same in every country, so higher inflation weakens a currency." },
        { t: "Interest rate parity", d: "The theory that the forward exchange rate differs from the spot rate by the difference in the two currencies' interest rates." },
        { t: "Fisher effect", d: "The link between nominal interest rates, real interest rates and inflation: (1 + i) = (1 + r)(1 + h)." },
        { t: "Four-way equivalence", d: "The combined theory that interest rate differences, inflation differences, expected spot rate changes and forward premiums or discounts all match." },
        { t: "Balance of payments", d: "The record of a country's transactions with the rest of the world: trade in goods and services, income, and capital flows." }
      ],
      example: {
        scenario: "The real interest rate is 2% a year in both a dollar country and a euro country. Expected inflation is 3% a year in the dollar country and 5% in the euro country.",
        steps: [
          "Dollar nominal rate = 1.02 x 1.03 - 1 = 5.06%.",
          "Euro nominal rate = 1.02 x 1.05 - 1 = 7.10%.",
          "The euro has the higher inflation and the higher interest rate.",
          "By PPP the euro is expected to weaken against the dollar; by IRP it trades at a forward discount of the same size."
        ],
        answer: "Equal real rates mean the euro's higher inflation shows up in a higher nominal rate, a forward discount and an expected fall in its spot value."
      },
      traps: [
        { wrong: "A high interest rate always makes a currency stronger.", right: "High real rates attract capital; a high nominal rate caused by high inflation goes with an expected fall in the currency." },
        { wrong: "The higher-interest currency trades at a forward premium.", right: "It trades at a forward discount, offsetting the extra interest earned." },
        { wrong: "PPP predicts next month's exchange rate well.", right: "It is a long-term theory; short-term rates are moved by capital flows and speculation." },
        { wrong: "Four-way equivalence means forwards are a good bet.", right: "In theory the forward rate equals the expected spot rate, so hedging costs nothing on average." }
      ],
      check: {
        q: "Under purchasing power parity, which currency is expected to weaken?",
        options: ["The one with the higher inflation", "The one with the lower inflation", "The one with the larger economy"],
        answer: 0,
        why: "Higher inflation erodes a currency's purchasing power, so PPP expects it to fall by the inflation difference."
      }
    },
    g2b: {
      cap: "Forecasting rates",
      tldr: "PPP forecasts future spot rates from inflation; IRP gives forward rates from interest rates. Both use S0 x (1 + c) / (1 + b).",
      icon: "chart",
      points: [
        { h: "The quote first", t: "Rates are quoted as units of one currency per **one unit of the base currency**, e.g. €1.2000 = $1. In the formulae, **b is the base** currency (the $1) and **c the counter** currency (the €)." },
        { h: "PPP forecast", t: "**S1 = S0 x (1 + hc) ÷ (1 + hb)**, where h is each currency's inflation. With the counter currency's inflation higher, S1 rises: more of it is needed per $1, so it has weakened." },
        { h: "Several years", t: "For year n, apply the ratio **n times**: Sn = S0 x [(1 + hc) ÷ (1 + hb)]^n, or roll forward year by year from the last forecast. Never multiply the difference by n." },
        { h: "IRP forward rate", t: "**F0 = S0 x (1 + ic) ÷ (1 + ib)**, where i is each currency's interest rate **for the period**. For three months, divide annual rates by 4; for six months, by 2." },
        { h: "Part of a year", t: "For a PPP forecast over **less than a year**, pro-rate each annual inflation rate by **months ÷ 12**, as with IRP: three months at 12% a year is 3%. Keep the counter currency's rate on top." },
        { h: "Working backwards", t: "Rearrange to find an implied rate: (1 + ic) = F0 ÷ S0 x (1 + ib), and the same for inflation with PPP. Check the answer by putting it back in." },
        { h: "Using forecasts", t: "In foreign investment appraisal, forecast each year's spot rate with PPP, then **divide** foreign currency cash flows by the rate (foreign per $1) to get dollars." },
        { h: "Sense check", t: "The currency with the **higher** inflation or interest rate must end with **more units per $1** (weaker). If your answer moves the other way, the c and b rates are swapped." }
      ],
      visual: {
        kind: "flow", title: "A PPP forecast, step by step",
        steps: [
          { h: "Read the quote", t: "Counter currency per one unit of base" },
          { h: "Match the rates", t: "hc for the counter, hb for the base" },
          { h: "Apply the ratio", t: "S1 = S0 x (1 + hc) ÷ (1 + hb)" },
          { h: "Repeat each year", t: "Multiply by the ratio again for each year" },
          { h: "Sense check", t: "Higher-inflation currency ends weaker" }
        ]
      },
      terms: [
        { t: "Spot rate", d: "The exchange rate for buying or selling a currency for delivery now." },
        { t: "Forward rate", d: "An exchange rate agreed today for buying or selling a currency on a set future date." },
        { t: "Base currency", d: "The currency of which one unit is quoted, such as the $1 in €1.2000 = $1." },
        { t: "Forward discount", d: "When a currency is worth less in the forward market than at spot, so fewer units of the other currency are given for it forward." }
      ],
      example: {
        scenario: "The spot rate is 6.0000 pesos = $1. Inflation is expected to be 8% a year in the peso country and 3% in the dollar country. Interest rates for one year are 9% in pesos and 4% in dollars.",
        steps: [
          "Pesos are the counter currency c, dollars the base b.",
          "PPP spot in one year = 6.0000 x 1.08 ÷ 1.03 = 6.2913 pesos per $1.",
          "PPP spot in two years = 6.2913 x 1.08 ÷ 1.03 = 6.5967 pesos per $1.",
          "IRP one-year forward = 6.0000 x 1.09 ÷ 1.04 = 6.2885 pesos per $1."
        ],
        answer: "The peso is expected to weaken to 6.2913 per $1 in a year and 6.5967 in two; the one-year forward is 6.2885."
      },
      traps: [
        { wrong: "Use annual interest rates for a three-month forward.", right: "Use the rate for the period: annual rate ÷ 4." },
        { wrong: "Use annual inflation rates for a six-month PPP forecast.", right: "Halve each rate first, as for IRP: (1 + hc ÷ 2) ÷ (1 + hb ÷ 2)." },
        { wrong: "Invert the ratio when the home currency is the counter currency.", right: "The ratio always follows the quote: counter currency's rate on top, base currency's below." },
        { wrong: "Put the base currency's rate on top.", right: "The counter currency (the one quoted per $1) goes on top." },
        { wrong: "For two years, add twice the difference in rates.", right: "Apply the ratio twice: compound, not add." },
        { wrong: "Multiply foreign cash flows by a foreign-per-$ rate.", right: "Divide by it to get dollars." }
      ],
      check: {
        q: "The spot rate is €1.1000 = $1. Euro inflation is 4% and dollar inflation 2%. Which expression gives the PPP rate in one year?",
        options: ["1.1000 x 1.04 ÷ 1.02", "1.1000 x 1.02 ÷ 1.04", "1.1000 x 1.02"],
        answer: 0,
        why: "S1 = S0 x (1 + hc) ÷ (1 + hb), with the euro as counter currency: 1.1000 x 1.04 ÷ 1.02."
      }
    },
    g2c: {
      cap: "The yield curve",
      tldr: "The yield curve plots yields against time to maturity; expectations, liquidity preference and market segmentation explain its shape.",
      icon: "growth",
      points: [
        { h: "What it shows", t: "The **term structure of interest rates** is the pattern of yields on similar debt (usually government bonds) of different maturities. Drawn as a graph it is the **yield curve**." },
        { h: "Normal curve", t: "Usually the curve **slopes upwards**: longer-term debt pays a higher yield than short-term debt." },
        { h: "Liquidity preference", t: "**Liquidity preference theory**: investors prefer cash now and want a **premium** to tie money up for longer, so long-term yields are higher. This explains the normal upward slope." },
        { h: "Expectations theory", t: "**Expectations theory**: the shape reflects expected **future short-term rates**. If rates are expected to fall, long yields can drop below short yields: an **inverted** curve." },
        { h: "Market segmentation", t: "**Market segmentation theory**: different investors work in different maturity ranges (banks short, pension funds and insurers long), so supply and demand in each **segment** set its yield, and the curve can have kinks." },
        { h: "Policy and the curve", t: "Central bank policy rates set the **short end**. Government borrowing and buying or selling bonds affect longer yields." },
        { h: "Why managers care", t: "The curve shows the **cost of borrowing** for different terms and hints at expected rate changes, helping decide between short and long debt and fixed or floating rates." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Two yield curves",
        x: "Years to maturity", y: "Yield (%)",
        series: [
          { label: "Normal", points: [[1, 2.0], [3, 2.8], [5, 3.4], [10, 4.0], [20, 4.4]] },
          { label: "Inverted", points: [[1, 5.0], [3, 4.5], [5, 4.1], [10, 3.8], [20, 3.6]] }
        ],
        note: "A normal curve slopes up; an inverted curve slopes down when short-term rates are expected to fall."
      },
      terms: [
        { t: "Term structure of interest rates", d: "The relationship between the yields on similar debt and the time left until it is repaid." },
        { t: "Yield curve", d: "A graph of the yields on similar debt against their time to maturity." },
        { t: "Liquidity preference theory", d: "The theory that investors want a higher return for lending for longer, so long-term yields are normally higher." },
        { t: "Expectations theory", d: "The theory that the shape of the yield curve reflects what investors expect short-term interest rates to be in the future." },
        { t: "Market segmentation theory", d: "The theory that short-term and long-term debt markets have different investors, so each part of the yield curve is set by its own supply and demand." },
        { t: "Inverted yield curve", d: "A yield curve on which short-term yields are higher than long-term yields." }
      ],
      traps: [
        { wrong: "An inverted curve means long-term borrowing is risky.", right: "It usually means short-term rates are expected to fall." },
        { wrong: "Liquidity preference explains an inverted curve.", right: "It explains the upward slope; expectations theory explains inversion." },
        { wrong: "Every part of the curve moves together.", right: "Market segmentation says each segment has its own supply and demand." },
        { wrong: "The yield curve is for one company's debt only.", right: "It is usually drawn for government debt, a benchmark for all borrowers." }
      ],
      check: {
        q: "Which theory explains why the yield curve normally slopes upwards?",
        options: ["Market segmentation theory", "Liquidity preference theory", "Purchasing power parity"],
        answer: 1,
        why: "Investors want a premium for tying money up for longer, so longer-term yields are normally higher."
      }
    }
  },
  questions: [
    // g2a: why exchange rates move
    {
      id: "g2a-01", o: "g2a", type: "mc", marks: 2, diff: 1,
      stem: "A country's imports have grown much faster than its exports for several years, and capital flows into the country are small. What is most likely to happen to its currency?",
      options: ["It will strengthen", "It will weaken", "It will stay fixed", "It will move only if inflation changes"],
      answer: 1,
      wrong: { 0: "Paying for imports means selling the currency, which pushes it down, not up.", 2: "A floating currency moves with supply and demand.", 3: "Trade flows affect the currency directly through supply and demand, whatever inflation does." },
      why: "A current account deficit means more of the currency is supplied to buy imports than is demanded for exports; without capital inflows to fill the gap, it weakens.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-02", o: "g2a", type: "num", marks: 2, diff: 1,
      stem: "The real interest rate is 2.5% a year and expected inflation is 4% a year. Using the Fisher formula, what is the nominal interest rate? Give your answer as a percentage to two decimal places.",
      answer: { value: 6.6, dp: 2, unit: "%" },
      steps: [
        "(1 + i) = (1 + r)(1 + h) = 1.025 x 1.04 = 1.066.",
        "i = 1.066 - 1 = 0.066, or 6.60%."
      ],
      why: "The Fisher formula compounds the real rate and inflation; simply adding them gives 6.5%, which ignores the cross term.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-03", o: "g2a", type: "mc", marks: 2, diff: 2,
      stem: "Interest rate parity predicts that the currency with the higher interest rate will ________ in the forward market. Which words correctly complete this sentence?",
      options: ["trade at a forward discount", "trade at the spot rate", "trade at a forward premium", "be fixed by the central bank"],
      answer: 0,
      wrong: { 1: "Different interest rates make the forward rate differ from spot.", 2: "A premium would let investors earn the higher interest and gain on the currency too, which arbitrage removes.", 3: "IRP is a market relationship, not a central bank decision." },
      why: "Under IRP the forward discount on the high-interest currency offsets its extra interest, so a hedged investment earns the same in either currency.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-04", o: "g2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would tend to strengthen a country's currency?",
      options: [
        "A rise in its inflation rate above its trading partners'",
        "A rise in its real interest rates",
        "The central bank selling its own currency for foreign reserves",
        "Strong foreign demand for its exports",
        "A fall in its exports with imports unchanged"
      ],
      answer: [1, 3],
      wrong: { 0: "Higher inflation erodes purchasing power, so PPP expects the currency to weaken.", 2: "Selling its own currency adds to supply and pushes it down.", 4: "A worse trade balance means more of the currency is sold than bought." },
      why: "Higher real returns attract capital inflows, and foreigners buying exports must buy the currency: both raise demand for it.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-05", o: "g2a", type: "match", marks: 2, diff: 2,
      stem: "Match each relationship to the theory that states it.",
      rows: [
        "Nominal interest rates reflect real rates and expected inflation",
        "The forward rate differs from spot by the interest rate difference",
        "The spot rate moves to offset the inflation difference",
        "The forward rate is an unbiased predictor of the future spot rate"
      ],
      cols: ["Purchasing power parity", "Interest rate parity", "Fisher effect", "Expectations theory"],
      answer: [2, 1, 0, 3],
      why: "Fisher links nominal and real rates with inflation; IRP sets the forward rate from interest rates; PPP moves spot with inflation; the expectations link says forward equals expected spot, completing four-way equivalence.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-06", o: "g2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Purchasing power parity holds closely over periods of a few weeks. (2) Interest rate parity holds closely because banks set forward rates from interest rate differences. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: PPP is a long-term tendency; short-term rates are driven by capital flows and speculation.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: arbitrage keeps forward rates in line with interest rates." },
      why: "IRP is enforced by arbitrage and how banks price forwards. PPP is broken in the short run by trade barriers, transport costs, non-traded goods and capital flows.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-07", o: "g2a", type: "num", marks: 2, diff: 2,
      stem: "The nominal interest rate in a country is 7% a year and expected inflation is 4% a year. Using the Fisher formula, what is the real interest rate? Give your answer as a percentage to two decimal places.",
      answer: { value: 2.88, dp: 2, unit: "%" },
      steps: [
        "(1 + r) = (1 + i) ÷ (1 + h) = 1.07 ÷ 1.04 = 1.028846.",
        "r = 0.028846, or 2.88% to two decimal places."
      ],
      why: "Rearranging the Fisher formula gives the real rate; subtracting inflation from the nominal rate (3%) is only an approximation.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-08", o: "g2a", type: "mc", marks: 2, diff: 3,
      stem: "Bram Osei notes that a country's nominal interest rates have risen sharply, but only because expected inflation has risen by the same amount; real rates are unchanged. According to four-way equivalence, what should happen to its currency?",
      options: [
        "It should strengthen, as higher rates attract capital",
        "It should be unaffected, as real rates have not changed",
        "It should weaken, to offset the higher inflation",
        "It should strengthen forward and weaken at spot"
      ],
      answer: 2,
      wrong: { 0: "Capital is attracted by higher real returns; here the extra interest only matches inflation.", 1: "Higher inflation erodes purchasing power, so PPP expects the currency to fall.", 3: "A higher interest rate gives a forward discount, not a premium." },
      why: "With real rates equal, the interest difference mirrors the inflation difference, and PPP expects the higher-inflation currency to weaken; its forward rate shows a discount.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-09", o: "g2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a reason why purchasing power parity may fail to hold?",
      options: [
        "Transport costs between countries",
        "Tariffs and other trade barriers",
        "Goods and services that cannot be traded",
        "Free trade in identical goods"
      ],
      answer: 3,
      wrong: { 0: "Transport costs stop prices being equalised, so they are a reason PPP fails.", 1: "Trade barriers block the arbitrage PPP needs.", 2: "Housing and haircuts cannot be traded, so their prices are not equalised." },
      why: "PPP rests on the law of one price, which free trade in identical goods supports. Costs, barriers and non-traded goods are what push rates away from PPP.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-10", o: "g2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about exchange rate theory true or false?",
      rows: [
        "A current account surplus tends to strengthen a currency.",
        "If four-way equivalence holds, hedging with forwards gains on average.",
        "Speculation can move exchange rates away from PPP for long periods.",
        "Under IRP, the higher-interest currency trades at a forward discount."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "A surplus means more demand for the currency. If forward rates equal expected spot rates, forwards neither gain nor lose on average. Speculative capital flows can dominate for long periods. IRP gives the high-interest currency a forward discount.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-11", o: "g2a", type: "mc", marks: 2, diff: 2,
      stem: "Under the international Fisher effect, the expected change in the spot rate between two currencies is equal to ________. Which words correctly complete this sentence?",
      options: [
        "the difference in their real interest rates",
        "the difference in their nominal interest rates",
        "the difference in their growth rates",
        "the difference in their current account balances"
      ],
      answer: 1,
      wrong: { 0: "Real rates are assumed equal, so their difference is nil.", 2: "Growth rates are not part of the four-way relationships.", 3: "Trade balances affect supply and demand, but are not the international Fisher relationship." },
      why: "With equal real rates, nominal interest differences reflect inflation differences, which PPP says drive the change in the spot rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-12", o: "g2a", type: "mr", marks: 2, diff: 3,
      stem: "A central bank wants to stop its currency falling. Which TWO actions would help?",
      options: [
        "Raising its policy interest rate",
        "Printing money to buy government bonds",
        "Buying its own currency with foreign reserves",
        "Cutting its policy interest rate",
        "Removing limits on residents investing abroad"
      ],
      answer: [0, 2],
      wrong: { 1: "Creating money adds to supply and tends to weaken the currency.", 3: "Lower rates reduce the return on the currency and tend to push it down.", 4: "More investment abroad means residents sell the currency." },
      why: "Higher rates attract capital, and buying the currency adds to demand for it: both support its value.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-13", o: "g2a", type: "mc", marks: 2, diff: 2,
      stem: "Real interest rates are 1.5% in both a dollar country and a pound country. Expected inflation is 2% in the dollar country and 5% in the pound country. According to four-way equivalence, which statement is correct?",
      options: [
        "The pound's nominal interest rate is higher, and the pound is expected to weaken",
        "The pound's nominal interest rate is higher, and the pound is expected to strengthen",
        "Both nominal interest rates are equal, at 1.5%",
        "The dollar's nominal interest rate is higher, and the dollar is expected to weaken"
      ],
      answer: 0,
      wrong: { 1: "Higher inflation erodes the pound's purchasing power, so it is expected to weaken.", 2: "Nominal rates add inflation to the real rate, so they differ.", 3: "The dollar has the lower inflation, so the lower nominal rate, and is expected to strengthen." },
      why: "By Fisher, the pound's nominal rate is about 6.6% against the dollar's 3.5%. By PPP, the higher-inflation pound weakens.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-14", o: "g2a", type: "mc", marks: 2, diff: 2,
      stem: "Why does interest rate parity hold in well-run currency markets?",
      options: [
        "Central banks set forward rates by law",
        "Investors expect inflation rates to be equal",
        "Exports and imports always balance",
        "Arbitrage removes any risk-free gain from borrowing in one currency and lending in another"
      ],
      answer: 3,
      wrong: { 0: "Forward rates are set by banks and the market, not by law.", 1: "IRP uses interest rates and needs no view of inflation.", 2: "Trade balances do not set forward rates." },
      why: "If a forward rate gave a risk-free gain, dealers would borrow, convert, invest and sell forward until the gain vanished.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2a-15", o: "g2a", type: "mc", marks: 2, diff: 3,
      stem: "Gilda Nyambura, an investor, says: 'The forward rate shows the euro at a discount to the dollar, so the market is betting the euro will fall.' What does four-way equivalence say about her view?",
      options: [
        "The discount reflects only the bank's dealing margin",
        "The discount reflects the interest difference, which also predicts the expected fall",
        "The discount means the euro will certainly fall by that amount",
        "The discount shows the euro has lower interest rates than the dollar"
      ],
      answer: 1,
      wrong: { 0: "The margin is the bid-offer spread; the discount comes from interest rates.", 2: "The forward is an unbiased forecast in theory, not a certain outcome.", 3: "A forward discount means the euro has the higher interest rate." },
      why: "The forward discount comes from the interest difference (IRP). With four-way equivalence, the same difference predicts the expected change in spot, so the forward is an unbiased forecast, not a guarantee.",
      rev: ["solve", "fact"]
    },
    // g2b: forecasting with PPP and IRP
    {
      id: "g2b-01", o: "g2b", type: "num", marks: 2, diff: 1,
      stem: "The spot rate is €1.2000 = $1. Inflation is expected to be 5% a year in the euro area and 2% in the dollar country. Using purchasing power parity, what is the expected spot rate in one year? Give your answer in euros per $1 to four decimal places.",
      answer: { value: 1.2353, dp: 4, unit: "€ per $1" },
      steps: [
        "The euro is the counter currency c and the dollar the base b.",
        "S1 = S0 x (1 + hc) ÷ (1 + hb) = 1.2000 x 1.05 ÷ 1.02.",
        "S1 = 1.235294, or €1.2353 = $1."
      ],
      why: "The euro has the higher inflation, so more euros are needed per $1 in a year: it is expected to weaken.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-02", o: "g2b", type: "mc", marks: 2, diff: 2,
      stem: "The spot rate is 8.4000 pesos = $1. Inflation is expected to be 9% a year in the peso country and 2% in the dollar country. Using purchasing power parity, what is the expected spot rate in two years?",
      options: ["8.9765 pesos = $1", "9.5760 pesos = $1", "7.3557 pesos = $1", "9.5925 pesos = $1"],
      answer: 3,
      wrong: { 0: "This is the forecast for one year only.", 1: "This adds the 7% difference twice instead of applying the ratio twice.", 2: "This puts the dollar's inflation on top, so the peso wrongly strengthens." },
      why: "S2 = 8.4000 x (1.09 ÷ 1.02)^2 = 9.5925 pesos per $1: the ratio is applied once for each year.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-03", o: "g2b", type: "num", marks: 2, diff: 1,
      stem: "The spot rate is €1.1500 = $1. One-year interest rates are 3% in euros and 5% in dollars. Using interest rate parity, what is the one-year forward rate? Give your answer in euros per $1 to four decimal places.",
      answer: { value: 1.1281, dp: 4, unit: "€ per $1" },
      steps: [
        "F0 = S0 x (1 + ic) ÷ (1 + ib), with the euro as c and the dollar as b.",
        "F0 = 1.1500 x 1.03 ÷ 1.05 = 1.128095.",
        "F0 = €1.1281 = $1."
      ],
      why: "The dollar has the higher interest rate, so it trades at a forward discount: fewer euros per $1 forward than at spot.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-04", o: "g2b", type: "mc", marks: 2, diff: 2,
      stem: "The spot rate is 1.5000 francs = $1. Annual interest rates are 6% in francs and 2% in dollars. Using interest rate parity, what is the six-month forward rate?",
      options: ["1.5297 francs = $1", "1.5588 francs = $1", "1.4709 francs = $1", "1.4434 francs = $1"],
      answer: 0,
      wrong: { 1: "This uses the annual rates without halving them for six months.", 2: "This puts the dollar rate on top, after halving.", 3: "This puts the dollar rate on top and uses annual rates." },
      why: "Six-month rates are 3% and 1%: F0 = 1.5000 x 1.03 ÷ 1.01 = 1.5297 francs per $1.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-05", o: "g2b", type: "mc", marks: 2, diff: 1,
      stem: "The spot rate is 4.0000 dinars = $1. Inflation is expected to be 3% in the dinar country and 6% in the dollar country. Which of the following is correct under purchasing power parity?",
      options: [
        "The dinar is expected to weaken, to more than 4.0000 per $1",
        "The dinar is expected to stay at 4.0000 per $1",
        "The dinar is expected to strengthen, to fewer than 4.0000 per $1",
        "The dollar is expected to strengthen against the dinar"
      ],
      answer: 2,
      wrong: { 0: "The dinar has the lower inflation, so it gains value, not loses it.", 1: "Different inflation rates mean the rate is expected to change.", 3: "The dollar has the higher inflation, so it is expected to weaken." },
      why: "S1 = 4.0000 x 1.03 ÷ 1.06 = 3.8868: fewer dinars per $1, so the lower-inflation dinar strengthens.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-06", o: "g2b", type: "num", marks: 2, diff: 2,
      stem: "The spot rate is 2.0000 krona = $1 and the rate expected in one year under purchasing power parity is 2.0800 krona = $1. Inflation in the dollar country is expected to be 2%. What inflation rate is expected in the krona country? Give your answer as a percentage to two decimal places.",
      answer: { value: 6.08, dp: 2, unit: "%" },
      steps: [
        "S1 = S0 x (1 + hc) ÷ (1 + hb), so (1 + hc) = S1 ÷ S0 x (1 + hb).",
        "(1 + hc) = 2.0800 ÷ 2.0000 x 1.02 = 1.0608.",
        "hc = 6.08%."
      ],
      why: "Rearranging the PPP formula gives the implied inflation; adding the 4% rise in the rate to 2% (6%) is only an approximation.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-07", o: "g2b", type: "mc", marks: 2, diff: 3,
      stem: "The spot rate is 1.4000 francs = $1 and the one-year forward rate is 1.3720 francs = $1. The one-year dollar interest rate is 4%. What one-year franc interest rate is implied by interest rate parity?",
      options: ["2.00%", "6.12%", "1.92%", "1.96%"],
      answer: 2,
      wrong: { 0: "This subtracts the 2% forward discount from 4%, an approximation.", 1: "This divides spot by forward, inverting the formula.", 3: "This takes the discount as a share of the forward rate (2.04%) and subtracts it from 4%." },
      why: "(1 + ic) = F0 ÷ S0 x (1 + ib) = 1.3720 ÷ 1.4000 x 1.04 = 1.0192, so the franc rate is 1.92%.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-08", o: "g2b", type: "num", marks: 2, diff: 2,
      stem: "The spot rate is 3.2000 dinars = $1. Annual interest rates are 8% in dinars and 4% in dollars. Using interest rate parity, what is the three-month forward rate? Give your answer in dinars per $1 to four decimal places.",
      answer: { value: 3.2317, dp: 4, unit: "dinars per $1" },
      steps: [
        "Three-month rates: dinars 8% ÷ 4 = 2%; dollars 4% ÷ 4 = 1%.",
        "F0 = 3.2000 x 1.02 ÷ 1.01 = 3.231683.",
        "F0 = 3.2317 dinars = $1."
      ],
      why: "IRP uses the interest rates for the forward period, so annual rates are divided by four for three months.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-09", o: "g2b", type: "num", marks: 2, diff: 3,
      stem: "Pruvenza Co, a dollar company, expects a net cash flow of €500,000 from a project in year 2. The spot rate is €1.2500 = $1, and inflation is expected to be 4% a year in the euro area and 2% in the dollar country. Using purchasing power parity to forecast the rate, what is the year 2 cash flow in dollars? Give your answer to the nearest $.",
      answer: { value: 384763, dp: 0, unit: "$" },
      steps: [
        "Year 2 rate = 1.2500 x (1.04 ÷ 1.02)^2 = 1.299577 euros per $1.",
        "Dollar cash flow = €500,000 ÷ 1.299577 = $384,763."
      ],
      why: "Forecast the year's spot rate with PPP, applying the inflation ratio once a year, then divide the euro flow by the euros-per-dollar rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-10", o: "g2b", type: "mc", marks: 2, diff: 2,
      stem: "The spot rate is 15.0000 rand = $1. Inflation is expected to be 7% a year in the rand country and 3% in the dollar country. Using purchasing power parity, what is the expected spot rate in three years?",
      options: ["16.8163 rand = $1", "16.8000 rand = $1", "13.3799 rand = $1", "16.1877 rand = $1"],
      answer: 0,
      wrong: { 1: "This adds the 4% difference three times instead of compounding the ratio.", 2: "This puts the dollar's inflation on top, so the rand wrongly strengthens.", 3: "This is the forecast for two years, not three." },
      why: "S3 = 15.0000 x (1.07 ÷ 1.03)^3 = 16.8163 rand per $1.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-11", o: "g2b", type: "match", marks: 2, diff: 2,
      stem: "The spot rate is €0.9000 = $1. Are the following statements true or false?",
      rows: [
        "If euro interest rates are higher than dollar rates, the forward rate is above €0.9000 per $1.",
        "If dollar inflation is higher than euro inflation, PPP expects the rate to rise above €0.9000 per $1.",
        "For a six-month forward, annual interest rates are halved.",
        "A forward rate below €0.9000 per $1 means the dollar trades at a forward premium."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Higher euro rates give more euros per $1 forward. Higher dollar inflation weakens the dollar, so fewer euros per $1. Period rates are used. Fewer euros per $1 forward means the dollar is at a forward discount.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-12", o: "g2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about forecasting exchange rates. (1) A PPP forecast for year 3 applies the inflation ratio three times to the spot rate. (2) An IRP forward rate for nine months uses three-quarters of each annual interest rate. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: nine months is three-quarters of a year.", 1: "Statement 1 is also correct: the ratio compounds once a year.", 3: "Both statements describe the methods correctly." },
      why: "PPP forecasts compound year by year; IRP uses the interest rate for the period of the forward, here 9/12 of the annual rate (simple interest, as usual for short periods).",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-13", o: "g2b", type: "num", marks: 2, diff: 2,
      stem: "The spot rate is 7.2000 pesos = $1. One-year interest rates are 10% in pesos and 3.5% in dollars. Using interest rate parity, what is the one-year forward rate? Give your answer in pesos per $1 to four decimal places.",
      answer: { value: 7.6522, dp: 4, unit: "pesos per $1" },
      steps: [
        "F0 = 7.2000 x 1.10 ÷ 1.035 = 7.652174.",
        "F0 = 7.6522 pesos = $1."
      ],
      why: "The peso has the higher interest rate, so more pesos are given per $1 forward: the peso trades at a forward discount.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-14", o: "g2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a limitation of using purchasing power parity to forecast exchange rates for a project's cash flows?",
      options: [
        "Future inflation rates are themselves estimates",
        "Exchange rates can stray from PPP for long periods",
        "Government intervention can hold rates away from PPP",
        "The forecast uses the spot rate known today"
      ],
      answer: 3,
      wrong: { 0: "Errors in forecast inflation carry straight into the forecast rate, so this is a limitation.", 1: "Rates often depart from PPP for years, so this is a limitation.", 2: "Intervention can stop rates following inflation, so this is a limitation." },
      why: "Starting from today's known spot rate is a strength, not a weakness; the limitations are uncertain inflation and the many forces that push rates away from PPP.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-15", o: "g2b", type: "mc", marks: 2, diff: 3,
      stem: "The spot rate is $1.3000 = £1 (dollars per pound). Inflation is expected to be 4% a year in the pound country and 2% in the dollar country. Using purchasing power parity, what is the expected rate in one year?",
      options: ["$1.3255 = £1", "$1.2750 = £1", "$1.3260 = £1", "$1.3520 = £1"],
      answer: 1,
      wrong: { 0: "This treats the dollar as the base currency, but the quote is dollars per one pound, so the pound is the base.", 2: "This adds the 2% inflation difference to the rate, moving it the wrong way.", 3: "This applies the pound's inflation only, ignoring dollar inflation." },
      why: "Here the pound is the base b and the dollar the counter c: S1 = 1.3000 x 1.02 ÷ 1.04 = 1.2750. The higher-inflation pound buys fewer dollars.",
      rev: ["solve", "fact"]
    },
    // g2c: the term structure and yield curves
    {
      id: "g2c-01", o: "g2c", type: "mc", marks: 2, diff: 1,
      stem: "A graph of the yields on government bonds against their time to maturity is called the ________. Which words correctly complete this sentence?",
      options: ["yield curve", "capital market line", "security market line", "efficient frontier"],
      answer: 0,
      wrong: { 1: "The capital market line relates the return on portfolios to their total risk.", 2: "The security market line relates the return on a security to its beta.", 3: "The efficient frontier shows the best portfolios for each level of risk." },
      why: "The yield curve shows the term structure of interest rates: yields on similar debt for different maturities.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-02", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Long-term government bonds yield 4.5% and short-term bills yield 2%. Which theory explains this by investors wanting extra return for tying their money up for longer?",
      options: ["Market segmentation theory", "Expectations theory", "Liquidity preference theory", "Interest rate parity"],
      answer: 2,
      wrong: { 0: "Market segmentation explains the curve by separate investor groups in each maturity range.", 1: "Expectations theory explains the curve by expected future short-term rates.", 3: "Interest rate parity links forward exchange rates to interest rates, not the yield curve." },
      why: "Liquidity preference theory says investors need a premium to give up liquidity for longer, giving the normal upward slope.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-03", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Short-term government yields are 5.2% and ten-year yields are 3.9%. According to expectations theory, what does this suggest?",
      options: [
        "Investors expect short-term interest rates to fall",
        "Investors expect short-term interest rates to rise",
        "Investors want a premium for lending long-term",
        "Long-term debt is in short supply"
      ],
      answer: 0,
      wrong: { 1: "Expected rises would push long yields above short ones.", 2: "A liquidity premium would make long yields higher, not lower.", 3: "Scarce long-term debt would be a market segmentation explanation, not expectations theory." },
      why: "An inverted curve under expectations theory means long yields average expected future short rates, which are expected to be lower than today's.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-04", o: "g2c", type: "match", marks: 2, diff: 2,
      stem: "Match each explanation of the yield curve to its theory.",
      rows: [
        "Pension funds buy long-dated bonds and banks buy short-dated ones, so each range has its own yield",
        "Long yields reflect the short-term rates investors expect in future",
        "Investors want a premium for lending for longer"
      ],
      cols: ["Expectations theory", "Liquidity preference theory", "Market segmentation theory"],
      answer: [2, 0, 1],
      why: "Separate investor groups in each maturity range is segmentation; expected future short rates is expectations theory; a premium for longer lending is liquidity preference.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-05", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Liquidity preference theory explains why the yield curve normally slopes upwards. (2) Market segmentation theory can explain a kink in the yield curve. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: heavy demand in one segment lowers its yield, giving a kink.", 1: "Statement 1 is also correct: the liquidity premium gives the upward slope.", 3: "Both statements are correct." },
      why: "A liquidity premium raises long yields, giving the normal slope. If supply and demand are set separately in each segment, one segment can be out of line with its neighbours.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-06", o: "g2c", type: "mr", marks: 2, diff: 2,
      stem: "The yield curve, normally rising, has become inverted. Which TWO conclusions can a finance director reasonably draw?",
      options: [
        "The market expects short-term rates to fall",
        "Long-term fixed-rate debt is cheaper than short-term debt now",
        "Liquidity preference has become stronger",
        "Short-term rates are certain to rise",
        "Inflation is expected to rise sharply"
      ],
      answer: [0, 1],
      wrong: { 2: "A stronger liquidity premium would steepen the normal slope, not invert it.", 3: "An inverted curve points to expected falls, and nothing is certain.", 4: "Expected higher inflation would push long yields up, steepening the curve." },
      why: "An inverted curve means long yields are below short yields, so long-term fixed debt costs less now, and expectations theory reads it as a forecast of falling short-term rates.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-07", o: "g2c", type: "mc", marks: 2, diff: 1,
      stem: "Which part of the yield curve does a central bank's policy interest rate affect most directly?",
      options: ["The long end", "The short end", "Only bonds over twenty years", "No part of it"],
      answer: 1,
      wrong: { 0: "Long yields depend more on expected future rates, inflation and bond supply.", 2: "The very long end is the part least tied to today's policy rate.", 3: "The policy rate is the anchor for short-term market rates." },
      why: "The policy rate sets the cost of overnight and short-term money, so it anchors the short end of the curve.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-08", o: "g2c", type: "mc", marks: 2, diff: 3,
      stem: "Kofi Darrow, treasurer of Ambrevet Co, sees a steeply rising yield curve and believes it reflects expected rises in short-term rates. Ambrevet needs to borrow for ten years. Which choice is most consistent with his view?",
      options: [
        "Borrow at a floating rate to benefit from today's low short rates",
        "Borrow short-term and refinance every year",
        "Delay borrowing until short-term rates have risen",
        "Borrow at a fixed rate for ten years now"
      ],
      answer: 3,
      wrong: { 0: "Floating-rate debt would cost more as the expected rises happen.", 1: "Rolling over short-term debt would pay the higher future rates.", 2: "Waiting would mean borrowing after rates have risen." },
      why: "If short rates are expected to rise, fixing the rate now locks in today's ten-year yield and protects against the rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-09", o: "g2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the yield curve true or false?",
      rows: [
        "The yield curve is usually drawn from government bond yields.",
        "An inverted curve has long-term yields above short-term yields.",
        "Expectations theory alone would give a flat curve if no change in rates were expected.",
        "Market segmentation theory says investors move freely between maturities."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Government debt is the usual benchmark. Inverted means short yields are higher. With no expected change, expectations theory gives a flat curve. Segmentation says investors keep to their own maturity ranges.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-10", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "The government starts buying large amounts of its own long-dated bonds. What is the most likely effect on the yield curve?",
      options: [
        "Long-term yields fall, flattening the curve",
        "Long-term yields rise, steepening the curve",
        "Short-term yields rise above long-term yields at once",
        "There is no effect, as only expectations matter"
      ],
      answer: 0,
      wrong: { 1: "Buying bonds raises their prices, which lowers their yields.", 2: "Buying long bonds acts on long yields; it does not directly lift short yields.", 3: "Supply and demand in each segment also affect yields." },
      why: "Extra demand raises the price of long-dated bonds and so lowers their yield, which flattens a rising curve.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-11", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the main theories used to explain the shape of the yield curve?",
      options: ["Expectations theory", "Liquidity preference theory", "Market segmentation theory", "Purchasing power parity theory"],
      answer: 3,
      wrong: { 0: "Expectations theory explains the curve by expected future short rates.", 1: "Liquidity preference explains the upward slope.", 2: "Market segmentation explains the curve by separate investor groups." },
      why: "Purchasing power parity explains exchange rate movements through inflation, not the term structure of interest rates.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-12", o: "g2c", type: "mc", marks: 2, diff: 3,
      stem: "The yield curve is flat at 3%. Under liquidity preference theory, what does this imply investors expect short-term rates to do?",
      options: [
        "Stay the same",
        "Fall slightly, offsetting the liquidity premium",
        "Rise slightly, adding to the liquidity premium",
        "Rise sharply"
      ],
      answer: 1,
      wrong: { 0: "With a liquidity premium, unchanged rates would give a rising curve, not a flat one.", 2: "Expected rises plus a premium would give a rising curve.", 3: "Sharp expected rises would give a steeply rising curve." },
      why: "Long yields include a premium for liquidity. For the curve to be flat, expected future short rates must be a little lower than today's, cancelling the premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-13", o: "g2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following help explain why a company would watch the yield curve?",
      options: [
        "It shows the cost of borrowing for different terms",
        "It shows the company's own credit rating",
        "It gives the market's view of future interest rates",
        "It sets the company's cost of equity",
        "It shows the forward exchange rate"
      ],
      answer: [0, 2],
      wrong: { 1: "A credit rating is set by an agency; the curve is for government debt.", 3: "The cost of equity comes from models such as CAPM, not the yield curve.", 4: "Forward exchange rates come from interest rate parity, not the yield curve itself." },
      why: "The curve shows benchmark yields by term, a guide to the cost of debt of each length, and its shape hints at expected rate changes, which helps choose fixed or floating debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-14", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Under market segmentation theory, what would happen if insurance companies sharply increased their demand for long-dated bonds?",
      options: [
        "Short-term yields would fall to match",
        "Long-term yields would rise",
        "Long-term yields would fall, with little effect on short yields",
        "The whole curve would move up together"
      ],
      answer: 2,
      wrong: { 0: "Segmentation means demand in one segment has little effect on others.", 1: "Extra demand raises bond prices, so yields fall, not rise.", 3: "The theory says segments move separately, not together." },
      why: "In a segmented market, demand from long-term investors sets long yields: more demand raises prices and lowers yields at the long end only.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2c-15", o: "g2c", type: "mc", marks: 2, diff: 1,
      stem: "What shape does the yield curve normally have?",
      options: ["Sloping downwards", "Flat", "Sloping upwards", "Falling then rising"],
      answer: 2,
      wrong: { 0: "A downward slope is an inverted curve, which is unusual.", 1: "A flat curve is a passing state, not the normal shape.", 3: "A dip and rise is an occasional kink, not the normal shape." },
      why: "Normally longer-term debt pays higher yields, mainly because of the liquidity premium, so the curve slopes upwards.",
      rev: ["solve", "fact"]
    },
    {
      id: "g2b-16", o: "g2b", type: "mc", marks: 2, diff: 2,
      stem: "The spot rate today is 5.0000 pesos = $1. Inflation is expected to be 12% a year in the peso country and 4% a year in the US. Lucia, a treasury analyst at a US company, needs the purchasing power parity forecast of the spot rate in three months' time. Taking a quarter of each annual inflation rate for the three months, what is the forecast?",
      options: ["5.3846 pesos = $1", "4.9029 pesos = $1", "5.0990 pesos = $1", "5.4000 pesos = $1"],
      answer: 2,
      wrong: { 0: "This uses the full annual rates, which gives the forecast for one year, not three months.", 1: "This inverts the ratio, putting the dollar (base) inflation on top: 5.0000 x 1.01 ÷ 1.03.", 3: "This adds the 8% difference in annual rates to the spot rate: a difference, not a ratio, and for a full year." },
      why: "For three months take 3/12 of each annual rate: 3% for pesos (the counter currency) and 1% for dollars (the base). S = 5.0000 x 1.03 ÷ 1.01 = 5.0990 pesos per $1.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-17", o: "g2b", type: "num", marks: 2, diff: 2,
      stem: "Ottery Co, a US company, will pay a UK supplier in six months. The spot rate is £0.7800 = $1. Inflation is expected to be 5% a year in the UK and 3% a year in the US. Using purchasing power parity, and taking half of each annual rate for the six months, what is the expected spot rate in six months? Give your answer in £ per $1 to four decimal places.",
      answer: { value: 0.7877, dp: 4, unit: "£ per $1" },
      steps: [
        "Six-month inflation: UK 5% ÷ 2 = 2.5% (counter currency); US 3% ÷ 2 = 1.5% (base).",
        "S = 0.7800 x 1.025 ÷ 1.015 = 0.787685.",
        "S = £0.7877 = $1."
      ],
      why: "PPP over part of a year uses each annual rate pro-rated by months ÷ 12, as IRP does with interest rates. The pound has the higher inflation, so it weakens: more pounds per $1.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-g2-01", area: "g", o: ["g2a", "g2b", "g2c"],
      scenario: "Nordavex Co, a dollar company, plans to invest in a factory in a country whose currency is the dinar. The project's dinar cash flows will be converted into dollars each year. The board wants forecasts of the exchange rate, and the finance director, Ines Calloway, has gathered the figures below. She also notes that the dollar yield curve has recently become inverted.",
      table: { caption: "Nordavex Co: market data", head: ["Item", "Figure"], rows: [["Spot rate", "5.0000 dinars = $1"], ["Expected inflation a year: dinar country", "6%"], ["Expected inflation a year: dollar country", "2%"], ["One-year interest rate: dinars", "7%"], ["One-year interest rate: dollars", "3%"]] },
      items: [
        {
          id: "mtq-g2-01-1", type: "num", marks: 2, diff: 1,
          stem: "Using purchasing power parity, what is the expected spot rate in one year? Give your answer in dinars per $1 to four decimal places.",
          answer: { value: 5.1961, dp: 4, unit: "dinars per $1" },
          steps: [
            "S1 = 5.0000 x 1.06 ÷ 1.02 = 5.196078.",
            "S1 = 5.1961 dinars = $1."
          ],
          why: "The dinar has the higher inflation, so PPP expects more dinars per $1 in a year.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Using interest rate parity, what is the one-year forward rate?",
          options: ["4.8131 dinars = $1", "5.1942 dinars = $1", "5.2000 dinars = $1", "5.3500 dinars = $1"],
          answer: 1,
          wrong: { 0: "This puts the dollar rate on top of the ratio.", 2: "This adds the 4% difference to spot instead of using the ratio.", 3: "This applies the dinar interest rate only, ignoring the dollar rate." },
          why: "F0 = 5.0000 x 1.07 ÷ 1.03 = 5.1942 dinars per $1.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-01-3", type: "num", marks: 2, diff: 3,
          stem: "Ines also tests a higher-inflation case: dinar inflation of 8% a year from now on, with dollar inflation still 2% and spot still 5.0000 dinars = $1. The project is expected to generate 2,600,000 dinars in year 2. Using purchasing power parity to forecast the rate in this case, what is this cash flow in dollars? Give your answer to the nearest $.",
          answer: { value: 463827, dp: 0, unit: "$" },
          steps: [
            "Year 2 rate = 5.0000 x (1.08 ÷ 1.02)^2 = 5.605536 dinars per $1.",
            "Dollar cash flow = 2,600,000 ÷ 5.605536 = $463,827."
          ],
          why: "Apply the inflation ratio once a year to forecast the year 2 rate, then divide the dinar flow by it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Nordavex's figures true or false?",
          rows: [
            "The dinar has the higher nominal interest rate.",
            "The dinar trades at a forward discount to the dollar.",
            "Four-way equivalence expects the dinar to strengthen.",
            "Four-way equivalence treats the forward rate as an unbiased predictor of the future spot rate."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "The dinar rate is 7% against 3%. More dinars per $1 forward is a dinar discount. The higher-inflation dinar is expected to weaken. Four-way equivalence sets the forward rate equal to the expected future spot rate.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What does the inverted dollar yield curve most likely tell Ines?",
          options: [
            "Investors want a larger premium for lending long-term",
            "The market expects short-term dollar rates to fall",
            "The dollar is expected to strengthen against the dinar",
            "Long-term dollar borrowing costs more than short-term"
          ],
          answer: 1,
          wrong: { 0: "A bigger liquidity premium would steepen a rising curve, not invert it.", 2: "The yield curve concerns interest rates over time, not this exchange rate.", 3: "An inverted curve means long-term yields are below short-term yields." },
          why: "Under expectations theory, long yields below short yields mean short-term rates are expected to fall.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
