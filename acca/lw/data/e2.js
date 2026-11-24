// ACCA LW part E2: Loan capital. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).e2 = {
  lessons: {
    e2a: {
      cap: "Power to borrow",
      tldr: "A trading company may borrow by implied power; others need an express one, and the directors use it within any limits set.",
      icon: "money",
      points: [
        { h: "Trading companies", t: "A company formed to **trade** has an **implied power to borrow** for the purposes of its business (**General Auction Estate v Smith**, 1891). Borrowing is a normal part of trading." },
        { h: "Non-trading companies", t: "A company formed for a **non-trading** purpose, such as promoting an art or a charity, needs an **express power** to borrow in its constitution." },
        { h: "Unrestricted objects", t: "A company whose constitution places **no restriction** on its objects may do anything lawful, so it can borrow without any special clause." },
        { h: "Security goes with it", t: "A power to borrow normally carries a power to **give security** for the loan, such as a charge over the company's assets, and to **issue debentures**." },
        { h: "Who decides", t: "In practice the **directors** exercise the power, under the articles' general power to **manage** the company's business." },
        { h: "Limits", t: "The articles or a members' resolution may **cap** what the directors may borrow without the members' approval. Lenders often check the constitution and ask for a board resolution before lending." }
      ],
      visual: {
        kind: "flow", title: "Where the power to borrow comes from",
        steps: [
          { h: "The company's purpose", t: "Trading, non-trading, or objects unrestricted" },
          { h: "The power", t: "Implied for trading; express clause for non-trading" },
          { h: "Who uses it", t: "The directors, under the articles" },
          { h: "Limits", t: "Any cap in the articles or set by the members" }
        ]
      },
      terms: [
        { t: "Implied power", d: "A power a company has because it is needed for its business, even though its constitution does not state it." },
        { t: "Express power", d: "A power that the company's constitution states in words." },
        { t: "Trading company", d: "A company formed to carry on a business for profit, such as making or selling goods." },
        { t: "Borrowing limit", d: "A cap, usually in the articles, on how much the directors may borrow without the members' approval." }
      ],
      example: {
        scenario: "Granby Ltd, a furniture maker, has articles that let the directors borrow up to $2m without the members' approval. The board wants to borrow $3m from a bank to build a new factory.",
        steps: [
          "Granby is a trading company, so it has the power to borrow for its business.",
          "The directors exercise that power under the articles.",
          "The articles cap the directors' borrowing at $2m without members' approval.",
          "The extra $1m therefore needs the members' approval, for example by resolution."
        ],
        answer: "Granby may borrow, but the board must obtain the members' approval before borrowing beyond the $2m limit."
      },
      traps: [
        { wrong: "Every company needs an express clause to borrow.", right: "A trading company has an implied power to borrow for its business." },
        { wrong: "Members must approve each loan.", right: "The directors normally decide, within any limit the articles set." },
        { wrong: "The power to borrow does not include giving security.", right: "It normally carries the power to charge assets and issue debentures." }
      ],
      check: {
        q: "A trading company's constitution says nothing about borrowing. Can it borrow for its business?",
        options: ["Yes, by implied power", "No, never", "Only with the court's leave"],
        answer: 0,
        why: "A trading company has an implied power to borrow for the purposes of its business (General Auction Estate v Smith)."
      }
    },
    e2b: {
      cap: "Debentures",
      tldr: "Loan capital is long-term borrowing; a debenture is the document that records or creates a company's debt, secured or not.",
      icon: "book",
      points: [
        { h: "Loan capital", t: "**Loan capital** is money a company borrows over the longer term, as opposed to the **share capital** its members put in." },
        { h: "What a debenture is", t: "A **debenture** is a document that **records or creates a debt** owed by a company. It may be **secured** by a charge over assets or **unsecured**, though in practice most are secured." },
        { h: "Holder is a creditor", t: "A debenture holder is a **creditor** of the company, not a member. Their rights come from the **terms of the loan**." },
        { h: "Single debenture", t: "One lender, often a **bank**, lends under one debenture." },
        { h: "Series of debentures", t: "Several lenders each take a debenture on the same terms, usually ranking **equally (pari passu)** with each other." },
        { h: "Debenture stock", t: "One loan fund divided into **units** that holders can buy and sell, often in any amount, like shares." },
        { h: "Trust deed", t: "When there are many holders, a **debenture trust deed** appoints a **trustee** to act for them as a group. It sets the amount, interest, repayment date, security, events of default and the trustee's powers." },
        { h: "Terms", t: "Debentures may be issued **at a discount** to their nominal value and may be **convertible** into shares later, though shares obtained by conversion may not be issued at a discount." }
      ],
      visual: {
        kind: "compare", title: "Forms of debenture",
        cols: ["Lenders", "Typical use"],
        rows: [
          { h: "Single debenture", cells: ["One lender", "A bank loan to the company"] },
          { h: "Series", cells: ["Several lenders, ranking equally", "A group of investors on the same terms"] },
          { h: "Debenture stock", cells: ["Many holders of units", "A large issue traded like shares"] }
        ]
      },
      terms: [
        { t: "Loan capital", d: "Money a company has borrowed over the longer term, as distinct from share capital." },
        { t: "Debenture", d: "A document that records or creates a debt owed by a company, whether or not it is secured." },
        { t: "Debenture stock", d: "A single loan fund divided into units that holders can transfer." },
        { t: "Debenture trust deed", d: "A document that appoints a trustee to act for debenture holders and sets the terms of the loan." },
        { t: "Pari passu", d: "Ranking equally, so that each holder in a series has the same priority." },
        { t: "Convertible debenture", d: "A debenture that gives the holder the right to exchange it for shares later." }
      ],
      example: {
        scenario: "Halloran plc needs $10m. Instead of one bank loan it raises the money from about 2,000 investors, who receive units in one loan fund that they can sell to others. A trustee is appointed to act for them.",
        steps: [
          "The money is borrowed, so it is loan capital, not share capital.",
          "It is one fund split into transferable units, so it is debenture stock.",
          "With so many holders, a trust deed appoints a trustee to act for them as a group.",
          "The investors are creditors: they are owed interest and repayment under the deed."
        ],
        answer: "Halloran has issued debenture stock under a trust deed; the holders are its creditors, not its members."
      },
      traps: [
        { wrong: "A debenture is always secured.", right: "It records a debt; it may be secured or unsecured." },
        { wrong: "Debenture holders are members.", right: "They are creditors with rights under the loan terms." },
        { wrong: "Debentures may not be issued at a discount.", right: "Unlike shares, they may." }
      ],
      check: {
        q: "What is a debenture?",
        options: ["A document recording a company's debt", "A certificate showing share ownership", "A list of the company's members"],
        answer: 0,
        why: "A debenture records or creates a debt owed by a company; it may or may not be secured."
      }
    },
    e2c: {
      cap: "Loans against shares",
      tldr: "Debenture holders are creditors paid interest whatever the profits; shareholders are members who vote and take what is left.",
      icon: "scale",
      points: [
        { h: "Status", t: "A **shareholder** is a **member** and part owner. A **debenture holder** is a **creditor** to whom the company owes money." },
        { h: "Return", t: "**Interest** on a debenture is a **debt**: it must be paid under the loan terms **whether or not** there are profits. A **dividend** may be paid only if **declared** out of **distributable profits**." },
        { h: "Control", t: "Shareholders, especially ordinary ones, **vote** in general meetings. Debenture holders have **no vote**, but the loan terms may let them **enforce security**, for example by appointing a receiver." },
        { h: "Repayment", t: "Debentures are **repaid** on the terms of the loan. Share capital is generally **not returned** while the company continues, except under the strict buy-back or reduction rules." },
        { h: "Winding up", t: "**Creditors**, secured ones first, are paid **before** any member gets anything back. Shareholders rank **last**." },
        { h: "Issue and buy-back", t: "Debentures **may** be issued at a discount; shares **may not**. A company may **buy back its debentures** freely, but its own shares only under the capital maintenance rules." },
        { h: "Security", t: "Debentures may be **secured** by charges over the company's assets. Shares can never be secured." }
      ],
      visual: {
        kind: "compare", title: "Shares and debentures",
        cols: ["Shares", "Debentures"],
        rows: [
          { h: "Holder is", cells: ["A member", "A creditor"] },
          { h: "Return", cells: ["Dividend, if declared from profits", "Interest, owed whatever the profits"] },
          { h: "Votes", cells: ["Usually yes (ordinary shares)", "No"] },
          { h: "Winding up", cells: ["Paid last", "Paid before members"] },
          { h: "Issue at a discount", cells: ["Not allowed", "Allowed"] },
          { h: "Security", cells: ["None", "May be secured by a charge"] }
        ]
      },
      terms: [
        { t: "Interest", d: "The price a borrower pays for a loan, owed under the loan terms whatever the borrower's profits." },
        { t: "Dividend", d: "A payment to shareholders out of distributable profits, owed only once declared." },
        { t: "Secured creditor", d: "A creditor whose debt is backed by a charge over some or all of the debtor's assets." },
        { t: "Receiver", d: "A person appointed under a charge to take control of the charged assets and use them to repay the lender." }
      ],
      example: {
        scenario: "Pendle Ltd has made a loss this year. Ilsa holds ordinary shares and Mortimer holds debentures secured by a charge. Interest on the debentures falls due, and the board declares no dividend.",
        steps: [
          "Mortimer is a creditor: his interest is a debt due under the loan terms, whatever Pendle's results.",
          "If Pendle does not pay, Mortimer can sue and may enforce his security.",
          "Ilsa is a member: a dividend needs distributable profits and a declaration, and there is neither.",
          "If Pendle is wound up, Mortimer is paid before Ilsa receives anything."
        ],
        answer: "Mortimer can insist on his interest; Ilsa has no right to a dividend this year and ranks behind him in a winding up."
      },
      traps: [
        { wrong: "Interest, like a dividend, needs profits.", right: "Interest is a debt owed whatever the profits." },
        { wrong: "Debenture holders vote at general meetings.", right: "They are creditors, not members, and have no vote." },
        { wrong: "Shareholders are paid before unsecured creditors.", right: "All creditors are paid before members." }
      ],
      check: {
        q: "Which is owed to its holder even if the company makes no profit?",
        options: ["Debenture interest", "An ordinary dividend", "A preference dividend"],
        answer: 0,
        why: "Interest is a debt under the loan terms; every dividend needs distributable profits and a declaration."
      }
    },
    e2d: {
      cap: "Fixed and floating",
      tldr: "A fixed charge ties down named assets; a floating charge covers a changing class the company may use until it crystallises.",
      icon: "lock",
      points: [
        { h: "What a charge is", t: "A **charge** gives a lender a **security interest** in the company's property. If the company defaults, the lender may have the asset sold to repay the debt, ahead of **unsecured** creditors." },
        { h: "Fixed charge", t: "A **fixed charge** attaches to **specific, identified** property, such as land, buildings or major plant. The company **cannot sell or deal** with it without the lender's **consent**." },
        { h: "Floating charge", t: "A **floating charge** covers a **class of assets, present and future**, that changes in the ordinary course of business, such as inventory or receivables. The company may **deal with them freely** (**Re Yorkshire Woolcombers**, 1903)." },
        { h: "Substance over label", t: "Calling a charge 'fixed' does not make it so. If the company is free to use the assets or their proceeds, it is **floating** (**Re Spectrum Plus**, 2005, on book debts)." },
        { h: "Crystallisation", t: "A floating charge **crystallises**, becoming fixed over the assets of the class **then held**, when the company is **wound up**, **ceases business**, or a **receiver** is appointed, or on an event the charge names (with notice if it requires)." },
        { h: "Lender's view", t: "A fixed charge is the **stronger** security. A floating charge ranks behind fixed charges and, in a liquidation, behind certain **preferential** debts, and its assets may have been sold before it crystallises." },
        { h: "Company's view", t: "A floating charge lets a company borrow against assets, such as inventory, that it must **keep using and selling** to trade." }
      ],
      visual: {
        kind: "compare", title: "Fixed and floating charges",
        cols: ["Fixed charge", "Floating charge"],
        rows: [
          { h: "Assets", cells: ["Specific, identified property", "A class, present and future"] },
          { h: "Typical assets", cells: ["Land, buildings, major plant", "Inventory, receivables, the whole undertaking"] },
          { h: "Company may sell?", cells: ["Only with lender's consent", "Yes, until crystallisation"] },
          { h: "Strength", cells: ["Stronger", "Weaker: ranks behind fixed charges"] }
        ]
      },
      terms: [
        { t: "Charge", d: "A right given to a lender over a company's property as security for a debt." },
        { t: "Fixed charge", d: "A charge over specific property that the company may not sell without the lender's consent." },
        { t: "Floating charge", d: "A charge over a changing class of assets that the company may deal with until the charge crystallises." },
        { t: "Crystallisation", d: "The moment a floating charge becomes fixed over the assets of its class then held by the company." },
        { t: "Book debts", d: "Amounts owed to a company by its customers, also called trade receivables." }
      ],
      example: {
        scenario: "Pellow Ltd gives its bank a floating charge over all its inventory. Pellow keeps selling stock to customers. Later the bank appoints a receiver under the charge.",
        steps: [
          "Before the receiver is appointed, the charge floats: Pellow may sell stock and buyers take it free of the charge.",
          "New stock bought by Pellow falls within the charge, because it covers future assets of the class.",
          "Appointing the receiver crystallises the charge.",
          "From then on the charge is fixed over the inventory Pellow holds at that moment, and Pellow may no longer deal with it freely."
        ],
        answer: "Pellow could trade freely with its stock until the receiver was appointed; the charge then fixed on the inventory held at that time."
      },
      traps: [
        { wrong: "The label in the document decides the type of charge.", right: "The company's freedom to use the assets decides it (Re Spectrum Plus)." },
        { wrong: "A floating charge cannot cover future assets.", right: "It covers the class as it changes, including assets acquired later." },
        { wrong: "After crystallisation the company may still sell freely.", right: "The charge is then fixed on the assets held." }
      ],
      check: {
        q: "Which asset is a floating charge most suited to?",
        options: ["Inventory that is bought and sold", "The company's head office", "A specific named machine"],
        answer: 0,
        why: "A floating charge covers a class of assets that changes in the ordinary course of business, like inventory."
      }
    },
    e2e: {
      cap: "Priority of charges",
      tldr: "Fixed charges beat floating ones over the same asset; charges of the same kind rank by date of creation, if registered.",
      icon: "layers",
      points: [
        { h: "Fixed before floating", t: "Over the same asset, a **fixed charge** ranks **ahead of a floating charge**, even one created **earlier**. Until it crystallises, the floating charge leaves the company free to deal with its assets, including **charging** them." },
        { h: "Same kind, first in time", t: "Between two charges of the **same kind** over the same asset, the one **created first** generally ranks first, provided each is **properly registered**." },
        { h: "Negative pledge", t: "A floating charge may contain a **negative pledge** clause: a promise not to create a later charge ranking ahead of it. It binds a later lender who has **actual notice** of the clause." },
        { h: "Registration matters", t: "A charge that should have been registered but was not is **void** against a liquidator, an administrator and other creditors, so it loses its priority." },
        { h: "Agreement", t: "Lenders may change their order by **agreement**, for example a deed of priority or subordination." },
        { h: "In a liquidation", t: "Fixed charge holders are paid from their assets first; floating charge holders come after the costs of the liquidation and **preferential** creditors." }
      ],
      visual: {
        kind: "flow", title: "Who is paid first from one asset",
        steps: [
          { h: "Fixed charges", t: "In order of creation, if registered" },
          { h: "Floating charges", t: "In order of creation, if registered, after costs and preferential debts" },
          { h: "Unsecured creditors", t: "Including holders of unregistered charges" },
          { h: "Members", t: "Whatever is left" }
        ]
      },
      terms: [
        { t: "Priority", d: "The order in which creditors are paid out of a company's assets." },
        { t: "Negative pledge clause", d: "A promise in a floating charge that the company will not create a later charge ranking ahead of it." },
        { t: "Actual notice", d: "Real knowledge of a fact, as opposed to knowledge the law assumes a person has." },
        { t: "Deed of priority", d: "An agreement between lenders that changes the order in which their charges rank." }
      ],
      example: {
        scenario: "Halbrook Ltd gave a floating charge over all its assets to Xander Bank in January, a fixed charge over its main machine to Yarrow Finance in April, and a second fixed charge over the same machine to Zennor Capital in July. All were registered in time, and there is no negative pledge clause. Halbrook goes into liquidation and the machine is sold.",
        steps: [
          "Fixed charges rank ahead of the floating charge over the machine, despite being created later.",
          "Between the two fixed charges, Yarrow's (April) was created before Zennor's (July).",
          "So Yarrow is paid first from the machine, then Zennor.",
          "Xander's floating charge takes only what is left from the machine, behind the costs and preferential debts."
        ],
        answer: "The order over the machine is Yarrow, then Zennor, then Xander."
      },
      traps: [
        { wrong: "The oldest charge always ranks first.", right: "A later fixed charge beats an earlier floating charge over the same asset." },
        { wrong: "A negative pledge binds every later lender.", right: "Only one who had actual notice of it." },
        { wrong: "An unregistered charge keeps its priority if it came first.", right: "It is void against a liquidator and other creditors." }
      ],
      check: {
        q: "Over the same asset, which usually ranks first?",
        options: ["A later fixed charge", "An earlier floating charge", "An unsecured loan"],
        answer: 0,
        why: "A fixed charge ranks ahead of a floating charge over the same asset, even one created earlier."
      }
    },
    e2f: {
      cap: "Registering charges",
      tldr: "Charges are registered to warn lenders; a charge not registered in time is void against a liquidator, leaving the lender unsecured.",
      icon: "search",
      points: [
        { h: "Why register", t: "Registration gives **public notice** that a company's assets are charged, so people thinking of lending to it or trading with it can see what security already exists." },
        { h: "What is delivered", t: "The **particulars** of the charge and a **copy of the document** creating it are delivered to the **registrar of companies** within **21 days** after the charge is **created**." },
        { h: "Who delivers", t: "The **company** or the **lender** (or another person with an interest) may deliver them. The lender has most to lose, so it usually makes sure it is done." },
        { h: "The register", t: "The registrar enters the charge on the company's public record and issues a **certificate** of registration. The company also keeps copies of its charges open to inspection." },
        { h: "Not registered in time", t: "The charge is **void against a liquidator, an administrator and the company's creditors**. The **debt is still owed** but **unsecured**, and becomes **repayable at once**. Between the company and the lender alone, the charge stays valid." },
        { h: "Late registration", t: "The **court** may extend the time if the failure was accidental or there is another good reason, usually **without prejudice** to rights others gained over the assets in the meantime." },
        { h: "Satisfaction", t: "When the debt is repaid or the asset released, a statement can be filed so the register shows the charge has been **satisfied**." }
      ],
      visual: {
        kind: "flow", title: "Registering a charge",
        steps: [
          { h: "Charge created", t: "The company signs the charge" },
          { h: "Particulars delivered", t: "With a copy of the charge, within the fixed period" },
          { h: "Registrar acts", t: "Enters it on the public register, issues a certificate" },
          { h: "Public notice", t: "Lenders and creditors can see it" },
          { h: "Debt repaid", t: "Satisfaction can be filed" }
        ]
      },
      terms: [
        { t: "Registrar of companies", d: "The public official who keeps the records of companies, including their registered charges." },
        { t: "Particulars of a charge", d: "The key details of a charge, such as its date, the lender and the property charged." },
        { t: "Void against a liquidator", d: "Having no effect against the person winding up the company, so the lender cannot use the security." },
        { t: "Satisfaction", d: "The repayment of a secured debt or the release of the charged property." }
      ],
      example: {
        scenario: "Wickstead Ltd granted a fixed charge over its warehouse to Oriel Finance. Neither of them delivered the particulars to the registrar within the time allowed. A year later Wickstead goes into liquidation, owing Oriel $400,000.",
        steps: [
          "The charge was not registered in time, so it is void against the liquidator and the other creditors.",
          "The loan itself is still valid: Wickstead still owes Oriel $400,000.",
          "Oriel cannot rely on the warehouse as security, so it proves in the liquidation as an unsecured creditor.",
          "Oriel could have asked the court to extend the time earlier, before the liquidation."
        ],
        answer: "Oriel keeps its claim for the debt but loses its security, ranking with the unsecured creditors."
      },
      traps: [
        { wrong: "An unregistered charge cancels the debt.", right: "The debt stands; only the security is lost." },
        { wrong: "Only fixed charges need registering.", right: "Floating charges must be registered too." },
        { wrong: "Late registration by the court defeats charges created in the meantime.", right: "It is usually made without prejudice to rights others gained." }
      ],
      check: {
        q: "What does a lender lose if its charge is not registered in time and the company is wound up?",
        options: ["Its security", "The debt itself", "Its right to interest already paid"],
        answer: 0,
        why: "The charge is void against the liquidator, so the lender becomes unsecured; the debt is still owed."
      }
    }
  },
  questions: [
    // e2a: power to borrow
    {
      id: "e2a-01", o: "e2a", type: "mc", marks: 1, diff: 1,
      stem: "A trading company has ________ power to borrow money for the purposes of its business.\nWhich word(s) correctly complete this sentence?",
      options: ["an implied", "no", "only a court-granted"],
      answer: 0,
      wrong: { 1: "Borrowing is a normal part of trading, so the power exists.", 2: "No court permission is needed." },
      why: "General Auction Estate v Smith (1891): a trading company has an implied power to borrow for its business, even if its constitution says nothing about it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-02", o: "e2a", type: "mc", marks: 1, diff: 1,
      stem: "General Auction Estate v Smith (1891) decided which of the following?",
      options: ["A company may borrow only under an express power in its articles", "A trading company has an implied power to borrow", "Any company, trading or not, has an implied power to borrow"],
      answer: 1,
      wrong: { 0: "The case held that borrowing is incidental to trading, so a trading company needs no express power.", 2: "The implied power goes with trading; it was not extended to every company." },
      why: "The case established that borrowing is incidental to trading, so a trading company may borrow for its business without an express power.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-03", o: "e2a", type: "mc", marks: 1, diff: 2,
      stem: "Which company is most likely to need an express power in its constitution in order to borrow?",
      options: ["A manufacturing company", "A retail company", "A non-trading company"],
      answer: 2,
      wrong: { 0: "A manufacturer trades, so it has an implied power to borrow.", 1: "A retailer trades, so it has an implied power to borrow." },
      why: "Only trading companies have an implied power to borrow. A company formed for a non-trading purpose needs the power stated in its constitution.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-04", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Thornfield Ltd, a building contractor, has articles that let the directors borrow up to $2m without the members' approval. The board wants to borrow $3m.\nWhat is needed?",
      options: [
        "The members' approval above the limit",
        "Nothing, as a trading company may borrow without limit",
        "The court's approval",
        "The consent of Thornfield's existing creditors"
      ],
      answer: 0,
      wrong: { 1: "The company may borrow, but the directors must respect the limit in the articles.", 2: "The court has no role in approving ordinary borrowing.", 3: "Existing creditors have no general right to approve new loans." },
      why: "The power to borrow belongs to the company and is used by the directors within any limit the articles set. Borrowing above the cap needs the members' approval.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-05", o: "e2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a company's power to borrow are correct?",
      options: [
        "Only the members in general meeting may decide each loan",
        "The power to borrow normally carries a power to give security over the company's assets",
        "A trading company may borrow only if its articles say so expressly",
        "In practice, the directors exercise the power under the articles",
        "The power to borrow is granted by the company's bank"
      ],
      answer: [1, 3],
      wrong: { 0: "The directors normally decide, within any limit set.", 2: "A trading company has an implied power to borrow.", 4: "The power comes from the company's purpose and constitution, not from a lender." },
      why: "A power to borrow carries with it the power to charge assets as security. The directors use it under their general power to manage the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-06", o: "e2a", type: "mc", marks: 1, diff: 1,
      stem: "In most companies, the decision to borrow is taken by ________.\nWhich word(s) correctly complete this sentence?",
      options: ["the directors", "every member individually", "the auditor"],
      answer: 0,
      wrong: { 1: "Members do not take management decisions such as borrowing one by one.", 2: "The auditor reports on the accounts and takes no management decisions." },
      why: "The articles usually give the directors the power to manage the business, which includes using the company's power to borrow.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-07", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A company whose objects are unrestricted may borrow without any express power to do so.\n2. A cap in the articles on the directors' borrowing limits what they may borrow without the members' approval.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the cap binds the directors.", 1: "Statement 1 is also correct: unrestricted objects allow any lawful act.", 3: "Both statements are correct." },
      why: "A company with unrestricted objects may do anything lawful, including borrowing. A borrowing cap in the articles limits the directors, who need the members' approval to go beyond it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-08", o: "e2a", type: "mc", marks: 1, diff: 1,
      stem: "A company's articles ________ the amount its directors may borrow.\nWhich words correctly complete this sentence?",
      options: ["can never limit", "must always fix", "may limit"],
      answer: 2,
      wrong: { 0: "Articles commonly cap the directors' borrowing, so that larger loans need the members' approval.", 1: "There is no duty to fix a limit; the articles may leave borrowing to the directors." },
      why: "The articles may cap the directors' borrowing, so that larger loans need the members' approval.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-09", o: "e2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about borrowing powers true or false?",
      rows: [
        "The power to borrow must be renewed by the members every year",
        "Borrowing for its business is within the implied powers of a trading company",
        "A company may borrow only from its own members",
        "A company formed only to promote the arts may need an express power to borrow"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "The power continues without yearly renewal. A trading company may borrow by implied power; a non-trading company, such as one promoting the arts, needs an express power. A company may borrow from anyone willing to lend.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-10", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a source of a company's power to borrow?",
      options: [
        "An express clause in its constitution",
        "The implied power of a trading company",
        "Objects left unrestricted by its constitution",
        "A personal guarantee given by a director"
      ],
      answer: 3,
      wrong: { 0: "An express clause gives the power directly.", 1: "Trading companies have an implied power to borrow.", 2: "Unrestricted objects allow any lawful act, including borrowing." },
      why: "A guarantee is extra security for a lender, given by someone else; it does not give the company power to borrow. The power comes from its constitution or its trading purpose.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-11", o: "e2a", type: "mc", marks: 1, diff: 1,
      stem: "Jessamy Ltd runs a chain of bakeries. Its articles say nothing about borrowing. Can it borrow to open a new shop?",
      options: ["No, never", "Only with the court's approval", "Yes, by implied power"],
      answer: 2,
      wrong: { 0: "A trading company does not need an express clause to borrow.", 1: "No court approval is needed for ordinary borrowing." },
      why: "Jessamy trades, so it has an implied power to borrow for the purposes of its business, such as opening a shop.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-12", o: "e2a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following powers does NOT usually go with a company's power to borrow?",
      options: ["Power to pay dividends out of capital", "Power to give security over its assets", "Power to issue debentures"],
      answer: 0,
      wrong: { 1: "A power to borrow normally carries a power to charge assets as security for the loan.", 2: "Issuing debentures is the usual way of borrowing under the power." },
      why: "A power to borrow normally carries the powers to issue debentures and to charge assets as security for the loan. Dividends may never be paid out of capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-13", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Before lending to Marchmont Ltd, a bank asks to see its articles and a copy of the board resolution approving the loan.\nWhat is the main reason?",
      options: [
        "To find out who Marchmont's shareholders are",
        "To check limits on its power to borrow",
        "To make the directors personally liable for the loan",
        "To obtain a vote at Marchmont's general meetings"
      ],
      answer: 1,
      wrong: { 0: "The articles and a board resolution do not list the shareholders.", 2: "Seeing these documents creates no personal liability.", 3: "A lender gains no vote by reading the articles." },
      why: "The articles may restrict the company's objects or cap the directors' borrowing. The bank checks that the loan is properly authorised within those limits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-14", o: "e2a", type: "match", marks: 2, diff: 2,
      stem: "For each company, say where its power to borrow for its activities comes from.",
      rows: [
        "Lanyon Ltd, a shoe manufacturer whose constitution says nothing about borrowing",
        "The Ferrand Society Ltd, formed only to run a music festival for charity, whose constitution gives it power to borrow",
        "Odell Ltd, whose constitution places no restriction on its objects"
      ],
      cols: ["Implied power of a trading company", "Express power in its constitution", "Unrestricted objects"],
      answer: [0, 1, 2],
      why: "Lanyon trades, so it has an implied power. The Ferrand Society is non-trading and relies on the express clause. Odell's unrestricted objects let it do anything lawful, including borrowing.",
      rev: ['solve', 'fact']
    },

    // e2b: loan capital and debentures
    {
      id: "e2b-01", o: "e2b", type: "mc", marks: 1, diff: 1,
      stem: "A ________ is a document that records or creates a debt owed by a company.\nWhich word(s) correctly complete this sentence?",
      options: ["debenture", "share certificate", "prospectus"],
      answer: 0,
      wrong: { 1: "A share certificate is evidence of share ownership.", 2: "A prospectus invites the public to buy securities; it does not record a debt." },
      why: "A debenture is the document that records or creates a company's debt, whether or not it is secured by a charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-02", o: "e2b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct about a debenture?",
      options: ["It must be secured by a fixed charge", "It must be secured by a charge of some kind", "It may be secured or unsecured"],
      answer: 2,
      wrong: { 0: "A debenture records a debt; it need not be secured at all, let alone by a fixed charge.", 1: "Most debentures are secured, but a document recording an unsecured loan is still a debenture." },
      why: "Most debentures in practice are secured, but the term covers any document recording a company's debt, including an unsecured loan.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-03", o: "e2b", type: "mc", marks: 1, diff: 1,
      stem: "What is a debenture trust deed mainly for?",
      options: ["Recording who the company's members are", "Setting out the company's objects", "Appointing a trustee for the holders"],
      answer: 2,
      wrong: { 0: "Members are recorded in the register of members.", 1: "Objects, if any, are in the company's constitution." },
      why: "Where debentures are held by many people, a trust deed appoints a trustee to act for them as a group and sets out the terms of the loan.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-04", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Ravensworth plc borrows $10m from about 2,000 investors. They hold units in one loan fund, which they can sell to others in any amount.\nWhat has Ravensworth issued?",
      options: ["Debenture stock", "A single debenture", "Preference shares", "A floating charge"],
      answer: 0,
      wrong: { 1: "A single debenture is one loan from one lender.", 2: "The investors are lenders, not members.", 3: "A floating charge is a form of security, not the loan itself." },
      why: "Debenture stock is one loan fund divided into transferable units held by many lenders, usually under a trust deed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-05", o: "e2b", type: "mc", marks: 1, diff: 1,
      stem: "A debenture holder is a ________ of the company.\nWhich word(s) correctly complete this sentence?",
      options: ["member", "director", "creditor"],
      answer: 2,
      wrong: { 0: "A member holds shares; a debenture holder has lent money.", 1: "Holding a debenture gives no place on the board." },
      why: "A debenture holder has lent money to the company, so is a creditor with rights under the loan terms, not a member.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-06", o: "e2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about debentures are correct?",
      options: [
        "Debenture holders may vote at general meetings as of right",
        "Debentures may be issued at a discount to their nominal value",
        "Interest on debentures may be paid only out of distributable profits",
        "Debentures may carry a right to convert into shares later",
        "A debenture holder becomes a member once the loan is made"
      ],
      answer: [1, 3],
      wrong: { 0: "Debenture holders are creditors and have no vote in general meetings.", 2: "Interest is a debt owed whatever the profits.", 4: "Lending money does not make anyone a member." },
      why: "Unlike shares, debentures may be issued below nominal value. They may also be convertible into shares, though conversion must not result in shares being issued at a discount.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-07", o: "e2b", type: "match", marks: 2, diff: 2,
      stem: "Match each arrangement to the form of debenture it describes.",
      rows: [
        "Several investors each take a debenture on the same terms, all ranking equally",
        "A bank lends $500,000 to a company under one agreement",
        "One loan fund is split into units that holders trade in any amount"
      ],
      cols: ["Single debenture", "Series of debentures", "Debenture stock"],
      answer: [1, 0, 2],
      why: "One lender under one agreement is a single debenture. Several debentures on the same terms, ranking pari passu, form a series. One fund in transferable units is debenture stock.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-08", o: "e2b", type: "mc", marks: 1, diff: 2,
      stem: "Debentures issued as a series usually rank ________.\nWhich words correctly complete this sentence?",
      options: ["in the order they were issued", "equally with each other", "behind all other debts"],
      answer: 1,
      wrong: { 0: "A pari passu clause stops earlier holders in the series ranking ahead of later ones.", 2: "Nothing makes a series rank behind all other debts; secured debentures often rank ahead of them." },
      why: "A series of debentures is issued on the same terms, with a pari passu clause so that no holder in the series ranks ahead of another.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-09", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A trustee under a debenture trust deed can act for the holders as a group, for example when the company defaults.\n2. A debenture trust deed makes the trustee a member of the company.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the trustee acts for lenders and holds no shares by reason of the deed.", 2: "Statement 2 is wrong: the trustee is not made a member.", 3: "Statement 1 is correct: acting for the holders is the trustee's role." },
      why: "The trustee represents the debenture holders, for example by enforcing the security on default. The deed does not make the trustee a shareholder.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-10", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually covered by a debenture trust deed?",
      options: [
        "The rate of interest",
        "Shareholders' voting rights",
        "The date for repayment",
        "The security given for the loan"
      ],
      answer: 1,
      wrong: { 0: "Interest is a core term of the loan.", 2: "Repayment terms are set in the deed.", 3: "The deed describes any charge securing the loan." },
      why: "A trust deed sets the terms of the loan: interest, repayment, security, events of default and the trustee's powers. Shareholders' votes are set by the articles and terms of the shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-11", o: "e2b", type: "mc", marks: 1, diff: 1,
      stem: "Loan capital is best described as ________.\nWhich word(s) correctly complete this sentence?",
      options: ["money members have paid for their shares", "longer-term borrowing by the company", "profits kept back in the business"],
      answer: 1,
      wrong: { 0: "That is share capital.", 2: "Retained profits are a reserve, not borrowing." },
      why: "Loan capital is longer-term borrowing, such as debentures, owed to lenders. It is a debt, not part of the members' share capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-12", o: "e2b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT true of a debenture?",
      options: ["It records a debt owed by the company", "It gives the holder a vote", "It may be secured or unsecured"],
      answer: 1,
      wrong: { 0: "A debenture records or creates a debt owed by the company.", 2: "A debenture may be backed by a charge or be unsecured." },
      why: "A debenture records or creates a debt owed by the company and may be backed by a charge or be unsecured. Debenture holders are creditors, with no vote in general meetings.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-13", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Caradoc lent $50,000 to Wenlow Ltd under an unsecured debenture. Wenlow has missed an interest payment, saying it has made no profit this year.\nWhat is Caradoc's position?",
      options: [
        "He must wait until Wenlow makes a profit again",
        "He may vote to remove the directors",
        "He can only ask to be given shares instead of interest",
        "He may sue for the unpaid interest as a creditor"
      ],
      answer: 3,
      wrong: { 0: "Interest is a debt owed whatever the profits.", 1: "A debenture holder has no vote in general meetings.", 2: "Nothing limits him to taking shares." },
      why: "Caradoc is a creditor. Interest is due under the loan terms whether or not Wenlow is profitable, so he may sue for it even though his debenture is unsecured.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-14", o: "e2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about debentures true or false?",
      rows: [
        "A debenture may be issued to a single bank",
        "Debenture stock is a form of share capital",
        "A trust deed sets out the events that count as default",
        "Holders of debenture stock are the company's members"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A single debenture is often issued to one bank, and a trust deed lists the events of default. Debenture stock is borrowing, so its holders are creditors, not members.",
      rev: ['solve', 'fact']
    },

    // e2c: loan capital compared with share capital
    {
      id: "e2c-01", o: "e2c", type: "mc", marks: 1, diff: 1,
      stem: "Unlike a dividend, debenture interest ________.\nWhich word(s) correctly complete this sentence?",
      options: ["may be paid only from distributable profits", "is owed even if the company makes no profit", "depends on a vote of the members"],
      answer: 1,
      wrong: { 0: "That is true of dividends, not interest.", 2: "Interest is fixed by the loan terms, not voted on." },
      why: "Interest is a debt under the loan terms and is owed whatever the profits. A dividend needs distributable profits and a declaration.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-02", o: "e2c", type: "mc", marks: 1, diff: 1,
      stem: "In a winding up, which of the following is correct about debenture holders and shareholders?",
      options: ["Debenture holders are paid before shareholders", "Shareholders are repaid before debenture holders", "Both are paid together, pro rata to what they put in"],
      answer: 0,
      wrong: { 1: "Members are repaid only after all creditors, including debenture holders.", 2: "Creditors and members do not share together; creditors are paid first." },
      why: "Debenture holders are creditors. All creditors are paid before members receive anything back in a winding up.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-03", o: "e2c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following may lawfully be issued at a discount to nominal value?",
      options: ["Debentures", "Ordinary shares", "Preference shares"],
      answer: 0,
      wrong: { 1: "No shares may be issued at a discount.", 2: "Preference shares are shares, so the rule against discounts applies." },
      why: "The rule against issuing at a discount protects share capital. It does not apply to debentures, which are debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-04", o: "e2c", type: "match", marks: 2, diff: 1,
      stem: "Match each feature to the holder it normally belongs to.",
      rows: [
        "Is a member of the company",
        "Is owed interest whether or not profits are made",
        "May vote at general meetings",
        "May hold security over the company's assets"
      ],
      cols: ["Ordinary shareholder", "Debenture holder"],
      answer: [0, 1, 0, 1],
      why: "Ordinary shareholders are members who vote. Debenture holders are creditors owed interest whatever the profits, and their loans may be secured by charges.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-05", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Imogen holds ordinary shares in Cawston Ltd and Barnaby holds its secured debentures. Cawston has made a loss, declares no dividend, and debenture interest falls due.\nWhich statement is correct?",
      options: [
        "Neither can insist on payment this year",
        "Both can insist on payment, as both have invested",
        "Only Barnaby can insist on payment",
        "Imogen can insist on a dividend; Barnaby must wait for profits"
      ],
      answer: 2,
      wrong: { 0: "Barnaby's interest is a debt owed whatever the profits.", 1: "A shareholder has no right to an undeclared dividend.", 3: "This reverses the rules for interest and dividends." },
      why: "Interest is a debt under the loan terms. A dividend needs distributable profits and a declaration; Cawston has neither, so Imogen cannot demand one.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-06", o: "e2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following describe shareholders rather than debenture holders?",
      options: [
        "They are owed a debt by the company",
        "They are members of the company",
        "They may have their claims secured by a floating charge",
        "Their return depends on a dividend being declared",
        "They are paid in a winding up before unsecured creditors"
      ],
      answer: [1, 3],
      wrong: { 0: "Debenture holders, not shareholders, are owed a debt.", 2: "Only creditors, such as debenture holders, can be secured by a charge.", 4: "Shareholders rank after every creditor." },
      why: "Shareholders are members, and their income depends on a dividend being declared out of distributable profits. Debenture holders are creditors owed interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-07", o: "e2c", type: "mc", marks: 1, diff: 2,
      stem: "A company may buy back its own ________ without the strict rules that protect capital.\nWhich word(s) correctly complete this sentence?",
      options: ["ordinary shares", "preference shares", "debentures"],
      answer: 2,
      wrong: { 0: "Buying back shares is limited by the capital maintenance rules.", 1: "Preference shares are share capital, so the same limits apply." },
      why: "Repaying or buying back a debt does not reduce share capital, so a company may buy its debentures freely. Buying back shares is tightly controlled.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-08", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Debenture holders have the right to vote at general meetings.\n2. Ordinary share capital is usually repaid on a fixed date stated when the shares are issued.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: debenture holders are creditors with no vote.", 1: "Statement 2 is wrong: ordinary shares have no repayment date.", 2: "Both statements are wrong." },
      why: "Debenture holders are creditors, not members, so they do not vote. Ordinary share capital is not repaid on a set date; it stays in the company unless lawfully bought back or reduced.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-09", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage, for an investor, of holding secured debentures rather than ordinary shares?",
      options: [
        "Interest is owed whether or not there are profits",
        "Priority over members in a winding up",
        "A share in any rise in the company's profits",
        "A right to enforce security over the company's assets"
      ],
      answer: 2,
      wrong: { 0: "Interest being a debt is an advantage of debentures.", 1: "Creditors are paid before members.", 3: "Security is an advantage only creditors can have." },
      why: "Debenture holders receive fixed interest and repayment, so they do not share in rising profits; that is the reward of ordinary shareholders for taking more risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-10", o: "e2c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following can be secured by a charge over a company's assets?",
      options: ["Ordinary shares", "Preference shares", "Debentures"],
      answer: 2,
      wrong: { 0: "Shareholders are members, not creditors, so there is no debt for a charge to secure.", 1: "Preference shares are still shares; priority for dividends is not security over assets." },
      why: "A charge is security for a debt. Debenture holders are creditors, so a debenture can be secured; shareholders are members, so their shares cannot be secured over the company's assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-11", o: "e2c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following features belongs to debentures rather than to ordinary shares?",
      options: ["Voting rights", "A fixed rate of interest", "A share in surplus assets in a winding up"],
      answer: 1,
      wrong: { 0: "Votes belong to ordinary shares; debenture holders are creditors with no vote.", 2: "The surplus in a winding up goes to the members, usually the ordinary shareholders." },
      why: "Debentures carry interest, usually at a fixed rate, and no vote. Ordinary shares normally vote and take the surplus left in a winding up.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-12", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Rosalind plans to invest in Tamsworth Ltd. Above all she wants a say in how the company is run.\nWhich investment best suits her?",
      options: [
        "Secured debentures, because they carry priority",
        "Ordinary shares, because they normally carry votes",
        "Debenture stock, because it can be traded",
        "Unsecured debentures, because they pay regular interest"
      ],
      answer: 1,
      wrong: { 0: "Priority in repayment gives no vote.", 2: "Being tradable gives no vote.", 3: "Interest gives income, not control." },
      why: "Control is exercised by voting in general meetings, and votes normally attach to ordinary shares. Debenture holders of every kind are creditors without votes.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-13", o: "e2c", type: "mc", marks: 1, diff: 1,
      stem: "In a winding up, which group is paid last?",
      options: ["Unsecured trade creditors", "Debenture holders", "Ordinary shareholders"],
      answer: 2,
      wrong: { 0: "Unsecured creditors are paid before any member.", 1: "Debenture holders are creditors, paid before members." },
      why: "Members rank behind every creditor, and ordinary shareholders take only what is left after all others.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-14", o: "e2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements comparing shareholders and debenture holders true or false?",
      rows: [
        "A shareholder can sue the company for a dividend that has not been declared",
        "Interest on debentures is a cost the company must pay under the loan terms",
        "Dividends can be declared only from distributable profits",
        "A debenture holder shares in surplus assets after creditors are paid"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "No dividend is owed until declared, and declaring one needs distributable profits. Interest is owed under the loan terms. A debenture holder is repaid the debt only; any surplus goes to members.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-15", o: "e2c", type: "mc", marks: 2, diff: 3,
      stem: "Ventnor Ltd needs $1m. Its directors do not want to dilute the existing members' control, and they expect profits to swing widely from year to year.\nWhich statement about raising the money by debentures is correct?",
      options: [
        "Control is kept, but interest is owed even in a poor year",
        "Control is diluted, because debenture holders vote",
        "Control is kept, and interest may be skipped in a poor year",
        "Control is diluted, but nothing is due until profits recover"
      ],
      answer: 0,
      wrong: { 1: "Debenture holders have no vote in general meetings.", 2: "Interest is a debt; it cannot be skipped like a dividend.", 3: "Debenture holders do not vote, and interest is owed whatever the profits." },
      why: "Debenture holders are creditors without votes, so control is not diluted. But interest is a fixed debt, a burden when profits are weak, unlike a dividend that can simply not be declared.",
      rev: ['solve', 'fact']
    },

    // e2d: fixed and floating charges
    {
      id: "e2d-01", o: "e2d", type: "mc", marks: 1, diff: 1,
      stem: "A charge over a class of assets that the company may go on using and selling in the ordinary course of business is a ________ charge.\nWhich word(s) correctly complete this sentence?",
      options: ["fixed", "specific", "floating"],
      answer: 2,
      wrong: { 0: "Under a fixed charge the company needs the lender's consent to deal with the asset.", 1: "A specific charge attaches to identified property, as a fixed charge does." },
      why: "A floating charge covers a changing class of assets, present and future, which the company may deal with freely until the charge crystallises.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-02", o: "e2d", type: "mc", marks: 1, diff: 1,
      stem: "Under a fixed charge, which of the following is correct?",
      options: ["The company may sell the charged asset at will in trade", "The company needs the lender's consent to sell it", "The lender owns the asset until it is repaid"],
      answer: 1,
      wrong: { 0: "Freedom to deal with assets in the course of trade marks a floating charge, not a fixed one.", 2: "A charge gives the lender security over the asset; ownership stays with the company." },
      why: "A fixed charge attaches to specific property, and the company cannot sell or deal with it without the lender's consent.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-03", o: "e2d", type: "mc", marks: 1, diff: 1,
      stem: "Which of these assets is best suited to a fixed charge?",
      options: ["Its stock of raw materials", "The company's freehold factory", "Its changing trade receivables"],
      answer: 1,
      wrong: { 0: "Raw materials are used up and replaced, so they suit a floating charge.", 2: "Receivables are collected and replaced, so they normally fall under a floating charge." },
      why: "A fixed charge suits specific, long-lived property that the company does not need to sell to trade, such as land and buildings.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-04", o: "e2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following events will crystallise a floating charge?",
      options: [
        "The company sells some inventory in the ordinary course of business",
        "The company goes into liquidation",
        "The company makes a loss for the year",
        "A new director joins the board",
        "The lender appoints a receiver under the charge"
      ],
      answer: [1, 4],
      wrong: { 0: "Dealing in the ordinary course is exactly what a floating charge allows.", 2: "A loss alone does not crystallise the charge unless the charge says so.", 3: "A change of directors has no effect on the charge." },
      why: "A floating charge crystallises on winding up, on the company ceasing business, on the appointment of a receiver, or on an event the charge itself names.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-05", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Ostler Ltd grants its bank a charge over its book debts, described in the document as a 'fixed charge'. Ostler may collect the debts and use the money freely in its ordinary bank account.\nWhat kind of charge is it?",
      options: [
        "A fixed charge, because the document says so",
        "A floating charge, whatever its label",
        "A fixed charge, because book debts are specific",
        "No charge at all, because book debts cannot be charged"
      ],
      answer: 1,
      wrong: { 0: "The label does not decide the type of charge.", 2: "The company's freedom to use the proceeds makes the charge floating.", 3: "Book debts can be charged." },
      why: "In Re Spectrum Plus (2005) a charge over book debts was floating, despite being called fixed, because the company was free to use the money collected. Substance, not label, decides.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-06", o: "e2d", type: "mc", marks: 1, diff: 2,
      stem: "When a floating charge crystallises, it becomes ________ charge over the assets of its class then held by the company.\nWhich word(s) correctly complete this sentence?",
      options: ["a fixed", "an unsecured", "a second floating"],
      answer: 0,
      wrong: { 1: "Crystallisation strengthens the security; it does not end it.", 2: "The charge stops floating; it does not become another floating charge." },
      why: "On crystallisation the charge fixes on the assets of the class held at that moment, and the company can no longer deal with them freely.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-07", o: "e2d", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the kind of charge it fits.",
      rows: [
        "A charge over the company's head office building",
        "A charge over all present and future inventory",
        "The company may deal with the assets freely until an event occurs",
        "The company needs the lender's consent to sell the asset"
      ],
      cols: ["Fixed charge", "Floating charge"],
      answer: [0, 1, 1, 0],
      why: "A fixed charge attaches to specific property, such as a building, which cannot be sold without consent. A floating charge covers a changing class, such as inventory, which the company may deal with until crystallisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-08", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A floating charge can cover assets the company acquires after the charge was created.\n2. Calling a charge 'fixed' in the document makes it fixed, whatever the company is free to do with the assets.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the label does not decide the type of charge.", 2: "Statement 2 is wrong: Re Spectrum Plus looks at substance.", 3: "Statement 1 is correct: a floating charge covers future assets of the class." },
      why: "A floating charge covers a class of assets present and future. Whether a charge is fixed or floating depends on the company's freedom to deal with the assets, not on its label.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-09", o: "e2d", type: "mc", marks: 1, diff: 1,
      stem: "What does a charge give the lender if the company defaults?",
      options: ["Repayment from the charged assets ahead of unsecured creditors", "A right to vote at the company's general meetings until repaid", "A claim against the members personally for the debt"],
      answer: 0,
      wrong: { 1: "A charge is security for a debt; it gives no membership rights such as a vote.", 2: "A charge is over the company's assets; members' liability stays limited." },
      why: "A charge is security: if the company defaults, the charged assets are used to repay the lender before unsecured creditors share in them.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-10", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Trevose Ltd has given its bank a floating charge over all its inventory. The charge has not crystallised. Verity, a customer, buys goods from Trevose's stock in the ordinary way.\nWhat is the position?",
      options: [
        "The bank can recover the goods from Verity",
        "The sale is void unless the bank consents to it",
        "Verity must pay the price to the bank, not to Trevose",
        "Verity takes the goods free of the bank's charge"
      ],
      answer: 3,
      wrong: { 0: "Before crystallisation the company may sell stock free of the charge.", 1: "No consent is needed for sales in the ordinary course.", 2: "The price is paid to Trevose, which may use it in its business." },
      why: "Until a floating charge crystallises, the company may deal with the assets in the ordinary course of business, and buyers take them free of the charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-11", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT usually cause a floating charge to crystallise?",
      options: [
        "The company is wound up",
        "The company pays a dividend to its members",
        "The company stops carrying on business",
        "A receiver is appointed under the terms of the charge"
      ],
      answer: 1,
      wrong: { 0: "Winding up crystallises a floating charge.", 2: "Ceasing business crystallises a floating charge.", 3: "Appointing a receiver crystallises the charge." },
      why: "Winding up, ceasing business and the appointment of a receiver all crystallise a floating charge. Paying a lawful dividend is an ordinary act that does not.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-12", o: "e2d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following assets is NOT a typical subject of a floating charge?",
      options: ["Inventory", "Trade receivables", "A named ship"],
      answer: 2,
      wrong: { 0: "Inventory changes in the course of trade, which suits a floating charge.", 1: "Receivables are collected and replaced in trade, which suits a floating charge." },
      why: "A floating charge suits assets that change in the course of trade, such as inventory and receivables. A specific, identified asset such as a ship suits a fixed charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-13", o: "e2d", type: "mc", marks: 1, diff: 2,
      stem: "Which feature of a charge best shows that it is floating?",
      options: ["The charge is over land", "The company may use and sell the assets", "The charge has been registered with the registrar"],
      answer: 1,
      wrong: { 0: "Land is usually the subject of a fixed charge.", 2: "Both fixed and floating charges are registered." },
      why: "The mark of a floating charge is the company's freedom to deal with the charged assets in the ordinary course of business until crystallisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-14", o: "e2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about charges true or false?",
      rows: [
        "A charge gives security over property; it does not transfer ownership of the business to the lender",
        "Only a floating charge can be created over land",
        "A floating charge may be created over the whole of a company's undertaking",
        "After crystallisation, the company can still sell the charged assets freely"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A charge is a security interest, not a transfer of the business. Land is the classic subject of a fixed charge. A floating charge may cover the whole undertaking, but once it crystallises the company loses its freedom to deal.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-15", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Cresswell Bank is choosing what security to take from Abberley Ltd. It wants the strongest protection over Abberley's warehouse, which Abberley does not plan to sell.\nWhich security should it take?",
      options: [
        "A floating charge over all Abberley's assets",
        "An unsecured debenture",
        "A floating charge over Abberley's inventory",
        "A fixed charge over the warehouse"
      ],
      answer: 3,
      wrong: { 0: "A floating charge ranks behind fixed charges and lets the company deal with the assets.", 1: "An unsecured debenture gives no security at all.", 2: "Inventory is a different asset, and a floating charge is weaker." },
      why: "A fixed charge over a specific asset is the strongest security: Abberley cannot sell the warehouse without consent, and the charge ranks ahead of floating charges.",
      rev: ['solve', 'fact']
    },

    // e2e: priority of charges
    {
      id: "e2e-01", o: "e2e", type: "mc", marks: 1, diff: 1,
      stem: "Over the same asset, a fixed charge normally ranks ________ a floating charge, whichever was created first.\nWhich word(s) correctly complete this sentence?",
      options: ["behind", "ahead of", "equally with"],
      answer: 1,
      wrong: { 0: "A floating charge lets the company charge its assets, so a fixed charge takes priority.", 2: "The two do not rank equally." },
      why: "A fixed charge ranks ahead of a floating charge over the same asset, even one created earlier, because the floating charge left the company free to charge the asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-02", o: "e2e", type: "mc", marks: 1, diff: 1,
      stem: "Two properly registered floating charges cover the same assets.\nWhich of the following generally ranks first?",
      options: ["The charge created first", "The charge for the larger sum", "Neither: they rank equally"],
      answer: 0,
      wrong: { 1: "The size of the debt does not decide priority between charges of the same kind.", 2: "Charges of the same kind do not rank equally by default; the first created generally ranks first." },
      why: "Where two charges are of the same kind and both properly registered, the one created first generally has priority.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-03", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "In February, Dunmore Ltd gave Arden Bank a floating charge over all its assets. In September, it gave Brook Finance a fixed charge over its warehouse. Both were registered in time, and Arden's charge has no negative pledge clause. Dunmore is wound up and the warehouse sold.\nWho has priority over the warehouse proceeds?",
      options: [
        "Arden Bank, because its charge was created first",
        "The two share the proceeds equally",
        "Brook Finance, because its charge is fixed",
        "Whichever lender the liquidator chooses"
      ],
      answer: 2,
      wrong: { 0: "Being created first does not let a floating charge beat a later fixed charge.", 1: "Charges rank in an order; they do not share equally here.", 3: "The liquidator applies the rules of priority, not a choice." },
      why: "A fixed charge ranks ahead of a floating charge over the same asset, even one created earlier, unless a negative pledge binds the later lender.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-04", o: "e2e", type: "mc", marks: 2, diff: 3,
      stem: "Treen Bank's earlier floating charge over all of Saltash Ltd's assets contains a negative pledge clause. Polruan Finance knew of the clause when it later took a fixed charge over Saltash's warehouse. Both charges were registered in time.\nWho has priority over the warehouse?",
      options: [
        "Treen Bank",
        "Polruan Finance, because fixed charges always rank first",
        "The two rank equally",
        "Neither, as the clause makes both charges void"
      ],
      answer: 0,
      wrong: { 1: "A negative pledge binds a later lender with actual notice of it.", 2: "The clause gives Treen priority; it does not create equal ranking.", 3: "The clause affects priority; it does not void either charge." },
      why: "A negative pledge clause binds a later chargee who has actual notice of it. Polruan knew of the clause, so its fixed charge ranks behind Treen's floating charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-05", o: "e2e", type: "mc", marks: 1, diff: 1,
      stem: "A negative pledge clause in a floating charge is a promise by the company ________.\nWhich word(s) correctly complete this sentence?",
      options: ["to repay the loan early", "to pay a higher rate of interest if it borrows again", "not to create a later charge ranking ahead of it"],
      answer: 2,
      wrong: { 0: "The clause is about other charges, not early repayment.", 1: "The clause does not concern the interest rate." },
      why: "A negative pledge restricts the company from granting later charges with priority over the floating charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-06", o: "e2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the priority of charges are correct?",
      options: [
        "A floating charge always ranks ahead of later fixed charges",
        "A negative pledge binds a later lender who had actual notice of it",
        "The lender who lent the largest amount ranks first",
        "An unregistered charge ranks ahead of a registered one if created earlier",
        "Lenders may change their order of priority by agreement"
      ],
      answer: [1, 4],
      wrong: { 0: "A later fixed charge normally ranks ahead of an earlier floating charge.", 2: "The size of the loan does not decide priority.", 3: "A charge not registered in time is void against other creditors." },
      why: "A negative pledge binds a later lender with actual notice. Lenders may also rearrange their priority by agreement, such as a deed of priority.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-07", o: "e2e", type: "mc", marks: 1, diff: 1,
      stem: "Between two fixed charges over the same asset, both properly registered, the one ________ generally has priority.\nWhich word(s) correctly complete this sentence?",
      options: ["for the larger sum", "registered by the bigger lender", "created first"],
      answer: 2,
      wrong: { 0: "The amount lent does not decide priority.", 1: "The lender's size is irrelevant." },
      why: "Charges of the same kind over the same asset rank in order of creation, provided each is properly registered.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-08", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A charge that should have been registered but was not loses its priority to a later registered charge.\n2. Lenders can change the order in which their charges rank by agreement among themselves.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: a deed of priority can change the order.", 1: "Statement 1 is also correct: an unregistered charge is void against other creditors.", 3: "Both statements are correct." },
      why: "An unregistered charge is void against later creditors, so it loses priority. Lenders may rearrange their ranking by agreement, for example in a deed of priority.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-09", o: "e2e", type: "match", marks: 2, diff: 3,
      stem: "Brantwood Ltd gave a floating charge over all its assets to Esker Bank in January, a fixed charge over its main machine to Fellgate Finance in April, and a second fixed charge over the same machine to Garrow Capital in July. All were registered in time and there is no negative pledge. In what order are they paid from the sale of the machine?",
      rows: ["Esker Bank", "Fellgate Finance", "Garrow Capital"],
      cols: ["First", "Second", "Third"],
      answer: [2, 0, 1],
      why: "Fixed charges rank ahead of the floating charge over the machine, and between the two fixed charges the earlier (Fellgate, April) comes first. Esker's floating charge takes only what is left.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-10", o: "e2e", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following lets an earlier floating charge rank ahead of a later fixed charge over the same asset?",
      options: ["Being created before the fixed charge", "Registration with the registrar before the fixed charge", "A negative pledge the later lender knew of"],
      answer: 2,
      wrong: { 0: "Being first is not enough: a later fixed charge ranks ahead of an earlier floating charge.", 1: "Registering first does not change the rule that a fixed charge ranks ahead of an earlier floating one." },
      why: "A later fixed charge ranks ahead of an earlier floating charge unless a negative pledge clause binds the later lender through actual notice.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-11", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT affect the order in which charges over the same asset rank?",
      options: [
        "Whether each charge is fixed or floating",
        "The dates on which the charges were created",
        "Whether each charge was properly registered",
        "How long each lender has been in business"
      ],
      answer: 3,
      wrong: { 0: "Fixed charges rank ahead of floating ones.", 1: "Charges of the same kind rank by date of creation.", 2: "An unregistered charge is void against other creditors." },
      why: "Priority depends on the kind of charge, the order of creation, registration, any negative pledge with notice and any agreement between lenders. The lender's history is irrelevant.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-12", o: "e2e", type: "mc", marks: 1, diff: 2,
      stem: "Lindsell Ltd gave Penhale Bank a floating charge over all its assets, then later gave Tregony Finance a fixed charge over one machine. Both are registered and there is no negative pledge.\nWhich of the following statements is NOT correct?",
      options: ["Penhale ranks first over the machine because its charge is older", "Tregony ranks first over the machine", "Penhale's charge still covers Lindsell's other assets of its class"],
      answer: 0,
      wrong: { 1: "Without a negative pledge, a later fixed charge ranks ahead of an earlier floating charge.", 2: "Penhale's floating charge remains security over Lindsell's other assets." },
      why: "Age does not let a floating charge beat a later fixed charge. Tregony's fixed charge ranks ahead over the machine; Penhale's floating charge remains security over Lindsell's other assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-13", o: "e2e", type: "mc", marks: 1, diff: 2,
      stem: "Why does a later fixed charge normally rank ahead of an earlier floating charge over the same asset?",
      options: [
        "Fixed charge lenders always lend larger sums",
        "The floating charge let the company charge the asset",
        "Floating charges are never entered on the public register"
      ],
      answer: 1,
      wrong: { 0: "The size of a loan does not decide priority.", 2: "Floating charges must be registered just as fixed charges must." },
      why: "Until it crystallises, a floating charge lets the company deal with its assets in the ordinary course, which includes granting a fixed charge over one of them.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-14", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Kimber Ltd gave a floating charge over its receivables to Penrose Bank in March and another floating charge over the same receivables to Quill Capital in June. Both were registered in time and there is no agreement between the lenders.\nHow do they rank over the receivables?",
      options: [
        "Quill first, as the later lender",
        "Equally, sharing in proportion to their debts",
        "Penrose first, as its charge was created first",
        "Whichever lender appoints a receiver first in time"
      ],
      answer: 2,
      wrong: { 0: "Between charges of the same kind, the later one does not win.", 1: "They do not share equally; the earlier ranks first.", 3: "Priority does not depend on who acts first." },
      why: "Between two registered floating charges over the same assets, the one created first generally ranks first.",
      rev: ['solve', 'fact']
    },

    // e2f: registration of charges
    {
      id: "e2f-01", o: "e2f", type: "mc", marks: 1, diff: 1,
      stem: "The main reason company charges are registered is to give ________ that the company's assets are subject to a charge.\nWhich word(s) correctly complete this sentence?",
      options: ["public notice", "the auditors evidence", "the tax authority proof"],
      answer: 0,
      wrong: { 1: "Auditors are not the people registration is meant to inform.", 2: "Registration is not aimed at the tax authority." },
      why: "Registration puts charges on a public record so that anyone thinking of lending to or dealing with the company can see what security already exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-02", o: "e2f", type: "mc", marks: 1, diff: 1,
      stem: "A company fails to register a charge in time.\nWhich of the following is correct?",
      options: ["The loan is cancelled and need not be repaid", "The debt stands and becomes repayable at once", "The charge stays fully valid against all creditors"],
      answer: 1,
      wrong: { 0: "Only the security is affected; the debt remains.", 2: "An unregistered charge is void against a liquidator, an administrator and creditors." },
      why: "Failure to register makes the charge void against a liquidator, an administrator and creditors. The debt still stands, and the money becomes repayable at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-03", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Hollins Ltd granted a fixed charge over its warehouse to Kirkby Finance, but the particulars were never delivered for registration. A year later Hollins goes into liquidation, owing Kirkby $400,000.\nWhat is Kirkby's position?",
      options: [
        "It is an unsecured creditor for the $400,000",
        "It keeps its security, because the charge is fixed",
        "Its claim for the $400,000 is cancelled",
        "It is paid before all other creditors"
      ],
      answer: 0,
      wrong: { 1: "A fixed charge not registered in time is void against the liquidator.", 2: "The debt survives; only the security is lost.", 3: "Without valid security it has no priority." },
      why: "An unregistered charge is void against the liquidator and creditors, so Kirkby loses its security but can still prove for the debt as an unsecured creditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-04", o: "e2f", type: "mc", marks: 1, diff: 1,
      stem: "Under the company law rules in this syllabus, who may deliver the particulars of a charge for registration?",
      options: ["The company or the lender", "Only the company's auditor", "Only the court"],
      answer: 0,
      wrong: { 1: "The auditor has no role in registering charges.", 2: "The court is involved only for late registration." },
      why: "The company or the lender (or another interested person) may deliver the particulars. The lender usually makes sure it is done, as it has the most to lose.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-05", o: "e2f", type: "mr", marks: 2, diff: 2,
      stem: "Under the company law rules in this syllabus, which TWO of the following follow when a charge is not registered in time?",
      options: [
        "The charge is void against a liquidator of the company",
        "The company's directors become personally liable for the loan",
        "The debt itself becomes void",
        "The lender is an unsecured creditor in a liquidation",
        "The charge still ranks ahead of later registered charges"
      ],
      answer: [0, 3],
      wrong: { 1: "Failure to register does not make the directors liable for the debt.", 2: "The debt survives; only the security fails.", 4: "The charge is void against other creditors, so it loses priority." },
      why: "An unregistered charge is void against a liquidator, an administrator and creditors, so in a liquidation the lender loses its security and proves for the debt as an unsecured creditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-06", o: "e2f", type: "mc", marks: 1, diff: 2,
      stem: "A charge registered late with the court's permission ________.\nWhich word(s) correctly complete this sentence?",
      options: ["ranks ahead of every charge created before it was registered", "cancels all other charges over the same assets", "usually does not defeat rights others gained in the meantime"],
      answer: 2,
      wrong: { 0: "Late registration does not give priority over earlier charges.", 1: "It has no effect on other valid charges." },
      why: "The court may extend the time for registration, but usually without prejudice to rights acquired by others over the assets before the charge is actually registered.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-07", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Registration of charges is mainly for the benefit of the company's members.\n2. The lender is usually the party most anxious to see its charge registered.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: registration serves lenders and creditors.", 2: "Statement 1 is wrong: members are not the main beneficiaries.", 3: "Statement 2 is correct: the lender loses its security if the charge is not registered." },
      why: "Registration warns lenders and creditors. Because an unregistered charge is void against a liquidator and creditors, the lender has most to lose and usually makes sure it is registered.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-08", o: "e2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about registering charges true or false?",
      rows: [
        "The register of charges can be inspected by people thinking of lending to the company",
        "Registration rules apply only to fixed charges",
        "A charge not registered in time is void against a later chargee",
        "The court may allow a charge to be registered late"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "The register is public so lenders can check it. Floating charges must be registered too. An unregistered charge is void against creditors, including later chargees, and the court may extend the time.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-09", o: "e2f", type: "mc", marks: 1, diff: 3,
      stem: "Under the company law rules in this syllabus, a charge was not registered in time.\nAgainst which of the following does it remain effective?",
      options: ["The company itself, while solvent", "A liquidator appointed to wind it up", "An administrator appointed over it"],
      answer: 0,
      wrong: { 1: "Failure to register makes the charge void against a liquidator.", 2: "Failure to register makes the charge void against an administrator." },
      why: "Failure to register makes the charge void against a liquidator, an administrator and creditors. As between the company and the lender it remains effective, but the money becomes repayable at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-10", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why a prospective lender checks a company's registered charges?",
      options: [
        "To see which assets are already charged",
        "To judge where its own charge would rank",
        "To learn who its shareholders are",
        "To judge how much security is left for a new loan"
      ],
      answer: 2,
      wrong: { 0: "The register shows which assets are already charged.", 1: "Existing charges affect where a new charge would rank.", 3: "Charged assets reduce the security available for a new loan." },
      why: "The charges register shows existing security, which helps a lender judge its priority and the security left. Shareholders are listed in the register of members, not the charges register.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-11", o: "e2f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT delivered to the registrar when a charge is registered?",
      options: ["A statement of the charge's particulars", "A copy of the document creating the charge", "The minutes of the last board meeting"],
      answer: 2,
      wrong: { 0: "The particulars of the charge are delivered for registration.", 1: "A certified copy of the document creating the charge is delivered with the particulars." },
      why: "Registration involves delivering the particulars of the charge with a copy of the document that creates it. Board minutes are not part of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-12", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Rivington Ltd has repaid in full a bank loan that was secured by a registered charge over its offices.\nWhat should happen to the public record?",
      options: [
        "The charge must stay on the register as active for ever",
        "A statement of satisfaction can be filed",
        "The bank must register a new charge over other assets",
        "The court must order the charge to be removed"
      ],
      answer: 1,
      wrong: { 0: "The register can be updated once the debt is repaid.", 2: "Repayment ends the need for security.", 3: "No court order is needed for a repaid debt." },
      why: "When a secured debt is repaid or the property released, a statement of satisfaction can be filed so the public record no longer shows the asset as charged.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-13", o: "e2f", type: "mc", marks: 1, diff: 1,
      stem: "Who keeps the public register of company charges?",
      options: ["The registrar of companies", "The company's external auditor", "The lender"],
      answer: 0,
      wrong: { 1: "The auditor reports on the accounts; it keeps no public register.", 2: "Lenders keep their own records, not the public register." },
      why: "The registrar of companies records charges on each company's public file and issues a certificate of registration.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-14", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Sorrel, finance director of Marrick Ltd, finds that a charge granted to a lender two months ago was never registered and the time has passed. Marrick is solvent and trading.\nUnder the company law rules in this syllabus, what can be done to protect the lender?",
      options: [
        "Nothing: the security is lost for ever",
        "Register it now with priority from the date of creation",
        "Ask the auditor to certify the charge instead",
        "Apply to the court for more time to register"
      ],
      answer: 3,
      wrong: { 0: "The court may extend the time while the company is solvent.", 1: "Registration out of time needs the court, and usually does not defeat rights gained meanwhile.", 2: "The auditor cannot cure a failure to register." },
      why: "The court may extend the time for registration where the failure was accidental or there is another good reason, usually without prejudice to rights others gained in the meantime.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-15", o: "e2f", type: "match", marks: 2, diff: 2,
      stem: "Hazelby Ltd gave a fixed charge over its depot to Lowther Bank, which was registered in time, and a fixed charge over its vans to Mardale Finance, which was never registered. Hazelby is now in liquidation. Is each of these statements correct?",
      rows: [
        "Lowther Bank is a secured creditor for the depot",
        "Mardale Finance can enforce its charge over the vans against the liquidator",
        "Mardale Finance can still claim its debt in the liquidation",
        "Mardale Finance ranks ahead of the unsecured creditors over the vans"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Lowther's registered charge is valid security. Mardale's unregistered charge is void against the liquidator, so it cannot enforce it and has no priority, but its debt remains and it proves as an unsecured creditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-15", o: "e2a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following statements about a company's power to borrow is NOT correct?",
      options: [
        "A company may borrow only with an ordinary resolution of its members",
        "A trading company has an implied power to borrow for its business",
        "A public company may not borrow until it has a trading certificate"
      ],
      answer: 0,
      wrong: { 1: "A trading company has an implied power to borrow for the purposes of its business.", 2: "Under s.761 Companies Act 2006 a public company may not do business or exercise any borrowing powers without a trading certificate." },
      why: "Borrowing is a matter for the directors, who exercise the company's powers under the articles; no members' resolution is needed unless the articles say so.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-15", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a feature of a debenture?",
      options: [
        "It is a document that creates or records a debt of the company",
        "It may be secured by a charge, or be unsecured",
        "It may be issued at a discount to its nominal value",
        "It makes its holder a member of the company"
      ],
      answer: 3,
      wrong: { 0: "A debenture is the written record of a company's borrowing.", 1: "A debenture may carry a fixed or floating charge, or none.", 2: "Unlike shares, debentures may be issued at a discount." },
      why: "A debenture holder is a creditor of the company, not a member: it has no vote and is owed its interest and capital as debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-16", o: "e2f", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements about registering a charge created by a company is NOT correct?",
      options: [
        "The period for delivery is 21 days beginning with the day after the charge is created",
        "Any person interested in the charge may deliver it for registration",
        "An unregistered charge is void against the company while it is a going concern",
        "The court may extend the period for registration"
      ],
      answer: 2,
      wrong: { 0: "Section 859A Companies Act 2006 sets 21 days beginning with the day after creation.", 1: "The company or any person interested in the charge may deliver it (s.859A).", 3: "Section 859F lets the court extend the period, for example where the omission was accidental." },
      why: "Section 859H: a charge not registered in time is void against a liquidator, an administrator and creditors of the company. It stays valid against the company itself, and the money secured becomes payable at once.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "e2d-16", o: "e2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about company charges true or false?",
      rows: [
        "Calling a charge fixed in the document makes it a fixed charge in law",
        "A floating charge stops the company selling the assets it covers in the ordinary course of business",
        "A floating charge always ranks ahead of a later fixed charge over the same asset",
        "A floating charge can only cover assets the company owns when it is created"
      ],
      cols: ["True","False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. What counts is whether the company may deal freely with the assets; until it crystallises a floating charge leaves the company free to sell them; a fixed charge ranks ahead of a floating one; and a floating charge covers future assets too.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-15", o: "e2e", type: "mc", marks: 1, diff: 2,
      stem: "In January Ardent Ltd gave Banford Bank a floating charge over all its assets, with no negative pledge clause, registered within 21 days. In March it gave Calloway Finance a fixed charge over its factory, also registered in time. Ardent is now in liquidation. Whose charge ranks first over the factory?",
      options: [
        "Banford's, as its charge came first",
        "Calloway's, as its charge is fixed",
        "Neither: the two charges rank equally"
      ],
      answer: 1,
      wrong: { 0: "Order of creation decides only between charges of the same kind.", 2: "Registered charges over the same asset do not rank equally; a fixed charge comes first." },
      why: "Over the same asset a fixed charge ranks ahead of a floating charge, even one created earlier, unless a negative pledge clause binds a lender that knew of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-17", o: "e2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a charge that a company has failed to register within 21 days are correct?",
      options: [
        "It is void against the company's liquidator",
        "It is void between the company and the lender",
        "The money it secures becomes repayable at once",
        "The money it secures is no longer owed by the company"
      ],
      answer: [0, 2],
      wrong: { 1: "Between the company and the lender alone the charge stays valid.", 3: "The debt is still owed, but unsecured." },
      why: "An unregistered charge is void against a liquidator, an administrator and creditors, and the money it secures becomes repayable at once. The debt itself survives as an unsecured debt.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e2-01", area: "e", o: ["e2c", "e2d", "e2e", "e2f"],
      scenario: "Kelderby Ltd, a food wholesaler, has three lenders:\n1. Ashcombe Bank holds a floating charge over all Kelderby's assets, created in January 2025 and registered in time.\n2. Corrigan Finance holds a fixed charge over Kelderby's cold store, created in May 2025 and registered in time.\n3. Dovecote Capital holds a fixed charge over Kelderby's delivery lorries, created in August 2025, which was never registered.\nNone of the charges contains a negative pledge clause. Kelderby has gone into liquidation. Its ordinary shareholders, who include Wilhelmina Fosse, hope to get something back.",
      items: [
        {
          id: "mtq-e2-01-1", type: "mc", marks: 1, diff: 2,
          stem: "Who has first claim on the proceeds of the cold store?",
          options: ["Ashcombe Bank", "Corrigan Finance", "Dovecote Capital"],
          answer: 1,
          wrong: { 0: "A floating charge ranks behind a later fixed charge over the same asset.", 2: "Dovecote's charge is over the lorries, not the cold store, and is void for lack of registration." },
          why: "Corrigan's registered fixed charge over the cold store ranks ahead of Ashcombe's earlier floating charge, as there is no negative pledge.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-2", type: "mc", marks: 1, diff: 2,
          stem: "What is Dovecote Capital's position in the liquidation?",
          options: [
            "It is an unsecured creditor for its debt",
            "It ranks first over the lorries",
            "Its debt is cancelled by the failure to register"
          ],
          answer: 0,
          wrong: { 1: "An unregistered charge is void against the liquidator.", 2: "The debt survives; only the security is lost." },
          why: "Failure to register makes Dovecote's charge void against the liquidator, so it proves for its debt as an unsecured creditor.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-3", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Ashcombe Bank's charge true or false?",
          rows: [
            "It crystallised when Kelderby went into liquidation",
            "Before the liquidation, Kelderby needed Ashcombe's consent to sell its stock",
            "It covers stock that Kelderby bought after January 2025",
            "It now ranks ahead of Corrigan's charge over the cold store"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Liquidation crystallises a floating charge. Before then Kelderby could deal with its stock freely, and the charge covered future assets of the class. Crystallisation does not lift it above Corrigan's fixed charge.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Wilhelmina asks how the shareholders compare with the lenders. Which TWO statements are correct?",
          options: [
            "The shareholders are paid only after all creditors, including Dovecote",
            "The lenders could vote at Kelderby's general meetings",
            "Interest owed to the lenders was a debt whether or not Kelderby made profits",
            "The shareholders rank ahead of Dovecote because its charge is void",
            "The shareholders could have demanded a dividend each year"
          ],
          answer: [0, 2],
          wrong: { 1: "Lenders are creditors, not members, and have no vote.", 3: "Dovecote is still a creditor and ranks ahead of members.", 4: "A dividend is owed only once declared out of distributable profits." },
          why: "Members rank behind every creditor, secured or not. Interest is a debt under the loan terms, while a dividend depends on a declaration from distributable profits.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e2-02", area: "e", o: ["e2d", "e2f"],
      scenario: "On 1 March Ravensholt Ltd borrows $200,000 from Sturridge Bank and on the same day signs a fixed charge over its warehouse to secure the loan. Sturridge's staff forget to deliver the charge for registration until 10 April, when the Registrar refuses it as out of time. Ravensholt is still trading, but its finances are weak.",
      items: [
        {
          id: "mtq-e2-02-1", type: "match", marks: 4, diff: 2,
          stem: "Are the following statements about Sturridge's charge true or false?",
          rows: [
            "The charge is void against a liquidator or creditor of Ravensholt",
            "The $200,000 became repayable at once when the charge became void",
            "Sturridge had 28 days after creation to deliver the charge",
            "Only Ravensholt, and not Sturridge, could deliver the charge for registration"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Section 859A Companies Act 2006: the company or any person interested may deliver a charge within 21 days beginning with the day after creation. Section 859H: if not, it is void against a liquidator, administrator and creditors, and the money secured is immediately payable.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-2", type: "mc", marks: 2, diff: 2,
          stem: "Sturridge wants to save its security. What can it do?",
          options: [
            "Register the charge late on paying a penalty fee",
            "Ask the Secretary of State to extend the period",
            "Apply to the court to extend the period",
            "Rely on the charge, since Ravensholt signed it"
          ],
          answer: 2,
          wrong: { 0: "The Registrar cannot accept a late charge without a court order; no fee cures the delay.", 1: "The power to extend the period lies with the court, not the Secretary of State.", 3: "Signing the charge does not stop it being void against a liquidator and creditors." },
          why: "Section 859F: the court may extend the period for delivery if the failure was accidental or due to inadvertence or another sufficient cause, or would not prejudice creditors or shareholders, or it is otherwise just and equitable.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e2-03", area: "e", o: ["e2a", "e2c", "e2d"],
      scenario: "Ulverby plc has just been registered as a public company and is waiting for its trading certificate. Once it has one, it plans to issue 6% debentures secured by a floating charge over all its assets to Vantage Pension Fund. The debenture will contain no clause about automatic crystallisation. Xanthe Moore will buy $10,000 of the debentures. Yusuf Darr already holds 5,000 of Ulverby's ordinary shares.",
      items: [
        {
          id: "mtq-e2-03-1", type: "mc", marks: 2, diff: 2,
          stem: "What is Ulverby's position on borrowing before its trading certificate is issued?",
          options: [
            "It may borrow only up to $50,000",
            "It may not exercise any borrowing powers",
            "It may borrow if its articles say so expressly",
            "It may borrow with an ordinary resolution"
          ],
          answer: 1,
          wrong: { 0: "The authorised minimum is the share capital needed for a trading certificate, not a borrowing limit.", 2: "An express power in the articles does not remove the need for a trading certificate.", 3: "No resolution of the members removes the statutory bar." },
          why: "Section 761 Companies Act 2006: a company registered as public must not do business or exercise any borrowing powers until the Registrar has issued a trading certificate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-03-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about Xanthe and Yusuf are correct?",
          options: [
            "Interest on Xanthe's debentures is a debt due even if Ulverby makes a loss",
            "Xanthe will be entitled to vote at Ulverby's general meetings",
            "Yusuf will be repaid before Xanthe if Ulverby is wound up",
            "Xanthe's debentures may be issued at a discount, unlike Yusuf's shares",
            "Interest on Xanthe's debentures may be paid only out of distributable profits"
          ],
          answer: [0, 3],
          wrong: { 1: "A debenture holder is a creditor, not a member, and has no vote.", 2: "Members are repaid only after all creditors, including debenture holders.", 4: "That rule applies to dividends; interest is a debt payable out of capital if need be." },
          why: "Debenture interest is a contractual debt, payable whether or not there are profits, and debentures may be issued at a discount. Shares may not be issued below nominal value, and members rank last in a winding up.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-03-3", type: "match", marks: 2, diff: 2,
          stem: "Would each of the following events crystallise Vantage's floating charge?",
          rows: [
            "Ulverby goes into liquidation",
            "Ulverby stops trading and closes its business",
            "Ulverby sells some stock in the ordinary course of business",
            "Ulverby's profits fall for one year"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 1],
          why: "A floating charge crystallises when the company goes into liquidation, when it stops carrying on business, and when the lender intervenes under the debenture to take control of the assets. Until then the company may deal with the assets in the ordinary course of business, and a fall in profits alone changes nothing.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
