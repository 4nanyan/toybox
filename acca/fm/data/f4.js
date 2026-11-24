// ACCA FM part F4: Market efficiency in practice. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).f4 = {
  lessons: {
    f4a: {
      cap: "Market efficiency",
      tldr: "In an efficient market prices reflect information at once; the weak, semi-strong and strong forms differ in which information.",
      icon: "chart",
      points: [
        { h: "What efficiency means", t: "A market is **efficient** when share prices reflect available information quickly and correctly, so no investor can **consistently** earn returns above those that match the risk taken (abnormal returns)." },
        { h: "Weak form", t: "Prices reflect all **past price and volume** information. Price changes follow a **random walk**, so studying charts of past prices (**technical analysis**) cannot beat the market." },
        { h: "Semi-strong form", t: "Prices reflect all **publicly available** information too: accounts, announcements, news. Prices react at once to news, so **fundamental analysis** of published data cannot beat the market consistently." },
        { h: "Strong form", t: "Prices reflect **all** information, including what only insiders know. Even directors could not profit from inside information. Insider dealing laws exist because this form does not hold." },
        { h: "The forms nest", t: "Each form includes the weaker ones: a semi-strong efficient market is also weak-form efficient. Major stock markets are generally found to be **semi-strong** but not strong-form efficient." },
        {
          h: "What it means for managers",
          t: "In a semi-strong market, **cosmetic accounting changes** do not fool investors, prices respond to real value (positive NPV decisions) once announced, and past price moves say nothing about the best time to issue shares."
        }
      ],
      visual: {
        kind: "compare",
        title: "The three forms of market efficiency",
        cols: ["Prices reflect", "Cannot beat the market with"],
        rows: [
          { h: "Weak", cells: ["All past prices and volumes", "Technical analysis of price charts"] },
          { h: "Semi-strong", cells: ["Also all published information", "Fundamental analysis of public data"] },
          { h: "Strong", cells: ["Also all private, inside information", "Even inside information"] }
        ]
      },
      terms: [
        { t: "Efficient market hypothesis", d: "The theory that share prices reflect available information quickly and correctly, so abnormal returns cannot be earned consistently." },
        { t: "Abnormal return", d: "A return above what would be expected for the risk taken." },
        { t: "Random walk", d: "A pattern in which each price change is independent of past changes, so past prices cannot predict future ones." },
        { t: "Technical analysis", d: "Trying to predict share prices from charts and patterns of past prices and trading volumes." },
        { t: "Fundamental analysis", d: "Valuing shares from published information on a company's earnings, cash flows, assets and prospects." },
        { t: "Insider dealing", d: "Trading in shares using price-sensitive information that has not been made public, which is illegal." }
      ],
      example: {
        scenario: "At 09:00 on Monday, Brivantel Co announces that it has won a large contract, which its board agreed in secret the Friday before. Its shares had traded at $3.00 for weeks.",
        steps: [
          "Strong form: the price would already have moved on Friday, when the board knew, because prices reflect even private information.",
          "Semi-strong form: the price jumps to its new level within minutes of the 09:00 announcement, then stays there.",
          "Weak form only: the price may adjust slowly over days, so an investor reading the announcement could profit; only charts of past prices are useless.",
          "If the price rises gradually for days after the news, the market is not semi-strong efficient for that news."
        ],
        answer: "A quick, complete jump on the announcement and no drift afterwards is what a semi-strong efficient market shows."
      },
      traps: [
        { wrong: "Efficiency means prices are always right.", right: "It means prices reflect available information without bias; they still change as news arrives." },
        { wrong: "In an efficient market no one ever beats the market.", right: "Some will by luck; no one can do so consistently." },
        { wrong: "A semi-strong market reflects inside information.", right: "Only the strong form includes private information." },
        { wrong: "The forms are alternatives.", right: "They nest: semi-strong includes weak; strong includes both." }
      ],
      check: {
        q: "In a weak-form efficient market, which kind of analysis cannot consistently beat the market?",
        options: [
          "Analysis of past price charts",
          "Analysis of inside information",
          "Analysis of no information at all"
        ],
        answer: 0,
        why: "Weak-form efficiency means prices already reflect all past price information, so charting cannot earn abnormal returns."
      }
    },
    f4b: {
      cap: "Valuation in practice",
      tldr: "Marketability, the information available, pricing anomalies and market capitalisation all affect what shares are worth in practice.",
      icon: "search",
      points: [
        { h: "Marketability and liquidity", t: "Shares that are **hard to sell**, such as unquoted shares or thinly traded small-company shares, are worth less than similar shares that sell easily. Valuers apply a **discount**." },
        { h: "Control or minority", t: "A holding that gives **control** lets the owner set dividends, strategy and pay, so it is worth more per share than a **minority** holding, which only receives what the board decides." },
        { h: "Information available", t: "Listed companies must publish a lot; unquoted ones publish little. Less information means **more risk** for a buyer, a higher required return and more due diligence." },
        { h: "Pricing anomalies", t: "Patterns that seem to offer abnormal returns: the **January** and **weekend** effects, the **size** effect (small firms' higher returns), **momentum** and overreaction. They challenge market efficiency." },
        { h: "Anomalies in practice", t: "Many anomalies shrink once found, vanish after dealing costs, or may reflect **risk** a model leaves out. They are a reason for care, not a reliable way to beat the market." },
        { h: "Market capitalisation", t: "**Market capitalisation = number of shares x share price**, the market value of equity. It is the starting point for a bid, which usually adds a **premium** for control and synergies." },
        { h: "Size and pricing", t: "Small-cap shares are often **less liquid**, followed by fewer analysts and priced less efficiently, with wider gaps between buying and selling prices." }
      ],
      visual: {
        kind: "compare",
        title: "What lowers or raises a share's value in practice",
        cols: ["Effect on value", "Why"],
        rows: [
          { h: "Unquoted, hard to sell", cells: ["Lower", "Lack of marketability"] },
          { h: "Minority holding", cells: ["Lower per share", "No control over dividends or strategy"] },
          { h: "Little published information", cells: ["Lower", "More risk for the buyer"] },
          { h: "Controlling holding", cells: ["Higher per share", "Control over cash flows and policy"] },
          { h: "Synergies for a bidder", cells: ["Higher to that bidder", "Extra cash flows from combining"] }
        ]
      },
      terms: [
        { t: "Marketability", d: "How easily an asset, such as a share, can be sold." },
        { t: "Liquidity", d: "How quickly an asset can be turned into cash without lowering its price much." },
        { t: "Market capitalisation", d: "The total market value of a company's ordinary shares: the number of shares times the share price." },
        { t: "Pricing anomaly", d: "A pattern in share prices that seems to allow abnormal returns, against what market efficiency predicts." },
        { t: "Control premium", d: "The extra amount per share a buyer pays to gain control of a company." },
        { t: "Thin trading", d: "Trading in a share that happens rarely and in small amounts, so its price may be unreliable." }
      ],
      example: {
        scenario: "Farlexo Co has 20 million listed shares at $2.50. A bidder offers $3.10 a share. Separately, a family investor owns 40,000 shares in Colvazzi Co, an unquoted company; similar listed shares are worth $5.00, and a 30% discount is applied for lack of marketability.",
        steps: [
          "Farlexo's market capitalisation = 20m x $2.50 = $50m.",
          "Bid value = 20m x $3.10 = $62m; premium = $12m, or $0.60 ÷ $2.50 = 24%.",
          "Colvazzi value per share = $5.00 x (1 - 0.30) = $3.50.",
          "Value of the family holding = 40,000 x $3.50 = $140,000."
        ],
        answer: "The bid values Farlexo at a 24% premium to its market capitalisation; the unquoted holding is worth about $140,000 after the discount for marketability."
      },
      traps: [
        { wrong: "Market capitalisation includes the company's debt.", right: "It is the market value of the ordinary shares only." },
        { wrong: "A minority stake is worth the same per share as control.", right: "Control carries extra value; a minority holding is usually worth less per share." },
        { wrong: "Anomalies prove markets are inefficient.", right: "Many fade after costs or reflect hidden risk; the evidence is mixed." },
        { wrong: "A thinly traded share's last price is a firm guide.", right: "Few trades mean the price may not reflect information or what a large sale would fetch." }
      ],
      check: { q: "A company has 10 million shares trading at $4.00. What is its market capitalisation?", options: ["$2.5m", "$14m", "$40m"], answer: 2, why: "Market capitalisation = number of shares x share price = 10m x $4.00 = $40m." }
    },
    f4c: {
      cap: "Behavioural finance",
      tldr: "Speculation and investors' biases, such as overconfidence, herding and anchoring, can push share prices away from their fundamental value.",
      icon: "people",
      points: [
        { h: "Speculation and bubbles", t: "**Speculators** trade for short-term price gains, adding **liquidity**. In a **bubble**, prices rise above fundamental value because buyers expect to sell on higher; when confidence breaks, prices **crash**, often far and fast." },
        { h: "Noise traders", t: "**Noise traders** trade without fundamental data: they follow trends and rumour, **overreact** to good and bad news and time trades badly. That they can move prices away from value implies markets are **not fully efficient**." },
        { h: "Behavioural finance", t: "**Behavioural finance** studies how psychology affects investors' decisions. It drops the assumption that investors are always rational and explains some anomalies and bubbles." },
        { h: "Overconfidence", t: "Investors **overrate** their own skill and information, so they trade too often and hold too little diversification." },
        { h: "Herding", t: "Investors **copy the crowd** instead of acting on their own analysis, which feeds bubbles on the way up and panics on the way down." },
        { h: "Anchoring", t: "Investors fix on a reference figure, such as the **price they paid** or a past high, and adjust too little to new information." },
        { h: "Loss aversion", t: "Losses hurt more than equal gains please, so investors **hold losing shares** too long and **sell winners** too soon (the disposition effect)." },
        { h: "Other biases", t: "**Confirmation bias**: seeking only evidence that supports a view. **Representativeness**: expecting a recent trend, such as fast growth, to continue." }
      ],
      visual: {
        kind: "cycle",
        title: "How a bubble forms and bursts",
        steps: [
          { h: "Good news", t: "Prices rise on real improvements" },
          { h: "Herding", t: "More buyers follow the rising price" },
          { h: "Speculation", t: "Buyers expect to sell on at a profit" },
          { h: "Overvaluation", t: "Prices move far above fundamental value" },
          { h: "Panic", t: "Confidence breaks and everyone sells" }
        ]
      },
      terms: [
        { t: "Speculation", d: "Buying or selling to profit from short-term price changes rather than for income." },
        { t: "Bubble", d: "A period in which prices rise far above fundamental value because buyers expect further rises." },
        { t: "Behavioural finance", d: "The study of how psychology and biases affect investors' decisions and market prices." },
        { t: "Herding", d: "Following what most other investors are doing instead of one's own analysis." },
        { t: "Anchoring", d: "Relying too much on a first or reference figure, such as a purchase price, when judging value." },
        { t: "Loss aversion", d: "Feeling a loss more strongly than a gain of the same size." },
        { t: "Overconfidence", d: "Overrating one's own knowledge, skill or the accuracy of one's forecasts." }
      ],
      example: {
        scenario: "Shares in internet retailers rise 150% in a year, although their forecast cash flows have barely changed. Many investors buy because friends have made money. When one large retailer reports a loss, prices fall by half in a month.",
        steps: [
          "Fundamental value, the PV of forecast cash flows, has hardly changed, so most of the rise is not explained by information.",
          "Buying because others have made money is herding; buying in the hope of selling higher later is speculation.",
          "Expecting recent price rises to go on is representativeness.",
          "The loss report breaks confidence; herding then works in reverse and prices crash."
        ],
        answer: "The rise and fall show a bubble driven by herding and speculation, which behavioural finance explains and the efficient market hypothesis struggles to."
      },
      traps: [
        { wrong: "Speculation is always harmful.", right: "It adds liquidity; the harm comes when it drives prices far from value." },
        { wrong: "Noise traders are insiders or arbitrageurs.", right: "They act on no real information about value; insiders trade on private information, arbitrageurs on mispricing." },
        { wrong: "Behavioural finance assumes investors are rational.", right: "It studies how biases make them depart from rational choices." },
        { wrong: "Anchoring means following the crowd.", right: "Following the crowd is herding; anchoring is fixing on a reference figure." },
        { wrong: "Loss aversion makes investors sell losers quickly.", right: "It makes them hold losers too long, hoping to avoid realising the loss." }
      ],
      check: {
        q: "An investor buys a share mainly because many others are buying it. Which bias is this?",
        options: ["Anchoring", "Herding", "Loss aversion"],
        answer: 1,
        why: "Copying what most others are doing, instead of one's own analysis, is herding."
      }
    }
  },
  questions: [
    // f4a
    {
      id: "f4a-01", o: "f4a", type: "mc", marks: 2, diff: 1,
      stem: "Raoul, an investor, studies charts of past share prices to spot patterns that tell him when to buy and sell. What is the weakest form of market efficiency that, if it holds, would make his method unable to earn abnormal returns consistently?",
      options: ["Weak form", "Semi-strong form", "Strong form", "None, because charts always work"],
      answer: 0,
      wrong: {
        1: "Semi-strong efficiency would also defeat charting, but it is not the weakest form that does.",
        2: "Strong efficiency would defeat charting, but the weak form is enough.",
        3: "If even weak-form efficiency holds, charts of past prices cannot beat the market consistently."
      },
      why: "Weak-form efficiency means prices already reflect all past price information and follow a random walk, so technical analysis of past prices cannot earn abnormal returns consistently.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-02", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "Priya, an analyst, studies companies' published annual reports and announcements to find shares that are undervalued. What is the weakest form of market efficiency that, if it holds, would stop her earning abnormal returns consistently?",
      options: ["Weak form", "Strong form", "Semi-strong form", "None of the three forms"],
      answer: 2,
      wrong: {
        0: "Weak-form efficiency covers only past prices, so analysis of published reports could still beat the market.",
        1: "Strong-form efficiency would defeat her, but the semi-strong form is enough.",
        3: "Semi-strong efficiency would defeat her, so one of the forms does."
      },
      why: "Semi-strong efficiency means prices reflect all published information, so fundamental analysis of public data cannot beat the market consistently.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-03", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "On Monday the board of Dorvesk Co decides, in secret, to cut next year's dividend sharply. The decision is announced on Thursday. If the market were strong-form efficient, when would Dorvesk's share price fall to reflect the decision?",
      options: [
        "On Monday, when the board made the decision",
        "On Thursday, as soon as the decision is announced",
        "Gradually over the days after Thursday",
        "Only when the lower dividend is paid"
      ],
      answer: 0,
      wrong: {
        1: "An immediate move on the announcement is what semi-strong efficiency predicts; the strong form reflects the decision before it is public.",
        2: "A slow drift after public news is not consistent even with semi-strong efficiency.",
        3: "Prices reflect expected future dividends, so they move when the news is known, not when the dividend is paid."
      },
      why: "In a strong-form efficient market prices reflect all information, private as well as public, so the price would fall as soon as the board decided. Real markets are not strong-form efficient, which is why insider dealing is illegal.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-04", o: "f4a", type: "mr", marks: 2, diff: 2,
      stem: "The stock market on which Ellvaro Co's shares trade is semi-strong efficient. Which TWO of the following follow for Ellvaro's managers?",
      options: [
        "A change in depreciation policy that raises reported profit will not raise the share price",
        "Shares should be issued after a run of price rises, because prices tend to keep rising",
        "The share price will reflect the company's secret plans for a new product",
        "Announcing a positive-NPV investment should raise the share price quickly",
        "Listed targets that look cheap on published data can be bought below their value"
      ],
      answer: [0, 3],
      wrong: {
        1: "Past price movements do not predict future ones in an efficient market, so there is no best moment to issue on that basis.",
        2: "Secret plans are private information, reflected only in a strong-form efficient market.",
        4: "If published data showed a target to be cheap, the price would already have adjusted."
      },
      why: "In a semi-strong market prices see through cosmetic accounting changes and react at once to published news of real value, such as a positive-NPV project.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-05", o: "f4a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about market efficiency true or false?",
      rows: [
        "A market that is semi-strong efficient is also weak-form efficient.",
        "In a strong-form efficient market, insiders cannot consistently earn abnormal returns.",
        "In a weak-form efficient market, published accounts are always reflected in share prices.",
        "Efficiency means that no investor ever earns more than the market return."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "The forms nest, and the strong form includes inside information. The weak form covers only past prices. Some investors beat the market by luck; efficiency means no one can do so consistently.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-06", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "Fenzaro Co announced unexpectedly good results at the start of day 0. Its share price around the announcement is shown in the chart. Which form of efficiency is this price behaviour consistent with?",
      chart: {
        kind: "line",
        title: "Fenzaro Co: share price around the announcement",
        x: "Trading day (0 = announcement)",
        y: "Share price ($)",
        series: [
          {
            label: "Share price",
            points: [[-4, 4.01], [-3, 3.99], [-2, 4], [-1, 4.02], [0, 4.6], [1, 4.59], [2, 4.61], [3, 4.6], [4, 4.6]]
          }
        ]
      },
      options: [
        "Semi-strong, as the price adjusted at once with no drift",
        "Weak form only, because prices react after the news",
        "Strong form, because the price moved before the announcement",
        "No form, because the price moved by a large amount"
      ],
      answer: 0,
      wrong: {
        1: "A weak-form only market could react slowly; this one reacted completely on the day.",
        2: "The price did not move before day 0, so there is no sign that private information was already reflected.",
        3: "A large move in response to large news is exactly what an efficient market shows."
      },
      why: "The price jumped to its new level on the day the news became public and stayed there, so no one could profit by trading on the published news afterwards: consistent with semi-strong efficiency.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-07", o: "f4a", type: "mc", marks: 2, diff: 3,
      stem: "Grizvel Co announced a large contract win at the start of day 0. Its share price is shown in the chart. What does the pattern after the announcement suggest?",
      chart: {
        kind: "line",
        title: "Grizvel Co: share price around the announcement",
        x: "Trading day (0 = announcement)",
        y: "Share price ($)",
        series: [
          {
            label: "Share price",
            points: [[-3, 2], [-2, 2.01], [-1, 2], [0, 2.08], [1, 2.15], [2, 2.22], [3, 2.28], [4, 2.33], [5, 2.35], [6, 2.35]]
          }
        ]
      },
      options: [
        "The market is strong-form efficient for this news",
        "The market is semi-strong efficient for this news",
        "The price reflected the news before it was announced",
        "Trading after the news could earn abnormal returns"
      ],
      answer: 3,
      wrong: {
        0: "A strong-form market would have priced the news before it became public; here the price was flat before day 0.",
        1: "In a semi-strong market the price would have adjusted at once, not drifted up for five days.",
        2: "The price was flat before day 0, so the news was not reflected before the announcement."
      },
      why: "The price kept rising for days after the public announcement, so buying after the news earned abnormal returns. That is inconsistent with semi-strong efficiency.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-08", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) In a weak-form efficient market, successive share price changes are independent of one another. (2) In a semi-strong efficient market, no investor can consistently earn abnormal returns from published information. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: published information is already in the price.", 1: "Statement 1 is also true: price changes follow a random walk.", 3: "Both statements describe the forms correctly." },
      why: "Weak-form efficiency implies a random walk: past changes do not predict future ones. Semi-strong efficiency means published information is already reflected, so analysing it gives no consistent edge.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-09", o: "f4a", type: "mc", marks: 2, diff: 1,
      stem: "Which word correctly completes this sentence? \"If a stock market is ________ efficient, even directors with inside information cannot consistently earn abnormal returns.\"",
      options: ["weak-form", "semi-strong form", "strong-form", "allocatively"],
      answer: 2,
      wrong: {
        0: "Weak-form efficiency covers only past prices.",
        1: "Semi-strong efficiency covers published information, not inside information.",
        3: "Allocative efficiency is about channelling funds to their best uses, not about information in prices."
      },
      why: "Only strong-form efficiency means prices reflect all information, private as well as public, so inside information gives no advantage.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-10", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "What does most research find about the efficiency of the major stock markets?",
      options: [
        "Broadly semi-strong, not strong-form, efficient",
        "They are strong-form efficient",
        "They are not even weak-form efficient",
        "They are strong-form but not weak-form efficient"
      ],
      answer: 0,
      wrong: {
        1: "Insiders have been shown to profit from private information, so the strong form does not hold.",
        2: "Studies find past prices give little or no edge, so the weak form broadly holds.",
        3: "The forms nest: a strong-form efficient market must also be weak-form efficient."
      },
      why: "Prices generally react quickly to published news and past prices give no reliable edge, but insiders can profit, so major markets are seen as semi-strong efficient.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-11", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "Hepvane Co's finance director wants to delay a planned share issue because the share price has fallen for three weeks and 'must be due a rebound'. The market is at least weak-form efficient. What is the best response?",
      options: [
        "Agree, because prices that fall for three weeks usually rise next",
        "Disagree, because past price moves do not predict future ones",
        "Agree, because a rebound is certain in a weak-form market",
        "Disagree, because the price will keep falling for three more weeks"
      ],
      answer: 1,
      wrong: {
        0: "In a weak-form efficient market price changes follow a random walk, so no such pattern can be relied on.",
        2: "A weak-form market makes no prediction of a rebound; that is the point of the random walk.",
        3: "Predicting further falls from past falls is just as unsupported as predicting a rebound."
      },
      why: "Weak-form efficiency means past prices carry no information about future changes, so the timing of the issue should not rest on recent price movements.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-12", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "A stock market is semi-strong but not strong-form efficient. Which of the following would you NOT expect to see in it?",
      options: [
        "Share prices react within minutes to an earnings announcement",
        "Directors can profit from information not yet published",
        "Charting of past prices gives no consistent advantage",
        "Prices drift for weeks after an earnings announcement"
      ],
      answer: 3,
      wrong: {
        0: "A quick reaction to published news is what semi-strong efficiency predicts.",
        1: "Prices in such a market do not reflect unpublished information, so insiders may still profit.",
        2: "A semi-strong market is also weak-form efficient, so charting gives no edge."
      },
      why: "In a semi-strong market published news is reflected at once. A drift for weeks after an announcement would let investors earn abnormal returns from public information.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-13", o: "f4a", type: "match", marks: 2, diff: 1,
      stem: "For each kind of information, which is the weakest form of efficiency in which share prices fully reflect it?",
      rows: [
        "The share's prices over the past year",
        "A company's published annual report",
        "A board's decision that has not yet been announced"
      ],
      cols: ["Weak form", "Semi-strong form", "Strong form"],
      answer: [0, 1, 2],
      why: "Weak-form prices reflect past prices; semi-strong adds all published information; strong adds private information such as an unannounced board decision.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-14", o: "f4a", type: "mc", marks: 2, diff: 3,
      stem: "Irzavo Co plans to bid for a listed company at a 30% premium to its share price, saying the target is 'undervalued by the market' on the basis of its published accounts. The market is semi-strong efficient. What should Irzavo's shareholders conclude?",
      options: [
        "The premium is justified, because published accounts reveal undervaluation",
        "The premium needs justifying by synergies or control gains",
        "The bid will cost nothing, because markets are efficient",
        "The target's price will already include Irzavo's synergies"
      ],
      answer: 1,
      wrong: {
        0: "In a semi-strong market, published accounts are already reflected in the price, so they cannot reveal undervaluation.",
        2: "Paying 30% above a fair price is a real cost if nothing extra is gained.",
        3: "Synergies arise only if Irzavo buys the target, and its plans were not public, so they are not in the price."
      },
      why: "If the market is semi-strong efficient, the target's price is a fair value on public information. A premium only adds wealth for Irzavo if synergies or control gains exceed it.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-15", o: "f4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following conditions help make a stock market efficient?",
      options: [
        "Information reaches all investors quickly and at little cost",
        "Shares are traded by only a few large investors",
        "Dealing costs are high",
        "Many well-informed investors trade actively",
        "Companies publish results only every two years"
      ],
      answer: [0, 3],
      wrong: {
        1: "Few traders means less competition to act on information, so prices adjust less reliably.",
        2: "High dealing costs discourage trading on new information, slowing price adjustment.",
        4: "Infrequent publication leaves less information to be reflected in prices."
      },
      why: "Efficiency comes from many informed investors competing to act on information that is cheap and quickly available, so prices adjust at once.",
      rev: ["solve", "fact"]
    },
    // f4b
    {
      id: "f4b-01", o: "f4b", type: "mc", marks: 2, diff: 1,
      stem: "A valuer reduces the value of a holding in Jezmira Co, an unquoted company, below the value of similar listed shares. What is the main reason?",
      options: [
        "Unquoted shares are harder to sell",
        "Unquoted shares always pay lower dividends",
        "Unquoted companies pay more corporation tax",
        "Unquoted shares have a higher nominal value"
      ],
      answer: 0,
      wrong: { 1: "Unquoted companies' dividends can be as high as listed ones'; the issue is selling the shares.", 2: "Being unquoted does not in itself change the tax rate.", 3: "Nominal value has no bearing on what shares are worth." },
      why: "Without a stock market listing, there is no ready market for the shares, so they lack marketability. Buyers want a lower price to compensate.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-02", o: "f4b", type: "num", marks: 2, diff: 1,
      stem: "Kenvallo Co has 25 million ordinary shares in issue, trading at $3.40 each, and loan notes with a market value of $30m. What is Kenvallo's market capitalisation? Give your answer in $m to the nearest $m.",
      answer: { value: 85, dp: 0, unit: "$m" },
      steps: [
        "Market capitalisation = number of shares x share price.",
        "= 25m x $3.40 = $85m. The loan notes are not part of it."
      ],
      why: "Market capitalisation is the market value of the ordinary shares only; debt is a separate claim on the business.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-03", o: "f4b", type: "mc", marks: 2, diff: 2,
      stem: "Lambrozi Co's shares trade at $2.50 and it has 18 million shares. A bidder offers $3.15 a share. What premium does the bid offer over the market price?",
      options: ["20.6%", "26.0%", "79.4%", "126.0%"],
      answer: 1,
      wrong: { 0: "This divides the $0.65 premium by the bid price instead of the market price.", 2: "This is the market price as a percentage of the bid price.", 3: "This is the bid price as a percentage of the market price, not the premium." },
      why: "Premium = ($3.15 - $2.50) ÷ $2.50 = $0.65 ÷ $2.50 = 26%. On 18m shares the bid is worth $56.7m against a market capitalisation of $45m.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-04", o: "f4b", type: "mc", marks: 2, diff: 1,
      stem: "A study finds that, over many years, shares of the smallest listed companies earned higher returns than shares of the largest, even after allowing for their measured risk. Which pricing anomaly is this?",
      options: ["The January effect", "The weekend effect", "The momentum effect", "The size effect"],
      answer: 3,
      wrong: { 0: "The January effect is a pattern of high returns in one month of the year.", 1: "The weekend effect is a pattern of low returns from Friday to Monday.", 2: "Momentum is the tendency of recent winners to keep winning for a while." },
      why: "The size effect is the finding that small companies' shares have earned higher returns than large ones', more than their measured risk explains.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-05", o: "f4b", type: "match", marks: 2, diff: 2,
      stem: "Match each pattern with the anomaly it describes.",
      rows: [
        "Returns are unusually high in the first weeks of the year",
        "Returns from Friday's close to Monday's close are below average",
        "Shares that have risen most recently keep rising for a while",
        "Prices swing too far on news, then partly reverse"
      ],
      cols: ["January effect", "Weekend effect", "Momentum", "Overreaction"],
      answer: [0, 1, 2, 3],
      why: "Calendar effects (January, weekend) tie returns to dates; momentum is the continuation of recent trends; overreaction is a move too far followed by correction.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-06", o: "f4b", type: "mr", marks: 2, diff: 2,
      stem: "Morwenna holds 5% of the shares of Nethrova Co, an unquoted company. Which TWO of the following explain why her holding is worth less per share than the market price of similar listed shares?",
      options: [
        "She cannot easily find a buyer for the shares",
        "She cannot decide the dividend or the company's strategy",
        "Unquoted companies cannot pay dividends",
        "Her shares have a lower nominal value",
        "Unquoted companies are not allowed to borrow"
      ],
      answer: [0, 1],
      wrong: { 2: "Unquoted companies can and do pay dividends.", 3: "Nominal value has no link to the worth of the shares.", 4: "Unquoted companies can borrow; this is not a reason for a lower value." },
      why: "Her shares lack marketability, and a 5% holding gives no control over dividends or strategy. Both lower their value per share.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-07", o: "f4b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about market capitalisation true or false?",
      rows: [
        "It is the number of ordinary shares in issue times the share price.",
        "It includes the market value of the company's debt.",
        "Shares of small-cap companies are often less liquid than those of large-cap companies.",
        "It always equals the book value of equity."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Market capitalisation is the market value of equity only. Small-cap shares tend to trade less. Market and book values differ because book values rest on historical cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-08", o: "f4b", type: "mc", marks: 2, diff: 2,
      stem: "Shares in Oldvarro Co, a small listed company, trade only a few times a week. A pension fund wants to sell 12% of the company's shares this week. What price is it likely to achieve?",
      options: [
        "Below the quoted price, as buyers are few",
        "Exactly the last quoted price",
        "A higher price, because a large holding is scarce",
        "A price set by the stock exchange for large sales"
      ],
      answer: 0,
      wrong: {
        1: "The last price reflects small trades; a large sale in a thin market will move it.",
        2: "Without control, a 12% stake does not command a premium, and few buyers means the price falls.",
        3: "Stock exchanges do not set prices for large sales; buyers and sellers do."
      },
      why: "Thinly traded shares are illiquid: selling a large block quickly means accepting a lower price to attract buyers.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-09", o: "f4b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about pricing anomalies. (1) An anomaly that allows abnormal returns after dealing costs, year after year, is evidence against market efficiency. (2) Some apparent anomalies may reflect risk that the pricing model used does not capture. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: extra return may be reward for risk the model misses.", 1: "Statement 1 is also true: persistent abnormal returns contradict efficiency.", 3: "Both statements are true." },
      why: "Lasting abnormal returns after costs go against efficiency, but measured abnormal returns depend on the risk model; if it misses a risk, the 'anomaly' may be fair reward.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-10", o: "f4b", type: "mc", marks: 2, diff: 2,
      stem: "Penvarra Holdings is buying 60% of the shares of Quernalo Co, a company with no other large shareholder. Why might it pay more per share than an investor buying 2%?",
      options: [
        "A larger holding always pays a higher dividend per share",
        "Control lets it direct Quernalo's cash flows and policies",
        "Buying more shares lowers the dealing costs per share to nil",
        "The law requires a buyer of 60% to pay a premium"
      ],
      answer: 1,
      wrong: {
        0: "Every ordinary share of the same class gets the same dividend per share.",
        2: "Dealing costs may fall per share, but they do not explain a control premium.",
        3: "The premium comes from the value of control, not from a fixed legal rule."
      },
      why: "A controlling holding lets the owner set dividends, strategy and how cash is used, so it is worth more per share than a minority holding that has no say.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-11", o: "f4b", type: "mc", marks: 2, diff: 2,
      stem: "Redzavo Co is valuing two targets with similar earnings: one listed, one unquoted. The unquoted target publishes only the minimum accounts the law requires. How should this affect the valuation of the unquoted target?",
      options: [
        "A higher required return or a lower P/E, for the extra risk",
        "No change, because the law sets the accounts' content",
        "A higher value, because less information means fewer problems",
        "A lower discount rate, because its accounts are simpler"
      ],
      answer: 0,
      wrong: {
        1: "Minimum accounts leave the buyer knowing less, which is a risk whatever the law requires.",
        2: "Less information hides problems rather than removing them.",
        3: "Simpler accounts with less detail raise risk, so the discount rate should rise, not fall."
      },
      why: "Less information means more uncertainty for the buyer. It responds with more due diligence and a lower value: a higher discount rate or a lower P/E.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-12", o: "f4b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a practical problem in valuing the shares of an unquoted company?",
      options: [
        "There is no market price to start from",
        "Less information about it is published",
        "Its shares would be hard to sell",
        "Its price changes many times a day"
      ],
      answer: 3,
      wrong: { 0: "Having no market price is a central problem in valuing unquoted shares.", 1: "Limited published information adds to the buyer's risk.", 2: "Lack of marketability lowers the value and must be allowed for." },
      why: "An unquoted company's shares are not traded on an exchange, so they have no price changing through the day; that describes a listed share.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-13", o: "f4b", type: "num", marks: 2, diff: 2,
      stem: "Rhoswen owns 60,000 shares in Stanzira Co, an unquoted company. Using a listed proxy, a valuer estimates the shares at $4.50 each before allowing for marketability. The valuer then applies a discount of 25% for lack of marketability. What is the value of Rhoswen's holding? Give your answer to the nearest $.",
      answer: { value: 202500, dp: 0, unit: "$" },
      steps: [
        "Value per share after the discount = $4.50 x (1 - 0.25) = $3.375.",
        "Value of the holding = 60,000 x $3.375 = $202,500."
      ],
      why: "A discount for lack of marketability lowers the value per share taken from a listed proxy, because unquoted shares are harder to sell.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-14", o: "f4b", type: "mc", marks: 2, diff: 1,
      stem: "Which phrase correctly completes this sentence? \"The number of a company's ordinary shares in issue multiplied by their market price gives its ________.\"",
      options: ["market capitalisation", "enterprise value", "total net asset value", "earnings yield"],
      answer: 0,
      wrong: { 1: "Enterprise value adds debt to the value of equity.", 2: "Net asset value comes from the statement of financial position, not the share price.", 3: "Earnings yield is EPS divided by the share price, a ratio, not a total value." },
      why: "Market capitalisation is the market value of all the ordinary shares: shares in issue times the share price.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4b-15", o: "f4b", type: "mc", marks: 2, diff: 3,
      stem: "An investment manager notices that Tarvello Co's shares have risen in January in each of the last five years and plans to buy every December. What is the main caution?",
      options: [
        "Calendar effects are illegal to trade on",
        "January returns are always negative in efficient markets",
        "Past patterns guarantee the effect will continue",
        "The pattern may fade, or not survive dealing costs"
      ],
      answer: 3,
      wrong: {
        0: "Trading on a public pattern is legal; the issue is whether it will last.",
        1: "Efficient markets predict no reliable pattern in any month, not negative January returns.",
        2: "Past patterns guarantee nothing; that is the point of the caution."
      },
      why: "Anomalies such as the January effect often shrink once investors trade on them, and small gains may vanish after dealing costs. Five years of one share is also little evidence.",
      rev: ["solve", "fact"]
    },
    // f4c
    {
      id: "f4c-01", o: "f4c", type: "mc", marks: 2, diff: 1,
      stem: "Tomasz has no view of his own on shares in electric vehicle makers, but buys them because everyone at his office has been buying. Which behaviour does this show?",
      options: ["Anchoring", "Loss aversion", "Mental accounting", "Herding"],
      answer: 3,
      wrong: {
        0: "Anchoring is fixing on a reference figure such as a purchase price.",
        1: "Loss aversion is feeling losses more than equal gains.",
        2: "Mental accounting is treating money differently depending on where it came from or what it is for."
      },
      why: "Herding is copying what others do instead of acting on one's own analysis. Herding can feed bubbles as more buyers follow a rising price.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-02", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Ulrika trades shares several times a day, holds only three companies, and believes her research gives her an edge over professional analysts. Which bias best explains her behaviour?",
      options: ["Overconfidence", "Herding", "Anchoring", "Confirmation bias"],
      answer: 0,
      wrong: { 1: "She acts on her own view, not by copying others.", 2: "Nothing suggests she is fixed on a reference figure.", 3: "She is not described as filtering evidence; her trading reflects belief in her own skill." },
      why: "Overconfidence leads investors to overrate their skill and information, so they trade too often and diversify too little.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-03", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Shares in Varlo Co fell from $5.00 to $3.60 after bad news that analysts agree has lowered the company's value for good. Vikram, who has never owned the shares, now buys some, saying they are 'a bargain compared with $5.00'. Which bias does this show most clearly?",
      options: ["Anchoring", "Herding", "Overconfidence", "Confirmation bias"],
      answer: 0,
      wrong: { 1: "He is not copying other investors; he is buying after bad news.", 2: "He is not claiming special skill; he is judging the price against an old figure.", 3: "He is not filtering evidence for a view; he is tied to the old price of $5.00." },
      why: "Anchoring is relying on a reference figure, here the old price of $5.00, and adjusting too little to new information about value.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-04", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Wendell's portfolio holds some shares that have risen and some that have fallen. When he needs cash, he always sells the ones that have risen and keeps the ones that have fallen, hoping they recover. Which bias does this show?",
      options: ["Herding", "Overconfidence", "Loss aversion", "Representativeness"],
      answer: 2,
      wrong: { 0: "He is not copying the crowd.", 1: "He is not overrating his skill; he is avoiding realising losses.", 3: "Representativeness is expecting a recent pattern to continue." },
      why: "Loss aversion makes realising a loss feel worse than an equal gain feels good, so investors sell winners too soon and hold losers too long: the disposition effect.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-05", o: "f4c", type: "match", marks: 2, diff: 2,
      stem: "Match each investor's behaviour with the bias it shows.",
      rows: [
        "Reads only reports that agree with her view that a share will rise",
        "Expects a company that grew fast for three years to keep doing so",
        "Feels a $1,000 loss much more than a $1,000 gain",
        "Judges every price against the share's past high"
      ],
      cols: ["Confirmation bias", "Representativeness", "Loss aversion", "Anchoring"],
      answer: [0, 1, 2, 3],
      why: "Seeking only supporting evidence is confirmation bias; extrapolating a recent trend is representativeness; feeling losses more is loss aversion; fixing on a past figure is anchoring.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-06", o: "f4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are effects of speculation on a stock market?",
      options: [
        "It adds liquidity, making shares easier to buy and sell",
        "It always keeps prices equal to fundamental value",
        "It can push prices far from fundamental value, as in a bubble",
        "It removes all risk from investing in shares",
        "It stops prices from changing in the short term"
      ],
      answer: [0, 2],
      wrong: { 1: "Speculation can drive prices away from value; it does not guarantee they match it.", 3: "Speculation adds to, or redistributes, risk; it does not remove it.", 4: "Speculators trade on short-term price changes, which keep happening." },
      why: "Speculators add trading and liquidity, but when they buy because they expect prices to keep rising, prices can move well above fundamental value until a crash.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-07", o: "f4c", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about speculation and behavioural finance true or false?",
      rows: [
        "In a bubble, prices stay above fundamental value because buyers expect further rises.",
        "Behavioural finance assumes that investors always act rationally.",
        "Herding can make a bubble grow larger.",
        "Speculators buy shares mainly for the dividends they pay."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Bubbles are kept going by expected further rises, and herding draws in more buyers. Behavioural finance studies departures from rational behaviour. Speculators seek short-term price gains, not income.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-08", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Behavioural finance can help explain why share prices sometimes overreact to news. (2) Behavioural finance shows that stock markets are strong-form efficient. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: behavioural finance explains departures from efficiency, not strong-form efficiency.",
        2: "Only statement 1 is true.",
        3: "Statement 1 is true: biases such as herding and representativeness can cause overreaction."
      },
      why: "Behavioural finance explains overreaction, bubbles and anomalies through investors' biases. These are departures from efficiency, so it does not support strong-form efficiency.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-09", o: "f4c", type: "mc", marks: 2, diff: 1,
      stem: "Which word correctly completes this sentence? \"Buying shares in the hope of selling them soon at a higher price, rather than for the income they pay, is ________.\"",
      options: ["hedging", "diversification", "arbitrage", "speculation"],
      answer: 3,
      wrong: {
        0: "Hedging reduces an existing risk; it does not seek gains from price moves.",
        1: "Diversification spreads money across many investments to reduce risk.",
        2: "Arbitrage profits from a price difference for the same asset in two places, with little risk."
      },
      why: "Speculation is trading to profit from short-term price changes. It adds liquidity but can drive prices away from value.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-10", o: "f4c", type: "mc", marks: 2, diff: 3,
      stem: "Shares in Yarrovix Co, a software company, trade at 60 times earnings after three years of 40% annual profit growth. Analysts expect growth to slow sharply as competitors enter the market. Which bias would best explain investors paying this price?",
      options: [
        "Loss aversion, because investors fear selling at a loss",
        "Representativeness, because investors expect recent growth to continue",
        "Anchoring, because investors judge the price against the share's lowest level",
        "Herding in reverse, because investors are panicking and selling"
      ],
      answer: 1,
      wrong: {
        0: "Loss aversion explains holding losers, not paying a high price for a winner.",
        2: "Anchoring on a low past price would make the share seem expensive, not cheap.",
        3: "Panic selling would push the price down, not keep it at 60 times earnings."
      },
      why: "Representativeness leads investors to treat a recent run of fast growth as typical of the future, so they pay for growth that analysts expect to fade.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-11", o: "f4c", type: "mc", marks: 2, diff: 3,
      stem: "After a market-wide panic, Zenvarra Co's share price has fallen 35%, although nothing has changed in its own forecasts. The board needs new equity finance this year. What does behavioural finance suggest?",
      options: [
        "Issue at once, because the price now equals fundamental value",
        "The fall reflects new information, so the issue price is fair",
        "Panic selling has no effect on share prices in practice",
        "Issuing now may sell shares below fundamental value"
      ],
      answer: 3,
      wrong: {
        0: "Behavioural finance suggests the panic may have pushed the price below value, not to it.",
        1: "Zenvarra's own forecasts are unchanged, so the fall is not explained by new information about it.",
        2: "Panics are one of the main ways behaviour moves prices away from value."
      },
      why: "Herding in a panic can push prices below fundamental value. Issuing shares then transfers value to new investors, so the board may delay or use other finance.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-12", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an example of a behavioural bias?",
      options: [
        "Holding a falling share to avoid admitting a loss",
        "Buying a share because friends have done well with it",
        "Selling shares to pay a tax bill that has fallen due",
        "Ignoring analysts' reports that disagree with one's view"
      ],
      answer: 2,
      wrong: { 0: "Holding losers to avoid admitting a loss is loss aversion.", 1: "Buying because others have done well is herding.", 3: "Ignoring contrary evidence is confirmation bias." },
      why: "Selling to meet a real need for cash is a rational choice, not a bias. The other choices show loss aversion, herding and confirmation bias.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-13", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Annika is sure Bexalo Co's shares will rise. She reads every positive article about the company but skips its profit warning and two critical analyst reports. Which bias does this show?",
      options: ["Confirmation bias", "Herding", "Anchoring", "Representativeness"],
      answer: 0,
      wrong: { 1: "She is acting on her own view, not copying others.", 2: "She is not fixed on a reference figure such as a price.", 3: "She is not extrapolating a recent trend; she is filtering the evidence she reads." },
      why: "Confirmation bias is seeking and trusting evidence that supports what one already believes, and discounting evidence against it.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-14", o: "f4c", type: "mr", marks: 2, diff: 2,
      stem: "Shares in mining companies rose 120% in a year with little change in forecast cash flows, then fell 60% in two months. Which TWO of the following help explain this pattern?",
      options: [
        "Herding, as buyers followed the rising price",
        "Speculation, as buyers expected to sell on at higher prices",
        "Strong-form efficiency, as prices reflected inside information",
        "A sudden fall in the number of mining companies' shares",
        "Fundamental analysis, as investors valued the cash flows"
      ],
      answer: [0, 1],
      wrong: {
        2: "Prices moved with little change in forecast cash flows, which is not what efficiency predicts.",
        3: "The number of shares does not drive a rise and fall of this size.",
        4: "Forecast cash flows barely changed, so fundamental analysis cannot explain the swing."
      },
      why: "A rise far beyond what cash flows justify, followed by a crash, is a bubble: herding and speculation drive prices up until confidence breaks.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4c-15", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes behavioural finance?",
      options: [
        "How psychology shapes investors' decisions and prices",
        "The theory that prices reflect all available information",
        "A method of valuing shares from their dividends",
        "The study of how companies choose their dividend policy"
      ],
      answer: 0,
      wrong: { 1: "That is the efficient market hypothesis, which behavioural finance challenges.", 2: "Valuing shares from dividends is the dividend valuation model.", 3: "Dividend policy is a separate topic in business finance." },
      why: "Behavioural finance studies how biases such as overconfidence, herding and anchoring lead investors away from rational decisions, and so move prices.",
      rev: ["solve", "fact"]
    },
    {
      id: "f4a-16", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "Hamid, an analyst, has found that share prices on Market X follow a random walk: past price movements cannot be used to predict future ones. He tells a client: 'This proves that prices on Market X respond fully to new company announcements within minutes.' Which of the following is correct?",
      options: [
        "Hamid is right: a random walk shows prices react at once to news",
        "Hamid is wrong: a random walk shows only weak-form efficiency",
        "Hamid is right: weak-form efficiency includes the semi-strong form",
        "Hamid is wrong: a random walk shows the market is not efficient"
      ],
      answer: 1,
      wrong: { 0: "A random walk is the test of weak-form efficiency; how quickly prices absorb announcements is the semi-strong test.", 2: "The forms nest the other way: semi-strong efficiency includes weak-form efficiency, not the reverse.", 3: "A random walk is what weak-form efficiency predicts, so it supports efficiency rather than refuting it." },
      why: "Weak form: prices reflect all past price information, so they follow a random walk. That says nothing about how fast prices respond to new public information, which is tested for the semi-strong form, by studying price movements around announcements.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-16", o: "f4c", type: "mr", marks: 2, diff: 2,
      stem: "During a week of rumours about Tellmont Co, trading in its shares trebled and the price rose sharply, although no new information about its cash flows was published. An analyst blames noise traders. Which TWO of the following describe noise traders?",
      options: [
        "They trade without using fundamental information about value",
        "They are insiders trading on information not yet made public",
        "They tend to follow trends and overreact to good and bad news",
        "Their trades always move prices back towards fundamental value",
        "They are arbitrageurs who profit from pricing anomalies"
      ],
      answer: [0, 2],
      wrong: { 1: "Insiders trade on private information, the strong-form test; noise traders act on no real information.", 3: "Noise traders push prices away from value; it is informed traders and arbitrageurs who push them back.", 4: "Arbitrageurs trade on fundamental value; noise traders do not." },
      why: "Noise traders trade on rumour, trends and sentiment instead of fundamental data, overreact to news and time their trades badly. Because their trading can move prices away from fundamental value, their existence implies markets are not fully efficient.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-17", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Over three months, shares in Quillan Co rose by 40% on enthusiasm on social media, although analysts' forecasts of its cash flows did not change. Many buyers were new investors who bought after the price had already risen and sold after it had fallen. An economist calls the episode an example of noise trading. What does the existence of noise traders imply about the market for Quillan's shares?",
      options: [
        "It is strong-form efficient, as share prices reflect all information",
        "It is semi-strong efficient, as social media posts are public",
        "Noise traders make no difference, as their trades cancel out",
        "It is not fully efficient: prices can drift from fundamental value"
      ],
      answer: 3,
      wrong: { 0: "Strong-form efficiency needs prices to reflect all information, inside information included; a rise with no change in forecast cash flows is not information at all.", 1: "Enthusiasm on social media is not information about cash flows; a price that rises without news points away from efficiency.", 2: "These trades ran one way, buying after rises and selling after falls, so they did not cancel out." },
      why: "Noise traders trade without fundamental data, follow trends, overreact and time their trades badly. When their trading moves prices away from fundamental value, the market is not fully efficient, as behavioural finance argues.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f4-01",
      area: "f",
      o: ["f4a", "f4b", "f4c"],
      scenario: "Ardvane Co has 40 million shares listed on a large stock exchange. At the start of day 0 it announced a new long-term supply contract; its share price is shown in the chart. The finance director has noticed three things. A senior manager bought shares two weeks before the announcement, while the contract was secret, and has since sold at a profit. An investor who reads charts of past prices says he 'saw the rise coming'. And several large investors comment on the share in the press.",
      chart: {
        kind: "line",
        title: "Ardvane Co: share price around the announcement",
        x: "Trading day (0 = announcement)",
        y: "Share price ($)",
        series: [
          {
            label: "Share price",
            points: [[-5, 2.48], [-4, 2.5], [-3, 2.49], [-2, 2.51], [-1, 2.5], [0, 2.8], [1, 2.79], [2, 2.81], [3, 2.8], [4, 2.8], [5, 2.81]]
          }
        ]
      },
      items: [
        {
          id: "mtq-f4-01-1", type: "mc", marks: 2, diff: 2,
          stem: "An investor read the announcement on day 0 and bought shares at that day's closing price, expecting further rises. What does the chart suggest about her trade?",
          options: [
            "It earned no abnormal return, as the price had already adjusted on day 0",
            "It earned an abnormal return, as the price kept rising after day 0",
            "It used inside information, as she bought on the day of the announcement",
            "It shows that the market is strong-form efficient"
          ],
          answer: 0,
          wrong: {
            1: "The price stayed at about $2.80 after day 0; there was no drift to profit from.",
            2: "The announcement was public by then, so she traded on published information.",
            3: "Her trade used public news; it says nothing about whether prices reflect private information."
          },
          why: "The price jumped to its new level on day 0 and stayed there, so buying after the news gave no abnormal return: published information was already in the price, as semi-strong efficiency predicts.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What does the senior manager's profit suggest?",
          options: [
            "The market is not even weak-form efficient",
            "The market is strong-form efficient",
            "Chart reading earns abnormal returns",
            "The market is not strong-form efficient"
          ],
          answer: 3,
          wrong: {
            0: "The manager used private information, not past prices, so weak-form efficiency is not tested.",
            1: "Profit from secret information means the price did not reflect it, which strong-form efficiency rules out.",
            2: "The manager did not use charts; the profit came from inside information."
          },
          why: "Profiting from information that was not public shows that prices did not reflect all information: the strong form does not hold. Such trading is also illegal insider dealing.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f4-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements about the chart reader's claim are correct?",
          options: [
            "In a weak-form efficient market, past prices could not have predicted the rise",
            "The flat prices before day 0 contained no sign of the coming rise",
            "His claim shows the market is strong-form efficient",
            "His claim proves charting beats the market consistently",
            "Past prices reflect the contract, because charts include all news"
          ],
          answer: [0, 1],
          wrong: {
            2: "A chart reader's claim says nothing about whether prices reflect private information.",
            3: "One claimed success after the event is not evidence of consistent abnormal returns.",
            4: "Past prices before day 0 could not reflect a contract that was secret."
          },
          why: "Prices were flat before the announcement, so they held no pattern pointing to the rise, and weak-form efficiency says past prices cannot predict future changes. His claim is likely hindsight.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f4-01-4", type: "num", marks: 2, diff: 1,
          stem: "Using the closing prices on day -1 and day 0 in the chart, by how much did Ardvane's market capitalisation rise on the day of the announcement? Give your answer in $m to the nearest $m.",
          answer: { value: 12, dp: 0, unit: "$m" },
          steps: [
            "Rise in share price = $2.80 - $2.50 = $0.30.",
            "Rise in market capitalisation = 40m shares x $0.30 = $12m."
          ],
          why: "Market capitalisation is shares in issue times the share price, so its change is the number of shares times the change in price.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f4-01-5", type: "match", marks: 2, diff: 2,
          stem: "The press quotes three of the large investors, as listed below. Which bias does each quote show?",
          rows: [
            "\"Everyone is buying Ardvane now, so we have added to our holding.\"",
            "\"The share traded at $3.20 last year, so even at $2.80 it is cheap.\"",
            "\"Our research is better than the market's; we can always spot the winners.\""
          ],
          cols: ["Herding", "Anchoring", "Overconfidence"],
          answer: [0, 1, 2],
          why: "Buying because everyone else is buying is herding; judging the price against last year's figure is anchoring; believing one can always beat the market is overconfidence.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
