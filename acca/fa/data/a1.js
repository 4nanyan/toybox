// ACCA FA part A1: The purpose of financial statements. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).a1 = {
  lessons: {
    a1a: {
      cap: "What reporting is",
      tldr: "Financial reporting records, analyses and summarises a business's money data so that outsiders can judge its position and performance.",
      icon: "book",
      points: [
        { h: "Three jobs", t: "Financial reporting **records** transactions (bookkeeping), **analyses** them into the right accounts and **summarises** them into financial statements that people outside the business can read." },
        { h: "Its purpose", t: "To give information about the business's **financial position**, its **financial performance** and its **cash flows** that helps users decide whether to invest in it, lend to it or trade with it." },
        { h: "Stewardship", t: "Owners who do not run the business use the statements to see how well managers have **looked after the resources** entrusted to them: reporting holds management to account." },
        { h: "What it covers", t: "A full set: **statement of financial position**, **statement of profit or loss and other comprehensive income**, **statement of changes in equity**, **statement of cash flows** and the **notes**." },
        { h: "What it does not cover", t: "It reports **past** transactions measured in **money**. Staff skill, customer loyalty or next year's plans are not recorded unless they meet the rules for an element." },
        { h: "Financial vs management", t: "**Financial accounting** is for outsiders, mostly historical, in formats set by law and standards. **Management accounting** is for managers, often forward-looking, in any format that helps them." },
        { h: "General purpose", t: "The statements are **general purpose**: one set meets the common needs of many users. They cannot answer every question any one user may have." }
      ],
      visual: {
        kind: "flow", title: "From transactions to financial statements",
        steps: [
          { h: "Transactions", t: "Sales, purchases, payments, receipts" },
          { h: "Record", t: "Books of prime entry and the ledger" },
          { h: "Analyse", t: "Classify into accounts: assets, liabilities, income, expenses" },
          { h: "Summarise", t: "Trial balance, then the financial statements" },
          { h: "Users decide", t: "Invest, lend, trade, judge management" }
        ]
      },
      terms: [
        { t: "Financial reporting", d: "Turning a business's transactions into financial statements for users outside it: record, classify, summarise." },
        { t: "Bookkeeping", d: "The day-to-day recording of transactions in the books, the first stage of financial reporting." },
        { t: "Financial position", d: "What the business controls and owes at a date, shown in the statement of financial position." },
        { t: "Financial performance", d: "What the business earned and spent over a period, shown in the statement of profit or loss." },
        { t: "Stewardship", d: "Managers' responsibility to use the owners' resources well and to account for how they did so." },
        { t: "General purpose financial statements", d: "One set of statements prepared to meet the common needs of a wide range of users." }
      ],
      example: {
        scenario: "Petra Lund owns 60% of Halvey Ltd but plays no part in running it. She wants to know whether the directors used the business's resources well last year and whether to buy more shares.",
        steps: [
          "Recording: every sale, purchase and payment of Halvey Ltd was entered in its books during the year.",
          "Analysing: the entries were classified into accounts such as revenue, wages, inventory and loans.",
          "Summarising: the accounts were drawn together into the financial statements at the year end.",
          "Stewardship: Petra compares profit and net assets with last year to judge how the directors did.",
          "Decision: she uses the same statements to judge whether more shares are worth buying."
        ],
        answer: "The statements serve both of Petra's needs: holding the directors to account and deciding whether to invest more."
      },
      traps: [
        { wrong: "Financial reporting is just bookkeeping.", right: "Bookkeeping is the recording stage; reporting also analyses and summarises for users." },
        { wrong: "Financial statements show everything of value in a business.", right: "They show items measured in money that meet the rules for an element; staff skill, for example, is left out." },
        { wrong: "Financial statements are mainly prepared for managers.", right: "They are prepared for users outside the business; managers can ask for any information they want." },
        { wrong: "Financial reporting forecasts the future.", right: "It reports past transactions; users may use it to help them predict, but forecasts are not its content." }
      ],
      check: {
        q: "Which statement shows a business's financial position at a date?",
        options: ["Statement of profit or loss", "Statement of financial position", "Statement of cash flows"],
        answer: 1,
        why: "Position at a date is shown by the statement of financial position: assets, liabilities and equity at the reporting date."
      }
    },
    a1b: {
      cap: "Three business types",
      tldr: "In law sole traders and partners are their business; a company is a separate person whose owners have limited liability.",
      icon: "building",
      points: [
        { h: "Sole trader", t: "One person owns the business and usually runs it. In law the owner **and the business are the same person**, so the owner is personally liable for all its debts: **unlimited liability**." },
        { h: "Partnership", t: "Two or more people carry on a business together **with a view to profit**. In an ordinary partnership the partners have **unlimited liability** and each can bind the firm in its normal business." },
        { h: "Limited liability company", t: "A **separate legal person**: it owns its assets, owes its debts, makes contracts and can sue and be sued in its own name. Its owners are **shareholders**; it is run by **directors**." },
        { h: "Limited liability", t: "A shareholder can lose **only what was paid, or is still unpaid, on the shares**. The company's creditors cannot claim the shareholder's own house or savings." },
        { h: "Perpetual succession", t: "A company carries on when shareholders sell their shares or die. A sole trader's business ends with the owner; a partnership changes when a partner leaves or joins." },
        { h: "Business entity concept", t: "In the **accounts** every business is kept separate from its owners, even a sole trader. This is an accounting rule, not the legal position." },
        { h: "Equity in each", t: "Sole trader: **capital**, less **drawings**. Partnership: a capital and a current account for each partner. Company: **share capital** and **reserves**; owners receive **dividends**." },
        { h: "Regulation", t: "Companies must follow **companies legislation**, file financial statements publicly and, above a size, have them **audited**. Sole traders and partnerships mostly answer to the tax authorities." }
      ],
      visual: {
        kind: "compare", title: "How the law treats each",
        cols: ["Sole trader", "Partnership", "Limited company"],
        rows: [
          { h: "Owners", cells: ["One person", "Two or more partners", "Shareholders"] },
          { h: "Separate legal person?", cells: ["No", "No (ordinary partnership)", "Yes"] },
          { h: "Owners' liability", cells: ["Unlimited", "Unlimited", "Limited to the shares"] },
          { h: "Owners take out", cells: ["Drawings", "Drawings", "Dividends"] },
          { h: "Public accounts", cells: ["Not required", "Not required", "Required by law"] }
        ]
      },
      terms: [
        { t: "Sole trader", d: "A business owned by one person who is not legally separate from it." },
        { t: "Partnership", d: "Two or more people carrying on a business in common with a view to profit." },
        { t: "Limited liability company", d: "A business set up as a legal person separate from its shareholders, whose liability is limited to their shares." },
        { t: "Unlimited liability", d: "The owner's personal assets can be taken to pay the business's debts." },
        { t: "Limited liability", d: "A shareholder's loss is capped at the amount paid or unpaid on the shares." },
        { t: "Perpetual succession", d: "A company continues to exist whatever happens to its individual shareholders." },
        { t: "Drawings", d: "Cash or goods a sole trader or partner takes out of the business for personal use." }
      ],
      example: {
        scenario: "Three businesses each owe a supplier $50,000 they cannot pay: Owen Brask, a sole trader; Brask & Ilves, a partnership of two; and Brask Tiles Ltd, whose shares are fully paid.",
        steps: [
          "Owen Brask: he and the business are one person in law, so the supplier can claim his personal assets.",
          "Brask & Ilves: the partners have unlimited liability for the firm's debts, so their personal assets are at risk too.",
          "Brask Tiles Ltd: the debt is the company's own; the shares are fully paid, so the shareholders owe nothing more.",
          "In all three, the accounts were kept separate from the owners under the business entity concept."
        ],
        answer: "Only the company's owners are protected: their loss stops at what they paid for their shares."
      },
      traps: [
        { wrong: "A sole trader is a separate legal entity because its accounts are kept separately.", right: "The separation is an accounting concept only; in law the owner and business are one." },
        { wrong: "A company's directors are always its owners.", right: "Shareholders own it and directors run it; in a small company they may be the same people, but the roles differ." },
        { wrong: "Limited liability means the company's debts are limited.", right: "The company owes all its debts in full; it is the shareholders' liability that is limited." },
        { wrong: "Company owners take drawings.", right: "Shareholders receive dividends; drawings are for sole traders and partners." }
      ],
      check: {
        q: "Who owns a limited liability company?",
        options: ["Its directors", "Its shareholders", "Its creditors"],
        answer: 1,
        why: "Shareholders own the company; directors manage it on their behalf, and creditors are owed money by it."
      }
    },
    a1c: {
      cap: "Choosing a form",
      tldr: "Sole traders and partners stay simple and private but risk everything; a company protects owners and raises money, at a cost.",
      icon: "scale",
      points: [
        { h: "Sole trader: for", t: "**Cheap and quick** to start, **full control**, the owner keeps **all the profit**, and accounts stay **private** (shared only with the tax authority)." },
        { h: "Sole trader: against", t: "**Unlimited liability**; finance limited to the owner's savings and personal borrowing; the work and risk rest on one person; the business may end when the owner stops." },
        { h: "Partnership: for", t: "More **capital** and more **skills** than one person; work and decisions are shared; still fairly simple to set up and run, with **private** accounts." },
        { h: "Partnership: against", t: "**Unlimited liability**, including for debts a partner runs up in the firm's name; **disputes** between partners; profits must be shared; changes when a partner leaves." },
        { h: "Company: for", t: "**Limited liability**; easier to **raise finance** (issue shares, lenders more willing); **perpetual succession**; ownership passes simply by **transferring shares**." },
        { h: "Company: against", t: "**Formation and running costs**; financial statements are **public**; more **regulation** (companies law, accounting standards, audit above a size); owners may lose control to directors." },
        { h: "The trade-off", t: "A business usually starts small and simple and **becomes a company** when its risks, its need for finance or its number of owners grow." }
      ],
      visual: {
        kind: "compare", title: "Pros and cons at a glance",
        cols: ["Sole trader", "Partnership", "Limited company"],
        rows: [
          { h: "Owners' risk", cells: ["Unlimited", "Unlimited, shared", "Limited to shares"] },
          { h: "Raising finance", cells: ["Hardest", "Easier: several owners", "Easiest: issue shares"] },
          { h: "Cost and admin", cells: ["Lowest", "Low", "Highest"] },
          { h: "Privacy", cells: ["Private", "Private", "Public accounts"] },
          { h: "Continuity", cells: ["Ends with the owner", "Changes with partners", "Perpetual succession"] }
        ]
      },
      terms: [
        { t: "Formation costs", d: "The fees and work needed to register and set up a company." },
        { t: "Disclosure", d: "A company's duty to make its financial statements and other details available to the public." },
        { t: "Audit", d: "An independent examination of financial statements, required by law for companies above a size limit." },
        { t: "Partnership agreement", d: "The partners' agreement on how profits are shared, capital is put in and decisions are made." },
        { t: "Separation of ownership and control", d: "In a company, shareholders own the business but directors run it." }
      ],
      example: {
        scenario: "Ines Varga runs a growing bakery as a sole trader. She wants to open three more shops, which needs $400,000, and two investors will join her only if they cannot lose more than they put in.",
        steps: [
          "Staying a sole trader: she keeps control and privacy, but must find $400,000 herself and carries all the risk.",
          "Forming a partnership: the investors could join, but they would have unlimited liability, which they refuse.",
          "Forming a company: the investors buy shares and can lose only what they pay for them.",
          "Cost of the company: registration, public financial statements, more regulation and possibly an audit.",
          "Balance: the need for outside finance with limited liability outweighs the extra cost and loss of privacy."
        ],
        answer: "A limited liability company suits Ines: it gives her investors limited liability and makes the finance easier to raise."
      },
      traps: [
        { wrong: "A company is always the best choice.", right: "For a small, low-risk business the costs, regulation and loss of privacy may outweigh the benefits." },
        { wrong: "Partners are liable only up to what they put in.", right: "In an ordinary partnership the partners' liability for the firm's debts is unlimited." },
        { wrong: "Limited liability makes a company free of regulation.", right: "Limited liability is paid for with more regulation and public disclosure." },
        { wrong: "A sole trader cannot borrow.", right: "A sole trader can borrow, but lenders rely on the owner personally, so finance is harder to obtain." }
      ],
      check: {
        q: "Which is an advantage of trading as a sole trader rather than as a company?",
        options: ["Limited liability", "Easier to raise share capital", "Accounts kept private"],
        answer: 2,
        why: "A sole trader need not publish financial statements. Limited liability and share capital belong to companies."
      }
    }
  },
  questions: [
    // a1a: what financial reporting is
    {
      id: "a1a-01", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Financial reporting turns a business's transactions into information for outside users by ________. Which words correctly complete this sentence?",
      options: ["entering them in the books, sorting them into accounts and drawing them into statements", "entering them in the books and having an independent auditor check them", "forecasting results, setting budgets and controlling costs for managers", "collecting the data the tax authority needs to work out tax due"],
      answer: 0,
      wrong: { 1: "Entering transactions is part of it, but an audit is an independent check carried out afterwards, not part of reporting.", 2: "Forecasting, budgeting and cost control are management accounting tasks.", 3: "The tax authority is one user of the figures; working out tax is not what reporting does." },
      why: "Financial reporting records transactions, analyses (classifies) them into accounts and summarises them into financial statements for users outside the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-02", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of general purpose financial statements?",
      options: ["To set the business's budget for next year", "To record every transaction of the business in detail", "To calculate the tax the business must pay on its profits for the year", "To give users information that helps them make economic decisions"],
      answer: 3,
      wrong: { 0: "Budgets are internal plans prepared through management accounting.", 1: "That is the job of the books and ledgers; the statements summarise them.", 2: "Tax is worked out from them but under tax rules; it is not their purpose." },
      why: "Financial statements give information about position, performance and cash flows that helps investors, lenders and others decide whether to provide resources to the business.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-03", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Does each of the following form part of a complete set of financial statements under IFRS?",
      rows: ["Statement of changes in equity", "Next year's sales budget", "Notes to the financial statements", "Statement of cash flows"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "A complete set is the statement of financial position, the statement of profit or loss and other comprehensive income, the statement of changes in equity, the statement of cash flows and the notes. Budgets are internal plans.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-04", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Is each feature typical of financial accounting or of management accounting?",
      rows: ["Prepared mainly for users outside the business", "Format set by law and accounting standards", "Often includes forecasts and plans", "Prepared in any format that suits managers"],
      cols: ["Financial accounting", "Management accounting"],
      answer: [0, 0, 1, 1],
      why: "Financial accounting serves outsiders, follows legal and IFRS formats and reports the past. Management accounting serves managers, can look forward and uses whatever format helps them decide.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-05", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Rhea Solberg owns all the shares in Tamsin Ltd but lives abroad and leaves the company to its directors. She reads its financial statements each year to see how well the directors have looked after the company's assets. Which purpose of financial reporting does this illustrate?",
      options: ["Budgetary control", "Tax assessment", "Bookkeeping", "Stewardship"],
      answer: 3,
      wrong: { 0: "Budgetary control is an internal management task comparing actual results with plans.", 1: "Tax assessment is the tax authority's use of the figures, not the owner's.", 2: "Bookkeeping is the recording stage, not a use made of the statements." },
      why: "Stewardship: financial statements show how managers have used the resources the owners entrusted to them, so owners can hold them to account.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-06", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would NOT be recognised in a company's financial statements?",
      options: ["The skill and loyalty of its staff", "Inventory held in its warehouse", "A loan from its bank", "Its plan to open a new factory next year", "Wages owed to staff at the year end"],
      answer: [0, 3],
      wrong: { 1: "Inventory is an asset the company controls, so it is recognised.", 2: "The loan is an obligation from a past event, a liability.", 4: "Wages owed are an obligation for work already done, a liability." },
      why: "Financial statements report past transactions measured in money. Staff skill is not controlled by the company and cannot be measured reliably; a plan is a future intention with no past event.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-07", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which statement reports a business's financial performance over a period?",
      options: ["Statement of financial position", "Sales day book", "Trial balance", "Statement of profit or loss"],
      answer: 3,
      wrong: { 0: "This shows position at a single date, not performance over a period.", 1: "A day book is a book of prime entry used for recording.", 2: "A trial balance is an internal list of ledger balances used to prepare the statements." },
      why: "The statement of profit or loss sets income against expenses for the period to give profit or loss, the measure of performance.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-08", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about financial reporting. 1: It is mainly concerned with transactions that have already happened. 2: It must include every item of value to the business, whether or not it can be measured in money. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: only items measured in money that meet an element's definition are included.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: reporting records past transactions." },
      why: "Financial reporting records and summarises past transactions in money terms. Items that cannot be measured in money, such as a good reputation built up over time, are left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-09", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the best example of the 'analysing' stage of financial reporting?",
      options: ["Writing a sales invoice to a customer", "Posting a payment for electricity to the electricity expense account", "Publishing the annual report and financial statements on the company's website", "Counting the cash in the till at the end of the day"],
      answer: 1,
      wrong: { 0: "Issuing an invoice creates the source document for a transaction; it is not analysis.", 2: "Publishing presents the summarised statements to users.", 3: "Counting cash is a control check, not classifying a transaction." },
      why: "Analysing means classifying each transaction into the right account, such as an expense, an asset or a liability, so that it can later be summarised.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-10", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the financial statements of a limited company true or false?",
      rows: ["They are aimed mainly at the company's managers", "They report on past performance and position", "They are prepared in a format set by law and standards", "They meet every information need of every user"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Financial statements are general purpose reports for outsiders, follow legal and IFRS formats and report the past. Managers can ask for other information, and no single set can meet every need of every user.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-11", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the first stage in producing financial statements?",
      options: ["Recording transactions in books of prime entry", "Summarising balances in a trial balance", "Preparing the statement of financial position", "Classifying ledger balances as assets or expenses"],
      answer: 0,
      wrong: { 1: "The trial balance is drawn up after transactions have been recorded and posted.", 2: "The statements are the end of the process.", 3: "Classifying is analysis, which comes after recording." },
      why: "Transactions are first recorded from source documents in books of prime entry, then posted and analysed in the ledger, and finally summarised.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-12", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO pieces of information is a statement of cash flows designed to give?",
      options: ["How much cash the business generated from its operations", "The profit earned in the period", "How the business spent cash on non-current assets", "The market value of the business"],
      answer: [0, 2],
      wrong: { 1: "Profit is shown in the statement of profit or loss; it is not the same as cash.", 3: "No financial statement aims to show the market value of the whole business." },
      why: "The statement of cash flows shows cash from operating activities, cash spent or received on investing activities such as buying non-current assets, and cash from financing.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-13", o: "a1a", type: "mc", marks: 2, diff: 3,
      stem: "Why are financial statements described as 'general purpose'?",
      options: ["They can be used for any purpose, including setting budgets", "They are prepared to meet the common needs of many users", "They follow no particular format", "They are prepared only for the general public"],
      answer: 1,
      wrong: { 0: "They are not designed for internal planning such as budgets.", 2: "They follow formats set by law and accounting standards.", 3: "The public is one user, but investors and lenders are the main ones." },
      why: "One set of statements serves a wide range of users with similar needs, mainly investors, lenders and other creditors, who cannot demand reports tailored to them.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-14", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Karel Novak's business made a large profit in the year, but its bank balance fell sharply. Which financial statement best explains why?",
      options: ["Statement of profit or loss", "Statement of changes in equity", "Statement of cash flows", "Statement of financial position"],
      answer: 2,
      wrong: { 0: "It shows the profit but not where the cash went.", 1: "It shows changes in the owners' interest, not cash movements.", 3: "It shows the bank balance at the year end, not why it changed." },
      why: "The statement of cash flows reconciles the movement in cash, showing cash from operations, investment spending and financing, so it explains why profit and cash differ.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-15", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Match each stage of financial reporting to the activity.",
      rows: ["Entering a supplier's invoice in the purchase day book", "Drawing up the statement of financial position", "Posting a rent payment to the rent expense account"],
      cols: ["Recording", "Analysing", "Summarising"],
      answer: [0, 2, 1],
      why: "Entering a source document in a book of prime entry is recording; classifying a payment into its account is analysing; drawing balances together into a statement is summarising.",
      rev: ["solve", "fact"]
    },

    // a1b: sole traders, partnerships and companies
    {
      id: "a1b-01", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which type of business is a separate legal person from its owners?",
      options: ["A sole trader", "An ordinary partnership", "All three, under the business entity concept", "A limited liability company"],
      answer: 3,
      wrong: { 0: "In law a sole trader and the business are the same person.", 1: "An ordinary partnership is not separate from its partners in law.", 2: "The business entity concept is an accounting rule; it does not create a legal person." },
      why: "A limited liability company is incorporated as a legal person in its own right: it owns its assets, owes its debts and can sue and be sued.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-02", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Ulla Berg owns 2,000 fully paid $1 shares in Norrfield Ltd, which goes into liquidation owing $300,000 more than its assets. How much can Norrfield's creditors claim from Ulla personally?",
      options: ["$2,000", "$300,000", "Nothing", "A share of $300,000 in proportion to her shareholding"],
      answer: 2,
      wrong: { 0: "She has already paid the $2,000 for her shares; that is what she loses, but creditors cannot claim it again.", 1: "That is unlimited liability, which shareholders do not have.", 3: "Shareholders do not share the company's debts at all." },
      why: "A shareholder's liability is limited to any amount unpaid on the shares. Ulla's shares are fully paid, so she owes nothing more; she loses only her $2,000 investment.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-03", o: "a1b", type: "match", marks: 2, diff: 1,
      stem: "Is each statement about a sole trader true or false?",
      rows: ["The owner is personally liable for all the business's debts", "The business is a separate legal person", "The accounts treat the business as separate from the owner", "The owner withdraws profit as dividends"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A sole trader has unlimited liability and is not legally separate from the business, but the business entity concept keeps the accounts separate. A sole trader takes drawings, not dividends.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-04", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "A partnership is two or more people carrying on a business in common ________. Which words correctly complete this sentence?",
      options: ["with limited liability", "under a company's name", "as a separate legal person", "with a view to profit"],
      answer: 3,
      wrong: { 0: "Partners in an ordinary partnership have unlimited liability.", 1: "A partnership is not a company and need not trade under one.", 2: "An ordinary partnership is not a separate legal person." },
      why: "A partnership exists when two or more people carry on a business together with a view to making a profit. No registration as a company is involved.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-05", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Match each feature to the type of business it describes.",
      rows: ["Owners receive dividends", "A single owner takes drawings", "Each owner has a capital and a current account", "Continues unchanged when an owner sells their stake"],
      cols: ["Sole trader", "Partnership", "Limited company"],
      answer: [2, 0, 1, 2],
      why: "Shareholders receive dividends, and a company continues whatever happens to its shareholders (perpetual succession). A sole trader takes drawings. Partners' equity is usually kept in capital and current accounts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-06", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the best description of 'perpetual succession'?",
      options: ["The company carries on whatever happens to its shareholders", "The directors hold office until they die", "A sole trader's business passes automatically to the owner's family on death", "Partners may join a firm without the others' consent"],
      answer: 0,
      wrong: { 1: "Directors can be removed or retire; the term is about the company, not directors.", 2: "A sole trader's business has no existence apart from the owner.", 3: "That is a point about partnership agreements, not succession." },
      why: "As a separate legal person, a company carries on regardless of shareholders selling their shares or dying. Its existence ends only when it is wound up.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-07", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following can a limited liability company do in its own name?",
      options: ["Own land and buildings", "Take drawings", "Be sued by a customer", "Vote at its own general meeting"],
      answer: [0, 2],
      wrong: { 1: "Drawings are taken by sole traders and partners, not by a company.", 3: "Shareholders vote at general meetings; the company itself does not." },
      why: "A company is a legal person: it can own property, make contracts, and sue or be sued in its own name.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-08", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: The business entity concept makes a sole trader legally separate from the business. 2: A company's shareholders and its directors may be the same people. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the concept separates the accounts, not the legal position.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: in many small companies the owners are also the directors." },
      why: "The business entity concept is an accounting rule; in law a sole trader is the business. Shareholders own a company and directors run it, and one person can hold both roles.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-09", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Femi and Joss trade as an ordinary partnership. In the firm's normal course of business Joss orders $18,000 of equipment for the firm, without asking Femi. The firm's assets are not enough to pay for it. Which statement best describes the partners' liability for this debt?",
      options: ["Only Joss is liable, as he placed the order", "Only Femi is liable, as the senior partner", "Both partners are liable, without limit", "Neither partner is liable: only the firm is"],
      answer: 2,
      wrong: { 0: "A partner acting in the firm's normal business binds the firm, so the debt is the firm's and every partner's.", 1: "Seniority does not change partners' liability.", 3: "An ordinary partnership is not a separate legal person shielding the partners." },
      why: "Each partner can bind the firm in its normal business, and partners in an ordinary partnership have unlimited liability for the firm's debts, so both Femi and Joss can lose their personal assets to pay it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-10", o: "a1b", type: "match", marks: 2, diff: 1,
      stem: "Is each a legal requirement for a limited liability company?",
      rows: ["Making its financial statements available to the public", "Paying a dividend every year", "Following companies legislation", "Having one shareholder who also runs the business"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Companies must comply with companies legislation, including filing financial statements publicly. Dividends are paid only if declared, and there is no rule that an owner runs the company.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-11", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "In a limited liability company, who is responsible for managing the business day to day?",
      options: ["The directors", "The shareholders", "The auditors", "The creditors"],
      answer: 0,
      wrong: { 1: "Shareholders own the company and appoint directors but do not run it as owners.", 2: "Auditors check the financial statements independently.", 3: "Creditors are owed money and have no right to manage." },
      why: "Shareholders appoint directors to run the company on their behalf; this separates ownership from control.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-12", o: "a1b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements about the equity of each type of business is NOT correct?",
      options: ["A sole trader's equity is called capital", "Partners' equity is often split into capital and current accounts", "A company's equity is share capital and reserves", "A company's equity is reduced by its directors' drawings"],
      answer: 3,
      wrong: { 0: "Correct: a sole trader's equity is capital, reduced by drawings.", 1: "Correct: partners often have fixed capital accounts and current accounts for profit shares and drawings.", 2: "Correct: a company's equity consists of share capital and reserves such as retained earnings." },
      why: "Directors do not take drawings: they are paid salaries, which are expenses. A company's equity is reduced by dividends to shareholders.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-13", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements are true of both a sole trader and an ordinary partnership?",
      options: ["The owners have unlimited liability", "The business is a separate legal person", "The owners take drawings", "The accounts must be audited by law"],
      answer: [0, 2],
      wrong: { 1: "Neither is a separate legal person.", 3: "There is no general legal audit requirement for either; audit applies to companies above a size." },
      why: "Sole traders and partners are personally liable for all the business's debts and take drawings out of the business.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-14", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Imogen buys 5,000 $1 shares in Cradley Ltd, paying 60 cents a share now and agreeing to pay the rest later. Cradley Ltd then fails. What is the most Imogen can still be required to pay towards its debts?",
      options: ["$3,000", "$2,000", "$5,000", "Nothing"],
      answer: 1,
      wrong: { 0: "$3,000 is what she has already paid (5,000 x $0.60).", 2: "$5,000 is the full nominal value, part of which is already paid.", 3: "The unpaid part of her shares can still be called." },
      why: "Liability is limited to the amount unpaid on the shares: 5,000 x ($1.00 - $0.60) = $2,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-15", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the business entity concept true or false?",
      rows: ["It applies to sole traders as well as companies", "It means the owner is not liable for business debts", "An owner's personal car bought privately is left out of the business accounts", "It applies only to businesses that are separate legal persons"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Every business keeps its accounts separate from its owners, whatever its legal form, so private assets stay out. The concept says nothing about legal liability.",
      rev: ["solve", "fact"]
    },

    // a1c: advantages and disadvantages
    {
      id: "a1c-01", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "What is the main disadvantage of trading as a sole trader?",
      options: ["The owner must share the profits with others", "The owner has unlimited liability", "The accounts must be published", "The business must have an audit"],
      answer: 1,
      wrong: { 0: "A sole trader keeps all the profit.", 2: "A sole trader's accounts are private.", 3: "Audit is a requirement for companies above a size, not for sole traders." },
      why: "A sole trader is personally liable for all the business's debts, so personal assets are at risk if the business fails.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-02", o: "a1c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO are advantages of trading through a limited liability company rather than as a sole trader?",
      options: ["The owners' liability is limited", "Financial statements stay private", "Finance can be raised by issuing shares", "Fewer legal rules apply"],
      answer: [0, 2],
      wrong: { 1: "Companies must make their financial statements public.", 3: "Companies face more regulation, not less." },
      why: "Shareholders can lose only what they paid or owe on their shares, and a company can raise money by issuing shares to new investors.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-03", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Is each an advantage or a disadvantage of forming a partnership rather than trading as a sole trader?",
      rows: ["More capital can be brought in", "Each partner is bound by the others' business decisions", "Skills and workload can be shared", "Profits must be divided"],
      cols: ["Advantage", "Disadvantage"],
      answer: [0, 1, 0, 1],
      why: "Partners bring more money and skills and share the work, but each is bound by the others' acts and the profit is split between them.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-04", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Sanne Vos is a self-employed graphic designer working from home. Her customers pay promptly, she has no borrowings and she wants to keep her affairs private. Which form of business is most likely to suit her?",
      options: ["A limited liability company", "A partnership", "A sole trader", "A company listed on a stock exchange"],
      answer: 2,
      wrong: { 0: "With little risk and no need for outside finance, the costs and public disclosure of a company outweigh its benefits.", 1: "She works alone, so there is no partner.", 3: "A listing brings heavy regulation and is for raising large sums from the public." },
      why: "With low risk, no need for outside finance and a wish for privacy, the simplicity, low cost and private accounts of a sole trader outweigh the lack of limited liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-05", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a disadvantage of trading as a limited liability company?",
      options: ["Formation and annual filing costs", "Public disclosure of its financial statements to competitors", "Ownership can be transferred by selling shares", "An audit is required above a size limit"],
      answer: 2,
      wrong: { 0: "Registering and running a company costs more, a disadvantage.", 1: "Competitors and others can read its accounts, a disadvantage.", 3: "An audit adds cost and work, a disadvantage." },
      why: "Being able to pass ownership on simply by selling shares, while the company carries on, is an advantage of incorporation.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-06", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Match each feature to the business form it is an advantage of.",
      rows: ["Owners' personal assets are protected", "The one owner keeps all the profit", "Two or more owners pool skills while keeping accounts private"],
      cols: ["Sole trader", "Partnership", "Limited company"],
      answer: [2, 0, 1],
      why: "Limited liability protects shareholders' personal assets. A sole trader keeps all the profit. A partnership brings several owners together without public accounts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-07", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about forming a company. 1: Lenders may be more willing to lend because the company can give security over its assets. 2: The owners keep complete privacy over the company's results. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a company must make its financial statements public.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: companies can offer security, including floating charges, which helps them borrow." },
      why: "A company can borrow against its own assets, which makes finance easier to obtain, but it must make its financial statements available to the public.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-08", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Which form of business usually finds it easiest to raise large amounts of finance?",
      options: ["A sole trader", "A partnership", "A limited liability company", "Each finds it equally easy whatever its form"],
      answer: 2,
      wrong: { 0: "A sole trader relies on one person's savings and borrowing.", 1: "A partnership adds partners' money but cannot issue shares.", 3: "Limited liability and share issues make a real difference for companies." },
      why: "A company can issue shares to many investors, who are attracted by limited liability, and can give lenders security over its assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-09", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Arlo and Bex trade in partnership. Which TWO problems could they avoid by forming a limited liability company instead?",
      options: ["Being personally liable for all the firm's debts", "Having to share the profits", "The business having to be re-formed if one of them leaves", "Paying tax on their profits"],
      answer: [0, 2],
      wrong: { 1: "As shareholders they would still share the profits through dividends.", 3: "A company pays tax on its profits too." },
      why: "A company gives limited liability and perpetual succession, so the owners' homes are protected and the business continues if one owner leaves.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-10", o: "a1c", type: "match", marks: 2, diff: 1,
      stem: "Is each statement about the choice of business form true or false?",
      rows: ["A sole trader can start trading with very few formalities", "A partnership protects partners from the firm's debts", "A company's costs of administration are usually higher", "A company's owners always keep full control of daily decisions"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Sole traders start simply; companies cost more to run. Ordinary partners have unlimited liability, and in a company the directors make daily decisions, so owners may lose some control.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-11", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "Dalia Ortiz runs a profitable building firm as a sole trader. A large customer has just sued a rival builder for $2 million over faulty work. Which factor most strongly suggests Dalia should form a company?",
      options: ["She would keep all the profit", "Her personal assets would be safe from claims", "Her financial statements would stay private", "She would need to keep fewer accounting records"],
      answer: 1,
      wrong: { 0: "She already keeps all the profit as a sole trader.", 2: "A company's financial statements are public, so privacy is lost.", 3: "A company must keep more records, not fewer." },
      why: "In a high-risk trade the main reason to incorporate is limited liability: claims against the company cannot reach the owner's personal assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-12", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely reason for a growing business to change from a partnership into a limited liability company?",
      options: ["To raise finance from outside investors", "To protect the owners from the firm's debts", "To let ownership pass easily between people", "To disclose less information publicly"],
      answer: 3,
      wrong: { 0: "Issuing shares to investors is a common reason to incorporate.", 1: "Limited liability is a main reason to incorporate.", 2: "Shares can be transferred, a reason to incorporate." },
      why: "Becoming a company increases public disclosure: its financial statements must be made available. A partnership's accounts are private, so disclosure cannot be a reason to switch.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-13", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Does each business form require its financial statements to be made public by law?",
      rows: ["Sole trader", "Ordinary partnership", "Limited liability company"],
      cols: ["Yes", "No"],
      answer: [1, 1, 0],
      why: "Only companies must file their financial statements for public inspection. Sole traders and partnerships share theirs with the tax authority and anyone they choose, such as a bank.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-14", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "Which disadvantage of a limited liability company arises from the separation of ownership and control?",
      options: ["Directors may act in their own interests rather than the shareholders'", "Creditors cannot claim from the shareholders' own personal assets if it fails", "The company must pay registration fees", "The company continues when shareholders die"],
      answer: 0,
      wrong: { 1: "That is limited liability, an advantage to shareholders.", 2: "Registration fees are a formation cost, not a result of separating ownership from control.", 3: "That is perpetual succession, an advantage." },
      why: "When shareholders own the company but directors run it, directors may pursue their own aims. Shareholders rely on the financial statements, and an audit, to hold them to account.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-15", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "A business owner who wants full control, low running costs and private accounts, and who accepts ________, is likely to choose to trade as a sole trader. Which words correctly complete this sentence?",
      options: ["limited liability", "perpetual succession", "public disclosure", "unlimited liability"],
      answer: 3,
      wrong: { 0: "Limited liability is not available to a sole trader.", 1: "Perpetual succession belongs to companies; a sole trader's business ends with the owner.", 2: "Public disclosure is a feature of companies, not sole traders." },
      why: "The price of a sole trader's simplicity, control and privacy is unlimited liability for the business's debts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-16", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Ruth Penry and Osian Lloyd run a catering business together and share its profits equally. They have never formed a company. The business now owes a food supplier $40,000, which it cannot pay out of its own assets. The supplier's solicitor writes to both of them. Which statement about the debt is correct?",
      options: [
        "The supplier can claim only the business's assets",
        "Each partner is liable for only $20,000 of the debt",
        "Either partner can be made to pay the whole debt",
        "The supplier must claim from the business's shareholders"
      ],
      answer: 2,
      wrong: { 0: "That is limited liability, which a partnership does not have: the partners' own assets can be claimed.", 1: "Sharing profits equally does not cap each partner's liability for the firm's debts at half.", 3: "A partnership has partners, not shareholders; only a company issues shares." },
      why: "An ordinary partnership is not a separate legal person and its partners have unlimited liability. They are jointly and severally liable, so the supplier can pursue either partner for the whole $40,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-16", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about financial reporting true or false?",
      rows: [
        "It reports on the financial position and performance of a business",
        "It summarises financial data into statements",
        "It gives information to users outside the business",
        "It is used by sole traders as well as companies"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. Financial reporting records, analyses and summarises transactions into statements that give owners, lenders and others information, whatever the type of business.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-17", o: "a1b", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about a business run by a sole trader true or false?",
      rows: [
        "The business is a separate legal person from its owner",
        "The owner's liability is limited to the capital put in",
        "The owner must publish the business's financial statements",
        "The business can raise finance by issuing shares"
      ],
      cols: ["True","False"],
      answer: [1,1,1,1],
      why: "All four are false. In law a sole trader and the business are one person, with unlimited liability; there is no duty to publish accounts, and only a company can issue shares.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
