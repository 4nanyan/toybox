// ACCA LW part G1: Insolvency and administration. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).g1 = {
  lessons: {
    g1a: {
      cap: "Solvent winding up",
      tldr: "A solvent company's members can wind it up themselves once the directors declare that its debts will be paid in full within 12 months.",
      icon: "building",
      points: [
        { h: "What liquidation is", t: "**Liquidation** (winding up) ends a company's life: a **liquidator** collects and sells its assets, pays its debts and returns any surplus to the members. The company is then **dissolved**." },
        { h: "Members' voluntary liquidation", t: "An **MVL** is for a **solvent** company: one able to pay all its debts. Owners use it when the company has served its purpose, for example on retirement or a group reorganisation." },
        { h: "Declaration of solvency", t: "The **directors** (or a majority of them) make a formal declaration that, after full inquiry, the company will pay its debts in full within **no more than 12 months**, with a statement of assets and liabilities." },
        { h: "Timing and honesty", t: "Under the **Insolvency Act 1986 s.89** the declaration is made within the **five weeks before** the resolution and filed with the **Registrar** within **15 days** after it. Making it **without reasonable grounds** is a **criminal offence**." },
        { h: "Start and liquidator", t: "The members pass a **special resolution** to wind up, and the liquidation **starts when it is passed** (s.86). The **members** appoint the liquidator; the creditors, who will be paid in full, have no say." },
        { h: "Directors and liquidator", t: "Once the liquidator is appointed, the **directors' powers cease**, except as the members or the liquidator allow. The liquidator pays every debt, then returns the **surplus** to the members." },
        { h: "If the money runs short", t: "If the liquidator decides the debts will **not** be paid in full within the declared period, the liquidation becomes a **creditors' voluntary liquidation** and the creditors take control." }
      ],
      visual: {
        kind: "flow", title: "A members' voluntary liquidation",
        steps: [
          { h: "Declaration of solvency", t: "Directors: debts paid in full within 12 months" },
          { h: "Special resolution", t: "Members resolve to wind up, within five weeks" },
          { h: "Liquidator appointed", t: "Chosen by the members; directors' powers cease" },
          { h: "Assets sold, debts paid", t: "Every creditor paid in full" },
          { h: "Surplus to members", t: "Then the company is dissolved" }
        ]
      },
      terms: [
        { t: "Liquidation", d: "The process of ending a company's existence by selling its assets, paying its debts and dissolving it; also called winding up." },
        { t: "Liquidator", d: "The insolvency practitioner who takes control of a company in liquidation, realises its assets and pays its debts in the legal order." },
        { t: "Members' voluntary liquidation (MVL)", d: "A winding up of a solvent company started by the members' special resolution after the directors declare it solvent." },
        { t: "Declaration of solvency", d: "The directors' formal statement that the company will pay its debts in full within a stated period of no more than 12 months." }
      ],
      example: {
        scenario: "Yarrow Mills Ltd has sold its business and holds only cash. It owes a few small debts. Its two shareholder-directors, Ewan and Lia, want to close it and take out the money.",
        steps: [
          "The company can pay all its debts, so an MVL is available.",
          "Ewan and Lia, as directors, inquire fully and declare that the debts will be paid within 12 months.",
          "Within five weeks, as members, they pass a special resolution to wind up and appoint a liquidator.",
          "The liquidator pays the small debts and the costs of the liquidation.",
          "The remaining cash goes to Ewan and Lia as members, and the company is dissolved."
        ],
        answer: "Yarrow Mills can be closed by an MVL, controlled by its members, because it is solvent."
      },
      traps: [
        { wrong: "The members make the declaration of solvency.", right: "The directors make it; the members pass the resolution." },
        { wrong: "An MVL starts with a court order.", right: "It starts when the members pass the special resolution." },
        { wrong: "A false declaration has no consequence.", right: "Making it without reasonable grounds is a criminal offence." }
      ],
      check: {
        q: "Which kind of company can use a members' voluntary liquidation?",
        options: ["A company that can pay all its debts", "A company that cannot pay its debts", "Only a company under a court order"],
        answer: 0,
        why: "An MVL is for solvent companies, supported by the directors' declaration of solvency."
      }
    },
    g1b: {
      cap: "Insolvent winding up",
      tldr: "When an insolvent company's members resolve to wind it up, the creditors take control: they choose the liquidator and can oversee the work.",
      icon: "warning",
      points: [
        { h: "When it is used", t: "A **creditors' voluntary liquidation** (**CVL**) is for an **insolvent** company: the directors cannot declare that the debts will be paid in full, so no declaration of solvency is made." },
        { h: "How it starts", t: "The **members** pass a **special resolution** to wind up. No court is involved, and the liquidation **starts when the resolution is passed** (Insolvency Act 1986 s.86)." },
        { h: "Creditors decide", t: "The **creditors** are asked to choose a liquidator. If members and creditors nominate different people, the **creditors' choice** normally prevails, because it is their money at stake." },
        { h: "Statement of affairs", t: "The **directors** must give the creditors a **statement of the company's affairs**: its assets, debts and creditors." },
        { h: "Liquidation committee", t: "The creditors may set up a **liquidation committee** to work with and oversee the liquidator." },
        { h: "The liquidator's work", t: "The liquidator takes over from the directors, collects and sells the assets, **investigates** how the company failed and the directors' conduct, and pays the debts in the **legal order**." },
        { h: "From MVL to CVL", t: "An MVL becomes a CVL if the liquidator finds the debts will not be paid in full within the declared period." }
      ],
      visual: {
        kind: "compare", title: "Voluntary liquidations compared",
        cols: ["MVL", "CVL"],
        rows: [
          { h: "Company", cells: ["Solvent", "Insolvent"] },
          { h: "Declaration of solvency", cells: ["Yes, by the directors", "None"] },
          { h: "Started by", cells: ["Members' special resolution", "Members' special resolution"] },
          { h: "Liquidator chosen by", cells: ["Members", "Creditors (their choice prevails)"] },
          { h: "Oversight", cells: ["Members", "Creditors, often a liquidation committee"] }
        ]
      },
      terms: [
        { t: "Creditors' voluntary liquidation (CVL)", d: "A winding up of an insolvent company started by the members' resolution, in which the creditors choose the liquidator." },
        { t: "Statement of affairs", d: "A statement by the directors of a company's assets, debts and creditors, given to the creditors or liquidator." },
        { t: "Liquidation committee", d: "A small group of creditors that works with and oversees the liquidator." },
        { t: "Insolvent", d: "Unable to pay debts as they fall due, or having debts greater than assets." }
      ],
      example: {
        scenario: "Brockley Glass Ltd has lost its main customer and cannot pay its suppliers. Its members pass a special resolution to wind up. They nominate Ms Adeyemi as liquidator; the creditors nominate Mr Kowal.",
        steps: [
          "The company is insolvent, so no declaration of solvency can be made: this is a CVL.",
          "The liquidation began when the members passed the special resolution.",
          "The directors must give the creditors a statement of affairs.",
          "Members and creditors chose different people, so the creditors' choice prevails.",
          "Mr Kowal becomes liquidator, sells the assets and pays the debts in the legal order."
        ],
        answer: "Mr Kowal is the liquidator: in a CVL the creditors, whose money is at stake, control the choice."
      },
      traps: [
        { wrong: "A CVL needs a court order.", right: "It starts with the members' special resolution; no court is needed." },
        { wrong: "The members choose the liquidator in a CVL.", right: "The creditors' nominee normally prevails." },
        { wrong: "Directors run the company alongside the liquidator.", right: "The liquidator takes over and the directors' powers end." }
      ],
      check: {
        q: "In a creditors' voluntary liquidation, whose choice of liquidator normally prevails?",
        options: ["The members'", "The creditors'", "The directors'"],
        answer: 1,
        why: "The creditors stand to lose money, so their nominee normally becomes liquidator."
      }
    },
    g1c: {
      cap: "Winding up by court",
      tldr: "A creditor, the company, its directors or members may petition the court, most often because the company cannot pay its debts.",
      icon: "law",
      points: [
        { h: "What it is", t: "**Compulsory liquidation** is a winding up **ordered by the court** on a **petition**. It is the usual route for a creditor who is not being paid." },
        { h: "Who may petition", t: "Under **Insolvency Act 1986 s.124**: the **company** (after a special resolution), its **directors**, **creditors** and **contributories** (members). The **Secretary of State** may petition in the **public interest** (s.124A)." },
        { h: "Inability to pay debts", t: "The usual ground (**s.122(1)(f)**). Under **s.123**: a **statutory demand** for **more than £750** unpaid for **three weeks**, an **unpaid judgment**, or proof the debts cannot be paid as they fall due." },
        { h: "Just and equitable", t: "**s.122(1)(g)**: winding up where **just and equitable**: a member **excluded from management** of a quasi-partnership (**Ebrahimi v Westbourne Galleries**, 1973), **deadlock** (**Re Yenidje Tobacco**, 1916), or a **failed main purpose** (**Re German Date Coffee**, 1882)." },
        { h: "Other grounds", t: "Also in **s.122(1)**: a **special resolution** to be wound up by the court; a **public company** with no **trading certificate** after a year; not **starting business** within a year or **suspending** it for a whole year." },
        { h: "Petition to order", t: "The petition is presented; the court may appoint a **provisional liquidator** to protect the assets; at the **hearing** the court decides; if it makes a **winding-up order**, the **Official Receiver** becomes liquidator (s.136) until another is appointed." },
        { h: "Effects", t: "The liquidation **starts at the petition**, not the order (**s.129**). Dispositions of property after it are **void** unless the court approves (s.127); legal actions **stop**; the order acts as **notice of dismissal** to employees." }
      ],
      visual: {
        kind: "flow", title: "From petition to winding-up order",
        steps: [
          { h: "Ground", t: "Usually the company cannot pay its debts" },
          { h: "Petition", t: "Presented by a creditor, the company, directors or members" },
          { h: "Provisional liquidator", t: "May be appointed to protect the assets" },
          { h: "Hearing", t: "The court decides whether to wind up" },
          { h: "Winding-up order", t: "Liquidator appointed; actions stop; staff dismissed" }
        ]
      },
      terms: [
        { t: "Compulsory liquidation", d: "A winding up ordered by the court on a petition, usually because the company cannot pay its debts." },
        { t: "Petition", d: "The formal application to the court asking it to wind up a company." },
        { t: "Winding-up order", d: "The court's order that a company be wound up, after which a liquidator takes control." },
        { t: "Just and equitable ground", d: "A ground on which the court may wind up a company because fairness demands it, even if it is solvent." },
        { t: "Provisional liquidator", d: "A person the court may appoint between the petition and the hearing to protect the company's assets." }
      ],
      example: {
        scenario: "Harcastle Ltd owes Juno Supplies Ltd £6,000. Juno serves a statutory demand at Harcastle's registered office. Three weeks later Harcastle has neither paid nor disputed the debt.",
        steps: [
          "The debt is more than £750 and the demand has gone unpaid for three weeks, so under s.123 Harcastle is deemed unable to pay its debts.",
          "As a creditor, Juno may present a petition to the court.",
          "From that moment, any sale of Harcastle's property is void unless the court approves it.",
          "At the hearing the court may make a winding-up order.",
          "The liquidation then counts as starting on the date of the petition, and claims against Harcastle are stayed."
        ],
        answer: "Juno can petition and is likely to obtain a winding-up order on the ground that Harcastle cannot pay its debts."
      },
      traps: [
        { wrong: "Only creditors may petition.", right: "The company, its directors and its members may petition too." },
        { wrong: "The liquidation starts on the date of the order.", right: "It is treated as starting when the petition was presented." },
        { wrong: "A statutory demand against a company must be for £5,000.", right: "£5,000 is for an individual's bankruptcy; a company's debt must be more than £750." },
        { wrong: "A solvent company cannot be wound up by the court.", right: "The just and equitable ground can apply to a solvent company." }
      ],
      check: {
        q: "How does a compulsory liquidation begin?",
        options: ["With the members' special resolution", "With a petition to the court", "With a declaration of solvency"],
        answer: 1,
        why: "Compulsory liquidation is ordered by the court, which acts on a petition."
      }
    },
    g1d: {
      cap: "Who is paid first",
      tldr: "A liquidator pays fixed charges, then costs, preferential debts, floating charges, unsecured creditors, deferred debts, members.",
      icon: "layers",
      points: [
        { h: "Fixed charges first", t: "Holders of a **fixed charge** are paid from the sale of the **asset** the charge covers. If it raises less than the debt, the **shortfall** ranks as an unsecured debt." },
        { h: "Costs of the liquidation", t: "Next come the **costs and expenses** of the liquidation, including the liquidator's fees." },
        { h: "Preferential creditors", t: "Then **preferential** debts: employees' unpaid **wages** for the last four months up to a set limit and accrued **holiday pay**, then (since 2020) some **taxes owed to HMRC**, such as VAT and PAYE. All come **before floating charges**." },
        { h: "Floating charges", t: "Holders of a **floating charge** are paid from the assets it covers, after costs and preferential debts. A **prescribed part** of those assets is first kept back for unsecured creditors (**Insolvency Act 1986 s.176A**); the examples here assume none." },
        { h: "Unsecured creditors", t: "Trade suppliers and other **unsecured** creditors share what is left **in proportion** to their debts (pari passu). If assets fall short, each gets the same fraction." },
        { h: "Deferred debts", t: "Debts owed to members **as members**, such as **dividends declared but not paid**, come after all outside creditors." },
        { h: "Members last", t: "Members get their **capital** back, and any **surplus**, only once every debt is paid. **Preference shares** come before ordinary shares if the articles give them priority for capital." }
      ],
      visual: {
        kind: "flow", title: "The order of payment in a liquidation",
        steps: [
          { h: "1 Fixed charge holders", t: "From the charged asset; any shortfall is unsecured" },
          { h: "2 Liquidation costs", t: "Including the liquidator's fees" },
          { h: "3 Preferential creditors", t: "Mainly employees' recent wages and holiday pay" },
          { h: "4 Floating charge holders", t: "From the assets the charge covers" },
          { h: "5 Unsecured creditors", t: "Pro rata; then deferred debts" },
          { h: "6 Members", t: "Capital back, then any surplus" }
        ]
      },
      terms: [
        { t: "Fixed charge", d: "Security over a particular asset, which the company cannot sell without the lender's consent." },
        { t: "Floating charge", d: "Security over a changing class of assets, such as inventory, that the company may deal with in the ordinary course of business." },
        { t: "Preferential creditor", d: "A creditor, mainly an employee owed recent wages or holiday pay, paid before floating charge holders and unsecured creditors." },
        { t: "Unsecured creditor", d: "A creditor with no charge over the company's assets, paid only after secured and preferential creditors." },
        { t: "Pari passu", d: "Equally and in proportion: creditors of the same rank each receive the same fraction of their debts." },
        { t: "Deferred debt", d: "A debt owed to members as members, such as an unpaid declared dividend, paid after outside creditors." }
      ],
      example: {
        scenario: "Corley Ltd is in liquidation. Its factory, under a fixed charge to Bank A for $300,000, sells for $250,000. Other assets raise $120,000. Liquidation costs are $20,000, staff are owed $30,000 in preferential wages, Bank B's floating charge secures $50,000 and unsecured creditors are owed $100,000. No share of the floating-charge assets is kept back for unsecured creditors.",
        steps: [
          "Bank A takes the $250,000 from the factory; its $50,000 shortfall becomes an unsecured debt.",
          "From the other $120,000: costs $20,000, leaving $100,000.",
          "Preferential wages $30,000, leaving $70,000.",
          "Bank B's floating charge $50,000, leaving $20,000.",
          "Unsecured debts are now $150,000 ($100,000 plus Bank A's $50,000): each gets $20,000 / $150,000, about 13 cents in the dollar.",
          "Nothing is left for deferred debts or members."
        ],
        answer: "Everyone down to the floating charge is paid in full; unsecured creditors share $20,000 pro rata; members get nothing."
      },
      traps: [
        { wrong: "Floating charge holders come before preferential creditors.", right: "Preferential creditors are paid first from floating charge assets." },
        { wrong: "Unsecured creditors are paid in date order.", right: "They share pro rata, each receiving the same fraction." },
        { wrong: "A fixed charge holder loses any shortfall.", right: "The shortfall ranks as an unsecured debt." },
        { wrong: "Members may be paid before creditors.", right: "Members come last, after every creditor." }
      ],
      check: {
        q: "Who is paid last in a liquidation?",
        options: ["Unsecured creditors", "The members", "Preferential creditors"],
        answer: 1,
        why: "Members receive their capital and any surplus only once every creditor has been paid."
      }
    },
    g1e: {
      cap: "Why administration?",
      tldr: "Administration aims to rescue the company; failing that, a better result for creditors; last, to pay secured or preferential creditors.",
      icon: "shield",
      points: [
        { h: "What it is", t: "**Administration** (Insolvency Act 1986 **Schedule B1**) puts a company in financial difficulty under the control of an **administrator**, an insolvency practitioner, while a **moratorium** protects it from its creditors." },
        { h: "First aim", t: "To **rescue the company as a going concern**: the company itself survives, perhaps after its debts are restructured." },
        { h: "Second aim", t: "If rescue is not reasonably practicable: a **better result for the creditors as a whole** than an immediate winding up, often by selling the business as a going concern." },
        { h: "Third aim", t: "Only if neither of the first two can be achieved: **realising property** to pay **secured or preferential** creditors, without unnecessarily harming the creditors as a whole." },
        { h: "Why not liquidate?", t: "Liquidation ends the company. Administration gives **breathing space**, keeps the business **trading**, can save **jobs** and customers, and a going-concern sale usually fetches **more** than a break-up sale." },
        { h: "How it ends", t: "It ends **automatically after one year**, unless the court extends it or the creditors agree to a longer term. A rescued company returns to its directors; otherwise **liquidation** or **dissolution** follows." }
      ],
      visual: {
        kind: "flow", title: "The aims of administration, in order",
        steps: [
          { h: "1 Rescue the company", t: "The company survives as a going concern" },
          { h: "2 Better result for creditors", t: "Than an immediate winding up, e.g. sale of the business" },
          { h: "3 Pay secured or preferential", t: "Realise property for them, without needless harm to others" }
        ]
      },
      terms: [
        { t: "Administration", d: "A procedure in which an insolvency practitioner takes control of a company in difficulty, aiming first to rescue it, under protection from creditors." },
        { t: "Administrator", d: "The insolvency practitioner who manages a company in administration to achieve its purpose." },
        { t: "Going concern", d: "A business that keeps trading, rather than being broken up and its assets sold separately." },
        { t: "Moratorium", d: "A freeze on creditors' claims and legal actions against a company while it is in administration." }
      ],
      example: {
        scenario: "Velmont Ltd has a full order book but cannot meet this month's payments after a customer collapsed owing it money. Two suppliers threaten to petition for its winding up.",
        steps: [
          "Liquidation would close a business that has a future.",
          "Administration brings a moratorium: the suppliers cannot petition or sue without consent.",
          "The administrator looks first at rescuing Velmont, for example by agreeing new terms with creditors.",
          "If rescue fails, selling the business as a going concern should still give creditors more than a break-up."
        ],
        answer: "Administration suits Velmont: it protects the company while a rescue is attempted."
      },
      traps: [
        { wrong: "Administration always ends in liquidation.", right: "Its first aim is to rescue the company." },
        { wrong: "The administrator may pick any of the three aims.", right: "They are in order: each is pursued only if the one before is not reasonably practicable." },
        { wrong: "The second aim is to benefit the creditor who appointed the administrator.", right: "It is a better result for the creditors as a whole." }
      ],
      check: {
        q: "What is the first aim of administration?",
        options: ["To sell the assets for the bank", "To rescue the company as a going concern", "To dissolve the company"],
        answer: 1,
        why: "Rescue of the company comes first; the other aims are pursued only if rescue is not reasonably practicable."
      }
    },
    g1f: {
      cap: "Appointment",
      tldr: "The court, a qualifying floating charge holder, or the company or its directors appoint an administrator; a moratorium then follows.",
      icon: "lock",
      points: [
        { h: "Who can be appointed", t: "Only a qualified **insolvency practitioner** may act as administrator." },
        { h: "By the court", t: "The company, its directors or **creditors** may apply. The court acts if the company **is or is likely to become unable to pay its debts** and the order is **reasonably likely to achieve** the purpose of administration." },
        { h: "Out of court: charge holder", t: "The holder of a **qualifying floating charge** (over the whole or most of the company's property) may appoint an administrator by filing notice at court, without a hearing." },
        { h: "Out of court: company", t: "The **company** or its **directors** may also appoint out of court by filing notice. An **unsecured creditor** cannot: it must apply to the court." },
        { h: "The moratorium", t: "While the company is in administration, without the administrator's consent or the court's permission no one may **wind it up**, **enforce security**, **repossess goods** held under hire purchase or **start legal proceedings** against it." },
        { h: "Other effects", t: "An **administrative receiver** must leave office. **Directors stay** but may use management powers only with the administrator's consent. Employees are **not** automatically dismissed. Business documents must show the administration." }
      ],
      visual: {
        kind: "compare", title: "Routes to administration",
        cols: ["Who", "How", "Condition"],
        rows: [
          { h: "Court order", cells: ["Company, directors or creditors", "Application and hearing", "Unable or likely unable to pay"] },
          { h: "Charge holder", cells: ["Qualifying floating charge holder", "Notice filed at court", "Charge over most of the property"] },
          { h: "Company or directors", cells: ["The company or its directors", "Notice filed at court", "No hearing needed"] }
        ]
      },
      terms: [
        { t: "Qualifying floating charge", d: "A floating charge over the whole or most of a company's property, whose holder may appoint an administrator out of court." },
        { t: "Insolvency practitioner", d: "A person qualified and licensed to act as a liquidator or administrator." },
        { t: "Administrative receiver", d: "A receiver of the whole of a company's property appointed by a floating charge holder, who must leave office when an administrator is appointed." }
      ],
      example: {
        scenario: "Hollin Ltd has fallen behind on a loan from Ravensby Bank, which holds a floating charge over all Hollin's assets. A trade creditor, Pike & Co, is about to sue Hollin.",
        steps: [
          "Ravensby holds a qualifying floating charge, so it may appoint an administrator out of court.",
          "It files notice at court, naming an insolvency practitioner.",
          "Once the administrator is appointed, the moratorium begins.",
          "Pike & Co may not sue Hollin without the administrator's consent or the court's permission."
        ],
        answer: "Ravensby can appoint an administrator quickly, and Pike's claim is frozen by the moratorium."
      },
      traps: [
        { wrong: "Any creditor may appoint an administrator out of court.", right: "Only a qualifying floating charge holder, or the company or its directors; others apply to the court." },
        { wrong: "The directors are removed on appointment.", right: "They stay in office but need the administrator's consent to use management powers." },
        { wrong: "Staff are dismissed when administration begins.", right: "Employment continues unless the administrator decides otherwise." }
      ],
      check: {
        q: "What stops creditors suing a company in administration without consent?",
        options: ["The moratorium", "The declaration of solvency", "The statement of affairs"],
        answer: 0,
        why: "The moratorium freezes legal proceedings and enforcement against the company while the administration lasts."
      }
    },
    g1g: {
      cap: "Powers and duties",
      tldr: "An administrator is the company's agent, with wide powers to manage it, and must act for the creditors as a whole, quickly and efficiently.",
      icon: "target",
      points: [
        { h: "Agent and officer", t: "The administrator acts as the company's **agent**, so contracts made bind the company. An administrator is also an **officer of the court**." },
        { h: "Management powers", t: "Power to do **anything necessary** to manage the company's affairs, business and property: carry on the business, **sell assets**, **borrow**, bring or defend **legal proceedings** in the company's name." },
        { h: "Directors and meetings", t: "The administrator may **remove and appoint directors**, call **meetings** of members or creditors, and apply to the court for **directions**." },
        { h: "Charged property", t: "**Floating-charge** property may be sold as if uncharged; the holder keeps the **same priority** over the proceeds. **Fixed-charge** property needs the **court's permission**, and the proceeds go to that charge holder." },
        { h: "Main duties", t: "Act in the interests of the **creditors as a whole**; perform the functions as **quickly and efficiently** as reasonably practicable; take **custody or control** of all the company's property." },
        { h: "Proposals", t: "The administrator obtains a **statement of affairs** from the officers and sends **proposals** to the creditors for **approval** within **eight weeks** of the company entering administration, then manages it in line with them." },
        { h: "Answerable to the court", t: "A creditor or member may apply to the court if the administrator acts, or proposes to act, so as to **unfairly harm** their interests." }
      ],
      visual: {
        kind: "compare", title: "Powers and duties of an administrator",
        cols: ["Powers", "Duties"],
        rows: [
          { h: "Business", cells: ["Carry on trading, sell, borrow", "Act quickly and efficiently"] },
          { h: "People", cells: ["Remove and appoint directors", "Act for creditors as a whole"] },
          { h: "Property", cells: ["Sell floating-charge assets freely", "Take control of all property"] },
          { h: "Process", cells: ["Call meetings, ask court for directions", "Send proposals to creditors for approval"] }
        ]
      },
      terms: [
        { t: "Officer of the court", d: "A person, such as an administrator, who must act fairly and is supervised by the court." },
        { t: "Proposals", d: "The administrator's plan for achieving the purpose of administration, put to the creditors for approval." }
      ],
      example: {
        scenario: "Penrose Ltd is in administration. Its administrator wants to sell its stock, which is under Elmhurst Bank's floating charge, and its warehouse, which is under Abbott Bank's fixed charge. Abbott objects.",
        steps: [
          "The stock may be sold as if it were not charged.",
          "Elmhurst keeps the same priority over the money from the stock as it had over the stock.",
          "The warehouse is under a fixed charge, so the sale needs the court's permission.",
          "If the court agrees that the sale helps achieve the purpose, the net proceeds go towards Abbott's debt."
        ],
        answer: "The stock can be sold at once; the warehouse needs the court's permission despite Abbott's objection."
      },
      traps: [
        { wrong: "An administrator acts for the charge holder who appointed them.", right: "The duty is to the creditors as a whole." },
        { wrong: "Fixed-charge property may be sold freely.", right: "It needs the court's permission or the charge holder's consent." },
        { wrong: "The administrator is personally liable for the company's debts.", right: "As agent, the administrator binds the company, not himself, for its existing debts." }
      ],
      check: {
        q: "In whose interests must an administrator perform the functions?",
        options: ["The members only", "The creditors as a whole", "The directors"],
        answer: 1,
        why: "The law requires an administrator to act in the interests of the company's creditors as a whole."
      }
    }
  },
  questions: [
    // G1(a): members' voluntary liquidation
    {
      id: "g1a-01", o: "g1a", type: "mc", marks: 1, diff: 1,
      stem: "A members' voluntary liquidation is only possible when the company is ________.\nWhich word correctly completes this sentence?",
      options: ["solvent", "insolvent", "in administration"],
      answer: 0,
      wrong: { 1: "An insolvent company is wound up through a creditors' voluntary or a compulsory liquidation.", 2: "Administration is a separate procedure; an MVL depends on the company being able to pay all its debts." },
      why: "An MVL rests on the directors' declaration that the company will pay its debts in full, so it is only for a solvent company.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-02", o: "g1a", type: "mc", marks: 1, diff: 1,
      stem: "In a members' voluntary liquidation, the directors declare that the company will pay its debts in full within a period of no more than ________.\nWhich words correctly complete this sentence?",
      options: ["five weeks", "12 months", "three years"],
      answer: 1,
      wrong: { 0: "Five weeks is how soon before the resolution the declaration must be made, not the period for paying debts.", 2: "Three years is longer than the law allows." },
      why: "The declaration of solvency states that the debts will be paid in full within a stated period of no more than 12 months.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-03", o: "g1a", type: "mc", marks: 1, diff: 1,
      stem: "In a members' voluntary liquidation, who appoints the liquidator?",
      options: ["The creditors", "The court", "The members"],
      answer: 2,
      wrong: { 0: "The creditors choose the liquidator in a creditors' voluntary liquidation; in an MVL they expect to be paid in full and have no say.", 1: "The court is involved only in a compulsory liquidation." },
      why: "Because the company is solvent, the members control an MVL and appoint the liquidator.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-04", o: "g1a", type: "mc", marks: 1, diff: 1,
      stem: "How does a members' voluntary liquidation begin?",
      options: ["With a winding-up order", "With a creditor's petition", "With the members' special resolution"],
      answer: 2,
      wrong: { 0: "A winding-up order is made by the court in a compulsory liquidation.", 1: "A petition starts a compulsory liquidation, not a voluntary one." },
      why: "A voluntary liquidation starts when the members pass a special resolution to wind up the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-05", o: "g1a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT part of a declaration of solvency?",
      options: [
        "A statement that the debts will be paid in full within a stated period",
        "A statement of the company's assets and liabilities",
        "A list of the home addresses of every member"
      ],
      answer: 2,
      wrong: { 0: "The statement that the debts will be paid in full within no more than 12 months is the heart of the declaration.", 1: "The declaration must include a statement of the company's assets and liabilities." },
      why: "Members' addresses say nothing about whether the company can pay its debts. After full inquiry, the directors state that the debts will be paid in full within no more than 12 months, with a statement of assets and liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-06", o: "g1a", type: "match", marks: 1, diff: 1,
      stem: "In a members' voluntary liquidation, who does each of the following?",
      rows: ["Makes the declaration of solvency", "Passes the resolution to wind up", "Appoints the liquidator"],
      cols: ["The directors", "The members", "The creditors"],
      answer: [0, 1, 1],
      why: "The directors declare the company solvent; the members then pass the special resolution and appoint the liquidator.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-07", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Ashgrove Ltd made a declaration of solvency without making any real inquiry into its finances. During the liquidation it turns out that Ashgrove cannot pay its debts.\nWhat is the directors' position?",
      options: [
        "They may be guilty of a criminal offence",
        "They have no liability, as the members passed the resolution",
        "They must restart the company and trade out of its debts",
        "They become the liquidators in place of the members' choice"
      ],
      answer: 0,
      wrong: { 1: "The declaration is the directors' own; the members' resolution does not protect them.", 2: "Nothing in the law requires the company to be revived and traded again.", 3: "The liquidation moves to creditor control; the directors do not become liquidators." },
      why: "A director who makes a declaration of solvency without reasonable grounds for the opinion in it commits an offence.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-08", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "Halvard Ruiz is the liquidator in a members' voluntary liquidation. He finds that the company will not be able to pay its debts in full within the declared period.\nWhat must happen?",
      options: [
        "He continues as before, as the members chose him",
        "He returns the remaining assets to the members at once",
        "The liquidation becomes a creditors' voluntary liquidation",
        "He asks the members to pass a second declaration"
      ],
      answer: 2,
      wrong: { 0: "The members' choice cannot keep an insolvent liquidation under their control.", 1: "Members are paid only after creditors, so assets cannot go to them first.", 3: "Members do not make declarations of solvency, and a new one cannot cure the shortfall." },
      why: "Once the company is found unable to pay its debts within the declared period, the creditors must take control, so the MVL becomes a CVL.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-09", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "When must the declaration of solvency be made in a members' voluntary liquidation?",
      options: [
        "Within 12 months after the resolution",
        "Within five weeks before the resolution",
        "At any time after the liquidator is appointed",
        "Within 21 days after the resolution"
      ],
      answer: 1,
      wrong: { 0: "12 months is the most the period for paying debts may be, not the timing of the declaration.", 2: "The declaration must come before the resolution, not after the appointment.", 3: "A declaration after the resolution is too late." },
      why: "The directors must make the declaration within the five weeks before the members pass the resolution to wind up, so that it reflects the company's current position.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-10", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a members' voluntary liquidation:\n1. When the liquidator is appointed, the directors' powers cease, except as the members or the liquidator allow.\n2. Members receive any surplus once all debts and the costs of the liquidation are paid.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the surplus goes to the members.", 1: "Statement 1 is also correct: the liquidator takes over from the directors.", 3: "Both statements are correct." },
      why: "The liquidator takes control from the directors, pays every debt and the costs, and then returns what is left to the members.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-11", o: "g1a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about a members' voluntary liquidation true or false?",
      rows: [
        "It can close a company that has served its purpose but can pay its debts",
        "The declaration of solvency is made by the members in general meeting",
        "It begins when the court makes a winding-up order",
        "The liquidator pays the company's debts before returning anything to members"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "An MVL is for solvent companies that are no longer needed. The directors, not the members, make the declaration, and the members' resolution, not a court order, begins it. Creditors are paid before members.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-12", o: "g1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are typical reasons for a members' voluntary liquidation?",
      options: [
        "The owners are retiring and no one will take over the business",
        "The company cannot pay its suppliers",
        "A group no longer needs one of its subsidiaries",
        "The directors want to stop creditors claiming what they are owed",
        "The court has found the company insolvent"
      ],
      answer: [0, 2],
      wrong: { 1: "A company that cannot pay its debts cannot use an MVL.", 3: "In an MVL every creditor must be paid in full.", 4: "An insolvent company is wound up by the creditors or the court, not by an MVL." },
      why: "An MVL closes a solvent company that is no longer wanted, such as on the owners' retirement or the tidying up of a group.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-13", o: "g1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a step in a members' voluntary liquidation?",
      options: [
        "The directors' declaration of solvency",
        "The members' special resolution",
        "A petition presented to the court",
        "The members' appointment of a liquidator"
      ],
      answer: 2,
      wrong: { 0: "The declaration of solvency is the basis of every MVL.", 1: "The members' special resolution starts the MVL.", 3: "The members appoint the liquidator in an MVL." },
      why: "A petition to the court starts a compulsory liquidation. An MVL is voluntary and needs no court.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-14", o: "g1a", type: "match", marks: 2, diff: 2,
      stem: "Put the steps of a members' voluntary liquidation in order.",
      rows: [
        "The members pass the special resolution",
        "The company is dissolved",
        "The directors make the declaration of solvency",
        "The liquidator sells the assets and pays the debts"
      ],
      cols: ["First", "Second", "Third", "Fourth"],
      answer: [1, 3, 0, 2],
      why: "The directors declare solvency first, the members then resolve to wind up, the liquidator realises the assets and pays the debts, and finally the company is dissolved.",
      rev: ['solve', 'fact']
    },

    // G1(a): creditors' voluntary liquidation
    {
      id: "g1b-01", o: "g1b", type: "mc", marks: 1, diff: 1,
      stem: "A creditors' voluntary liquidation is used when a company is ________ and its members resolve to wind it up.\nWhich word correctly completes this sentence?",
      options: ["solvent", "dormant", "insolvent"],
      answer: 2,
      wrong: { 0: "A solvent company's members would use a members' voluntary liquidation.", 1: "Being dormant says nothing about whether debts can be paid; the CVL depends on insolvency." },
      why: "A CVL is the voluntary winding up of a company that cannot pay its debts, so the creditors take control.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-02", o: "g1b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following starts a creditors' voluntary liquidation?",
      options: [
        "A court order on a creditor's petition",
        "A decision of the creditors alone",
        "A special resolution of the members"
      ],
      answer: 2,
      wrong: { 0: "A court order on a petition starts a compulsory liquidation; a CVL is voluntary.", 1: "The creditors choose the liquidator, but the decision to wind up is the members' resolution." },
      why: "Like an MVL, a CVL begins when the members pass a special resolution to wind up. Only a compulsory liquidation needs a court order.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-03", o: "g1b", type: "mc", marks: 1, diff: 1,
      stem: "In a creditors' voluntary liquidation, if the members and the creditors nominate different liquidators, the ________ choice normally prevails.\nWhich word correctly completes this sentence?",
      options: ["creditors'", "members'", "directors'"],
      answer: 0,
      wrong: { 1: "The members' nominee gives way to the creditors' in an insolvent liquidation.", 2: "Directors do not choose the liquidator." },
      why: "The creditors' money is at stake in an insolvent liquidation, so their nominee normally becomes liquidator.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-04", o: "g1b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is found in a members' voluntary liquidation but NOT in a creditors' voluntary liquidation?",
      options: ["A members' special resolution", "A declaration of solvency", "A liquidator"],
      answer: 1,
      wrong: { 0: "Both kinds of voluntary liquidation start with the members' special resolution.", 2: "Both kinds have a liquidator." },
      why: "A CVL is used because the directors cannot declare that the company will pay its debts in full, so there is no declaration of solvency.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-05", o: "g1b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a feature of a creditors' voluntary liquidation?",
      options: [
        "The directors give the creditors a statement of affairs",
        "The creditors may set up a liquidation committee",
        "The members' nominee is always the liquidator"
      ],
      answer: 2,
      wrong: { 0: "The directors must give the creditors a statement of the company's affairs.", 1: "The creditors may form a liquidation committee to oversee the liquidator." },
      why: "If the members and the creditors nominate different liquidators, the creditors' choice normally prevails, so the members' nominee is not always appointed.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-06", o: "g1b", type: "match", marks: 1, diff: 1,
      stem: "Match each situation to the kind of voluntary liquidation.",
      rows: [
        "The company will pay its debts in full within 12 months",
        "The members resolve to wind up a company that cannot pay its debts"
      ],
      cols: ["Members' voluntary", "Creditors' voluntary"],
      answer: [0, 1],
      why: "A solvent company is wound up by an MVL; an insolvent company wound up by its members' resolution goes through a CVL.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-07", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "The members of Tarrant Print Ltd, which is insolvent, pass a special resolution to wind it up. They nominate Odette Marsh as liquidator. The creditors nominate Callum Reyes.\nWho normally becomes the liquidator?",
      options: [
        "Odette, because the members started the liquidation",
        "Both, acting jointly in every case",
        "Callum, because the creditors' choice prevails",
        "Whoever the directors prefer"
      ],
      answer: 2,
      wrong: { 0: "Starting the liquidation does not give the members the final choice in a CVL.", 1: "Joint appointment is possible but is not the rule where the nominees differ.", 3: "The directors have no say in who becomes liquidator." },
      why: "In a CVL the creditors' nominee normally becomes liquidator. A member or creditor who objects may apply to the court.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-08", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Why do the creditors, rather than the members, control a creditors' voluntary liquidation?",
      options: [
        "Because the creditors own the company's shares",
        "Because the court appoints them to run the company",
        "Because the members have no vote at any stage",
        "Because it is their money that is at stake"
      ],
      answer: 3,
      wrong: { 0: "Creditors are owed money; the members own the shares.", 1: "A CVL involves no court appointment.", 2: "The members do vote: they pass the resolution that starts the CVL." },
      why: "In an insolvent company the members have little left to lose, while the creditors will not be paid in full, so the law gives the creditors control.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-09", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. A creditors' voluntary liquidation begins when the members pass the resolution to wind up.\n2. In a creditors' voluntary liquidation the directors keep running the business alongside the liquidator.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the liquidator takes over and the directors' powers end.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: the resolution starts the liquidation." },
      why: "A CVL starts on the members' resolution. Once the liquidator takes office, the directors' management powers end.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-10", o: "g1b", type: "match", marks: 2, diff: 2,
      stem: "Creditors' voluntary liquidation: is each of the following statements true or false?",
      rows: [
        "It starts without a petition to the court",
        "The directors must give the creditors a statement of the company's affairs",
        "Creditors may form a committee to work with the liquidator",
        "Unsecured creditors are paid before the costs of the liquidation"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "A CVL starts on the members' resolution; the directors report the company's affairs to the creditors, who may form a liquidation committee. The costs of the liquidation are paid before unsecured creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-11", o: "g1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements correctly compare the two kinds of voluntary liquidation?",
      options: [
        "Only a creditors' voluntary liquidation begins with a members' resolution",
        "Only a members' voluntary liquidation has a declaration of solvency",
        "Only a members' voluntary liquidation is supervised by the court",
        "In a creditors' voluntary liquidation the creditors have the main say in choosing the liquidator",
        "In a creditors' voluntary liquidation members are paid before creditors"
      ],
      answer: [1, 3],
      wrong: { 0: "Both kinds begin with the members' special resolution.", 2: "Neither is a court procedure; that is compulsory liquidation.", 4: "Members are always paid after creditors." },
      why: "The difference is solvency: an MVL rests on a declaration of solvency and is run by the members; a CVL has none, and the creditors control the choice of liquidator.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-12", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Tolland Ltd want to wind it up voluntarily, but they cannot honestly say that it will pay its debts within 12 months.\nWhat should happen?",
      options: [
        "The members may start a creditors' voluntary liquidation",
        "The directors make the declaration of solvency anyway",
        "The company uses an MVL with a 24-month period",
        "The members must first pay its debts themselves"
      ],
      answer: 0,
      wrong: { 1: "A declaration without reasonable grounds is a criminal offence.", 2: "The period in a declaration of solvency may not be longer than 12 months.", 3: "Limited liability means members need not pay the company's debts." },
      why: "Without a proper declaration of solvency, a voluntary winding up must be a CVL, in which the creditors take control.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-13", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main task of the liquidator in a creditors' voluntary liquidation?",
      options: [
        "To trade the company back to health for the members",
        "To pay the members back before any of the creditors",
        "To sell the assets and pay debts in the legal order",
        "To decide which creditors deserve to be paid"
      ],
      answer: 2,
      wrong: { 0: "Rescue is the aim of administration, not of a liquidation.", 1: "Members are paid last, after every creditor.", 3: "The liquidator applies the legal order of payment and has no free choice." },
      why: "A liquidator realises the company's assets, investigates its affairs and pays its debts in the order the law sets, before the company is dissolved.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-14", o: "g1b", type: "match", marks: 2, diff: 2,
      stem: "Which kind of voluntary liquidation does each feature belong to?",
      rows: [
        "Begins with a special resolution of the members",
        "The directors declare the company solvent",
        "The creditors decide who the liquidator is",
        "A liquidator realises the assets and pays the debts"
      ],
      cols: ["MVL only", "CVL only", "Both"],
      answer: [2, 0, 1, 2],
      why: "Both kinds start with the members' special resolution and both have a liquidator who realises the assets. Only an MVL has a declaration of solvency; only in a CVL do the creditors choose the liquidator.",
      rev: ['solve', 'fact']
    },

    // G1(b): compulsory liquidation
    {
      id: "g1c-01", o: "g1c", type: "mc", marks: 1, diff: 1,
      stem: "A compulsory liquidation begins with a ________ to the court.\nWhich word correctly completes this sentence?",
      options: ["declaration", "petition", "resolution"],
      answer: 1,
      wrong: { 0: "A declaration of solvency belongs to a members' voluntary liquidation.", 2: "A members' resolution starts a voluntary liquidation; the court acts on a petition." },
      why: "In a compulsory liquidation the court winds up the company on a petition presented to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-02", o: "g1c", type: "mc", marks: 1, diff: 2,
      stem: "When the court makes a winding-up order, from when is the liquidation treated as having started?",
      options: [
        "The date of the winding-up order",
        "The date the Official Receiver takes office",
        "The date the petition was presented"
      ],
      answer: 2,
      wrong: { 0: "The start is backdated to the petition, so that assets cannot be moved away while the petition is pending.", 1: "The Official Receiver takes office on the order, but the liquidation counts from the petition." },
      why: "Under the Insolvency Act 1986 s.129, a compulsory liquidation is treated as starting when the petition was presented, not when the order is made.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-03", o: "g1c", type: "mc", marks: 1, diff: 1,
      stem: "The most common ground for a compulsory liquidation is that the company is ________.\nWhich words correctly complete this sentence?",
      options: ["owned by a single member", "unable to pay its debts", "making a loss this year"],
      answer: 1,
      wrong: { 0: "A company may lawfully have a single member.", 2: "A loss in one year is not a ground for winding up." },
      why: "Most petitions are brought by creditors on the ground that the company cannot pay its debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-04", o: "g1c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following has NO standing to present a petition for the compulsory liquidation of a company?",
      options: ["The company itself", "A creditor of the company", "A customer who owes the company money"],
      answer: 2,
      wrong: { 0: "The company itself may petition after passing a special resolution.", 1: "A creditor may petition; it is the usual petitioner." },
      why: "A customer who owes money is a debtor of the company, not a creditor. Under s.124 the company, its directors, its creditors and its contributories may petition.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-05", o: "g1c", type: "mc", marks: 1, diff: 2,
      stem: "In Ebrahimi v Westbourne Galleries (1973), the court wound up a company on the just and equitable ground. Why?",
      options: [
        "The company had not begun business within a year",
        "A quasi-partner was shut out of management",
        "The company could not pay a judgment debt"
      ],
      answer: 1,
      wrong: { 0: "Failing to start business is a separate ground, not the basis of this case.", 2: "An unpaid judgment shows inability to pay debts, a different ground." },
      why: "The company was run on mutual trust, like a partnership. Ebrahimi's exclusion from management made it just and equitable to wind it up.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-06", o: "g1c", type: "match", marks: 1, diff: 2,
      stem: "Match each situation to the ground for compulsory liquidation.",
      rows: [
        "A creditor's formal demand has gone unpaid for three weeks",
        "Two equal members refuse to cooperate and the company cannot function"
      ],
      cols: ["Unable to pay its debts", "Just and equitable"],
      answer: [0, 1],
      why: "An unpaid formal demand shows inability to pay. Deadlock between members, as in Re Yenidje Tobacco (1916), makes it just and equitable to wind up.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-07", o: "g1c", type: "mc", marks: 2, diff: 2,
      stem: "Sabine Holt runs Quarry Supplies Ltd, which is owed a large sum by Medway Fittings Ltd. Quarry serves a formal written demand, and three weeks pass without payment or any dispute of the debt.\nWhat may Quarry now do?",
      options: [
        "Take Medway's assets for itself",
        "Pass a resolution to wind Medway up",
        "Appoint a liquidator out of court",
        "Petition the court to wind Medway up"
      ],
      answer: 3,
      wrong: { 0: "A creditor cannot simply seize assets; it must use legal process.", 1: "Only Medway's own members can pass a resolution to wind it up.", 2: "A liquidator in a compulsory liquidation is appointed through the court." },
      why: "An unpaid formal demand means Medway is treated as unable to pay its debts, so Quarry, as a creditor, may petition for a winding-up order.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-08", o: "g1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an effect of a winding-up order?",
      options: [
        "The directors carry on managing with full powers",
        "The company's debts are cancelled",
        "Every member becomes liable for the company's debts",
        "Legal actions against it are stayed"
      ],
      answer: 3,
      wrong: { 0: "Control passes to the liquidator, and the directors' powers end.", 1: "Debts are not cancelled; they are paid as far as the assets allow.", 2: "Members of a limited company are liable only for any amount unpaid on their shares." },
      why: "On a winding-up order, proceedings against the company are stayed unless the court gives permission, so that creditors are treated in the legal order.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-09", o: "g1c", type: "mc", marks: 2, diff: 3,
      stem: "After a winding-up petition is presented against Lindale Ltd, but before the hearing, its directors sell a company van to a friend. The court later makes a winding-up order.\nWhat is the status of the sale?",
      options: [
        "Valid, as the order came after the sale",
        "Valid, if the friend paid a fair price",
        "Void, unless the court approves it",
        "Void, but only if the friend knew of the petition"
      ],
      answer: 2,
      wrong: { 0: "The liquidation is backdated to the petition, so the sale falls within it.", 1: "A fair price does not by itself make the sale valid; the court must approve it.", 3: "The rule does not depend on what the buyer knew." },
      why: "Dispositions of a company's property after the petition is presented are void unless the court orders otherwise, which protects the assets for the creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-10", o: "g1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. A company may petition for its own compulsory liquidation after passing a special resolution.\n2. A creditor may petition only if the company's members agree.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a creditor needs no agreement from the members.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: a special resolution lets the company petition." },
      why: "The company itself may resolve by special resolution to be wound up by the court. A creditor petitions in its own right.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-11", o: "g1c", type: "match", marks: 2, diff: 2,
      stem: "Compulsory liquidation: is each of the following statements true or false?",
      rows: [
        "A provisional liquidator may be appointed between the petition and the hearing",
        "A winding-up order acts as notice of dismissal to the company's employees",
        "The court must make a winding-up order once a petition is presented",
        "A public company without a trading certificate after a year may be wound up by the court"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "A provisional liquidator can protect assets before the hearing, and the order dismisses the staff. The court has a discretion and need not wind up. Lacking a trading certificate after a year is a ground.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-12", o: "g1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are grounds on which the court may wind up a company?",
      options: [
        "It has made a loss this year",
        "It has not begun business within a year of incorporation",
        "A director has resigned",
        "It is just and equitable to wind it up",
        "Its share price has fallen"
      ],
      answer: [1, 3],
      wrong: { 0: "A single loss-making year is not a ground.", 2: "A resignation is a normal event and gives no ground.", 4: "Share price movements are not a ground." },
      why: "Not starting business within a year, and the just and equitable ground, are among the grounds the court can act on.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-13", o: "g1c", type: "mc", marks: 2, diff: 3,
      stem: "Marisco Ltd was formed only to run a ferry service under a licence, which the government has now refused. Marisco can pay its debts. A member, Teodor Blane, wants it wound up.\nOn what basis may the court wind it up?",
      options: [
        "It cannot pay its debts",
        "It is just and equitable, as its main purpose has failed",
        "The court cannot wind up a solvent company",
        "A member may never petition"
      ],
      answer: 1,
      wrong: { 0: "Marisco is solvent, so inability to pay is not available.", 2: "The just and equitable ground can apply to a solvent company.", 3: "Members (contributories) may petition." },
      why: "As in Re German Date Coffee (1882), where the purpose for which a company was formed has failed, it may be just and equitable to wind it up.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-14", o: "g1c", type: "match", marks: 2, diff: 2,
      stem: "In a creditor's petition, who typically does each of the following?",
      rows: [
        "Presents the petition",
        "Makes the winding-up order",
        "Takes control of the assets after the order",
        "Hands the liquidator a statement of the company's affairs"
      ],
      cols: ["The creditor", "The court", "The liquidator", "The directors"],
      answer: [0, 1, 2, 3],
      why: "The creditor petitions, the court makes the order, the liquidator then takes control, and the directors must give a statement of the company's affairs.",
      rev: ['solve', 'fact']
    },

    // G1(c): order of payment
    {
      id: "g1d-01", o: "g1d", type: "mc", marks: 1, diff: 1,
      stem: "In a liquidation, holders of a ________ charge are paid first, from the sale of the asset it covers.\nWhich word correctly completes this sentence?",
      options: ["floating", "fixed", "deferred"],
      answer: 1,
      wrong: { 0: "Floating charge holders are paid after costs and preferential creditors.", 2: "There is no deferred charge; deferred debts come near the end." },
      why: "A fixed charge attaches to a particular asset, so its holder takes the proceeds of that asset before anyone else.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-02", o: "g1d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is paid before the holder of a floating charge in a liquidation?",
      options: ["A preferential creditor", "An unsecured trade supplier", "A member owed a declared dividend"],
      answer: 0,
      wrong: { 1: "Unsecured creditors are paid after the floating charge holder.", 2: "Dividends owed to members as members come after all outside creditors." },
      why: "Preferential debts, mainly employees' claims, are paid from the assets covered by a floating charge before the floating charge holder.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-03", o: "g1d", type: "mc", marks: 1, diff: 2,
      stem: "Unsecured creditors who cannot be paid in full share what is left ________.\nWhich words correctly complete this sentence?",
      options: ["in the order their debts arose", "largest debt first", "in proportion to their debts"],
      answer: 2,
      wrong: { 0: "The date of a debt does not give it priority among unsecured creditors.", 1: "Size gives no priority; each gets the same fraction." },
      why: "Unsecured creditors rank equally (pari passu): each receives the same proportion of what it is owed.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-04", o: "g1d", type: "mc", marks: 1, diff: 1,
      stem: "Who is paid last in a liquidation?",
      options: ["Floating charge holders", "Unsecured creditors", "The members"],
      answer: 2,
      wrong: { 0: "Floating charge holders are paid before unsecured creditors and members.", 1: "Unsecured creditors, and then deferred debts, come before the members." },
      why: "Members receive their capital and any surplus only after every creditor has been paid in full.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-05", o: "g1d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a preferential debt in a liquidation?",
      options: [
        "Employees' recent unpaid wages, up to a limit",
        "A trade supplier's unpaid invoice",
        "Employees' accrued holiday pay"
      ],
      answer: 1,
      wrong: { 0: "Employees' recent unpaid wages, up to the legal limit, are preferential.", 2: "Accrued holiday pay owed to employees is preferential." },
      why: "A trade supplier with no charge is an unsecured creditor. Preferential debts are mainly employees' claims: recent wages and holiday pay up to a legal limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-06", o: "g1d", type: "match", marks: 1, diff: 1,
      stem: "Match each creditor to its class in a liquidation.",
      rows: [
        "A bank with a mortgage over the company's factory",
        "A supplier owed for goods delivered",
        "A bank secured on the company's changing stock"
      ],
      cols: ["Fixed charge holder", "Floating charge holder", "Unsecured creditor"],
      answer: [0, 2, 1],
      why: "Security over a particular asset is a fixed charge; security over a changing class of assets is a floating charge; a supplier with no security is unsecured.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-07", o: "g1d", type: "mc", marks: 2, diff: 2,
      stem: "Which list puts these classes in the order in which a liquidator pays them?",
      options: [
        "Fixed charge, floating charge, liquidation costs, preferential, unsecured",
        "Fixed charge, liquidation costs, preferential, floating charge, unsecured",
        "Preferential, fixed charge, liquidation costs, floating charge, unsecured",
        "Liquidation costs, fixed charge, unsecured, preferential, floating charge"
      ],
      answer: 1,
      wrong: { 0: "Floating charge holders come after the costs and the preferential creditors.", 2: "Fixed charge holders are paid from their asset before preferential creditors.", 3: "Unsecured creditors come after both preferential creditors and floating charges." },
      why: "Fixed charge holders take their asset first; then come the liquidation costs, preferential creditors and floating charge holders, and then unsecured creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-08", o: "g1d", type: "mc", marks: 2, diff: 2,
      stem: "Kestrel Bank holds a fixed charge over a warehouse to secure a debt of $100,000. In the liquidation the warehouse sells for $70,000.\nHow is the remaining $30,000 treated?",
      options: [
        "It is lost, as the security has been used",
        "It ranks as a preferential debt",
        "It is paid by the members personally",
        "It ranks as an unsecured debt"
      ],
      answer: 3,
      wrong: { 0: "The debt survives; only the security has run out.", 1: "Preferential status is for employees' claims, not bank loans.", 2: "Members of a limited company are not liable for its debts." },
      why: "A secured creditor whose security raises less than the debt can prove for the shortfall as an unsecured creditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-09", o: "g1d", type: "mc", marks: 2, diff: 3,
      stem: "After the fixed charge holders are paid, a liquidator holds $50,000. The costs of the liquidation are $10,000 and preferential creditors are owed $15,000. Alder Finance holds a floating charge securing $40,000. Unsecured creditors are owed $60,000. No share of the floating-charge assets is kept back for unsecured creditors.\nHow much does Alder Finance receive?",
      options: ["$25,000", "$35,000", "$40,000", "$50,000"],
      answer: 0,
      wrong: { 1: "This leaves out the liquidation costs, which come before the floating charge.", 2: "This pays the whole debt, ignoring the costs and preferential creditors ranked above it.", 3: "This pays Alder before the costs and the preferential creditors." },
      why: "$50,000 less costs of $10,000 and preferential debts of $15,000 leaves $25,000 for the floating charge holder, and nothing for unsecured creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-10", o: "g1d", type: "mc", marks: 2, diff: 3,
      stem: "A liquidator has $30,000 left for four unsecured creditors, who are owed $120,000 in total. Brindle Ltd is owed $40,000.\nHow much does Brindle Ltd receive?",
      options: ["$7,500", "$10,000", "$30,000", "$40,000"],
      answer: 1,
      wrong: { 0: "This splits the money equally per creditor, not in proportion to the debts.", 2: "This pays all the money to Brindle, as if it ranked first.", 3: "This pays Brindle in full, which the money cannot cover." },
      why: "Unsecured creditors share pro rata: $30,000 / $120,000 is 25 cents in the dollar, so Brindle receives 25% of $40,000, which is $10,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-11", o: "g1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Members are repaid their capital only after every creditor has been paid in full.\n2. Preference shareholders rank equally with unsecured creditors.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: preference shareholders are members and rank after every creditor.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: members come last." },
      why: "All shareholders are members, so they are paid only after the creditors. A preference share may give priority over ordinary shares, never over creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-12", o: "g1d", type: "match", marks: 2, diff: 2,
      stem: "Order of payment: is each of the following statements true or false?",
      rows: [
        "A dividend declared but not paid is a deferred debt, paid after other creditors",
        "Unsecured creditors rank equally among themselves",
        "A floating charge holder is paid before the costs of the liquidation",
        "A fixed charge holder is paid from the charged asset ahead of preferential creditors"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Debts owed to members as members are deferred; unsecured creditors share pro rata. The costs of the liquidation come before a floating charge, but a fixed charge holder takes its asset first.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-13", o: "g1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the order of payment are correct?",
      options: [
        "Unsecured creditors are paid before preferential creditors",
        "Preferential creditors are paid before floating charge holders",
        "Members are paid before deferred debts",
        "A fixed charge holder's unpaid balance ranks as an unsecured debt",
        "Floating charge holders are paid before the costs of the liquidation"
      ],
      answer: [1, 3],
      wrong: { 0: "Preferential creditors rank above unsecured creditors.", 2: "Deferred debts are paid before members' capital.", 4: "The costs of the liquidation are paid before floating charge holders." },
      why: "Preferential debts come before floating charges, and any shortfall on a fixed charge becomes an unsecured debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-14", o: "g1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT paid before the unsecured creditors in a liquidation?",
      options: [
        "A fixed charge holder, from its asset",
        "The costs of the liquidation",
        "Preferential creditors",
        "A member's return of capital"
      ],
      answer: 3,
      wrong: { 0: "A fixed charge holder takes the proceeds of its asset first.", 1: "The costs of the liquidation come before unsecured creditors.", 2: "Preferential creditors rank above unsecured creditors." },
      why: "Members get their capital back only after every creditor, including the unsecured ones, is paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-15", o: "g1d", type: "match", marks: 2, diff: 2,
      stem: "After the fixed charge holders, in what order are these paid?",
      rows: ["Floating charge holders", "Costs of the liquidation", "Unsecured creditors", "Preferential creditors"],
      cols: ["First", "Second", "Third", "Fourth"],
      answer: [2, 0, 3, 1],
      why: "Once fixed charge holders have their assets, the costs of the liquidation come first, then preferential creditors, then floating charge holders, then unsecured creditors.",
      rev: ['solve', 'fact']
    },

    // G1(d): purpose of administration
    {
      id: "g1e-01", o: "g1e", type: "mc", marks: 1, diff: 1,
      stem: "The first aim of administration is to ________.\nWhich words correctly complete this sentence?",
      options: ["sell all the assets quickly", "rescue the company as a going concern", "return capital to the members"],
      answer: 1,
      wrong: { 0: "A quick break-up sale is what administration tries to avoid.", 2: "Members come last; returning capital is not an aim of administration." },
      why: "Administration aims first to rescue the company itself, so that it survives as a going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-02", o: "g1e", type: "mc", marks: 1, diff: 1,
      stem: "If an administration achieves its first aim, what happens to the company?",
      options: ["It is liquidated", "It is dissolved", "It survives as a going concern"],
      answer: 2,
      wrong: { 0: "Liquidation follows only if rescue fails.", 1: "Dissolution ends a company that has no future; a rescued company carries on." },
      why: "The first aim of administration is to rescue the company as a going concern, so the company itself survives and returns to its directors' control.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-03", o: "g1e", type: "mc", marks: 1, diff: 2,
      stem: "If rescue is not reasonably practicable, the administrator aims for a better result for the creditors ________ than an immediate winding up would give.\nWhich words correctly complete this sentence?",
      options: ["as a whole", "who appointed the administrator", "with fixed charges"],
      answer: 0,
      wrong: { 1: "The administrator does not act for the appointing creditor alone.", 2: "Paying secured creditors is the third aim, not the second." },
      why: "The second aim looks to the creditors as a whole, often achieved by selling the business as a going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-04", o: "g1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a reason to choose administration rather than liquidation?",
      options: [
        "The moratorium gives the company breathing space",
        "The directors keep full control, free of oversight",
        "The business may be sold as a going concern for more"
      ],
      answer: 1,
      wrong: { 0: "The moratorium is a main reason: it holds off creditors while a rescue is tried.", 2: "A going-concern sale in administration usually fetches more than a break-up sale." },
      why: "In administration the administrator takes control and directors use their powers only with consent. The moratorium and a better sale price are the reasons to choose it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-05", o: "g1e", type: "mc", marks: 1, diff: 1,
      stem: "Who manages a company in administration?",
      options: ["The administrator", "The directors, as before", "A committee of members"],
      answer: 0,
      wrong: { 1: "Directors stay in office but cannot use management powers without the administrator's consent.", 2: "Members have no management role in administration." },
      why: "The administrator takes over the management of the company's affairs, business and property.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-06", o: "g1e", type: "match", marks: 1, diff: 1,
      stem: "Match each description to the procedure.",
      rows: ["Ends the company by selling its assets and dissolving it", "Aims first to keep the company alive"],
      cols: ["Administration", "Liquidation"],
      answer: [1, 0],
      why: "Liquidation ends a company's life; administration aims first at rescue.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-07", o: "g1e", type: "mc", marks: 2, diff: 2,
      stem: "In what order must an administrator pursue the aims of administration?",
      options: [
        "Pay secured creditors; rescue the company; better result for creditors",
        "Better result for creditors; rescue the company; pay secured creditors",
        "Rescue the company; pay secured creditors; better result for creditors",
        "Rescue the company; better result for creditors; pay secured creditors"
      ],
      answer: 3,
      wrong: { 0: "Paying secured creditors is the last aim, used only when the others cannot be achieved.", 1: "Rescue comes before a better result for the creditors.", 2: "A better result for creditors as a whole comes before paying secured creditors." },
      why: "The aims are a ladder: rescue first; if not reasonably practicable, a better result for the creditors as a whole; only then realising property for secured or preferential creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-08", o: "g1e", type: "mc", marks: 2, diff: 2,
      stem: "Fenella Ward is a director of Ormsby Tools Ltd, which has a full order book but a short-term cash crisis. Two suppliers threaten to petition for its winding up.\nWhich procedure best suits Ormsby?",
      options: [
        "A members' voluntary liquidation",
        "Administration",
        "A creditors' voluntary liquidation",
        "Waiting for the suppliers to petition"
      ],
      answer: 1,
      wrong: { 0: "An MVL needs a solvent company and would close the business.", 2: "A CVL would close a business that has a future.", 3: "A petition could lead to a winding-up order and the end of the company." },
      why: "Administration protects a viable business with a moratorium while the administrator tries to rescue it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-09", o: "g1e", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements:\n1. An administrator may pursue the third aim, realising property for secured or preferential creditors, only if the first two aims are not reasonably practicable.\n2. Even when pursuing the third aim, the administrator must not unnecessarily harm the interests of the creditors as a whole.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the creditors as a whole stay protected.", 1: "Statement 1 is also correct: the third aim is a last resort.", 3: "Both statements are correct." },
      why: "The third aim is a last resort, and even then the administrator must avoid needless harm to the creditors as a whole.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-10", o: "g1e", type: "match", marks: 2, diff: 2,
      stem: "Decide whether each statement about the purpose of administration is true or false.",
      rows: [
        "A sale of the business as a going concern usually fetches more than a break-up",
        "Administration protects the company from creditors' legal actions while it lasts",
        "A company in administration can never later be liquidated",
        "Administration is open only to solvent companies"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Going-concern sales and the moratorium are the main benefits. If rescue fails, liquidation may follow, and administration is for companies in difficulty, not solvent ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-11", o: "g1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are possible benefits of administration for a company's creditors?",
      options: [
        "They may recover more than in an immediate liquidation",
        "They can enforce their security freely during the administration",
        "Their debts are cancelled",
        "A rescued company may keep trading with them",
        "They take direct control of the company"
      ],
      answer: [0, 3],
      wrong: { 1: "The moratorium stops creditors enforcing security without consent.", 2: "Debts are not cancelled by administration.", 4: "The administrator, not the creditors, controls the company." },
      why: "A going-concern sale or rescue usually gives creditors more, and a surviving company remains a customer.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-12", o: "g1e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the aims of administration?",
      options: [
        "Rescuing the company as a going concern",
        "A better result for the creditors as a whole than a winding up",
        "Realising property to pay secured or preferential creditors",
        "Returning capital to the members ahead of creditors"
      ],
      answer: 3,
      wrong: { 0: "Rescue is the first aim.", 1: "A better result for the creditors as a whole is the second aim.", 2: "Paying secured or preferential creditors is the third aim." },
      why: "Members never rank ahead of creditors, and returning their capital is not an aim of administration.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-13", o: "g1e", type: "mc", marks: 2, diff: 2,
      stem: "The administrator of Drummond Ltd decides that the company cannot be saved, but that selling its business as a going concern will give the creditors more than a winding up.\nWhich aim is the administrator pursuing?",
      options: ["The first aim", "The second aim", "The third aim", "None of the statutory aims"],
      answer: 1,
      wrong: { 0: "The first aim is rescuing the company itself, which the administrator has ruled out.", 2: "The third aim is realising property only for secured or preferential creditors.", 3: "A better result for creditors as a whole is an aim of administration." },
      why: "When the company cannot be rescued, the administrator aims for a better result for the creditors as a whole, the second aim.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-14", o: "g1e", type: "match", marks: 2, diff: 2,
      stem: "Match each outcome to the aim of administration it achieves.",
      rows: [
        "The company is restructured and carries on trading",
        "The business is sold as a going concern, giving creditors more than a winding up",
        "Assets are sold only to pay the bank holding a charge, as nothing more is possible"
      ],
      cols: ["First aim", "Second aim", "Third aim"],
      answer: [0, 1, 2],
      why: "Survival of the company is rescue; a going-concern sale for creditors' benefit is the second aim; paying a secured creditor as the only option is the third.",
      rev: ['solve', 'fact']
    },

    // G1(e): appointment and moratorium
    {
      id: "g1f-01", o: "g1f", type: "mc", marks: 1, diff: 1,
      stem: "An administrator must be a qualified ________.\nWhich words correctly complete this sentence?",
      options: ["company secretary", "auditor of the company", "insolvency practitioner"],
      answer: 2,
      wrong: { 0: "A company secretary is an officer of the company, not someone qualified to act in insolvency.", 1: "The company's own auditor is not the person the law requires." },
      why: "Only a qualified insolvency practitioner may act as an administrator.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-02", o: "g1f", type: "mc", marks: 1, diff: 2,
      stem: "To appoint an administrator out of court, the holder of a qualifying floating charge must hold a charge over ________.\nWhich words correctly complete this sentence?",
      options: [
        "the whole or most of the company's property",
        "any single asset of the company",
        "the company's stock only"
      ],
      answer: 0,
      wrong: { 1: "A charge over one asset is not a qualifying floating charge.", 2: "A charge over the stock alone does not cover enough of the company's property." },
      why: "A qualifying floating charge covers the whole or substantially the whole of the company's property; its holder may then appoint an administrator by filing notice at court, without a hearing.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-03", o: "g1f", type: "mc", marks: 1, diff: 1,
      stem: "While a company is in administration, a ________ stops creditors enforcing their claims without consent.\nWhich word correctly completes this sentence?",
      options: ["poll", "moratorium", "petition"],
      answer: 1,
      wrong: { 0: "A poll is a way of voting at a meeting.", 2: "A petition starts a compulsory liquidation; it does not protect the company." },
      why: "The moratorium freezes enforcement and legal actions against the company while the administration lasts.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-04", o: "g1f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following may appoint an administrator out of court, by filing notice?",
      options: [
        "The holder of a qualifying floating charge",
        "An unsecured trade creditor",
        "A member holding 10% of the shares"
      ],
      answer: 0,
      wrong: { 1: "An unsecured creditor must apply to the court for an administration order.", 2: "A single member has no power to appoint; the company itself or its directors may." },
      why: "Out-of-court appointment is open to a qualifying floating charge holder and to the company or its directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-05", o: "g1f", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following may apply to the court for an administration order?",
      options: ["A customer who owes the company money", "A creditor of the company", "The company's auditor"],
      answer: 1,
      wrong: { 0: "A customer who owes the company money is its debtor, not its creditor.", 2: "An auditor has no standing to apply for administration." },
      why: "The company, its directors or one or more creditors may apply to the court.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-06", o: "g1f", type: "match", marks: 1, diff: 2,
      stem: "During administration, which of the following needs the consent of the administrator or the court?",
      rows: [
        "A supplier taking back goods held under hire purchase",
        "A bank enforcing its fixed charge",
        "The administrator selling stock in the ordinary course of business"
      ],
      cols: ["Needs consent", "Allowed without consent"],
      answer: [0, 0, 1],
      why: "The moratorium stops repossession and enforcement of security without consent. The administrator manages the business and may sell stock in the ordinary way.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-07", o: "g1f", type: "mc", marks: 2, diff: 2,
      stem: "Crestway Ltd is in administration. Lomond Ltd, a supplier, is owed $8,000 and wants to sue Crestway.\nWhat is the position?",
      options: [
        "Lomond may sue freely, as its claim is genuine",
        "Lomond must petition for a winding-up order instead",
        "Lomond needs the administrator's consent or the court's permission",
        "Lomond may take goods from Crestway's premises to cover its debt"
      ],
      answer: 2,
      wrong: { 0: "The moratorium stops legal proceedings, however genuine the claim.", 1: "Winding-up petitions are also frozen during administration.", 3: "Self-help would breach the moratorium and the law generally." },
      why: "During administration no legal proceedings may be started against the company without the administrator's consent or the court's permission.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-08", o: "g1f", type: "mc", marks: 2, diff: 2,
      stem: "Coldwell Ltd is likely to become unable to pay its debts, and its directors apply to the court for an administration order.\nWhat else must the court be satisfied of before it makes the order?",
      options: [
        "That the members have first passed a special resolution for it",
        "That the directors are willing to resign",
        "That creditors holding 75% of the debts agree to it",
        "That the order is reasonably likely to achieve its purpose"
      ],
      answer: 3,
      wrong: { 0: "The directors may apply themselves; no members' resolution is needed.", 1: "Directors stay in office in administration; their resignation is not a condition.", 2: "No creditors' vote is required for the court to make the order." },
      why: "The court must be satisfied both that the company is, or is likely to become, unable to pay its debts and that administration is reasonably likely to achieve its purpose.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-09", o: "g1f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. An administrative receiver in office must leave office when an administrator is appointed.\n2. Every director automatically loses office when an administrator is appointed.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: directors stay in office, though the administrator may remove them.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: an administrative receiver must vacate office." },
      why: "An administrator replaces any administrative receiver. Directors remain in office but need the administrator's consent to use management powers.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-10", o: "g1f", type: "match", marks: 2, diff: 2,
      stem: "Effects of administration: is each of the following statements true or false?",
      rows: [
        "Business documents must state that the company is in administration",
        "Employees are automatically dismissed when the administrator is appointed",
        "The company cannot be put into liquidation by its members while the moratorium lasts",
        "Directors may use their management powers only with the administrator's consent"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "The administration must be disclosed on business documents. Employees are not automatically dismissed. The moratorium stops a winding up, and directors need consent to use management powers.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-11", o: "g1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are effects of the moratorium in administration?",
      options: [
        "No security may be enforced without consent",
        "All the company's debts are written off",
        "No legal proceedings may be brought against the company without consent",
        "Creditors are paid in full immediately",
        "The members' shares are cancelled"
      ],
      answer: [0, 2],
      wrong: { 1: "The moratorium freezes claims; it does not cancel them.", 3: "Creditors are paid later, if at all, according to the proposals or the legal order.", 4: "Shares are not cancelled by administration." },
      why: "The moratorium stops creditors enforcing security and taking legal action without the administrator's consent or the court's permission.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-12", o: "g1f", type: "mc", marks: 2, diff: 2,
      stem: "Severn Bank holds a floating charge over the whole of Dunmore Ltd's property. Dunmore has failed to repay the loan on time.\nHow may Severn put Dunmore into administration?",
      options: [
        "Only by winning a court hearing",
        "By seizing all Dunmore's assets itself",
        "Only with the consent of Dunmore's members",
        "By appointing an administrator out of court"
      ],
      answer: 3,
      wrong: { 0: "A qualifying floating charge holder need not go through a hearing.", 1: "Seizing assets is not a route into administration.", 2: "The members' consent is not needed." },
      why: "A charge over the whole of the company's property is a qualifying floating charge, whose holder may appoint an administrator by filing notice at court.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-13", o: "g1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following may NOT appoint an administrator out of court?",
      options: [
        "The holder of a qualifying floating charge",
        "The company",
        "An unsecured creditor",
        "The company's directors"
      ],
      answer: 2,
      wrong: { 0: "A qualifying floating charge holder may appoint out of court.", 1: "The company may appoint out of court.", 3: "The directors may appoint out of court." },
      why: "An unsecured creditor must apply to the court for an administration order; out-of-court appointment is for qualifying floating charge holders and the company or its directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-14", o: "g1f", type: "match", marks: 2, diff: 2,
      stem: "How may each of the following put a company into administration?",
      rows: ["An unsecured creditor", "The holder of a qualifying floating charge", "The company's directors"],
      cols: ["Only by applying to the court", "May also appoint out of court"],
      answer: [0, 1, 1],
      why: "Unsecured creditors must apply to the court. A qualifying floating charge holder and the directors may appoint out of court by filing notice.",
      rev: ['solve', 'fact']
    },

    // G1(e): powers and duties of an administrator
    {
      id: "g1g-01", o: "g1g", type: "mc", marks: 1, diff: 1,
      stem: "An administrator acts as the company's ________, so contracts made bind the company.\nWhich word correctly completes this sentence?",
      options: ["agent", "employee", "shareholder"],
      answer: 0,
      wrong: { 1: "An administrator is not employed by the company.", 2: "An administrator need hold no shares and does not act as one." },
      why: "In exercising the powers, the administrator acts as the company's agent.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-02", o: "g1g", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following may an administrator do without the court's permission?",
      options: [
        "Remove a director and appoint a new one",
        "Sell fixed-charge property without the holder's consent",
        "Use fixed-charge proceeds to pay unsecured creditors"
      ],
      answer: 0,
      wrong: { 1: "Selling fixed-charge property without the holder's consent needs the court's permission.", 2: "The proceeds of fixed-charge property go to that charge holder." },
      why: "Among the administrator's powers is the power to remove any director and appoint new ones, so that the board cannot obstruct the administration.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-03", o: "g1g", type: "mc", marks: 1, diff: 2,
      stem: "An administrator must perform the functions as quickly and ________ as is reasonably practicable.\nWhich word correctly completes this sentence?",
      options: ["profitably for the members", "efficiently", "secretly"],
      answer: 1,
      wrong: { 0: "The duty is owed to the creditors as a whole, not to profit for the members.", 2: "An administrator reports to creditors and the court; secrecy is no part of the duty." },
      why: "The law requires an administrator to act as quickly and efficiently as is reasonably practicable.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-04", o: "g1g", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is a power of an administrator?",
      options: [
        "Calling a meeting of the members or creditors",
        "Cancelling the members' shares",
        "Changing the order in which creditors are paid"
      ],
      answer: 0,
      wrong: { 1: "An administrator manages the company but has no power to cancel its shares.", 2: "The order of payment is set by law; even floating-charge holders keep their priority over the proceeds." },
      why: "An administrator may call meetings of members or creditors and apply to the court for directions.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-05", o: "g1g", type: "mc", marks: 1, diff: 1,
      stem: "To whom does an administrator send proposals for achieving the purpose of administration, for approval?",
      options: ["The members only", "The creditors", "The directors"],
      answer: 1,
      wrong: { 0: "Members receive the proposals but do not approve them.", 2: "Directors do not approve the administrator's plan." },
      why: "The administrator's proposals go to the creditors, who decide whether to approve them.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-06", o: "g1g", type: "match", marks: 1, diff: 2,
      stem: "The charge holders do not consent. Can the administrator sell each of the following without the court's permission?",
      rows: ["Stock under a floating charge", "A machine under a fixed charge"],
      cols: ["Yes", "No"],
      answer: [0, 1],
      why: "Floating-charge property may be sold as if uncharged. Fixed-charge property needs the court's permission (or the charge holder's consent).",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-07", o: "g1g", type: "mc", marks: 2, diff: 3,
      stem: "The administrator of Calder Ltd wants to sell its warehouse, which is subject to Wexford Bank's fixed charge. Wexford objects.\nWhat is the position?",
      options: [
        "The administrator may sell it freely, as a power of management",
        "The warehouse can never be sold while Wexford objects",
        "Wexford may sell the warehouse itself despite the moratorium",
        "The court may permit the sale, the proceeds going to Wexford"
      ],
      answer: 3,
      wrong: { 0: "Fixed-charge property cannot be sold without the court's permission or the holder's consent.", 1: "The court may authorise the sale over the charge holder's objection.", 2: "The moratorium stops Wexford enforcing its security without consent." },
      why: "If the court thinks the sale will help achieve the purpose of administration, it may authorise it, and the net proceeds go towards the secured debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-08", o: "g1g", type: "mc", marks: 2, diff: 2,
      stem: "An administrator sells stock that was subject to a floating charge held by Merrow Bank.\nWhat happens to Merrow's position?",
      options: [
        "It loses its security altogether",
        "It must apply to the court to reclaim the stock",
        "Its priority moves to the sale proceeds",
        "It becomes a preferential creditor"
      ],
      answer: 2,
      wrong: { 0: "The security is not lost; it moves to the proceeds.", 1: "The buyer keeps the stock; the bank's rights are over the money instead.", 3: "Preferential status belongs mainly to employees' claims, not to charge holders." },
      why: "Where floating-charge property is sold, the holder keeps the same priority over the property that now represents it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-09", o: "g1g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. On appointment, an administrator must take custody or control of all the company's property.\n2. An administrator may ignore the proposals the creditors have approved whenever the members ask.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the administrator manages in line with the approved proposals, not the members' wishes.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: taking control of the property is a duty." },
      why: "An administrator must take control of the company's property and then manage the company in line with the proposals the creditors approved.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-10", o: "g1g", type: "match", marks: 2, diff: 2,
      stem: "The administrator's role: is each of the following statements true or false?",
      rows: [
        "The administrator may require the officers to give a statement of the company's affairs",
        "The administrator may apply to the court for directions",
        "A creditor whose interests are unfairly harmed by the administrator may apply to the court",
        "The administrator is personally liable for all the company's existing debts"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "The administrator can demand a statement of affairs and ask the court for directions, and creditors can challenge unfair harm in court. As the company's agent, the administrator is not liable for its existing debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-11", o: "g1g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are duties of an administrator?",
      options: [
        "To act in the interests of the directors",
        "To act in the interests of the creditors as a whole",
        "To pay the members before the creditors",
        "To take custody or control of all the company's property",
        "To keep the company trading at any cost"
      ],
      answer: [1, 3],
      wrong: { 0: "The duty is owed to the creditors as a whole, not to the directors.", 2: "Members never rank ahead of creditors.", 4: "The administrator pursues the aims in order; trading at any cost could harm creditors." },
      why: "An administrator must act for the creditors as a whole and take control of the company's property.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-12", o: "g1g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a power of an administrator?",
      options: [
        "Carrying on the company's business",
        "Bringing legal proceedings in the company's name",
        "Making the members personally liable for the company's debts",
        "Borrowing money for the company"
      ],
      answer: 2,
      wrong: { 0: "Carrying on the business is a central power of management.", 1: "The administrator may bring and defend proceedings for the company.", 3: "The administrator may raise money for the company." },
      why: "Members of a limited company are not liable for its debts, and an administrator cannot change that. The other powers are part of managing the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-13", o: "g1g", type: "mc", marks: 2, diff: 3,
      stem: "The creditors of Ashby Foods Ltd reject the administrator's proposals.\nWhat follows?",
      options: [
        "The proposals take effect anyway, without approval",
        "The creditors take over and appoint new directors",
        "The company is dissolved at once, with no liquidation",
        "The court may end the administrator's appointment"
      ],
      answer: 3,
      wrong: { 0: "Proposals bind only once the creditors approve them.", 1: "Creditors have no power to appoint directors.", 2: "Dissolution needs its own procedure; it does not follow at once." },
      why: "If the creditors do not approve the proposals, the administrator reports to the court, which may end the appointment or make any other order it thinks fit.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-14", o: "g1g", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a power or a duty of an administrator?",
      rows: [
        "Acting in the interests of the creditors as a whole",
        "Removing a director",
        "Taking control of the company's property",
        "Selling stock in the ordinary course of business"
      ],
      cols: ["Power", "Duty"],
      answer: [1, 0, 1, 0],
      why: "The administrator must act for the creditors as a whole and take control of the property; removing directors and selling stock are things the administrator may do.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-15", o: "g1a", type: "mc", marks: 1, diff: 1,
      stem: "A members' voluntary liquidation commences ________.\nWhich words correctly complete this sentence?",
      options: [
        "when the declaration of solvency is made",
        "when the resolution to wind up is passed",
        "when the liquidator files notice at court"
      ],
      answer: 1,
      wrong: { 0: "The declaration comes first, within the five weeks before the resolution, but it does not start the winding up.", 2: "No court filing starts a voluntary liquidation." },
      why: "Under the Insolvency Act 1986 s.86, a voluntary winding up commences when the resolution to wind up is passed.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-16", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "Bracken Hollow Ltd, which can pay all its debts, is to be wound up in a members' voluntary liquidation.\nWhich of the following is NOT a requirement?",
      options: [
        "A declaration of solvency made within the five weeks before the resolution",
        "A special resolution of the members to wind up",
        "A decision of the creditors choosing the liquidator",
        "A copy of the resolution sent to the Registrar within 15 days"
      ],
      answer: 2,
      wrong: { 0: "The directors' declaration of solvency, made within the five weeks before the resolution, is what makes the liquidation an MVL.", 1: "A voluntary winding up starts with the members' special resolution.", 3: "The resolution must reach the Registrar of Companies within 15 days." },
      why: "In an MVL the creditors will be paid in full, so the members, not the creditors, appoint the liquidator. A creditors' decision on the liquidator belongs to a CVL.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-15", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a creditors' voluntary liquidation:\n1. It commences when the members pass the resolution to wind up.\n2. If the members and the creditors nominate different liquidators, the members' nominee takes office unless the court orders otherwise.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the creditors' nominee normally becomes liquidator.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: a voluntary winding up starts with the resolution." },
      why: "A voluntary winding up commences with the members' resolution (s.86). Where the nominations differ, the creditors' choice prevails (s.100), though a member or creditor may apply to the court.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-15", o: "g1c", type: "mc", marks: 1, diff: 2,
      stem: "A creditor can use an unpaid statutory demand to show that a company cannot pay its debts only if the company owes it more than ________.\nWhich figure correctly completes this sentence?",
      options: ["£700", "£750", "£5,000"],
      answer: 1,
      wrong: { 0: "£700 is a close but wrong figure; the Insolvency Act 1986 s.123 sets £750.", 2: "£5,000 is the minimum for a bankruptcy petition against an individual, not for a company." },
      why: "Under the Insolvency Act 1986 s.123, a company owing a creditor more than £750 is deemed unable to pay its debts if a statutory demand is left unpaid, unsecured and uncompromised for three weeks.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-16", o: "g1c", type: "mc", marks: 2, diff: 2,
      stem: "On 2 June, Ormond Fabrics Ltd, which is owed £1,200 by Kestle Ltd, serves a statutory demand at Kestle's registered office. Kestle neither pays nor disputes the debt.\nFrom when can Ormond rely on the demand to show that Kestle cannot pay its debts?",
      options: [
        "After 9 June, one week after service",
        "After 16 June, two weeks after service",
        "After 23 June, three weeks after service",
        "After 2 July, one month after service"
      ],
      answer: 2,
      wrong: { 0: "One week is too short; the law gives the company three weeks to pay.", 1: "Two weeks is too short; the period is three weeks.", 3: "One month is longer than the law requires." },
      why: "The debt is more than £750, and under the Insolvency Act 1986 s.123 the company is deemed unable to pay once three weeks pass without payment: 2 June plus 21 days is 23 June.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-17", o: "g1c", type: "mc", marks: 2, diff: 2,
      stem: "Under the Insolvency Act 1986 s.122, which of the following is NOT a ground on which the court may wind up a company?",
      options: [
        "The company has resolved by special resolution to be wound up by the court",
        "The company has not started business within a year of its incorporation",
        "The company has made a loss in each of its last two financial years",
        "The court thinks it just and equitable that the company be wound up"
      ],
      answer: 2,
      wrong: { 0: "A special resolution to be wound up by the court is a ground in s.122(1).", 1: "Not starting business within a year of incorporation is a ground in s.122(1).", 3: "The just and equitable ground is in s.122(1)(g)." },
      why: "Losses alone are not a ground. A loss-making company may still pay its debts; the court acts on the grounds in s.122(1), such as inability to pay debts or the just and equitable ground.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-18", o: "g1c", type: "mc", marks: 1, diff: 2,
      stem: "Who may present a petition to wind up a company in the public interest?",
      options: ["The Registrar of Companies", "The Secretary of State", "The company's auditor"],
      answer: 1,
      wrong: { 0: "The Registrar keeps the register and can strike off defunct companies, but the public-interest petition belongs to the Secretary of State.", 2: "An auditor is not among those who may petition." },
      why: "Under the Insolvency Act 1986 s.124A, the Secretary of State may petition where it is expedient in the public interest, for example after an investigation.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-19", o: "g1c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about the compulsory winding up of Kelderby Ltd:\n1. A creditor owed £600 may serve a statutory demand that, if unpaid for three weeks, is enough to show Kelderby cannot pay its debts.\n2. When the winding-up order is made, the Official Receiver becomes liquidator until another is appointed.\n3. The winding-up order acts as notice of dismissal to Kelderby's employees.\nWhich statements are correct?",
      options: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"],
      answer: 2,
      wrong: { 0: "Statement 1 is wrong: the debt must be more than £750; statement 3 is also correct.", 1: "Statement 1 is wrong: £600 is below the £750 the law sets.", 3: "Statement 1 is wrong, so not all three are correct." },
      why: "A statutory demand shows inability to pay only for a debt of more than £750 (s.123). On the order, the Official Receiver becomes liquidator (s.136), and the order dismisses the employees.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-20", o: "g1c", type: "match", marks: 2, diff: 2,
      stem: "Match each set of facts to the ground in the Insolvency Act 1986 s.122(1) it best fits.",
      rows: [
        "A member of a quasi-partnership is shut out of management",
        "A creditor owed £8,000 has had a statutory demand unpaid for a month",
        "The company has not traded at all for 14 months"
      ],
      cols: ["Unable to pay its debts", "Just and equitable", "Business suspended for a whole year"],
      answer: [1, 0, 2],
      why: "Exclusion from a quasi-partnership fits the just and equitable ground (Ebrahimi v Westbourne Galleries). An unpaid statutory demand for over £750 shows inability to pay. Not trading for over a year is suspension of business.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1e-15", o: "g1e", type: "mc", marks: 1, diff: 2,
      stem: "Unless it is extended, an administration ends automatically after ________.\nWhich words correctly complete this sentence?",
      options: ["six months", "one year", "three years"],
      answer: 1,
      wrong: { 0: "Six months is too short; the law sets one year.", 2: "Three years is not the automatic term; longer needs an extension." },
      why: "Under the Insolvency Act 1986 Schedule B1, an administrator's appointment ends automatically one year after it took effect, unless the court extends it or the creditors consent to an extension.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1f-15", o: "g1f", type: "mc", marks: 2, diff: 2,
      stem: "Corbridge Engineering Ltd has just entered administration.\nWhich of the following is NOT an effect of the moratorium?",
      options: [
        "A creditor cannot enforce its security without consent or permission",
        "A supplier cannot repossess goods on hire purchase without consent or permission",
        "A creditor cannot start legal proceedings without consent or permission",
        "Every employment contract with Corbridge ends automatically"
      ],
      answer: 3,
      wrong: { 0: "Enforcing security needs the administrator's consent or the court's permission.", 1: "Repossessing hire-purchase goods needs the administrator's consent or the court's permission.", 2: "Starting legal proceedings needs the administrator's consent or the court's permission." },
      why: "The moratorium stops creditors acting against the company. Employees are not dismissed by administration; the administrator decides whom to keep while the business trades on.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-15", o: "g1g", type: "mc", marks: 1, diff: 2,
      stem: "An administrator must send proposals for achieving the purpose of administration to the creditors within ________ of the company entering administration.\nWhich words correctly complete this sentence?",
      options: ["eight weeks", "14 days", "six months"],
      answer: 0,
      wrong: { 1: "14 days is far shorter than the period the law allows.", 2: "Six months is too long; the creditors must see proposals within eight weeks." },
      why: "Under the Insolvency Act 1986 Schedule B1, the administrator sends the proposals as soon as reasonably practicable and in any event within eight weeks of the company entering administration.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1g-16", o: "g1g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a duty of an administrator?",
      options: [
        "Acting in the interests of the company's creditors as a whole",
        "Taking custody or control of all the company's property",
        "Sending proposals to the creditors within eight weeks",
        "Making sure every unsecured creditor is paid in full"
      ],
      answer: 3,
      wrong: { 0: "The administrator must act in the interests of the creditors as a whole.", 1: "Taking custody or control of the company's property is a duty on appointment.", 2: "Proposals must reach the creditors within eight weeks of the company entering administration." },
      why: "An administrator pursues the purpose of administration for the creditors as a whole; there is no duty to pay every unsecured creditor in full, which may be impossible.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "g1a-17", o: "g1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about a members' voluntary liquidation true or false?",
      rows: [
        "It is used for a company that cannot pay its debts",
        "The declaration of solvency is made by the company's auditor",
        "The creditors appoint the liquidator",
        "The declaration of solvency may cover a period of up to three years"
      ],
      cols: ["True","False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. A members' voluntary liquidation is for a solvent company; the directors declare that its debts will be paid in full within at most 12 months; and the members appoint the liquidator.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-21", o: "g1c", type: "mc", marks: 1, diff: 2,
      stem: "A creditor presented a petition to wind up Yarrow Ltd on 4 April. The court heard the petition on 30 May and made a winding-up order, and the Official Receiver became liquidator that day. Yarrow's statement of affairs was delivered in June. From which date is the winding up treated as having started?",
      options: [
        "30 May, when the order was made",
        "4 April, when the petition was presented",
        "30 May, when the Official Receiver took office"
      ],
      answer: 1,
      wrong: { 0: "The order is made later, but the winding up is dated back to the petition.", 2: "The Official Receiver takes office on the order, which is not when the winding up is treated as starting." },
      why: "Under the Insolvency Act 1986 s.129 a compulsory winding up is treated as starting when the petition was presented, not when the order was made.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1c-22", o: "g1c", type: "mc", marks: 2, diff: 3,
      stem: "On 3 September a supplier presented a petition to wind up Brackwater Ltd. On 15 September Brackwater's directors sold a delivery van for its full market value. On 20 October the court made a winding-up order. The court has not approved the van sale. Which statement about the van sale is correct?",
      options: [
        "It is valid, as it came before the winding-up order",
        "It is valid, as the van was sold for its full value",
        "It is void unless the court approves it, as it came after the court's order",
        "It is void unless the court approves it, as it came after the petition"
      ],
      answer: 3,
      wrong: { 0: "The winding up dates back to the petition, so the sale falls inside it.", 1: "Full value may persuade the court to approve the sale, but without approval it is void.", 2: "The sale came before the order; what matters is that it came after the petition." },
      why: "A compulsory winding up starts at the petition (s.129), and any disposition of the company's property after that is void unless the court orders otherwise (s.127).",
      rev: ['solve', 'fact']
    },
    {
      id: "g1d-16", o: "g1d", type: "mr", marks: 2, diff: 2,
      stem: "In a compulsory liquidation, which TWO of the following are paid before the holder of a floating charge, out of the assets the charge covers?",
      options: [
        "The costs of the liquidation",
        "Members holding preference shares",
        "Preferential creditors, such as employees for wages up to the legal limit",
        "Members holding ordinary shares"
      ],
      answer: [0, 2],
      wrong: { 1: "Members, preference holders included, are paid only after every creditor.", 3: "Ordinary shareholders come last of all." },
      why: "Out of floating charge assets, the costs of the liquidation and the preferential debts are paid before the floating charge holder. Members come after all creditors.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-g1-01", area: "g", o: ["g1b", "g1d"],
      scenario: "Thorncliffe Press Ltd, a printing firm, cannot pay its debts. Its directors cannot say that it will pay them within 12 months, and its members are thinking of winding it up themselves. Aldwych Bank holds a fixed charge over the printing press and a floating charge over the stock. The staff are owed two weeks' wages, trade suppliers are owed for paper and ink, and there will be costs of the liquidation. No share of the floating-charge assets is kept back for unsecured creditors.",
      items: [
        {
          id: "mtq-g1-01-1", type: "mc", marks: 2, diff: 2,
          stem: "Which procedure can the members start themselves?",
          options: [
            "A members' voluntary liquidation",
            "A creditors' voluntary liquidation",
            "A compulsory liquidation, by their own resolution alone"
          ],
          answer: 1,
          wrong: { 0: "An MVL needs a declaration of solvency, which the directors cannot make.", 2: "A compulsory liquidation needs a court order on a petition, not just a resolution." },
          why: "The members can pass a special resolution to wind up an insolvent company, which starts a creditors' voluntary liquidation.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g1-01-2", type: "match", marks: 2, diff: 2,
          stem: "After the bank has taken the proceeds of the press, in what order are these paid from the other assets?",
          rows: ["Trade suppliers", "Staff's unpaid wages", "Aldwych Bank under its floating charge", "Costs of the liquidation"],
          cols: ["First", "Second", "Third", "Fourth"],
          answer: [3, 1, 2, 0],
          why: "The costs of the liquidation come first, then preferential wages, then the floating charge holder, then unsecured trade suppliers.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g1-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements are correct?",
          options: [
            "Aldwych Bank is paid from the sale of the press ahead of the staff",
            "The suppliers are paid before the staff because their debts are larger",
            "The members receive nothing until every creditor is paid in full",
            "The creditors have no say in choosing the liquidator",
            "The directors keep their powers to run the business"
          ],
          answer: [0, 2],
          wrong: { 1: "Preferential wages rank above unsecured suppliers, whatever the size of the debts.", 3: "In a CVL the creditors' choice of liquidator normally prevails.", 4: "The liquidator takes over and the directors' powers end." },
          why: "A fixed charge holder takes the proceeds of its asset first, and members come last, after every creditor.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-g1-02", area: "g", o: ["g1c"],
      scenario: "Fernhallow Joinery Ltd owes Larchgate Timber Ltd £2,400 for timber. On 1 March Larchgate serves a statutory demand at Fernhallow's registered office. By 29 March nothing has been paid, secured or agreed, and Fernhallow does not dispute the debt. Larchgate presents a winding-up petition on 4 April. On 12 April Fernhallow's only director, Rhys Calloway, sells the company's delivery van to his cousin. The court makes a winding-up order on 9 May.",
      items: [
        {
          id: "mtq-g1-02-1", type: "match", marks: 4, diff: 2,
          stem: "Is each of the following statements true or false?",
          rows: [
            "Fernhallow is deemed unable to pay its debts under the Insolvency Act 1986 s.123",
            "Fernhallow's winding up commenced on 9 May, when the order was made",
            "The sale of the van to Rhys's cousin is void unless the court orders otherwise",
            "The demand would have had the same effect had the debt been only £700"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "A debt over £750 left unpaid for three weeks after a statutory demand shows inability to pay (s.123). A compulsory winding up commences at the petition, 4 April (s.129), so the later sale is void unless the court validates it (s.127). £700 is below the £750 the law sets.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g1-02-2", type: "mc", marks: 2, diff: 2,
          stem: "Who becomes Fernhallow's liquidator when the winding-up order is made, until another is appointed?",
          options: [
            "Larchgate Timber Ltd, as petitioning creditor",
            "The Official Receiver",
            "Rhys Calloway, as sole director",
            "The Registrar of Companies"
          ],
          answer: 1,
          wrong: { 0: "A creditor may petition but does not itself become liquidator.", 2: "The directors' powers end on the order; a director does not run the liquidation.", 3: "The Registrar keeps the register of companies and has no role as liquidator." },
          why: "Under the Insolvency Act 1986 s.136, on a winding-up order the Official Receiver becomes liquidator and stays so until another person is appointed.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-g1-03", area: "g", o: ["g1c"],
      scenario: "Zephyr Logistics Ltd owes £18,000 to Abernethy Fuels Ltd for diesel. On 2 February Abernethy served a statutory demand for the debt at Zephyr's registered office; Zephyr neither paid nor disputed it. On 1 March Abernethy presented a petition to wind Zephyr up. On 8 March Zephyr's directors paid £6,000 to Carrick Tyres, a supplier owned by one of them, and sold a forklift to a friend for £2,000, about a fifth of its value. The court has not been asked to approve either. The court heard the petition on 12 April and made a winding-up order. Zephyr has 40 employees. Its only member, Dalziel Holdings Ltd, wants to know what follows.",
      items: [
        {
          id: "mtq-g1-03-1", type: "mc", marks: 2, diff: 2,
          stem: "On what ground could the court wind Zephyr up?",
          options: [
            "Inability to pay its debts, as a demand for over £750 went unpaid for three weeks",
            "Inability to pay its debts, as a demand for over £750 went unpaid for 14 days",
            "Just and equitable, as the directors acted against the member's interests",
            "Inability to pay its debts, as any unpaid debt of more than £5,000 is enough on its own"
          ],
          answer: 0,
          wrong: { 1: "The demand must stay unpaid for three weeks, not 14 days; here it was unpaid for 27 days.", 2: "Nothing suggests a just and equitable ground; Abernethy is an unpaid creditor.", 3: "An unpaid debt alone is not enough; the statutory demand and three weeks are what prove inability to pay." },
          why: "Under the Insolvency Act 1986 s.123 a company is deemed unable to pay its debts if a statutory demand for more than £750 stays unpaid for three weeks, a ground under s.122(1)(f).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g1-03-2", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements true or false?",
          rows: [
            "Zephyr's winding up is treated as starting on 1 March",
            "The forklift sale is void unless the court approves it",
            "The Official Receiver becomes Zephyr's liquidator when the order is made",
            "Zephyr's employees are treated as dismissed from 1 March"
          ],
          cols: ["True","False"],
          answer: [0, 0, 0, 1],
          why: "The winding up dates back to the petition (s.129), so later dispositions are void without the court's approval (s.127). The Official Receiver becomes liquidator on the order, and the order, not the petition, acts as notice of dismissal.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g1-03-3", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO further statements are correct?",
          options: [
            "Once the order is made, no action against Zephyr may be started or continued without the court's permission",
            "The payment to Carrick Tyres is valid, as it was made before the order",
            "Between the petition and the hearing, the court could have appointed a provisional liquidator",
            "Abernethy will be paid ahead of any holder of a fixed charge",
            "Abernethy needed Dalziel's consent to present the petition"
          ],
          answer: [0, 2],
          wrong: { 1: "The payment came after the petition, so it is void unless the court approves it.", 3: "Fixed charge holders are paid from their assets first; Abernethy is an unsecured creditor.", 4: "A creditor petitions in its own right; no member's consent is needed." },
          why: "After a winding-up order, actions against the company need the court's permission, and between petition and order the court may appoint a provisional liquidator to protect the assets.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
