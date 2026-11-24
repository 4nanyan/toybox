// ACCA FM part F1: Why and how businesses are valued. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).f1 = {
  lessons: {
    f1a: {
      cap: "Why value a business",
      tldr: "Businesses and financial assets are valued when ownership changes hands, money is raised or lent, or the law or tax needs a figure.",
      icon: "search",
      points: [
        { h: "Takeovers and mergers", t: "A **bidder** values a target to find the most it can pay; the **target's board** values its own shares to judge whether an offer is fair and to argue for more." },
        { h: "Shares with no market price", t: "**Unquoted shares** have no daily price. A value is needed when a shareholder leaves, dies, sells a stake, or managers buy the business (a **management buyout**)." },
        { h: "Going to the market", t: "A company **floating** its shares on a stock exchange, or issuing new shares, must set an issue price: too high and the issue fails, too low and existing owners lose value." },
        { h: "Selling or breaking up", t: "A group selling a subsidiary or division, or owners closing the business, need a value for the parts: the **break-up value** sets the floor for any offer." },
        { h: "Lending, tax and law", t: "Lenders value shares or assets offered as **security**. Tax on gifts and inheritances, divorce settlements and shareholder disputes also need a value set on a fair basis." },
        { h: "Financial assets too", t: "Debt and shares are valued by investors deciding what to buy or sell, and by companies: the **WACC** uses market values of equity and debt, not book values." },
        { h: "A range, then a price", t: "A valuation gives a **range**. The seller's minimum and the buyer's maximum frame the talks; the **price** is what negotiation settles on within it." }
      ],
      visual: {
        kind: "compare",
        title: "Who needs a value, and why",
        cols: ["Who asks", "What the value is for"],
        rows: [
          { h: "Takeover bid", cells: ["Bidder and target board", "Most to pay; whether to accept"] },
          { h: "Unquoted sale", cells: ["Buyer and selling shareholder", "Price when no market exists"] },
          { h: "Flotation", cells: ["Company and its advisers", "Setting the issue price"] },
          { h: "Break-up", cells: ["Owners or a group", "Floor price for the parts"] },
          { h: "Security", cells: ["A lender", "How much the assets cover a loan"] },
          { h: "Tax or law", cells: ["Tax authority, court, family", "A fair value for a transfer"] }
        ]
      },
      terms: [
        { t: "Business valuation", d: "An estimate of what a company, or a holding of its shares, is worth to a buyer or seller." },
        { t: "Unquoted company", d: "A company whose shares are not traded on a stock exchange, so they have no market price." },
        { t: "Management buyout", d: "The purchase of a business, or part of one, by its own managers, usually with outside finance." },
        { t: "Flotation", d: "Offering a company's shares on a stock exchange for the first time, so they can be traded." },
        { t: "Break-up value", d: "What the owners would receive by selling a business's assets one by one and paying its liabilities." }
      ],
      example: {
        scenario: "Brannix Co, an unquoted maker of signs, has three family shareholders. One of them, holding 30%, wants to retire and sell her shares to the other two. They ask why they cannot simply use the figure for equity in the statement of financial position.",
        steps: [
          "There is no market price, because the shares are not traded on an exchange, so a value has to be estimated.",
          "The book value of equity reflects historical cost accounting, not what the business is expected to earn.",
          "The retiring shareholder wants the highest fair figure; the buyers want the lowest. Each side values the shares from its own position.",
          "Valuations on assets, earnings and cash flows give a range; the two sides then negotiate a price within it."
        ],
        answer: "A valuation is needed because unquoted shares have no market price and book value is not a measure of worth; it gives a range within which the family settles the price."
      },
      traps: [
        { wrong: "A valuation gives the price.", right: "It gives a range; the price is settled by negotiation within it." },
        { wrong: "Quoted shares never need valuing.", right: "A bidder for control, or a board weighing a bid, needs more than the price of small trades." },
        { wrong: "Book value of equity is the value of the shares.", right: "Book values rest on historical cost and leave out much of what the business will earn." },
        { wrong: "Only shares are valued.", right: "Debt and other financial assets are valued too, for investment decisions and for the WACC." }
      ],
      check: {
        q: "Why does a sale of shares in an unquoted company need a valuation?",
        options: [
          "The shares have no market price",
          "The law sets the price of all shares",
          "The shares cannot be sold at all"
        ],
        answer: 0,
        why: "Unquoted shares are not traded on an exchange, so a value has to be estimated before a price can be agreed."
      }
    },
    f1b: {
      cap: "What a valuation needs",
      tldr: "A valuation needs accounts, forecasts, asset values and market data; each has limits, so the result is an estimate within a range.",
      icon: "book",
      points: [
        { h: "Financial statements", t: "Past **statements of profit or loss and financial position** show earnings and assets, but on historical cost and the company's own **accounting policies**, which may differ from the buyer's." },
        { h: "Forecasts", t: "Value rests on **future** earnings and cash flows. Forecasts by the seller's managers may be **optimistic**; the buyer should test the assumptions behind them." },
        { h: "Asset values", t: "Book values rarely equal what assets would fetch. **Realisable** and **replacement** values need independent valuers, and intangibles such as brands and staff skills are hard to measure." },
        { h: "Market data", t: "Share prices, P/E ratios and required returns of **similar listed companies** stand in for an unquoted target, but no two companies have the same risk, growth or size." },
        { h: "The wider setting", t: "Industry prospects, competitors, the economy and interest rates, plus the target's **customers, contracts and key staff**, all affect future cash flows." },
        { h: "Uneven information", t: "The seller knows far more than the buyer (**information asymmetry**). Buyers carry out **due diligence** and may ask for warranties to protect themselves." },
        { h: "Several methods", t: "Because each source is weak somewhere, valuers use **several methods** (assets, earnings, cash flows) and treat the results as a range to negotiate within." }
      ],
      visual: {
        kind: "compare",
        title: "Sources of information and their limits",
        cols: ["What it gives", "Its limit"],
        rows: [
          { h: "Past accounts", cells: ["Earnings and assets reported", "Historical cost; policies may differ"] },
          { h: "Forecasts", cells: ["Future earnings and cash flows", "Uncertain and possibly optimistic"] },
          { h: "Asset valuations", cells: ["Realisable or replacement values", "Intangibles hard to value"] },
          { h: "Listed proxies", cells: ["P/E ratios, betas, returns", "Different risk, size and growth"] },
          { h: "Industry and economy", cells: ["Growth and risk outlook", "Broad, not company-specific"] }
        ]
      },
      terms: [
        { t: "Due diligence", d: "A buyer's detailed investigation of a target's accounts, contracts, assets and risks before agreeing a price." },
        { t: "Information asymmetry", d: "A situation in which one side to a deal, usually the seller or its managers, knows more than the other." },
        { t: "Proxy company", d: "A similar listed company whose market data is used in place of data a target does not have." },
        { t: "Accounting policies", d: "The rules a company chooses for measuring and presenting items in its financial statements." }
      ],
      example: {
        scenario: "Talvex Co plans to buy Merivane Co, an unquoted software house. Merivane's managers supply forecasts showing profit growth of 15% a year. Its statement of financial position shows few non-current assets. No listed company does exactly what Merivane does.",
        steps: [
          "The forecasts come from the seller's managers, who gain from a high price, so Talvex should test the growth assumptions against past results and the market.",
          "Merivane's value lies mostly in its software, client contracts and staff, which the statement of financial position does not show, so an asset valuation will understate it.",
          "A listed proxy's P/E ratio or beta will need adjusting for differences in size, risk and growth.",
          "Due diligence should check key contracts, staff retention and accounting policies, and warranties can cover what cannot be checked."
        ],
        answer: "Each source of information is weak somewhere, so Talvex should use several methods, adjust the data it borrows and treat the result as a range."
      },
      traps: [
        { wrong: "Audited accounts make a valuation reliable.", right: "An audit checks past figures; value depends on the future." },
        { wrong: "The seller's forecasts can be used as they stand.", right: "They may be optimistic; the buyer tests the assumptions behind them." },
        { wrong: "A proxy company's P/E fits the target exactly.", right: "It needs adjusting for differences in risk, growth, size and marketability." },
        { wrong: "One method gives the right value.", right: "Several methods give a range, because each rests on imperfect information." }
      ],
      check: {
        q: "Why should a buyer take care with forecasts supplied by the target's managers?",
        options: ["They may be optimistic", "They are always audited", "They ignore future cash flows"],
        answer: 0,
        why: "The seller's managers gain from a high price, so their forecasts may be optimistic and should be tested."
      }
    }
  },
  questions: [
    // f1a
    {
      id: "f1a-01", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "Holvetta Co is an unquoted family company. One shareholder, who owns 12% of the shares, wishes to sell them to her cousins, who already own the rest. Why does this sale need a valuation of the shares?",
      options: [
        "The law requires every share transfer in a company to be valued by its auditor",
        "The shares must be valued at their nominal value",
        "There is no market price for the shares, so one must be estimated",
        "The company's dividend for the year depends on the value"
      ],
      answer: 2,
      wrong: {
        0: "There is no general legal rule that every transfer must be valued by an auditor; the parties need a value to agree a price.",
        1: "Nominal value is a legal figure with no link to what the shares are worth.",
        3: "Dividends are set by the directors from profits and cash, not from a share valuation."
      },
      why: "Unquoted shares are not traded on an exchange, so there is no price to observe. Buyer and seller need a valuation to give a fair range for the price they agree.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-02", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Pelzar Co's shares are listed and traded every day. In which TWO of the following situations is the current share price LEAST likely to be a sufficient guide to the value of the shares?",
      options: [
        "A bidder plans to buy all the shares and expects savings from combining the two companies",
        "A pension fund buys 2,000 of the shares in the market",
        "Pelzar's board holds price-sensitive information that has not yet been published",
        "An investor values a small holding in Pelzar for a portfolio report",
        "A private investor sells 500 shares through a broker"
      ],
      answer: [0, 2],
      wrong: {
        1: "A small purchase in the market is made at the market price, which is the right guide for a small trade.",
        3: "For a small portfolio holding, the market price is the value the investor could realise.",
        4: "A small sale through a broker is made at the market price."
      },
      why: "The share price reflects trades in small holdings and published information. A bidder for control values the synergies and control it gains, and the board's unpublished news is not yet in the price.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-03", o: "f1a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about why businesses are valued true or false?",
      rows: [
        "A company floating on a stock exchange needs a valuation to set the issue price of its shares.",
        "A lender may value a company's shares or assets that are offered as security for a loan.",
        "A quoted company never needs a valuation because its shares have a market price.",
        "Tax on an inheritance of unquoted shares can require the shares to be valued."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Flotation, security for loans and tax on transfers all need values. A quoted company can still need one, for example when a bidder seeks control or the board judges a bid.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-04", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Dunvexa Co has received a takeover bid of $4.50 a share. Its board has commissioned a valuation of the company. What is the main use of that valuation to the board?",
      options: [
        "To set the price at which the bidder must buy the shares",
        "To fix the maximum price that the bidder is able to pay for the shares",
        "To calculate the company's cost of equity for the year",
        "To decide whether the bid is fair and to argue for a higher price"
      ],
      answer: 3,
      wrong: {
        0: "The target's valuation does not bind the bidder; the price is agreed by negotiation or by shareholders accepting.",
        1: "The bidder's maximum depends on what the target is worth to the bidder, including its synergies, which the bidder values itself.",
        2: "A cost of equity may be an input to the valuation, but it is not what the board needs the valuation for."
      },
      why: "A target board advises its shareholders. Its own valuation tells it whether $4.50 undervalues the shares and supports a case for a higher offer.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-05", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about valuing a business. (1) A valuation usually gives a range of values rather than a single price. (2) The price paid for a business is the one the valuation calculates. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: the price is settled by negotiation within the range the valuations give.",
        2: "Only statement 1 is true; a valuation informs the price but does not set it.",
        3: "Statement 1 is true: different methods and assumptions give a range."
      },
      why: "Methods based on assets, earnings and cash flows give different figures, so valuations give a range. Buyer and seller then negotiate the price within it.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-06", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "The managers of Corvisk Division plan to buy the division from its parent company, with the help of a private equity investor. Which of the following describes this deal?",
      options: ["A flotation", "A management buyout", "A rights issue", "A demerger of the division"],
      answer: 1,
      wrong: {
        0: "A flotation offers shares on a stock exchange; here the managers buy the business privately.",
        2: "A rights issue sells new shares to existing shareholders; no new shares are offered to the parent's owners here.",
        3: "A demerger splits a company into separate companies owned by the same shareholders, with no sale to managers."
      },
      why: "A management buyout is the purchase of a business by its own managers, usually with outside finance. Both the parent and the managers need a valuation to agree the price.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-07", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "The owners of Renvolt Co would receive $5.0m by closing the business, and will not sell for less. Plimzo Co puts the value of Renvolt to itself at $4.6m; Ketterix Co puts it at $6.2m. Which statement is correct?",
      options: [
        "Only Ketterix can agree a price that leaves both it and the owners better off",
        "Plimzo can buy the company at $4.6m, because that is its value to Plimzo",
        "Any price between $4.6m and $6.2m suits the owners and either bidder",
        "The price must be $5.4m, the midpoint of the two bidders' values"
      ],
      answer: 0,
      wrong: {
        1: "At $4.6m the owners would get less than the $5.0m they receive by closing, so they would refuse.",
        2: "Plimzo gains only by paying less than $4.6m, which is below the owners' $5.0m minimum, so no price suits both.",
        3: "Valuations frame a range; the price is negotiated within it, not fixed at a midpoint."
      },
      why: "A deal needs a price between the seller's minimum and the buyer's maximum. With Ketterix the range is $5.0m to $6.2m; Plimzo's maximum of $4.6m is below the owners' $5.0m minimum.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-08", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons why a company values its own debt and equity at market value?",
      options: [
        "To weight the costs of equity and debt in its weighted average cost of capital",
        "To prepare the statement of financial position at historical cost",
        "To see how a proposed share issue or debt issue might be priced",
        "To calculate the nominal value of its share capital",
        "To work out its taxable profit for the year"
      ],
      answer: [0, 2],
      wrong: {
        1: "The statement of financial position at historical cost uses book values, not market values.",
        3: "Nominal value is fixed by the share terms; it is not found by valuing.",
        4: "Taxable profit comes from profits, not from the market value of the company's finance."
      },
      why: "The WACC is weighted by market values, and a new issue of shares or debt is priced from what investors pay for the existing ones.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-09", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Which phrase correctly completes this sentence? \"In a takeover, the ________ is the most the bidder should pay, because paying more would reduce its own shareholders' wealth.\"",
      options: [
        "break-up value of the target's assets",
        "target's current market capitalisation",
        "book value of the target's equity",
        "value of the target to the bidder"
      ],
      answer: 3,
      wrong: {
        0: "The break-up value is the seller's floor, not the buyer's ceiling.",
        1: "The current market value is a starting point; bidders usually pay a premium above it, up to the value to them.",
        2: "Book value is a historical cost figure, not the worth of the target to the bidder."
      },
      why: "A bidder gains wealth only if it pays less than the present value of what it acquires, including synergies. That value is its maximum price.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-10", o: "f1a", type: "match", marks: 2, diff: 2,
      stem: "For each situation, who most needs the valuation?",
      rows: [
        "Setting the issue price for a company's first listing on a stock exchange",
        "Deciding how much of a loan the company's property can support",
        "Agreeing what a divorcing shareholder's holding is worth",
        "Deciding the highest price to offer for a rival"
      ],
      cols: ["The company and its advisers", "A lender", "A court or the parties to a dispute", "A bidder"],
      answer: [0, 1, 2, 3],
      why: "A flotation is priced by the company and its advisers; a lender values security; disputes and divorces need a fair value for the court or the parties; a bidder values a target to set its maximum.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-11", o: "f1a", type: "mc", marks: 2, diff: 3,
      stem: "Seftrix Holdings plans to sell its loss-making packaging subsidiary. A buyer has offered $6m. Seftrix estimates the subsidiary's break-up value at $5m and the present value of its future cash flows within the group at $4m. What should Seftrix do, on financial grounds?",
      options: [
        "Reject the offer, because break-up value is below it",
        "Keep the subsidiary, because its cash flows are worth $4m",
        "Accept the offer, because it exceeds both alternatives",
        "Break the subsidiary up, because that realises $5m"
      ],
      answer: 2,
      wrong: { 0: "A break-up value below the offer is a reason to accept the offer, not reject it.", 1: "Keeping the subsidiary is worth $4m, less than the $6m offered.", 3: "Breaking up gives $5m, which is less than the $6m offer." },
      why: "The seller compares the offer with its own best alternative, here breaking up for $5m. An offer of $6m beats both breaking up and keeping the business.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-12", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT usually a reason for valuing the shares of a company?",
      options: [
        "A shareholder of an unquoted company wishes to sell",
        "The company is preparing for a flotation",
        "The company is paying its suppliers for the month",
        "The company has received a takeover bid"
      ],
      answer: 2,
      wrong: { 0: "A sale of unquoted shares needs a valuation, because there is no market price.", 1: "A flotation needs a valuation to set the issue price.", 3: "A bid needs a valuation so the board can judge whether it is fair." },
      why: "Paying suppliers is a working capital matter that does not need a share valuation. Sales of unquoted shares, flotations and bids all do.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-13", o: "f1a", type: "mc", marks: 2, diff: 3,
      stem: "Ambrovex Co has offered $3.20 a share for all the shares of Glazvin Co, whose shares trade at $2.60. The two companies' managers expect cost savings from combining them. Which statement best explains why Ambrovex can offer more than the market price?",
      options: [
        "The market price undervalues Glazvin because the stock market is inefficient",
        "Control and the savings are worth more to Ambrovex than to a small investor",
        "Ambrovex must by law pay at least 20% above the market price",
        "The market price includes the dividend Glazvin has just paid"
      ],
      answer: 1,
      wrong: {
        0: "A premium is normal even in an efficient market: the price reflects small trades without control or synergies.",
        2: "No legal rule fixes a premium; the premium is set by what control and synergies are worth.",
        3: "A dividend just paid is not in the ex-dividend price and would not explain a 23% premium."
      },
      why: "The market price values small holdings on Glazvin's own. A bidder gaining control values the savings it expects, so the target is worth more to it, and it can pay a premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-14", o: "f1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about valuing financial assets true or false?",
      rows: [
        "An investor values a bond to decide whether its market price is worth paying.",
        "A company uses the book value of its bonds to weight its weighted average cost of capital.",
        "The market value of a company's debt affects the value of its equity when equity is found from the value of the whole firm.",
        "Financial assets have no need of valuation because their nominal value is fixed."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Investors compare a bond's value with its price. The WACC uses market values. Equity value = value of the firm less the market value of debt. A fixed nominal value does not make market value fixed.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-15", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Treskel Co is an unquoted company planning a flotation. Its advisers suggest an issue price of $2.00 a share. The directors think the shares are worth $2.40. What is the main risk to existing shareholders if the price is set at $2.00?",
      options: [
        "The issue may fail because the issue price is set too high",
        "The company may have to pay a higher dividend",
        "The nominal value of the shares will fall",
        "New investors may buy shares for less than they are worth"
      ],
      answer: 3,
      wrong: { 0: "A price below the shares' worth makes the issue more, not less, likely to succeed.", 1: "The issue price does not fix the dividend, which the directors set later.", 2: "Nominal value is unchanged by the issue price." },
      why: "An issue price below value transfers wealth from existing shareholders to new ones. Too high a price risks a failed issue; the valuation helps balance the two.",
      rev: ["solve", "fact"]
    },
    // f1b
    {
      id: "f1b-01", o: "f1b", type: "mc", marks: 2, diff: 1,
      stem: "Kivrana Co is valuing Lozwen Co, an unquoted company, using Lozwen's last three years of published financial statements. What is the main limitation of this information for a valuation?",
      options: [
        "It has not been prepared under any recognised accounting standards",
        "It shows only cash flows and no profits",
        "It shows only past results, while value depends on the future",
        "It cannot be used for an asset-based valuation"
      ],
      answer: 2,
      wrong: {
        0: "Published statements follow accounting standards; the problem is that they look backwards.",
        1: "Financial statements show profits and the financial position as well as cash flows.",
        3: "Book values can be used as one asset-based measure, though they have limits of their own."
      },
      why: "Value is the worth of future earnings and cash flows. Past statements are a starting point but rest on historical cost and may not predict the future.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-02", o: "f1b", type: "mr", marks: 2, diff: 2,
      stem: "Harvex Co is valuing Brozzle Co, an unquoted company, by using the P/E ratio of Stanvik Co, a listed company in the same industry. Which TWO of the following differences would make Stanvik's P/E ratio a weaker guide to Brozzle's value?",
      options: [
        "Brozzle is much smaller than Stanvik",
        "Brozzle and Stanvik sell to similar customers",
        "Brozzle's earnings have grown much faster than Stanvik's",
        "Both companies report under the same accounting standards",
        "Both companies operate in the same country"
      ],
      answer: [0, 2],
      wrong: {
        1: "Similar customers make the companies more alike, which strengthens the proxy.",
        3: "Using the same standards makes earnings more comparable, which helps.",
        4: "Operating in the same country makes the economic conditions more alike, which helps."
      },
      why: "A proxy's P/E ratio reflects its own risk, growth and size. Differences in size and growth mean the market would price Brozzle's earnings differently, so the ratio must be adjusted.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-03", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "The managers of Ferrolux Co, which is for sale, have given a buyer forecasts showing profits rising by 20% a year. Ferrolux's profits have grown by 4% a year over the last five years. What should the buyer do?",
      options: [
        "Use the forecasts as given, since the managers know the business best",
        "Ignore all forecasts and value Ferrolux on its past profits only",
        "Test the forecasts' assumptions and adjust any that are unsupported",
        "Use the average of 20% and 4% without further inquiry"
      ],
      answer: 2,
      wrong: {
        0: "The sellers' managers may gain from a high price, so their forecasts need testing.",
        1: "Value depends on the future, so forecasts are needed; they should be tested, not ignored.",
        3: "An average is arbitrary; it does not test whether either rate is realistic."
      },
      why: "Information asymmetry and the seller's interest in a high price make forecasts possibly optimistic. Due diligence tests the assumptions against past results and the market.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-04", o: "f1b", type: "match", marks: 2, diff: 2,
      stem: "For each source of information used in valuing a company, which is its main limitation?",
      rows: [
        "Published financial statements",
        "Market data of a similar listed company",
        "Profit forecasts from the target's managers",
        "The statement of financial position's asset values"
      ],
      cols: [
        "Based on the past",
        "May differ in risk and growth",
        "May be optimistic",
        "Leave out many intangibles"
      ],
      answer: [0, 1, 2, 3],
      why: "Accounts look backwards; a proxy differs from the target; sellers' forecasts may be optimistic; statements of financial position omit internally built intangibles such as brands and staff skills.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-05", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Which word correctly completes this sentence? \"Because the seller's managers know more about the business than the buyer, the buyer faces ________ and should carry out due diligence.\"",
      options: ["unsystematic business risk", "information asymmetry", "capital rationing", "overtrading"],
      answer: 1,
      wrong: {
        0: "Unsystematic risk is risk specific to one company, which diversification reduces; it is not a gap in information.",
        2: "Capital rationing is a shortage of funds for investment.",
        3: "Overtrading is trading beyond the working capital available."
      },
      why: "Information asymmetry means one side, here the seller, knows more. Due diligence and warranties help the buyer close the gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-06", o: "f1b", type: "mc", marks: 2, diff: 3,
      stem: "Ashvarn Co is valuing Quarlo Co. Quarlo depreciates its machinery over 15 years; Ashvarn depreciates similar machinery over 8 years. Quarlo's reported earnings are $2m. How should Ashvarn treat Quarlo's earnings in an earnings-based valuation?",
      options: [
        "Use $2m, because Quarlo's accounts have been audited",
        "Add back all depreciation, because it is not a cash flow",
        "Use Ashvarn's own earnings instead of Quarlo's",
        "Adjust them to a consistent depreciation policy first"
      ],
      answer: 3,
      wrong: {
        0: "Audited figures can still rest on policies that differ from the buyer's and from the proxy's.",
        1: "Adding back depreciation turns earnings into a cash measure, which a P/E ratio does not use.",
        2: "Quarlo's value depends on its own earnings, not Ashvarn's."
      },
      why: "Different accounting policies make earnings less comparable. A longer useful life lowers depreciation and raises reported earnings, so the buyer adjusts to a consistent basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-07", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the information used to value an unquoted company. (1) The values of intangible assets, such as a skilled workforce, are hard to measure and often missing from the statement of financial position. (2) Market data of similar listed companies removes the need for any judgement. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: proxy data must be adjusted for differences, which needs judgement.",
        2: "Only statement 1 is true; proxies help but need adjusting.",
        3: "Statement 1 is true: many intangibles are not recognised in the statements."
      },
      why: "Internally built intangibles such as skills and reputation are rarely recognised. Listed proxies differ in risk, growth and size, so their data is adjusted with judgement.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-08", o: "f1b", type: "mr", marks: 2, diff: 2,
      stem: "Lenvaro Co is buying an unquoted company. Which TWO of the following would best protect Lenvaro against the target's information being wrong or incomplete?",
      options: [
        "Due diligence on the target's contracts, assets and accounts",
        "Using only the target's last reported earnings",
        "Warranties from the sellers about the information given",
        "Using the target's nominal share capital as its value",
        "Paying the full price before the deal is examined"
      ],
      answer: [0, 2],
      wrong: { 1: "Relying on one figure adds to the risk rather than checking it.", 3: "Nominal share capital is unrelated to value and checks nothing.", 4: "Paying before checking removes any chance to adjust the price." },
      why: "Due diligence checks what the seller has said, and warranties give the buyer a claim if it proves untrue. Both reduce the effect of information asymmetry.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-09", o: "f1b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about information for valuations true or false?",
      rows: [
        "Forecasts of future cash flows are uncertain, so values based on them are estimates.",
        "The book value of non-current assets equals what they would sell for.",
        "Industry and economic prospects affect a company's future earnings.",
        "An audit guarantees that a company's forecasts will be met."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Forecasts are uncertain and the wider economy matters. Book values rest on historical cost less depreciation, not sale prices. An audit covers past statements, not forecasts.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-10", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Selzaro Co's main asset is a five-year contract with one customer that supplies 60% of its revenue. The contract has two years left. Why does this matter for a buyer valuing Selzaro?",
      options: [
        "It does not matter, because past revenue is what counts",
        "The contract will raise the book value of Selzaro's assets",
        "Revenue beyond two years is uncertain, raising the risk",
        "It makes Selzaro's earnings more certain than a listed proxy's"
      ],
      answer: 2,
      wrong: {
        0: "Value depends on future cash flows, which the contract's end puts at risk.",
        1: "A customer contract is not normally recognised as an asset on the statement of financial position.",
        3: "Dependence on one customer whose contract ends soon makes earnings less certain, not more."
      },
      why: "A valuation needs information on customers and contracts. Heavy dependence on one contract ending in two years means future revenue is at risk, so the buyer adjusts forecasts or the discount rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-11", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is LEAST useful information for valuing the equity of an unquoted manufacturer?",
      options: [
        "Forecast cash flows for the next five years",
        "Realisable values of its land and machinery",
        "The P/E ratios of similar listed manufacturers",
        "The date on which its shares were first issued"
      ],
      answer: 3,
      wrong: { 0: "Forecast cash flows are the basis of a DCF valuation.", 1: "Realisable values give the break-up value, the seller's floor.", 2: "Proxy P/E ratios support an earnings-based valuation." },
      why: "Valuations rest on future cash flows, earnings and asset values. The date the shares were first issued tells the buyer nothing about what they are worth now.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-12", o: "f1b", type: "mc", marks: 2, diff: 3,
      stem: "Otterix Co has valued a target at $18m using a DCF model, $14m using a P/E ratio and $9m on realisable values of its assets. How should Otterix's board use these figures?",
      options: [
        "Use $18m, because DCF is the only method that is correct in theory",
        "Use the average, $13.7m, as the price to pay",
        "Treat them as a range, with $9m as the seller's likely floor",
        "Use $9m, because asset values are the most certain of the three figures"
      ],
      answer: 2,
      wrong: {
        0: "DCF is strong in theory but rests on uncertain forecasts; other methods test it.",
        1: "An average has no theoretical meaning; the price is negotiated within the range.",
        3: "Asset values ignore future earnings and goodwill, so they set a floor, not the value."
      },
      why: "Each method rests on imperfect information, so the results form a range. Realisable values give the floor below which the seller would rather sell the assets; the value to the bidder caps what it should pay.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-13", o: "f1b", type: "match", marks: 2, diff: 2,
      stem: "Is each item usually shown at a reliable current value in an unquoted company's statement of financial position?",
      rows: [
        "Cash at bank",
        "A brand built up by the company over 20 years",
        "Land bought 30 years ago at cost, not revalued",
        "The skills of its research staff"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 1],
      why: "Cash is shown at its face value. An internally built brand and staff skills are not recognised, and land at old historical cost is likely to be worth far more now.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-14", o: "f1b", type: "mc", marks: 2, diff: 1,
      stem: "Which phrase correctly completes this sentence? \"A buyer that uses the beta or P/E ratio of a listed company to value an unquoted target is using a ________.\"",
      options: ["proxy company", "parent company", "holding company", "subsidiary company"],
      answer: 0,
      wrong: {
        1: "A parent company owns subsidiaries; it is not a source of borrowed market data.",
        2: "A holding company owns shares in others; the term does not describe borrowed data.",
        3: "A subsidiary is controlled by a parent; the term does not describe borrowed data."
      },
      why: "When a target has no market data of its own, a valuer borrows it from a similar listed proxy company and adjusts it for differences.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-15", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Pendrix Co is valuing a target in an industry expected to shrink because of new technology. The target's past earnings have been stable. What does this imply for the valuation?",
      options: [
        "Stable past earnings mean the industry outlook can be ignored",
        "The decline affects only the target's book value",
        "The valuation should use the industry's past growth rate",
        "Forecasts should allow for the expected decline in earnings"
      ],
      answer: 3,
      wrong: {
        0: "Industry prospects drive future earnings, so they cannot be ignored.",
        1: "The decline affects future earnings and cash flows, which drive value, not just book values.",
        2: "Past industry growth is exactly what the new technology will change."
      },
      why: "A valuation needs information on industry prospects as well as the company's history. Where the industry is expected to shrink, past earnings are a poor guide to the future.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-16", o: "f1b", type: "mr", marks: 2, diff: 2,
      stem: "Marisol is valuing Ressel Co, an unquoted family company, for a possible purchase. She has its audited financial statements for the year that ended eleven months ago, the managers' forecasts for the next three years, and the P/E ratios of three listed companies in the same industry, all much larger than Ressel. Which TWO of the following are the most important limitations of this information for her valuation?",
      options: [
        "The statements are eleven months old and based on historical cost",
        "Listed P/E ratios can never be used for an unquoted company",
        "The forecasts come from managers who may want a high price",
        "The listed companies' financial statements are not audited",
        "Forecasts are less reliable than past figures for every purpose"
      ],
      answer: [0, 2],
      wrong: { 1: "They can be used once adjusted, usually down, for Ressel's smaller size, higher risk and lower marketability.", 3: "Listed companies' financial statements must be audited.", 4: "A valuation needs future earnings or cash flows; forecasts are uncertain, but past figures are not better for every purpose." },
      why: "Historical cost statements are out of date and leave out the current value of assets and goodwill. Forecasts prepared by the sellers' managers may be optimistic, so they need checking against past performance and market data.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f1-01",
      area: "f",
      o: ["f1a", "f1b"],
      scenario: "Wraxlo Co is an unquoted company that makes specialist pumps. It is owned by its founder, who holds 70% of the shares, and by four of its directors, who hold 30%. The founder wishes to retire. Two possible deals are on the table: Cradvik Co, a listed competitor, has shown interest in buying all the shares; the four directors, backed by a private equity firm, would like to buy the founder's shares themselves. Wraxlo's directors have prepared five-year forecasts showing earnings growth of 12% a year, well above the 5% the industry has averaged. Wraxlo's statement of financial position shows land at its cost of 25 years ago and none of the value of its patented designs. No listed company makes the same range of pumps.",
      items: [
        {
          id: "mtq-f1-01-1", type: "mc", marks: 2, diff: 1,
          stem: "What kind of deal would the purchase of the founder's shares by the four directors be?",
          options: ["A stock market flotation", "A rights issue", "A management buyout", "A hostile takeover"],
          answer: 2,
          wrong: {
            0: "A flotation offers shares on a stock exchange; this is a private sale to the directors.",
            1: "A rights issue sells new shares to existing shareholders in proportion; this is a sale of existing shares.",
            3: "A hostile takeover is a bid opposed by the target's board; here the directors themselves buy."
          },
          why: "A purchase of a business by its own managers, with outside backing such as private equity, is a management buyout.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following explain why Wraxlo's statement of financial position is a weak guide to the value of its shares?",
          options: [
            "The land is shown at a cost of 25 years ago",
            "The statement has been prepared under accounting standards",
            "The patented designs are not shown at their value",
            "The statement lists the company's liabilities",
            "The statement is in the same currency as the forecasts"
          ],
          answer: [0, 2],
          wrong: {
            1: "Following accounting standards does not make book values weak in itself; the cost basis and missing intangibles do.",
            3: "Liabilities must be deducted in any asset valuation, so listing them helps.",
            4: "Using the same currency makes the figures easier to use, not weaker."
          },
          why: "Historical cost land is likely to be far below its current worth, and internally developed patents are left out, so book value understates what the shares are worth.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "How should a buyer treat the directors' forecast of 12% annual earnings growth?",
          options: [
            "Accept it, because the directors know the business best",
            "Test it against past results and the industry, and adjust it",
            "Replace it with zero growth, because forecasts are never reliable",
            "Accept it, because the industry average is lower"
          ],
          answer: 1,
          wrong: {
            0: "One of the possible buyers is the directors themselves, and forecasts from interested parties need testing.",
            2: "Zero growth is just as unsupported; the forecast should be tested, not discarded.",
            3: "A forecast far above the industry's average needs more checking, not less."
          },
          why: "Forecasts from the business's own directors may be biased, here in either direction, since the directors are possible buyers. A buyer tests them against history and the industry.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about valuing Wraxlo true or false?",
          rows: [
            "Cradvik might be willing to pay more than the employees because it expects synergies.",
            "The value of the shares to Cradvik and to the employees must be the same.",
            "Without a listed company making the same pumps, any proxy's data must be adjusted.",
            "The founder's 70% holding gives control, so it may be valued at more per share than a small holding."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "Value depends on the buyer: Cradvik may gain synergies. Proxies differ from Wraxlo and need adjusting. A controlling holding is usually worth more per share than a minority one.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Which of the two possible buyers faces the greater information asymmetry, and how should it respond?",
          options: [
            "Cradvik, as an outside buyer; it should carry out due diligence and seek warranties",
            "The four directors, as they prepared the forecasts; they should seek warranties from Cradvik",
            "Cradvik, as a listed company; it should rely on the directors' forecasts as given",
            "Neither, because Wraxlo's accounts are available; no further checks are needed"
          ],
          answer: 0,
          wrong: {
            1: "The directors run the business and prepared the forecasts, so they know far more about it than an outside buyer.",
            2: "Relying on forecasts from the sellers' side would leave the information gap unclosed.",
            3: "The accounts show the past at historical cost and leave out the patents and much else a buyer needs to know."
          },
          why: "The directors know Wraxlo from the inside, while Cradvik must rely on what it is told. Due diligence checks the information, and warranties from the sellers give Cradvik a claim if it proves untrue.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
