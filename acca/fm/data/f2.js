// ACCA FM part F2: Valuing shares. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).f2 = {
  lessons: {
    f2a: {
      cap: "Asset-based values",
      tldr: "Asset-based values take assets less liabilities, measured at book, realisable or replacement value, and divide by the ordinary shares.",
      icon: "building",
      points: [
        { h: "The basic sum", t: "**Value of equity = assets - all liabilities**, including loans and preference shares. Divide by the number of **ordinary shares** for a value per share." },
        { h: "Net book value", t: "Uses figures from the **statement of financial position**. Easy to find, but based on **historical cost** less depreciation, so it rarely matches what assets are worth today." },
        { h: "Net realisable value", t: "What the assets would fetch if sold one by one, less liabilities and the **costs of closing** (redundancy, legal fees). This **break-up value** is the seller's minimum price." },
        { h: "Net replacement cost", t: "What it would cost to buy assets of the same age and condition. It shows a buyer the cost of **building** a similar business instead of buying one: a guide to a maximum for the tangible assets." },
        { h: "What asset values miss", t: "They leave out **goodwill** and most intangibles (brands, skills, customers) and ignore **future earnings**, so they understate a profitable going concern." },
        { h: "Where they fit", t: "Most useful for **asset-rich** companies (property, investment companies), for break-up decisions, as a **floor** in takeover talks and for security on loans. Weak for service firms." }
      ],
      visual: {
        kind: "compare",
        title: "Three bases of asset valuation",
        cols: ["Measures assets at", "Best used as"],
        rows: [
          { h: "Net book value", cells: ["Historical cost less depreciation", "A quick, rough starting point"] },
          { h: "Net realisable value", cells: ["Sale proceeds less closing costs", "The seller's minimum price"] },
          { h: "Net replacement cost", cells: ["Cost of equivalent assets now", "A buyer's cost of building instead"] }
        ]
      },
      terms: [
        { t: "Net assets", d: "Total assets less total liabilities: the part of a company's assets that belongs to its owners." },
        { t: "Net realisable value", d: "The amount an asset would raise if sold, less the costs of selling it." },
        { t: "Replacement cost", d: "What it would cost now to buy an asset of the same kind, age and condition." },
        { t: "Goodwill", d: "The value of a business above the value of its separate net assets, from its customers, reputation, staff and other intangibles." }
      ],
      example: {
        scenario: "Inglevar Co has 1 million ordinary shares. Its non-current assets have a book value of $3.0m and would sell for $2.4m; its current assets have a book value of $1.0m and would realise $0.9m. Liabilities, including a bank loan, total $1.6m. Closing the business would cost $0.1m.",
        steps: [
          "Net book value = $3.0m + $1.0m - $1.6m = $2.4m, or $2.40 a share.",
          "Realisable value of assets = $2.4m + $0.9m = $3.3m.",
          "Net realisable value = $3.3m - $1.6m - $0.1m closing costs = $1.6m.",
          "Per share = $1.6m ÷ 1m shares = $1.60."
        ],
        answer: "Inglevar's shareholders should not accept less than about $1.60 a share, the break-up value; the book value of $2.40 is not what they could realise."
      },
      traps: [
        { wrong: "Leave out loans when working out net assets.", right: "Deduct all liabilities, including long-term loans, before dividing by the ordinary shares." },
        { wrong: "Preference shares are part of the ordinary shareholders' value.", right: "Deduct them: they rank ahead of the ordinary shares." },
        { wrong: "Break-up value ignores closing costs.", right: "Deduct the costs of closing, such as redundancy and legal fees." },
        { wrong: "Asset values capture the whole business.", right: "They miss goodwill and future earnings, so they suit a floor price, not a going-concern value." }
      ],
      check: {
        q: "A company has assets of $5m and liabilities of $2m and 1 million ordinary shares. What is its net asset value per share?",
        options: ["$2.00", "$3.00", "$5.00"],
        answer: 1,
        why: "Net assets = $5m - $2m = $3m, and $3m ÷ 1m shares = $3.00."
      }
    },
    f2b: {
      cap: "Earnings-based values",
      tldr: "Value = earnings x a suitable P/E ratio, or earnings ÷ earnings yield; the choice of earnings and ratio drives the answer.",
      icon: "chart",
      points: [
        { h: "The P/E method", t: "**Value = earnings x P/E ratio**, or per share, **EPS x P/E**. Earnings are profit after tax and preference dividends, the profit that belongs to ordinary shareholders." },
        { h: "Which P/E ratio", t: "An unquoted target has none, so use a **similar listed company** or the sector average, then adjust: usually **down** for an unquoted company's lower marketability and higher risk." },
        { h: "Which earnings", t: "Use **sustainable** future earnings: remove one-off gains and losses, adjust for different accounting policies, and for directors' pay or costs the buyer will change, net of tax." },
        { h: "Earnings yield", t: "**Earnings yield = EPS ÷ share price**, the inverse of the P/E ratio. **Value = earnings ÷ earnings yield.** A P/E of 10 is an earnings yield of 10%." },
        { h: "From yields", t: "**EPS = earnings yield x share price**; **DPS = dividend yield x share price**. Dividing the earnings yield by the dividend yield gives the **dividend cover**, not EPS." },
        { h: "With growth", t: "If earnings are expected to grow at a constant rate g: **value = earnings x (1 + g) ÷ (earnings yield - g)**, which works like the dividend growth model." },
        { h: "Synergies in a bid", t: "A bidder can value the combined company: (combined earnings + synergies) x the expected P/E, **less** the bidder's own value, to find the most it can pay." },
        { h: "Strengths and limits", t: "Quick, widely understood and based on public data. But a P/E ratio mixes risk and growth into one number, and accounting earnings are not cash flows." }
      ],
      visual: {
        kind: "flow",
        title: "Valuing a target on earnings",
        steps: [
          { h: "Find sustainable earnings", t: "Remove one-offs, align policies, net of tax" },
          { h: "Choose a P/E ratio", t: "A similar listed company or sector average" },
          { h: "Adjust the ratio", t: "Down for lower marketability and higher risk" },
          { h: "Multiply", t: "Value = earnings x adjusted P/E" },
          { h: "Compare", t: "Test against asset and cash-flow values" }
        ]
      },
      terms: [
        { t: "P/E ratio", d: "The share price divided by earnings per share: how many years of current earnings the market pays for a share." },
        { t: "Earnings yield", d: "Earnings per share divided by the share price, the inverse of the P/E ratio." },
        { t: "Earnings per share", d: "Profit after tax and preference dividends, divided by the number of ordinary shares." },
        { t: "Sustainable earnings", d: "The earnings a business can expect to keep making, after taking out one-off items." }
      ],
      example: {
        scenario: "Kelvaro Co is unquoted and has 3 million shares. Its profit after tax is $1.5m, with no preference shares. A similar listed company has a P/E ratio of 11. The buyer reduces this by 20% because Kelvaro's shares are unquoted.",
        steps: [
          "Adjusted P/E = 11 x (1 - 0.20) = 8.8.",
          "Value of equity = $1.5m x 8.8 = $13.2m.",
          "Per share = $13.2m ÷ 3m = $4.40, or EPS $0.50 x 8.8.",
          "Check with the earnings yield: 1 ÷ 8.8 = 11.36%; $1.5m ÷ 0.1136 = about $13.2m."
        ],
        answer: "Kelvaro's equity is worth about $13.2m, or $4.40 a share, on an adjusted P/E of 8.8."
      },
      traps: [
        { wrong: "Use the proxy's P/E as it stands.", right: "Adjust it, usually down, for an unquoted target's lower marketability and higher risk." },
        { wrong: "Use profit before tax.", right: "Use earnings after tax and preference dividends." },
        { wrong: "A high P/E means a share is cheap.", right: "A high P/E means the market pays more for each $1 of earnings, often for expected growth or low risk." },
        { wrong: "Adjust earnings for pre-tax savings.", right: "Savings in costs raise earnings after tax, so take off the tax first." },
        { wrong: "Take share capital in $ as the number of shares.", right: "Shares = total nominal value ÷ nominal value per share: $6m of $0.25 shares is 24m shares. The nominal value is never the share count." },
        { wrong: "Apply the P/E ratio to retained profit, or to earnings grown by g.", right: "Apply it to the year's profit after tax and preference dividends; the ratio already prices in expected growth." }
      ],
      check: { q: "A company's earnings are $2m and a suitable P/E ratio is 8. What is the value of its equity?", options: ["$0.25m", "$10m", "$16m"], answer: 2, why: "Value = earnings x P/E = $2m x 8 = $16m." }
    },
    f2c: {
      cap: "Cash-flow values",
      tldr: "A share is worth the present value of its future dividends; a business is worth the present value of its future free cash flows.",
      icon: "money",
      points: [
        { h: "Dividend valuation", t: "With a constant dividend D for ever, **P0 = D ÷ ke**, where ke is the shareholders' required return. It values a share as the present value of all its future dividends." },
        { h: "Dividend growth model", t: "With growth at a constant rate g for ever, **P0 = D0(1 + g) ÷ (ke - g)**, using next year's dividend on top. It only works if ke is greater than g." },
        { h: "Estimating growth", t: "From the past: **(latest dividend ÷ earliest)^(1/n) - 1**, where n is the number of years of growth. Or **Gordon's model: g = b x re**, the share of earnings retained times the return on them." },
        { h: "Ex-dividend", t: "The model gives the **ex-dividend** price: the dividend just paid, D0, is not part of it. A cum-dividend price includes a dividend about to be paid." },
        { h: "Cum-dividend value", t: "When a dividend is about to be paid, **cum-div value = ex-div value + D0**: the model's value plus the dividend the buyer will also receive. Deduct D0 from a cum-div price before finding ke." },
        { h: "Who it suits", t: "Dividends are all a **minority** shareholder receives, so the model suits small holdings. It cannot value a company that pays no dividend and is very sensitive to g." },
        { h: "Discounted cash flow", t: "**Value of the firm = PV of future free cash flows** at the WACC; **equity = value of the firm - debt**. Free cash flows to equity are discounted at ke instead." },
        { h: "Strengths and limits", t: "DCF is sound in theory and suits a **controlling** buyer, who can direct the cash flows and include synergies. But forecasts, the discount rate and the terminal value are all estimates." }
      ],
      visual: {
        kind: "compare",
        title: "Two cash-flow methods",
        cols: ["Dividend growth model", "Discounted cash flow"],
        rows: [
          { h: "Cash flows", cells: ["Future dividends per share", "Free cash flows of the business"] },
          { h: "Discount rate", cells: ["Cost of equity, ke", "WACC for the firm; ke for equity"] },
          { h: "Gives", cells: ["Ex-dividend value per share", "Value of the firm, then equity"] },
          { h: "Suits", cells: ["A minority holding", "A controlling buyer"] },
          { h: "Main weakness", cells: ["Very sensitive to growth", "Forecasts and terminal value"] }
        ]
      },
      terms: [
        { t: "Dividend growth model", d: "A model that values a share as next year's dividend divided by the cost of equity less the constant growth rate." },
        { t: "Cost of equity", d: "The return shareholders require on their shares, given the risk they bear." },
        { t: "Free cash flow", d: "Cash a business generates from its operations after tax and the investment it needs, available to pay its investors." },
        { t: "Terminal value", d: "The value at the end of a forecast period of all the cash flows expected after it." },
        { t: "Ex-dividend", d: "Without the right to a dividend about to be paid; a share's price falls when it goes ex-dividend." }
      ],
      example: {
        scenario: "Marzell Co has just paid a dividend of $0.25 a share. Dividends are expected to grow by 6% a year for ever, and shareholders require 11%. Separately, a buyer expects Marzell to generate free cash flows of $1.2m a year for ever, to discount at a WACC of 10%; Marzell's debt has a market value of $4m.",
        steps: [
          "Next year's dividend = $0.25 x 1.06 = $0.265.",
          "Value per share = $0.265 ÷ (0.11 - 0.06) = $5.30, ex-dividend.",
          "Value of the firm on DCF = $1.2m ÷ 0.10 = $12m.",
          "Value of equity = $12m - $4m debt = $8m."
        ],
        answer: "A minority holder would value a share at about $5.30; the buyer of the whole company values the equity at $8m on its own cash-flow forecasts."
      },
      traps: [
        { wrong: "Put the dividend just paid on top of the growth model.", right: "Use next year's dividend, D0 x (1 + g)." },
        { wrong: "Count n as the number of dividends in the series.", right: "n is the number of years of growth: five dividends span four years." },
        { wrong: "Discounting free cash flows at the WACC gives equity.", right: "It gives the value of the whole firm; deduct debt to find equity." },
        { wrong: "The growth model works for any growth rate.", right: "It needs ke above g; as g nears ke the value soars." }
      ],
      check: { q: "A share pays a constant dividend of $0.50 a year for ever and shareholders require 10%. What is it worth?", options: ["$0.05", "$5.00", "$5.50"], answer: 1, why: "P0 = D ÷ ke = $0.50 ÷ 0.10 = $5.00." }
    }
  },
  questions: [
    // f2a
    {
      id: "f2a-01", o: "f2a", type: "num", marks: 2, diff: 1,
      stem: "The statement of financial position of Quorral Co is summarised below. What is the value of an ordinary share on a net book value basis? Give your answer in $ to two decimal places.",
      table: {
        caption: "Quorral Co: statement of financial position",
        head: ["Item", "$'000"],
        rows: [
          ["Non-current assets", "4,200"],
          ["Inventory", "800"],
          ["Receivables", "600"],
          ["Cash", "100"],
          ["Current liabilities", "(700)"],
          ["6% loan notes", "(1,500)"],
          ["Ordinary shares of $0.50 each", "1,000"],
          ["Retained earnings", "2,500"]
        ]
      },
      answer: { value: 1.75, dp: 2, unit: "$" },
      steps: [
        "Assets = 4,200 + 800 + 600 + 100 = $5,700,000.",
        "Net assets = 5,700 - 700 - 1,500 = $3,500,000 (equal to share capital plus retained earnings).",
        "Number of shares = $1,000,000 ÷ $0.50 = 2,000,000.",
        "Value per share = $3,500,000 ÷ 2,000,000 = $1.75."
      ],
      why: "Net book value of equity is assets less all liabilities, including the loan notes, divided by the number of ordinary shares (share capital ÷ nominal value).",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-02", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Quenzo Co (non-current assets $5.2m, inventory $0.9m, receivables $0.7m, cash $0.2m, current liabilities $0.8m, loan notes $2.0m, 2.5 million ordinary shares) is considering closing. Its non-current assets would sell for $4.2m, inventory for $0.72m and receivables would realise $0.63m. Liabilities would be paid in full and closing would cost $0.15m. What is the net realisable value of a share?",
      options: ["$1.18", "$1.12", "$1.92", "$1.68"],
      answer: 1,
      wrong: { 0: "This leaves out the $0.15m cost of closing the business.", 2: "This leaves out the loan notes of $2.0m, which must be repaid before shareholders receive anything.", 3: "This is the net book value, not what the assets would realise." },
      why: "Realisable assets = 4.2 + 0.72 + 0.63 + 0.2 = $5.75m. Less liabilities of $2.8m and closing costs of $0.15m = $2.8m. ÷ 2.5m shares = $1.12.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-03", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "The shareholders of Bratvik Co have received an offer for the whole company. Which asset-based value tells them the least they should accept, rather than closing the company themselves?",
      options: ["Net book value", "Net replacement cost", "Net realisable value", "Nominal value of the shares"],
      answer: 2,
      wrong: {
        0: "Net book value is based on historical cost, not on what the owners could actually realise.",
        1: "Replacement cost is what a buyer would pay to build the assets anew, not what the owners would receive.",
        3: "Nominal value is a legal figure unrelated to what the business is worth."
      },
      why: "Net realisable value is the break-up value: the cash shareholders would get by selling the assets, paying the liabilities and the closing costs. An offer below it is worse than closing.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-04", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Which phrase correctly completes this sentence? \"A buyer might use net replacement cost to value a target because it shows ________.\"",
      options: [
        "the cost of setting up equivalent tangible assets itself",
        "what the target's owners would receive on closing it",
        "the present value of the target's future earnings",
        "the historical cost of the target's assets less depreciation"
      ],
      answer: 0,
      wrong: { 1: "What the owners receive on closing is the net realisable value.", 2: "The present value of future earnings is a cash-flow or earnings measure, not an asset measure.", 3: "Historical cost less depreciation is net book value." },
      why: "Replacement cost is the cost of acquiring similar assets now, so it tells a buyer what building the tangible business would cost instead of buying it. It still leaves out goodwill.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-05", o: "f2a", type: "num", marks: 2, diff: 2,
      stem: "A buyer has valued the assets of Vardeno Co at replacement cost, as shown below. Vardeno has 3 million ordinary shares. What is the value of an ordinary share on a net replacement cost basis? Give your answer in $ to two decimal places.",
      table: {
        caption: "Vardeno Co: assets at replacement cost and liabilities",
        head: ["Item", "$'000"],
        rows: [
          ["Property", "5,400"],
          ["Plant and machinery", "2,100"],
          ["Inventory", "950"],
          ["Receivables", "720"],
          ["Cash", "230"],
          ["Current liabilities", "880"],
          ["Bank loan", "2,000"],
          ["Preference shares (at nominal value)", "500"]
        ]
      },
      answer: { value: 2.01, dp: 2, unit: "$" },
      steps: [
        "Assets = 5,400 + 2,100 + 950 + 720 + 230 = $9,400,000.",
        "Deduct current liabilities, the bank loan and the preference shares: 9,400 - 880 - 2,000 - 500 = $6,020,000.",
        "Value per ordinary share = $6,020,000 ÷ 3,000,000 = $2.0067, or $2.01."
      ],
      why: "The value belonging to ordinary shareholders is assets less all liabilities and less the preference shares, which rank ahead of them.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-06", o: "f2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are weaknesses of valuing a profitable company on the basis of its net assets?",
      options: [
        "It ignores the earnings the company will make in future",
        "It cannot be worked out from published financial statements",
        "It leaves out most of the value of goodwill and other intangibles",
        "It always gives a higher value than an earnings-based method",
        "It requires an estimate of the cost of equity"
      ],
      answer: [0, 2],
      wrong: {
        1: "Net book value comes straight from the statement of financial position.",
        3: "For a profitable going concern, asset values are usually lower, not higher, because they miss goodwill.",
        4: "Asset values need no discount rate; that is a weakness of cash-flow methods."
      },
      why: "An asset value adds up separate assets less liabilities. It misses goodwill and the earnings the business will generate, so it usually understates a profitable going concern.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-07", o: "f2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about asset-based valuations true or false?",
      rows: [
        "Long-term loans are deducted from assets to find the value of equity.",
        "Net book value usually equals the price the assets would fetch if sold.",
        "Break-up value should allow for the costs of closing the business.",
        "Preference shares are added to net assets when valuing ordinary shares."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "All liabilities, including loans, are deducted, and closing costs reduce break-up value. Book values rest on historical cost. Preference shares rank ahead of ordinary shares, so they are deducted, not added.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-08", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) An asset-based valuation suits a property investment company better than a consultancy firm. (2) An asset-based valuation gives a floor value in takeover negotiations. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: break-up value sets the least the sellers should accept.", 1: "Statement 1 is also true: a property company's value lies mostly in its tangible assets.", 3: "Both statements are true." },
      why: "A property company's worth lies largely in assets that can be valued; a consultancy's lies in staff and clients. Net realisable value sets the floor below which sellers would rather break up.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-09", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Lynzaro Co has total equity of $6.4m in its statement of financial position, which includes preference share capital of $0.6m. Its assets include purchased goodwill of $0.9m, which a buyer wishes to exclude. Lynzaro has 5 million ordinary shares. What is the net asset value of an ordinary share on this basis?",
      options: ["$1.10", "$1.16", "$1.28", "$0.98"],
      answer: 3,
      wrong: {
        0: "This excludes the goodwill but leaves the preference shares in the ordinary shareholders' value.",
        1: "This deducts the preference shares but keeps the goodwill the buyer wished to exclude.",
        2: "This makes neither adjustment: it is total equity divided by the ordinary shares."
      },
      why: "Ordinary shareholders' net assets = $6.4m - $0.6m preference shares - $0.9m goodwill = $4.9m. ÷ 5m shares = $0.98.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-10", o: "f2a", type: "num", marks: 2, diff: 2,
      stem: "The owners of Harnvik Co are thinking of closing it. Its land would sell for $2.8m and its machinery for $0.9m. Inventory would realise $0.4m. Receivables of $0.5m are expected to be collected except for 8%. Cash is $0.06m. Liabilities of $1.3m would be paid in full, and redundancy and other closing costs would be $0.35m. What is Harnvik's break-up value? Give your answer in $'000 to the nearest $'000.",
      answer: { value: 2970, dp: 0, unit: "$'000" },
      steps: [
        "Receivables collected = $500,000 x 92% = $460,000.",
        "Realisable assets = 2,800 + 900 + 400 + 460 + 60 = $4,620,000.",
        "Break-up value = 4,620 - 1,300 liabilities - 350 closing costs = $2,970,000."
      ],
      why: "Break-up value is what the owners would receive: the realisable value of each asset, less the liabilities and the costs of closing.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-11", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Grenvox Co's shares trade at $1.20. Its assets, sold one by one after paying all liabilities and closing costs, would give shareholders $1.65 a share. What might a bidder plan to do?",
      options: [
        "Buy the company and run it unchanged, because it is fairly priced",
        "Avoid the company, because its share price is above its asset value",
        "Buy the company at its book value, which must be below $1.20",
        "Buy the company and sell its assets separately for a gain"
      ],
      answer: 3,
      wrong: {
        0: "A price below break-up value suggests the assets are worth more apart than the business is together.",
        1: "The share price is below, not above, the break-up value.",
        2: "Nothing in the figures fixes the book value, and a bid would need to exceed the market price."
      },
      why: "When the market price is below net realisable value, a bidder can profit by buying the company and selling its assets: asset stripping. Break-up value is the floor of the target's worth.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-12", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a difficulty in valuing a company on a net realisable value basis?",
      options: [
        "Specialised machinery may have few buyers",
        "Some receivables may not be collected on closure",
        "Closing costs such as redundancy must be estimated",
        "The figures are taken straight from the accounts"
      ],
      answer: 3,
      wrong: { 0: "Specialised assets are hard to value because there is little market for them.", 1: "Receivables often realise less when a business closes.", 2: "Closing costs must be estimated and deducted." },
      why: "Realisable values are estimates of sale proceeds, not figures in the accounts. Taking figures straight from the accounts describes net book value, which is easy, not a difficulty.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-13", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "Which phrase correctly completes this sentence? \"The ________ of a company is the amount its shareholders would receive if its assets were sold one by one and all its liabilities and closing costs were paid.\"",
      options: ["break-up value", "net book value", "replacement value", "market capitalisation"],
      answer: 0,
      wrong: { 1: "Net book value uses historical cost figures from the accounts.", 2: "Replacement value is the cost of buying the assets anew.", 3: "Market capitalisation is the number of shares times the share price." },
      why: "Break-up value, or net realisable value, is what shareholders receive from closing the business: realisable value of assets less liabilities and closing costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-14", o: "f2a", type: "mc", marks: 2, diff: 3,
      stem: "Tewzar Co, an advertising agency, has net assets of $2m at book value and $1.8m at realisable value. A buyer expects it to earn $1.5m after tax a year. Why might the buyer pay far more than $2m?",
      options: [
        "Asset values are always overstated in service companies",
        "Its value lies in staff, clients and reputation",
        "Realisable value is the most a buyer should ever pay",
        "Book value includes all the agency's goodwill"
      ],
      answer: 1,
      wrong: { 0: "Asset values are likely to understate, not overstate, a service company's worth.", 2: "Realisable value is the sellers' floor, not the buyer's maximum.", 3: "Internally built goodwill is not recognised, so book value leaves it out." },
      why: "An agency earns from its people, clients and reputation, which are not recognised as assets. Earnings of $1.5m a year are worth far more than $2m of net assets, so earnings or cash-flow methods fit better.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-15", o: "f2a", type: "mc", marks: 2, diff: 3,
      stem: "Purlozan Co has 4 million ordinary shares. Its assets have a replacement cost of $9.2m and a realisable value of $7.0m. Liabilities are $3.0m, and closing the business would cost $0.4m. What are the net replacement cost and the net realisable value of a share?",
      table: { caption: "Possible answers ($ a share)", head: ["Option", "Net replacement cost", "Net realisable value"], rows: [["A", "1.55", "0.90"], ["B", "1.55", "1.00"], ["C", "1.45", "0.90"], ["D", "2.30", "1.75"]] },
      options: ["A", "B", "C", "D"],
      answer: 0,
      wrong: { 1: "This leaves the closing costs out of net realisable value.", 2: "This deducts closing costs from replacement cost too, but they arise only if the business closes.", 3: "These figures leave out the liabilities altogether." },
      why: "Net replacement cost = ($9.2m - $3.0m) ÷ 4m = $1.55. Net realisable value = ($7.0m - $3.0m - $0.4m) ÷ 4m = $0.90. Closing costs belong to break-up value only.",
      rev: ["solve", "fact"]
    },
    // f2b
    {
      id: "f2b-01", o: "f2b", type: "num", marks: 2, diff: 1,
      stem: "Selvanor Co has 4 million ordinary shares and earnings after tax of $1.2m. A suitable P/E ratio is 9. What is the value of one share? Give your answer in $ to two decimal places.",
      answer: { value: 2.7, dp: 2, unit: "$" },
      steps: ["EPS = $1.2m ÷ 4m = $0.30.", "Value per share = $0.30 x 9 = $2.70."],
      why: "On the P/E method, value per share = EPS x P/E ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-02", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Hexalo Co is unquoted. Its earnings after tax are $2.4m. The average P/E ratio of similar listed companies is 12, and the buyer reduces it by 25% because Hexalo's shares are unquoted. What is the value of Hexalo's equity?",
      options: ["$28.8m", "$7.2m", "$36.0m", "$21.6m"],
      answer: 3,
      wrong: { 0: "This uses the listed P/E of 12 without the 25% reduction.", 1: "This takes 25% of the unadjusted value instead of reducing the P/E by 25%.", 2: "This raises the P/E by 25%, to 15, instead of reducing it." },
      why: "Adjusted P/E = 12 x 0.75 = 9. Value = $2.4m x 9 = $21.6m. The reduction reflects the lower marketability and higher risk of unquoted shares.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-03", o: "f2b", type: "num", marks: 2, diff: 1,
      stem: "Athervik Co's earnings after tax are $900,000 a year and are not expected to grow. A suitable earnings yield is 12%. What is the value of Athervik's equity on the earnings yield method? Give your answer in $'000 to the nearest $'000.",
      answer: { value: 7500, dp: 0, unit: "$'000" },
      steps: ["Value = earnings ÷ earnings yield.", "= $900,000 ÷ 0.12 = $7,500,000."],
      why: "With no growth, value = earnings ÷ earnings yield. An earnings yield of 12% is the same as a P/E ratio of 8.33.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-04", o: "f2b", type: "num", marks: 2, diff: 2,
      stem: "Colvrin Co has just reported annual earnings after tax of $500,000. Earnings are expected to grow by 3% a year for ever. A suitable earnings yield is 12%. What is the value of Colvrin's equity on the earnings yield method with growth? Give your answer in $'000 to the nearest $'000.",
      answer: { value: 5722, dp: 0, unit: "$'000" },
      steps: [
        "Next year's earnings = $500,000 x 1.03 = $515,000.",
        "Value = $515,000 ÷ (0.12 - 0.03) = $515,000 ÷ 0.09 = $5,722,222.",
        "To the nearest $'000: $5,722,000."
      ],
      why: "With constant growth, value = earnings x (1 + g) ÷ (earnings yield - g), the same form as the dividend growth model.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-05", o: "f2b", type: "mc", marks: 2, diff: 3,
      stem: "Rowzell Co's profit after tax for last year was $2.0m. This includes a one-off gain of $0.3m after tax that will not recur. A buyer plans to cut directors' pay by $0.25m a year before tax. Tax is 20%. The buyer will use a P/E ratio of 8. What is Rowzell's value on this basis?",
      options: ["$13.6m", "$15.6m", "$15.2m", "$17.6m"],
      answer: 2,
      wrong: {
        0: "This removes the one-off gain but ignores the saving in directors' pay.",
        1: "This adds the saving in pay before tax; the saving raises earnings by only $0.2m after tax.",
        3: "This adds the saving in pay but leaves in the one-off gain that will not recur."
      },
      why: "Sustainable earnings = $2.0m - $0.3m + $0.25m x (1 - 0.20) = $1.9m. Value = $1.9m x 8 = $15.2m.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-06", o: "f2b", type: "mc", marks: 2, diff: 3,
      stem: "Barnevo Co, with earnings of $5m and a P/E ratio of 14, plans to buy Ditzo Co, with earnings of $1m and a P/E ratio of 10. Barnevo expects synergies to add $0.5m a year to combined earnings and expects the combined company to have a P/E ratio of 13. What is the most Barnevo should pay for Ditzo?",
      options: ["$10.0m", "$14.5m", "$19.5m", "$15.0m"],
      answer: 1,
      wrong: {
        0: "This is Ditzo's own value on its P/E, without the synergies or the new P/E.",
        2: "This applies the combined P/E to Ditzo's earnings and synergies only, ignoring the change in the P/E applied to Barnevo's own earnings.",
        3: "This applies Ditzo's P/E of 10 to its earnings plus synergies, ignoring the combined P/E."
      },
      why: "Combined value = ($5m + $1m + $0.5m) x 13 = $84.5m. Barnevo alone = $5m x 14 = $70m. Maximum price = $84.5m - $70m = $14.5m.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-07", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Which P/E ratio is most suitable for valuing Lanvick Co, an unquoted maker of garden furniture?",
      options: [
        "A listed garden furniture maker's P/E, adjusted",
        "The P/E of the whole stock market, used as it stands",
        "Lanvick's own P/E, from its last share sale",
        "The P/E of the buyer, whatever its industry"
      ],
      answer: 0,
      wrong: { 1: "A market-wide P/E mixes industries with very different risk and growth.", 2: "An unquoted company has no market price, so it has no reliable P/E of its own.", 3: "The buyer's P/E reflects the buyer's business, not Lanvick's." },
      why: "A proxy in the same industry has similar risk and growth. Its P/E is then adjusted, usually down, for Lanvick's size and the lower marketability of unquoted shares.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-08", o: "f2b", type: "mr", marks: 2, diff: 2,
      stem: "A buyer is valuing an unquoted company using the P/E ratio of a listed company in the same industry. Which TWO of the following are reasons to reduce that P/E ratio?",
      options: [
        "The unquoted company's shares are harder to sell",
        "The unquoted company has faster expected growth",
        "Less information is published about the unquoted company",
        "The unquoted company has a lower gearing ratio",
        "The unquoted company has a longer record of stable profits"
      ],
      answer: [0, 2],
      wrong: { 1: "Faster growth would justify a higher P/E, not a lower one.", 3: "Lower gearing means lower financial risk, which would support a higher P/E.", 4: "A long record of stable profits lowers risk, which supports a higher P/E." },
      why: "Unquoted shares are less marketable, and less public information means more risk for the buyer. Both lower what investors pay for each $1 of earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-09", o: "f2b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about earnings-based valuation true or false?",
      rows: [
        "The earnings yield is the inverse of the P/E ratio.",
        "A high P/E ratio often reflects high expected growth.",
        "The P/E method values a share as the present value of its future dividends.",
        "The P/E method uses profit before tax."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Earnings yield = EPS ÷ price = 1 ÷ P/E. Investors pay more per $1 of earnings when they expect growth. The P/E method multiplies earnings after tax; valuing dividends is the dividend valuation model.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-10", o: "f2b", type: "num", marks: 2, diff: 2,
      stem: "Shapzen Co, a listed company, has a share price of $5.10 and earnings per share of $0.425. Fenvaro Co, an unquoted company in the same industry, has earnings per share of $0.28. Using Shapzen's P/E ratio without adjustment, what is the value of a Fenvaro share? Give your answer in $ to two decimal places.",
      answer: { value: 3.36, dp: 2, unit: "$" },
      steps: ["Shapzen's P/E = $5.10 ÷ $0.425 = 12.", "Fenvaro's value per share = $0.28 x 12 = $3.36."],
      why: "The proxy's P/E is its price divided by its EPS; applied to the target's EPS it gives a value per share.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-11", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the P/E method. (1) Historical earnings may be a poor guide to the earnings a buyer will receive in future. (2) If the target's accounting policies differ from the proxy's, the target's earnings should be adjusted before applying the proxy's P/E. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: earnings must be on a comparable basis.", 1: "Statement 1 is also true: value depends on future earnings.", 3: "Both statements are true." },
      why: "Value rests on future, sustainable earnings, and a proxy's P/E applies only to earnings measured in the same way.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-12", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Which phrase correctly completes this sentence? \"The earnings yield of a share is its earnings per share divided by its ________.\"",
      options: ["dividend per share", "net assets per share", "nominal value per share", "market price per share"],
      answer: 3,
      wrong: {
        0: "Dividend per share over earnings per share would be the payout ratio, inverted.",
        1: "Net assets per share is an asset-based measure, not part of the earnings yield.",
        2: "Nominal value is a legal figure with no link to the market's view of earnings."
      },
      why: "Earnings yield = EPS ÷ market price per share, the inverse of the P/E ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-13", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Bowlix Co has 6 million ordinary shares. Its profit after tax is $3.2m and it pays a preference dividend of $0.2m. It pays 40% of its earnings to ordinary shareholders as dividends. A suitable P/E ratio is 10. What is the value of an ordinary share?",
      options: ["$5.33", "$2.00", "$5.00", "$5.67"],
      answer: 2,
      wrong: {
        0: "This ignores the preference dividend, which does not belong to ordinary shareholders.",
        1: "This applies the P/E ratio to the dividend per share instead of to EPS.",
        3: "This adds the preference dividend to profit instead of deducting it."
      },
      why: "EPS = ($3.2m - $0.2m) ÷ 6m = $0.50. Value = $0.50 x 10 = $5.00. The payout ratio does not enter the P/E method.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-14", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a limitation of valuing a company with the P/E method?",
      options: [
        "It can be done quickly from published information",
        "Accounting earnings can be affected by the policies chosen",
        "A suitable proxy may differ from the target in risk and growth",
        "Earnings are not the same as the cash a business generates"
      ],
      answer: 0,
      wrong: { 1: "Different policies change reported earnings, which is a limitation.", 2: "An imperfect proxy is a limitation: its P/E needs adjusting with judgement.", 3: "Earnings differ from cash flows, which is a limitation compared with DCF." },
      why: "Speed and the use of public data are strengths of the P/E method. Policy-driven earnings, imperfect proxies and the gap between earnings and cash are its limitations.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-15", o: "f2b", type: "num", marks: 2, diff: 2,
      stem: "Wethrix Co has just reported earnings per share of $0.40, which are expected to grow by 4% a year for ever. A suitable earnings yield is 10%. What is the value of a Wethrix share on the earnings yield method with growth? Give your answer in $ to two decimal places.",
      answer: { value: 6.93, dp: 2, unit: "$" },
      steps: [
        "Next year's EPS = $0.40 x 1.04 = $0.416.",
        "Value = $0.416 ÷ (0.10 - 0.04) = $0.416 ÷ 0.06 = $6.9333, or $6.93."
      ],
      why: "With constant growth, value per share = EPS x (1 + g) ÷ (earnings yield - g).",
      rev: ["solve", "fact"]
    },
    // f2c
    {
      id: "f2c-01", o: "f2c", type: "num", marks: 2, diff: 1,
      stem: "Kirtalo Co pays a constant dividend of $0.36 a share each year and expects to do so for ever. Shareholders require a return of 12%. What is the value of a Kirtalo share, ex-dividend? Give your answer in $ to two decimal places.",
      answer: { value: 3, dp: 2, unit: "$" },
      steps: ["P0 = D ÷ ke = $0.36 ÷ 0.12 = $3.00."],
      why: "A constant dividend for ever is a perpetuity, so its present value is the dividend divided by the cost of equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-02", o: "f2c", type: "num", marks: 2, diff: 1,
      stem: "Morvex Co has just paid a dividend of $0.40 a share. Dividends are expected to grow by 5% a year for ever, and shareholders require a return of 11%. What is the ex-dividend value of a Morvex share? Give your answer in $ to two decimal places.",
      answer: { value: 7, dp: 2, unit: "$" },
      steps: [
        "Next year's dividend = $0.40 x 1.05 = $0.42.",
        "P0 = $0.42 ÷ (0.11 - 0.05) = $0.42 ÷ 0.06 = $7.00."
      ],
      why: "The dividend growth model: P0 = D0(1 + g) ÷ (ke - g).",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-03", o: "f2c", type: "mc", marks: 2, diff: 3,
      stem: "Larvetta Co's dividend per share four years ago was $0.400 and the dividend just paid is $0.486. Growth is expected to continue at the same rate, rounded to the nearest whole per cent. Shareholders require 10%. What is the ex-dividend value of a Larvetta share?",
      table: { caption: "Larvetta Co: dividends per share", head: ["Year", "Dividend ($)"], rows: [
  ["4 years ago", "0.400"],
  ["3 years ago", "0.420"],
  ["2 years ago", "0.441"],
  ["Last year", "0.463"],
  ["Just paid", "0.486"]
] },
      options: ["$9.72", "$10.21", "$8.42", "$3.40"],
      answer: 1,
      wrong: {
        0: "This uses the dividend just paid, $0.486, instead of next year's dividend.",
        2: "This treats five dividends as five years of growth, giving 4%; there are four years of growth.",
        3: "This adds the growth rate to the cost of equity instead of subtracting it."
      },
      why: "g = (0.486 ÷ 0.400)^(1/4) - 1 = 4.99%, or 5%. P0 = $0.486 x 1.05 ÷ (0.10 - 0.05) = $0.5103 ÷ 0.05 = $10.21.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-04", o: "f2c", type: "num", marks: 2, diff: 2,
      stem: "Invexa Co has earnings per share of $0.60 and pays out 60% of its earnings as dividends; the dividend has just been paid. It earns a return of 15% on the earnings it retains, and this is expected to continue. Shareholders require 12%. Using Gordon's growth approximation, what is the ex-dividend value of an Invexa share? Give your answer in $ to two decimal places.",
      answer: { value: 6.36, dp: 2, unit: "$" },
      steps: [
        "Retention ratio b = 1 - 0.60 = 0.40.",
        "g = b x re = 0.40 x 15% = 6%.",
        "D0 = $0.60 x 60% = $0.36; D1 = $0.36 x 1.06 = $0.3816.",
        "P0 = $0.3816 ÷ (0.12 - 0.06) = $6.36."
      ],
      why: "Gordon's growth approximation, g = b x re, links growth to the share of earnings reinvested and the return on them; the growth model then gives the value.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-05", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Which phrase correctly completes this sentence? \"The dividend growth model gives the ________ value of a share.\"",
      options: ["ex-dividend", "cum-dividend", "nominal", "book"],
      answer: 0,
      wrong: {
        1: "A cum-dividend price includes a dividend about to be paid; the model counts only future dividends from next year.",
        2: "Nominal value is a legal figure, not a present value of dividends.",
        3: "Book value comes from the statement of financial position, not from dividends."
      },
      why: "The model discounts dividends from next year onwards, so the share it values carries no right to the dividend just paid: an ex-dividend value.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-06", o: "f2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions of the dividend growth model?",
      options: [
        "Dividends grow at a constant rate for ever",
        "The company pays out all of its earnings as dividends",
        "The cost of equity is greater than the growth rate",
        "Dividends grow at the rate of inflation",
        "The share is valued just before a dividend is paid"
      ],
      answer: [0, 2],
      wrong: {
        1: "If all earnings were paid out, nothing would be reinvested and, on Gordon's approximation, growth would be nil.",
        3: "The growth rate can be any constant rate, not necessarily inflation.",
        4: "The model gives an ex-dividend value, just after a dividend has been paid."
      },
      why: "P0 = D0(1 + g) ÷ (ke - g) needs constant growth for ever and ke above g; otherwise the formula gives no meaningful value.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-07", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Tilvaro Co is expected to generate free cash flows of $4m a year for ever. Its WACC is 10%. The market value of its debt is $12m, and it has 5 million shares. What is the value of a Tilvaro share on a discounted cash flow basis?",
      options: ["$8.00", "$10.40", "$0.80", "$5.60"],
      answer: 3,
      wrong: {
        0: "This is the value of the whole firm per share, without deducting the debt.",
        1: "This adds the debt to the value of the firm instead of deducting it.",
        2: "This is one year's free cash flow per share, not the present value of all future ones."
      },
      why: "Value of the firm = $4m ÷ 0.10 = $40m. Equity = $40m - $12m = $28m. Per share = $28m ÷ 5m = $5.60.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-08", o: "f2c", type: "num", marks: 2, diff: 3,
      stem: "A buyer forecasts that Elzdrin Co will generate free cash flows of $2.0m in year 1 and $2.5m in year 2. After year 2, free cash flows will grow by 4% a year for ever. Elzdrin's WACC is 10%. Using the discount factors in the tables, what is the value of Elzdrin as a whole (the firm)? Give your answer in $m to one decimal place.",
      answer: { value: 39.7, dp: 1, unit: "$m" },
      steps: [
        "PV of year 1 = $2.0m x 0.909 = $1.818m.",
        "PV of year 2 = $2.5m x 0.826 = $2.065m.",
        "Value at the end of year 2 of later flows = $2.5m x 1.04 ÷ (0.10 - 0.04) = $43.333m.",
        "PV of that terminal value = $43.333m x 0.826 = $35.793m.",
        "Value of the firm = $1.818m + $2.065m + $35.793m = $39.676m, or $39.7m."
      ],
      why: "DCF values the firm as the PV of forecast free cash flows plus the PV of a terminal value found with the growth formula at the end of the forecast period.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-09", o: "f2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about cash-flow-based valuation true or false?",
      rows: [
        "The dividend valuation model suits the valuation of a small minority holding.",
        "A bidder seeking control is better served by a DCF valuation of the business's cash flows.",
        "The dividend growth model can value a company that pays no dividends and has no plans to pay any.",
        "A small change in the growth rate can cause a large change in the value given by the growth model."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "A minority holder receives only dividends; a controlling buyer directs the cash flows. With no dividends the model gives nothing. Because value depends on ke - g, small changes in g move it a lot.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-10", o: "f2c", type: "mc", marks: 2, diff: 3,
      stem: "Arnvelle Co has just paid a dividend of $0.60 a share. Shareholders require 9%. An analyst has raised her estimate of the constant growth rate in dividends from 4% to 5%. What is the value of a share on her new estimate?",
      options: ["$15.00", "$12.60", "$15.75", "$12.48"],
      answer: 2,
      wrong: { 0: "This uses the dividend just paid instead of next year's dividend.", 1: "This raises next year's dividend to $0.63 but keeps the old denominator of 0.05.", 3: "This is the value on the old estimate of 4% growth." },
      why: "P0 = $0.60 x 1.05 ÷ (0.09 - 0.05) = $0.63 ÷ 0.04 = $15.75, up from $12.48 at 4%: a small change in g moves the value a lot.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-11", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a DCF valuation of a takeover target. (1) To find the most it should pay, the bidder should include the synergies it expects in the cash flows. (2) The cash flows should always be discounted at the bidder's own WACC, whatever the risk of the target. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: the discount rate should reflect the risk of the target's cash flows.",
        2: "Only statement 1 is true; the discount rate must suit the target's risk.",
        3: "Statement 1 is true: synergies are part of the target's value to the bidder."
      },
      why: "The value to the bidder includes the synergies it gains. Discounting at the bidder's WACC is right only if the target has the same business and financial risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-12", o: "f2c", type: "match", marks: 2, diff: 2,
      stem: "For each set of cash flows, which discount rate gives a value directly?",
      rows: [
        "Free cash flows available to all providers of finance",
        "Free cash flows available to shareholders after debt interest",
        "Future dividends per share"
      ],
      cols: ["WACC", "Cost of equity", "Cost of debt"],
      answer: [0, 1, 1],
      why: "Cash flows to all investors are discounted at the WACC to value the firm. Cash flows and dividends that belong to shareholders alone are discounted at the cost of equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-13", o: "f2c", type: "num", marks: 2, diff: 1,
      stem: "Branzo Co will pay a dividend of $0.20 a share next year. Dividends will then grow by 6% a year for ever. Shareholders require 13%. What is the ex-dividend value of a Branzo share today? Give your answer in $ to two decimal places.",
      answer: { value: 2.86, dp: 2, unit: "$" },
      steps: [
        "Next year's dividend D1 is given: $0.20.",
        "P0 = D1 ÷ (ke - g) = $0.20 ÷ (0.13 - 0.06) = $0.20 ÷ 0.07 = $2.857, or $2.86."
      ],
      why: "When next year's dividend is given, it replaces D0(1 + g) in the growth model; growing it again would count a year's growth twice.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-14", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "In a DCF valuation of Cawzel Co, the terminal value makes up 80% of the total. What does this mean for the reliability of the valuation?",
      options: [
        "It is highly reliable, because it rests on a formula",
        "It depends heavily on long-term growth and discount rate estimates",
        "It is unaffected by the choice of discount rate",
        "It is reliable, because the terminal value is the most certain part"
      ],
      answer: 1,
      wrong: { 0: "Using a formula does not make its inputs certain.", 2: "The terminal value is very sensitive to the discount rate, especially through ke - g or WACC - g.", 3: "Cash flows far in the future are the least certain part of a forecast." },
      why: "A terminal value capitalises cash flows far into the future with an assumed growth rate. When it dominates, small changes in growth or the discount rate swing the whole valuation.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-15", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Heskaro Co has never paid a dividend and does not plan to pay one for at least five years. A buyer of the whole company wants to value it. Which method is LEAST suitable?",
      options: [
        "Discounted free cash flows",
        "The P/E method with a listed proxy",
        "The dividend growth model",
        "Net realisable value of the assets"
      ],
      answer: 2,
      wrong: {
        0: "DCF values the cash flows the buyer will control, whether or not dividends are paid.",
        1: "The P/E method works from earnings, which Heskaro has even without dividends.",
        3: "Net realisable value gives the floor and does not depend on dividends."
      },
      why: "With no dividend, the growth model has nothing to grow from. Methods based on earnings, cash flows or assets still work.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-16", o: "f2b", type: "num", marks: 2, diff: 2,
      stem: "Lorrimer Co's shares are quoted at $3.60. The financial press reports a dividend yield of 5.0% and an earnings yield of 12.5% on the shares. An investor, Clive, wants Lorrimer's earnings per share so that he can compare it with a rival's. What is Lorrimer's earnings per share? Give your answer in cents to one decimal place.",
      answer: { value: 45, dp: 1, unit: "cents" },
      steps: [
        "Earnings yield = EPS ÷ share price, so EPS = 12.5% x $3.60 = $0.45, or 45.0 cents.",
        "Check: dividend per share = 5.0% x $3.60 = 18 cents; dividend cover = 12.5% ÷ 5.0% = 2.5; 18 x 2.5 = 45.0 cents."
      ],
      why: "Each yield is a figure per share divided by the share price: EPS = earnings yield x price, and DPS = dividend yield x price. Dividing one yield by the other gives the dividend cover, not EPS.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-17", o: "f2b", type: "mc", marks: 2, diff: 3,
      stem: "Gorvan Co has ordinary share capital of $9m, in shares with a nominal value of $0.25 each. It has just paid dividends totalling $2.88m. Its shares are quoted ex div on a dividend yield of 4.0% and an earnings yield of 10.0%. A buyer wants to check Gorvan's earnings per share before making an offer. What is Gorvan's earnings per share?",
      options: ["80.0 cents", "3.2 cents", "20.0 cents", "8.0 cents"],
      answer: 2,
      wrong: { 0: "This takes the $9m of share capital as 9m shares: DPS 32 cents, price $8.00, EPS 80 cents. There are 36m shares.", 1: "This divides the yields the wrong way round (8 x 4 ÷ 10); earnings are 10 ÷ 4 = 2.5 times the dividend.", 3: "This is the dividend per share; with an earnings yield of 10% against a dividend yield of 4%, EPS is 2.5 times DPS." },
      why: "Shares = $9m ÷ $0.25 = 36m; DPS = $2.88m ÷ 36m = 8 cents. Price = 8 cents ÷ 4% = $2.00. EPS = 10% x $2.00 = 20.0 cents (or DPS x 10 ÷ 4).",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-18", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Lindqvist Co, an unquoted company, made a profit after tax of $6.0m for the year and paid dividends of $2.5m, so its retained profit for the year was $3.5m. It has no preference shares, and its earnings are expected to grow by 4% a year. A buyer will value Lindqvist's equity on a P/E ratio of 9, taken from similar listed companies and already adjusted for Lindqvist's lack of a quotation. What value does the P/E method give?",
      options: ["$31.5m", "$56.2m", "$54.0m", "$22.5m"],
      answer: 2,
      wrong: { 0: "This applies the P/E ratio to retained profit; it is applied to the whole profit for the year, before dividends.", 1: "This raises the earnings by 4% growth first; the P/E ratio already reflects the growth the market expects.", 3: "This applies the P/E ratio to the dividends instead of the earnings." },
      why: "Value = earnings x P/E = $6.0m x 9 = $54.0m. The ratio is a multiple of the year's profit after tax and preference dividends, and it already prices in expected growth, so the earnings are not uplifted.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-19", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Ashgrove Co's ordinary share capital is $4m, in shares with a nominal value of $0.50 each. Its earnings after tax are $2.4m and it has no preference shares. A suitable P/E ratio, already adjusted for Ashgrove's risk and marketability, is 10. A shareholder who owns 5% of the company wants to know what one share is worth. What is the value of one Ashgrove share on the P/E method?",
      options: ["$6.00", "$0.30", "$3.00", "$0.60"],
      answer: 2,
      wrong: { 0: "This takes the $4m of share capital as 4m shares; there are $4m ÷ $0.50 = 8m shares.", 1: "This is the EPS ($2.4m ÷ 8m), not multiplied by the P/E ratio.", 3: "This is the EPS worked on 4m shares, and not multiplied by the P/E ratio." },
      why: "Shares = $4m ÷ $0.50 = 8m. Value of equity = $2.4m x 10 = $24m, so one share is worth $24m ÷ 8m = $3.00 (or EPS 30 cents x 10).",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-16", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Merrow Co will pay a dividend of $0.30 a share in a few days' time, and its shares are currently traded cum div. After this dividend, dividends are expected to grow by 4% a year, and shareholders require a return of 12%. Using the dividend growth model, what should Merrow's share price be today?",
      options: ["$3.75", "$4.05", "$3.90", "$4.20"],
      answer: 3,
      wrong: { 0: "This is $0.30 ÷ (0.12 - 0.04), with no growth in the dividend, and it is ex div.", 1: "This adds the $0.30 to a value that leaves out growth: $3.75 + $0.30.", 2: "This is the ex-div value; the share is quoted cum div, so add the $0.30 about to be paid." },
      why: "Ex-div value = D0(1 + g) ÷ (ke - g) = 0.30 x 1.04 ÷ 0.08 = $3.90. Cum div, a buyer also receives the $0.30 about to be paid: $3.90 + $0.30 = $4.20.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-17", o: "f2c", type: "num", marks: 2, diff: 2,
      stem: "Pantile Co is about to pay a dividend of $0.25 a share, and its shares are quoted cum div. Dividends will then grow at 5% a year, and the cost of equity is 10%. What is the cum-div value of a Pantile share using the dividend growth model? Give your answer in $ to two decimal places.",
      answer: { value: 5.5, dp: 2, unit: "$" },
      steps: [
        "Ex-div value = 0.25 x 1.05 ÷ (0.10 - 0.05) = 0.2625 ÷ 0.05 = $5.25.",
        "Cum-div value = ex-div value + the dividend about to be paid = $5.25 + $0.25 = $5.50."
      ],
      why: "The growth model gives the ex-div value. A cum-div share also carries the dividend about to be paid, D0, so cum-div value = ex-div value + D0.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f2-01",
      area: "f",
      o: ["f2a", "f2b", "f2c"],
      scenario: "Corvane Co, a listed company, is considering a bid for all the shares of Tezmira Co, an unquoted company in the same industry. Tezmira has 8 million ordinary shares and no preference shares or debt. Its figures are shown below. Corvane would reduce the sector's average P/E ratio by 20% to allow for the fact that Tezmira's shares are unquoted. Tezmira's latest earnings contain no unusual items.",
      table: {
        caption: "Tezmira Co: information for the valuation",
        head: ["Item", "Figure"],
        rows: [
          ["Net assets at book value", "$14.0m"],
          ["Net assets at realisable value, after closing costs", "$11.2m"],
          ["Earnings after tax, latest year", "$3.0m"],
          ["Average P/E ratio of listed companies in the sector", "10"],
          ["Dividend per share, just paid", "$0.21"],
          ["Expected constant growth in dividends", "4% a year"],
          ["Cost of equity for a company like Tezmira", "14%"]
        ]
      },
      items: [
        {
          id: "mtq-f2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the value of a Tezmira share on a net realisable value basis? Give your answer in $ to two decimal places.",
          answer: { value: 1.4, dp: 2, unit: "$" },
          steps: ["Value per share = $11.2m ÷ 8m shares = $1.40."],
          why: "Net realisable value, after closing costs, divided by the number of ordinary shares gives the break-up value per share.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the value of Tezmira's equity on the P/E method, as Corvane plans to apply it?",
          options: ["$30.0m", "$36.0m", "$24.0m", "$19.2m"],
          answer: 2,
          wrong: { 0: "This uses the sector P/E of 10 without the 20% reduction.", 1: "This raises the P/E by 20%, to 12, instead of reducing it.", 3: "This applies the 20% reduction twice, giving a P/E of 6.4." },
          why: "Adjusted P/E = 10 x 0.80 = 8. Value = $3.0m x 8 = $24.0m, or $3.00 a share.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f2-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the value of a Tezmira share using the dividend growth model? Give your answer in $ to two decimal places.",
          answer: { value: 2.18, dp: 2, unit: "$" },
          steps: [
            "Next year's dividend = $0.21 x 1.04 = $0.2184.",
            "P0 = $0.2184 ÷ (0.14 - 0.04) = $2.184, or $2.18."
          ],
          why: "The dividend growth model: P0 = D0(1 + g) ÷ (ke - g).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f2-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements about these valuations of Tezmira are correct?",
          options: [
            "The realisable value is the least Tezmira's shareholders should accept",
            "The P/E value includes the synergies Corvane expects",
            "The dividend growth model suits a minority holding better than control",
            "The book value of $14.0m is the most reliable guide to the price",
            "The dividend growth model gives a cum-dividend value"
          ],
          answer: [0, 2],
          wrong: {
            1: "The P/E value applies an adjusted sector ratio to Tezmira's own earnings; no synergies are included.",
            3: "Book value rests on historical cost and leaves out goodwill, so it is a weak guide.",
            4: "The model gives an ex-dividend value: the dividend just paid is not included."
          },
          why: "Break-up value is the shareholders' floor. A minority holder receives only dividends, while Corvane, buying control, can direct Tezmira's cash flows.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the valuation of Tezmira true or false?",
          rows: [
            "Reducing the sector P/E allows for the lower marketability of Tezmira's shares.",
            "If Tezmira's earnings had included a one-off gain, it should be left in when applying the P/E ratio.",
            "The value from the dividend growth model is sensitive to the estimate of growth.",
            "The realisable value includes the value of Tezmira's goodwill."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Unquoted shares are harder to sell, so the ratio is cut. One-off gains are removed to find sustainable earnings. The growth model hinges on ke - g. Selling assets one by one realises no goodwill.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-f2-02", area: "f", o: ["f2b", "f2c", "f3a", "f4c"],
      scenario: "Halvard Co is a listed company that makes garden tools. Its board is reviewing how the market values its securities and has asked the finance director, Freya, for figures and comments. An extract from Halvard's statement of financial position and some market data are shown below. The 7% loan notes pay interest once a year and will be redeemed at a premium of 5% in three years' time; the next interest payment is due in one year, and investors require a pre-tax return of 8% on them. Corporation tax is 25%. Freya plans to check the share price with the dividend growth model. Last month Halvard's share price rose by 18% in four days after an anonymous online post predicted a takeover bid. No bid came, no new information about Halvard's cash flows was published, and the price then fell back. The chairman, Owen, has heard that such moves are caused by noise traders and wants to understand what this means.",
      table: {
        caption: "Halvard Co: extract from the statement of financial position, and market data",
        head: ["Item", "Figure"],
        rows: [
          ["Ordinary shares of $0.25 each", "$6.0m"],
          ["Retained earnings", "$38.0m"],
          ["7% loan notes", "$12.0m"],
          ["Ordinary share price, ex div", "$2.85"],
          ["Earnings yield", "12.0%"],
          ["Dividend yield", "5.0%"]
        ]
      },
      items: [
        {
          id: "mtq-f2-02-1", type: "num", marks: 2, diff: 1,
          stem: "What is the market value of Halvard's ordinary shares? Give your answer in $m to one decimal place.",
          answer: { value: 68.4, dp: 1, unit: "$m" },
          steps: ["Shares in issue = $6.0m ÷ $0.25 = 24m.", "Market value = 24m x $2.85 = $68.4m."],
          why: "Market value of equity = number of shares x share price. The share count comes from the nominal value, and retained earnings are not added: the share price already values them.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Halvard's earnings per share, as implied by the market data?",
          options: ["14.3 cents", "23.8 cents", "3.0 cents", "34.2 cents"],
          answer: 3,
          wrong: { 0: "This applies the dividend yield, so it is the dividend per share.", 1: "This treats 12 as a P/E ratio ($2.85 ÷ 12); an earnings yield of 12% is a P/E ratio of 8.33.", 2: "This applies the yield to the $0.25 nominal value; yields are worked on the market price." },
          why: "Earnings yield = EPS ÷ price, so EPS = 12.0% x $2.85 = 34.2 cents. The dividend per share is 5% x $2.85 = 14.25 cents, so dividend cover is 12 ÷ 5 = 2.4 times.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-02-3", type: "num", marks: 2, diff: 2,
          stem: "What is the market value of Halvard's loan notes per $100 nominal? Use the discount and annuity factors from the tables, and give your answer in $ to two decimal places.",
          answer: { value: 101.41, dp: 2, unit: "$" },
          steps: [
            "Interest = $7 a year for three years; redemption = $100 x 1.05 = $105 in year 3.",
            "At the investors' pre-tax 8%: $7 x 2.577 = $18.04; $105 x 0.794 = $83.37.",
            "Market value = $18.039 + $83.370 = $101.41 per $100 nominal."
          ],
          why: "Market value is the PV of what investors receive, at their pre-tax required return: gross interest and the redemption value including the 5% premium. Redeeming at par would give $97.44.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-02-4", type: "mr", marks: 2, diff: 2,
          stem: "Which THREE of the following are limitations of the dividend growth model that Freya should bear in mind?",
          options: [
            "The future cost of equity is hard to estimate, yet the value is very sensitive to it",
            "It gives a cum-dividend value, so the dividend just paid must be deducted",
            "It cannot value a company that has never paid a dividend",
            "It can be used only when growth is higher than the cost of equity",
            "Cash returned to shareholders through share buybacks is left out",
            "It ignores the time value of money"
          ],
          answer: [0, 2, 4],
          wrong: { 1: "The model gives an ex-dividend value: the dividend just paid, D0, is not part of it.", 3: "The reverse: the model works only when the cost of equity is higher than growth.", 5: "It discounts every future dividend at the cost of equity, so it allows for the time value of money." },
          why: "Small changes in ke or g swing the value; the model needs a dividend record to work from; and it counts only dividends, so cash returned by buybacks is missed. It also assumes growth that the cash retained can sustain.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-02-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements about noise traders, and last month's movement in Halvard's share price, are correct?",
          options: [
            "Noise traders trade on rumour and trends, not on fundamental data about value",
            "The rise and fall show that the market in Halvard's shares is strong-form efficient",
            "Noise traders tend to overreact to news and to time their trades badly",
            "As the price fell back, the episode shows that noise traders cannot move prices"
          ],
          answer: [0, 2],
          wrong: { 1: "A price that rose with no new information and then fell back points to inefficiency, not to strong-form efficiency.", 3: "The price did move 18% for four days: noise traders moved it away from value, even if only for a time." },
          why: "Noise traders act without fundamental information, follow trends, overreact to good and bad news and buy and sell at the wrong times. That they can push prices away from value implies the market is not fully efficient.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
