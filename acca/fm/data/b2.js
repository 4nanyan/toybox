// ACCA FM part B2: Financial markets and institutions. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).b2 = {
  lessons: {
    b2a: {
      cap: "Money and capital",
      tldr: "Money markets lend for up to a year; capital markets raise long-term funds in shares and bonds, new in primary, traded in secondary.",
      icon: "layers",
      points: [
        { h: "Money markets", t: "**Money markets** lend and borrow for short periods, from overnight to about a year. They are wholesale markets of banks, large companies, public bodies and the central bank, dealing in deposits, bills and similar instruments." },
        { h: "Capital markets", t: "**Capital markets** provide long-term finance, over a year: **equity** (shares) and **debt** (bonds, loan notes). Stock exchanges and bond markets are capital markets." },
        { h: "Primary and secondary", t: "In the **primary market** securities are sold for the first time and the issuer receives the cash. In the **secondary market** investors trade existing securities with each other; the issuer receives nothing." },
        { h: "Why secondary markets matter", t: "Investors buy new issues more readily, and at a lower required return, when they know they can sell later. So **liquidity** in the secondary market helps companies raise money in the primary market." },
        { h: "Match the maturity", t: "Short-term needs are funded in the money markets and long-term assets in the capital markets. Funding long-term assets with short-term money creates **refinancing risk**." },
        { h: "International markets", t: "A **eurocurrency** is a currency held or lent outside its home country. A **eurobond** is a bond issued in a currency other than that of the country where it is sold, usually to investors in many countries." },
        { h: "Why go abroad", t: "International markets give large companies a **bigger pool of funds**, sometimes cheaper, and let them borrow in the currency of their foreign income, which **matches** currency risk." }
      ],
      visual: {
        kind: "compare", title: "Money markets and capital markets",
        cols: ["Money markets", "Capital markets"],
        rows: [
          { h: "Term", cells: ["Overnight to about one year", "Over one year, up to permanent"] },
          { h: "Instruments", cells: ["Deposits, CDs, Treasury bills, commercial paper", "Shares, corporate and government bonds"] },
          { h: "Users", cells: ["Banks, large companies, government", "Companies, governments, all kinds of investors"] },
          { h: "Used for", cells: ["Short-term liquidity and working capital", "Long-term investment"] },
          { h: "International form", cells: ["Eurocurrency deposits and loans", "Eurobonds and international equity"] }
        ]
      },
      terms: [
        { t: "Money market", d: "The market for lending and borrowing short-term funds, for up to about one year." },
        { t: "Capital market", d: "The market for long-term finance, in shares and in bonds and other debt of more than a year." },
        { t: "Primary market", d: "The market in which new securities are sold for the first time, raising cash for the issuer." },
        { t: "Secondary market", d: "The market in which investors buy and sell existing securities with each other." },
        { t: "Eurocurrency", d: "A currency deposited or lent outside the country that issues it." },
        { t: "Eurobond", d: "A bond issued in a currency other than that of the country in which it is sold, usually to international investors." }
      ],
      example: {
        scenario: "Jaskarel Co has three needs: $3m of cash for four months while it builds up stock for its peak season, $40m to build a factory that will last 25 years, and $15m to buy a business abroad whose income is in Rassian rand.",
        steps: [
          "The four-month need is short-term: borrow in the money market, for example a short-term bank loan or commercial paper.",
          "The factory is a long-term asset: raise long-term finance in the capital market, with shares or a long-dated bond.",
          "The foreign purchase earns rand: borrowing rand in the international markets (eurocurrency loan or eurobond) matches the currency of the income.",
          "Each source matches the period, and where possible the currency, of the asset it pays for."
        ],
        answer: "Money market for the four months, domestic capital market for the factory, and international markets in rand for the foreign business."
      },
      traps: [
        { wrong: "A eurobond is a bond in euros.", right: "It is any bond issued in a currency other than that of the country where it is sold." },
        { wrong: "Companies raise money in the secondary market.", right: "Only primary issues raise money; secondary trading moves securities between investors." },
        { wrong: "Capital markets are only for shares.", right: "They include bonds and other long-term debt as well as equity." },
        { wrong: "Short-term money is cheaper, so fund everything with it.", right: "Funding long-term assets short-term risks being unable to refinance." }
      ],
      check: {
        q: "A company needs funds for two months. Which market fits best?",
        options: ["The money market", "The equity market", "The long-term bond market"],
        answer: 0,
        why: "Money markets provide funds for short periods of up to about a year."
      }
    },
    b2b: {
      cap: "Intermediaries",
      tldr: "Intermediaries such as banks and pension funds pool savers' money and lend or invest it, changing its size, risk and term to suit borrowers.",
      icon: "handshake",
      points: [
        { h: "What they are", t: "A **financial intermediary** stands between those with spare funds (savers, lenders) and those who need funds (borrowers). Banks, building societies, insurance companies, pension funds and investment funds are examples." },
        { h: "Aggregation", t: "**Aggregation** (size transformation): many small deposits are pooled to make large loans, so a company can borrow millions from one source." },
        { h: "Maturity transformation", t: "**Maturity transformation**: intermediaries borrow short and lend long, for example taking deposits repayable on demand and making ten-year loans. This exposes them to **liquidity risk**." },
        { h: "Risk transformation", t: "**Risk transformation**: by lending to many borrowers, the intermediary spreads risk, so one default does not wipe out a saver, who bears far less risk than lending direct." },
        { h: "Lower costs", t: "Intermediaries cut the **search and transaction costs** of finding a match, checking borrowers and drawing up agreements. Their size and expertise make this cheaper than each saver doing it." },
        { h: "The spread", t: "Banks charge borrowers more than they pay depositors. The **interest spread** pays for their costs and the risk of default, and gives them a profit." },
        { h: "Disintermediation", t: "**Disintermediation** is borrowers going direct to investors, for example by issuing commercial paper or bonds, or using online lending platforms, instead of borrowing from banks." }
      ],
      visual: {
        kind: "flow", title: "How an intermediary changes funds",
        steps: [
          { h: "Savers", t: "Many small sums, wanted back at short notice, low risk" },
          { h: "Intermediary pools", t: "Aggregates deposits, spreads risk across many loans" },
          { h: "Transforms", t: "Size up, term longer, risk spread" },
          { h: "Borrowers", t: "Large sums for long periods, each with its own risk" }
        ]
      },
      terms: [
        { t: "Financial intermediary", d: "An institution that takes funds from savers and lends or invests them for borrowers." },
        { t: "Aggregation", d: "Pooling many small deposits to provide larger loans, also called size transformation." },
        { t: "Maturity transformation", d: "Borrowing for short periods and lending for longer ones, matching the terms savers and borrowers each want." },
        { t: "Risk transformation", d: "Spreading lending across many borrowers so that each saver bears less risk than lending direct." },
        { t: "Disintermediation", d: "Borrowers raising funds directly from investors instead of through banks or other intermediaries." }
      ],
      example: {
        scenario: "Sorvetrin Co wants a $5m loan for seven years. Without a bank it would have to find individual savers, most of whom have a few thousand dollars and want access to it at short notice.",
        steps: [
          "Size: the bank pools thousands of small deposits into one $5m loan (aggregation).",
          "Term: depositors can withdraw on demand, but the bank lends for seven years (maturity transformation).",
          "Risk: depositors are not exposed to Sorvetrin alone, as the bank lends to many borrowers (risk transformation).",
          "Cost: the bank does the credit checks and paperwork once, at lower cost than many savers could."
        ],
        answer: "The bank makes the loan possible by changing the size, term and risk of savers' funds, and earns the spread between its loan and deposit rates."
      },
      traps: [
        { wrong: "A stock exchange is a financial intermediary.", right: "It is a market where securities trade; intermediaries are institutions such as banks and pension funds." },
        { wrong: "Intermediaries remove all risk for savers.", right: "They spread and reduce risk; an intermediary itself can fail." },
        { wrong: "Maturity transformation is risk-free for banks.", right: "Lending long with short-term deposits exposes banks to liquidity risk." },
        { wrong: "Disintermediation means banks lend more.", right: "It means borrowers bypass banks and go direct to investors." }
      ],
      check: {
        q: "A bank pools many small deposits to make one large loan. What is this called?",
        options: ["Aggregation", "Disintermediation", "Securitisation"],
        answer: 0,
        why: "Aggregation, or size transformation, turns many small deposits into large loans."
      }
    },
    b2c: {
      cap: "Stock and bond markets",
      tldr: "A stock market lets companies sell new shares and investors trade them; a bond market does the same for corporate debt, priced by yields.",
      icon: "chart",
      points: [
        { h: "Stock market: primary role", t: "A **stock market** lets companies raise equity by selling new shares: an **initial public offering** (IPO) or **placing** when coming to market, and later **rights issues** to existing shareholders." },
        { h: "Stock market: secondary role", t: "It also lets investors **trade** existing shares. Trading gives **liquidity** and a **market price**, a public measure of the company's value." },
        { h: "Listing: benefits", t: "A listing gives access to a wide pool of equity finance, makes shares easier to sell and value, lets founders realise their investment and raises the company's profile." },
        { h: "Listing: drawbacks", t: "Costs of joining and staying listed, more **disclosure** and regulation, pressure for short-term results, and greater exposure to **takeover** as shares can be bought on the market." },
        { h: "Dilution", t: "New shares sold to outsiders **dilute** existing holders: the founders' share of the votes becomes their shares ÷ total shares after the issue." },
        { h: "Junior markets", t: "Many exchanges run a **second-tier market** with lighter rules and lower costs for smaller, growing companies." },
        { h: "Corporate bond market", t: "Companies issue **corporate bonds**: tradeable debt securities that pay interest (the **coupon**) and repay the nominal value at **redemption**. They may be secured on assets and are often given a **credit rating**." },
        { h: "Bond prices and yields", t: "A bond's market value is the present value of its interest and redemption at investors' required yield. When market rates **rise**, prices of existing fixed-coupon bonds **fall**. Interest yield = coupon ÷ market price." }
      ],
      visual: {
        kind: "compare", title: "Stock market and corporate bond market",
        cols: ["Stock market", "Corporate bond market"],
        rows: [
          { h: "Security", cells: ["Ordinary and preference shares", "Bonds and loan notes"] },
          { h: "Investor's return", cells: ["Dividends and capital growth", "Fixed coupon and repayment"] },
          { h: "Raising money", cells: ["IPO, placing, rights issue", "New bond issue"] },
          { h: "Control", cells: ["Ordinary shares carry votes", "Bondholders have no vote"] },
          { h: "Priced by", cells: ["Expected dividends, earnings and risk", "Required yield, credit rating, interest rates"] }
        ]
      },
      terms: [
        { t: "Initial public offering", d: "A company's first sale of shares to the public, when it joins a stock market." },
        { t: "Listing", d: "Admission of a company's securities to trading on a recognised stock exchange." },
        { t: "Corporate bond", d: "A tradeable debt security issued by a company that pays interest and is repaid at a set date." },
        { t: "Coupon", d: "The interest a bond pays each year, as a percentage of its nominal value." },
        { t: "Credit rating", d: "An agency's grade of how likely a borrower is to pay interest and capital in full and on time." },
        { t: "Interest yield", d: "A bond's annual interest divided by its market price, also called the running or current yield." }
      ],
      example: {
        scenario: "A corporate bond has a nominal value of $100, pays a coupon of 4% a year at each year end and will be redeemed at nominal value in four years. Investors now require a yield of 8% a year.",
        steps: [
          "Annual interest = 4% x $100 = $4.",
          "PV of interest = $4 x 3.312 (the 8%, four-year annuity factor) = $13.25.",
          "PV of redemption = $100 x 0.735 (the 8%, year 4 factor) = $73.50.",
          "Market value = $13.25 + $73.50 = $86.75. Interest yield = $4 ÷ $86.75 = 4.61%."
        ],
        answer: "The bond trades at $86.75, below nominal value, because its coupon of 4% is below the 8% investors require."
      },
      traps: [
        { wrong: "A rights issue is a way to come to market.", right: "It is an issue to existing shareholders of a company already listed." },
        { wrong: "Bond prices rise when interest rates rise.", right: "They fall: fixed coupons are worth less when investors want higher yields." },
        { wrong: "Interest yield = coupon ÷ nominal value.", right: "That is the coupon rate; interest yield divides by the market price." },
        { wrong: "Each trade on the exchange raises money for the company.", right: "Only new issues raise money; trading is between investors." }
      ],
      check: {
        q: "What usually happens to the price of an existing fixed-coupon bond when market interest rates rise?",
        options: ["It falls", "It rises", "It stays the same"],
        answer: 0,
        why: "Investors now want a higher yield, so they pay less for the same fixed coupon."
      }
    },
    b2d: {
      cap: "Risk and return",
      tldr: "The more risk a security carries for its holder, the higher the return investors require: ordinary shares most, government debt least.",
      icon: "scale",
      points: [
        { h: "The basic trade-off", t: "Investors want **more return for more risk**. A security's required return is the risk-free rate plus a **premium** for the risk its holder bears." },
        { h: "Government debt", t: "Short-term **government** debt in its own currency, such as Treasury bills, is close to risk-free: it is very unlikely to default and repays soon." },
        { h: "Corporate debt", t: "**Secured** debt is safer than **unsecured** debt, because lenders can sell the charged assets if the company defaults. Interest must be paid whether or not there is a profit." },
        { h: "Preference shares", t: "**Preference** dividends are fixed and paid before ordinary dividends, but only if the company chooses to pay; holders rank after all creditors in a winding up." },
        { h: "Ordinary shares", t: "**Ordinary shareholders** have the **residual claim**: they receive what is left after everyone else. Dividends and capital growth are uncertain, so they require the highest return." },
        { h: "The company's view", t: "The return investors require is the company's **cost of finance**. Debt is cheaper than equity because it is less risky to the investor and its interest is **tax deductible**." },
        { h: "Other influences", t: "Required returns also rise with lower **credit ratings**, poorer **liquidity** (harder to sell) and, usually, a longer time to maturity." }
      ],
      visual: {
        kind: "scale", title: "Risk to the investor and return required",
        left: { h: "Low risk, low return", t: "Government debt: near-certain interest and repayment" },
        right: { h: "High risk, high return", t: "Ordinary shares: the residual claim" },
        marks: [
          { at: 5, h: "Treasury bills" },
          { at: 25, h: "Secured bonds" },
          { at: 45, h: "Unsecured bonds" },
          { at: 65, h: "Preference shares" },
          { at: 92, h: "Ordinary shares" }
        ]
      },
      terms: [
        { t: "Risk premium", d: "The extra return investors require above the risk-free rate for bearing a security's risk." },
        { t: "Secured debt", d: "Debt backed by a charge over assets that the lender can sell if the borrower defaults." },
        { t: "Preference share", d: "A share paying a fixed dividend before ordinary dividends, ranking after creditors but before ordinary shareholders." },
        { t: "Residual claim", d: "The right of ordinary shareholders to whatever profits and assets remain after all other claims are met." },
        { t: "Total shareholder return", d: "Dividends plus the change in share price over a period, as a percentage of the price at the start." }
      ],
      example: {
        scenario: "An investor bought shares in Pembervane Co for $3.20 each. A year later she received a dividend of $0.16 a share and the share price was $3.48.",
        steps: [
          "Capital gain = $3.48 - $3.20 = $0.28 a share.",
          "Total return = dividend + capital gain = $0.16 + $0.28 = $0.44.",
          "As a percentage of the starting price = $0.44 ÷ $3.20 x 100 = 13.75%.",
          "This is well above what she would have earned on government debt: the premium for bearing equity risk."
        ],
        answer: "Her return for the year was 13.75%, made up of a 5% dividend yield and an 8.75% capital gain."
      },
      traps: [
        { wrong: "Preference shareholders rank before unsecured lenders.", right: "All creditors, secured and unsecured, rank before any shareholders." },
        { wrong: "Equity is cheap because dividends need not be paid.", right: "Shareholders bear the most risk, so they require the highest return." },
        { wrong: "Preference dividends are tax deductible.", right: "They are paid from profit after tax, like ordinary dividends; only interest is deductible." },
        { wrong: "Return to an investor is the dividend only.", right: "Total return includes the capital gain or loss." }
      ],
      check: {
        q: "Which of these securities normally carries the highest return required by investors?",
        options: ["Secured bonds", "Ordinary shares", "Treasury bills"],
        answer: 1,
        why: "Ordinary shares have the residual claim and the most uncertain returns, so investors require the most."
      }
    },
    b2e: {
      cap: "Fintech",
      tldr: "Fintech brings online lending, crowdfunding, digital payments and blockchains: cheaper and faster, bypassing banks, with new risks.",
      icon: "cpu",
      points: [
        { h: "What fintech is", t: "**Fintech** is technology used to provide financial services in new ways: online platforms, mobile payments, data and AI, and distributed ledgers." },
        { h: "Peer-to-peer lending", t: "**Peer-to-peer (P2P) lending** platforms match lenders directly with personal or business borrowers online. Lenders' money is usually **not covered** by deposit protection schemes." },
        { h: "Crowdfunding", t: "**Crowdfunding** raises small sums from many people online: **reward** (a product or perk), **equity** (shares in the business) or **debt** (a loan repaid with interest)." },
        { h: "Payments", t: "Mobile wallets, instant payment systems and **open banking** (customers sharing their bank data with other providers through secure links) make payments faster and cheaper, including across borders." },
        { h: "Distributed ledgers", t: "A **blockchain** is a shared record kept on many computers that is very hard to alter. **Smart contracts** run automatically when set conditions are met, for example in trade finance." },
        { h: "Smart contract risk", t: "A fault in a smart contract's code runs just as automatically as its terms, and payments recorded on a blockchain are hard to reverse." },
        { h: "Cryptocurrencies", t: "**Cryptocurrencies** are digital assets recorded on a blockchain. Their prices are highly **volatile**, so a business that holds them takes on large risk." },
        { h: "Effects on markets", t: "Fintech **disintermediates** banks, increases competition, lowers costs and speeds decisions (AI credit scoring, robo-advisers). It also brings **cyber risk**, platform failure and gaps in regulation." }
      ],
      visual: {
        kind: "compare", title: "Fintech and what it changes",
        cols: ["What it does", "A risk to watch"],
        rows: [
          { h: "P2P lending", cells: ["Matches lenders and borrowers online", "No deposit protection; platform failure"] },
          { h: "Crowdfunding", cells: ["Raises small sums from many backers", "Little investor protection; hard to sell"] },
          { h: "Digital payments", cells: ["Faster, cheaper, cross-border payments", "Fraud and cyber attack"] },
          { h: "Blockchain", cells: ["Shared tamper-evident record, smart contracts", "Code errors; unclear legal status"] },
          { h: "Cryptocurrency", cells: ["Digital asset on a blockchain", "Very volatile value"] }
        ]
      },
      terms: [
        { t: "Fintech", d: "Technology used to deliver financial services, such as online lending, digital payments and blockchain." },
        { t: "Peer-to-peer lending", d: "Lending arranged on an online platform directly between lenders and borrowers, without a bank in between." },
        { t: "Crowdfunding", d: "Raising finance by collecting small amounts from many people, usually through a website." },
        { t: "Blockchain", d: "A shared digital record of transactions held on many computers, which is very hard to change once written." },
        { t: "Smart contract", d: "A program on a blockchain that carries out the terms of an agreement automatically when set conditions are met." },
        { t: "Open banking", d: "Rules and technology that let customers share their bank data securely with other approved providers." }
      ],
      example: {
        scenario: "Quillstone Co, a young design business, needs $150,000. Its bank has refused a loan because Quillstone has a short trading record. The owners do not want to give up control.",
        steps: [
          "P2P business lending: a platform may lend using its own scoring of Quillstone's data; the owners keep control, though the rate may be high.",
          "Reward crowdfunding: backers pre-order a product, giving cash without debt or loss of shares, if the product appeals.",
          "Equity crowdfunding would give away shares, which the owners want to avoid.",
          "Each option needs checking for fees, the platform's standing and how far it is regulated."
        ],
        answer: "P2P lending or reward crowdfunding fits best: both bypass the bank and keep control with the owners."
      },
      traps: [
        { wrong: "P2P loans are as safe as bank deposits.", right: "P2P lenders usually have no deposit protection and bear the borrower's risk." },
        { wrong: "A blockchain needs one central body to check every entry.", right: "It is kept and checked by many computers in a network." },
        { wrong: "Fintech removes the need for regulation.", right: "Regulators supervise fintech; some activities fall in gaps, which is a risk." },
        { wrong: "All crowdfunding gives backers shares.", right: "Only equity crowdfunding does; reward and debt crowdfunding do not." }
      ],
      check: {
        q: "Which fintech model lets a business sell shares to many small investors online?",
        options: ["Equity crowdfunding", "Reward crowdfunding", "Peer-to-peer lending"],
        answer: 0,
        why: "Equity crowdfunding gives backers shares; reward crowdfunding gives perks and P2P lending gives a loan."
      }
    }
  },
  questions: [
    // b2a: money markets and capital markets, at home and abroad
    {
      id: "b2a-01", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Selvhart Co needs $2m for three months to pay for stock before its busy season. In which market is it most suitable to raise these funds?",
      options: [
        "The equity market of a stock exchange",
        "The money market",
        "The long-term corporate bond market",
        "The market for preference shares"
      ],
      answer: 1,
      wrong: { 0: "Equity is permanent finance, unsuited to a three-month need.", 2: "Long-term bonds would leave Selvhart paying interest for years on money it needs only briefly.", 3: "Preference shares are long-term capital, not short-term funding." },
      why: "The money market deals in funds for short periods of up to about a year. Matching a three-month need with short-term finance avoids paying for funds after they are no longer needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-02", o: "b2a", type: "match", marks: 2, diff: 1,
      stem: "Classify each of the following as a money market or a capital market instrument.",
      rows: [
        "Commercial paper maturing in 90 days",
        "A government Treasury bill of 91 days",
        "A corporate bond redeemable in 12 years",
        "Ordinary shares in a listed company"
      ],
      cols: ["Money market", "Capital market"],
      answer: [0, 0, 1, 1],
      why: "Commercial paper and Treasury bills are short-term instruments, dealt in the money market. Long-dated bonds and shares provide long-term finance, so they belong to the capital market.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-03", o: "b2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following describe capital markets?",
      options: [
        "They provide finance for periods of more than a year",
        "They are used only by banks lending to each other",
        "They deal in shares and in long-term bonds",
        "They deal only in instruments maturing within a year",
        "They have no secondary market for their securities"
      ],
      answer: [0, 2],
      wrong: { 1: "Lending between banks for short periods is the interbank money market.", 3: "Instruments maturing within a year are the business of the money markets.", 4: "Capital markets have active secondary markets, such as stock exchanges." },
      why: "Capital markets supply long-term finance through equity and long-term debt, and include secondary markets where these securities are traded.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-04", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "When a company first sells its shares to investors and receives the cash, the sale takes place in the ________ market. Which word correctly completes this sentence?",
      options: ["secondary", "money", "primary", "interbank"],
      answer: 2,
      wrong: { 0: "The secondary market is where investors trade existing shares among themselves; the company receives nothing.", 1: "Shares are long-term capital, not money market instruments.", 3: "The interbank market is short-term lending between banks." },
      why: "In the primary market securities are issued for the first time and the cash goes to the issuer. Later trading between investors happens in the secondary market.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-05", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Trading in the secondary market raises new finance for the companies whose shares change hands. (2) An active secondary market makes it easier for companies to raise money in the primary market. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: secondary trades pass cash between investors, not to the company.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: investors pay more for securities they can sell easily." },
      why: "Secondary trading moves existing securities between investors. Because it lets investors sell when they wish, they are more willing to buy new issues and accept a lower return.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-06", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Fendrake Co, based in a country whose currency is the dollar, issues bonds denominated in Kessian rupees to investors in several other countries. What kind of bond is this?",
      options: [
        "A domestic bond",
        "A Treasury bond",
        "A convertible bond",
        "A eurobond"
      ],
      answer: 3,
      wrong: { 0: "A domestic bond is issued in the home currency to investors in the home market.", 1: "Treasury bonds are issued by a government, not a company.", 2: "A convertible bond can be turned into shares; nothing suggests this." },
      why: "A eurobond is issued in a currency other than that of the country where it is sold, usually to investors in many countries. It need not be in euros.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-07", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a eurocurrency deposit?",
      options: [
        "A deposit of euros made in a bank inside a country that uses the euro",
        "Dollars deposited in a bank outside the dollar's home country",
        "A deposit of a currency in the bank that issues it",
        "Any deposit in a bank in Europe"
      ],
      answer: 1,
      wrong: { 0: "Euros held in a euro country are held in their home market, so they are not a eurocurrency.", 2: "A deposit at the issuing central bank is in the home market.", 3: "The term is about the currency being held outside its home country, not about Europe." },
      why: "A eurocurrency is any currency deposited or lent outside the country that issues it, such as dollars held in a bank in another country.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-08", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Rosa, treasurer of Ambrefold Co, has $5m of surplus cash that will be needed to pay suppliers in two months. Which is the most suitable use of the cash?",
      options: [
        "Buy shares in other listed companies",
        "Buy government bonds with ten years left to maturity",
        "Place it in money market deposits or Treasury bills",
        "Lend it to a supplier for five years"
      ],
      answer: 2,
      wrong: { 0: "Share prices can fall sharply in two months; the cash must be safe and available.", 1: "Long-dated bond prices move with interest rates, so the cash could be worth less when needed.", 3: "A five-year loan would tie up cash needed in two months." },
      why: "Short-term surplus cash belongs in the money market: deposits and Treasury bills earn interest, carry little risk and mature or can be sold when the cash is needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-09", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about money and capital markets true or false?",
      rows: [
        "Money markets deal in instruments with maturities of up to about one year.",
        "Money markets are mainly wholesale markets used by banks, large companies and governments.",
        "Capital markets deal only in equity.",
        "A company's shares can trade without the company receiving any new finance."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Money markets are short-term and mostly wholesale. Capital markets cover long-term debt as well as equity. Trading in the secondary market passes shares between investors, so the company gets nothing.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-10", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a function of capital markets?",
      options: [
        "Raising long-term funds for companies and governments",
        "Setting a market price for listed securities",
        "Giving investors a way to sell their securities",
        "Lending surplus reserves between banks overnight"
      ],
      answer: 3,
      wrong: { 0: "Raising long-term funds is the main function of capital markets.", 1: "Trading on capital markets sets prices for shares and bonds.", 2: "Secondary capital markets give investors liquidity." },
      why: "Overnight lending of reserves between banks takes place in the interbank market, part of the money market. Capital markets deal in long-term securities.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-11", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Varnworth Co earns a large part of its income in a foreign currency. Why might it raise long-term debt in the international capital markets in that currency?",
      options: [
        "To remove every kind of exchange rate risk",
        "To match the currency of its debt with its income",
        "To avoid any need to disclose financial information",
        "Because international debt always costs less than domestic debt"
      ],
      answer: 1,
      wrong: { 0: "Matching reduces currency risk on the income and interest, but cannot remove every kind of exchange rate risk.", 2: "International issuers must still disclose information to investors.", 3: "International debt is sometimes cheaper, but not always." },
      why: "Paying interest and capital in the currency it earns means falls in that currency reduce income and debt costs together, so the company's currency exposure is smaller.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-12", o: "b2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are money market instruments?",
      options: [
        "Certificates of deposit",
        "Preference shares",
        "Treasury bills",
        "Debentures redeemable in 15 years",
        "Convertible loan notes"
      ],
      answer: [0, 2],
      wrong: { 1: "Preference shares are long-term equity capital.", 3: "Fifteen-year debentures are long-term debt, dealt in the capital market.", 4: "Convertible loan notes are long-term debt that may become equity." },
      why: "Certificates of deposit and Treasury bills mature within a year and are traded in the money market.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-13", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Quivarne Co plans to fund a new factory, expected to last 20 years, by rolling over borrowings of three months in the money market. What is the main risk of this plan?",
      options: [
        "The factory may not be finished on time",
        "The money market may not allow any borrowing over a month",
        "It may be unable to renew the loans, or only at much higher rates",
        "Shareholders' control of the company will be diluted by the borrowing"
      ],
      answer: 2,
      wrong: { 0: "Late completion is a project risk, not a result of how it is financed.", 1: "Money markets lend for up to about a year, so this is not the problem.", 3: "Borrowing does not issue shares, so control is not diluted." },
      why: "Funding a long-term asset with short-term debt creates refinancing risk: each renewal depends on lenders' willingness and on the interest rate at the time.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-14", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of these is the domestic capital market?",
      options: [
        "The home market for short-term loans between banks",
        "The home market for long-term shares and bonds",
        "The market for home currency deposited abroad",
        "The market for bonds sold in several currencies abroad"
      ],
      answer: 1,
      wrong: { 0: "Short-term lending between banks is the interbank money market.", 2: "Home currency deposited abroad is a eurocurrency deposit.", 3: "Bonds sold abroad in foreign currencies are part of the international (eurobond) market." },
      why: "The domestic capital market is the home market for long-term finance, where companies issue and investors trade shares and bonds in the home currency.",
      rev: ["solve", "fact"]
    },
    // b2b: what financial intermediaries do
    {
      id: "b2b-01", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a financial intermediary?",
      options: [
        "A market where shares are bought and sold",
        "A public body that sets the level of interest rates for the economy",
        "An institution that channels funds from savers to borrowers",
        "A company that borrows to buy its own shares"
      ],
      answer: 2,
      wrong: { 0: "A market where shares trade is a stock exchange, not an intermediary.", 1: "Setting the policy rate is the role of the central bank.", 3: "Buying back shares is a financing decision, not intermediation." },
      why: "Intermediaries such as banks, pension funds and insurers take in funds from those with surpluses and lend or invest them for those who need finance.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-02", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the function of financial intermediaries it shows.",
      rows: [
        "A bank funds 25-year mortgages with deposits repayable on demand",
        "A bank combines thousands of small deposits into one $10m loan",
        "Depositors' money is spread across loans to many borrowers",
        "Borrowers avoid the cost of finding and checking many lenders"
      ],
      cols: ["Maturity transformation", "Aggregation", "Risk transformation", "Lower transaction costs"],
      answer: [0, 1, 2, 3],
      why: "Lending long with short deposits is maturity transformation; pooling small sums is aggregation; spreading loans spreads risk; one intermediary does the search and checking at lower cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-03", o: "b2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are financial intermediaries?",
      options: [
        "A commercial bank",
        "A stock exchange",
        "A pension fund",
        "A credit rating agency",
        "A manufacturing company"
      ],
      answer: [0, 2],
      wrong: { 1: "A stock exchange is a market where securities trade, not an intermediary that pools funds.", 3: "A rating agency grades borrowers but does not take in or lend funds.", 4: "A manufacturer uses finance; it does not channel others' savings." },
      why: "Banks take deposits and lend them; pension funds collect contributions and invest them in companies and governments. Both channel savers' money to users of finance.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-04", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "Many households each deposit about $2,000 with Wexcorran Bank, which then lends $800,000 to a local company. Which function of an intermediary does this show most clearly?",
      options: [
        "Maturity transformation",
        "Disintermediation",
        "Aggregation",
        "Securitisation"
      ],
      answer: 2,
      wrong: { 0: "Maturity transformation is about the term of funds; the scenario is about their size.", 1: "Disintermediation is borrowers bypassing banks, the opposite of this.", 3: "Securitisation turns loans into tradeable securities; nothing here is sold on." },
      why: "Aggregation (size transformation) pools many small deposits into large loans that no single saver could provide.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-05", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main risk a bank takes on through maturity transformation?",
      options: [
        "That many depositors may want their money back at once",
        "That the central bank will change interest rates without warning",
        "That borrowers will repay their loans early",
        "That deposits will be too large to lend out"
      ],
      answer: 0,
      wrong: { 1: "Policy rate changes affect every bank; they are not the risk that maturity transformation creates.", 2: "Early repayment is a minor issue; the main risk lies with the deposits.", 3: "Large deposits are not a risk; the bank lends them on." },
      why: "Lending for long periods with money repayable at short notice exposes the bank to liquidity risk: if many depositors withdraw at once, it may not have the cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-06", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Kalinda deposits $10,000 with a bank instead of lending it straight to one small firm. How does the bank reduce the risk she bears?",
      options: [
        "It guarantees her a return above the inflation rate",
        "It spreads its lending across many borrowers",
        "It lends only to borrowers that cannot default",
        "It invests her deposit only in ordinary shares"
      ],
      answer: 1,
      wrong: { 0: "Banks do not promise real returns above inflation.", 2: "Every borrower can default; the bank manages this risk, it cannot remove it.", 3: "Banks mainly lend; shares would add risk, not reduce it." },
      why: "Risk transformation: by lending to many borrowers, the bank can absorb a few defaults out of its spread and capital, so a depositor is not exposed to any one borrower.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-07", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "When large companies raise funds directly from investors, for example by issuing commercial paper, instead of borrowing from banks, this is called ________. Which word correctly completes this sentence?",
      options: ["aggregation", "intermediation", "securitisation", "disintermediation"],
      answer: 3,
      wrong: { 0: "Aggregation is pooling small deposits into large loans, done by intermediaries.", 1: "Intermediation is borrowing through a bank or similar institution, the opposite.", 2: "Securitisation is turning existing loans or receivables into tradeable securities." },
      why: "Disintermediation means cutting out the intermediary: the borrower goes directly to investors in the money or capital markets.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-08", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about financial intermediaries true or false?",
      rows: [
        "They reduce the search costs of matching lenders with borrowers.",
        "Without them, lenders would have to find borrowers wanting the same amount for the same period.",
        "They remove all risk of loss for those who deposit with them.",
        "Insurance companies act as intermediaries by investing the premiums they collect."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Intermediaries cut search costs and reconcile different sizes and terms. They reduce risk but cannot remove it: an intermediary can fail. Insurers invest premiums in companies and governments.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-09", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Pension funds are financial intermediaries because they invest members' contributions in companies and governments. (2) A bank's interest spread pays for its costs and the risk of bad debts. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the spread between loan and deposit rates covers costs, risk and profit.", 1: "Statement 1 is also correct: pension funds channel savings into investment.", 3: "Both statements are correct." },
      why: "Pension funds take in long-term savings and invest them in shares and bonds. Banks charge borrowers more than they pay depositors; the spread covers running costs, expected defaults and profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-10", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a benefit that financial intermediaries give small savers?",
      options: [
        "Spreading the risk of their savings",
        "Access to their money at short notice",
        "Expert assessment of the borrowers who receive the money",
        "A higher return than lending direct to borrowers"
      ],
      answer: 3,
      wrong: { 0: "Spreading risk across many borrowers is a key benefit.", 1: "Instant-access deposits give savers liquidity.", 2: "Intermediaries have the skill to judge borrowers that savers lack." },
      why: "Savers usually earn less than borrowers pay, because the intermediary keeps the spread. What they gain is lower risk, liquidity and convenience, not a higher return.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-11", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following describe the role of an investment fund, such as a unit trust?",
      options: [
        "It pools many investors' money to buy a spread of securities",
        "It lends to companies by overdraft",
        "It guarantees investors their capital back",
        "It takes deposits repayable on demand",
        "It gives small investors professional management of their savings"
      ],
      answer: [0, 4],
      wrong: { 1: "Overdrafts are bank lending; investment funds buy securities.", 2: "The value of units rises and falls with the securities held; capital is not guaranteed.", 3: "Taking deposits repayable on demand is what banks do." },
      why: "Investment funds pool savings to buy a diversified portfolio that no small investor could build alone, run by professional managers.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-12", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Zentavio Co needs a $300m loan for seven years, more than any one bank will lend to a single borrower. How is it most likely to borrow the money from banks?",
      options: [
        "Through a syndicated loan shared by several banks",
        "Through an overdraft renewed each year",
        "By depositing its own surplus cash with the central bank",
        "By issuing Treasury bills to the banks"
      ],
      answer: 0,
      wrong: { 1: "An overdraft is short-term, repayable on demand and far too small for $300m over seven years.", 2: "Companies do not bank with the central bank, and depositing cash raises no funds.", 3: "Treasury bills are issued by governments, not companies." },
      why: "In a syndicated loan a group of banks each provides part of a large loan on the same terms, so each bank limits its exposure to one borrower.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-13", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Lewin, a saver, has $50,000 and wants it back at any time. Tarrowin Co wants to borrow $2m for ten years. Which pair of a bank's functions is needed to match them?",
      options: [
        "Aggregation and maturity transformation",
        "Disintermediation and aggregation",
        "Maturity transformation and securitisation",
        "Disintermediation and risk transformation"
      ],
      answer: 0,
      wrong: { 1: "Disintermediation would remove the bank, leaving Lewin and Tarrowin unmatched.", 2: "Securitisation sells loans on as securities; it is not needed to make this loan.", 3: "Disintermediation removes the bank, which cannot then transform anything." },
      why: "The amounts differ ($50,000 against $2m), so deposits must be pooled (aggregation); the terms differ (on demand against ten years), so the bank must borrow short and lend long (maturity transformation).",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-14", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "Banks make a profit from lending mainly because they ________. Which words correctly complete this sentence?",
      options: [
        "charge borrowers more than they pay depositors",
        "pay no interest on any deposits",
        "set the central bank's policy rate",
        "own shares in each of the companies they lend to"
      ],
      answer: 0,
      wrong: { 1: "Many deposits earn interest; profit comes from the gap between rates.", 2: "The policy rate is set by the central bank, not by commercial banks.", 3: "Banks lend to companies; they do not usually own shares in them." },
      why: "The interest spread, the gap between the rate charged on loans and the rate paid on deposits, covers the bank's costs and bad debts and leaves a profit.",
      rev: ["solve", "fact"]
    },
    // b2c: stock markets and corporate bond markets
    {
      id: "b2c-01", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Why does a listed company benefit from active trading of its shares on the stock market, even though it receives no money from the trades?",
      options: [
        "The trades are taxed, raising the company's income",
        "Each trade adds to the company's share capital",
        "It lowers the return investors require, so equity costs less",
        "Active trading makes it impossible for a bidder to take the company over"
      ],
      answer: 2,
      wrong: { 0: "Any tax on trades goes to the government, not the company.", 1: "Share capital changes only when the company issues or buys back shares.", 3: "Active trading makes it easier, not harder, for a bidder to buy shares." },
      why: "Liquidity in the secondary market makes shares more attractive, so investors require a lower return. That lowers the cost of equity and helps future share issues.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-02", o: "b2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are benefits to a company of obtaining a stock market listing?",
      options: [
        "Access to a wider pool of equity finance",
        "Less disclosure of financial information",
        "Protection from being taken over",
        "Shares that are easier to sell and to value",
        "Dividends that are free of tax for shareholders"
      ],
      answer: [0, 3],
      wrong: { 1: "Listed companies must disclose more, not less.", 2: "A listing makes a takeover easier, as shares can be bought on the market.", 4: "A listing does not change how dividends are taxed." },
      why: "A listing opens the company to many investors and gives its shares a market and a price, so they are more marketable and easier to value.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-03", o: "b2c", type: "mr", marks: 2, diff: 2,
      stem: "The founders of Gallobrae Co, a private company, are considering a stock market listing. Which TWO of the following are drawbacks of a listing that they should consider?",
      options: [
        "The cost of joining the market and of meeting its rules every year",
        "Being unable to raise equity in future",
        "Greater risk of losing control through a takeover",
        "Their shares becoming harder to sell",
        "The end of the company's limited liability"
      ],
      answer: [0, 2],
      wrong: { 1: "A listing makes it easier, not harder, to raise equity later, for example by a rights issue.", 3: "A listing makes shares easier to sell.", 4: "Listed companies are limited companies; shareholders keep limited liability." },
      why: "A listing brings fees, disclosure and governance costs, and once shares trade freely a bidder can build a stake, so the founders may lose control.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-04", o: "b2c", type: "mc", marks: 2, diff: 1,
      stem: "Why do many stock exchanges run a second-tier (junior) market alongside the main market?",
      options: [
        "To trade government Treasury bills",
        "To let smaller, growing companies list with lighter rules",
        "To allow companies to issue shares to the public without any regulation",
        "To trade shares in companies that have been wound up"
      ],
      answer: 1,
      wrong: { 0: "Treasury bills are money market instruments, not traded on a junior equity market.", 2: "Junior markets are lighter, but still regulated.", 3: "Shares in wound-up companies are not traded on any market." },
      why: "A junior market gives smaller companies access to equity with fewer entry requirements and lower costs than the main market, while still protecting investors.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-05", o: "b2c", type: "mc", marks: 2, diff: 1,
      stem: "A company's first sale of shares to the public, when it joins a stock market, is called ________. Which words correctly complete this sentence?",
      options: [
        "a rights issue",
        "a bonus issue",
        "an initial public offering",
        "a share buyback"
      ],
      answer: 2,
      wrong: { 0: "A rights issue offers new shares to existing shareholders of a company already listed.", 1: "A bonus issue gives free shares to existing shareholders and raises no cash.", 3: "A buyback is the company buying its own shares back, the opposite of an issue." },
      why: "An initial public offering (IPO) is the first offer of a company's shares to the public, made when it obtains a listing.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-06", o: "b2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a corporate bond?",
      options: [
        "A share that pays a fixed dividend before any ordinary dividend is paid",
        "A tradeable debt security paying interest, repaid at a set date",
        "A bank loan that is repayable on demand",
        "A short-term government security sold at a discount"
      ],
      answer: 1,
      wrong: { 0: "A share paying a fixed dividend first is a preference share.", 2: "A loan repayable on demand is an overdraft, not a tradeable bond.", 3: "A short-term government security sold at a discount is a Treasury bill." },
      why: "A corporate bond is debt issued by a company to investors. It pays a coupon, is redeemed at a set date and can be traded on the bond market.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-07", o: "b2c", type: "num", marks: 2, diff: 1,
      stem: "Hexwardine Co's bonds have a nominal value of $100, pay a coupon of 6% a year and trade at $96. What is their interest yield? Give your answer as a percentage to two decimal places.",
      answer: { value: 6.25, dp: 2, unit: "%" },
      steps: [
        "Annual interest = 6% x $100 = $6.",
        "Interest yield = $6 ÷ $96 x 100 = 6.25%."
      ],
      why: "The interest yield (running yield) divides the annual interest by the market price, not by the nominal value. A bond trading below nominal value yields more than its coupon rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-08", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Market interest rates rise sharply. What is the most likely effect on the market price of existing corporate bonds that pay a fixed coupon?",
      options: [
        "The price falls, so the yield rises to match the market",
        "The price rises, as the coupon is now worth more",
        "The price stays at nominal value until redemption",
        "The coupon rises to match the new market rate"
      ],
      answer: 0,
      wrong: { 1: "A fixed coupon is worth less, not more, when investors can earn higher rates elsewhere.", 2: "Bond prices move with market yields before redemption; they are not fixed at nominal value.", 3: "A fixed coupon does not change; only the price adjusts." },
      why: "A bond's price is the present value of its fixed cash flows at the yield investors require. When that yield rises, the present value, and so the price, falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-09", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "A credit rating agency cuts the rating of Tollervane Co's bonds from investment grade to below investment grade. What is the most likely effect?",
      options: [
        "Investors will require a lower yield",
        "The coupon on its existing bonds will rise automatically to match",
        "Investors will require a higher yield, so the price falls",
        "The bonds will be converted into shares"
      ],
      answer: 2,
      wrong: { 0: "A lower rating means more default risk, so investors want more return, not less.", 1: "The coupon is set in the bond's terms; a rating change does not alter it unless the terms say so.", 3: "A downgrade does not convert bonds into shares." },
      why: "A lower rating signals a higher risk of default. Investors demand a higher yield, which on a fixed coupon means a lower price, and new borrowing costs the company more.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-10", o: "b2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about corporate bonds true or false?",
      rows: [
        "Corporate bonds can be secured on the company's assets.",
        "Bondholders can vote at the company's general meetings.",
        "Bond interest must be paid whether or not the company makes a profit.",
        "Each sale of a bond on the bond market raises new money for the company."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Bonds may be secured by a charge over assets. Bondholders are lenders, so they have no vote. Interest is a legal obligation. Only the first issue raises money; later trades are between investors.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-11", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Stock market prices give investors and managers a public measure of a listed company's value. (2) A listed company must pay a dividend every year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: dividends are at the directors' discretion, even for listed companies.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the share price times the number of shares is the market capitalisation." },
      why: "The market price, set by trading, values the company's equity. A listing does not oblige a company to pay dividends; directors decide each year.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-12", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a method by which a company can obtain a stock market listing?",
      options: [
        "An offer for sale to the public",
        "A placing with selected investors",
        "An introduction of shares already widely held",
        "A rights issue to existing shareholders"
      ],
      answer: 3,
      wrong: { 0: "An offer for sale, an IPO, is the classic way to come to market.", 1: "A placing with institutions can be used to obtain a listing.", 2: "An introduction lists shares already widely held, without raising new money." },
      why: "A rights issue offers new shares to existing shareholders of a company that is already listed. It raises money later; it is not a way to obtain a listing.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-13", o: "b2c", type: "num", marks: 2, diff: 3,
      stem: "Ardmorrow Co's bonds have a nominal value of $100, pay a coupon of 5% a year at each year end and will be redeemed at nominal value in four years. Investors require a yield of 8% a year. What is the market value of each bond? Give your answer in $ to two decimal places.",
      answer: { value: 90.06, dp: 2, unit: "$" },
      steps: [
        "Annual interest = 5% x $100 = $5.",
        "PV of interest = $5 x 3.312 (8%, four-year annuity factor) = $16.56.",
        "PV of redemption = $100 x 0.735 (8%, year 4 factor) = $73.50.",
        "Market value = $16.56 + $73.50 = $90.06."
      ],
      why: "A bond's market value is the present value of its future interest and redemption, discounted at the yield investors require. A coupon below that yield gives a price below nominal value.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-14", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Fiona, finance director of Harlinvale Co, a listed company, needs $200m for ten years and the board does not want to dilute the shareholders' control. Which source fits best?",
      options: [
        "An issue of new ordinary shares to the public",
        "A ten-year corporate bond issue",
        "Commercial paper rolled over every three months",
        "A rights issue to existing shareholders"
      ],
      answer: 1,
      wrong: { 0: "New ordinary shares to the public would dilute existing holders' control.", 2: "Commercial paper is short-term; rolling it over for ten years brings refinancing risk.", 3: "A rights issue avoids dilution only if every shareholder takes up the rights, and it is equity, not ten-year finance." },
      why: "Bonds give long-term finance that matches the ten-year need, and bondholders have no votes, so control is not diluted.",
      rev: ["solve", "fact"]
    },
    // b2d: how securities trade off risk against return
    {
      id: "b2d-01", o: "b2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following lists securities in order from the lowest to the highest risk for the investor?",
      options: [
        "Government bills, secured bonds, unsecured bonds, preference shares, ordinary shares",
        "Secured bonds, government bills, preference shares, unsecured bonds, ordinary shares",
        "Government bills, unsecured bonds, secured bonds, ordinary shares, preference shares",
        "Ordinary shares, preference shares, unsecured bonds, secured bonds, government bills"
      ],
      answer: 0,
      wrong: { 1: "Government bills are less risky than any corporate debt, and unsecured bonds rank ahead of preference shares.", 2: "Secured bonds are safer than unsecured, and ordinary shares are riskier than preference shares.", 3: "This lists them from the highest risk to the lowest." },
      why: "Risk rises with a lower claim on the issuer: government debt, then corporate debt (secured before unsecured), then preference shares, and finally ordinary shares with the residual claim.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-02", o: "b2d", type: "mc", marks: 2, diff: 1,
      stem: "Why do ordinary shareholders require a higher return than the company's lenders?",
      options: [
        "They pay tax on their dividends",
        "They rank last in a winding up and their dividends are not certain",
        "They lend to the company for longer",
        "They have no right to vote on any of the company's affairs at meetings"
      ],
      answer: 1,
      wrong: { 0: "Lenders also pay tax on interest; tax is not the reason for the premium.", 2: "Shareholders do not lend at all; they own the company.", 3: "Ordinary shareholders do have votes; lenders do not." },
      why: "Lenders receive contractual interest and rank ahead of shareholders. Ordinary shareholders bear the residual risk, so they require a larger premium over the risk-free rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-03", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "From the company's point of view, which of the following sources of long-term finance is normally the cheapest?",
      options: [
        "Ordinary shares",
        "Preference shares",
        "Unsecured loan notes",
        "Secured loan notes"
      ],
      answer: 3,
      wrong: { 0: "Ordinary shares are the most expensive, as shareholders bear the most risk.", 1: "Preference dividends are paid from after-tax profit and holders rank after all creditors, so they cost more than debt.", 2: "Unsecured lenders face more risk than secured ones, so they want a higher return." },
      why: "The investor's required return is the company's cost. Secured lenders bear the least risk of the four, and interest is tax deductible, so secured debt costs least.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-04", o: "b2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following explain why debt is cheaper for a company than equity?",
      options: [
        "Lenders bear less risk, as interest is contractual and they rank first",
        "Debt never has to be repaid",
        "Interest is deductible against taxable profit",
        "Dividends are deductible against taxable profit",
        "Lenders can vote to change the board"
      ],
      answer: [0, 2],
      wrong: { 1: "Most debt has a redemption date and must be repaid.", 3: "Dividends are paid from profit after tax and give no tax relief.", 4: "Lenders have no votes at general meetings." },
      why: "Lenders require a lower return because their claims are safer, and the tax relief on interest cuts the company's cost of debt further.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-05", o: "b2d", type: "num", marks: 2, diff: 1,
      stem: "Government bonds of five years yield 3.5% a year. Unsecured five-year bonds of Marvadale Co yield 6.2% a year. What risk premium, in percentage points, do investors require on Marvadale's bonds? Give your answer to one decimal place.",
      answer: { value: 2.7, dp: 1, unit: "%" },
      steps: [
        "Risk premium = yield on Marvadale's bonds - yield on government bonds.",
        "= 6.2% - 3.5% = 2.7 percentage points."
      ],
      why: "Government bonds of the same term are close to risk-free, so the extra yield on Marvadale's unsecured bonds is the premium for its default risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-06", o: "b2d", type: "num", marks: 2, diff: 2,
      stem: "An investor bought shares in Caldrebrook Co at $4.50 each. Over the next year she received a dividend of $0.20 a share, and at the end of the year the share price was $4.32. What was her total return for the year? Give your answer as a percentage to two decimal places.",
      answer: { value: 0.44, dp: 2, unit: "%" },
      steps: [
        "Capital loss = $4.32 - $4.50 = -$0.18.",
        "Total return = $0.20 - $0.18 = $0.02.",
        "As a percentage = $0.02 ÷ $4.50 x 100 = 0.444%, which is 0.44%."
      ],
      why: "A shareholder's return is the dividend plus the change in share price, measured against the price at the start: total shareholder return. A fall in price is a capital loss that offsets the dividend.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-07", o: "b2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the ranking of securities true or false?",
      rows: [
        "Preference dividends must be paid before any ordinary dividend.",
        "Preference shareholders rank ahead of unsecured lenders in a winding up.",
        "Secured lenders can sell the charged assets if the company defaults.",
        "Ordinary shareholders have a right to a fixed dividend each year."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Preference dividends come before ordinary dividends. All creditors, secured and unsecured, rank ahead of shareholders. A charge lets secured lenders sell the asset. Ordinary dividends are neither fixed nor guaranteed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-08", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Why are Treasury bills issued by a stable government in its own currency treated as close to risk-free?",
      options: [
        "Their prices never change",
        "The default risk is tiny and they mature within months",
        "They are secured on land and buildings the government owns",
        "They are protected against inflation"
      ],
      answer: 1,
      wrong: { 0: "Their prices do move a little with short-term rates before maturity.", 2: "Government bills are not secured on assets; they rely on the government's ability to tax and borrow.", 3: "Ordinary Treasury bills are not index-linked." },
      why: "A government that borrows in its own currency is very unlikely to default, and a short maturity leaves little time for interest rates to move against the holder.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-09", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The higher the risk an investor bears, the higher the return they require. (2) Convertible bonds usually pay a lower coupon than similar bonds that cannot be converted. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: investors accept a lower coupon for the option to convert.", 1: "Statement 1 is also correct: it is the basic risk-return trade-off.", 3: "Both statements are correct." },
      why: "Investors want compensation for risk. A convertible gives its holder the option to take shares later, which has value, so investors accept a lower coupon for it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-10", o: "b2d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a reason why preference shares are riskier for investors than the same company's bonds?",
      options: [
        "Preference dividends can be passed when profits are low",
        "Preference shareholders rank after all creditors in a winding up",
        "Preference shares usually have no security over assets",
        "Preference dividends can be deducted from taxable profit"
      ],
      answer: 3,
      wrong: { 0: "Bond interest must be paid; a preference dividend can be withheld, so this adds risk.", 1: "Ranking after creditors adds risk for the investor.", 2: "Bonds may be secured; preference shares are not, which adds risk." },
      why: "Preference dividends are paid from profit after tax, so they are not deductible. In any case, tax relief affects the company's cost, not the risk the investor bears.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-11", o: "b2d", type: "num", marks: 2, diff: 2,
      stem: "A bond fund earned a return of 7.5% last year, when inflation was 3.2%. Using the Fisher formula, what was the fund's real return? Give your answer as a percentage to two decimal places.",
      answer: { value: 4.17, dp: 2, unit: "%" },
      steps: [
        "Fisher formula: (1 + i) = (1 + r)(1 + h).",
        "1 + r = 1.075 ÷ 1.032 = 1.04167.",
        "Real return r = 4.167%, which is 4.17%."
      ],
      why: "Investors care about real returns. Dividing (1 + nominal) by (1 + inflation) gives the real return; simple subtraction (4.30%) overstates it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-12", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Lantern Mill Co has two bonds in issue with the same maturity: one secured on its factory, yielding 5.1%, and one unsecured, yielding 5.9%. What best explains the difference?",
      options: [
        "The unsecured bond has a longer life",
        "The unsecured bond carries voting rights",
        "Unsecured lenders rank after secured lenders if the company fails",
        "Interest paid on the secured bonds cannot be deducted from taxable profit"
      ],
      answer: 2,
      wrong: { 0: "The two bonds have the same maturity, so term does not explain it.", 1: "Bonds of either kind carry no votes.", 3: "Interest on both is tax deductible for the company, and tax relief does not explain investors' yields." },
      why: "Secured lenders can sell the factory to recover their money; unsecured lenders cannot, so they bear more risk and require a higher yield.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-13", o: "b2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would raise the return investors require on a company's bonds?",
      options: [
        "A cut in the company's credit rating",
        "The bonds being secured on new property",
        "A fall in the company's gearing",
        "The bonds becoming harder to sell on the market",
        "A rise in the company's interest cover"
      ],
      answer: [0, 3],
      wrong: { 1: "Security lowers lenders' risk, so it lowers the required return.", 2: "Lower gearing means less financial risk for lenders.", 4: "Higher interest cover makes interest payments safer." },
      why: "A lower credit rating signals more default risk, and lower liquidity means investors may struggle to sell; both make them demand a higher return.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2d-14", o: "b2d", type: "mc", marks: 2, diff: 1,
      stem: "Ordinary shareholders are entitled to whatever profits and assets are left once all other claims have been met. This is known as their ________ claim. Which word correctly completes this sentence?",
      options: ["preferential", "secured", "residual", "contractual"],
      answer: 2,
      wrong: { 0: "Preferential claims are paid first, the opposite of ordinary shareholders' position.", 1: "Secured claims are backed by assets; shareholders have no security.", 3: "Contractual claims, such as interest, are fixed by agreement; ordinary dividends are not." },
      why: "Ordinary shareholders hold the residual claim: they gain most when the company does well and lose first when it does badly, so they bear the most risk.",
      rev: ["solve", "fact"]
    },
    // b2e: how fintech is changing markets and institutions
    {
      id: "b2e-01", o: "b2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes peer-to-peer lending?",
      options: [
        "Banks lending to each other overnight",
        "An online platform matching lenders directly with borrowers",
        "A company selling shares to its employees",
        "A central bank lending to commercial banks"
      ],
      answer: 1,
      wrong: { 0: "Overnight lending between banks is the interbank market.", 2: "Selling shares to staff is an employee share scheme.", 3: "Central bank lending to banks is part of monetary operations." },
      why: "Peer-to-peer platforms let individuals and institutions lend straight to personal or business borrowers, without a bank taking deposits and lending them on.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-02", o: "b2e", type: "match", marks: 2, diff: 2,
      stem: "Bellavarne Co is considering three kinds of crowdfunding and a bank loan. Match each description to the form of finance it describes.",
      rows: [
        "Backers pre-order the product and receive it first",
        "Backers receive shares in Bellavarne",
        "Backers lend money and are repaid with interest through a website",
        "One institution lends from the deposits it holds"
      ],
      cols: ["Reward crowdfunding", "Equity crowdfunding", "Debt crowdfunding", "Bank lending"],
      answer: [0, 1, 2, 3],
      why: "Reward crowdfunding gives a product or perk; equity crowdfunding gives shares; debt crowdfunding (peer-to-peer) gives a loan repaid with interest. A bank lends depositors' money as an intermediary.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-03", o: "b2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely effects of fintech on traditional banks?",
      options: [
        "More competition, squeezing their margins on payments and loans",
        "A legal monopoly over business lending",
        "Some borrowers going direct to lenders through online platforms",
        "An end to the need for banks to manage cyber risk",
        "Higher fees for cross-border payments"
      ],
      answer: [0, 2],
      wrong: { 1: "Fintech lenders compete with banks; banks have no monopoly.", 3: "Digital services increase cyber risk; banks must manage it more, not less.", 4: "Fintech competition tends to lower cross-border payment fees." },
      why: "New entrants compete on cost and speed, and platforms let borrowers bypass banks altogether: disintermediation.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-04", o: "b2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a blockchain?",
      options: [
        "A shared record held on many computers that is very hard to alter",
        "A database kept by one central bank",
        "A chain of banks that clear each other's cheques",
        "A digital currency issued by a company"
      ],
      answer: 0,
      wrong: { 1: "A blockchain is distributed across many computers, not kept by one body.", 2: "Cheque clearing between banks is a traditional payment system.", 3: "Cryptocurrencies run on blockchains, but the blockchain is the record, not the currency." },
      why: "A blockchain is a distributed ledger: each block of transactions is linked to the last and copies are held across the network, so changing past entries is very difficult.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-05", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Imogen, finance director of Strandway Co, is asked to accept payments in a cryptocurrency and hold them for several months. What is the main financial risk?",
      options: [
        "The payments cannot be recorded in the accounts",
        "The cryptocurrency's value may change sharply",
        "Customers cannot pay in cryptocurrency online",
        "The payments will be subject to deposit protection"
      ],
      answer: 1,
      wrong: { 0: "Cryptocurrency holdings can be recorded; accounting is not the main financial risk.", 2: "Cryptocurrency payments are made online, so this is not a risk.", 3: "Deposit protection would reduce risk; in fact cryptocurrencies are not covered." },
      why: "Cryptocurrency prices are highly volatile. Holding them for months exposes Strandway to large swings in the value of what it has been paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-06", o: "b2e", type: "match", marks: 2, diff: 2,
      stem: "Match each fintech service to what it does.",
      rows: [
        "Robo-adviser",
        "Open banking",
        "Smart contract",
        "Mobile wallet"
      ],
      cols: ["Pays automatically when set terms are met", "Gives investment advice by algorithm", "Lets customers share bank data with other providers", "Makes payments from a phone"],
      answer: [1, 2, 0, 3],
      why: "Robo-advisers build portfolios by algorithm; open banking lets approved firms use a customer's bank data with consent; smart contracts run their own terms; mobile wallets pay from a phone.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-07", o: "b2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about fintech true or false?",
      rows: [
        "Money lent through peer-to-peer platforms is usually covered by bank deposit protection.",
        "Fintech can lower the cost of sending payments abroad.",
        "Equity crowdfunding gives backers shares in the business.",
        "Fintech has removed the need for financial regulation."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "P2P lenders usually have no deposit protection and bear the borrowers' risk. Digital payments cut cross-border costs. Equity crowdfunding sells shares. Regulators still supervise fintech, and gaps are a concern.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-08", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Credit scoring that uses artificial intelligence can let lenders decide faster using more data about a borrower. (2) A blockchain relies on one central body to check every transaction. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a blockchain is checked across a network, not by one central body.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: automated scoring speeds decisions." },
      why: "AI scoring uses data such as transaction histories to decide in minutes. A blockchain is a distributed ledger, kept and verified by many participants.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-09", o: "b2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a risk that fintech brings for its users?",
      options: [
        "Cyber attack and fraud",
        "Weaker protection than regulated banking",
        "Failure of the platform",
        "Lower transaction costs"
      ],
      answer: 3,
      wrong: { 0: "Digital platforms are targets for cyber attack: a real risk.", 1: "Some fintech services fall outside the protections of bank regulation: a real risk.", 2: "A platform can fail, leaving users' money or loans in difficulty: a real risk." },
      why: "Lower transaction costs are a benefit of fintech, not a risk. The risks are cyber attack, weaker protection and platform failure.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-10", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Tellwick Co, a small firm with a two-year record, has been refused a bank loan of $80,000. Its owners want to keep full control. Which source is most suitable?",
      options: [
        "Equity crowdfunding",
        "A stock market listing",
        "Peer-to-peer business lending",
        "Issuing commercial paper"
      ],
      answer: 2,
      wrong: { 0: "Equity crowdfunding gives away shares, which the owners want to avoid.", 1: "A listing is far too costly for $80,000 and would also dilute control.", 3: "Commercial paper is only open to large companies with strong credit ratings." },
      why: "Peer-to-peer platforms lend to small businesses, often using their own credit scoring, and a loan leaves the owners' shares untouched.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-11", o: "b2e", type: "mc", marks: 2, diff: 1,
      stem: "Dannet Co plans to settle its suppliers' invoices through smart contracts on a blockchain. Which of the following is a risk it takes on?",
      options: [
        "A fault in the code may make payments that are hard to reverse",
        "Each payment must first be approved by the central bank",
        "A supplier can rewrite the terms alone after the contract has run",
        "Payments will take longer to arrive than by cheque"
      ],
      answer: 0,
      wrong: { 1: "Smart contracts run on the network without approval from a central bank.", 2: "A blockchain record is very hard to alter, and no single party can change it alone.", 3: "Automatic payment is faster than posting and clearing a cheque." },
      why: "A smart contract carries out its coded terms automatically. If the code is wrong it pays wrongly just as automatically, and a payment recorded on a blockchain is hard to undo.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-12", o: "b2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are benefits of using a blockchain to handle the documents in international trade finance?",
      options: [
        "Faster sharing and checking of shipping and payment documents",
        "No need for any trust between the parties at all",
        "A guaranteed price for the goods",
        "Less scope for fraud, as records are very hard to alter",
        "No exchange rate risk on the payment"
      ],
      answer: [0, 3],
      wrong: { 1: "A blockchain reduces the trust needed in records, but parties must still rely on each other to perform.", 2: "The technology records the deal; it does not fix the price of goods.", 4: "Currency risk on the payment remains unless it is hedged." },
      why: "A shared ledger lets every party see the same documents at once, cutting delays, and its tamper-evident record makes forged or duplicated documents harder.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-13", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Several regulators run a 'regulatory sandbox'. What is it?",
      options: [
        "A ban on new financial products for a period",
        "A fund that repays the customers of fintech firms that have failed",
        "A rule that fintech firms must be owned by banks",
        "Supervised testing of new products with real customers"
      ],
      answer: 3,
      wrong: { 0: "A sandbox encourages new products rather than banning them.", 1: "Compensation schemes are separate from sandboxes.", 2: "Sandboxes are open to new firms, not only those owned by banks." },
      why: "A sandbox lets new firms try out services in a controlled way, with safeguards, so regulators can learn about the risks before the products are widely sold.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2e-14", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Halberd Co moves its customers from cheques to instant digital payments. What is the main benefit for its working capital?",
      options: [
        "Its customers will be allowed longer credit",
        "It will no longer need to keep any cash balance in its bank account",
        "Cash from customers arrives sooner, shortening its cash cycle",
        "Its suppliers will pay it interest"
      ],
      answer: 2,
      wrong: { 0: "Instant payments speed up receipts; they do not lengthen customers' credit.", 1: "Every business still needs some cash balance for its payments.", 3: "Payment technology does not make suppliers pay interest." },
      why: "Instant payments remove delays in posting and clearing cheques, so cash arrives earlier and the company needs less finance for working capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-15", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Juno runs a small furniture business and needs a five-year loan of $200,000. A friend suggests she ask hundreds of local savers to lend to her directly instead of going to a bank. Juno's adviser explains why most firms use a financial intermediary such as a bank. Which TWO of the following are NOT roles of a financial intermediary?",
      options: [
        "Pooling many small deposits into larger loans",
        "Lending for long periods while savers deposit for short ones",
        "Setting the central bank's policy interest rate",
        "Spreading the risk of default over many borrowers",
        "Issuing the country's banknotes and coins"
      ],
      answer: [2, 4],
      wrong: { 0: "Aggregation is a key role: banks gather small sums into loans of the size borrowers need.", 1: "Maturity transformation is a key role: savers can withdraw while the bank lends long.", 3: "Risk pooling is a key role: one default hurts the bank's large portfolio far less than it would hurt one saver." },
      why: "Intermediaries such as banks aggregate funds, transform maturities, pool risk and cut the costs of finding and checking borrowers. Setting the policy rate and issuing the currency are jobs of the central bank, not of intermediaries.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-15", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Rhosmere Co's pension fund trustees are reviewing four investments, all issued by large, established bodies: Treasury bills issued by the government, loan notes of a listed company secured on its property, preference shares of the same company, and that company's ordinary shares. Which of the following lists them in order of the return investors expect, from lowest to highest?",
      options: [
        "Treasury bills, ordinary shares, preference shares, secured loan notes",
        "Secured loan notes, Treasury bills, preference shares, ordinary shares",
        "Treasury bills, preference shares, secured loan notes, ordinary shares",
        "Treasury bills, secured loan notes, preference shares, ordinary shares"
      ],
      answer: 3,
      wrong: { 0: "This reverses the company's securities: ordinary shares carry the most risk, so investors want the highest return from them.", 1: "Government Treasury bills carry less risk than any company's debt, so they offer the lowest return.", 2: "Secured loan notes rank before preference shares for interest and on a winding up, so they are less risky and expect less." },
      why: "Expected return rises with risk. Short-term government debt is close to risk-free; secured debt is paid first and has security; preference shares rank after debt; ordinary shares rank last and have the most variable returns.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b2-01", area: "b", o: ["b2a", "b2b", "b2c", "b2d", "b2e"],
      scenario: "Nuvrelli Co is a private company that makes outdoor furniture. Its board is considering its finance for the next few years. Each spring it needs about $3m for four months to build up stock. It also plans a new factory costing $60m, expected to last 25 years. The finance director has three ideas: a stock market listing with an issue of new shares; a ten-year bond with a coupon of 5%, which advisers expect to trade at $95 per $100 nominal; and, for the spring stock, either a bank facility or a peer-to-peer platform. The founders own 8 million of Nuvrelli's 10 million shares and are worried about losing control; the listing would issue 7 million new shares to outside investors.",
      items: [
        {
          id: "mtq-b2-01-1", type: "match", marks: 2, diff: 1,
          stem: "In which market would each of Nuvrelli's needs most suitably be met?",
          rows: [
            "The $3m needed for four months each spring",
            "The $60m factory expected to last 25 years"
          ],
          cols: ["Money market", "Capital market"],
          answer: [0, 1],
          why: "A four-month need is short-term, met in the money market. A 25-year asset needs long-term finance from the capital market: shares or long-term bonds.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-01-2", type: "num", marks: 2, diff: 2,
          stem: "If the listing goes ahead and the founders buy none of the new shares, what percentage of Nuvrelli's shares will they own afterwards? Give your answer as a percentage to two decimal places.",
          answer: { value: 47.06, dp: 2, unit: "%" },
          steps: [
            "Shares after the issue = 10 million + 7 million = 17 million.",
            "Founders' holding = 8 million ÷ 17 million x 100 = 47.059%, which is 47.06%."
          ],
          why: "New shares sold to outsiders dilute existing holders. The founders fall from 80% to below half of the votes, so they lose control of general meetings.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-3", type: "num", marks: 2, diff: 1,
          stem: "If the bond trades at $95 per $100 nominal as advisers expect, what will its interest yield be? Give your answer as a percentage to two decimal places.",
          answer: { value: 5.26, dp: 2, unit: "%" },
          steps: [
            "Annual interest = 5% x $100 = $5.",
            "Interest yield = $5 ÷ $95 x 100 = 5.263%, which is 5.26%."
          ],
          why: "The interest yield is the annual coupon divided by the market price. A price below nominal value gives a yield above the 5% coupon rate.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Why would the bond cost Nuvrelli less than an issue of new ordinary shares?",
          options: [
            "Bondholders bear less risk and the interest is tax deductible",
            "Bond interest need be paid only in profitable years",
            "Bondholders rank after shareholders in a winding up",
            "Bonds never have to be repaid"
          ],
          answer: 0,
          wrong: { 1: "Interest is a legal obligation, due whether or not there is a profit.", 2: "Bondholders rank ahead of shareholders.", 3: "A ten-year bond must be repaid at redemption." },
          why: "Lenders have a contractual, prior claim, so they require less than shareholders, and tax relief on interest lowers the cost to the company further.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "If Nuvrelli borrows the spring stock money through a peer-to-peer platform, who usually bears the loss if Nuvrelli fails to repay?",
          options: [
            "The lenders who funded the loan through the platform",
            "The platform, out of its own capital",
            "The national deposit protection scheme",
            "Nuvrelli's founders, from their own assets"
          ],
          answer: 0,
          wrong: { 1: "The platform matches lenders and borrowers; it does not lend its own money, so the loan is not on its books.", 2: "Deposit protection covers bank deposits; money lent through P2P platforms is usually not covered.", 3: "Nuvrelli is a company, so its founders have limited liability unless they give personal guarantees." },
          why: "A P2P platform lends the lenders' own money directly to the borrower, so the lenders, not the platform or a bank, bear the credit risk.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
