// ACCA FM part E5: Finance for small businesses. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).e5 = {
  lessons: {
    e5a: {
      cap: "The SME finance gap",
      tldr: "Small firms need finance to start, run and grow, but face a funding gap, a maturity gap and too little security.",
      icon: "warning",
      points: [
        { h: "What SMEs need it for", t: "To **start up** (premises, equipment), to fund **working capital** (inventory and receivables grow before cash comes in), to **grow** (new products, markets, capacity) and to **replace** assets." },
        { h: "Why it is hard", t: "Small firms are seen as **risky**: they have short track records, depend on a few people and customers, and publish little audited information, so lenders know less about them." },
        { h: "The funding gap", t: "SMEs are too small to issue shares on a stock market, and many venture capitalists want larger deals. Owners' savings and family money run out, leaving a **gap in equity** and long-term finance." },
        { h: "The maturity gap", t: "Banks readily give **short-term** overdrafts and secured long-term mortgages, but SMEs struggle to get **medium-term** loans to match assets with lives of a few years." },
        { h: "Too little security", t: "Lenders want **collateral**. SMEs often have few assets of their own, so banks ask owners for **personal guarantees** or charges on their homes, or refuse." },
        { h: "Cost of lending", t: "The cost of assessing and monitoring a loan is much the same whatever its size, so small loans carry **higher rates** and fees relative to the amount lent." },
        { h: "Overreliance on overdrafts", t: "Many SMEs fund long-term needs with **overdrafts**, which are repayable on demand: a mismatch that can cause a crisis if the bank withdraws the facility." }
      ],
      visual: {
        kind: "forces", title: "Why small firms struggle to raise finance",
        centre: { h: "The SME", t: "Needs finance to start, run and grow" },
        around: [
          { h: "Funding gap", t: "Too small for markets; equity hard to find" },
          { h: "Maturity gap", t: "Medium-term loans hard to get" },
          { h: "Little security", t: "Few assets; owners' guarantees needed" },
          { h: "Information", t: "Short track record, little audited data" }
        ]
      },
      terms: [
        { t: "SME", d: "A small or medium-sized entity: a business with few employees and modest turnover, usually unlisted and owner-managed." },
        { t: "Funding gap", d: "The shortage of finance, especially equity, between what owners can provide and what markets or venture capitalists will invest." },
        { t: "Maturity gap", d: "The difficulty small firms have in raising medium-term loans to match assets with lives of a few years." },
        { t: "Personal guarantee", d: "A promise by an owner to repay a business loan from personal assets if the business cannot." }
      ],
      example: {
        scenario: "Amara runs Teasel Bakeries Co, which has traded for two years. She wants $80,000 for ovens that will last six years. Her bank offers an overdraft but no term loan unless she secures it on her house.",
        steps: [
          "The ovens need medium-term finance; an overdraft is short-term and repayable on demand: the maturity gap.",
          "The bank wants a charge on her home because the business has little security of its own.",
          "Two years of trading give the bank little record to judge her by.",
          "She cannot sell shares on a stock market: the funding gap."
        ],
        answer: "Teasel shows all three problems: a maturity gap, too little security and a funding gap."
      },
      traps: [
        { wrong: "The funding gap means SMEs cannot borrow at all.", right: "It is mainly a gap in equity and long-term finance; short-term debt is easier." },
        { wrong: "The maturity gap is about long-term mortgages.", right: "It is the gap in medium-term loans." },
        { wrong: "Overdrafts suit long-term needs.", right: "They are repayable on demand, a risk for long-term assets." },
        { wrong: "SMEs pay less for loans as they are small.", right: "Fixed costs of lending make small loans dearer." }
      ],
      check: {
        q: "What is the maturity gap?",
        options: ["A lack of medium-term loans", "A lack of short-term overdrafts", "A lack of equity"],
        answer: 0,
        why: "SMEs can usually get overdrafts and secured mortgages, but medium-term loans are hard to obtain."
      }
    },
    e5b: {
      cap: "Help for small firms",
      tldr: "Governments help small firms with loan guarantees, grants, tax reliefs and equity funds; banks and networks add tailored finance.",
      icon: "handshake",
      points: [
        { h: "Why help", t: "SMEs create jobs and new ideas. Governments act because markets leave a **funding gap**: lenders lack information and security, so sound businesses are refused finance." },
        { h: "Loan guarantee schemes", t: "The government **guarantees a share** of a bank loan to an SME with too little security. If the business fails, the government repays part of the bank's loss; the borrower usually pays a small premium." },
        { h: "Grants and subsidised loans", t: "**Grants**, often for set purposes such as research, training or jobs in poorer regions, need not be repaid. Government agencies may also lend at **below-market** rates." },
        { h: "Tax incentives", t: "**Tax reliefs** for individuals who buy shares in small unquoted companies, directly or through funds, encourage equity investment and help close the funding gap." },
        { h: "Equity funds", t: "Governments may set up or **co-invest** in venture capital funds aimed at SMEs, alongside private investors, adding public money where private equity is scarce." },
        { h: "Financial institutions", t: "Banks run **SME units** with tailored products; development banks lend where commercial banks will not; business angel networks and platforms bring investors and firms together." },
        { h: "Information", t: "Credit agencies and shared databases give lenders better information on small firms, reducing **information asymmetry** and so the cost of lending." }
      ],
      visual: {
        kind: "compare", title: "Ways to ease SMEs' financing problems",
        cols: ["What it does", "Problem it eases"],
        rows: [
          { h: "Loan guarantee scheme", cells: ["Government covers part of bank losses", "Too little security"] },
          { h: "Grants", cells: ["Money that need not be repaid", "Funding gap for set purposes"] },
          { h: "Tax incentives to investors", cells: ["Relief for buying SME shares", "Funding gap in equity"] },
          { h: "Government equity funds", cells: ["Public money invested alongside private", "Shortage of venture capital"] },
          { h: "Credit information", cells: ["Better data on small firms", "Information asymmetry"] }
        ]
      },
      terms: [
        { t: "Loan guarantee scheme", d: "A government scheme that guarantees part of a bank loan to a small business that lacks security." },
        { t: "Grant", d: "A sum of money given, often by government, for a set purpose, that does not have to be repaid." },
        { t: "Development bank", d: "A government-backed bank that lends to businesses or projects that commercial banks would not finance." }
      ],
      example: {
        scenario: "Quillon Tools Co asks its bank for a $200,000 five-year loan but has assets worth only $50,000 to offer as security. A government loan guarantee scheme covers 75% of eligible loans.",
        steps: [
          "Without help, the bank sees $150,000 of the loan as unsecured and refuses.",
          "Under the scheme the government guarantees 75% x $200,000 = $150,000.",
          "The bank's exposure falls to $50,000, matched by Quillon's own assets.",
          "Quillon pays a small premium for the guarantee, but gets the medium-term loan it needs."
        ],
        answer: "The guarantee replaces the security Quillon lacks, closing its maturity gap."
      },
      traps: [
        { wrong: "A loan guarantee means the debt need not be repaid.", right: "The business still owes the whole loan; the guarantee protects the bank." },
        { wrong: "Grants must be repaid with interest.", right: "Grants are not repaid, though they may carry conditions." },
        { wrong: "Tax incentives lower the SME's tax bill.", right: "Many give relief to investors who buy SME shares." },
        { wrong: "Only governments help SMEs.", right: "Banks, development banks and investor networks help too." }
      ],
      check: {
        q: "What does a loan guarantee scheme mainly replace for a small firm?",
        options: ["Its lack of security", "Its need for equity", "Its tax relief"],
        answer: 0,
        why: "The government's guarantee stands in for the collateral the firm cannot offer, so the bank will lend."
      }
    },
    e5c: {
      cap: "SME sources of finance",
      tldr: "Small firms can use business angels, government help, supply chain finance, crowdfunding and peer-to-peer loans, each with trade-offs.",
      icon: "coins",
      points: [
        { h: "Business angels", t: "**Wealthy individuals** who invest their own money, usually for equity, in early-stage firms. They invest smaller sums than venture capitalists, decide quickly and often bring **experience and contacts**, but want a share of control and an exit." },
        { h: "Venture capital", t: "Funds that invest larger sums in **high-growth** firms for equity, aiming to exit in a few years through a sale or listing. They demand high returns, a board seat and strict reporting." },
        { h: "Government help", t: "Loan guarantees, grants and subsidised loans cost little or nothing, but are **limited**, tied to conditions and slow to obtain." },
        { h: "Supply chain finance", t: "A large **buyer** arranges for a bank to pay its small suppliers' approved invoices early, at a cost based on the **buyer's** credit rating, lower than the supplier could get alone. Also called reverse factoring." },
        { h: "Crowdfunding", t: "Raising money from **many people** through an online platform: for **equity** (shares), **rewards** (products), **donations**, or as loans. It can test demand and build a following; small investors need protecting." },
        { h: "Peer-to-peer lending", t: "An online platform matches **lenders** (often individuals) directly with **borrowers**, without a bank. Decisions are quick and terms flexible, but rates can be high for risky firms." },
        { h: "Choosing", t: "Weigh **cost**, **control** given up, **speed**, the **amount** available and the **security** needed. Equity suits risky growth; debt suits firms with steady cash flows." }
      ],
      visual: {
        kind: "compare", title: "Sources of finance for small firms",
        cols: ["Form", "Strength", "Drawback"],
        rows: [
          { h: "Business angels", cells: ["Equity, smaller sums", "Advice and contacts", "Owners give up some control"] },
          { h: "Venture capital", cells: ["Equity, larger sums", "Large amounts for growth", "High returns and control demanded"] },
          { h: "Supply chain finance", cells: ["Early payment of invoices", "Cost set by buyer's rating", "Only for invoices of approved buyers"] },
          { h: "Crowdfunding", cells: ["Equity, rewards, donations or loans", "Tests demand, builds following", "Public failure if target missed"] },
          { h: "Peer-to-peer lending", cells: ["Loans via online platform", "Quick, flexible", "High rates for risky firms"] }
        ]
      },
      terms: [
        { t: "Business angel", d: "A wealthy individual who invests their own money, usually for shares, in a young business, often bringing advice as well." },
        { t: "Supply chain finance", d: "An arrangement led by a buyer under which a bank pays its suppliers' approved invoices early, at a rate based on the buyer's credit rating." },
        { t: "Crowdfunding", d: "Raising money from many people, each giving a small amount, usually through an online platform." },
        { t: "Peer-to-peer lending", d: "Lending arranged through an online platform that matches lenders directly with borrowers, without a bank." }
      ],
      example: {
        scenario: "Tamsivel Toys Co supplies a large retailer, which pays after 90 days. The retailer joins a supply chain finance scheme: its bank will pay Tamsivel's approved invoices at once, less interest at 5% a year, based on the retailer's strong credit rating. Tamsivel's own overdraft costs 12%.",
        steps: [
          "For a $100,000 invoice paid 90 days early, the charge is $100,000 x 5% x 90 ÷ 365 = $1,233.",
          "Tamsivel receives $98,767 now instead of $100,000 in 90 days.",
          "Funding the same 90 days on its overdraft would cost about $100,000 x 12% x 90 ÷ 365 = $2,959.",
          "The retailer keeps its 90-day terms, and Tamsivel's cash flow improves."
        ],
        answer: "Supply chain finance lets Tamsivel borrow, in effect, at the retailer's rate rather than its own."
      },
      traps: [
        { wrong: "Business angels are venture capital firms.", right: "Angels are individuals investing their own money, usually smaller sums." },
        { wrong: "Supply chain finance is arranged by the supplier.", right: "It is led by the buyer and priced on the buyer's credit rating." },
        { wrong: "Crowdfunding always means selling shares.", right: "It may be for rewards, donations or loans too." },
        { wrong: "Peer-to-peer lenders are banks.", right: "The platform matches lenders and borrowers directly." }
      ],
      check: {
        q: "Who usually invests in a business through a business angel deal?",
        options: ["A wealthy individual", "A government agency", "A commercial bank"],
        answer: 0,
        why: "Business angels are wealthy individuals investing their own money, often with advice and contacts."
      }
    }
  },
  questions: [
    // e5a: what SMEs need finance for, and their financing problem
    {
      id: "e5a-01", o: "e5a", type: "mc", marks: 2, diff: 1,
      stem: "Which phrase correctly completes this sentence? 'The difficulty small businesses have in obtaining medium-term loans is known as the ________.'",
      options: ["funding gap", "maturity gap", "equity gap", "liquidity gap"],
      answer: 1,
      wrong: {
        0: "The funding gap is the wider shortage of finance, especially equity, for small firms.",
        2: "The equity gap is the shortage of share capital, part of the funding gap.",
        3: "A liquidity gap describes a mismatch of cash in and out, not a type of loan that is hard to get."
      },
      why: "Banks readily give overdrafts and secured mortgages, but medium-term loans are hard for SMEs to obtain: the maturity gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-02", o: "e5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following help to explain why banks are reluctant to lend to small businesses?",
      options: [
        "Small businesses often have short trading records",
        "Small businesses always have high gearing",
        "Small businesses often have few assets to offer as security",
        "Small businesses cannot legally borrow for more than a year",
        "Small businesses pay no tax, so interest gives no relief"
      ],
      answer: [0, 2],
      wrong: {
        1: "Many small businesses have little debt; gearing varies.",
        3: "There is no such legal limit; the maturity gap is about lenders' reluctance.",
        4: "Small businesses pay tax on their profits like other companies."
      },
      why: "A short record means lenders know little about the business (information asymmetry), and too little security leaves them exposed if it fails.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-03", o: "e5a", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the financing problem it shows.",
      rows: [
        "A bank will lend to Hartavel Co only if the owner charges her house as security",
        "Ilvarro Crafts Co is too small to list its shares, and venture capitalists say its deal is too small",
        "Jessavel Print Co can get an overdraft, but no five-year loan for its new press"
      ],
      cols: ["Too little security", "Funding gap", "Maturity gap"],
      answer: [0, 1, 2],
      why: "A personal charge replaces missing business security; lack of market or venture capital equity is the funding gap; no medium-term loan is the maturity gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-04", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Kennavel Fabrics Co is growing fast. Its sales doubled last year, and it is short of cash although it is profitable. What is the most likely reason?",
      options: [
        "Its fixed assets are too large",
        "It has too much equity",
        "Its working capital has grown with sales",
        "Its profit is overstated by depreciation"
      ],
      answer: 2,
      wrong: {
        0: "Nothing suggests new fixed assets; the issue is the timing of cash from sales.",
        1: "Too much equity would leave it with cash, not short of it.",
        3: "Depreciation lowers reported profit; it does not cause a cash shortage."
      },
      why: "Fast growth needs more inventory and receivables, paid for before customers pay: overtrading. SMEs need finance for working capital as well as for assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-05", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Why do small loans to small businesses often carry higher interest rates and fees, relative to the sum lent, than large loans to large companies?",
      options: [
        "Assessing a loan costs much the same whatever its size",
        "Small businesses always default on their loans",
        "Governments tax the interest on small loans more heavily",
        "Banks are not allowed to lend cheaply to small firms"
      ],
      answer: 0,
      wrong: {
        1: "Small firms default more often than large ones, but most do not default.",
        2: "There is no special tax on small loans.",
        3: "No rule prevents banks from lending cheaply; the pricing reflects cost and risk."
      },
      why: "Fixed costs of due diligence and monitoring are spread over a small sum, and the borrower is riskier and less transparent, so the rate is higher.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-06", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Priya runs Marram Cycles Co. She has funded new workshop equipment with a $60,000 overdraft. What is the main risk of this?",
      options: [
        "The overdraft carries no interest",
        "The bank can demand repayment at any time",
        "The equipment cannot be insured",
        "Interest on an overdraft is not tax-deductible"
      ],
      answer: 1,
      wrong: {
        0: "Overdrafts do carry interest, usually at a variable rate.",
        2: "The form of finance does not affect whether equipment can be insured.",
        3: "Overdraft interest is a tax-deductible business expense."
      },
      why: "An overdraft is repayable on demand. Using it for a long-term asset is a mismatch: if the bank withdraws the facility, Marram must find the money at once.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-07", o: "e5a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about small businesses' finance true or false?",
      rows: [
        "Small businesses need finance only to buy non-current assets.",
        "Owners of small businesses are often asked for personal guarantees.",
        "The funding gap is mainly a shortage of equity and long-term finance.",
        "Small businesses can usually raise equity easily on a stock market."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "SMEs also need finance for start-up, working capital and growth. Banks often want owners' guarantees. The funding gap is mainly in equity. Few SMEs are big enough to list.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-08", o: "e5a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements. 1: Information asymmetry is greater for small businesses than for large listed companies. 2: The maturity gap arises because banks prefer to lend for the medium term. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: the gap arises because medium-term loans are hard to get.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is right: small firms publish less audited information and have short records."
      },
      why: "Lenders know much less about small firms. The maturity gap is the shortage of medium-term loans, as banks prefer overdrafts and secured long-term lending.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-09", o: "e5a", type: "mc", marks: 2, diff: 1,
      stem: "Rastello Studio Co is being set up to design websites. Which is it most likely to need finance for first?",
      options: [
        "Buying back shares from investors",
        "Paying dividends to its owners",
        "Repaying long-term loan notes",
        "Start-up costs such as equipment and premises"
      ],
      answer: 3,
      wrong: {
        0: "A new business has no outside shares to buy back.",
        1: "Dividends are paid from profits, which a start-up does not yet have.",
        2: "A new business has no loan notes to repay."
      },
      why: "A start-up needs finance for its first assets and to cover costs until revenue builds up.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-10", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a reason why small businesses find it hard to raise finance?",
      options: [
        "Lenders have very little reliable information on them",
        "They depend heavily on a few key people",
        "They have few assets to offer as security",
        "Their shares are traded on a stock market every day"
      ],
      answer: 3,
      wrong: {
        0: "Little published information makes small firms harder to assess.",
        1: "Dependence on a few people makes small firms riskier.",
        2: "Lack of security is a standard problem for SMEs."
      },
      why: "Most SMEs are unlisted: they lack a stock market for their shares, which is part of the funding gap. Daily trading would make equity easier to raise, not harder.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-11", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Mateo, owner of Orlop Brewing Co, wants $150,000 to double capacity. He has used up his savings, his family cannot lend more, and venture capitalists say the sum is too small to interest them. Which problem does he face?",
      options: [
        "The funding gap",
        "The maturity gap",
        "Tax exhaustion",
        "Overcapitalisation"
      ],
      answer: 0,
      wrong: {
        1: "The maturity gap is about medium-term loans; Mateo's problem is a lack of investors.",
        2: "Tax exhaustion concerns interest exceeding taxable profit.",
        3: "Overcapitalisation is having more finance than the business needs."
      },
      why: "Owners' and family funds have run out, but the sum is too small for venture capital or a market issue: the funding gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-12", o: "e5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are typical uses of finance in a growing small business?",
      options: [
        "Building up inventory for larger orders",
        "Paying a special dividend",
        "Buying equipment to raise capacity",
        "Buying shares in a listed bank",
        "Repaying the owner's personal mortgage"
      ],
      answer: [0, 2],
      wrong: {
        1: "A special dividend returns cash to owners; it is not a need for finance to grow.",
        3: "Investing in other companies' shares is not a business need for finance.",
        4: "The owner's personal mortgage is not a use of business finance."
      },
      why: "Growth needs both working capital, such as more inventory and receivables, and non-current assets, such as equipment.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-13", o: "e5a", type: "mc", marks: 2, diff: 3,
      stem: "A bank offers Pellavane Signs Co a five-year loan only if its two owners give personal guarantees. Why might the owners be reluctant?",
      options: [
        "The guarantee makes the loan's interest non-deductible",
        "They could lose personal assets if the business fails",
        "The guarantee turns the loan into equity",
        "The guarantee gives the bank votes in the company"
      ],
      answer: 1,
      wrong: {
        0: "The tax treatment of interest is not affected by a guarantee.",
        2: "The loan stays a loan; the guarantee only adds the owners' promise.",
        3: "A guarantee gives the bank a claim on the owners, not votes."
      },
      why: "A personal guarantee removes the protection of limited liability for that debt: the owners' own assets are at risk if the company cannot repay.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-14", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Why do many owners of small businesses avoid raising outside equity even when it is available?",
      options: [
        "Equity must be repaid with interest",
        "Equity finance is always cheaper than debt",
        "They do not want to give up control",
        "Equity investors require personal guarantees"
      ],
      answer: 2,
      wrong: {
        0: "Equity is not repaid with interest; investors share in profits and growth.",
        1: "Equity is dearer than debt, as investors carry more risk.",
        3: "Personal guarantees are asked by lenders, not by shareholders."
      },
      why: "New shareholders take part of the ownership, votes and future profit; many owners value their independence, which adds to the funding gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-15", o: "e5a", type: "match", marks: 2, diff: 2,
      stem: "Match each need of Brindell Audio Co to the kind of finance that best matches its term.",
      rows: [
        "A seasonal build-up of inventory before the holiday season",
        "A delivery van that will last four years",
        "A new freehold workshop"
      ],
      cols: ["Short-term", "Medium-term", "Long-term"],
      answer: [0, 1, 2],
      why: "Matching: short-term needs suit an overdraft; an asset lasting a few years suits a medium-term loan or lease, which SMEs find hard to get; property suits long-term finance.",
      rev: ["solve", "fact"]
    },
    // e5b: what governments and institutions do
    {
      id: "e5b-01", o: "e5b", type: "mc", marks: 2, diff: 1,
      stem: "Under a government loan guarantee scheme, what happens if the small business that borrowed fails?",
      options: [
        "The government repays part of the bank's loss",
        "The government takes over the business",
        "The loan is cancelled and nobody repays it",
        "The bank takes shares in the business"
      ],
      answer: 0,
      wrong: {
        1: "The scheme guarantees the loan; it does not make the government owner of the business.",
        2: "The guarantee covers part of the bank's loss; the debt is still owed.",
        3: "The scheme does not convert the loan into equity."
      },
      why: "The government guarantees a share of the loan, so the bank lends to firms that lack security, knowing part of any loss will be covered.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-02", o: "e5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are ways in which governments commonly help small businesses to raise finance?",
      options: [
        "Tax relief for individuals who invest in small unquoted companies",
        "Requiring banks to lend to every small business that applies",
        "Grants for set purposes such as research or training",
        "Buying all the shares of small businesses",
        "Banning personal guarantees"
      ],
      answer: [0, 2],
      wrong: {
        1: "Governments encourage lending, for example through guarantees, but do not force banks to lend to all.",
        3: "Governments may co-invest in funds, but do not buy whole businesses as a support measure.",
        4: "Personal guarantees are not banned; schemes aim to reduce the need for them."
      },
      why: "Tax incentives draw equity investors into small firms, and grants provide finance that need not be repaid; both help close the funding gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-03", o: "e5b", type: "match", marks: 2, diff: 2,
      stem: "Match each government measure to the financing problem it mainly eases.",
      rows: [
        "Guaranteeing part of bank loans to small firms",
        "Giving tax relief to people who buy shares in small unquoted firms",
        "Supporting a shared credit database on small firms",
        "Offering five-year loans through a development bank"
      ],
      cols: ["Too little security", "Shortage of equity", "Information asymmetry", "Maturity gap"],
      answer: [0, 1, 2, 3],
      why: "A guarantee replaces missing collateral; tax relief draws in equity; better data lowers lenders' uncertainty; medium-term loans close the maturity gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-04", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Keiko's company, Salvenna Robotics Co, has received a government grant towards research costs. Which is correct?",
      options: [
        "It must be repaid with interest after five years",
        "It gives the government shares in Salvenna",
        "It is a loan secured on Salvenna's assets",
        "It need not be repaid, though it may carry conditions"
      ],
      answer: 3,
      wrong: {
        0: "Grants are not repaid with interest; that would make them loans.",
        1: "A grant gives the government no shares.",
        2: "A grant is not a loan and needs no security."
      },
      why: "A grant is money given for a set purpose; it is not repaid unless its conditions, such as spending it on the agreed project, are broken.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-05", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Why do governments give tax relief to investors who buy shares in small unquoted companies?",
      options: [
        "To raise the tax paid by small companies",
        "To draw equity into the funding gap",
        "To make small companies' debt tax-deductible",
        "To allow small companies to list on a stock market"
      ],
      answer: 1,
      wrong: {
        0: "The relief lowers investors' tax; it does not raise companies' tax.",
        2: "Interest is already tax-deductible; this is about equity.",
        3: "Tax relief does not change the rules for listing."
      },
      why: "Shares in small unquoted firms are risky and hard to sell; relief raises investors' after-tax return, drawing equity into the funding gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-06", o: "e5b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about loan guarantee schemes. 1: They allow banks to lend to small firms that lack security. 2: Under them the borrowing firm no longer has to repay the whole loan. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: the borrower owes the whole loan; the guarantee protects the bank.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is right: the guarantee stands in for missing collateral."
      },
      why: "The guarantee covers part of the bank's loss if the firm fails, so banks lend where they would not; the firm's obligation to repay is unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-07", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a way in which financial institutions help to ease small businesses' financing problems?",
      options: [
        "Banks setting up specialist units with products for small firms",
        "Business angel networks matching investors with firms",
        "Development banks lending where commercial banks will not",
        "Banks refusing all loans without a personal guarantee"
      ],
      answer: 3,
      wrong: {
        0: "Specialist SME units tailor finance to small firms' needs.",
        1: "Angel networks bring equity investors and small firms together.",
        2: "Development banks fill gaps left by commercial lenders."
      },
      why: "Refusing all loans without a guarantee would make small firms' financing problems worse, not ease them.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-08", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "A government sets up a fund that invests in small companies alongside private venture capital investors, matching each dollar they put in. Which problem does this mainly address?",
      options: [
        "The maturity gap in medium-term loans",
        "Small firms' tax exhaustion",
        "The shortage of equity finance for small firms",
        "Small firms' high operating gearing"
      ],
      answer: 2,
      wrong: {
        0: "The fund provides equity, not medium-term loans.",
        1: "Tax exhaustion concerns interest and taxable profit.",
        3: "Operating gearing is about fixed costs, not finance."
      },
      why: "Co-investment adds public money to private equity, increasing the equity available to small firms: the funding gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-09", o: "e5b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about government help for small businesses true or false?",
      rows: [
        "Grants usually have to be repaid with interest.",
        "Loan guarantee schemes often charge the borrower a small premium.",
        "Government help may be limited in amount and tied to conditions.",
        "Tax incentives for investors aim to increase equity finance for small firms."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Grants are not repaid; guarantees usually carry a premium; government help is limited and conditional; investor tax reliefs aim to draw equity into small firms.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-10", o: "e5b", type: "mc", marks: 2, diff: 1,
      stem: "Why do governments act to ease small businesses' financing problems?",
      options: [
        "Small firms create jobs, but markets leave a funding gap",
        "Small businesses pay most of a country's taxes",
        "Banks are not allowed to lend to small businesses",
        "Small businesses cannot make any profits at all without help"
      ],
      answer: 0,
      wrong: {
        1: "Large companies usually pay the larger share of business taxes.",
        2: "Banks can and do lend to small firms; the issue is how much and on what terms.",
        3: "Many small firms are profitable; the problem is access to finance."
      },
      why: "SMEs matter for employment, competition and innovation, but lenders' lack of information and security leaves sound firms short of finance.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-11", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Kwame, a bank manager, says that better credit information on small firms would help them borrow more cheaply. Why?",
      options: [
        "It would make interest on their loans tax-free",
        "It would reduce the bank's uncertainty",
        "It would remove the need for any security",
        "It would allow the firms to list their shares"
      ],
      answer: 1,
      wrong: {
        0: "Information does not change the tax treatment of interest.",
        2: "Banks may still want some security; better information reduces, not removes, the need.",
        3: "Listing depends on size and market rules, not on credit data."
      },
      why: "Information asymmetry makes lenders cautious and expensive. Better data lets them judge risk more accurately, lowering the rate for sound firms.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-12", o: "e5b", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following are drawbacks for a small business of relying on government help for finance?",
      options: [
        "The amounts available may be limited",
        "Applications may be slow and tied to conditions",
        "Government finance always costs more than bank loans",
        "Grants must be repaid at market rates of interest",
        "The government takes control of the business"
      ],
      answer: [0, 1],
      wrong: {
        2: "Government finance is usually cheap or free; cost is rarely the drawback.",
        3: "Grants are not repaid.",
        4: "Government help does not give the state control of the business."
      },
      why: "Government help is cheap but rationed: schemes have budgets, eligibility rules and paperwork, so a firm may not get enough, or in time.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-13", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Under a loan guarantee scheme, the government guarantees 80% of a $250,000 loan to Ulvenmor Marine Co. If Ulvenmor fails and repays nothing, how much does the bank lose, before any recovery from the business's assets?",
      options: ["$200,000", "$250,000", "$50,000", "Nothing"],
      answer: 2,
      wrong: {
        0: "This is the amount the government guarantees, not the bank's loss.",
        1: "This ignores the guarantee.",
        3: "The guarantee covers only 80%; the bank carries the rest."
      },
      why: "The government covers 80% x $250,000 = $200,000, so the bank bears the other 20%: $50,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-14", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Which word correctly completes this sentence? 'Government guarantees help small firms mainly by replacing the ________ that lenders would otherwise require.'",
      options: ["dividends", "equity", "security", "tax relief"],
      answer: 2,
      wrong: {
        0: "Lenders receive interest, not dividends.",
        1: "Lenders do not require equity; they require repayment and security.",
        3: "Tax relief is the borrower's, not something lenders require."
      },
      why: "A guarantee stands in for collateral: if the firm fails, the government bears part of the loss that security would have covered.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5b-15", o: "e5b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following measures would do LEAST to ease the maturity gap faced by small businesses?",
      options: [
        "Guarantees on five-year bank loans",
        "Development bank loans of three to seven years",
        "Tax relief for investors in small firms' shares",
        "Leasing schemes for equipment, backed by government"
      ],
      answer: 2,
      wrong: {
        0: "Guarantees on five-year loans directly ease the shortage of medium-term debt.",
        1: "Loans of three to seven years are exactly the medium-term finance that is missing.",
        3: "Leases of equipment are medium-term finance matched to the asset."
      },
      why: "The maturity gap is a shortage of medium-term debt. Investor tax relief draws in equity, easing the funding gap rather than the maturity gap.",
      rev: ["solve", "fact"]
    },
    // e5c: evaluating sources of finance for small businesses
    {
      id: "e5c-01", o: "e5c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a business angel?",
      options: [
        "A bank that lends to small businesses on special terms",
        "A government agency that guarantees loans",
        "A wealthy individual investing their own money",
        "An online platform that matches lenders with borrowers"
      ],
      answer: 2,
      wrong: {
        0: "Banks lend; angels invest personally, usually for shares.",
        1: "Government guarantees are a separate form of help.",
        3: "That describes peer-to-peer lending."
      },
      why: "Business angels are wealthy individuals, often former entrepreneurs, who invest their own money, usually for equity, and often give advice too.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-02", o: "e5c", type: "mr", marks: 2, diff: 2,
      stem: "Compared with a venture capital fund, which TWO of the following are typical of business angels?",
      options: [
        "They invest smaller sums",
        "They invest only in listed companies",
        "They often invest at an earlier stage",
        "They lend secured on property",
        "They never seek a return on their money"
      ],
      answer: [0, 2],
      wrong: {
        1: "Angels invest in unlisted young firms; listed companies raise equity on the market.",
        3: "Angels usually take shares, not secured loans.",
        4: "Angels want a return, usually through growth and an eventual sale of their shares."
      },
      why: "Angels fill the part of the funding gap below venture capital: smaller sums, often at start-up or early growth, decided quickly by the individual.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-03", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "Vellow Tech Co sells components to a large carmaker, which pays after 120 days. The carmaker's bank offers to pay Vellow's approved invoices at once, less a charge based on the carmaker's credit rating. What is this arrangement?",
      options: [
        "Supply chain finance",
        "Invoice discounting by Vellow's own bank",
        "Peer-to-peer lending",
        "A government loan guarantee"
      ],
      answer: 0,
      wrong: {
        1: "Invoice discounting is arranged by the supplier and priced on its own risk.",
        2: "Peer-to-peer lending matches individual lenders and borrowers on an online platform.",
        3: "No government guarantee is involved."
      },
      why: "Supply chain finance (reverse factoring) is led by the buyer: its bank pays approved invoices early, at a cost based on the buyer's stronger credit rating.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-04", o: "e5c", type: "num", marks: 2, diff: 2,
      stem: "Under a supply chain finance scheme, Wenvoral Foods Co can be paid a $200,000 approved invoice now instead of in 90 days. The bank charges interest at 5% a year for the period paid early, deducted from the payment, on the basis of a 365-day year. How much will Wenvoral receive now? Give your answer to the nearest $.",
      answer: { value: 197534, dp: 0, unit: "$" },
      steps: [
        "Charge = $200,000 x 5% x 90 ÷ 365 = $2,465.75.",
        "Amount received = $200,000 - $2,465.75 = $197,534.25, so $197,534."
      ],
      why: "The supplier gets cash early at a rate set by the buyer's credit rating; the charge is interest for the 90 days paid early.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-05", o: "e5c", type: "match", marks: 2, diff: 2,
      stem: "Match each way of crowdfunding to what backers receive.",
      rows: ["Equity crowdfunding", "Reward crowdfunding", "Donation crowdfunding", "Debt crowdfunding"],
      cols: ["Shares in the business", "A product or other benefit", "Nothing in return", "Interest and repayment"],
      answer: [0, 1, 2, 3],
      why: "Equity backers become shareholders; reward backers get a product or perk; donors get nothing financial; debt backers are lenders, paid interest and repaid.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-06", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "Xenia runs Tindrel Games Co, which is developing a new board game. She raises money from 900 people online, each of whom will receive a copy of the game when it is made. Apart from the finance, what is a further benefit of this?",
      options: [
        "The backers will become shareholders with votes",
        "It shows there is demand for the game before it is made",
        "The money must be repaid with interest",
        "It guarantees the game will be profitable"
      ],
      answer: 1,
      wrong: {
        0: "Reward backers receive a product, not shares.",
        2: "Reward crowdfunding is not a loan; backers get the game, not interest.",
        3: "Pre-orders show demand; they do not guarantee profit."
      },
      why: "Reward crowdfunding is a form of pre-sale: hundreds of backers paying in advance tests and proves demand, and builds a following of early customers.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-07", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a drawback for a small business of raising equity from a business angel?",
      options: [
        "The angel will demand fixed interest every year",
        "The angel will take security over the owner's home",
        "The angel can force the company into liquidation for late payment",
        "The owners give up part of their ownership and some control"
      ],
      answer: 3,
      wrong: {
        0: "An angel taking shares receives dividends and growth, not fixed interest.",
        1: "Security over a home is what lenders ask for, not equity investors.",
        2: "Shareholders cannot petition for late payment as creditors can; there is no payment due."
      },
      why: "An angel takes shares, often a seat on the board and a say in big decisions, and will want an exit later: the owners' control is diluted.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-08", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about peer-to-peer lending. 1: The platform matches lenders directly with borrowers, without a bank taking deposits. 2: Rates are always lower than bank rates for every borrower. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: risky borrowers may pay high rates on platforms.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is right: that is what defines peer-to-peer lending."
      },
      why: "Peer-to-peer platforms cut out the bank, which can mean quick decisions and flexible terms, but rates reflect each borrower's risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-09", o: "e5c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about sources of finance for small businesses true or false?",
      rows: [
        "Supply chain finance is priced on the supplier's own credit rating.",
        "Business angels often bring business experience as well as money.",
        "Equity crowdfunding gives backers shares in the business.",
        "Venture capital funds usually plan to sell their stake within a few years."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Supply chain finance is priced on the buyer's rating; angels often mentor; equity backers become shareholders; venture capitalists plan an exit through a sale or listing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-10", o: "e5c", type: "mc", marks: 2, diff: 3,
      stem: "Zandor Bio Co is a young biotechnology company with no revenue, high risk and the hope of very fast growth. It needs $5m. Which source is most suitable?",
      options: [
        "A five-year bank loan",
        "Peer-to-peer lending",
        "Supply chain finance",
        "Venture capital"
      ],
      answer: 3,
      wrong: {
        0: "With no revenue or security, a bank would not lend $5m to a firm this risky.",
        1: "Lenders on platforms need interest from cash flows Zandor does not have.",
        2: "Zandor has no sales invoices to a large buyer to finance."
      },
      why: "High-risk, high-growth firms without cash flows suit equity. $5m is beyond most angels, so venture capital, which seeks a large gain on exit, fits best.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-11", o: "e5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are risks or drawbacks of equity crowdfunding for a small business?",
      options: [
        "Its plans become public, which may help competitors",
        "Backers can demand repayment on demand",
        "Managing many small shareholders can be costly",
        "Interest is not tax-deductible",
        "It needs a stock market listing"
      ],
      answer: [0, 2],
      wrong: {
        1: "Equity backers are shareholders, not lenders, and cannot demand repayment.",
        3: "Equity carries no interest, so this is not a drawback of equity crowdfunding.",
        4: "Equity crowdfunding is used precisely by unlisted firms."
      },
      why: "A public pitch reveals the firm's plans, and hundreds of small shareholders bring communication and administration costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-12", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "Lucía runs Brackavel Joinery Co, which has steady profits and good equipment. She needs $40,000 and wants to keep full ownership. Which is most suitable?",
      options: [
        "A business angel",
        "Equity crowdfunding",
        "Venture capital",
        "A secured term loan"
      ],
      answer: 3,
      wrong: {
        0: "An angel would take shares, so she would lose full ownership.",
        1: "Equity backers would become shareholders.",
        2: "Venture capital takes equity and seeks fast growth, not steady joinery work; and $40,000 is far too small."
      },
      why: "Steady profits can service debt and the equipment gives security, so debt is possible, cheaper than equity and leaves ownership unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-13", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "Why can a small supplier obtain cheaper finance through supply chain finance than through factoring its own invoices?",
      options: [
        "Supply chain finance has no cost at all",
        "The bank relies on the buyer's promise to pay",
        "The government pays the interest",
        "The supplier's invoices are no longer owed to it"
      ],
      answer: 1,
      wrong: {
        0: "There is a charge, though usually a low one.",
        2: "No government payment is involved.",
        3: "The supplier is paid early; the buyer still pays the invoice in full, to the bank."
      },
      why: "The buyer has approved the invoice and will pay the bank, so the bank prices the risk on the buyer's credit rating, usually far better than the supplier's.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-14", o: "e5c", type: "mc", marks: 2, diff: 1,
      stem: "Which word correctly completes this sentence? 'Raising money from many people, each giving a small amount through an online platform, is known as ________.'",
      options: ["factoring", "crowdfunding", "leasing", "underwriting"],
      answer: 1,
      wrong: {
        0: "Factoring is selling or borrowing against receivables.",
        2: "Leasing is the use of an asset in return for regular payments.",
        3: "Underwriting is a guarantee that a share issue will be taken up."
      },
      why: "Crowdfunding draws small sums from many backers via a platform, for equity, rewards, donations or loans.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5c-15", o: "e5c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is the LEAST suitable source of finance for a small business seeking $30,000 to buy a machine that will last five years?",
      options: [
        "An equipment lease over five years",
        "A five-year loan under a government guarantee scheme",
        "A peer-to-peer loan over five years",
        "An overdraft repayable on demand"
      ],
      answer: 3,
      wrong: {
        0: "A five-year lease matches the life of the machine.",
        1: "A five-year guaranteed loan matches the asset and eases the lack of security.",
        2: "A five-year platform loan matches the asset's life."
      },
      why: "Matching: a five-year asset needs five-year finance. An overdraft is short-term and repayable on demand, so it leaves the business exposed.",
      rev: ["solve", "fact"]
    },
    {
      id: "e5a-16", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Lowfield Co, a small unlisted company owned by its two founders, has grown fast and needs $400,000 for machinery that will last eight years. Its bank, which knows the business well, has offered to lend at its standard business rate, but only as a one-year overdraft that is repayable on demand. Which financing problem of small businesses does the bank's offer show most clearly?",
      options: ["The funding gap", "The cost of lending", "Information asymmetry", "The maturity gap"],
      answer: 3,
      wrong: { 0: "The funding gap is a shortage of equity and long-term finance from any source; Lowfield is offered finance, but on the wrong term.", 1: "The bank offers its standard rate, so the price of the loan is not the problem here.", 2: "The bank knows the business well; the problem is the term it will lend for." },
      why: "The maturity gap: banks readily give short-term overdrafts but small firms struggle to get medium-term loans that match assets lasting several years. Funding eight-year machinery with an overdraft repayable on demand is a mismatch.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-16", o: "e5b", type: "mc", marks: 2, diff: 1,
      stem: "Daniela runs Brookvale Co, a two-year-old engineering firm with a sound business plan. Her bank will not lend the $250,000 she needs, because the company has too few assets to secure the loan and she will not pledge her home. Under a government scheme, the bank could lend, with the government covering 75% of any loss on the loan in return for a small premium paid by Brookvale. What is this scheme?",
      options: ["A loan guarantee scheme", "A government grant", "Supply chain finance", "A tax relief for investors"],
      answer: 0,
      wrong: { 1: "A grant is money given that need not be repaid; here the bank lends and Brookvale must repay.", 2: "Supply chain finance is arranged by a large buyer to pay its suppliers early; no buyer is involved here.", 3: "Tax reliefs encourage individuals to buy shares in small firms; this is a bank loan." },
      why: "A loan guarantee scheme makes the government guarantor of part of a bank loan to a small firm that lacks security. The bank's risk falls, so it lends; the borrower pays a premium and still repays the loan.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-16", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "Fernhill Co, a small packaging maker, sells mainly to Corwell plc, a large retailer with a strong credit rating that pays its suppliers after 90 days. Corwell has arranged with its bank that suppliers can have their approved invoices paid within ten days, for a charge based on Corwell's credit rating. Fernhill's own overdraft costs much more. Which source of finance is Fernhill being offered?",
      options: ["Factoring with recourse", "Supply chain finance", "Invoice discounting", "Peer-to-peer lending"],
      answer: 1,
      wrong: { 0: "Factoring is arranged by the supplier for its sales ledger, and with recourse the supplier bears bad debts; here the buyer sets it up for approved invoices.", 2: "In invoice discounting the supplier borrows against its own invoices from its own lender; here the buyer's bank pays.", 3: "Peer-to-peer lending matches borrowers with individual lenders on a platform; no platform is involved." },
      why: "Supply chain finance (reverse factoring): a large buyer arranges for a bank to pay its suppliers' approved invoices early, at a cost based on the buyer's stronger credit rating, cheaper than the supplier could borrow alone.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e5-01", area: "e", o: ["e5a", "e5b", "e5c"],
      scenario: "Dalvoren Outdoor Co was set up three years ago by two friends, Ines and Tariq, and makes waterproof clothing. Sales have grown by 40% a year. It is profitable but often short of cash, and it relies on a $90,000 overdraft. It now needs $300,000: $180,000 for cutting and sealing machines that will last six years, and $120,000 to build up inventory and fund customers' credit as sales grow. Its bank will lend for the machines only if the owners give personal guarantees, which they are unwilling to do. The owners are considering four options: a five-year loan under a government loan guarantee scheme covering 75% of the loan; an investment by a business angel for 30% of the shares; a reward crowdfunding campaign offering jackets to backers; and joining a supply chain finance scheme run by Dalvoren's largest customer, a retailer that pays after 75 days.",
      items: [
        {
          id: "mtq-e5-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Which financing problem does the bank's demand for personal guarantees mainly show?",
          options: [
            "Too little security",
            "Tax exhaustion",
            "Overcapitalisation",
            "Too much equity"
          ],
          answer: 0,
          wrong: {
            1: "Tax exhaustion concerns interest exceeding taxable profit.",
            2: "Overcapitalisation is having more finance than needed; Dalvoren is short.",
            3: "Dalvoren's problem is a lack of finance, not too much equity."
          },
          why: "The bank asks for guarantees because the business lacks security of its own: a common problem for SMEs.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e5-01-2", type: "match", marks: 2, diff: 2,
          stem: "Match each of Dalvoren's needs to the term of finance that best matches it.",
          rows: [
            "The $180,000 of machines",
            "The $120,000 for inventory and customers' credit"
          ],
          cols: ["Medium-term", "Short-term or working capital finance"],
          answer: [0, 1],
          why: "Machines lasting six years suit medium-term finance (the maturity gap SMEs face); working capital that rises and falls with sales suits short-term finance such as invoice finance.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e5-01-3", type: "num", marks: 2, diff: 1,
          stem: "If Dalvoren borrows $180,000 under the loan guarantee scheme and later repays nothing, how much would the bank lose, before any recovery from Dalvoren's assets? Give your answer to the nearest $.",
          answer: { value: 45000, dp: 0, unit: "$" },
          steps: [
            "Government guarantee = 75% x $180,000 = $135,000.",
            "Bank's loss = $180,000 - $135,000 = $45,000."
          ],
          why: "The scheme covers 75% of the loan, so the bank bears only the other 25%, which is why it will lend without personal guarantees.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e5-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following are drawbacks for Ines and Tariq of the business angel option?",
          options: [
            "They would give up 30% of the ownership and future profits",
            "The angel would demand fixed interest each year",
            "The angel may want a say in decisions and an exit in a few years",
            "The angel would require personal guarantees",
            "The finance must be repaid within a year"
          ],
          answer: [0, 2],
          wrong: {
            1: "An angel takes shares, which earn dividends and growth, not fixed interest.",
            3: "Equity investors do not ask for personal guarantees; lenders do.",
            4: "Equity is permanent finance with no repayment date."
          },
          why: "Angel finance is equity: the owners share future profits and control, and the angel will look for a way to sell the stake later.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e5-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What is the main advantage to Dalvoren of joining its largest customer's supply chain finance scheme?",
          options: [
            "It provides the $180,000 for the machines",
            "Dalvoren no longer has to deliver goods to the retailer",
            "Early payment priced on the retailer's credit rating",
            "The retailer must pay Dalvoren's overdraft interest"
          ],
          answer: 2,
          wrong: {
            0: "Supply chain finance advances money against invoices; it does not fund machines.",
            1: "Dalvoren must still supply the goods; the scheme only speeds up payment.",
            3: "The retailer does not take on Dalvoren's overdraft."
          },
          why: "The retailer's bank pays approved invoices at once, priced on the retailer's strong rating, easing Dalvoren's working capital need cheaply.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-e5-01", area: "e", o: ["e5a", "e5c", "e3c", "e1e"],
      scenario: "Ferrisby Co is a small private company that makes made-to-measure kitchens. It is owned and run by two sisters, Alys and Megan Ferris, who take a large dividend each year as their main income. Ferrisby has traded for six years and has grown quickly, but its premises and most of its machinery are leased, so it owns few assets. Its only borrowing is a bank overdraft, repayable on demand, which averaged about $2.7m during the latest year; the bank charges interest of 1.8% a quarter on it, compounded quarterly.\n\nThe sisters want to open a second workshop, costing $2.4m, with machinery that will last about seven years. It is expected to add $0.5m a year to operating profit from next year. Ferrisby's bank has offered a seven-year loan of $2.4m at 7% a year, secured on the new machinery and on personal guarantees from both sisters, with a covenant that dividends must not exceed 50% of profit after tax. The sisters had hoped to pay themselves dividends of $0.6m next year. They have also been approached by a business angel, and Megan has read about crowdfunding. Corporation tax is 20%. Assume that next year's results will be those of the latest year, plus the new workshop's operating profit and the interest on the new loan, and that the overdraft interest will not change.",
      table: {
        caption: "Ferrisby Co: statement of profit or loss for the latest year",
        head: ["Item", "$'000"],
        rows: [
          ["Revenue", "9,000"],
          ["Variable cost of sales", "(4,500)"],
          ["Variable distribution costs", "(900)"],
          ["Fixed operating costs", "(2,400)"],
          ["Operating profit", "1,200"],
          ["Interest on the overdraft", "(200)"],
          ["Profit before tax", "1,000"],
          ["Tax at 20%", "(200)"],
          ["Profit after tax", "800"]
        ]
      },
      items: [
        {
          id: "cr-e5-01-1", type: "fill", marks: 6, diff: 2, unit: "Ferrisby Co",
          stem: "Complete the following for Ferrisby Co.",
          lines: [
            { t: "Contribution in the latest year ($'000)", gap: { value: 3600, dp: 0 } },
            { t: "Operating gearing in the latest year, contribution ÷ operating profit (times, two decimal places)", gap: { value: 3, dp: 2 } },
            { t: "Interest cover in the latest year (times, two decimal places)", gap: { value: 6, dp: 2 } },
            { t: "Interest cover next year, with the bank loan (times, two decimal places)", gap: { value: 4.62, dp: 2 } },
            { t: "Effective annual interest rate on the overdraft (%, two decimal places)", gap: { value: 7.4, dp: 2 } },
            { t: "Largest dividend the covenant allows next year ($'000, to the nearest $'000)", gap: { value: 533, dp: 0 } }
          ],
          steps: [
            "Contribution = revenue less all variable costs = 9,000 - 4,500 - 900 = 3,600.",
            "Operating gearing = 3,600 ÷ 1,200 = 3.00 times.",
            "Interest cover = 1,200 ÷ 200 = 6.00 times.",
            "Next year: operating profit = 1,200 + 500 = 1,700; interest = 200 + 7% x 2,400 = 200 + 168 = 368; cover = 1,700 ÷ 368 = 4.62 times.",
            "Effective rate = 1.018^4 - 1 = 1.073967 - 1 = 7.40%.",
            "Profit after tax next year = (1,700 - 368) x 0.80 = 1,065.6; covenant limit = 50% x 1,065.6 = 532.8, or 533."
          ],
          why: "Contribution deducts every variable cost, including distribution. Interest cover uses profit before interest and tax. A quarterly rate compounds over four quarters. The covenant limits dividends to half of profit after tax, after the new interest.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-01-2", type: "write", marks: 4, diff: 2,
          stem: "Explain what Ferrisby's operating gearing and interest cover show about the risk carried by the bank and by the sisters, and comment on the dividend the sisters hope to pay next year.",
          guide: [
            { p: "Operating gearing of 3.00 times means a 10% fall in revenue would cut operating profit by about 30%, because the fixed costs of $2.4m do not fall with sales.", m: 1 },
            { p: "The new loan adds financial gearing on top of high operating gearing, so the sisters' profit after interest would swing even more with sales.", m: 1 },
            { p: "Interest cover falls from 6.00 to 4.62 times (own figures); still adequate, but with high operating gearing a fall in sales would erode it quickly, which is the bank's risk.", m: 1 },
            { p: "The covenant caps next year's dividend at about $533,000 (own figure), below the $600,000 the sisters want, so they must accept less or breach the covenant.", m: 1 },
            { p: "The dividend is also limited by cash, not just profit: the overdraft is repayable on demand and the workshop needs cash before it earns any.", m: 1 },
            { p: "The personal guarantees put the sisters' own assets at risk if Ferrisby cannot repay, so they carry much of the bank's risk themselves.", m: 1 }
          ],
          model: "Ferrisby's operating gearing of 3.00 times shows that its profit is sensitive to sales: because its fixed costs of $2.4m do not fall when sales do, a 10% fall in revenue would cut operating profit by about 30%. The new loan adds financial gearing on top, so the profit left for the sisters after interest would swing even more. Interest cover would fall from 6.00 to 4.62 times. That is still a reasonable margin for the bank, but with high operating gearing a downturn in sales would erode it quickly, and the bank has asked for personal guarantees, which put the sisters' own assets at risk if Ferrisby cannot pay.\n\nThe sisters hope to take $600,000 in dividends, but the covenant would cap them at about $533,000, half of next year's expected profit after tax. They would have to accept less or breach the loan terms. Cash matters too: profit is not cash, the overdraft can be withdrawn at any time, and the workshop will use cash before it earns any.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-01-3", type: "write", marks: 6, diff: 2,
          stem: "Discuss the problems that small businesses such as Ferrisby Co face in raising finance, with reference to Ferrisby's situation.",
          guide: [
            { p: "Funding gap: Ferrisby is too small to issue shares on a stock market, the sisters' own funds are limited, and a $2.4m deal is small for most venture capitalists.", m: 1 },
            { p: "Maturity gap: banks lend readily on overdraft but less readily for the medium term; Ferrisby has been funding growth with an overdraft.", m: 1 },
            { p: "Funding long-term growth with an overdraft repayable on demand, at an effective 7.40% (own figure), is a mismatch: the bank could withdraw it at any time.", m: 1 },
            { p: "Too little security: with leased premises and machinery Ferrisby owns few assets, so the bank wants a charge on the new machinery and personal guarantees.", m: 1 },
            { p: "Information asymmetry: a private company with six years' trading, little published information and two key people looks risky to lenders.", m: 1 },
            { p: "Cost: the cost of assessing and monitoring a loan is much the same whatever its size, so small firms pay higher rates and fees relative to the sum borrowed.", m: 1 },
            { p: "Covenants restrict the dividends the sisters rely on as income, a conflict between the owners' needs and the lender's protection.", m: 1 },
            { p: "The seven-year loan does match the machinery's life of about seven years, which eases the maturity problem if Ferrisby accepts the terms.", m: 1 }
          ],
          model: "Small businesses find finance hard to raise because they look risky to lenders and investors. Ferrisby shows most of the usual problems. It faces a funding gap: it is far too small to issue shares on a stock market, the sisters' own money is limited, and a $2.4m deal is too small to interest most venture capital funds, so equity is hard to find.\n\nIt also shows the maturity gap. Banks readily offer overdrafts but are less keen to lend for the medium term, and Ferrisby has been funding its growth with an overdraft that averaged $2.7m, repayable on demand and costing an effective 7.40% a year. Funding long-term needs this way is risky, because the bank could withdraw the facility at any time. The seven-year loan now offered would match the machinery's life, which is a better fit.\n\nSecurity is a further problem. Ferrisby leases its premises and most of its machinery, so it owns few assets to offer, and the bank wants a charge on the new machinery and personal guarantees from both sisters. Lenders also know little about a six-year-old private company that depends on two people, and the cost of assessing a small loan is high relative to its size, so rates and fees are higher. Finally, the covenant on dividends clashes with the sisters' need for income, showing how lenders protect themselves by restricting the owners.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-01-4", type: "write", marks: 4, diff: 2,
          stem: "Discuss TWO sources of finance, other than the bank loan, that Ferrisby Co could use for the new workshop.",
          guide: [
            { p: "Business angel: a wealthy individual investing their own money for equity, who decides quickly and brings experience and contacts.", m: 1 },
            { p: "Applied: the sisters would give up part of the ownership and some control, and the angel would want an exit and a high return; but there is no interest and no dividend covenant.", m: 1 },
            { p: "Crowdfunding: raising money from many people through an online platform, as equity or loans; for a consumer business it can also build a following and test demand.", m: 1 },
            { p: "Applied: platform fees, public disclosure of Ferrisby's plans, no certainty of raising the full $2.4m, and many small shareholders to manage.", m: 1 },
            { p: "A government loan guarantee scheme could reduce the need for personal guarantees, as the government would cover part of the bank's loss.", m: 1 },
            { p: "Leasing the new machinery, as Ferrisby already does, secures the finance on the asset itself and matches its seven-year life.", m: 1 }
          ],
          model: "A business angel is a wealthy individual who invests their own money, usually for equity, in a growing private company. An angel could decide quickly and bring business experience and contacts. For Ferrisby the cost is ownership and control: the sisters would have to share profits and decisions, and the angel would want a high return and a way to sell the stake within a few years. In return there would be no interest to pay and no covenant on dividends, which would ease the pressure on the sisters' income.\n\nCrowdfunding raises money from many people through an online platform, either for shares or as loans. Ferrisby sells kitchens to households, so a campaign could also build a following and test demand for the second workshop. But the platform charges fees, Ferrisby would have to publish its plans, there is no certainty of raising the full $2.4m, and an equity campaign would leave many small shareholders to manage. A business angel looks the more suitable of the two for a sum of this size.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
