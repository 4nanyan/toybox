// ACCA FM part E1: Sources of finance and raising it. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).e1 = {
  lessons: {
    e1a: {
      cap: "Short-term finance",
      tldr: "Overdrafts, short-term loans, trade credit and leases each suit a different short-term need; match finance to how long the need lasts.",
      icon: "coins",
      points: [
        { h: "Overdraft", t: "A bank lets the account go below zero up to a **limit**. Interest, usually at a **variable rate** above base rate, is paid only on the amount drawn, but the bank can ask for it back **on demand**." },
        { h: "Short-term loan", t: "A fixed sum for a fixed term, usually up to about three years, repaid on an agreed schedule. Interest is paid on the **whole amount**, but the bank cannot call it in while terms are kept." },
        { h: "Which to choose", t: "An overdraft suits a need that **rises and falls**; a loan suits a need that is known and lasts, such as buying an asset. An overdraft that never clears (a **hard core**) is better turned into a loan." },
        { h: "Trade credit", t: "Paying suppliers on agreed terms is finance with **no interest**. Its cost is any early settlement discount given up, often a high yearly rate; paying beyond terms harms supplier goodwill and the firm's credit rating." },
        { h: "Leases", t: "The lessee uses an asset and pays rentals; the lessor keeps ownership. A short lease with the lessor maintaining the asset (an **operating lease**) avoids a large outlay and the risk of the asset going out of date." },
        { h: "Matching", t: "Finance a need for **as long as it lasts**: short-term needs with short-term finance, long-term assets with long-term finance. Funding a factory by overdraft risks having to repay before the factory earns the cash." },
        { h: "Cost and risk", t: "Short-term finance is usually **cheaper** (lenders accept a lower rate for a shorter commitment) but **riskier**: it must be renewed often, at whatever rate applies then, and may be withdrawn." }
      ],
      visual: {
        kind: "compare", title: "Short-term finance compared",
        cols: ["Overdraft", "Short-term loan", "Trade credit"],
        rows: [
          { h: "Interest", cells: ["On the amount drawn", "On the whole loan", "None, unless a discount is lost"] },
          { h: "Repayment", cells: ["On demand", "On an agreed schedule", "On the supplier's terms"] },
          { h: "Best for", cells: ["Needs that rise and fall", "A known, lasting need", "Buying goods and services"] },
          { h: "Main risk", cells: ["Withdrawn at short notice", "Paying interest on unused cash", "Supplier goodwill if stretched"] }
        ]
      },
      terms: [
        { t: "Overdraft", d: "A bank facility that lets a business draw more than is in its current account, up to a limit, repayable on demand." },
        { t: "Short-term loan", d: "A sum lent for a fixed period, usually up to three years, with interest on the full amount and an agreed repayment schedule." },
        { t: "Trade credit", d: "The period a supplier allows its customer to pay for goods or services already received." },
        { t: "Operating lease", d: "A lease that is short compared with the asset's life, with the lessor usually maintaining the asset and bearing the risk that it goes out of date." },
        { t: "Hard-core overdraft", d: "The part of an overdraft that is always in use and so is really long-term borrowing." },
        { t: "Matching principle", d: "The rule that the length of a source of finance should match the length of time the money is needed." }
      ],
      example: {
        scenario: "Brelvex Co needs $240,000 for three months to build up inventory before its busy season, and nothing after. Its bank offers an overdraft at 10% a year on the balance drawn, or a one-year loan of $240,000 at 7%. Spare cash earns nothing.",
        steps: [
          "Overdraft: interest only while the money is drawn: $240,000 x 10% x 3/12 = $6,000.",
          "Loan: interest on the full sum for the year: $240,000 x 7% = $16,800, even though the money is idle for nine months.",
          "The overdraft costs $10,800 less, despite its higher rate, because the need is short.",
          "Risk: the bank could withdraw the overdraft, but the need ends in three months, when sales turn the inventory back into cash."
        ],
        answer: "The overdraft fits a short, seasonal need: it costs $6,000 against $16,800 for the loan."
      },
      traps: [
        { wrong: "The lower interest rate is always cheaper.", right: "Compare interest in $: a loan charges interest on the whole sum even when it is not needed." },
        { wrong: "Trade credit is always free.", right: "It costs any discount given up, and paying late costs goodwill and credit standing." },
        { wrong: "An overdraft is safe for long-term needs.", right: "It is repayable on demand, so funding a long-term asset with it breaks the matching principle." },
        { wrong: "Short-term finance is cheaper, so use it for everything.", right: "It is cheaper but must be renewed often, at unknown rates, and may not be renewed at all." }
      ],
      check: {
        q: "Which finance best suits a need that rises and falls from week to week?",
        options: ["A five-year loan", "An overdraft", "A share issue"],
        answer: 1,
        why: "An overdraft charges interest only on what is drawn, so it follows a changing need at the lowest cost."
      }
    },
    e1b: {
      cap: "Long-term finance",
      tldr: "Long-term finance: equity, preference shares, debt, leases and venture capital, each with its own cost, risk and control.",
      icon: "layers",
      points: [
        { h: "Ordinary shares", t: "Owners' capital: no fixed return and never repaid while the company lives. Shareholders carry the **most risk**, rank last in a liquidation and so expect the **highest return**; they also hold the votes." },
        { h: "Preference shares", t: "A fixed dividend paid **before** ordinary dividends, usually without votes. Dividends are not tax-deductible, so they cost the company more than debt; cumulative ones carry unpaid dividends forward." },
        { h: "Debt", t: "Loan notes (bonds) and bank loans pay **interest**, which is tax-deductible, and are repaid at a set date. Lenders rank ahead of shareholders and often take **security**, so debt is the cheapest source." },
        { h: "Security and covenants", t: "A **fixed charge** is on a named asset, which cannot be sold without consent; a **floating charge** is on a class of assets, such as inventory. **Covenants** limit the borrower, for example on dividends or further borrowing." },
        { h: "Kinds of bond", t: "**Deep discount**: issued far below par with a low coupon. **Zero coupon**: no interest, all return at redemption. **Convertible**: can be exchanged for shares. **With warrants**: a right to buy shares, the bond staying in issue." },
        { h: "Leases", t: "A long lease lets a firm use an asset for most of its life without buying it. **Sale and leaseback** raises cash from a property the firm owns, but it loses future gains on the property and takes on rentals." },
        { h: "Venture capital", t: "Equity, often with some debt, for young or growing firms that banks see as too risky. The investor wants a **high return**, a board seat and an **exit route**, such as a sale or listing." },
        { h: "International bonds", t: "A **Eurobond** is issued in a currency other than that of the country where it is sold, often to many investors at once, giving access to large sums and sometimes lower rates." }
      ],
      visual: {
        kind: "scale", title: "Risk to the investor, and so cost to the company",
        left: { h: "Low risk, low cost", t: "Secured debt: interest first, security, tax relief" },
        right: { h: "High risk, high cost", t: "Ordinary shares: last in line, no fixed return" },
        marks: [
          { at: 10, h: "Secured loan notes" },
          { at: 35, h: "Unsecured debt" },
          { at: 60, h: "Preference shares" },
          { at: 90, h: "Ordinary shares" }
        ]
      },
      terms: [
        { t: "Preference share", d: "A share that pays a fixed dividend before any ordinary dividend and usually carries no vote." },
        { t: "Fixed charge", d: "Security over a named asset, which the borrower may not sell without the lender's agreement." },
        { t: "Floating charge", d: "Security over a class of assets that changes in the normal course of business, such as inventory or receivables." },
        { t: "Covenant", d: "A condition in a loan agreement that limits what the borrower may do, such as how much it may pay in dividends." },
        { t: "Convertible bond", d: "A bond that the holder may exchange for a set number of the company's shares on stated terms." },
        { t: "Warrant", d: "A right, often attached to a bond, to buy new shares at a fixed price within a set period." },
        { t: "Venture capital", d: "Risk capital, mostly equity, invested in young or growing companies by investors seeking a high return and a later exit." },
        { t: "Sale and leaseback", d: "Selling an asset, usually property, to a finance company and leasing it back at once, to raise cash while keeping its use." }
      ],
      example: {
        scenario: "Lanvexo Co has issued convertible bonds trading at $121 per $100 nominal. Each $100 can be converted into 20 shares, now priced at $5.40.",
        steps: [
          "Conversion value = 20 shares x $5.40 = $108 per $100 nominal.",
          "Conversion premium = market value - conversion value = $121 - $108 = $13 per $100.",
          "As a percentage of conversion value: $13 ÷ $108 = 12.0%.",
          "The premium reflects the bond's interest and its floor value as debt if the share price falls, as well as the option to convert later."
        ],
        answer: "The bond trades at a conversion premium of $13 per $100 nominal: investors pay for the safety and the option."
      },
      traps: [
        { wrong: "Preference shares are cheap because the dividend is fixed.", right: "Their dividends are not tax-deductible and they rank behind debt, so they cost more than debt." },
        { wrong: "A convertible must be converted.", right: "The holder chooses; if the share price is low the bond is redeemed for cash instead." },
        { wrong: "Warrants and convertibles are the same.", right: "Exercising a warrant brings in new cash and the bond stays; converting replaces the bond with shares." },
        { wrong: "Venture capitalists invest for the long term only.", right: "They plan an exit, usually within a few years, through a sale or a listing." }
      ],
      check: {
        q: "Why is debt usually the cheapest source of long-term finance?",
        options: ["Lenders rank first and interest is tax-deductible", "Debt never has to be repaid", "Lenders receive a share of profits"],
        answer: 0,
        why: "Lenders take less risk than shareholders and the company gets tax relief on interest, so its after-tax cost is lowest."
      }
    },
    e1c: {
      cap: "Raising equity",
      tldr: "Listed firms raise equity by rights issues, placings or public offers; a rights issue keeps control and shareholders' wealth.",
      icon: "growth",
      points: [
        { h: "Rights issue", t: "New shares offered to **existing shareholders** in proportion to their holdings, at a price below the market. It respects their **pre-emption rights**, so control does not change if they take up their rights." },
        { h: "TERP", t: "The theoretical ex-rights price: (market value of the existing shares + cash raised) ÷ total shares after the issue. The share price is expected to fall to it once the shares trade without the right." },
        { h: "Value of a right", t: "TERP − issue price is the value of the right to buy **one new share**. Divide by the number of existing shares needed for one new share to get the value of the rights on **each existing share**." },
        { h: "Shareholder wealth", t: "A shareholder who **takes up** the rights, or **sells** them, keeps the same wealth (ignoring costs). One who does nothing loses: the share price falls to TERP and nothing is received for the rights." },
        { h: "The issue price", t: "The discount does not change wealth, but a deeper discount means **more shares** for the same cash and less risk of the price falling below the issue price. **Underwriters** buy any shares not taken up, for a fee." },
        { h: "Placing", t: "Shares sold to a few chosen **institutional investors**. Quick and cheap, but it dilutes existing holders' control, so it needs shareholders' consent to set aside pre-emption rights." },
        { h: "Public offer and listing", t: "An **initial public offering** sells shares to the public when a company joins the stock exchange. A listing gives access to equity and lets owners sell, but costs much, brings scrutiny and a takeover risk." },
        { h: "Introduction", t: "An existing company's shares are listed **without new shares** being sold, when they are already widely held. It raises no cash but makes the shares easier to trade." }
      ],
      visual: {
        kind: "compare", title: "Ways of issuing new shares",
        cols: ["Rights issue", "Placing", "Public offer"],
        rows: [
          { h: "Sold to", cells: ["Existing shareholders", "Chosen institutions", "The public"] },
          { h: "Control", cells: ["Unchanged if rights taken up", "Diluted", "Diluted"] },
          { h: "Cost", cells: ["Moderate", "Lowest", "Highest"] },
          { h: "Price", cells: ["At a discount", "Close to market", "Set by the offer"] }
        ]
      },
      terms: [
        { t: "Rights issue", d: "An offer of new shares to existing shareholders in proportion to their holdings, usually at a price below the market price." },
        { t: "Pre-emption rights", d: "The right of existing shareholders to be offered new shares before anyone else, in proportion to what they hold." },
        { t: "Theoretical ex-rights price", d: "The share price expected after a rights issue: the market value of the old shares plus the cash raised, divided by all the shares." },
        { t: "Cum rights", d: "Describes a share that still carries the right to take part in a rights issue." },
        { t: "Placing", d: "A sale of new shares to a small number of chosen investors, usually institutions, rather than to the public." },
        { t: "Initial public offering", d: "The first sale of a company's shares to the public, when it joins a stock exchange." },
        { t: "Underwriting", d: "An agreement by financial institutions, for a fee, to buy any new shares that investors do not take up." }
      ],
      example: {
        scenario: "Pevraxa Co has 12 million shares trading at $3.60 cum rights. It makes a 1 for 3 rights issue at $2.40. Asha holds 3,000 shares.",
        steps: [
          "New shares = 12m ÷ 3 = 4m; cash raised = 4m x $2.40 = $9.6m.",
          "TERP = (3 x $3.60 + 1 x $2.40) ÷ 4 = $13.20 ÷ 4 = $3.30.",
          "Value of a right per new share = $3.30 - $2.40 = $0.90; per existing share = $0.90 ÷ 3 = $0.30.",
          "Asha before: 3,000 x $3.60 = $10,800.",
          "Takes up: 4,000 x $3.30 = $13,200, less $2,400 paid = $10,800. Sells rights: 3,000 x $3.30 + 1,000 x $0.90 = $10,800.",
          "Does nothing: 3,000 x $3.30 = $9,900, a loss of $900."
        ],
        answer: "TERP is $3.30; Asha's wealth stays at $10,800 if she takes up or sells her rights, and falls by $900 if she does nothing."
      },
      traps: [
        { wrong: "A deep discount makes shareholders poorer.", right: "The share price falls to TERP, but the rights are worth the difference: wealth is unchanged if they act." },
        { wrong: "The value of a right is the market price less the issue price.", right: "It is TERP less the issue price, because the price falls to TERP." },
        { wrong: "Value of the right per existing share equals that per new share.", right: "Divide by the existing shares needed for one new share." },
        { wrong: "An introduction raises new money.", right: "It lists shares already in issue; no new shares are sold." }
      ],
      check: {
        q: "To whom does a rights issue offer the new shares?",
        options: ["Chosen institutional investors", "The general public", "Existing shareholders in proportion to holdings"],
        answer: 2,
        why: "A rights issue respects pre-emption rights: existing shareholders are offered new shares pro rata."
      }
    },
    e1d: {
      cap: "Islamic finance",
      tldr: "Islamic finance bans interest (riba) and excessive uncertainty; returns come from trading, renting or sharing in the profits of real assets.",
      icon: "handshake",
      points: [
        { h: "No riba", t: "**Riba**, a set return for lending money, is forbidden: money itself must not earn money. A financier earns by trading, leasing or **sharing in the risk** and reward of a real business or asset." },
        { h: "No gharar, only lawful aims", t: "Contracts must avoid **gharar**, excessive uncertainty or speculation, so terms must be clear. Money must not go into forbidden (haram) activities, such as alcohol or gambling." },
        { h: "Murabaha", t: "The financier buys goods and sells them to the client at **cost plus an agreed mark-up**, paid later. The mark-up is fixed at the start and does not grow if payment is late: like **trade credit**." },
        { h: "Ijara", t: "The financier buys an asset and **rents** it to the client. The financier stays owner and is responsible for **major maintenance** and insurance; rentals may be fixed or variable: like a **lease**." },
        { h: "Mudaraba", t: "One party gives the **capital**, the other the **management**. Profits are shared in an agreed ratio; financial losses fall on the capital provider, the manager losing only time and effort: like **equity**." },
        { h: "Musharaka", t: "A partnership in which **all parties give capital** and may all manage. Profits are shared in an agreed ratio, losses in proportion to **capital** contributed: like **venture capital**." },
        { h: "Sukuk", t: "Certificates of part-ownership of an **asset** or project. Holders earn from what the asset produces, such as rentals, and bear its risks: like a **bond**, but backed by owning a real asset." }
      ],
      visual: {
        kind: "compare", title: "Islamic contracts and their nearest conventional match",
        cols: ["How it earns", "Nearest match"],
        rows: [
          { h: "Murabaha", cells: ["Agreed mark-up on a sale", "Trade credit"] },
          { h: "Ijara", cells: ["Rental for using an asset", "Lease"] },
          { h: "Mudaraba", cells: ["Profit share; capital provider bears loss", "Equity"] },
          { h: "Musharaka", cells: ["Profit share; losses by capital", "Venture capital"] },
          { h: "Sukuk", cells: ["Returns from an owned asset", "Bond"] }
        ]
      },
      terms: [
        { t: "Riba", d: "Interest, or any set return for lending money, which Islamic finance forbids." },
        { t: "Gharar", d: "Excessive uncertainty or speculation in a contract, which Islamic finance forbids." },
        { t: "Murabaha", d: "A sale in which the financier buys goods and sells them to the client at cost plus an agreed mark-up, paid later." },
        { t: "Ijara", d: "An Islamic lease: the financier owns an asset and rents it to the client, keeping responsibility for major maintenance." },
        { t: "Mudaraba", d: "A contract in which one party gives capital and the other manages, profits are shared as agreed and the capital provider bears losses." },
        { t: "Musharaka", d: "An Islamic partnership in which all parties give capital, profits are shared as agreed and losses in proportion to capital." },
        { t: "Sukuk", d: "Islamic certificates giving part-ownership of an asset, whose holders earn from what the asset produces." }
      ],
      example: {
        scenario: "Nuravex Co, which follows Sharia principles, needs a delivery fleet, stock for its shops and money for a new joint project with a partner who will put in capital too.",
        steps: [
          "Fleet: an ijara. The financier buys the vans and rents them to Nuravex, keeping ownership and major maintenance.",
          "Stock: a murabaha. The financier buys the stock and sells it to Nuravex at cost plus a mark-up agreed now, paid in 90 days.",
          "Joint project: a musharaka. Both partners give capital; profits are shared as agreed, losses in proportion to capital.",
          "No contract pays interest: each return comes from a sale, a rental or a share of the project's results."
        ],
        answer: "Ijara for the fleet, murabaha for the stock and musharaka for the joint project."
      },
      traps: [
        { wrong: "Murabaha is interest under another name.", right: "The return is a mark-up on a real sale, fixed at the start, and it does not grow if payment is late." },
        { wrong: "In mudaraba both parties share losses.", right: "The capital provider bears financial losses; the manager loses only time and effort." },
        { wrong: "In ijara the client maintains the asset fully.", right: "The financier, as owner, is responsible for major maintenance and insurance." },
        { wrong: "Sukuk holders are lenders.", right: "They own part of an asset and share its returns and risks." }
      ],
      check: {
        q: "What does Islamic finance forbid as riba?",
        options: ["A share of a business's profit", "A rent for using an asset", "A set return for lending money"],
        answer: 2,
        why: "Riba is interest: a return for lending money regardless of how the business performs."
      }
    },
    e1e: {
      cap: "Retained earnings",
      tldr: "Retained earnings and freed working capital are internal finance; dividends compete with them, shaped by theory, law and cash.",
      icon: "cycle",
      points: [
        { h: "Retained earnings", t: "The main source of finance for most firms: no issue costs, no change in control and quick to use. But they are **not free**: shareholders give up a dividend, so their cost is the **cost of equity**." },
        { h: "Working capital", t: "Collecting debts faster, holding less inventory or taking full credit from suppliers **releases cash** that would otherwise need to be borrowed." },
        { h: "Dividends and financing", t: "Each $1 paid out is $1 not available to invest. A firm with good projects that pays high dividends must raise **new finance**, with its costs, to fund them." },
        { h: "Irrelevance (M&M)", t: "Modigliani and Miller: in a **perfect market** dividend policy does not affect value; only investment does. Shareholders who want cash can sell shares (**home-made dividends**)." },
        { h: "Residual and traditional views", t: "**Residual**: pay out only what is left after funding all positive-NPV projects. **Traditional** (bird in the hand): investors prefer certain dividends now to uncertain gains later, so dividends add value." },
        { h: "In practice", t: "**Legal limits**: dividends only from accumulated realised profits less realised losses. **Covenants** may cap them. **Liquidity**: profit is not cash. **Signalling**: a cut reads as bad news. **Clientele**: investors choose firms for their policy." },
        { h: "Common policies", t: "A **stable** or steadily growing dividend is most common, as it avoids bad signals. A constant **payout ratio** makes dividends swing with earnings." },
        { h: "Alternatives to cash", t: "A **scrip dividend** gives new shares instead of cash, keeping cash in the firm. A **share buyback** returns surplus cash and lifts EPS. A **special dividend** is a one-off payment of surplus cash." }
      ],
      visual: {
        kind: "compare", title: "Dividend theories",
        cols: ["Says", "Rests on"],
        rows: [
          { h: "Irrelevance (M&M)", cells: ["Policy does not affect value", "Perfect market, no taxes or costs"] },
          { h: "Residual", cells: ["Pay out what projects leave", "Projects come first; equity is costly"] },
          { h: "Traditional", cells: ["Dividends now add value", "Certain cash preferred to later gains"] },
          { h: "Signalling", cells: ["Changes carry news", "Managers know more than investors"] }
        ]
      },
      terms: [
        { t: "Retained earnings", d: "Profits kept in the business instead of being paid out as dividends." },
        { t: "Dividend irrelevance", d: "Modigliani and Miller's view that, in a perfect market, dividend policy does not change the value of a company." },
        { t: "Residual dividend policy", d: "Paying as dividends only the earnings left after funding all projects with a positive net present value." },
        { t: "Signalling", d: "The idea that investors read a change in dividends as news from managers about future earnings." },
        { t: "Clientele effect", d: "The tendency of investors to hold shares in companies whose dividend policy suits their needs." },
        { t: "Scrip dividend", d: "A dividend paid in new shares instead of cash." },
        { t: "Share buyback", d: "A company buying back its own shares from shareholders, to return surplus cash." },
        { t: "Payout ratio", d: "Dividends as a percentage of earnings for the year." }
      ],
      example: {
        scenario: "Osvanta Co earned $10m after tax and has 25m shares. Its projects with a positive NPV need $6.5m of equity this year. Last year's dividend was 16 cents a share.",
        steps: [
          "Residual policy: dividend = $10m - $6.5m = $3.5m, or $3.5m ÷ 25m = 14 cents a share.",
          "Last year's 16 cents would cost $4m, leaving $6m, $0.5m short of what the projects need.",
          "A cut from 16 cents to 14 cents may signal bad news, even though the cause is good projects.",
          "Options: keep 16 cents and raise $0.5m elsewhere, or explain the cut, or offer a scrip dividend to keep cash."
        ],
        answer: "A residual policy gives 14 cents; the board must weigh the signal of a cut against the cost of raising $0.5m."
      },
      traps: [
        { wrong: "Retained earnings are a free source of finance.", right: "Shareholders give up dividends, so they expect the cost of equity on what is retained." },
        { wrong: "A company can pay dividends up to its cash balance.", right: "The legal limit is accumulated realised profits less realised losses, and covenants may set a lower one." },
        { wrong: "Profit means cash for dividends.", right: "A profitable firm may lack cash; liquidity limits what it can pay." },
        { wrong: "M&M say dividends never matter.", right: "Only in a perfect market; taxes, costs and signalling make policy matter in practice." },
        { wrong: "Retained earnings of $20m mean $20m to spend.", right: "Retained earnings are a reserve in equity, already invested in assets; only cash, or new finance, pays for a project." },
        { wrong: "A 'discuss' answer names the theories.", right: "Each point earns marks when it is explained and applied to the company's figures and shareholders; restating a calculation or a point that does not fit the company scores nothing." }
      ],
      check: {
        q: "Under a residual dividend policy, what is paid as a dividend?",
        options: ["A fixed share of earnings", "Earnings left after funding positive-NPV projects", "The same amount every year"],
        answer: 1,
        why: "The residual view funds every positive-NPV project first and pays out only what is left."
      }
    }
  },
  questions: [
    // e1a: short-term finance
    {
      id: "e1a-01", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Fenwarix Co, a toy retailer, needs extra cash each year from September to December to build up inventory before the festive season; the amount needed changes week by week. Which source of finance best suits this need?",
      options: ["A five-year bank loan", "A bank overdraft", "An issue of preference shares", "A sale and leaseback of its warehouse"],
      answer: 1,
      wrong: { 0: "A long loan would charge interest all year on money needed for four months.", 2: "Permanent finance for a seasonal need breaks the matching principle and costs more.", 3: "This raises long-term cash and commits the firm to rentals for years." },
      why: "An overdraft charges interest only on the balance drawn, so it follows a short, changing need at the lowest cost: the matching principle.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-02", o: "e1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of a bank overdraft rather than a short-term loan?",
      options: [
        "Interest is charged only on the amount drawn",
        "Repayments follow an agreed schedule",
        "The bank can demand repayment at any time",
        "The full sum is advanced on the first day",
        "The bank cannot withdraw it while its terms are kept"
      ],
      answer: [0, 2],
      wrong: { 1: "A repayment schedule is a feature of a loan; an overdraft has a limit, not a schedule.", 3: "Advancing the full sum at once is how a loan works.", 4: "This describes a loan; an overdraft is repayable on demand." },
      why: "An overdraft is a flexible facility: interest runs only on what is drawn, but the bank may call it in on demand.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-03", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about short-term finance true or false?",
      rows: [
        "Short-term finance usually carries a lower interest rate than long-term finance.",
        "Short-term finance exposes a company to the risk of not being able to renew it.",
        "Taking the full credit period a supplier offers costs nothing if no discount is offered.",
        "For the same need, a loan at a lower interest rate than an overdraft always costs less in $."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Lenders usually accept lower rates for shorter terms, but the borrower must refinance. Paying within agreed terms is free credit. A loan charges interest on the whole sum for the whole term, so for a short or changing need it can cost more in $ than a dearer overdraft.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-04", o: "e1a", type: "num", marks: 2, diff: 2,
      table: { caption: "Corvena Co: cash needed next year", head: ["Months", "Amount needed"], rows: [["Months 1-4", "$300,000"], ["Months 5-12", "$100,000"]] },
      stem: "Corvena Co will need the finance shown. Its bank offers an overdraft at 9% a year, charged on the balance drawn. What would the overdraft interest be for the year? Give your answer to the nearest $.",
      answer: { value: 15000, dp: 0, unit: "$" },
      steps: [
        "Months 1-4: $300,000 x 9% x 4/12 = $9,000.",
        "Months 5-12: $100,000 x 9% x 8/12 = $6,000.",
        "Total overdraft interest = $9,000 + $6,000 = $15,000."
      ],
      why: "Overdraft interest is charged only on the amount drawn and only for as long as it is drawn.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-05", o: "e1a", type: "mc", marks: 2, diff: 3,
      table: { caption: "Lumetra Co: cash needed next year", head: ["Months", "Amount needed"], rows: [["Months 1-3", "$500,000"], ["Months 4-12", "$200,000"]] },
      stem: "Lumetra Co will need the finance shown. It plans a one-year loan of $500,000 at 5% a year, interest charged on the full sum. Cash not needed would be deposited at 2% a year. What is the net interest cost of the loan for the year?",
      options: ["$25,000", "$19,000", "$20,500", "$13,750"],
      answer: 2,
      wrong: { 0: "This ignores the interest earned on the $300,000 not needed in months 4-12.", 1: "This credits deposit interest on $300,000 for twelve months instead of nine.", 3: "This credits the surplus with the loan rate of 5% instead of the deposit rate of 2%." },
      why: "Loan interest = $500,000 x 5% = $25,000. The surplus of $300,000 for 9 months earns $300,000 x 2% x 9/12 = $4,500. Net cost = $25,000 - $4,500 = $20,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-06", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Wenna, treasurer of Halvix Co, suggests easing cash pressure by paying suppliers 30 days later than the agreed terms. No discounts are offered. What is the main cost of her plan?",
      options: [
        "Interest charged by Halvix's bank on the extra credit taken",
        "Damage to supplier goodwill and to Halvix's credit rating",
        "A rise in Halvix's cost of equity",
        "The loss of early settlement discounts"
      ],
      answer: 1,
      wrong: { 0: "The bank is not involved: the extra credit comes from suppliers.", 2: "Late payment to suppliers does not directly change shareholders' required return.", 3: "No discounts are offered, so none is lost." },
      why: "Stretching trade credit beyond terms costs no interest, but suppliers may refuse credit, raise prices or give lower priority, and credit agencies may mark Halvix down.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-07", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "A supplier offers Kevrano Co a discount of 1.5% for paying within 10 days instead of the usual 40 days. What is the cost to Kevrano of taking the full 40 days' credit?",
      options: [
        "Nothing, as the supplier charges no interest",
        "About 20% a year: the 1.5% discount given up for 30 days' extra credit",
        "1.5% a year: the discount given up",
        "Kevrano's overdraft rate on the amount owed"
      ],
      answer: 1,
      wrong: { 0: "Taking the longer credit means giving up the discount, which is a real cost.", 2: "The 1.5% is lost for only 30 days' extra credit; as a yearly rate it is far higher.", 3: "No bank is involved; the cost is the discount given up." },
      why: "Paying $98.50 on day 10 or $100 on day 40 costs 1.5 ÷ 98.5 for 30 days: (100 ÷ 98.5)^(365 ÷ 30) - 1 = 20.2% a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-08", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A bank overdraft is normally repayable on demand. (2) Overdraft interest is usually charged at a variable rate, linked to the bank's base rate. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: overdraft rates usually move with the bank's base rate.", 1: "Statement 1 is also correct: the bank can call in an overdraft at any time.", 3: "Both statements are correct." },
      why: "An overdraft is repayable on demand, and its rate is usually a margin above base rate, so the cost rises when base rate rises.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-09", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage to Torvessa Co of using an operating lease for photocopiers it will need for two years?",
      options: [
        "It avoids a large payment at the start",
        "The lessor usually maintains the machines",
        "The risk of the machines going out of date stays with the lessor",
        "Torvessa gains legal ownership of the machines"
      ],
      answer: 3,
      wrong: { 0: "Rentals spread the cost, so no large outlay is needed: an advantage.", 1: "Maintenance by the lessor is a common advantage of an operating lease.", 2: "A short lease returns the machines to the lessor, who bears obsolescence: an advantage." },
      why: "Under a lease the lessor keeps legal ownership; the lessee only gains the use of the asset for the lease period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-10", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Drumexa Co plans to fund a new factory, expected to earn cash over 20 years, with its bank overdraft. What is the main financial risk of this plan?",
      options: [
        "Interest on the overdraft cannot be deducted for tax",
        "The bank could demand repayment before the factory earns the cash",
        "The overdraft will dilute the control held by existing shareholders",
        "The factory will have to be leased instead of owned"
      ],
      answer: 1,
      wrong: { 0: "Overdraft interest is tax-deductible like other interest.", 2: "Borrowing does not issue shares, so control is not diluted.", 3: "The source of finance does not force a lease." },
      why: "The matching principle: a long-term asset funded with finance repayable on demand leaves the firm exposed if the bank withdraws or reprices the facility.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-11", o: "e1a", type: "mr", marks: 2, diff: 2,
      stem: "Tobias, owner of Garvizo Co, needs $40,000 to buy a delivery van to be used for three years. Which TWO of the following are reasons to use a three-year loan rather than an overdraft?",
      options: [
        "The finance cannot be withdrawn while the loan terms are kept",
        "The loan charges interest only on the amount in use",
        "Repayments can be planned to match the van's working life",
        "The loan will be cheaper if the need varies from week to week",
        "The loan avoids the need to pay any interest"
      ],
      answer: [0, 2],
      wrong: { 1: "Interest only on the amount in use is a feature of an overdraft.", 3: "A varying need suits an overdraft, not a loan.", 4: "A loan charges interest on the full amount." },
      why: "A term loan gives certainty: it is available for the agreed term and its schedule can match the life of the asset it funds.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-12", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Match each need of Pelvoro Co to the source of short-term finance that best suits it.",
      rows: [
        "Materials from a supplier that allows 45 days to pay",
        "Cash that is needed in some weeks and not in others",
        "Specialist equipment needed for two years, then returned"
      ],
      cols: ["Overdraft", "Trade credit", "Operating lease"],
      answer: [1, 0, 2],
      why: "Supplier terms are trade credit; a fluctuating need suits an overdraft, paid only on what is drawn; a short-term need for an asset suits an operating lease.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-13", o: "e1a", type: "mc", marks: 2, diff: 3,
      stem: "Why is short-term finance usually cheaper than long-term finance, yet riskier for the borrower?",
      options: [
        "Lenders take less risk over a short term, but it must be renewed at future rates",
        "Short-term finance is always secured, but its interest is not tax-deductible",
        "Short-term lenders take a share of the borrower's profits, which may become large",
        "Short-term finance has no issue costs, but it dilutes control"
      ],
      answer: 0,
      wrong: { 1: "Short-term finance is not always secured, and its interest is tax-deductible.", 2: "Lenders receive interest, not a share of profits.", 3: "Borrowing does not dilute control; only issuing shares does." },
      why: "Lenders usually ask a lower rate for a shorter commitment (liquidity preference), but the borrower faces renewal risk: rates may rise or the finance may be refused.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-14", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Over the last two years Kestora Co's overdraft has never fallen below $150,000, although it has risen as high as $260,000. What would its bank most likely advise?",
      options: [
        "Repay the overdraft in full from trade credit",
        "Replace the whole overdraft with a share issue",
        "Move $150,000 to a term loan",
        "Raise the overdraft limit to $400,000"
      ],
      answer: 2,
      wrong: { 0: "Stretching suppliers to clear a long-term balance would harm supplier relations.", 1: "Equity for a working capital need is costly and needless.", 3: "A higher limit leaves the long-term part on finance repayable on demand." },
      why: "The $150,000 always drawn is a hard core: long-term borrowing that belongs on a term loan. The overdraft then covers only the part that fluctuates.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-15", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following describes an operating lease?",
      options: [
        "A lease for most of the asset's life, the lessee bearing its risks",
        "A lease that is short compared with the asset's life, the lessor bearing its risks",
        "A loan secured on the asset, with ownership passing at once",
        "A sale of the asset to a lessor, followed by an immediate lease back for its whole life"
      ],
      answer: 1,
      wrong: { 0: "This describes a finance lease.", 2: "A secured loan is borrowing to buy, not a lease.", 3: "This is a sale and leaseback, usually of property, for the long term." },
      why: "An operating lease is short relative to the asset's life; the lessor keeps the risks and rewards of ownership, often including maintenance.",
      rev: ['solve', 'fact']
    },

    // e1b: long-term finance
    {
      id: "e1b-01", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Varnexa Co can raise $10m by issuing 7% preference shares or 7% loan notes. Why would the preference shares cost Varnexa more after tax?",
      options: [
        "Preference dividends must be paid even when there are no profits",
        "Preference dividends are not deductible for tax, unlike interest",
        "Preference shareholders rank ahead of lenders in a liquidation",
        "Preference shares must be repaid sooner than loan notes"
      ],
      answer: 1,
      wrong: { 0: "Preference dividends, like ordinary ones, need distributable profits.", 2: "Preference shareholders rank after lenders, which is why they want more.", 3: "Many preference shares are never repaid; there is no rule that they are repaid sooner." },
      why: "Interest is tax-deductible, so 7% interest costs less than 7% after tax; a preference dividend is paid from after-tax profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-02", o: "e1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of ordinary shares as a source of finance, compared with debt?",
      options: [
        "There is no obligation to pay a set return each year",
        "Payments to holders are tax-deductible",
        "Holders rank first if the company is wound up",
        "Holders expect a higher return because they carry more risk",
        "The finance must be repaid at a fixed date"
      ],
      answer: [0, 3],
      wrong: { 1: "Dividends are paid from after-tax profit; it is interest that is deductible.", 2: "Ordinary shareholders rank last.", 4: "Ordinary shares are permanent capital; debt has a redemption date." },
      why: "Dividends are paid at the directors' discretion, but shareholders rank last and carry the most risk, so they require the highest return.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-03", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the kind of bond it describes.",
      rows: [
        "Gives the right to buy new shares at a fixed price, the bond staying in issue",
        "Pays no interest; all the return comes from redemption above the issue price",
        "Can be exchanged by the holder for a set number of shares",
        "Issued well below par with a low coupon"
      ],
      cols: ["Deep discount bond", "Zero coupon bond", "Convertible bond", "Bond with warrants"],
      answer: [3, 1, 2, 0],
      why: "Warrants are separate rights to buy shares; a zero coupon bond pays nothing until redemption; a convertible is exchanged for shares; a deep discount bond pays a low coupon and is issued far below par.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-04", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Lorvane Bank lends to Ashvira Co with security over Ashvira's inventory and receivables, which Ashvira may keep trading in the normal course of business. What kind of security is this?",
      options: ["A fixed charge", "A floating charge", "A restrictive covenant", "A personal guarantee"],
      answer: 1,
      wrong: { 0: "A fixed charge is over a named asset, which cannot be sold without consent.", 2: "A covenant is a condition limiting the borrower, not security over assets.", 3: "A personal guarantee is a promise by a person, such as a director, not a charge on the firm's assets." },
      why: "A floating charge covers a class of changing assets; the firm deals in them freely until a default makes the charge crystallise.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-05", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "A loan agreement says that Bramzo Co must keep its interest cover above 4 times and may not pay dividends above half of its profit after tax. What are these terms called?",
      options: ["Covenants", "Fixed charges", "Warrants", "Pre-emption rights"],
      answer: 0,
      wrong: { 1: "A fixed charge is security over a named asset.", 2: "A warrant is a right to buy shares.", 3: "Pre-emption rights belong to shareholders, in new share issues." },
      why: "Covenants are conditions in a loan agreement that protect the lender by limiting the borrower's actions or setting financial tests.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-06", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Imara founded Quintevo Ltd, a fast-growing software company. Banks will not lend more because Quintevo has few tangible assets. A venture capital firm offers $5m for a 30% stake. What will the venture capitalist most likely require?",
      options: [
        "A fixed interest rate and security over all of Quintevo's assets",
        "A seat on the board and a planned exit within a few years",
        "A guarantee that dividends will be paid every year",
        "Imara's agreement never to list the company"
      ],
      answer: 1,
      wrong: { 0: "Security and fixed interest are a lender's terms; venture capital is mainly equity.", 2: "Venture capitalists look for capital growth, not a guaranteed dividend.", 3: "A listing is one of the venture capitalist's main exit routes." },
      why: "Venture capitalists take high risk for high returns: they want influence through board seats and an exit, by sale or listing, typically within three to seven years.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-07", o: "e1b", type: "mc", marks: 2, diff: 3,
      stem: "Pinvella Co owns its head office outright and needs $8m for expansion. It is considering a sale and leaseback of the office. Which of the following is a drawback of doing so?",
      options: [
        "Pinvella loses any future rise in the value of the property",
        "Pinvella must move out of the office as soon as the sale completes",
        "Pinvella's shareholders' control is diluted",
        "The cash raised is limited to the property's book value"
      ],
      answer: 0,
      wrong: { 1: "Leasing the property back lets Pinvella keep using it.", 2: "No shares are issued, so control does not change.", 3: "The property is sold at market value, which may exceed book value." },
      why: "Sale and leaseback raises cash while keeping use of the building, but the buyer gains any later rise in value, and Pinvella takes on rentals for many years.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-08", o: "e1b", type: "num", marks: 2, diff: 2,
      stem: "Halzeno Co's convertible bonds trade at $118 per $100 nominal. Each $100 nominal may be converted into 25 ordinary shares, which now trade at $4.20. What is the conversion premium per $100 nominal? Give your answer to the nearest cent.",
      answer: { value: 13, dp: 2, unit: "$" },
      steps: [
        "Conversion value = 25 x $4.20 = $105.00.",
        "Conversion premium = $118.00 - $105.00 = $13.00 per $100 nominal."
      ],
      why: "The conversion premium is the market value of the convertible less its current conversion value.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-09", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Interest on debt is tax-deductible, which lowers its cost to the company. (2) Lenders carry more risk than ordinary shareholders and so require a higher return. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: lenders rank ahead of shareholders and often hold security, so they take less risk.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: tax relief lowers the after-tax cost of debt." },
      why: "Debt is cheaper for two reasons: lenders take less risk than shareholders, and the company gets tax relief on interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-10", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Dunquella Co, based in Country A whose currency is the A$, issues bonds denominated in dollars to investors in several countries outside the United States. What are these bonds called?",
      options: ["Deep discount bonds", "Eurobonds", "Convertible bonds", "Preference shares"],
      answer: 1,
      wrong: { 0: "A deep discount bond is defined by its issue price, not its currency or market.", 2: "Nothing suggests the bonds can be turned into shares.", 3: "Preference shares are equity, not bonds." },
      why: "A Eurobond is issued in a currency other than that of the country or countries where it is sold, usually to investors in many countries.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-11", o: "e1b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a reason for a company to issue convertible bonds rather than straight bonds?",
      options: [
        "Convertibles usually carry a lower coupon",
        "If converted, the debt never has to be repaid in cash",
        "Dilution of earnings per share is delayed until conversion",
        "Existing shareholders' control can never be diluted"
      ],
      answer: 3,
      wrong: { 0: "Investors accept a lower coupon for the option to convert: a reason to issue.", 1: "Conversion replaces the debt with shares, so no cash repayment is needed: a reason.", 2: "New shares appear only on conversion, so dilution comes later: a reason." },
      why: "Conversion creates new shares for the bondholders, so existing holders' control may well be diluted in time.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-12", o: "e1b", type: "num", marks: 2, diff: 2,
      stem: "Rozenta Co issued $20m of bonds in units of $100 nominal, each unit carrying 5 warrants. Each warrant gives the right to buy one new share at $4.00. If every warrant is exercised, how much new cash will Rozenta receive? Give your answer in $ million, to one decimal place.",
      answer: { value: 4, dp: 1, unit: "$m" },
      steps: [
        "Number of bond units = $20m ÷ $100 = 200,000.",
        "Warrants = 200,000 x 5 = 1,000,000.",
        "Cash on exercise = 1,000,000 x $4.00 = $4.0m."
      ],
      why: "Exercising warrants brings in new cash at the exercise price; the bonds stay in issue, unlike a convertible.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-13", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about preference shares true or false?",
      rows: [
        "Preference dividends are paid before ordinary dividends.",
        "Preference shareholders are repaid before ordinary shareholders in a liquidation.",
        "A dividend not paid this year on non-cumulative preference shares must be made up in later years.",
        "Preference shareholders usually have full voting rights."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Preference shares rank ahead of ordinary shares for dividends and, usually, for capital in a liquidation. Only cumulative shares carry arrears forward; a missed non-cumulative dividend is lost. Preference shares usually carry no vote.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-14", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Talvori Co is buying machinery with a working life of 15 years. Under the matching principle, how should it be financed?",
      options: [
        "With an overdraft, as it is the most flexible",
        "With trade credit from the machinery supplier",
        "With long-term finance, such as a long loan",
        "With a three-month loan, renewed when due"
      ],
      answer: 2,
      wrong: { 0: "An overdraft is repayable on demand: a mismatch for a 15-year asset.", 1: "Trade credit lasts weeks, not years.", 3: "Renewing short loans exposes Talvori to refinancing risk for 15 years." },
      why: "Long-term assets should be funded by long-term finance, so the money is not called back before the asset has earned it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-15", o: "e1b", type: "mc", marks: 2, diff: 3,
      stem: "Calzira Co issues a zero coupon bond at $68 that will be redeemed at $100 in eight years. Which is true of this bond from Calzira's point of view?",
      options: [
        "It needs cash each year to pay interest to the bondholders",
        "It needs no cash until a large payment at redemption",
        "It can be exchanged for a fixed number of shares at redemption",
        "It carries a right to buy new shares"
      ],
      answer: 1,
      wrong: { 0: "A zero coupon bond pays no interest.", 2: "Exchange for shares is a feature of a convertible.", 3: "A right to buy shares is a warrant." },
      why: "All the investor's return is the gain from $68 to $100, so Calzira pays nothing until year 8, which eases cash flow now but needs planning for redemption.",
      rev: ['solve', 'fact']
    },

    // e1c: raising equity
    {
      id: "e1c-01", o: "e1c", type: "num", marks: 2, diff: 1,
      stem: "Calbrixa Co has 4 million shares trading at $5.40 cum rights. It makes a 1 for 4 rights issue at $4.20 a share. What is the theoretical ex-rights price? Give your answer in $, to two decimal places.",
      answer: { value: 5.16, dp: 2, unit: "$" },
      steps: [
        "Value of 4 existing shares = 4 x $5.40 = $21.60.",
        "Add 1 new share at $4.20: $21.60 + $4.20 = $25.80 for 5 shares.",
        "TERP = $25.80 ÷ 5 = $5.16."
      ],
      why: "TERP = (market value of existing shares + cash raised) ÷ number of shares after the issue.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-02", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Merovix Co's shares trade at $4.20 cum rights. It makes a 1 for 5 rights issue at $3.00 a share. What is the theoretical value of the rights attached to each existing share?",
      options: ["$1.00", "$1.20", "$0.20", "$0.24"],
      answer: 2,
      wrong: { 0: "$1.00 is the value of the right to buy one new share; five existing shares carry it.", 1: "This is the cum-rights price less the issue price, per new share, instead of TERP less the issue price.", 3: "This divides the cum-rights price less the issue price by 5, instead of using TERP." },
      why: "TERP = (5 x $4.20 + $3.00) ÷ 6 = $24.00 ÷ 6 = $4.00. Value of a right per new share = $4.00 - $3.00 = $1.00; five existing shares give one new share, so each carries $1.00 ÷ 5 = $0.20.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-03", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Bryony holds 3,000 shares in Melzora Co, trading at $3.20 cum rights. Melzora makes a 1 for 3 rights issue at $2.00. If Bryony neither takes up nor sells her rights, by how much does her wealth change, in theory?",
      options: ["No change", "$900 fall", "$1,200 fall", "$2,000 fall"],
      answer: 1,
      wrong: { 0: "Wealth is kept only if she takes up or sells the rights; doing nothing loses their value.", 2: "This uses the cum-rights price less the issue price, not TERP less the issue price, for each of her 1,000 rights.", 3: "$2,000 is what taking up the rights would cost her, not a loss." },
      why: "TERP = (3 x $3.20 + $2.00) ÷ 4 = $2.90. Her 3,000 shares fall from $9,600 to $8,700, a fall of $900, equal to her 1,000 rights x $0.90.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-04", o: "e1c", type: "num", marks: 2, diff: 2,
      stem: "Stanexo Co has 8 million shares and plans a 1 for 4 rights issue. It needs $5.0m after issue costs of $0.2m. At what price must the new shares be issued? Give your answer in $, to two decimal places.",
      answer: { value: 2.6, dp: 2, unit: "$" },
      steps: [
        "New shares = 8m ÷ 4 = 2m.",
        "Gross proceeds needed = $5.0m + $0.2m = $5.2m.",
        "Issue price = $5.2m ÷ 2m = $2.60."
      ],
      why: "The issue must raise the net amount needed plus the issue costs, spread over the new shares the ratio gives.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-05", o: "e1c", type: "mc", marks: 2, diff: 3,
      stem: "Ferzalo Co has 20 million shares trading at $4.00 cum rights. It makes a 1 for 4 rights issue at $3.20 and will invest the cash in a project with an NPV of $5m, which the market had not expected. What will the share price be after the issue, in theory?",
      options: ["$3.84", "$4.04", "$4.25", "$3.40"],
      answer: 1,
      wrong: { 0: "This is the plain TERP, ignoring the project's NPV.", 2: "This adds the NPV to the old value but ignores the new shares and cash.", 3: "This ignores the $16m of cash raised." },
      why: "New shares 5m raise $16m. Value after = $80m + $16m + $5m NPV = $101m, over 25m shares = $4.04.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-06", o: "e1c", type: "num", marks: 2, diff: 3,
      stem: "Orvexa Co's shares trade at $6.00 cum rights. After a 1 for 2 rights issue, the theoretical ex-rights price is $5.60. At what price were the new shares issued? Give your answer in $, to two decimal places.",
      answer: { value: 4.8, dp: 2, unit: "$" },
      steps: [
        "TERP x 3 shares = 2 x $6.00 + issue price.",
        "$5.60 x 3 = $16.80, so issue price = $16.80 - $12.00 = $4.80."
      ],
      why: "Work the TERP formula backwards: three shares after the issue are worth the two old shares plus the cash paid for the new one.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-07", o: "e1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of a placing?",
      options: [
        "Shares are sold to a small number of chosen investors",
        "Shares are offered to existing shareholders in proportion to their holdings",
        "It usually costs less than a public offer",
        "No new shares are issued",
        "It leaves every shareholder's percentage holding unchanged"
      ],
      answer: [0, 2],
      wrong: { 1: "This describes a rights issue.", 3: "A placing issues new shares; an introduction does not.", 4: "Existing holders not in the placing are diluted." },
      why: "A placing sells new shares to chosen, usually institutional, investors: quick and cheap, but it dilutes others' holdings.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-08", o: "e1c", type: "mc", marks: 2, diff: 1,
      stem: "Gideon owns 12% of Vraxel Co. He wants any new shares to be offered to him first, so that he can keep his 12%. Which right protects him?",
      options: ["The right to a dividend", "Pre-emption rights", "A floating charge", "A conversion right"],
      answer: 1,
      wrong: { 0: "A dividend right is about income, not new issues.", 2: "A floating charge is a lender's security.", 3: "A conversion right belongs to holders of convertibles." },
      why: "Pre-emption rights require new shares to be offered to existing holders pro rata first, which is why listed firms raise equity by rights issues.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-09", o: "e1c", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the method of issuing or listing shares.",
      rows: [
        "Shares already widely held are listed; no new shares are sold",
        "New shares are sold to the public when the company first lists",
        "New shares are sold to a few chosen institutions",
        "New shares are offered to existing holders pro rata"
      ],
      cols: ["Rights issue", "Placing", "Initial public offering", "Introduction"],
      answer: [3, 2, 1, 0],
      why: "An introduction raises no cash; an initial public offering sells to the public on listing; a placing goes to chosen investors; a rights issue goes to existing holders.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-10", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a drawback of obtaining a stock exchange listing?",
      options: [
        "The costs of meeting listing and reporting rules",
        "A greater risk of an unwelcome takeover",
        "Pressure from investors for short-term results",
        "Greater difficulty in raising new equity later"
      ],
      answer: 3,
      wrong: { 0: "Compliance with listing rules is a real cost of a listing.", 1: "Freely traded shares can be bought by a bidder.", 2: "Analysts and investors watch each set of results." },
      why: "A listing makes it easier, not harder, to raise new equity, because the shares have a market and a known price.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-11", o: "e1c", type: "mr", marks: 2, diff: 2,
      stem: "The Okafor family owns all of Brenzia Co and is considering a stock exchange listing. Which TWO of the following are reasons to list?",
      options: [
        "It gives access to a wider pool of equity finance",
        "It ensures the family keeps control",
        "It lets family members sell some of their shares",
        "It reduces the information the company must publish",
        "It removes the company's need to pay dividends"
      ],
      answer: [0, 2],
      wrong: { 1: "Selling shares to the public dilutes the family's control.", 3: "Listed companies must publish more, not less.", 4: "Public shareholders usually expect dividends." },
      why: "Listing opens the market for new equity and gives owners a way to realise part of their investment.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-12", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Dalvoro Co plans a rights issue at a small discount to the market price. Its finance director fears the share price might fall below the issue price before the offer closes. What would protect Dalvoro from being left short of cash?",
      options: ["Underwriting the issue", "Making a scrip issue", "Listing by introduction", "Paying a special dividend"],
      answer: 0,
      wrong: { 1: "A scrip issue gives free shares and raises no cash.", 2: "An introduction lists existing shares and raises no cash.", 3: "A special dividend pays cash out." },
      why: "Underwriters agree, for a fee, to buy any shares not taken up, so the company is sure of the cash. A deeper discount is the other way to reduce the risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-13", o: "e1c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about a rights issue. (1) Ignoring costs, the size of the discount does not change the wealth of shareholders who take up or sell their rights. (2) The deeper the discount, the more new shares must be issued to raise the same amount. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: a lower price per share needs more shares for the same cash.", 1: "Statement 1 is also correct: the fall to TERP is offset by the value of the rights.", 3: "Both statements are correct." },
      why: "The price falls to TERP but each right is worth TERP less the issue price, so acting keeps wealth intact; a lower issue price needs more shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-14", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Harvexa Co has 20 million shares trading at $3.00 and needs $12m after issue costs of $0.48m. It will make a rights issue at $2.40. How many new shares must it issue?",
      options: ["5.2 million", "5.0 million", "4.8 million", "4.16 million"],
      answer: 0,
      wrong: { 1: "This ignores the issue costs, which must be raised as well.", 2: "This deducts the issue costs from the amount needed instead of adding them.", 3: "This uses the market price of $3.00 instead of the issue price." },
      why: "Gross proceeds = $12m + $0.48m = $12.48m; at $2.40 a share, 12.48 ÷ 2.40 = 5.2 million shares (about 1 for 3.85).",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-15", o: "e1c", type: "mc", marks: 2, diff: 1,
      stem: "A theoretical ex-rights price is the share price ________. Which words correctly complete this sentence?",
      options: [
        "at which the new shares are offered",
        "expected once the shares trade without the right",
        "before the rights issue is announced",
        "at which the underwriters must buy any unsold shares"
      ],
      answer: 1,
      wrong: { 0: "That is the issue price, set below the market price.", 2: "That is the cum-rights market price.", 3: "Underwriters buy at the issue price." },
      why: "TERP is the expected price once shares go ex rights: the value of the old shares plus the new cash, over the larger number of shares.",
      rev: ['solve', 'fact']
    },

    // e1d: Islamic finance
    {
      id: "e1d-01", o: "e1d", type: "mc", marks: 2, diff: 1,
      stem: "In Islamic finance, what is riba?",
      options: [
        "A share of a venture's profits",
        "Excessive uncertainty in a contract",
        "Interest, a set return for lending money",
        "A mark-up on goods sold on deferred payment terms"
      ],
      answer: 2,
      wrong: { 0: "Profit sharing is how mudaraba and musharaka earn, which is allowed.", 1: "Excessive uncertainty is gharar.", 3: "A mark-up on a real sale is murabaha, which is allowed." },
      why: "Riba is a return for the use of money regardless of how the venture performs; Islamic finance forbids it, as money must not earn money by itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-02", o: "e1d", type: "match", marks: 2, diff: 2,
      stem: "Match each Islamic contract to the conventional finance it most resembles.",
      rows: ["Murabaha", "Ijara", "Mudaraba", "Sukuk"],
      cols: ["Lease", "Trade credit", "Equity", "Bond"],
      answer: [1, 0, 2, 3],
      why: "Murabaha is a sale on deferred terms (trade credit); ijara a rental (lease); mudaraba profit-sharing with the capital provider bearing losses (equity); sukuk tradeable certificates of asset ownership (bond).",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-03", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Zaid's company needs machinery. Darvali Bank buys the machinery for $200,000 and sells it at once to the company for $216,000, payable in 12 monthly instalments. Which contract is this?",
      options: ["Ijara", "Murabaha", "Mudaraba", "Musharaka"],
      answer: 1,
      wrong: { 0: "In ijara the bank keeps ownership and rents the asset.", 2: "Mudaraba is a profit-sharing venture, not a sale.", 3: "Musharaka is a partnership in which all parties give capital." },
      why: "Murabaha: the bank buys the asset and sells it on at cost plus a mark-up agreed at the start, paid later.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-04", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Razeva Co needs a crane for five years. Its Islamic bank buys the crane and Razeva pays the bank a monthly rental for its use. Which contract is this?",
      options: ["Sukuk", "Musharaka", "Ijara", "Murabaha"],
      answer: 2,
      wrong: { 0: "Sukuk are certificates of asset ownership held by investors.", 1: "Musharaka is a partnership with shared capital.", 3: "In murabaha the bank sells the asset to the client for a deferred price; here Razeva pays rent for its use." },
      why: "Ijara is the Islamic lease: the financier buys the asset and earns rentals from the client for its use.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-05", o: "e1d", type: "mc", marks: 2, diff: 3,
      stem: "Under a mudaraba, Fatima provides all the capital and Omar manages the venture. The venture makes a loss. How is the loss borne?",
      options: [
        "Equally by Fatima and Omar",
        "By Omar alone, as manager",
        "By Fatima as to the money; Omar loses his time and effort",
        "In the same ratio as the profit share they agreed at the start"
      ],
      answer: 2,
      wrong: { 0: "Equal sharing is not the rule; losses follow capital, and only Fatima gave capital.", 1: "The manager does not bear financial losses unless he was negligent.", 3: "Profits follow the agreed ratio; losses do not." },
      why: "In mudaraba the capital provider (rab al mal) bears financial losses; the manager (mudarib) gives up only the reward for his work.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-06", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Halim and Sara set up a musharaka. Halim gives three-quarters of the capital and Sara a quarter; they agree to share profits equally. How will any loss be shared?",
      options: ["Equally, in the same way as the profits are shared", "Three-quarters by Halim and a quarter by Sara", "By Halim alone, as the larger investor", "By Sara alone, as the smaller investor"],
      answer: 1,
      wrong: { 0: "The agreed ratio applies to profits; losses follow capital.", 2: "Both partners gave capital, so both bear losses.", 3: "Both partners gave capital, so both bear losses." },
      why: "In musharaka profits are shared in the ratio agreed, but losses are shared in proportion to the capital each partner contributed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-07", o: "e1d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are principles of Islamic finance?",
      options: [
        "Interest may not be charged on money lent",
        "Lenders must receive a fixed return whatever happens",
        "Contracts must avoid excessive uncertainty",
        "Finance may go to any lawful business, including gambling",
        "Returns must be fixed at the start in every contract"
      ],
      answer: [0, 2],
      wrong: { 1: "A fixed return regardless of outcome is riba.", 3: "Gambling is forbidden (haram), so it cannot be financed.", 4: "Profit-sharing contracts such as mudaraba have returns that depend on results." },
      why: "Islamic finance forbids riba and gharar, and money may be used only for activities allowed by Sharia.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-08", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "What do investors in sukuk hold?",
      options: [
        "A promise of fixed interest from the issuer each year until redemption",
        "Part-ownership of an asset, earning from what it produces",
        "A right to buy shares at a fixed price",
        "An unsecured loan to a bank"
      ],
      answer: 1,
      wrong: { 0: "Fixed interest would be riba.", 2: "A right to buy shares is a warrant.", 3: "Sukuk are backed by owning an asset, not a loan." },
      why: "Sukuk give holders a share in an asset or project, such as rentals from property, and with it a share of the asset's risks.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-09", o: "e1d", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about murabaha. (1) The mark-up is agreed at the start, and payment may be made later. (2) The financier may raise the mark-up if the buyer pays late. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: raising the mark-up for time would be riba.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the mark-up is fixed at the start." },
      why: "The mark-up is fixed when the sale is agreed. It cannot grow with time, since that would be a return on money; any late-payment charge is usually given to charity.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-10", o: "e1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about ijara true or false?",
      rows: [
        "The financier keeps ownership of the asset.",
        "The client is responsible for major maintenance and insurance.",
        "Rentals may be fixed or variable.",
        "Ijara is the Islamic form of a share issue."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Ijara is a lease: the financier owns the asset and bears major maintenance and insurance, while day-to-day upkeep falls on the user; rentals can be fixed or variable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-11", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "An Islamic bank refuses a contract because its terms leave unclear what is being sold and when it will be delivered. Which principle is the bank applying?",
      options: ["The ban on riba", "The ban on gharar", "The ijara rule", "The mudaraba rule"],
      answer: 1,
      wrong: { 0: "Riba is interest; nothing here is a return on lending.", 2: "Ijara is a type of contract, not the principle at stake.", 3: "Mudaraba is a type of contract, not the principle at stake." },
      why: "Gharar is excessive uncertainty or ambiguity in a contract; Islamic finance requires clear terms on what is traded and when.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-12", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a way in which Islamic finance earns a return?",
      options: [
        "A mark-up on goods sold",
        "Rentals paid for the use of an asset it owns",
        "A share of a venture's profit",
        "A fixed percentage on the money lent"
      ],
      answer: 3,
      wrong: { 0: "A mark-up on a sale is the return in murabaha.", 1: "Rentals are the return in ijara and many sukuk.", 2: "Profit shares are the return in mudaraba and musharaka." },
      why: "A fixed return on money lent is riba. Islamic returns come from trade, rentals or shared profits linked to real assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-13", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Baqiro Co and an investor each contribute capital to a new factory and both take part in running it, sharing profits 60:40. Which contract is this, and which conventional finance does it most resemble?",
      options: [
        "Mudaraba, like equity",
        "Musharaka, like venture capital",
        "Ijara, like a lease",
        "Murabaha, like trade credit from a supplier"
      ],
      answer: 1,
      wrong: { 0: "In mudaraba only one party gives capital and the other manages.", 2: "Ijara is a rental, with no profit sharing.", 3: "Murabaha is a sale at a mark-up, with no profit sharing." },
      why: "Both parties give capital and may both manage: musharaka, a joint venture like venture capital, with losses shared in proportion to capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-14", o: "e1d", type: "mc", marks: 2, diff: 1,
      stem: "Nadia's company asks an Islamic bank to fund a new casino. Why will the bank refuse?",
      options: [
        "Casinos earn too little profit",
        "Gambling is a forbidden activity under Sharia",
        "Islamic banks lend only to individuals",
        "The bank can only offer interest-bearing loans"
      ],
      answer: 1,
      wrong: { 0: "The reason is ethical, not the level of profit.", 2: "Islamic banks finance businesses as well as people.", 3: "Islamic banks do not offer interest-bearing loans." },
      why: "Islamic finance may only support activities allowed by Sharia; gambling, alcohol and similar activities are haram.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-15", o: "e1d", type: "mc", marks: 2, diff: 3,
      stem: "How does Islamic finance most differ from conventional finance?",
      options: [
        "Returns are tied to real assets and shared risk, not to money lent",
        "It offers only short-term finance",
        "It may only be used by companies in certain countries",
        "Its returns are always lower than those of conventional finance"
      ],
      answer: 0,
      wrong: { 1: "Sukuk, ijara and musharaka can all be long-term.", 2: "Islamic finance is used by companies and investors in many countries.", 3: "Returns depend on the asset or venture; they are not always lower." },
      why: "Islamic finance links the financier's return to trade, ownership or a share in the venture's results, so the financier shares risk instead of earning interest.",
      rev: ['solve', 'fact']
    },

    // e1e: internal finance and dividend policy
    {
      id: "e1e-01", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Thornexa Co follows a residual dividend policy. It earned $8m after tax and has positive-NPV projects costing $6m, to be financed 25% by new debt and the rest by retained earnings. What dividend should it pay?",
      options: ["$2.0m", "$3.5m", "$4.5m", "$8.0m"],
      answer: 1,
      wrong: { 0: "This ignores the $1.5m of the projects funded by debt.", 2: "This is the equity the projects need, not what is left over.", 3: "Paying out all earnings would leave the projects unfunded." },
      why: "Equity needed = $6m x 75% = $4.5m. The residual left for dividends = $8m - $4.5m = $3.5m.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-02", o: "e1e", type: "num", marks: 2, diff: 1,
      stem: "Kinvora Co pays out 40% of its earnings as dividends. This year it earned $6m after tax and has 20 million shares. What dividend per share will it pay? Give your answer in cents, to the nearest cent.",
      answer: { value: 12, dp: 0, unit: "cents" },
      steps: [
        "Total dividend = $6m x 40% = $2.4m.",
        "Dividend per share = $2.4m ÷ 20m = $0.12 = 12 cents."
      ],
      why: "A constant payout ratio pays the same share of each year's earnings, so the dividend moves with earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-03", o: "e1e", type: "num", marks: 2, diff: 3,
      stem: "Elvaro Co has 60 million shares and earnings after tax of $12m. It plans to buy back 6 million shares at $3.00 each, using cash that now earns 2% a year after tax. What will earnings per share be after the buyback? Give your answer in cents, to two decimal places.",
      answer: { value: 21.56, dp: 2, unit: "cents" },
      steps: [
        "Cash used = 6m x $3.00 = $18m.",
        "Income lost = $18m x 2% = $0.36m, so earnings fall to $12m - $0.36m = $11.64m.",
        "Shares after = 60m - 6m = 54m.",
        "EPS = $11.64m ÷ 54m = 21.56 cents (up from 20 cents)."
      ],
      why: "A buyback cuts the number of shares, raising EPS, but the cash used no longer earns income, which must come off earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-04", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Ravexa Co declares a dividend of 20 cents a share and offers a scrip alternative, with new shares valued at $4.00 each. Lena holds 3,000 shares and takes the scrip. How many new shares does she receive?",
      options: ["600", "120", "150", "750"],
      answer: 2,
      wrong: { 0: "This is her cash dividend in dollars, not a number of shares.", 1: "This values the dividend at 16 cents a share instead of 20 cents.", 3: "This divides her shares by the $4.00 price, leaving out the dividend per share." },
      why: "Cash dividend = 3,000 x $0.20 = $600; at $4.00 a share, $600 ÷ $4.00 = 150 new shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-05", o: "e1e", type: "mc", marks: 2, diff: 3,
      table: { caption: "Wescora Co: equity", head: ["Item", "$m"], rows: [["Share capital", "10.0"], ["Share premium", "2.0"], ["Revaluation surplus (unrealised)", "1.5"], ["Retained earnings (all realised)", "4.2"]] },
      stem: "From the extract shown, what is the most Wescora Co may legally pay as a dividend?",
      options: ["$4.2m", "$5.7m", "$6.2m", "$17.7m"],
      answer: 0,
      wrong: { 1: "This adds the revaluation surplus, which is unrealised.", 2: "This adds share premium, which is not distributable.", 3: "This is total equity, most of which is capital." },
      why: "Dividends may be paid only from accumulated realised profits less accumulated realised losses: here the retained earnings of $4.2m.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-06", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "According to Modigliani and Miller, why is dividend policy irrelevant to the value of a company in a perfect market?",
      options: [
        "Shareholders prefer capital gains to dividends",
        "Value depends on investment decisions, and shareholders can sell shares to create their own income",
        "Dividends are taxed more heavily than gains",
        "Companies always pay out all their earnings"
      ],
      answer: 1,
      wrong: { 0: "M&M assume investors are indifferent between dividends and gains.", 2: "A perfect market has no taxes.", 3: "M&M do not assume full payout; the point is that payout does not matter." },
      why: "In a perfect market the firm's value comes from its investments. A shareholder wanting cash can sell shares (home-made dividends) at no cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-07", o: "e1e", type: "mr", marks: 2, diff: 2,
      stem: "Imogen, finance director of Harzeni Co, wants to raise the dividend sharply. Which TWO of the following could stop her in practice?",
      options: [
        "A loan covenant capping dividends at half of profit",
        "The cash balance needed to pay the dividend",
        "The company's high share price",
        "A low rate of tax on dividends for shareholders",
        "Strong demand for the company's products"
      ],
      answer: [0, 1],
      wrong: { 2: "A high share price does not limit what may be paid.", 3: "Low tax on dividends would make shareholders more willing to receive them.", 4: "Strong demand supports, rather than limits, a higher dividend." },
      why: "Covenants can set a legal ceiling on dividends, and dividends need cash: a profitable firm may lack the liquidity to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-08", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Ambrovic Co cuts its dividend for the first time in 15 years to fund a new project, and its share price falls 12% that day. Which idea best explains the fall?",
      options: ["The clientele effect", "Signalling", "Dividend irrelevance", "The residual theory"],
      answer: 1,
      wrong: { 0: "The clientele effect is about investors choosing firms by policy; it does not explain an immediate fall on news.", 2: "Irrelevance predicts no effect on value.", 3: "The residual theory suggests the cut is sensible, not that the price should fall." },
      why: "Investors take dividend changes as news from managers about future earnings; a surprise cut is read as bad news, whatever the reason.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-09", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Retired investors hold shares in Saxilo Co for its high, steady dividends. Saxilo switches to paying no dividend and reinvesting everything. Many of these investors sell and are replaced by investors seeking growth. What is this an example of?",
      options: ["Signalling", "The clientele effect", "Home-made dividends", "A scrip dividend"],
      answer: 1,
      wrong: { 0: "Signalling is about the news in a change, not who holds the shares.", 2: "Home-made dividends mean selling shares for income; here investors switch companies.", 3: "No shares are given in place of a dividend." },
      why: "Investors pick companies whose dividend policy suits them; a change in policy changes the clientele, with costs for those who switch.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-10", o: "e1e", type: "match", marks: 2, diff: 2,
      stem: "Match each action to what it is.",
      rows: [
        "A one-off payment of surplus cash to shareholders",
        "New shares issued instead of a cash dividend",
        "The company buys its own shares from shareholders"
      ],
      cols: ["Scrip dividend", "Share buyback", "Special dividend"],
      answer: [2, 0, 1],
      why: "A special dividend returns surplus cash once; a scrip dividend keeps cash by paying in shares; a buyback returns cash and reduces the number of shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-11", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about retained earnings. (1) Using retained earnings involves no issue costs. (2) Retained earnings are a free source of finance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: shareholders give up dividends and expect the cost of equity.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: no shares are issued, so there are no issue costs." },
      why: "Retained earnings avoid issue costs and changes in control, but they have an opportunity cost: the return shareholders require, the cost of equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-12", o: "e1e", type: "num", marks: 2, diff: 2,
      stem: "Morvexa Co's policy is to raise its dividend per share by 5% every year. Last year's dividend was 20 cents a share. It has 40 million shares and expects earnings after tax of $14m this year. How much of this year's earnings will be retained to finance investment? Give your answer in $ million, to one decimal place.",
      answer: { value: 5.6, dp: 1, unit: "$m" },
      steps: [
        "Dividend per share = 20 cents x 1.05 = 21 cents.",
        "Total dividend = 40m x $0.21 = $8.4m.",
        "Retained earnings = $14m - $8.4m = $5.6m."
      ],
      why: "With a steadily growing dividend the payout is set first, so retained earnings, the internal finance left for investment, take up every swing in earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-13", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "The view that shareholders value a dividend now more than an uncertain gain later, so that a higher payout raises share value, is called ________. Which words correctly complete this sentence?",
      options: [
        "the residual theory",
        "dividend irrelevance",
        "the traditional or bird-in-the-hand view",
        "the clientele effect"
      ],
      answer: 2,
      wrong: { 0: "The residual theory pays out only what investment leaves.", 1: "Irrelevance says payout does not affect value.", 3: "The clientele effect is about investors choosing firms that suit them." },
      why: "The traditional view holds that cash now is more certain than future gains, so investors pay more for shares with higher dividends.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-14", o: "e1e", type: "num", marks: 2, diff: 1,
      stem: "Pelzaro Co earned $9m after tax this year, has 30 million shares and will pay total dividends of $3.6m. What is its dividend cover? Give your answer to one decimal place.",
      answer: { value: 2.5, dp: 1, unit: "times" },
      steps: [
        "EPS = $9m ÷ 30m = 30 cents; DPS = $3.6m ÷ 30m = 12 cents.",
        "Dividend cover = 30 ÷ 12 = 2.5 times (or $9m ÷ $3.6m)."
      ],
      why: "Dividend cover = earnings ÷ dividends: how many times the dividend could be paid from the year's earnings; its inverse is the payout ratio.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-15", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason for a company to buy back its own shares?",
      options: [
        "To return cash it has no profitable use for",
        "To raise earnings per share",
        "To increase gearing towards a target level",
        "To increase the cash available for new projects"
      ],
      answer: 3,
      wrong: { 0: "Returning surplus cash is the main reason for a buyback.", 1: "Fewer shares usually means a higher EPS.", 2: "Less equity raises gearing." },
      why: "A buyback pays cash out of the company; it reduces, not increases, the cash available for investment.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-16", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Varnel Co's statement of financial position shows ordinary share capital of $5m, made up of shares with a nominal value of $0.25 each, and a share premium of $11m. The share price is $3.00. To fund a new distribution centre, the board plans a 1 for 4 rights issue at $2.40 a share and expects every shareholder to take up the rights. How much cash will the issue raise, before issue costs?",
      options: ["$3.0m", "$15.0m", "$9.6m", "$12.0m"],
      answer: 3,
      wrong: { 0: "This takes the $5m of share capital as 5m shares. At $0.25 nominal there are 20m shares, so the issue adds 5m new shares, not 1.25m.", 1: "This prices the new shares at the market price of $3.00, not the issue price of $2.40.", 2: "This issues 4m new shares, as a 1 for 5 issue would; 1 for 4 on 20m shares is 5m." },
      why: "Shares in issue = $5m ÷ $0.25 = 20m. A 1 for 4 issue adds 20m ÷ 4 = 5m shares, raising 5m x $2.40 = $12.0m. The nominal value is never the share count, and the share premium does not change it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-16", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Hartwell Co's statement of financial position shows retained earnings of $14m, cash of $0.6m and a bank overdraft of $1.1m. Its sales director, Priya, says: 'We have $14m of retained earnings sitting in the business, so we can pay for the $5m warehouse ourselves without raising any new finance.' Which of the following is the correct response to Priya?",
      options: [
        "Retained earnings are part of equity, not cash; Hartwell has only $0.6m of cash",
        "She is right: retained earnings can be spent on any investment the board approves",
        "She is right, but only if the warehouse has a positive NPV at the cost of equity",
        "Retained earnings can pay for it once they are transferred into share capital"
      ],
      answer: 0,
      wrong: { 1: "Retained earnings record past profits kept in the business. That money has already been spent on assets, so it cannot be spent again.", 2: "A positive NPV shows the warehouse is worth having; it does not create the cash to pay for it.", 3: "A transfer to share capital (a bonus issue) moves one part of equity to another and raises no cash." },
      why: "Retained earnings are the profits kept in the business since it began, shown within equity. They are matched by assets of every kind, not by a cash balance. Hartwell is overdrawn, so it must raise finance or release cash, for example from working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-17", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Pellow Co made a profit after tax of $5m this year, and its accumulated realised profits, less realised losses, are $9m. A covenant on its bank loan limits dividends to 40% of the year's profit after tax. After its committed payments, Pellow will have $1.5m of cash available, and the board's policy is never to borrow to pay a dividend. What is the largest cash dividend Pellow can pay this year within the law, the covenant and its own cash policy?",
      options: ["$9.0m", "$2.0m", "$1.5m", "$5.0m"],
      answer: 2,
      wrong: { 0: "This is the legal limit only, the distributable profits. The covenant and the cash available are both tighter.", 1: "This is the covenant limit (40% x $5m), but Pellow has only $1.5m of cash and will not borrow.", 3: "The year's profit is not the legal limit, and this ignores both the covenant and the cash available." },
      why: "A dividend must meet every limit at once: the law ($9m of distributable profits), the covenant ($2.0m) and liquidity ($1.5m). The tightest is cash: profit is not cash, so the most Pellow can pay is $1.5m.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-18", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Ambrook Co has raised its dividend by about 5% a year for ten years, and many of its shareholders are retired investors who rely on the income. This year the board has found several projects with positive NPVs and proposes to halve the dividend to fund them from retained earnings, without explaining the reason to the market. What is the most likely immediate effect on Ambrook's share price?",
      options: [
        "It rises, as investors value the retained cash at the projects' NPV",
        "It falls, as the cut is read as a sign that earnings will fall",
        "It stays the same, as dividend policy does not affect value",
        "It rises, as lower dividends cut the shareholders' income tax"
      ],
      answer: 1,
      wrong: { 0: "That would follow only if investors knew about the projects. Unexplained, the cut is read as bad news.", 2: "Dividend irrelevance (Modigliani and Miller) holds only in a perfect market, with no information gap and no clientele effect.", 3: "Retired investors who rely on the income want the dividend; a tax saving appeals only to a clientele that prefers capital gains." },
      why: "Signalling: managers know more than investors, so an unexplained cut after years of steady rises suggests lower future earnings. The clientele effect adds to it, as income-seeking holders sell. Explaining the projects first would soften the fall.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-19", o: "e1e", type: "num", marks: 2, diff: 2,
      stem: "Corrigan Co expects a profit after tax of $12.0m this year and follows a residual dividend policy. Its projects with positive NPVs need $8.4m this year, which the board will fund entirely from retained earnings. Corrigan's ordinary share capital is $10.0m, in shares with a nominal value of $0.25 each, and it has no preference shares. What dividend per share will Corrigan pay this year? Give your answer in cents to one decimal place.",
      answer: { value: 9, dp: 1, unit: "cents" },
      steps: [
        "Shares in issue = $10.0m ÷ $0.25 = 40m (not 10m).",
        "Residual dividend = $12.0m - $8.4m = $3.6m.",
        "Dividend per share = $3.6m ÷ 40m = $0.090, or 9.0 cents."
      ],
      why: "Under a residual policy, projects are funded first and only what is left is paid out: $3.6m. The share count comes from the nominal value: $10.0m ÷ $0.25 = 40m shares. Taking 10m shares would give 36 cents.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e1-01", area: "e", o: ["e1c", "e1e"],
      scenario: "Wrenzola Co is a listed company with 50 million shares, trading at $2.80. It earned $10m after tax last year and paid a dividend of 12 cents a share. Its board has identified projects with a positive NPV that need $8m of new equity this year. Directors are discussing three ways to fund them: keep more of this year's earnings, which are expected to be $10m again; offer shareholders a scrip dividend; or raise new shares. Its main loan agreement requires that dividends do not exceed 60% of profit after tax. Some directors fear that a lower dividend would upset the pension funds that hold most of the shares.",
      table: { caption: "Wrenzola Co: key figures", head: ["Item", "Amount"], rows: [["Shares in issue", "50 million"], ["Share price", "$2.80"], ["Expected profit after tax this year", "$10m"], ["Dividend last year", "12 cents a share"], ["New equity needed", "$8m"], ["Covenant: maximum dividend", "60% of profit after tax"]] },
      items: [
        {
          id: "mtq-e1-01-1", type: "mc", marks: 2, diff: 1,
          stem: "If Wrenzola follows a residual dividend policy this year, what dividend per share will it pay?",
          options: ["12 cents", "4 cents", "16 cents", "20 cents"],
          answer: 1,
          wrong: { 0: "This keeps last year's dividend, which leaves the projects $4m short.", 2: "This divides the equity needed, not what is left, by the shares.", 3: "This pays out all earnings, leaving nothing for the projects." },
          why: "Residual = $10m - $8m = $2m; $2m ÷ 50m shares = 4 cents.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the highest dividend per share the loan covenant allows Wrenzola to pay this year? Give your answer in cents, to the nearest cent.",
          answer: { value: 12, dp: 0, unit: "cents" },
          steps: [
            "Maximum total dividend = 60% x $10m = $6m.",
            "Per share = $6m ÷ 50m = $0.12 = 12 cents."
          ],
          why: "The covenant caps dividends at 60% of profit after tax, so last year's 12 cents is the most that can be paid.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-3", type: "num", marks: 2, diff: 2,
          stem: "Wrenzola declares a 12-cent dividend with a scrip alternative, new shares valued at the current share price. If holders of 40% of the shares take the scrip, how many new shares will be issued? Give your answer to the nearest whole share.",
          answer: { value: 857143, dp: 0, unit: "shares" },
          steps: [
            "Shares whose holders take scrip = 50m x 40% = 20m.",
            "Dividend they give up = 20m x $0.12 = $2.4m.",
            "New shares = $2.4m ÷ $2.80 = 857,142.86, so 857,143 to the nearest share."
          ],
          why: "Scrip shares = dividend given up ÷ the value set on each new share; the $2.4m stays in the company as finance.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Wrenzola's choices true or false?",
          rows: [
            "Cutting the dividend to fund the projects avoids issue costs.",
            "A cut in the dividend may be read by the market as bad news.",
            "Retained earnings cost Wrenzola nothing because no cash leaves the firm.",
            "Under Modigliani and Miller's view, the dividend decision would change Wrenzola's value."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Retaining earnings has no issue costs, but a cut may signal bad news. Retained earnings carry the cost of equity. M&M say dividend policy does not affect value in a perfect market.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-5", type: "mr", marks: 2, diff: 2,
          stem: "If Wrenzola raises the $8m by issuing new shares instead, which TWO of the following are true of a rights issue compared with a placing?",
          options: [
            "Existing holders can keep their share of control",
            "It is usually quicker and cheaper",
            "It needs no shareholder approval of any kind",
            "It respects shareholders' pre-emption rights",
            "The shares must be sold at the market price"
          ],
          answer: [0, 3],
          wrong: { 1: "A placing is usually quicker and cheaper.", 2: "Issuing shares needs authority from shareholders either way.", 4: "Rights issues are usually priced at a discount." },
          why: "A rights issue offers new shares pro rata to existing holders, respecting pre-emption rights and letting them keep their percentage.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e1-01", area: "e", o: ["e1b", "e1c"],
      scenario: "Tarnexa Co is a listed manufacturer of commercial refrigeration units. It has 24 million ordinary shares in issue, trading at $4.80 each cum rights, and $30m of 6% loan notes, redeemable in eight years. The directors want to raise $18m to build a second factory, which is expected to add $2.5m a year to operating profit from next year. They are considering two ways of raising the money. Option 1 is a 1 for 4 rights issue at $3.00 a share, which would be underwritten. Option 2 is a new issue of $18m of 7% loan notes, redeemable in ten years, secured on the new factory. The company pays tax at 25%. The existing loan notes carry a covenant that interest cover, measured as operating profit divided by interest, must not fall below 4 times. The company's main shareholders are pension funds and the founding family, which owns 30% of the shares and has said it does not wish to see its stake diluted. Tarnexa's sector has an average gearing (book value of debt to book value of equity) of about 60%. Analysts expect sales of refrigeration units to grow, but the sector's profits have swung widely over the last decade with the price of steel. Tarnexa has paid a dividend of 20 cents a share for each of the last three years, and the pension funds value this steady income. The rights issue would take about two months to complete; the loan notes could be arranged in about one month. Ellis Varga, a private investor, owns 10,000 Tarnexa shares and has $7,500 in cash, and has asked how a rights issue would affect him.",
      table: { caption: "Tarnexa Co: figures for the year just ended", head: ["Item", "$m"], rows: [["Operating profit", "16.0"], ["Interest on 6% loan notes", "1.8"], ["Profit before tax", "14.2"], ["Tax at 25%", "3.55"], ["Profit after tax", "10.65"], ["Book value of equity", "60.0"], ["Book value of debt", "30.0"]] },
      items: [
        {
          id: "cr-e1-01-1", type: "fill", marks: 5, diff: 2, unit: "Option 1",
          stem: "For Option 1, the rights issue, complete the following.",
          lines: [
            { t: "Number of new shares issued (million, one decimal place)", gap: { value: 6, dp: 1 } },
            { t: "Theoretical ex-rights price ($, two decimal places)", gap: { value: 4.44, dp: 2 } },
            { t: "Value of the right to buy one new share ($, two decimal places)", gap: { value: 1.44, dp: 2 } },
            { t: "Value of the rights attached to each existing share ($, two decimal places)", gap: { value: 0.36, dp: 2 } },
            { t: "Market capitalisation after the issue, in theory ($m, one decimal place)", gap: { value: 133.2, dp: 1 } }
          ],
          steps: [
            "New shares = 24m ÷ 4 = 6.0m; cash raised = 6m x $3.00 = $18m.",
            "TERP = (4 x $4.80 + 1 x $3.00) ÷ 5 = $22.20 ÷ 5 = $4.44.",
            "Value of a right per new share = $4.44 - $3.00 = $1.44.",
            "Per existing share = $1.44 ÷ 4 = $0.36.",
            "Market capitalisation = 30m x $4.44 = $133.2m (= $115.2m + $18m)."
          ],
          why: "TERP spreads the value of the old shares plus the new cash over all the shares; each right is worth TERP less the issue price.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e1-01-2", type: "fill", marks: 4, diff: 2, unit: "Ellis Varga",
          stem: "Ignoring costs, complete the following for Ellis Varga under Option 1.",
          lines: [
            { t: "Value of his shares if he takes up all his rights ($, nearest $)", gap: { value: 55500, dp: 0 } },
            { t: "Cash received if he sells all his rights ($, nearest $)", gap: { value: 3600, dp: 0 } },
            { t: "His total wealth if he sells all his rights, compared with before the issue", gap: { choose: ["Higher", "The same", "Lower"], answer: 1 } },
            { t: "Value of his shares if he does nothing and the rights lapse unsold ($, nearest $)", gap: { value: 44400, dp: 0 } }
          ],
          steps: [
            "Before: 10,000 x $4.80 = $48,000 of shares + $7,500 cash = $55,500.",
            "TERP = (4 x $4.80 + $3.00) ÷ 5 = $4.44. His rights: 10,000 ÷ 4 = 2,500 new shares, costing 2,500 x $3.00 = $7,500.",
            "Takes up: 12,500 x $4.44 = $55,500 of shares, no cash left: wealth $55,500.",
            "Sells: 2,500 rights x ($4.44 - $3.00) = $3,600; wealth = 10,000 x $4.44 + $3,600 + $7,500 = $55,500, the same as before.",
            "Does nothing: shares worth 10,000 x $4.44 = $44,400; with $7,500 cash, wealth $51,900, $3,600 less."
          ],
          why: "Taking up or selling the rights keeps wealth unchanged; letting them lapse loses their value as the share price falls to TERP.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e1-01-3", type: "write", marks: 4, diff: 2,
          stem: "Explain why Tarnexa might raise the equity by a rights issue (Option 1) rather than by a placing of new shares with institutional investors, and the drawbacks of a rights issue for Tarnexa and its shareholders.",
          guide: [
            { p: "A rights issue respects shareholders' pre-emption rights; a placing would need shareholders to vote to set them aside, which the family, with 30%, is unlikely to support.", m: 1 },
            { p: "Control: the family keeps its 30% under a rights issue if it takes up its rights, while a placing with institutions would dilute the family and the pension funds, against the family's stated wish.", m: 1 },
            { p: "A rights issue can be priced at a deep discount ($3.00 against $4.80) because the discount passes to existing holders through the value of their rights; a placing at a discount would pass that value to the new investors.", m: 1 },
            { p: "Drawback: a rights issue is slower (about two months) and costs more, with underwriting fees and the cost of a full offer document; a placing is usually quicker and cheaper.", m: 1 },
            { p: "Drawback: shareholders must find cash or sell their rights: the family needs 30% x $18m = $5.4m to keep its stake, and holders who do nothing lose value.", m: 1 },
            { p: "Drawback: if the share price falls below $3.00 before the offer closes the issue would fail; Tarnexa needs underwriting to be sure of the $18m, which adds to the cost.", m: 1 }
          ],
          model: "A rights issue offers the new shares to existing shareholders in proportion to their holdings, so it respects their pre-emption rights. A placing with institutions would need shareholders to vote to set those rights aside, and the founding family, with 30% of the shares, is unlikely to agree. The family has said it does not want its stake diluted: under a rights issue it keeps its 30% by taking up its rights, while a placing would dilute both the family and the pension funds. A rights issue can also be priced at a deep discount, $3.00 against a market price of $4.80, because the discount goes to the existing holders through the value of their rights; a placing at a discount would hand that value to new investors instead. The drawbacks are that a rights issue is slower, at about two months, and dearer than a placing, with underwriting fees and the cost of a full offer. Shareholders must find cash or sell their rights: the family would need 30% x $18m = $5.4m to keep its stake, and any holder who does nothing loses value. Finally, if the share price fell below $3.00 before the offer closed the issue would fail, so Tarnexa needs underwriting to be sure of the $18m.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e1-01-4", type: "write", marks: 7, diff: 2,
          stem: "Discuss whether Tarnexa should raise the $18m by the rights issue (Option 1) or the loan notes (Option 2). Support your discussion with calculations of the effect of each option on interest cover, gearing and earnings per share.",
          guide: [
            { p: "Interest cover with Option 2: new interest $18m x 7% = $1.26m, total $3.06m; with operating profit of $18.5m, cover = 6.0 times (10.3 times with Option 1; 8.9 times now).", m: 1 },
            { p: "Option 2 stays above the covenant of 4 times, but a fall in operating profit below $12.24m would breach it; with profits swinging with the price of steel, the margin is real but not wide.", m: 1 },
            { p: "Gearing (debt to equity at book value) rises from 50% to 80% under Option 2, above the sector average of about 60%; under Option 1 it falls to about 38% ($30m ÷ $78m).", m: 1 },
            { p: "Higher gearing raises financial risk, so shareholders may require a higher return and the share price may fall; lenders may set tighter terms later.", m: 1 },
            { p: "EPS next year: Option 1 = ($18.5m - $1.8m) x 0.75 ÷ 30m = 41.75 cents; Option 2 = ($18.5m - $3.06m) x 0.75 ÷ 24m = 48.25 cents (about 44.4 cents now).", m: 1 },
            { p: "Debt is cheaper: 7% before tax, 5.25% after tax, against the higher cost of equity, and interest is tax-deductible; Option 2 has lower issue costs than an underwritten rights issue.", m: 1 },
            { p: "Debt does not dilute control: the family's 30% is kept under Option 2, while under Option 1 it is kept only if the family pays to take up its rights.", m: 1 },
            { p: "Timing: the loan notes could be arranged in about one month, against about two months for the rights issue, so the factory can be started sooner.", m: 1 },
            { p: "Debt must be repaid in ten years and needs security on the new factory; interest is a fixed commitment even in a poor year, while dividends can be cut.", m: 1 },
            { p: "The rights issue leaves room to borrow later and suits a cyclical business, but the expected EPS fall and the cash needed to keep dividends per share on 30m shares weigh against it.", m: 1 },
            { p: "A reasoned conclusion, for example: Option 2 if Tarnexa is confident in the factory's profits, given its EPS gain and the family's wishes; or a rights issue, or a mix, if the board puts more weight on the swings in profit and the sector's gearing.", m: 1 }
          ],
          model: "Option 2 adds interest of $18m x 7% = $1.26m, so total interest becomes $3.06m. With operating profit expected to rise to $18.5m, interest cover falls from 8.9 times now to 6.0 times, against 10.3 times under Option 1. That is still above the covenant of 4 times, but operating profit could fall only to $12.24m before the covenant was breached, and the sector's profits have swung widely with the price of steel. Gearing at book value would rise from 50% to 80%, well above the sector average of about 60%, while the rights issue would cut it to about 38% ($30m ÷ $78m). Higher gearing raises financial risk, so shareholders may require a higher return, and lenders may set tighter terms on any future borrowing. In favour of debt, it is cheaper: 7% before tax and 5.25% after tax, well below the cost of equity, and an issue of loan notes costs less than an underwritten rights issue. The effect shows in earnings per share: under Option 2 next year's EPS would be ($18.5m - $3.06m) x 0.75 ÷ 24m = 48.25 cents, against 41.75 cents under Option 1, where the earnings are shared over 30m shares; EPS is about 44.4 cents now. Debt also keeps the founding family's 30% stake intact without the family having to find more cash, which matters given its wish not to be diluted. The loan notes could also be arranged in about a month, against two months for the rights issue. Against that, the loan notes must be repaid in ten years, need security over the new factory and carry interest that must be paid even in a poor year, while dividends can be cut. On balance, if the directors are confident the new factory will deliver the extra $2.5m a year, Option 2 gives higher EPS and respects the family's wishes. If they put more weight on the swings in sector profits and on keeping gearing near the sector average, the rights issue, or a mix of the two, is the safer choice.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-e1-02", area: "e", o: ["e1e", "e2a"],
      scenario: "Brennick Co is a listed company that makes specialist paints. For many years it has raised its dividend steadily, and most of its shareholders are pension funds and private investors who value a reliable income. This year's profit after tax was $18.0m, and the dividend for the year, 24.0 cents a share, has just been paid. Four years ago the dividend was 19.5 cents a share. Brennick earns an average return of 12% on the profits it reinvests.\n\nNext year the board expects profit after tax to stay at $18.0m, and it has identified projects with positive net present values that need $13.5m. The new finance director, Kasia Nowak, proposes a residual dividend policy: the projects would be funded entirely from retained earnings, and only what is left would be paid out. The chairman, Graham Holt, disagrees: 'Our statement of financial position shows retained earnings of $64m, so we can keep raising the dividend by 5% a year and still pay for the projects out of retained earnings.' A covenant on Brennick's bank loan prohibits any dividend greater than 50% of the year's profit after tax. Another director has suggested that next year Brennick could offer shareholders a scrip dividend, or buy back some of its shares.",
      table: {
        caption: "Brennick Co: key figures",
        head: ["Item", "Figure"],
        rows: [
          ["Profit after tax, this year", "$18.0m"],
          ["Dividend just paid", "24.0 cents a share"],
          ["Dividend four years ago", "19.5 cents a share"],
          ["Ordinary share capital, in shares of $0.50 each", "$15.0m"],
          ["Share price, ex div", "$4.80"],
          ["Retained earnings", "$64.0m"],
          ["Cash", "$3.1m"],
          ["Return on reinvested profits", "12%"]
        ]
      },
      items: [
        {
          id: "cr-e1-02-1", type: "fill", marks: 7, diff: 2, unit: "Brennick Co",
          stem: "Complete the following for Brennick Co.",
          lines: [
            { t: "Ordinary shares in issue (millions)", gap: { value: 30, dp: 0 } },
            { t: "Dividend payout ratio this year (%, one decimal place)", gap: { value: 40, dp: 1 } },
            { t: "Dividend cover this year (times, two decimal places)", gap: { value: 2.5, dp: 2 } },
            { t: "Average annual growth in the dividend over the last four years (%, two decimal places)", gap: { value: 5.33, dp: 2 } },
            { t: "Growth by Gordon's growth approximation, g = br, using this year's retention ratio (%, two decimal places)", gap: { value: 7.2, dp: 2 } },
            { t: "Cost of equity by the dividend growth model, taking growth of 5% a year (%, two decimal places)", gap: { value: 10.25, dp: 2 } },
            { t: "Dividend per share next year under the residual policy (cents, one decimal place)", gap: { value: 15, dp: 1 } }
          ],
          steps: [
            "Shares = $15.0m ÷ $0.50 = 30m (the nominal value is not the share count).",
            "Total dividend = 30m x $0.24 = $7.2m; payout ratio = $7.2m ÷ $18.0m = 40.0%.",
            "Dividend cover = $18.0m ÷ $7.2m = 2.50 times.",
            "Growth over four years: (24.0 ÷ 19.5)^(1/4) - 1 = 1.230769^0.25 - 1 = 0.05328, or 5.33%.",
            "Retention ratio b = 1 - 0.40 = 0.60; g = 0.60 x 12% = 7.20%.",
            "ke = 0.24 x 1.05 ÷ 4.80 + 0.05 = 0.0525 + 0.05 = 10.25%.",
            "Residual dividend = $18.0m - $13.5m = $4.5m; per share = $4.5m ÷ 30m = 15.0 cents."
          ],
          why: "The share count comes from the nominal value. Growth from the dividend paid four years ago to today spans four years. Gordon's g uses the share of earnings retained. The growth model uses the ex-div price and next year's dividend. A residual policy pays out only what the projects leave.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e1-02-2", type: "write", marks: 4, diff: 2,
          stem: "Explain to Graham Holt why retained earnings of $64m do not mean that Brennick can pay for both the projects and a rising dividend next year, and identify the limits on the dividend it can pay.",
          guide: [
            { p: "Retained earnings are a reserve within equity: the profits kept since the company began, already invested in assets such as plant, inventory and receivables. They are not a cash balance.", m: 1 },
            { p: "Brennick has only $3.1m of cash. The projects ($13.5m) and a dividend 5% higher (25.2 cents x 30m = $7.56m) need about $21.1m, more than next year's whole profit of $18.0m.", m: 1 },
            { p: "Profit is not cash: timing differences, working capital and other capital spending mean the cash from operations may well be below $18.0m.", m: 1 },
            { p: "Legal limit: dividends only from accumulated realised profits less realised losses. With $64m of retained earnings this is not the binding limit.", m: 1 },
            { p: "Covenant: no more than 50% of profit after tax, so at most $9.0m (30 cents a share) next year.", m: 1 },
            { p: "Liquidity is the binding limit: paying both would need new borrowing or a share issue, with their costs, which the chairman's view ignores.", m: 1 }
          ],
          model: "Retained earnings of $64m are not money in the bank. They are a reserve within equity that records the profits Brennick has kept since it began, and those profits have already been invested in plant, inventory, receivables and other assets. The cash available is only $3.1m. Next year the projects need $13.5m and a dividend 5% higher, 25.2 cents on 30m shares, would cost $7.56m: about $21.1m in all, which is more than the whole of next year's expected profit of $18.0m, and profit is not the same as cash, because of timing, working capital and other spending.\n\nThree limits apply to the dividend. By law, it can be paid only out of accumulated realised profits less realised losses; with $64m of retained earnings this is not the limit that binds. The bank covenant caps the dividend at 50% of profit after tax, $9.0m or 30 cents a share. The binding limit is liquidity: Brennick can pay both only by raising new finance, which has costs the chairman has ignored.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e1-02-3", type: "write", marks: 5, diff: 2,
          stem: "Discuss whether Brennick Co should adopt Kasia Nowak's residual dividend policy.",
          guide: [
            { p: "The residual policy would cut next year's dividend to 15.0 cents from 24.0 cents (own task 1 figure), a fall of 37.5%.", m: 1 },
            { p: "Signalling: managers know more than investors, so a cut after years of rises may be read as bad news about future earnings and the share price may fall, unless the board explains the projects first.", m: 1 },
            { p: "Clientele: pension funds and private investors chose Brennick for a reliable income; they may sell, pushing the price down, and Brennick would attract a different clientele over time.", m: 1 },
            { p: "A residual policy makes dividends swing with each year's investment needs; most listed companies prefer a stable or steadily rising dividend for this reason.", m: 1 },
            { p: "Modigliani and Miller: in a perfect market dividend policy does not affect value, as shareholders can sell shares for income; but dealing costs and taxes make home-made dividends imperfect for Brennick's income-seeking holders.", m: 1 },
            { p: "In its favour: funding positive-NPV projects from retained earnings avoids the issue costs and signals of new finance and adds value for shareholders.", m: 1 },
            { p: "The traditional (bird in the hand) view holds that investors value certain dividends now more than uncertain later gains, which argues against the cut.", m: 1 },
            { p: "A compromise: keep the dividend at 24.0 cents ($7.2m, within the covenant's $9.0m) and fund the projects' shortfall of $2.7m ($13.5m - $10.8m) with debt, or offer a scrip dividend.", m: 1 },
            { p: "A reasoned conclusion on whether the policy suits Brennick's shareholders.", m: 1 }
          ],
          model: "A residual policy would fund every positive-NPV project before paying a dividend, so next year's dividend would fall from 24.0 cents to 15.0 cents, a cut of 37.5%. In theory this need not harm shareholders. Modigliani and Miller argue that in a perfect market dividend policy does not affect value, because shareholders who want income can sell some shares, and the projects themselves add value. Funding them from retained earnings also avoids the issue costs and the signals that come with new finance.\n\nIn practice the cut is likely to be costly. Brennick has raised its dividend for many years, and managers know more about the company than investors do, so a sudden cut is likely to be read as a sign that earnings will fall, and the share price may drop unless the board explains the projects clearly. Brennick's shareholders are mainly pension funds and private investors who value a reliable income; selling shares to create income has dealing costs, and many would rather sell their holdings, which would also push the price down. A residual policy would make the dividend swing every year with the investment programme, which is why most listed companies prefer a stable dividend.\n\nA better course is to keep the dividend at 24.0 cents, which leaves $10.8m of profit for the projects, and to borrow the remaining $2.7m, or to offer a scrip dividend so that shareholders who want shares can take them. Brennick should not adopt a pure residual policy.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e1-02-4", type: "write", marks: 4, diff: 2,
          stem: "Discuss TWO alternatives to a cash dividend that Brennick Co could use next year.",
          guide: [
            { p: "Scrip dividend: shareholders receive new shares instead of cash, so Brennick keeps cash for the projects and its gearing falls slightly.", m: 1 },
            { p: "Applied to Brennick: income-seeking shareholders who need cash would have to sell the new shares, at a cost, so a cash alternative should be offered; EPS is diluted a little.", m: 1 },
            { p: "Share buyback: returns cash to shareholders and raises EPS, and can signal that the board thinks the shares are undervalued.", m: 1 },
            { p: "Applied to Brennick: it has only $3.1m of cash and needs $13.5m for projects, so a buyback would use cash it does not have; it suits a later year with surplus cash.", m: 1 },
            { p: "A special dividend, a one-off payment of surplus cash, does not suit next year for the same reason: there is no surplus.", m: 1 },
            { p: "A bonus issue gives shares but no value or cash, so it cannot replace the income shareholders expect.", m: 1 }
          ],
          model: "A scrip dividend offers shareholders new shares instead of cash. Brennick would keep the cash it needs for the $13.5m of projects, and its equity, and so its debt capacity, would grow. But many of its shareholders want income. Those who need cash would have to sell the new shares, which costs them money, so Brennick should offer a choice of cash or shares, and it must accept that EPS will be diluted slightly by the new shares.\n\nA share buyback returns cash to shareholders by buying shares back, which raises EPS and can signal that the directors think the shares are undervalued. It does not suit Brennick next year, because it has only $3.1m of cash and needs every dollar it can find for its projects; a buyback would mean borrowing to return cash to shareholders. It would suit a later year when surplus cash builds up. On balance, a scrip dividend with a cash alternative is the more suitable choice for next year.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
