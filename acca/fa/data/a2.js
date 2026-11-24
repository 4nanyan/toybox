// ACCA FA part A2: Stakeholders' needs. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).a2 = {
  lessons: {
    a2a: {
      cap: "Who reads the accounts",
      tldr: "Investors, lenders, suppliers, customers, employees, government and the public each read financial statements for a different question.",
      icon: "stakeholders",
      points: [
        { h: "Primary users", t: "IFRS aims general purpose financial statements at **existing and potential investors, lenders and other creditors**: people who provide resources and cannot demand reports made for them." },
        { h: "Investors", t: "Shareholders and would-be shareholders want to know about **profit**, **dividends**, **risk** and growth, and whether management has **used their resources well** (stewardship): buy, hold or sell?" },
        { h: "Lenders", t: "Banks and holders of loans want to know whether the business can **pay interest** and **repay the loan** when due, and what **assets** could secure it." },
        { h: "Suppliers", t: "Trade creditors want to know whether they will be **paid on time**: they look at **liquidity**, cash and the amount owed to payables." },
        { h: "Customers", t: "Customers, especially those relying on long-term supply or warranties, want to know whether the business will **survive and keep supplying**." },
        { h: "Employees", t: "Staff and their representatives want to know about **job security**, the business's ability to **pay wages and pensions**, and its profitability when pay is negotiated." },
        { h: "Government and public", t: "**Tax authorities** use profits to assess tax; government agencies use figures for **statistics** and regulation. The **public** asks about local jobs, the environment and the business's place in the community." },
        { h: "Management", t: "Managers use the figures too, but they can **get any internal information they need**, so general purpose statements are not prepared mainly for them." }
      ],
      visual: {
        kind: "compare", title: "Users and their main question",
        cols: ["User", "Main question"],
        rows: [
          { h: "Investors", cells: ["Shareholders, potential buyers", "Return, risk, stewardship"] },
          { h: "Lenders", cells: ["Banks, loan holders", "Interest paid and loan repaid?"] },
          { h: "Suppliers", cells: ["Trade creditors", "Will we be paid on time?"] },
          { h: "Customers", cells: ["Buyers relying on supply", "Will it keep supplying?"] },
          { h: "Employees", cells: ["Staff, trade unions", "Jobs, pay and pensions safe?"] },
          { h: "Government", cells: ["Tax authority, agencies", "Tax due, statistics, rules met?"] },
          { h: "Public", cells: ["Local community, groups", "Jobs, environment, community"] }
        ]
      },
      terms: [
        { t: "User", d: "A person or group who relies on financial statements to make decisions about the business." },
        { t: "Primary users", d: "Existing and potential investors, lenders and other creditors, the users IFRS financial statements are aimed at." },
        { t: "Liquidity", d: "The business's ability to pay its debts as they fall due." },
        { t: "Profitability", d: "How much profit the business earns relative to its sales or resources." },
        { t: "Stewardship", d: "How well management has looked after the resources provided by the owners." }
      ],
      example: {
        scenario: "Gorsedale Ltd, a furniture maker, publishes its financial statements. Four readers look at them: Mira, who holds shares; Coastline Bank, which lent $500,000; Fenwick Timber, which supplies wood on 60-day credit; and the staff union negotiating pay.",
        steps: [
          "Mira looks at profit, dividends and growth to decide whether to keep her shares.",
          "Coastline Bank looks at cash flows and assets to judge whether interest and the loan will be paid.",
          "Fenwick Timber looks at cash and current liabilities to judge whether it will be paid in 60 days.",
          "The union looks at profit and stability to judge what pay rise the business can afford.",
          "All four read the same set: general purpose statements serve their common needs."
        ],
        answer: "One set of statements answers different questions: return for the investor, repayment for the lender, prompt payment for the supplier, pay and security for staff."
      },
      traps: [
        { wrong: "Financial statements are prepared mainly for managers.", right: "Managers can get internal information; the statements are aimed at investors, lenders and other creditors." },
        { wrong: "Suppliers care mainly about long-term growth.", right: "Suppliers usually give short credit, so they care most about liquidity: being paid on time." },
        { wrong: "Only shareholders have a right to use the statements.", right: "Many users rely on them; a company's statements are public." },
        { wrong: "Lenders and investors want exactly the same information.", right: "Lenders focus on repayment and security; investors on return, growth and risk." }
      ],
      check: {
        q: "A bank deciding whether to renew a loan is most interested in the business's:",
        options: ["Ability to repay with interest", "Share price", "Number of employees"],
        answer: 0,
        why: "A lender's main concern is whether interest will be paid and the loan repaid, so it looks at cash flows, profit and security."
      }
    }
  },
  questions: [
    {
      id: "a2a-01", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Under IFRS, general purpose financial statements are aimed mainly at which group of users?",
      options: ["Managers, directors and internal auditors", "Employees and trade unions", "Tax authorities", "Investors, lenders and other creditors"],
      answer: 3,
      wrong: { 0: "Managers can obtain any internal information they need, so they are not the main audience.", 1: "Employees use the statements but are not the primary users named by IFRS.", 2: "Tax authorities use the figures but can require specific returns." },
      why: "IFRS names existing and potential investors, lenders and other creditors as primary users: they provide resources and cannot demand tailored reports.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-02", o: "a2a", type: "match", marks: 2, diff: 1,
      stem: "Match each user of financial statements to its main concern.",
      rows: ["A trade supplier giving 30 days' credit", "A shareholder", "A tax authority", "A bank that has made a ten-year loan"],
      cols: ["Return and growth", "Short-term liquidity", "Long-term ability to repay", "Taxable profit"],
      answer: [1, 0, 3, 2],
      why: "Suppliers on short credit care about being paid soon (liquidity). Shareholders look for return and growth. Tax authorities assess tax on profit. A long-term lender asks whether interest and the loan will be paid over years.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-03", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Laszlo is deciding whether to buy shares in Penmore Ltd. Which information in its financial statements is likely to be MOST useful to him?",
      options: ["Profit and dividends over recent years", "The amount owed to trade suppliers", "The number of staff employed", "The tax rate applied to its taxable profits"],
      answer: 0,
      wrong: { 1: "Payables matter most to suppliers judging whether they will be paid.", 2: "Staff numbers interest employees and the public more than an investor.", 3: "The tax rate is set by law and tells him little about Penmore's prospects." },
      why: "A potential investor wants to judge the return he can expect: past profit and dividends help him assess future returns and risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-04", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO users are most concerned with whether a business can pay its debts in the short term?",
      options: ["Trade suppliers", "Potential shareholders deciding on a 10-year investment", "A bank providing an overdraft", "Government statisticians"],
      answer: [0, 2],
      wrong: { 1: "Long-term investors care about return and growth over years more than next month's payments.", 3: "Statisticians collect figures on the economy, not on the business's ability to pay." },
      why: "Suppliers give short credit and an overdraft is repayable on demand, so both focus on liquidity: cash and assets soon turning into cash against debts soon due.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-05", o: "a2a", type: "match", marks: 2, diff: 1,
      stem: "Is each statement about the users of financial statements true or false?",
      rows: ["Employees may use them when negotiating pay", "Customers have no interest in them", "Tax authorities use reported profit as a starting point", "The public may use them to judge a firm's effect on local jobs"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Employees and unions use profit to support pay claims; tax is assessed starting from accounting profit; the public looks at jobs and community impact. Customers relying on long-term supply care whether the business will survive.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-06", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Westbeck Ltd buys a specialised machine from Orrin Ltd, which promises to supply spare parts and servicing for ten years. Why would Westbeck look at Orrin's financial statements?",
      options: ["To judge whether Orrin will pay its own suppliers on time", "To judge whether Orrin is likely to stay in business", "To work out the tax Orrin owes", "To decide what dividend Orrin should pay"],
      answer: 1,
      wrong: { 0: "That is a supplier's concern, not a customer's.", 2: "Working out tax is the tax authority's role.", 3: "Dividends are decided by Orrin's directors and interest shareholders." },
      why: "A customer relying on long-term supply, servicing or warranties wants to know that the business will continue, so it looks at Orrin's stability and profitability.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-07", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Why are a company's managers NOT regarded as the primary users of its general purpose financial statements?",
      options: ["They are not allowed to read them", "They are users only of the tax return", "The statements contain no information about their own work", "They can obtain whatever internal information they need"],
      answer: 3,
      wrong: { 0: "Managers prepare and can read them; nothing prevents this.", 1: "Managers use many internal reports, not only the tax return.", 2: "The statements report the results of their management." },
      why: "Managers can ask for any report they want from inside the business, so general purpose statements are aimed at outsiders who cannot.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-08", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "A lender's main interest in a borrower's financial statements is whether the borrower can ________. Which words correctly complete this sentence?",
      options: ["pay interest and repay the loan", "raise its share price", "increase its number of employees", "pay higher dividends"],
      answer: 0,
      wrong: { 1: "Share price is an investor's concern.", 2: "Staff numbers interest employees and the public.", 3: "Higher dividends interest shareholders; lenders may prefer cash kept in the business." },
      why: "Lenders want the interest paid when due and the loan repaid, so they look at cash flows, profit and the assets that secure the loan.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-09", o: "a2a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: A company's employees are interested in its financial statements because of job security. 2: A company's suppliers are interested mainly in its dividends. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: suppliers care whether they will be paid.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: staff look at stability and the ability to pay wages." },
      why: "Employees want to know whether their jobs, pay and pensions are secure. Suppliers want to know whether they will be paid on time, a question of liquidity, not dividends.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-10", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "Match each user to the reason it would read a company's financial statements.",
      rows: ["A trade union", "A national statistics office", "A local residents' group", "A credit insurer covering a supplier"],
      cols: ["Pay and job security", "Information on the economy", "Effect on the community", "Risk of non-payment"],
      answer: [0, 1, 2, 3],
      why: "Unions bargain over pay and jobs; statistics offices compile national figures; residents care about jobs and the environment nearby; a credit insurer judges whether the company will pay its suppliers.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-11", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are primary users of general purpose financial statements under IFRS?",
      options: ["A bank considering a loan to the company", "The company's finance director", "A potential shareholder", "A newspaper journalist"],
      answer: [0, 2],
      wrong: { 1: "Management can get internal information and is not a primary user.", 3: "The media may read the statements but is not named as a primary user." },
      why: "Primary users are existing and potential investors, lenders and other creditors. A bank considering a loan is a potential lender; a potential shareholder is a potential investor.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-12", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Brannock Bank is deciding whether to make a secured loan to Ostry Ltd. Which information in Ostry's financial statements will help it MOST to judge what security Ostry can offer?",
      options: ["The assets in the statement of financial position", "The revenue in the statement of profit or loss", "The dividends in the statement of changes in equity", "The accounting policies set out in the notes"],
      answer: 0,
      wrong: { 1: "Revenue shows trading activity, not the assets a lender could take if the loan is not repaid.", 2: "Dividends show what was paid to shareholders, not what could secure a loan.", 3: "The policies explain how figures are measured but do not list the assets available." },
      why: "A secured lender looks at the assets the borrower controls, shown in the statement of financial position, since these could be charged as security for repayment.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-13", o: "a2a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following users is LEAST likely to rely on a company's published financial statements to make its decisions?",
      options: ["A potential investor", "A supplier offering credit", "The company's production manager", "A bank reviewing an overdraft facility"],
      answer: 2,
      wrong: { 0: "A potential investor relies on published statements to judge return and risk.", 1: "A supplier relies on them to judge whether it will be paid.", 3: "A bank relies on them, among other information, to judge repayment." },
      why: "A production manager works inside the company and gets detailed internal reports, so has little need of the general purpose statements.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-14", o: "a2a", type: "match", marks: 2, diff: 1,
      stem: "Is each user mainly interested in the company's short-term liquidity?",
      rows: ["A supplier giving 30 days' credit", "A long-term shareholder", "A bank offering an overdraft", "A national statistics office"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Suppliers on short credit and an overdraft lender need the company to pay soon. A long-term shareholder looks at return and growth; statisticians collect economic data.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-15", o: "a2a", type: "mc", marks: 2, diff: 3,
      stem: "Which statement best explains why one set of financial statements can serve many different users?",
      options: ["Every user needs exactly the same information", "Users share common needs for information on position and performance", "Each user can demand its own version of the statements from the company", "Users other than shareholders are not allowed to rely on them"],
      answer: 1,
      wrong: { 0: "Users' needs differ: lenders focus on repayment, investors on return.", 2: "Most users cannot demand tailored reports, which is why general purpose statements exist.", 3: "A company's statements are public, and many users rely on them." },
      why: "Although users ask different questions, they share needs for information on financial position, performance and cash flows, which one general purpose set provides.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-16", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Delyth Morgan represents the staff of Fernhill Ltd in pay talks. The directors say the company cannot afford a pay rise this year. Before the next meeting Delyth wants evidence from the financial statements about whether the company can afford one and whether it will keep providing jobs. What will interest her most?",
      options: [
        "Its share price over the last five years",
        "Its profit, cash position and future prospects",
        "The names of its largest shareholders",
        "The tax rates set by the government"
      ],
      answer: 1,
      wrong: { 0: "A share price matters to investors; it does not show whether wages can be paid.", 2: "Who owns the shares says nothing about whether the company can afford higher pay.", 3: "Tax rates are set outside the company and are not information the statements provide about it." },
      why: "Employees use financial statements to judge the stability and profitability of their employer: its ability to pay wages, provide retirement benefits and keep providing jobs.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
