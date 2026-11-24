// ACCA LW part A2: International trade and conflict of laws. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).a2 = {
  lessons: {
    a2a: {
      cap: "Whose law applies?",
      tldr: "A cross-border deal raises three questions: which court hears a dispute, which law governs it, and can a judgment be enforced abroad.",
      icon: "globe",
      points: [
        { h: "The problem", t: "Each country has its **own law**. A contract between parties in different countries is linked to more than one legal system, and those systems may give **different answers** to the same question." },
        { h: "Conflict of laws", t: "Also called **private international law**: the rules a court uses to decide **jurisdiction** (may it hear the case?), the **applicable law** (whose law governs?) and the **recognition and enforcement** of foreign judgments. They are national law, though some are harmonised." },
        { h: "Parties may choose", t: "Parties can usually pick the governing law in a **choice of law clause** and the forum in a **jurisdiction clause** or an **arbitration clause**. Courts generally respect such choices." },
        { h: "When nothing is chosen", t: "The court applies its own conflict rules, which usually look for the country **most closely connected** with the contract. The answer may be hard to predict." },
        { h: "Risks without rules", t: "Uncertainty, the **cost** of foreign advice, **forum shopping**, cases in two countries with **conflicting judgments**, and judgments that cannot be enforced where the loser's assets are." },
        { h: "International answers", t: "**Uniform laws** such as the CISG, conventions harmonising conflict rules, standard terms such as **Incoterms**, and **arbitration**, whose awards are enforceable widely under the **New York Convention** of 1958." }
      ],
      visual: {
        kind: "flow", title: "A cross-border dispute",
        steps: [
          { h: "Dispute arises", t: "Parties in different countries disagree" },
          { h: "Which court?", t: "Jurisdiction: a chosen court or tribunal, or conflict rules" },
          { h: "Which law?", t: "Applicable law: the parties' choice, or the closest connection" },
          { h: "Decision", t: "A judgment from a court, or an arbitral award" },
          { h: "Enforcement", t: "Recognised and enforced where the loser's assets are" }
        ]
      },
      terms: [
        { t: "Conflict of laws", d: "The rules a court uses in cross-border cases to decide jurisdiction, the applicable law and the effect of foreign judgments; also called private international law." },
        { t: "Jurisdiction", d: "A court's power to hear and decide a case." },
        { t: "Applicable law", d: "The country's law that governs the parties' rights and duties under a contract." },
        { t: "Choice of law clause", d: "A contract term stating which country's law governs the contract." },
        { t: "Jurisdiction clause", d: "A contract term stating which country's courts will hear disputes." },
        { t: "Forum shopping", d: "Choosing to sue in the country whose courts are expected to give the most favourable result." },
        { t: "Arbitration", d: "Settling a dispute privately before arbitrators chosen under the parties' agreement, whose award binds the parties." }
      ],
      example: {
        scenario: "Ottoline Textiles, in country A, sells fabric to Brightwell Garments, in country B. The contract says nothing about which law applies or where disputes go. The fabric arrives faulty and Brightwell refuses to pay.",
        steps: [
          "Spot the issue: the parties are in different countries, so more than one legal system is connected.",
          "Jurisdiction: either side might sue at home, and each court decides under its own rules whether it can hear the case.",
          "Applicable law: with no choice made, each court uses its own conflict rules, which may point to different laws.",
          "Enforcement: if Ottoline wins in A but Brightwell's assets are in B, the judgment must be recognised in B before it can be enforced there.",
          "Prevention: a choice of law clause and a jurisdiction or arbitration clause would have settled these questions in advance."
        ],
        answer: "Silence on law and forum leaves both parties exposed to uncertainty, cost and possibly conflicting results."
      },
      traps: [
        { wrong: "International contracts are governed by 'international law'.", right: "A contract is governed by a national law, unless a uniform law such as the CISG applies." },
        { wrong: "A judgment can be enforced anywhere.", right: "It must usually be recognised by the courts of the country where enforcement is sought." },
        { wrong: "Choosing a court settles the governing law.", right: "Jurisdiction and applicable law are separate questions; a contract should answer both." },
        { wrong: "Conflict rules are the same everywhere.", right: "They are national law and differ unless a convention or regional instrument harmonises them." }
      ],
      check: {
        q: "What does a choice of law clause decide?",
        options: ["Which country's law governs the contract", "Which court hears a dispute", "The price of the goods"],
        answer: 0,
        why: "A choice of law clause names the governing law; which court hears a dispute is set by a jurisdiction clause."
      }
    },
    a2b: {
      cap: "Treaties and models",
      tldr: "Treaties and conventions bind the states that consent to them; a model law is a template a state may copy into its own law, with changes.",
      icon: "handshake",
      points: [
        { h: "Treaty", t: "A **binding agreement between states** (or international organisations) under international law. It may be **bilateral** (two states) or **multilateral**. The **Vienna Convention on the Law of Treaties** (1969) sets general rules for treaties." },
        { h: "Convention", t: "Usually a **multilateral treaty** on one subject, often drafted within an international organisation and open for many states to join, such as the **CISG** on international sales of goods." },
        { h: "How a state is bound", t: "A state usually **signs** and then **ratifies**, or later **accedes**, to give its consent. A convention **binds only its parties**, and comes **into force** once the number of states it requires have joined." },
        { h: "Effect at home", t: "In many states a convention affects businesses only once **national law** gives it effect; in others a ratified treaty applies directly. Either way, the duty under international law falls on the **state**." },
        { h: "Reservations", t: "Where a convention allows, a state joining it may make a **reservation**, excluding or changing the effect of certain provisions for itself." },
        { h: "Model law", t: "A **template text**, often from **UNCITRAL**, that states may adopt by passing their **own law**, changed as they wish. It binds no one by itself and needs no ratification." },
        { h: "Trade-offs", t: "A convention gives **more uniformity** but is slow to agree and hard to change. A model law is **flexible** and quick to adopt, but leaves **less uniformity** between states." }
      ],
      visual: {
        kind: "compare", title: "Convention or model law",
        cols: ["Convention", "Model law"],
        rows: [
          { h: "Binding?", cells: ["Yes, on states that ratify or accede", "No, until a state enacts it"] },
          { h: "How taken up", cells: ["Signature, then ratification or accession", "A state passes its own law"] },
          { h: "Can a state change it?", cells: ["Only by permitted reservations", "Yes, freely"] },
          { h: "Uniformity", cells: ["High", "Lower"] },
          { h: "Example", cells: ["CISG (1980)", "Model Law on International Commercial Arbitration"] }
        ]
      },
      terms: [
        { t: "Treaty", d: "A binding agreement between states, or international organisations, governed by international law." },
        { t: "Convention", d: "A multilateral treaty on a particular subject, open for many states to join." },
        { t: "Ratification", d: "The act by which a state that has signed a treaty gives its final consent to be bound." },
        { t: "Accession", d: "Joining a treaty that a state did not sign when it was open for signature." },
        { t: "Reservation", d: "A statement by a state joining a treaty that excludes or changes the effect of certain provisions for that state." },
        { t: "Model law", d: "A template law drafted for states to adopt into their own legal systems, with any changes they choose." },
        { t: "Harmonisation", d: "Bringing the laws of different states closer together so that they give similar results." }
      ],
      example: {
        scenario: "Lorvania wants to attract foreign trade. Its ministers want a modern arbitration law that fits its courts, and uniform rules for international sales of goods.",
        steps: [
          "Arbitration: Lorvania can adopt the UNCITRAL Model Law on International Commercial Arbitration by passing its own statute, adjusting details for its courts.",
          "Effect: the new statute binds as Lorvanian law; no other state's consent is needed.",
          "Sales: to use the CISG, Lorvania must become a party, by ratification or accession.",
          "Effect: Lorvania is then bound under international law, and may need national law to give the CISG effect at home.",
          "Limits: Lorvania may make only the reservations the CISG permits, so its sales rules stay largely the same as other parties'."
        ],
        answer: "The model law gives a quick, flexible fix; the convention gives rules shared with every other party state."
      },
      traps: [
        { wrong: "Signing alone fully binds a state.", right: "A state usually consents to be bound by ratification or accession after signing." },
        { wrong: "A model law binds the states that helped draft it.", right: "It binds no state until enacted, and then only as that state's own law." },
        { wrong: "A UN convention binds every UN member.", right: "It binds only the states that have become parties to it." },
        { wrong: "Companies sign trade conventions.", right: "States are the parties; businesses are affected through the law of those states." }
      ],
      check: {
        q: "Who are the parties to a treaty?",
        options: ["States or international organisations", "Companies trading abroad", "Individual traders"],
        answer: 0,
        why: "Treaties are agreements governed by international law between states, and sometimes international organisations."
      }
    },
    a2c: {
      cap: "UN, WTO and OECD",
      tldr: "The UN lays legal groundwork for trade, the WTO sets and enforces binding trade rules, and the OECD shapes policy through guidance.",
      icon: "globe",
      points: [
        { h: "The United Nations", t: "Founded in **1945** to keep peace and promote cooperation, including on economic matters. Its General Assembly set up **UNCTAD** (1964) to help developing countries gain from trade and **UNCITRAL** (1966) to harmonise trade law." },
        { h: "The WTO", t: "Founded in **1995**, taking over from the **GATT** of 1947. It is the global body for **rules of trade between nations**, set in agreements its members negotiate and accept." },
        { h: "WTO agreements", t: "**GATT** covers trade in goods, **GATS** trade in services, **TRIPS** intellectual property. Members bind themselves to **tariff ceilings** and other commitments." },
        { h: "Non-discrimination", t: "**Most-favoured-nation**: an advantage given to one member must go to all members, with exceptions such as **free trade areas**. **National treatment**: imports, once inside, are treated no worse than local goods." },
        { h: "WTO disputes", t: "A member that thinks another is breaking WTO rules can bring a case; **panels** rule and the **Dispute Settlement Body** adopts the rulings. A member that does not comply may face **suspended concessions** by the winner." },
        { h: "How the WTO decides", t: "The **Ministerial Conference** is its top body; decisions are usually taken by **consensus**. It also reviews members' trade policies and runs negotiations to lower barriers." },
        { h: "The OECD", t: "Founded in **1961** from the OEEC, which ran post-war recovery aid in Europe. Its members, mostly high-income countries, use it as a **forum** for research, data, peer review and shared standards." },
        { h: "OECD instruments", t: "Mostly **soft law**: the **Guidelines for Multinational Enterprises**, the **Principles of Corporate Governance** and the **Model Tax Convention**. The **Anti-Bribery Convention** binds the states that join it." }
      ],
      visual: {
        kind: "compare", title: "Three bodies shaping trade",
        cols: ["UN", "WTO", "OECD"],
        rows: [
          { h: "Founded", cells: ["1945", "1995 (GATT from 1947)", "1961 (from the OEEC)"] },
          { h: "Main aim", cells: ["Peace and cooperation, including trade", "Open, rule-based trade between members", "Better economic policy among members"] },
          { h: "How it acts", cells: ["Bodies such as UNCITRAL and UNCTAD", "Agreements, negotiations, dispute settlement", "Research, peer review, guidelines"] },
          { h: "Binding force", cells: ["Through conventions states ratify", "Agreements bind members; rulings enforced", "Mostly recommendations; some conventions"] }
        ]
      },
      terms: [
        { t: "World Trade Organization (WTO)", d: "The international body, founded in 1995, that sets and enforces rules of trade between its member states." },
        { t: "Most-favoured-nation treatment", d: "The WTO rule that a trade advantage given to one member must be given to all members." },
        { t: "National treatment", d: "The WTO rule that imported goods and services, once in the market, are treated no less favourably than local ones." },
        { t: "Tariff", d: "A tax charged on imported goods." },
        { t: "Dispute settlement", d: "The WTO process by which members bring complaints that others have broken WTO rules and panels rule on them." },
        { t: "OECD", d: "The Organisation for Economic Co-operation and Development, a forum of mostly high-income countries that shares research and sets policy standards." },
        { t: "Soft law", d: "Guidelines and principles that are not legally binding but influence how states and businesses behave." },
        { t: "UNCTAD", d: "The UN Conference on Trade and Development, which helps developing countries benefit from trade." }
      ],
      example: {
        scenario: "Zarnia and Bellmoor are both WTO members. Zarnia raises its tariff on steel from Bellmoor to 30%, while steel from all other members still faces 5%. No free trade agreement is involved.",
        steps: [
          "Identify the rule: most-favoured-nation treatment requires Zarnia to give all members the same tariff treatment.",
          "Apply it: Bellmoor's steel faces a higher tariff than other members' steel, with no exception that applies.",
          "Remedy: Bellmoor's government can bring a complaint through WTO dispute settlement.",
          "Ruling: a panel decides; if Zarnia is found in breach it should bring its tariff into line.",
          "Non-compliance: if Zarnia does not comply, Bellmoor may be authorised to suspend concessions towards Zarnia."
        ],
        answer: "Zarnia is likely breaching most-favoured-nation treatment, and Bellmoor can act through the WTO, government to government."
      },
      traps: [
        { wrong: "Most-favoured-nation means one favourite partner.", right: "It means the best treatment given to any member must be given to all." },
        { wrong: "Companies can sue states at the WTO.", right: "Only member governments bring WTO disputes." },
        { wrong: "OECD guidelines bind like WTO rules.", right: "They are mostly recommendations, without WTO-style enforcement." },
        { wrong: "The GATT was abolished in 1995.", right: "The GATT lives on inside the WTO as its agreement on trade in goods." }
      ],
      check: {
        q: "Which organisation was set up in 1995 to oversee rules of trade between nations?",
        options: ["The WTO", "The OECD", "UNCTAD"],
        answer: 0,
        why: "The WTO began in 1995, taking over from the GATT; the OECD dates from 1961 and UNCTAD from 1964."
      }
    },
    a2d: {
      cap: "Trade law bodies",
      tldr: "The ICC writes trade rules for business, UNIDROIT and UNCITRAL draft uniform laws, and courts and arbitrators settle and enforce disputes.",
      icon: "building",
      points: [
        { h: "The ICC", t: "The **International Chamber of Commerce**, founded in **1919** and based in **Paris**, is a **private organisation of businesses**. It writes rules traders can adopt, such as **Incoterms** and **UCP 600** on documentary credits." },
        { h: "Incoterms", t: "Three-letter terms (**EXW, FOB, CIF, DDP** and others) setting where the seller **delivers**, when **risk** passes and who pays which **costs**. They apply only if the contract **includes them**." },
        { h: "What Incoterms leave out", t: "They do **not** decide when **ownership** passes, the price or how it is paid, or the remedies for breach. The contract and its governing law deal with those." },
        { h: "ICC arbitration", t: "The **ICC International Court of Arbitration** administers arbitrations under the ICC Rules. Despite its name, it does not decide cases itself: the **arbitral tribunal** does." },
        { h: "UNIDROIT", t: "The **International Institute for the Unification of Private Law**, Rome, **1926**: an independent intergovernmental body. Its **Principles of International Commercial Contracts** apply mainly when parties choose them; it also prepares conventions." },
        { h: "UNCITRAL", t: "The **UN Commission on International Trade Law**, set up by the UN General Assembly in **1966**. It prepared the **CISG** (1980), the **Model Law on International Commercial Arbitration** (1985), the **Arbitration Rules** and the **Model Law on Cross-Border Insolvency**." },
        { h: "National courts", t: "Courts **decide** trade disputes, **interpret** conventions, apply the chosen law, support arbitration and **enforce foreign arbitral awards** under the New York Convention of 1958." },
        { h: "International courts", t: "The **International Court of Justice** in The Hague hears disputes **between states**. A company cannot bring a case there; it uses national courts or arbitration." }
      ],
      visual: {
        kind: "compare", title: "Who writes the rules",
        cols: ["ICC", "UNIDROIT", "UNCITRAL"],
        rows: [
          { h: "What it is", cells: ["Private body of businesses", "Independent intergovernmental institute", "Commission of the UN"] },
          { h: "Based and founded", cells: ["Paris, 1919", "Rome, 1926", "Set up 1966; secretariat in Vienna"] },
          { h: "Best-known work", cells: ["Incoterms, UCP 600, ICC arbitration", "Principles of International Commercial Contracts", "CISG, model laws, Arbitration Rules"] },
          { h: "How it binds", cells: ["Only when parties adopt its rules", "Principles if chosen; conventions if ratified", "Conventions if ratified; model laws if enacted"] }
        ]
      },
      terms: [
        { t: "Incoterms", d: "ICC standard trade terms that set where delivery happens, when risk passes and who pays which costs in a sale of goods." },
        { t: "EXW (Ex Works)", d: "The Incoterm under which the seller delivers by making the goods available at its own premises." },
        { t: "FOB (Free On Board)", d: "The Incoterm under which the seller delivers by placing the goods on board the buyer's ship at the port of shipment." },
        { t: "CIF (Cost, Insurance and Freight)", d: "The Incoterm under which the seller pays carriage and insurance to the destination port, but risk passes once the goods are on board at shipment." },
        { t: "DDP (Delivered Duty Paid)", d: "The Incoterm under which the seller delivers to the buyer's named place, cleared for import with duties paid." },
        { t: "UNIDROIT Principles", d: "Model rules for international commercial contracts that apply mainly when the parties choose them." },
        { t: "UNCITRAL", d: "The UN Commission on International Trade Law, which prepares conventions, model laws and rules to harmonise trade law." },
        { t: "New York Convention", d: "The 1958 convention under which courts of party states recognise and enforce arbitral awards made in other states." }
      ],
      example: {
        scenario: "Saoirse Ceramics, in country K, sells tiles to Thorne Interiors, abroad, 'FOB port of Kell, Incoterms 2020'. The tiles are loaded on board the ship at Kell, which then sinks in a storm.",
        steps: [
          "Check the contract: it names an Incoterm, so the ICC rules for FOB apply to delivery, risk and costs.",
          "Delivery: under FOB the seller delivers when the goods are on board the ship at the port of shipment.",
          "Risk: risk passed to Thorne when the tiles were loaded at Kell, before the ship sank.",
          "Costs: Thorne arranged and paid for the sea carriage, and insuring the voyage was its own concern.",
          "Ownership: Incoterms do not say who owned the tiles; the contract and its governing law decide that."
        ],
        answer: "Thorne bears the loss and must still pay the price; it may claim on any insurance it took out."
      },
      traps: [
        { wrong: "Incoterms are law in every country.", right: "They apply only when the contract includes them." },
        { wrong: "Incoterms decide when ownership passes.", right: "They cover delivery, risk and costs; ownership is for the contract and its law." },
        { wrong: "The ICC is a UN agency.", right: "It is a private organisation of businesses." },
        { wrong: "Under CIF, risk passes at the destination.", right: "Risk passes when the goods are on board at the port of shipment; the seller just pays freight and insurance." },
        { wrong: "Companies can sue at the International Court of Justice.", right: "Only states can be parties to its contentious cases." }
      ],
      check: {
        q: "In which city is the International Chamber of Commerce based?",
        options: ["Paris", "Geneva", "New York"],
        answer: 0,
        why: "The ICC has been based in Paris since it was founded in 1919."
      }
    }
  },
  questions: [
    // a2a: conflict of laws and the need for international rules
    {
      id: "a2a-01", o: "a2a", type: "mc", marks: 1, diff: 1,
      stem: "The rules a court uses to decide which country's law applies to a cross-border dispute are known as ________.\nWhich words correctly complete this sentence?",
      options: ["public international law", "conflict of laws", "the law of treaties"],
      answer: 1,
      wrong: { 0: "Public international law governs relations between states, not which national law applies to a private dispute.", 2: "The law of treaties concerns how treaties between states are made and read." },
      why: "Conflict of laws, or private international law, decides jurisdiction, the applicable law and the effect of foreign judgments in cases with a foreign element.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-02", o: "a2a", type: "mc", marks: 1, diff: 1,
      stem: "A contract term stating that 'the courts of Country X shall hear any dispute' is a:",
      options: ["choice of law clause", "force majeure clause", "jurisdiction clause"],
      answer: 2,
      wrong: { 0: "A choice of law clause names the governing law, not the court.", 1: "A force majeure clause excuses performance after events beyond the parties' control." },
      why: "A jurisdiction clause chooses which country's courts will hear disputes. Which law governs is a separate question, answered by a choice of law clause.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-03", o: "a2a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct about the rules that decide which country's law applies to a cross-border dispute?",
      options: ["They are part of each country's own law and can differ", "They are set by the WTO and are the same in every state", "They apply only where both parties are from the same state"],
      answer: 0,
      wrong: { 1: "No world body sets them; each state has its own conflict rules unless a convention or regional instrument harmonises them.", 2: "Conflict rules matter precisely when a dispute crosses borders; a purely domestic case needs no choice of law." },
      why: "Conflict of laws rules are part of national law. Conventions and regional instruments harmonise them among the states that adopt them; elsewhere courts in different countries may reach different answers.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-04", o: "a2a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a question a court must answer in a cross-border contract dispute?",
      options: ["Whether it has jurisdiction to hear the case", "Which currency the parties keep accounts in", "Which country's law governs the contract"],
      answer: 1,
      wrong: { 0: "A court must first decide whether it may hear the case at all.", 2: "Once it has jurisdiction, the court must decide which law governs the contract." },
      why: "A cross-border dispute raises three questions: whether the court has jurisdiction, which law governs, and whether a judgment can be enforced abroad. The currency of the parties' accounts is not one of them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-05", o: "a2a", type: "mc", marks: 1, diff: 2,
      stem: "Choosing to bring a claim in the country whose courts are expected to give the most favourable result is called ________.\nWhich words correctly complete this sentence?",
      options: ["arbitration", "ratification", "forum shopping"],
      answer: 2,
      wrong: { 0: "Arbitration is private settlement of a dispute, not choosing a favourable court.", 1: "Ratification is a state's consent to be bound by a treaty." },
      why: "Forum shopping happens because national laws and conflict rules differ; international rules reduce the incentive to do it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-06", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Fiorella Wines, based in country P, agrees to sell wine to Haldane Stores in country Q. The contract says it is governed by the law of P but says nothing about courts. Haldane refuses to pay. Which statement is correct?",
      options: [
        "Because the parties are in different countries, no national law can govern the contract",
        "A court hearing the case will generally respect the choice of P's law",
        "Haldane can be sued only in an international court",
        "The choice of law is void because it favours the seller"
      ],
      answer: 1,
      wrong: { 0: "International contracts are governed by a national law, and the parties may choose it.", 2: "Private trade disputes go to national courts or arbitration, not international courts.", 3: "Choosing one party's home law is common and generally valid." },
      why: "Parties to an international contract may usually choose its governing law, and courts generally give effect to that choice. Which court hears the case is a separate question.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-07", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "Match each question in a cross-border dispute to the conflict of laws issue it raises.",
      rows: [
        "Which country's rules decide the parties' rights?",
        "Can a judgment be acted on in another country?",
        "Which court may hear the dispute?"
      ],
      cols: ["Jurisdiction", "Applicable law", "Recognition and enforcement"],
      answer: [1, 2, 0],
      why: "Jurisdiction is about which court may hear the case; applicable law about which rules decide it; recognition and enforcement about whether a judgment has effect abroad.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-08", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about cross-border disputes true or false?",
      rows: [
        "Parties to an international contract can usually choose the law that governs it",
        "A judgment of one country's court is automatically enforceable in every other country",
        "Differences between national laws make cross-border trade riskier",
        "Arbitral awards can be enforced in many countries under the New York Convention"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Party choice of law is generally respected. Foreign judgments usually need recognition by local courts first. Differing laws create uncertainty and cost. The New York Convention makes awards enforceable across its many party states.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-09", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Without international rules, parties to a cross-border dispute may face cases in two countries that reach opposite results.\n(2) Without international rules, no law at all would govern cross-border contracts.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: each court's conflict rules point to a law that governs the contract.", 3: "Statement 1 is correct: parallel cases can lead to conflicting judgments." },
      why: "National conflict rules always point to some law, but they differ, so the outcome can depend on where the case is brought. International rules reduce that risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-10", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Why do traders often agree to refer cross-border disputes to arbitration?",
      options: [
        "Arbitrators may not apply any national law",
        "Arbitration removes any need for a written contract at all",
        "An award can never be challenged on any ground",
        "Awards are widely enforceable and the process is private"
      ],
      answer: 3,
      wrong: { 0: "Arbitrators normally apply the law the parties chose.", 1: "Arbitration rests on the parties' agreement, usually a clause in their contract.", 2: "Awards can be challenged on limited grounds, such as serious procedural unfairness." },
      why: "Arbitration is private and neutral, and the New York Convention lets awards be enforced in the courts of its many party states.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-11", o: "a2a", type: "mc", marks: 1, diff: 1,
      stem: "What is the main reason a business includes a choice of law clause in an export contract?",
      options: ["To avoid paying sales tax in the buyer's country", "To give certainty about which rules apply", "To fix the price of the goods in advance"],
      answer: 1,
      wrong: { 0: "A choice of law clause does not change tax liability.", 2: "The price is set by the contract's commercial terms." },
      why: "Naming the governing law tells both parties in advance which rules decide their rights, removing the uncertainty of conflict rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-12", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are problems that international rules on trade law aim to reduce?",
      options: [
        "Uncertainty over which law applies",
        "The cost of advice on unfamiliar foreign laws",
        "Competition between sellers on price",
        "Customers choosing between rival products",
        "Movements in exchange rates"
      ],
      answer: [0, 1],
      wrong: { 2: "Price competition is a normal part of trade, not a legal problem.", 3: "Customer choice is a market matter, not a legal one.", 4: "Exchange rates are an economic risk that trade law does not address." },
      why: "Differences between national laws create uncertainty and the cost of foreign legal advice. Uniform rules, model laws and standard terms reduce both.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-13", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a way to reduce legal uncertainty in cross-border trade?",
      options: [
        "Adopting uniform rules such as a sales convention",
        "Using standard trade terms such as Incoterms",
        "Including choice of law and jurisdiction clauses",
        "Leaving the contract silent on law and courts"
      ],
      answer: 3,
      wrong: { 0: "Uniform rules give the same answers across party states.", 1: "Standard terms have a known, shared meaning.", 2: "These clauses settle the governing law and forum in advance." },
      why: "Silence leaves the questions of jurisdiction and applicable law to each court's own conflict rules, which is the source of the uncertainty.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-14", o: "a2a", type: "mc", marks: 1, diff: 1,
      stem: "A court's power to hear and decide a case is its ________.\nWhich word correctly completes this sentence?",
      options: ["jurisdiction", "sovereignty", "precedent"],
      answer: 0,
      wrong: { 1: "Sovereignty is a state's supreme authority, not a court's power over a case.", 2: "A precedent is an earlier decision followed by later courts." },
      why: "Jurisdiction is the court's authority to hear a case; in cross-border disputes it is decided by conflict rules or a jurisdiction clause.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-15", o: "a2a", type: "match", marks: 2, diff: 3,
      stem: "Joaquin, in country R, buys machinery from Kestrel Tools, in country S. Kestrel wins a judgment against him in S, but all his assets are in R. Is each statement correct?",
      rows: [
        "Kestrel may need the judgment recognised in R before it can be enforced there",
        "The judgment of S's court automatically binds the courts of R",
        "Had they agreed to arbitrate, an award might be enforced in R under the New York Convention, if R is a party to it"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0],
      why: "A judgment has no automatic force abroad; the courts of R must recognise it first. Arbitral awards are enforceable in party states to the New York Convention, which is one reason traders choose arbitration.",
      rev: ['solve', 'fact']
    },

    // a2b: treaties, conventions and model laws
    {
      id: "a2b-01", o: "a2b", type: "mc", marks: 1, diff: 1,
      stem: "A text drafted as a template that states may adopt into their own law, with changes, is a ________.\nWhich words correctly complete this sentence?",
      options: ["convention", "model law", "treaty"],
      answer: 1,
      wrong: { 0: "A convention binds states that join it and cannot be freely changed.", 2: "A treaty is a binding agreement between states." },
      why: "A model law is not binding in itself: a state adopts it by passing its own legislation and may change the text to suit its system.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-02", o: "a2b", type: "mc", marks: 1, diff: 1,
      stem: "By which act does a state usually give its final consent to be bound by a convention it has signed?",
      options: ["Reservation", "Codification", "Ratification"],
      answer: 2,
      wrong: { 0: "A reservation excludes or changes certain provisions; it is not the act of consent.", 1: "Codification gathers law into a code; it is not a treaty act." },
      why: "Signature usually shows a state's intention to proceed; ratification is the act by which it consents to be bound.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-03", o: "a2b", type: "mc", marks: 1, diff: 1,
      stem: "Which states are bound by an international convention?",
      options: ["Every state that took part in drafting it", "Every member state of the United Nations", "Only the states that have become parties"],
      answer: 2,
      wrong: { 0: "Taking part in the drafting does not bind a state; it must still ratify or accede.", 1: "Membership of the UN does not bind a state to a convention it has not joined." },
      why: "A treaty rests on consent, so a convention binds only the states that have become parties to it, by ratification or accession.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-04", o: "a2b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT correct about model laws?",
      options: ["They must be ratified like a treaty", "They have no force until a state enacts them", "A state adopting one may change its text"],
      answer: 0,
      wrong: { 1: "This is correct: a model law is only a template until a state passes it as its own law.", 2: "This is correct: a state may adapt a model law's text when it enacts it." },
      why: "A model law is a template, not a treaty: it has force only when a state passes it as national legislation, and the state may adapt the text. No ratification is involved.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-05", o: "a2b", type: "mc", marks: 1, diff: 2,
      stem: "A state joining a convention may, where the convention allows, exclude some of its provisions by making a ________.\nWhich word correctly completes this sentence?",
      options: ["reservation", "accession", "codification"],
      answer: 0,
      wrong: { 1: "Accession is the act of joining a treaty, not of excluding parts of it.", 2: "Codification is gathering law into a code." },
      why: "A reservation, where permitted, lets a state exclude or vary certain provisions for itself when it becomes a party.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-06", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Merovia wants a modern law on international arbitration quickly, but needs to change some provisions to fit its own courts. Which approach suits it best?",
      options: [
        "Signing a bilateral treaty with one neighbour",
        "Waiting for a convention that allows no changes",
        "Asking the WTO to impose an arbitration law on it",
        "Adopting the UNCITRAL Model Law, adapted"
      ],
      answer: 3,
      wrong: { 0: "A treaty with one neighbour would not give Merovia a general arbitration law.", 1: "A convention allowing no changes fails Merovia's need to adapt, and is slow.", 2: "The WTO does not make arbitration laws for states." },
      why: "A model law can be enacted quickly by national legislation and adapted to the state's system, which is what Merovia needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-07", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Is each feature typical of a convention or of a model law?",
      rows: [
        "Binds states once they ratify it",
        "Can be adopted with any changes a state chooses",
        "Has force only as a state's own legislation",
        "Comes into force once a set number of states have joined"
      ],
      cols: ["Convention", "Model law"],
      answer: [0, 1, 1, 0],
      why: "A convention is a treaty: states consent by ratification, and it comes into force when enough have joined. A model law is a template a state enacts as its own law, freely adapted.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-08", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about international instruments true or false?",
      rows: [
        "The CISG is a convention",
        "Parties to a sale that the CISG covers can agree to exclude it",
        "A model law binds every state that took part in drafting it",
        "A treaty can be made between just two states"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "The CISG is a UN convention, and its parties' traders may exclude it by agreement. A model law binds no state until enacted. A treaty may be bilateral.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-09", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) A model law usually leads to less uniformity between states than a convention.\n(2) A convention is usually quicker to change than a model law.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: amending a convention needs states to agree and ratify, which is slow.", 3: "Statement 1 is correct: states may change a model law as they adopt it." },
      why: "Because each state can adapt a model law, results vary more than under a convention. A convention is harder to change, as its parties must agree.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-10", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main purpose of an international trade convention such as the CISG?",
      options: [
        "To fix the prices at which goods trade between states",
        "To create an international court for traders",
        "To replace all of the national contract law in the states that join",
        "To give the states that join uniform rules on one kind of deal"
      ],
      answer: 3,
      wrong: { 0: "Prices are for the parties to agree.", 2: "The CISG covers international sales of goods only; national contract law still governs other contracts.", 1: "The CISG creates no court; disputes go to national courts or arbitration." },
      why: "A trade convention harmonises the law on one kind of transaction, so traders in party states share the same rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-11", o: "a2b", type: "mc", marks: 1, diff: 2,
      stem: "Which body prepared the model laws on international commercial arbitration and on electronic commerce?",
      options: ["The WTO", "UNCITRAL", "The OECD"],
      answer: 1,
      wrong: { 0: "The WTO sets rules of trade between states, not model private law.", 2: "The OECD issues policy guidelines, not these model laws." },
      why: "UNCITRAL, the UN Commission on International Trade Law, drafts model laws that states may adopt into their own legal systems.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-12", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Yusra advises a government that is thinking of joining a convention. Which TWO statements should she give it?",
      options: [
        "Once the state ratifies, it is bound under international law",
        "The convention binds the state as soon as its officials attend the drafting conference",
        "The state may need to pass national law to give the convention effect at home",
        "Joining will also bind every neighbouring state",
        "The state may freely rewrite any article after ratifying"
      ],
      answer: [0, 2],
      wrong: { 1: "Taking part in drafting does not bind a state; it must consent, usually by ratification.", 3: "A convention binds only states that join it.", 4: "A party may vary a convention only through permitted reservations, not by rewriting it." },
      why: "Ratification binds the state under international law; in many states national legislation is also needed before the rules affect businesses at home.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-13", o: "a2b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT an advantage of a model law over a convention?",
      options: [
        "States can adapt it to their own legal system",
        "States can adopt it without waiting for others to join",
        "It produces identical law in every state that uses it",
        "Each state can update its version more easily"
      ],
      answer: 2,
      wrong: { 0: "Flexibility to adapt is a key advantage of a model law.", 1: "A state can enact a model law alone, without a convention coming into force.", 3: "A state can amend its own legislation without other states' agreement." },
      why: "Because states may change a model law as they adopt it, the results are less uniform than under a convention; identical law is not one of its advantages.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-14", o: "a2b", type: "mc", marks: 1, diff: 2,
      stem: "The 1969 convention that sets general rules on how treaties are made, interpreted and ended is the Vienna Convention on the ________.\nWhich words correctly complete this sentence?",
      options: ["International Sale of Goods", "Law of Treaties", "Recognition of Arbitral Awards"],
      answer: 1,
      wrong: { 0: "The CISG of 1980 deals with sales of goods, not treaties in general.", 2: "Recognition of arbitral awards is the subject of the 1958 New York Convention." },
      why: "The Vienna Convention on the Law of Treaties of 1969 sets the general rules on concluding, interpreting and ending treaties.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-15", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a convention that binds the states party to it?",
      rows: [
        "The UN Convention on Contracts for the International Sale of Goods",
        "The UNCITRAL Model Law on International Commercial Arbitration",
        "The New York Convention on foreign arbitral awards",
        "ICC Incoterms 2020"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "The CISG and the New York Convention are conventions binding their party states. A model law binds no one until enacted, and Incoterms are private rules that apply only when a contract includes them.",
      rev: ['solve', 'fact']
    },

    // a2c: the UN, the WTO and the OECD
    {
      id: "a2c-01", o: "a2c", type: "mc", marks: 1, diff: 1,
      stem: "Under the WTO principle of ________, a trade advantage given to one member must be given to all members.\nWhich words correctly complete this sentence?",
      options: ["national treatment", "most-favoured-nation treatment", "reciprocity"],
      answer: 1,
      wrong: { 0: "National treatment is about treating imports no worse than local goods once inside the market.", 2: "Reciprocity is the exchange of concessions in negotiations, not the equal-treatment rule described." },
      why: "Most-favoured-nation treatment means the best treatment given to any member must be extended to all members, subject to exceptions such as free trade areas.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-02", o: "a2c", type: "mc", marks: 1, diff: 1,
      stem: "In 1995 the WTO took over from which earlier arrangement?",
      options: ["UNCTAD", "The OECD", "The GATT"],
      answer: 2,
      wrong: { 0: "UNCTAD is a UN body that still exists alongside the WTO.", 1: "The OECD is a separate organisation founded in 1961." },
      why: "The General Agreement on Tariffs and Trade of 1947 governed trade in goods until the WTO was created in 1995; the GATT continues as a WTO agreement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-03", o: "a2c", type: "mc", marks: 1, diff: 2,
      stem: "What is the legal status of the OECD Guidelines for Multinational Enterprises?",
      options: ["Binding law in every OECD member state", "A WTO agreement enforced by panels", "Recommendations, not binding law"],
      answer: 2,
      wrong: { 0: "The Guidelines are recommendations from governments to businesses; they do not bind as law.", 1: "They are an OECD instrument, not a WTO agreement, and no WTO dispute panel enforces them." },
      why: "The Guidelines are soft law: recommendations from governments to businesses on responsible conduct, which work through agreed standards and peer pressure rather than legal enforcement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-04", o: "a2c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a WTO agreement?",
      options: ["GATS, on trade in services", "The CISG, on sales of goods", "TRIPS, on intellectual property"],
      answer: 1,
      wrong: { 0: "GATS, the General Agreement on Trade in Services, is one of the WTO's main agreements.", 2: "TRIPS, on trade-related aspects of intellectual property, is one of the WTO's main agreements." },
      why: "The CISG is a UN convention prepared by UNCITRAL, not a WTO agreement. The WTO's main agreements are the GATT (goods), GATS (services) and TRIPS (trade-related aspects of intellectual property).",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-05", o: "a2c", type: "mc", marks: 1, diff: 2,
      stem: "Treating imported goods, once inside the market, no less favourably than locally made goods is the WTO principle of ________.\nWhich words correctly complete this sentence?",
      options: ["dumping", "national treatment", "most-favoured-nation treatment"],
      answer: 1,
      wrong: { 0: "Dumping is exporting at below normal value, not a principle of fair treatment.", 2: "Most-favoured-nation treatment is about equal treatment between members, not between imports and local goods." },
      why: "National treatment stops members from discriminating against imports through internal taxes or rules once the goods have entered the market.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-06", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Quorlan and Estrevia are both WTO members. Quorlan charges a 5% tariff on bicycles from every member except Estrevia, whose bicycles face 25%. No free trade agreement applies. Which principle is Quorlan most likely breaching?",
      options: ["National treatment", "Transparency", "Most-favoured-nation treatment", "Judicial independence"],
      answer: 2,
      wrong: { 0: "National treatment concerns imports versus local goods inside the market, not different tariffs between members.", 1: "Transparency is about publishing trade rules; the problem here is discrimination.", 3: "Judicial independence is a constitutional principle, not a WTO trade rule." },
      why: "Charging one member a higher tariff than all others is discrimination between members, which most-favoured-nation treatment forbids unless an exception applies.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-07", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the organisation it describes.",
      rows: [
        "Sets binding rules on trade between its members and settles their disputes",
        "Set up the commission that prepared the CISG",
        "Publishes guidelines on responsible conduct by multinational enterprises",
        "Grew out of the body that ran post-war recovery aid in Europe"
      ],
      cols: ["UN", "WTO", "OECD"],
      answer: [1, 0, 2, 2],
      why: "The WTO makes and enforces trade rules. The UN General Assembly created UNCITRAL, which prepared the CISG. The OECD issues the Guidelines for Multinational Enterprises and grew from the OEEC.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-08", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the WTO and UNCTAD true or false?",
      rows: [
        "WTO members can bring complaints about breaches of WTO agreements to its dispute settlement system",
        "A private company can bring a case against a member state directly at the WTO",
        "UNCTAD focuses on helping developing countries benefit from trade",
        "WTO decisions are usually taken by consensus"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "WTO dispute settlement is between member governments; companies must persuade their government to act. UNCTAD supports developing countries in trade. The WTO normally decides by consensus.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-09", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) The OECD Anti-Bribery Convention binds the states that are parties to it.\n(2) The OECD can impose trade sanctions on members that ignore its guidelines.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: the OECD works through peer review and persuasion, not trade sanctions.", 3: "Statement 1 is correct: as a convention, it binds its parties." },
      why: "Most OECD instruments are recommendations, but its conventions, such as the Anti-Bribery Convention, bind states that join them. It has no power to impose trade sanctions.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-10", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "What may happen if a WTO member fails to comply with a dispute ruling against it?",
      options: [
        "The member is expelled from the United Nations as a penalty",
        "The WTO's court imprisons the ministers responsible",
        "The ruling lapses automatically after one year",
        "The winner may be authorised to suspend concessions to it"
      ],
      answer: 3,
      wrong: { 0: "WTO disputes have no effect on UN membership.", 1: "The WTO has no criminal powers over individuals.", 2: "Rulings do not lapse; the member remains obliged to comply." },
      why: "If a member does not bring its measures into line, the winning member may be authorised to retaliate by suspending trade concessions, such as raising its own tariffs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-11", o: "a2c", type: "mc", marks: 1, diff: 2,
      stem: "Which is the highest decision-making body of the WTO?",
      options: ["The Security Council", "The Ministerial Conference", "The General Assembly"],
      answer: 1,
      wrong: { 0: "The Security Council is a UN body concerned with peace and security.", 2: "The General Assembly is the UN's main body, not the WTO's." },
      why: "The Ministerial Conference, made up of all members, is the WTO's top body; between its meetings the General Council acts for it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-12", o: "a2c", type: "mr", marks: 2, diff: 2,
      stem: "Leontyne is preparing a talk on the OECD. Which TWO statements are correct?",
      options: [
        "It provides research and data to support policy",
        "It publishes Principles of Corporate Governance",
        "It is a body of the United Nations",
        "Every state in the world is a member",
        "It runs a binding dispute system for trade"
      ],
      answer: [0, 1],
      wrong: { 2: "The OECD is an independent intergovernmental organisation, not part of the UN.", 3: "Its members are a limited group of mostly high-income countries.", 4: "Binding trade dispute settlement is the WTO's role." },
      why: "The OECD is a policy forum that produces research, data and standards, such as the Principles of Corporate Governance, for its members and others.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-13", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a function of the WTO?",
      options: [
        "Running negotiations to reduce trade barriers",
        "Settling trade disputes between members",
        "Lending money to governments with payment crises",
        "Reviewing members' trade policies"
      ],
      answer: 2,
      wrong: { 0: "Trade negotiations are a core WTO function.", 1: "Dispute settlement is a core WTO function.", 3: "Trade policy reviews are a core WTO function." },
      why: "The WTO negotiates trade rules, settles disputes and reviews policies. Emergency lending to governments is the work of the International Monetary Fund, not the WTO.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-14", o: "a2c", type: "mc", marks: 1, diff: 1,
      stem: "A tax charged on imported goods is a ________.\nWhich word correctly completes this sentence?",
      options: ["tariff", "quota", "subsidy"],
      answer: 0,
      wrong: { 1: "A quota limits the quantity imported rather than taxing it.", 2: "A subsidy is a payment to local producers." },
      why: "Tariffs are taxes on imports. WTO members commit to maximum tariff rates and to lowering them through negotiation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-15", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the WTO correct?",
      rows: [
        "It was founded in 1995",
        "Its rules apply only to trade in goods",
        "Members may form free trade areas as an exception to most-favoured-nation treatment"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0],
      why: "The WTO began in 1995. Its agreements cover goods (GATT), services (GATS) and intellectual property (TRIPS). Free trade areas and customs unions are a recognised exception to most-favoured-nation treatment.",
      rev: ['solve', 'fact']
    },

    // a2d: the ICC, UNIDROIT, UNCITRAL and the courts
    {
      id: "a2d-01", o: "a2d", type: "mc", marks: 1, diff: 1,
      stem: "Incoterms, the standard terms that set out who bears the costs and risks of moving goods, are published by the ________.\nWhich words correctly complete this sentence?",
      options: ["World Trade Organization", "International Chamber of Commerce", "United Nations Conference on Trade and Development"],
      answer: 1,
      wrong: { 0: "The WTO sets rules of trade between states, not private trade terms.", 2: "UNCTAD helps developing countries benefit from trade; it does not publish private trade terms." },
      why: "The ICC, a private organisation of businesses, publishes Incoterms, most recently Incoterms 2020.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-02", o: "a2d", type: "mc", marks: 1, diff: 2,
      stem: "Under which Incoterm does the seller take on the most, delivering to the buyer's named place with import duties paid?",
      options: ["EXW", "FOB", "DDP"],
      answer: 2,
      wrong: { 0: "Under EXW the seller does the least, making goods available at its own premises.", 1: "Under FOB the seller delivers on board at the port of shipment." },
      why: "Delivered Duty Paid puts the greatest obligation on the seller, who bears the costs and risks up to the named place, including import clearance and duties.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-03", o: "a2d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT correct about the International Chamber of Commerce?",
      options: ["It is a private organisation of businesses", "It is a United Nations agency", "It publishes the Incoterms rules"],
      answer: 1,
      wrong: { 0: "This is correct: the ICC is a private organisation that represents businesses.", 2: "This is correct: the ICC publishes the Incoterms rules, now Incoterms 2020." },
      why: "The ICC, founded in 1919 and based in Paris, is a private business organisation, not part of the UN; its rules, such as Incoterms, apply when traders choose to adopt them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-04", o: "a2d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following was NOT prepared by UNCITRAL?",
      options: ["Incoterms 2020", "The CISG", "The Model Law on International Commercial Arbitration"],
      answer: 0,
      wrong: { 1: "UNCITRAL prepared the CISG, adopted in 1980.", 2: "UNCITRAL prepared the Model Law on International Commercial Arbitration in 1985." },
      why: "Incoterms are published by the ICC, a private business organisation. UNCITRAL, a UN body, prepared the CISG (1980) and the Model Law on International Commercial Arbitration (1985), among other texts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-05", o: "a2d", type: "mc", marks: 1, diff: 2,
      stem: "The UNIDROIT Principles of International Commercial Contracts apply to a contract mainly when ________.\nWhich words correctly complete this sentence?",
      options: ["their states ratify them", "the parties choose them", "the WTO approves the contract"],
      answer: 1,
      wrong: { 0: "The Principles are not a convention, so states do not ratify them.", 2: "The WTO has no role in approving private contracts." },
      why: "The UNIDROIT Principles are soft law: they apply mainly when the parties agree to use them, for example in a clause or in arbitration.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-06", o: "a2d", type: "mc", marks: 2, diff: 3,
      stem: "Ravensworth Tiles sells tiles to Ulrike, a buyer abroad, 'CIF Port Calder, Incoterms 2020'. The tiles are loaded on board at the port of shipment, and the ship then sinks before reaching Port Calder. Who bears the risk of the loss?",
      options: [
        "Ravensworth, because it paid for the freight",
        "Ulrike, because risk passed once the tiles were on board",
        "Ravensworth, because the goods never reached Port Calder",
        "The carrier alone, whatever the contract says"
      ],
      answer: 1,
      wrong: { 0: "Under CIF the seller pays freight to the destination, but that does not keep the risk with it.", 2: "Under CIF risk passes at shipment, not on arrival at the destination.", 3: "Whether a carrier is liable depends on the contract of carriage; between seller and buyer, risk had passed." },
      why: "Under CIF the seller delivers when the goods are on board at the port of shipment, and risk passes then. The seller must arrange carriage and insurance, so Ulrike can claim on that insurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-07", o: "a2d", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the body it describes.",
      rows: [
        "Publishes rules on documentary credits (UCP 600)",
        "Is based in Rome and works to unify private law",
        "Prepared the Model Law on Cross-Border Insolvency",
        "Is a commission set up by the UN General Assembly"
      ],
      cols: ["ICC", "UNIDROIT", "UNCITRAL"],
      answer: [0, 1, 2, 2],
      why: "The ICC writes UCP 600 and Incoterms. UNIDROIT, the institute for the unification of private law, sits in Rome. UNCITRAL is the UN's trade law commission and prepared the cross-border insolvency model law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-08", o: "a2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the ICC, Incoterms and international courts true or false?",
      rows: [
        "The ICC is a private organisation representing businesses",
        "The International Court of Justice hears disputes between private companies",
        "Under FOB, risk passes to the buyer once the goods are on board the ship",
        "Incoterms set the remedies for late payment of the price"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The ICC is a business organisation. The ICJ hears only cases between states. FOB delivery, and the passing of risk, happen on board at the port of shipment. Incoterms do not cover payment or remedies.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-09", o: "a2d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) The ICC International Court of Arbitration itself decides the disputes referred to it.\n(2) National courts may be asked to enforce an arbitral award made in another country.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is correct, so the answer is the reverse.", 2: "Statement 1 is false: the ICC Court administers the arbitration; an arbitral tribunal decides the dispute.", 3: "Statement 2 is correct: under the New York Convention, courts enforce foreign awards." },
      why: "The ICC Court organises and supervises ICC arbitrations, but the tribunal decides. National courts in New York Convention states recognise and enforce foreign awards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-10", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "What role do national courts play in international trade?",
      options: [
        "They write Incoterms for traders to adopt",
        "They ratify conventions on behalf of their states",
        "They decide disputes and enforce arbitral awards",
        "They set the tariffs that WTO members charge"
      ],
      answer: 2,
      wrong: { 0: "Incoterms are written by the ICC.", 1: "Ratification is an act of the state, done by its government or legislature.", 3: "Tariffs are set by governments within their WTO commitments." },
      why: "National courts hear trade disputes, apply and interpret uniform laws such as the CISG, support arbitration and enforce foreign awards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-11", o: "a2d", type: "mc", marks: 1, diff: 2,
      stem: "UNIDROIT is best described as:",
      options: ["a private association of businesses based in Paris", "a court that hears disputes between traders", "an independent intergovernmental organisation"],
      answer: 2,
      wrong: { 0: "That describes the ICC.", 1: "UNIDROIT drafts rules; it does not decide disputes." },
      why: "UNIDROIT, the International Institute for the Unification of Private Law, is an independent intergovernmental organisation founded in 1926 and based in Rome.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-12", o: "a2d", type: "mr", marks: 2, diff: 3,
      stem: "Wenceslas sells goods 'EXW his factory, Incoterms 2020'. Which TWO statements are correct?",
      options: [
        "He delivers by making the goods available at his premises",
        "The buyer arranges and pays for carriage from the factory",
        "He must clear the goods for import into the buyer's country",
        "He bears the risk until the goods reach the buyer's warehouse",
        "He must load the goods onto the buyer's ship at the port"
      ],
      answer: [0, 1],
      wrong: { 2: "Under EXW the buyer handles export and import clearance.", 3: "Risk passes when the goods are made available at the seller's premises.", 4: "Under EXW the seller need not even load the collecting vehicle, let alone a ship." },
      why: "Ex Works places the least obligation on the seller: delivery and risk pass when the goods are placed at the buyer's disposal at the seller's premises, and the buyer arranges everything after that.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-13", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT dealt with by Incoterms?",
      options: [
        "The point at which risk passes",
        "Which party pays for carriage",
        "Which party clears the goods for export",
        "The point at which ownership passes"
      ],
      answer: 3,
      wrong: { 0: "Each Incoterm sets when risk passes.", 1: "Each Incoterm allocates the costs of carriage.", 2: "Each Incoterm says who handles export clearance." },
      why: "Incoterms cover delivery, risk, costs and clearance duties. When ownership passes is left to the contract and its governing law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-14", o: "a2d", type: "mc", marks: 1, diff: 1,
      stem: "UNCITRAL was set up in 1966 by the ________.\nWhich words correctly complete this sentence?",
      options: ["UN General Assembly", "World Trade Organization", "International Chamber of Commerce"],
      answer: 0,
      wrong: { 1: "The WTO was founded in 1995, decades after UNCITRAL.", 2: "The ICC is a private business body; UNCITRAL is part of the UN." },
      why: "The UN General Assembly created UNCITRAL in 1966 as its core legal body for harmonising international trade law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-15", o: "a2d", type: "match", marks: 2, diff: 2,
      stem: "Marisol's company has a dispute with a customer abroad. Is each statement correct?",
      rows: [
        "Her company could bring the case at the International Court of Justice",
        "If the contract has an arbitration clause, the dispute can go to arbitration",
        "An arbitral award may be enforceable in the customer's country under the New York Convention"
      ],
      cols: ["Yes", "No"],
      answer: [1, 0, 0],
      why: "Only states can be parties to cases at the ICJ. A company resolves trade disputes in national courts or, where agreed, by arbitration, whose awards are enforceable in New York Convention states.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "a2b-16", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about international conventions and model laws true or false?",
      rows: [
        "A model law binds a state once UNCITRAL adopts its text",
        "A convention binds every member state of the UN once it comes into force",
        "A state that adopts a model law must use its text without change",
        "A state can never make a reservation when joining a convention"
      ],
      cols: ["True","False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. A model law binds no one until a state passes it as its own law, and the state may change it. A convention binds only the states that join it, and a state may make a reservation where the convention allows.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-16", o: "a2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are functions of the World Trade Organization?",
      options: [
        "Settling trade disputes between its member states",
        "Lending money to states with balance of payments problems",
        "Running negotiations to lower barriers to trade",
        "Drafting model laws on international commercial arbitration"
      ],
      answer: [0, 2],
      wrong: { 1: "Lending to states in difficulty is the work of the International Monetary Fund, not the WTO.", 3: "Model laws on arbitration are drafted by UNCITRAL, a body of the UN." },
      why: "The WTO sets the rules of trade between nations, runs negotiations to lower barriers, and settles disputes through panels and its Dispute Settlement Body.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a2-01", area: "a", o: ["a2a", "a2c", "a2d"],
      scenario: "Kingsley Motors, in country T, buys engine parts from Brandt Components, in country V. Both countries are parties to the CISG and members of the WTO. The written contract states: 'FOB port of Varn, Incoterms 2020. This contract is governed by the law of V. Any dispute shall be settled by arbitration under the ICC Rules.' Last month country T brought in a 20% tariff on engine parts from V only; parts from other WTO members still enter T free of tariff. No free trade agreement applies.",
      items: [
        {
          id: "mtq-a2-01-1", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements true or false?",
          rows: [
            "The CISG may apply to the contract unless the parties exclude it",
            "Risk passes to Kingsley when the parts are loaded on board at Varn",
            "The Incoterm decides when Kingsley becomes the owner of the parts",
            "The ICC International Court of Arbitration itself, not a tribunal, will decide any dispute"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Both parties are in CISG states, so it applies to this sale of goods unless excluded. Under FOB, risk passes once goods are on board. Incoterms do not deal with ownership. The ICC Court administers arbitrations; a tribunal decides.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-2", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO statements about country T's tariff are correct?",
          options: [
            "Country V can challenge the tariff through WTO dispute settlement",
            "Brandt Components can bring a case against country T at the WTO itself",
            "Applying the tariff to V alone may breach most-favoured-nation treatment",
            "The OECD can order country T to remove the tariff",
            "The tariff breaches the CISG"
          ],
          answer: [0, 2],
          wrong: { 1: "Only member governments bring WTO disputes; Brandt would need country V to act.", 3: "The OECD has no power to order members to change tariffs.", 4: "The CISG governs contracts between traders, not tariffs set by states." },
          why: "Charging V more than all other members is discrimination that most-favoured-nation treatment forbids, and V, as a WTO member, can bring a complaint through dispute settlement.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-3", type: "mc", marks: 1, diff: 1,
          stem: "The rules under which any arbitration between the parties will be run were written by which body?",
          options: ["UNCITRAL", "The ICC", "UNIDROIT"],
          answer: 1,
          wrong: { 0: "UNCITRAL has its own arbitration rules, but the contract chose the ICC Rules.", 2: "UNIDROIT drafts contract principles and conventions, not these arbitration rules." },
          why: "The contract refers disputes to arbitration under the ICC Rules, which the International Chamber of Commerce publishes and its Court administers.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-4", type: "mc", marks: 1, diff: 1,
          stem: "The sentence 'This contract is governed by the law of V' is a:",
          options: ["choice of law clause", "jurisdiction clause", "reservation"],
          answer: 0,
          wrong: { 1: "A jurisdiction clause chooses the court; this sentence chooses the governing law.", 2: "A reservation is made by a state joining a treaty, not by contracting parties." },
          why: "A choice of law clause names the law that governs the parties' rights and duties, removing uncertainty about which country's law applies.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
