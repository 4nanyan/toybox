// ACCA FR part A3: The regulatory framework. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).a3 = {
  lessons: {
    a3a: {
      cap: "Why regulate",
      tldr: "Regulation protects users who cannot demand information; IFRS gives one global language, at the cost of local fit and control.",
      icon: "law",
      points: [
        { h: "Users depend on reports", t: "Outside investors and lenders cannot demand the information they want. Managers know more than they do: **information asymmetry**. Rules make what is published reliable and comparable." },
        { h: "Without rules", t: "Managers could pick policies that **flatter** results, and each company would report differently, so users could not trust or compare the figures." },
        { h: "Confidence in markets", t: "Credible, regulated reporting gives investors confidence, which helps capital markets work and can **lower the cost of capital**." },
        { h: "IFRS: for", t: "One **accounting language** across countries: easier comparison for investors, cheaper reporting for multinationals, easier listing abroad, and standards from a respected body with wide consultation." },
        { h: "IFRS: for poorer countries", t: "A country can adopt high-quality standards without the **cost** of writing its own." },
        { h: "IFRS: against", t: "Cost of change and retraining; standards may not suit local **law, tax** or economic conditions; loss of national control; complexity for small entities." },
        { h: "National standards", t: "Can be **tailored** to local needs and tax rules, but make cross-border comparison harder and cost multinationals more. The IFRS for SMEs offers a simpler global option." }
      ],
      visual: {
        kind: "compare", title: "IFRS or national standards?",
        cols: ["IFRS Accounting Standards", "National standards"],
        rows: [
          { h: "Comparison abroad", cells: ["Easier across countries", "Harder across countries"] },
          { h: "Fit with local law", cells: ["May not suit local tax", "Tailored to local conditions"] },
          { h: "Cost", cells: ["Change and training costs", "Cost of writing own standards"] },
          { h: "Control", cells: ["Set by an international body", "Kept by the country"] },
          { h: "Raising capital", cells: ["Easier listing abroad", "Mainly home markets"] }
        ]
      },
      terms: [
        { t: "Information asymmetry", d: "The gap between what managers know about a business and what outside users know." },
        { t: "IFRS Accounting Standards", d: "The accounting standards issued by the IASB, with their interpretations, used in many countries." },
        { t: "National standards", d: "Accounting rules set by a country's own standard-setter for entities in that country, often called local GAAP." },
        { t: "IFRS for SMEs", d: "A simplified IFRS Accounting Standard for entities without public accountability." }
      ],
      example: { scenario: "Amberly Co is listed in its home country and wants a second listing abroad. It now reports under its home country's standards, which follow tax rules closely.", steps: ["Foreign investors would need to learn its home rules or rely on reconciliations to compare it with others.", "Under IFRS, one set of statements can serve both markets, so investors compare it directly with peers.", "Moving to IFRS costs Amberly systems changes and staff training.", "If its home tax is based on its statements, it may need separate tax workings after the change."], answer: "IFRS helps Amberly raise capital abroad at a lower reporting cost in the long run, at a one-off cost and some loss of fit with local tax rules." },
      traps: [
        { wrong: "Regulation guarantees that companies are profitable.", right: "It makes information reliable and comparable; it says nothing about profit." },
        { wrong: "Adopting IFRS means every country applies it identically.", right: "Enforcement, judgement and translation still differ." },
        { wrong: "IFRS is written to fit each country's tax.", right: "IFRS is for investors; tax follows national law." },
        { wrong: "National standards are always cheaper.", right: "They cost multinationals more and cost the country to write." }
      ],
      check: {
        q: "Who gains most from all listed companies using IFRS Accounting Standards?",
        options: ["Local tax authorities", "Investors comparing companies across countries", "Small family businesses"],
        answer: 1,
        why: "A single set of standards makes statements from different countries comparable, which helps cross-border investors most."
      }
    },
    a3b: {
      cap: "More than standards",
      tldr: "IFRS says how to account, but law, regulators, auditors and governance make companies publish, comply and stay honest.",
      icon: "shield",
      points: [
        { h: "No power to enforce", t: "The IASB is an **independent, private** body. It writes standards but cannot make anyone use them, inspect statements or punish misuse." },
        { h: "Law makes them apply", t: "A country's **law or regulators** decide who must use IFRS. In the EU, standards apply to listed groups' consolidated statements only once **adopted by the EU**." },
        { h: "Company law", t: "National law covers what IFRS does not: who must publish statements, when and where they are filed, and how much profit may be **distributed** as dividends." },
        { h: "Market regulators", t: "Securities regulators and **stock exchange listing rules** set extra disclosure for listed companies and review statements, ordering corrections where needed." },
        { h: "Audit", t: "Independent **auditors** give an opinion on whether the statements give a true and fair view, or present fairly, under the framework used." },
        { h: "Corporate governance", t: "Boards, **audit committees** and governance codes oversee reporting. Standards cannot stop deliberate misuse of judgement; oversight can make it harder." },
        { h: "Uneven in practice", t: "The same IFRS can be applied differently: **enforcement**, translation, judgement and local practice vary between countries." }
      ],
      visual: {
        kind: "forces",
        title: "The parts of a regulatory system",
        centre: { h: "Financial statements", t: "Prepared under IFRS Accounting Standards" },
        around: [
          { h: "Law", t: "Who must report, filing, dividends, adoption of IFRS" },
          { h: "Regulators", t: "Listing rules, review and enforcement" },
          { h: "Auditors", t: "Independent opinion on the statements" },
          { h: "Governance", t: "Board and audit committee oversight" }
        ]
      },
      terms: [
        { t: "Regulatory framework", d: "The laws, standards, regulators and other bodies that together control financial reporting in a country." },
        { t: "Securities regulator", d: "A public body that oversees a country's capital markets, including the reports of listed companies." },
        { t: "Listing rules", d: "Requirements a stock exchange or regulator sets for companies whose shares are traded on it." },
        { t: "Endorsement", d: "A country's or region's formal process for adopting an IFRS Accounting Standard into its own law." },
        { t: "Audit committee", d: "A committee of mainly independent non-executive directors that oversees financial reporting and the audit." }
      ],
      example: { scenario: "Veltris Co, listed in a country that requires IFRS for listed companies, capitalises costs that IAS 38 says are research. Its auditors object; the directors refuse to change.", steps: ["IFRS (IAS 38) says research must be expensed, but the IASB has no power to act.", "The auditors can modify their opinion, warning users that the statements are misstated.", "The audit committee should challenge the directors before the statements are approved.", "The securities regulator can review the statements and order a correction, under national law."], answer: "The standard defines the right answer; auditors, governance and the regulator make it stick." },
      traps: [
        { wrong: "The IASB fines companies that misapply IFRS.", right: "It has no enforcement power; national bodies enforce." },
        { wrong: "IFRS sets how much dividend may be paid.", right: "Distributable profits are a matter of national company law." },
        { wrong: "Once a country adopts IFRS, all its companies apply it the same way.", right: "Enforcement and practice still vary." },
        { wrong: "An audit is part of IFRS.", right: "Audit is required by law and follows auditing standards." }
      ],
      check: {
        q: "Who can make a listed company in a country use IFRS Accounting Standards?",
        options: ["The IASB itself", "The country's law or regulators", "The company's auditors"],
        answer: 1,
        why: "The IASB writes standards but cannot enforce them; national law or regulators make them compulsory."
      }
    },
    a3c: {
      cap: "Principles or rules",
      tldr: "Principles need judgement but resist structuring; rules are clear but invite deals built around them. IFRS mixes both.",
      icon: "scale",
      points: [
        { h: "Principles-based", t: "Standards rest on a **conceptual framework** and state broad principles, applied with judgement to the substance of each transaction." },
        { h: "Rules-based", t: "Standards give detailed **rules**, bright-line thresholds and many exceptions, telling preparers exactly what to do in each case." },
        { h: "Principles: for", t: "Harder to avoid by **structuring** deals; adapt to new kinds of transaction; focus on substance; standards stay shorter." },
        { h: "Principles: against", t: "Need much **judgement**, so different preparers may reach different answers, reducing comparability and making enforcement harder." },
        { h: "Rules: for", t: "Clear, so compliance is easier to **check** and enforce; less judgement means more consistent application." },
        { h: "Rules: against", t: "**Box-ticking**: deals are built to fall just outside a bright line; rules cannot foresee every case; standards become long and complex." },
        { h: "Working together", t: "IFRS is mainly **principles-based** but contains rules and guidance. Principles set the aim; rules help apply them consistently. The two can coexist." }
      ],
      visual: {
        kind: "scale", title: "From principles to rules",
        left: { h: "Principles-based", t: "Framework, judgement, substance" },
        right: { h: "Rules-based", t: "Detail, thresholds, exceptions" },
        marks: [{ at: 25, h: "IFRS Accounting Standards" }, { at: 75, h: "A detailed rule book" }]
      },
      terms: [
        { t: "Principles-based system", d: "A system of standards built on a conceptual framework and broad principles applied with judgement." },
        { t: "Rules-based system", d: "A system of standards with detailed rules and thresholds that set the treatment for each case." },
        { t: "Bright-line test", d: "A fixed numerical threshold that decides the treatment: one way above it, another below." },
        { t: "Box-ticking", d: "Complying with the wording of rules without regard to whether the result is a faithful picture." }
      ],
      example: {
        scenario: "Under a rules-based system, a lease is shown as debt only if its term is at least 75% of the asset's life. Petra structures a lease of 74% with an option to extend.",
        steps: [
          "The rule is met to the letter: the term is under 75%, so no debt is shown.",
          "In substance the company will use the asset for nearly all its life, like a purchase on credit.",
          "A principles-based standard asks what the company controls: IFRS 16 gives a right-of-use asset and a lease liability for nearly all leases, so the threshold game fails.",
          "The rules-based answer is easier to check; the principles-based answer is more faithful."
        ],
        answer: "Bright lines invite structuring; principles focus on substance but need judgement."
      },
      traps: [
        { wrong: "Principles-based standards contain no rules.", right: "IFRS has detailed requirements too; principles set their aim." },
        { wrong: "Rules stop creative accounting.", right: "They invite deals structured around their wording." },
        { wrong: "Principles always give comparable answers.", right: "Judgement means preparers can differ." },
        { wrong: "The two approaches cannot coexist.", right: "Most systems mix principles with rules." }
      ],
      check: {
        q: "Which is a typical weakness of a rules-based system of accounting standards?",
        options: ["It needs too much judgement", "Deals can be structured around its thresholds", "It has no detailed guidance"],
        answer: 1,
        why: "Bright-line rules can be met to the letter by structuring a deal just outside them, hiding its substance."
      }
    },
    a3d: {
      cap: "How IFRS is made",
      tldr: "The IASB consults in public at each stage, from research to a final standard; a committee interprets, and national setters take part.",
      icon: "cycle",
      points: [
        { h: "The structure", t: "The **IFRS Foundation** is overseen by its Trustees, who appoint the members of the IASB and the ISSB. A **Monitoring Board** of capital market authorities links the Trustees to public authorities." },
        { h: "Advice", t: "The **IFRS Advisory Council** advises the boards and Trustees on strategy and priorities. The Accounting Standards Advisory Forum (**ASAF**) brings national standard-setters to the IASB." },
        { h: "Research first", t: "A topic starts in **research**. For a major project the IASB often publishes a **discussion paper** for comment; this stage is not compulsory." },
        { h: "Exposure draft", t: "A proposed standard is published as an **exposure draft** for public comment. This stage is compulsory. Comments are analysed and the proposals redeliberated, sometimes re-exposed." },
        { h: "The standard", t: "The IASB issues the **final standard** with a basis for conclusions and an effective date. Board meetings are generally held in public." },
        { h: "After it applies", t: "A **post-implementation review** checks whether a major standard works as intended, once it has been applied for some time." },
        { h: "Interpretations", t: "The **IFRS Interpretations Committee** deals with questions on applying standards: it develops interpretations that the IASB approves, or publishes an agenda decision explaining how standards apply." },
        { h: "National setters", t: "They respond to papers, take part in ASAF and field tests, carry out research, translate standards and run their own adoption or endorsement processes." }
      ],
      visual: {
        kind: "flow", title: "The IASB's due process",
        steps: [
          { h: "Research", t: "Identify the problem, gather evidence" },
          { h: "Discussion paper", t: "Optional: early views for comment" },
          { h: "Exposure draft", t: "Compulsory: proposals for public comment" },
          { h: "Redeliberation", t: "Comments analysed, proposals revised" },
          { h: "Final standard", t: "Issued with basis for conclusions" },
          { h: "Post-implementation review", t: "Does it work as intended?" }
        ]
      },
      terms: [
        { t: "IFRS Foundation", d: "The not-for-profit organisation, overseen by its Trustees, whose boards set IFRS Accounting and Sustainability Disclosure Standards." },
        { t: "IASB", d: "The International Accounting Standards Board, the independent board that develops and issues IFRS Accounting Standards." },
        { t: "Discussion paper", d: "An early IASB document setting out a problem and possible approaches for public comment." },
        { t: "Exposure draft", d: "A draft standard or amendment published for public comment before it is finalised." },
        { t: "IFRS Interpretations Committee", d: "The body that considers questions on applying IFRS Accounting Standards and develops interpretations for the IASB to approve." },
        { t: "Post-implementation review", d: "A review of a major new standard after it has been applied, to see whether it works as intended." },
        { t: "Due process", d: "The IASB's open, consultative steps for developing and changing standards." }
      ],
      example: {
        scenario: "Users complain that companies report a new kind of contract in very different ways. Follow how the IASB might respond.",
        steps: [
          "If the question is narrow, it goes to the Interpretations Committee, which may publish an agenda decision or develop an interpretation for the IASB to approve.",
          "If it is wide, the IASB adds a research project and may publish a discussion paper.",
          "It then publishes an exposure draft; preparers, users, auditors and national standard-setters send comment letters.",
          "After redeliberating in public meetings, it issues a standard with an effective date; later a post-implementation review checks the result."
        ],
        answer: "Each step is public and consultative, which gives the standard legitimacy with those who must apply it."
      },
      traps: [
        { wrong: "A discussion paper is always required.", right: "It is optional; an exposure draft is compulsory." },
        { wrong: "The Interpretations Committee issues interpretations on its own authority.", right: "The IASB approves them." },
        { wrong: "National parliaments vote on each IASB standard as part of due process.", right: "Adoption by a country is outside the IASB's due process." },
        { wrong: "The ISSB writes accounting standards.", right: "It writes sustainability disclosure standards; the IASB writes accounting standards." }
      ],
      check: {
        q: "Which stage of the IASB's due process is compulsory before a new standard is issued?",
        options: ["A discussion paper", "An exposure draft", "A post-implementation review"],
        answer: 1,
        why: "An exposure draft must be published for public comment before a standard is issued; a discussion paper is optional, and a review comes after."
      }
    },
    a3e: {
      cap: "The ISSB",
      tldr: "The ISSB writes IFRS Sustainability Disclosure Standards: a global baseline of sustainability information for investors.",
      icon: "leaf",
      points: [
        { h: "What it is", t: "The **International Sustainability Standards Board**, set up by the IFRS Foundation in 2021, sits alongside the IASB and develops IFRS **Sustainability Disclosure Standards**." },
        { h: "Why it exists", t: "Investors faced many competing sustainability frameworks. The ISSB aims for a **global baseline** of comparable sustainability-related financial information for capital markets." },
        { h: "Who it serves", t: "The same **primary users** as financial statements: investors, lenders and other creditors. It focuses on matters that could reasonably be expected to affect the entity's prospects." },
        { h: "IFRS S1", t: "**General requirements**: disclose sustainability-related risks and opportunities that could affect cash flows, access to finance or cost of capital over the short, medium or long term." },
        { h: "IFRS S2", t: "**Climate-related disclosures**, including scope 1, 2 and 3 greenhouse gas emissions. Both standards apply to periods beginning on or after 1 January 2024, where a jurisdiction adopts them." },
        { h: "Four core areas", t: "Built on the TCFD recommendations: **governance, strategy, risk management, and metrics and targets**." },
        { h: "Its roots", t: "It consolidated the Climate Disclosure Standards Board and the **Value Reporting Foundation**; it uses the SASB Standards for industry guidance." },
        { h: "Its limits", t: "It sets disclosure standards only: each **jurisdiction** decides whether to require them, and enforcement is national. It sets no targets for entities." }
      ],
      visual: {
        kind: "compare", title: "Two boards, one foundation",
        cols: ["IASB", "ISSB"],
        rows: [
          { h: "Writes", cells: ["IFRS Accounting Standards", "IFRS Sustainability Disclosure Standards"] },
          { h: "First standards", cells: ["IAS and IFRS series", "IFRS S1 and IFRS S2"] },
          { h: "Users", cells: ["Investors, lenders, other creditors", "Investors, lenders, other creditors"] },
          { h: "Output", cells: ["Financial statements", "Sustainability-related financial disclosures"] }
        ]
      },
      terms: [
        { t: "ISSB", d: "The International Sustainability Standards Board, which develops IFRS Sustainability Disclosure Standards under the IFRS Foundation." },
        { t: "IFRS S1", d: "The ISSB standard setting general requirements for disclosing sustainability-related financial information." },
        { t: "IFRS S2", d: "The ISSB standard on climate-related disclosures, including greenhouse gas emissions." },
        { t: "Global baseline", d: "A common minimum set of disclosures that countries can adopt and build on." },
        { t: "Scope 3 emissions", d: "Indirect greenhouse gas emissions in an entity's value chain, outside its own operations and purchased energy." }
      ],
      example: {
        scenario: "Tarnby Co, a shipping company, applies IFRS S1 and IFRS S2 for the first time. It asks what to report.",
        steps: [
          "S1: identify sustainability-related risks and opportunities that could reasonably be expected to affect its prospects, such as fuel rules and carbon prices.",
          "Report on governance (who oversees them), strategy (their effect on the business model), risk management, and metrics and targets.",
          "S2: give climate disclosures, including scope 1, 2 and 3 greenhouse gas emissions, using industry guidance for shipping.",
          "In its first year, transition relief lets it report on climate-related matters only."
        ],
        answer: "Tarnby gives investors comparable sustainability information alongside its financial statements."
      },
      traps: [
        { wrong: "ISSB standards apply automatically everywhere.", right: "Each jurisdiction decides whether to adopt them." },
        { wrong: "The ISSB is part of the IASB.", right: "They are separate boards under the IFRS Foundation." },
        { wrong: "ISSB disclosures are for all of society.", right: "They are aimed at investors, lenders and other creditors." },
        { wrong: "The ISSB sets emission targets.", right: "It sets disclosure requirements only." }
      ],
      check: {
        q: "What does the ISSB develop?",
        options: ["IFRS Accounting Standards", "IFRS Sustainability Disclosure Standards", "International auditing standards"],
        answer: 1,
        why: "The ISSB develops IFRS Sustainability Disclosure Standards; the IASB develops IFRS Accounting Standards."
      }
    }
  },
  questions: [
    {
      id: "a3a-01", o: "a3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are reasons why financial reporting needs to be regulated?",
      options: ["Outside users cannot demand the information they need", "It guarantees that companies make a profit", "Managers might otherwise choose policies that flatter results", "It removes the need for an external audit", "It lets companies set their own tax charge"],
      answer: [0, 2],
      wrong: { 1: "Regulation makes information reliable; it has no effect on profitability.", 3: "Audit is part of the wider regulatory system, not replaced by it.", 4: "Tax is set by tax law, not by financial reporting regulation." },
      why: "Users depend on reports they cannot control, and managers know more than they do. Rules stop policies being chosen to flatter results and make reports comparable.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-02", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an advantage of IFRS Accounting Standards over national standards for a group listed in several countries?",
      options: ["Its statements can follow each country's tax rules", "One set of statements can serve every market it is listed in", "It no longer needs to have its statements audited", "It can choose whichever policy it likes in each separate country"],
      answer: 1,
      wrong: { 0: "IFRS is written for investors, not to follow local tax rules.", 2: "An audit is still required by law.", 3: "IFRS restricts policy choices; it does not free them." },
      why: "A single global set of standards lets a multinational prepare one set of statements accepted in many markets, cutting cost and making it easier to compare with peers.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-03", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are disadvantages for a country of replacing its national standards with IFRS Accounting Standards?",
      options: ["The cost of changing systems and retraining staff", "Its companies become harder to compare with foreign ones", "IFRS may not suit local law, tax or economic conditions", "IFRS is developed without public consultation", "Statements under IFRS cannot be audited"],
      answer: [0, 2],
      wrong: { 1: "IFRS makes foreign comparison easier, not harder.", 3: "The IASB follows a public due process.", 4: "IFRS statements are audited in the normal way." },
      why: "Moving to IFRS has a one-off cost, and standards written for global investors may fit poorly with a country's legal and tax system.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-04", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about adopting IFRS Accounting Standards true or false?",
      rows: ["IFRS makes it easier to compare companies across countries.", "Adopting IFRS ensures every country applies it in the same way.", "A developing country can avoid the cost of writing its own standards.", "IFRS is written to suit each country's tax rules."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "IFRS gives a common language and saves countries the cost of their own standards. But enforcement and practice still vary, and IFRS is written for investors, not tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-05", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Regulating financial reporting reduces the ________ between a company's managers and outside users. Which words correctly complete this sentence?",
      options: ["degree of market competition", "tax charge", "audit fee", "information asymmetry"],
      answer: 3,
      wrong: { 0: "Competition is between businesses, not between managers and users.", 1: "The tax charge is set by tax law.", 2: "The audit fee is unrelated to the gap regulation addresses." },
      why: "Managers know far more about the business than outsiders. Rules on what must be reported, and how, narrow this information asymmetry.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-06", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "In Lestovia, company tax is charged on profit measured under the national accounting standards. The government proposes IFRS for all companies. Why might local companies object?",
      options: ["IFRS profit would be ignored by investors in Lestovia's market", "IFRS would stop them reporting a profit", "IFRS has no rules on measuring profit", "Profit for tax might change, or need a second set of figures"],
      answer: 3,
      wrong: { 0: "Investors would find IFRS profit more comparable, not ignore it.", 1: "IFRS changes how profit is measured; it does not prevent profit.", 2: "IFRS sets detailed rules for measuring profit." },
      why: "Where tax follows the accounts, changing standards changes taxable profit unless tax law is rewritten, so companies may need separate tax figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-07", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Without regulation, managers could choose accounting policies that flatter their results.\n2. Regulation removes the need for professional judgement in preparing statements.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: standards still need judgement in applying them.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is a main reason for regulation." },
      why: "Regulation limits biased choices of policy, but standards still need estimates and judgement to apply.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-08", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an advantage of national standards over IFRS Accounting Standards?",
      options: ["They can be tailored to local law and economic conditions", "They make cross-border comparison easier", "They are accepted without question on every stock exchange", "They cut reporting costs for multinational groups"],
      answer: 0,
      wrong: { 1: "Different national standards make cross-border comparison harder.", 2: "Many exchanges require IFRS or their own rules, not another country's.", 3: "Multinationals face higher costs with different standards in each country." },
      why: "A country's own standard-setter can write rules that fit its legal system, tax and economy, which IFRS, written for global capital markets, may not.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-09", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a likely benefit of IFRS for a company listed in several countries?",
      options: ["Lower costs of preparing statements", "Easier raising of capital abroad", "Comparability with foreign peers", "Statements that need no audit"],
      answer: 3,
      wrong: { 0: "One set of statements is cheaper than several.", 1: "Foreign investors understand IFRS statements more easily.", 2: "Peers using IFRS can be compared directly." },
      why: "IFRS reduces cost, eases capital raising and improves comparability. Audit is required by law whatever standards are used.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-10", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO groups benefit most from the global use of IFRS Accounting Standards?",
      options: ["Investors who hold shares in companies in many countries", "Small traders who sell only in their home town", "Groups with subsidiaries in many countries", "Private companies with one owner and no lenders", "Local authorities that collect property taxes"],
      answer: [0, 2],
      wrong: { 1: "A local trader gains little from global comparability.", 3: "A company with no outside users has little need for global standards.", 4: "Property taxes are not based on IFRS statements." },
      why: "Cross-border investors gain comparability, and multinational groups save the cost of preparing statements under many sets of rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-11", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Why does regulated financial reporting matter to a country's capital markets?",
      options: ["It fixes the share prices at which listed companies trade", "It tells investors which shares to buy", "It stops listed companies from failing", "Investors trust the figures, so capital can cost less"],
      answer: 3,
      wrong: { 0: "Prices are set by the market, not by reporting rules.", 1: "Reports inform decisions; they do not make them.", 2: "Companies can still fail; reports help users see the risk." },
      why: "Reliable, comparable information lowers the risk investors face, so they provide capital more readily and at a lower cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-12", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "Is each argument for using IFRS Accounting Standards or for keeping national standards?",
      rows: ["One accounting language for foreign investors", "Rules can follow the country's tax law", "Easier listing on overseas stock exchanges", "The country keeps control over its standards"],
      cols: ["For IFRS", "For national standards"],
      answer: [0, 1, 0, 1],
      why: "IFRS helps foreign investors and overseas listings. National standards keep local control and can be written to fit local tax law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-13", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "What is the IFRS for SMEs Accounting Standard?",
      options: ["A simpler standard for entities without public accountability", "A standard for listed companies whose shares have a small market value", "The national standards of each country, renamed", "A standard for sustainability reporting by small entities"],
      answer: 0,
      wrong: { 1: "Listed companies have public accountability, so they are outside its scope.", 2: "It is one global standard issued by the IASB.", 3: "It is an accounting standard, not a sustainability standard." },
      why: "The IASB issues the IFRS for SMEs as a simplified standard for entities without public accountability, answering the criticism that full IFRS is too complex for small entities.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-14", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Tomas holds shares in companies in five countries and wants them all to report under IFRS Accounting Standards. Which quality of information would gain most?",
      options: ["Timeliness", "Verifiability", "Comparability", "Understandability"],
      answer: 2,
      wrong: { 0: "Using the same standards does not make reports earlier.", 1: "Verifiability depends on whether figures can be checked, not on shared standards.", 3: "Understandability may improve, but the main gain is comparison across countries." },
      why: "If all five companies use the same standards, Tomas can compare their figures directly: comparability is the main gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-01", o: "a3b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are parts of a country's regulatory system for financial reporting, besides the standards themselves?",
      options: ["National company law", "Inspections of companies by the IASB", "Listing rules and a securities regulator", "Fines set by the IFRS Foundation", "Audits carried out by the ISSB"],
      answer: [0, 2],
      wrong: { 1: "The IASB writes standards; it does not inspect companies.", 3: "The IFRS Foundation has no power to fine anyone.", 4: "The ISSB writes sustainability standards; it does not audit." },
      why: "Standards say how to account; company law, regulators and listing rules decide who must report and enforce compliance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-02", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Why can the IASB not enforce its standards?",
      options: ["It issues too few standards", "It has not yet finished writing its conceptual framework", "Its standards are only guidance", "It is an independent body with no legal powers"],
      answer: 3,
      wrong: { 0: "The number of standards has nothing to do with enforcement.", 1: "The Framework was revised in 2018; enforcement is a separate matter.", 2: "Where adopted, the standards are requirements, enforced by national bodies." },
      why: "The IASB is an independent, private standard-setter. Whether and how its standards apply depends on national law, regulators and auditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-03", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Who decides that listed companies in a country must use IFRS Accounting Standards?",
      options: ["The IASB", "The country's law or regulators", "The IFRS Interpretations Committee", "Each company's auditors"],
      answer: 1,
      wrong: { 0: "The IASB writes standards but cannot require their use.", 2: "The Committee interprets standards; it does not decide who uses them.", 3: "Auditors report against the framework required; they do not choose it." },
      why: "IFRS becomes compulsory only through national law or regulation, for example the EU's adoption of IFRS for listed groups.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-04", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the wider regulatory system true or false?",
      rows: ["The IASB can fine companies that misapply IFRS.", "Auditors give an opinion on whether statements are fairly presented.", "Corporate governance codes are part of the wider system.", "IFRS sets the legal rules on how much dividend may be paid."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The IASB has no enforcement power. Auditors and governance codes are part of the system. Distributable profits are set by national company law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-05", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. IFRS Accounting Standards set out every item a company must publish in its annual report, such as directors' pay.\n2. Enforcement of IFRS differs from country to country.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: much of the annual report is required by company law or listing rules.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: enforcement is national." },
      why: "IFRS covers the financial statements. Other annual report contents come from law and listing rules, and enforcement depends on each country's bodies.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-06", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "In the European Union, a new IFRS Accounting Standard applies to the consolidated statements of listed companies only once it has been ________. Which words correctly complete this sentence?",
      options: ["approved by each company's auditor", "adopted by the European Union", "agreed by a vote of shareholders", "used by the US standard-setter"],
      answer: 1,
      wrong: { 0: "Auditors do not approve standards.", 2: "Shareholders do not vote on accounting standards.", 3: "Another country's standard-setter has no role in EU adoption." },
      why: "The EU requires listed groups to use IFRS as adopted by the EU, so each standard goes through an endorsement process before it applies.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-07", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is normally set by national company law rather than by IFRS Accounting Standards?",
      options: ["How revenue from contracts is recognised", "How a lease liability is measured", "Which profits may be paid out as dividends", "How goodwill arising on an acquisition is calculated"],
      answer: 2,
      wrong: { 0: "Revenue recognition is set by IFRS 15.", 1: "Lease liabilities are measured under IFRS 16.", 3: "Goodwill is calculated under IFRS 3." },
      why: "Rules on distributable profits, filing and publishing statements come from national company law; IFRS covers recognition, measurement and disclosure.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-08", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Two countries both require IFRS Accounting Standards. Which TWO reasons could explain why their companies still report similar transactions differently?",
      options: ["Enforcement is stricter in one country", "The IASB issues a different version for each country", "Judgement and translation of standards vary", "IFRS forbids auditors in one of the countries", "IFRS allows no estimates at all"],
      answer: [0, 2],
      wrong: { 1: "The IASB issues one set of standards for all.", 3: "IFRS says nothing about who may audit.", 4: "IFRS requires many estimates." },
      why: "One set of standards still depends on how strictly national bodies enforce it, and on preparers' judgement and the translation they work from.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-09", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT normally part of a country's regulatory system for financial reporting?",
      options: ["Company law", "A national securities regulator", "External audit", "Fines imposed by the IASB"],
      answer: 3,
      wrong: { 0: "Company law sets who must report and how statements are filed.", 1: "Securities regulators oversee listed companies' reports.", 2: "External audit checks the statements independently." },
      why: "The IASB sets standards but cannot impose penalties. Law, regulators and auditors make up the rest of the system.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-10", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "The statements of Corvana Co, a listed company, are reviewed after publication and it is ordered to correct a misapplied standard. Which body is most likely to have done this?",
      options: ["The IASB", "The national securities regulator", "The IFRS Advisory Council", "The audit committee of Corvana's board"],
      answer: 1,
      wrong: { 0: "The IASB has no power to review or order corrections.", 2: "The Advisory Council advises the IFRS Foundation's boards.", 3: "An audit committee oversees reporting internally but cannot order a published correction." },
      why: "Securities regulators review listed companies' statements and can require corrections under national law; this is how IFRS is enforced.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-11", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "What is the role of the external auditor in the regulation of financial reporting?",
      options: ["To prepare the financial statements for the directors", "To write the accounting standards", "To approve the dividend for the year", "To give an independent opinion on the statements"],
      answer: 3,
      wrong: { 0: "Management prepares the statements.", 1: "Standards are written by standard-setters.", 2: "Dividends are decided by directors and shareholders under company law." },
      why: "The auditor gives an independent opinion on whether the statements give a true and fair view, or present fairly, under the framework applied.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-12", o: "a3b", type: "match", marks: 2, diff: 1, stem: "Which body does each task?",
      rows: ["Writes IFRS Accounting Standards", "Makes IFRS compulsory for listed companies", "Gives an opinion on a company's statements"],
      cols: ["The IASB", "National law or regulator", "The external auditor"],
      answer: [0, 1, 2],
      why: "The IASB writes standards, national law or regulators make them compulsory and enforce them, and auditors report on each company's statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-13", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Why is corporate governance needed alongside accounting standards?",
      options: ["Standards cannot stop judgement being misused on purpose", "Governance codes replace the need for any accounting standards", "Standards apply only to companies without boards", "Governance codes set the measurement of assets"],
      answer: 0,
      wrong: { 1: "Governance oversees reporting; it does not replace standards.", 2: "Standards apply to companies whatever their board structure.", 3: "Measurement is set by accounting standards." },
      why: "Standards need judgement, and managers can bend it. Boards, audit committees and governance codes oversee how statements are prepared.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-14", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Hallam Co's auditor finds that its statements capitalise research costs. The directors refuse to change them. What can the auditor do?",
      options: ["Ask the IASB to fine the company", "Change the statements itself", "Modify its audit opinion", "Withdraw the company's listing"],
      answer: 2,
      wrong: { 0: "The IASB has no power to fine.", 1: "Management is responsible for the statements; the auditor reports on them.", 3: "Listing is controlled by the exchange or regulator." },
      why: "The auditor reports to shareholders; a material misstatement leads to a modified opinion, warning users that the statements are not fairly presented.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-01", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a principles-based system of accounting standards?",
      options: ["Detailed rules written for every possible type of transaction", "Bright-line tests that fix each treatment", "Standards that follow each country's tax law", "Broad principles from a framework, applied with judgement"],
      answer: 3,
      wrong: { 0: "Detailed rules for every case describe a rules-based system.", 1: "Bright lines are typical of rules-based standards.", 2: "Tax-led rules are a feature of some national systems, not of principles." },
      why: "A principles-based system rests on a conceptual framework and broad principles that preparers apply to the substance of each transaction using judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-02", o: "a3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of principles-based standards?",
      options: ["They are harder to avoid by structuring deals", "They give every preparer the same answer", "They can be applied to new kinds of transaction", "They remove the need for judgement", "They rely on many numerical thresholds"],
      answer: [0, 2],
      wrong: { 1: "Judgement means preparers can reach different answers.", 3: "Principles need more judgement, not less.", 4: "Numerical thresholds are a feature of rules." },
      why: "Principles focus on substance, so structuring around wording does not work, and they extend to transactions no rule foresaw.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-03", o: "a3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of rules-based standards?",
      options: ["Compliance is easier to check and enforce", "Deals cannot be structured to avoid them", "Less judgement gives more consistent application", "The standards are short and simple", "They cover new transactions automatically"],
      answer: [0, 2],
      wrong: { 1: "Bright-line rules invite structuring around them.", 3: "Rules-based standards tend to be long and detailed.", 4: "Rules cover only the cases they foresee." },
      why: "Clear, detailed rules make compliance easy to check and reduce the room for judgement, so they are applied more consistently.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-04", o: "a3c", type: "match", marks: 2, diff: 1,
      stem: "Is each feature typical of a principles-based or a rules-based system?",
      rows: ["Fixed percentage thresholds that decide the treatment", "Reliance on a conceptual framework and judgement", "A risk of box-ticking compliance", "A focus on the substance of each transaction"],
      cols: ["Principles-based", "Rules-based"],
      answer: [1, 0, 1, 0],
      why: "Thresholds and box-ticking come with rules. A framework, judgement and a focus on substance mark a principles-based system.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-05", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "A rule that gives one treatment above a fixed percentage and another below it is called a ________ test. Which words correctly complete this sentence?",
      options: ["substance", "materiality", "bright-line", "going concern"],
      answer: 2,
      wrong: { 0: "A substance test looks at economic reality, not a fixed number.", 1: "Materiality is a judgement, not a fixed percentage set by a rule.", 3: "Going concern is the assumption that the entity will continue." },
      why: "A bright-line test is a fixed numerical threshold. It is easy to apply but invites deals designed to fall just on the wanted side.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-06", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "How are IFRS Accounting Standards usually described?",
      options: ["Principles-based, with some detailed rules", "Purely rules-based, with no principles at all", "Purely principles-based, with no rules", "Based on each country's tax rules"],
      answer: 0,
      wrong: { 1: "IFRS rests on a conceptual framework and broad principles.", 2: "IFRS also contains detailed requirements and guidance.", 3: "IFRS is written for investors, not tax." },
      why: "IFRS is mainly principles-based, built on the Conceptual Framework, but many standards include detailed requirements to help apply the principles.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-07", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A principles-based standard can contain detailed rules.\n2. Rules-based standards make it harder to structure a deal to get a wanted treatment.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: bright lines make structuring easier.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: IFRS standards contain rules." },
      why: "Principles and rules mix in practice. Rules-based standards make structuring easier, because a deal can be designed to fall just outside a threshold.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-08", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Petra, finance director of Drewe Co, sets a lease term at 74% of an asset's life so it falls under a rule that shows debt only from 75%. Which weakness does this show?",
      options: ["Principles-based standards need too much judgement", "Rules invite deals built around their thresholds", "Principles cannot deal with leases", "Rules are too short to apply"],
      answer: 1,
      wrong: { 0: "She is exploiting a rule, not a principle.", 2: "Principles deal with leases through control and substance.", 3: "Rules tend to be long, not short." },
      why: "A bright-line rule can be met to the letter by a deal designed to fall just outside it, hiding its substance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-09", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Can principles and rules work together in a system of accounting standards?",
      options: ["No: a system must choose one approach or the other entirely", "No: rules always override principles", "Yes: but only for small entities", "Yes: principles set the aim and rules help apply them"],
      answer: 3,
      wrong: { 0: "Most systems, including IFRS, mix the two.", 1: "Rules within IFRS serve its principles; they do not override them.", 2: "The mix applies to all entities." },
      why: "A framework of principles gives the purpose and consistency; rules and guidance within standards help preparers apply the principles consistently.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-10", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a common criticism of rules-based standards?",
      options: ["They encourage box-ticking", "They cannot foresee every case", "They need too much judgement", "They grow long and complex"],
      answer: 2,
      wrong: { 0: "Box-ticking is a well-known criticism of rules.", 1: "Rules cover only the cases they anticipate.", 3: "Detailed rules and exceptions make standards long." },
      why: "Needing a lot of judgement is a criticism of principles-based standards. Rules are criticised for box-ticking, gaps and complexity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-11", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a disadvantage of principles-based standards?",
      options: ["Different preparers may reach different answers", "Deals are easily structured around their wording", "They cannot deal with new transactions", "They need a very long rule book"],
      answer: 0,
      wrong: { 1: "Structuring is a weakness of rules.", 2: "Principles can be applied to new transactions.", 3: "Principles keep standards shorter." },
      why: "Applying broad principles needs judgement, so preparers can differ, which can reduce comparability and make enforcement harder.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-12", o: "a3c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about principles and rules true or false?",
      rows: ["Principles-based standards need a sound conceptual framework.", "Rules-based systems can foresee every possible transaction.", "Principles-based standards need no application guidance.", "Detailed rules tend to make standards longer."],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Principles rest on a framework. Rules cannot foresee every case. Principles still need guidance to be applied, and detailed rules lengthen standards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-13", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an example of a principle rather than a rule?",
      options: ["Show a lease as debt if its term is at least 75% of the asset's life", "Write off any asset costing under $500", "Recognise revenue when control of goods passes to the customer", "Treat a holding of over 50% of shares as a subsidiary"],
      answer: 2,
      wrong: { 0: "A fixed percentage is a bright-line rule.", 1: "A cost limit is a rule.", 3: "A share percentage alone is a rule; IFRS 10 instead uses the principle of control." },
      why: "IFRS 15's transfer of control is a principle: applying it needs judgement about the substance of each contract rather than meeting a number.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-14", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Kito says a rules-based system leads to ever more standards. Why might that happen?",
      options: ["Each new kind of deal needs a new rule", "Rules need a conceptual framework", "Principles must be rewritten every year", "Rules require less detailed guidance"],
      answer: 0,
      wrong: { 1: "A framework is the base of a principles system.", 2: "Principles are stable; that is their strength.", 3: "Rules need more detail, not less." },
      why: "Rules cover only what they foresee, so each new transaction or way round a rule calls for a further rule or exception, and the rule book grows.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-01", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "In which order does the IASB normally take a major new standard through due process?",
      options: ["Exposure draft, discussion paper, standard, research", "Research, discussion paper, exposure draft, standard", "Discussion paper, standard, exposure draft, review", "Research, standard, exposure draft, discussion paper"],
      answer: 1,
      wrong: { 0: "Research comes first and the discussion paper precedes the exposure draft.", 2: "The exposure draft must come before the standard.", 3: "The standard is the last of these steps, not the second." },
      why: "A topic starts in research, early views may go out in a discussion paper, proposals are published in an exposure draft, and the standard follows redeliberation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-02", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Which document must the IASB publish for public comment before it issues a new standard?",
      options: ["A discussion paper", "An exposure draft", "An agenda decision", "A post-implementation review"],
      answer: 1,
      wrong: { 0: "A discussion paper is optional.", 2: "Agenda decisions come from the Interpretations Committee about existing standards.", 3: "This review comes after a standard has been applied." },
      why: "Publishing an exposure draft for public comment is a compulsory step of due process; a discussion paper is not.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-03", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "Which body carries out each role?",
      rows: ["Appoints the members of the IASB", "Develops and issues IFRS Accounting Standards", "Considers questions on applying existing standards", "Advises the Trustees and boards on strategy"],
      cols: ["IFRS Foundation Trustees", "IASB", "IFRS Interpretations Committee", "IFRS Advisory Council"],
      answer: [0, 1, 2, 3],
      why: "The Trustees govern the Foundation and appoint board members; the IASB sets standards; the Interpretations Committee handles application questions; the Advisory Council gives strategic advice.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-04", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "What is the role of the Monitoring Board in the IFRS Foundation's structure?",
      options: ["It writes interpretations of standards", "It links the Trustees to public capital market authorities", "It enforces IFRS Accounting Standards in every member country", "It audits the IFRS Foundation's accounts"],
      answer: 1,
      wrong: { 0: "Interpretations are developed by the Interpretations Committee.", 2: "Enforcement is national.", 3: "It is not the Foundation's auditor." },
      why: "The Monitoring Board, made up of capital market authorities, oversees the Trustees, giving public accountability to the standard-setting structure.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-05", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "An ________ is developed by the IFRS Interpretations Committee and approved by the IASB, giving authoritative guidance on applying a standard. Which word correctly completes this sentence?",
      options: ["exposure draft", "interpretation", "agenda paper", "amendment"],
      answer: 1,
      wrong: { 0: "Exposure drafts are proposals for comment, not final guidance.", 2: "Agenda papers are staff papers for meetings.", 3: "Amendments to standards are issued by the IASB itself through due process." },
      why: "Interpretations (IFRIC) are developed by the Interpretations Committee and, once approved by the IASB, have the same authority as standards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-06", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are ways in which national standard-setters take part in setting IFRS Accounting Standards?",
      options: ["Sending comment letters on discussion papers and exposure drafts", "Voting on each standard alongside IASB members", "Taking part in the Accounting Standards Advisory Forum", "Appointing the members of the IASB", "Issuing interpretations of IFRS for global use"],
      answer: [0, 2],
      wrong: { 1: "Only IASB members vote on standards.", 3: "The Trustees appoint IASB members.", 4: "Global interpretations come from the Interpretations Committee and the IASB." },
      why: "National standard-setters comment on proposals, join ASAF discussions with the IASB, and also do research and field tests and run their own adoption processes.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-07", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "What is the purpose of a post-implementation review?",
      options: ["To check a draft before it is issued", "To decide whether a country should adopt a standard", "To approve a new interpretation", "To assess whether a standard works as intended"],
      answer: 3,
      wrong: { 0: "Drafts are checked through the exposure draft stage.", 1: "Adoption is a national decision.", 2: "The IASB approves interpretations separately." },
      why: "After a major standard has been applied for some time, the IASB reviews whether it is working as intended and what problems have arisen.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-08", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the IASB's due process.\n1. A discussion paper must always be published before an exposure draft.\n2. IASB meetings are generally held in public.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a discussion paper is optional.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: openness is part of due process." },
      why: "Due process is transparent, with public meetings. A discussion paper is often used for major projects but is not a required step.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-09", o: "a3d", type: "mc", marks: 2, diff: 3,
      stem: "The IFRS Interpretations Committee decides not to add a question about an existing standard to its work plan, because the standard already gives an answer. What does it usually publish?",
      options: ["A new interpretation of the standard", "An agenda decision explaining why", "An exposure draft amending the standard", "Nothing at all"],
      answer: 1,
      wrong: { 0: "An interpretation is developed only when the Committee takes the matter on.", 2: "Amendments are the IASB's role.", 3: "The Committee explains its reasons publicly." },
      why: "An agenda decision explains why the matter was not added and often includes material showing how the existing standards apply.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-10", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "The national standard-setter of Varnia wants to influence a new IASB standard. What is its most effective course?",
      options: ["Issue its own version before the IASB does", "Wait and refuse to adopt the final standard", "Comment on the papers and take part in ASAF", "Ask its government to vote at the IASB"],
      answer: 2,
      wrong: { 0: "A rival version would not shape the IASB's standard.", 1: "Refusing adoption does not influence the content.", 3: "Governments do not vote at the IASB." },
      why: "Due process invites comment at each stage, and ASAF gives national standard-setters a direct forum with the IASB.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-11", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a stage of the IASB's due process?",
      options: ["Publishing an exposure draft", "Redeliberating after comments are received", "Approval by each country's parliament", "Issuing a basis for conclusions"],
      answer: 2,
      wrong: { 0: "The exposure draft is a compulsory stage.", 1: "Comments are analysed and the proposals redeliberated.", 3: "Each standard comes with a basis for conclusions." },
      why: "Whether a country adopts a standard is decided under its own processes, outside the IASB's due process.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-12", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Why does the IASB follow a public, consultative due process?",
      options: ["It makes standards legitimate and widely accepted", "It is required by the company law of every country", "It lets each company choose its standards", "It removes the need for later reviews"],
      answer: 0,
      wrong: { 1: "Due process is set by the IFRS Foundation, not national law.", 2: "Companies follow the standards their regulators require.", 3: "Post-implementation reviews are part of due process." },
      why: "Consulting openly at each stage brings in evidence and views, so standards are better and gain the acceptance needed for countries to adopt them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-13", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the IASB and its work true or false?",
      rows: ["The IASB is part of the IFRS Foundation.", "The ISSB writes IFRS Accounting Standards.", "An exposure draft is open for public comment.", "Countries may adopt IFRS through their own processes."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "The IASB and ISSB are boards of the IFRS Foundation; the ISSB writes sustainability standards. Exposure drafts are public, and adoption is national.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-14", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Small, non-urgent changes to several standards may be bundled into one set of ________. Which words correctly complete this sentence?",
      options: ["new interpretations", "annual improvements", "agenda decisions", "discussion papers"],
      answer: 1,
      wrong: { 0: "Interpretations answer application questions; they do not amend standards.", 2: "Agenda decisions do not change standards.", 3: "Discussion papers seek early views on major topics." },
      why: "The IASB's annual improvements process bundles minor amendments to several standards into one exposure draft and one set of changes.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-01", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "Why was the International Sustainability Standards Board (ISSB) set up?",
      options: ["To audit companies' sustainability reports", "To replace the IASB's accounting standards", "To set a global baseline of sustainability disclosures", "To set binding carbon emission targets for each country"],
      answer: 2,
      wrong: { 0: "The ISSB writes standards; it does not audit.", 1: "It works alongside the IASB, not in its place.", 3: "Targets are a matter for governments, not the ISSB." },
      why: "The IFRS Foundation set up the ISSB in 2021 to develop IFRS Sustainability Disclosure Standards, a global baseline of sustainability information for capital markets.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-02", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "What are the ISSB's first two standards?",
      options: ["IFRS 1 and IFRS 2", "IAS 1 and IAS 2", "IFRS S1 and IFRS S2", "SASB S1 and SASB S2"],
      answer: 2,
      wrong: { 0: "IFRS 1 and IFRS 2 are accounting standards from the IASB.", 1: "IAS 1 and IAS 2 are older accounting standards.", 3: "SASB Standards are industry guides, not numbered this way." },
      why: "IFRS S1 sets general requirements for sustainability-related financial disclosures and IFRS S2 covers climate-related disclosures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-03", o: "a3e", type: "mr", marks: 2, diff: 2,
      stem: "IFRS S1 and IFRS S2 organise disclosures in four core content areas. Which TWO of the following are among them?",
      options: ["Governance", "Profitability", "Strategy", "Shareholder returns", "Taxation"],
      answer: [0, 2],
      wrong: { 1: "Profitability is reported in the financial statements.", 3: "Shareholder returns are not a core content area.", 4: "Tax is not one of the four areas." },
      why: "The four core areas, taken from the TCFD recommendations, are governance, strategy, risk management, and metrics and targets.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-04", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Who are the primary users of disclosures under IFRS Sustainability Disclosure Standards?",
      options: ["Environmental pressure groups", "Investors, lenders and other creditors", "Employees and local communities", "Governments setting national climate policy"],
      answer: 1,
      wrong: { 0: "Pressure groups may read them, but they are not the primary users.", 2: "Other stakeholders may benefit, but the standards are investor-focused.", 3: "Governments decide adoption but are not the primary users." },
      why: "Like financial statements, ISSB disclosures are aimed at the primary users of general purpose financial reports: existing and potential investors, lenders and other creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-05", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "IFRS S2 requires disclosure of an entity's scope 1, scope 2 and scope 3 ________ emissions. Which words correctly complete this sentence?",
      options: ["noise", "greenhouse gas", "waste water discharge", "plastic"],
      answer: 1,
      wrong: { 0: "Noise is not covered by IFRS S2.", 2: "Waste water is not the emissions measure in IFRS S2.", 3: "Plastic is not measured in scopes 1 to 3." },
      why: "IFRS S2 requires absolute gross greenhouse gas emissions for scopes 1, 2 and 3, with some relief for scope 3 in the first year.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-06", o: "a3e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the ISSB true or false?",
      rows: ["It sits alongside the IASB under the IFRS Foundation.", "IFRS S1 and S2 apply automatically in every country.", "Its standards build on the TCFD recommendations.", "Its standards replace the financial statements."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The ISSB is a sister board of the IASB and builds on TCFD. Each jurisdiction decides whether to adopt its standards, which add to financial statements rather than replace them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-07", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Which organisations were consolidated into the IFRS Foundation to support the ISSB?",
      options: ["The Global Reporting Initiative and the IASB", "IOSCO and the World Bank", "IFAC and the US Financial Accounting Standards Board", "The CDSB and the Value Reporting Foundation"],
      answer: 3,
      wrong: { 0: "The GRI remains separate, and the IASB was already part of the Foundation.", 1: "IOSCO supports the ISSB's standards but was not consolidated into it.", 2: "Neither was consolidated into the IFRS Foundation." },
      why: "The CDSB and the Value Reporting Foundation, which housed the SASB Standards and the Integrated Reporting Framework, were consolidated into the IFRS Foundation in 2022.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-08", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Under IFRS S1, which sustainability-related matters must an entity disclose?",
      options: ["Every effect it has on the environment", "Risks and opportunities that could affect its prospects", "Only those matters its home country's law already requires", "Only matters with a measurable cost this year"],
      answer: 1,
      wrong: { 0: "S1 is investor-focused, not a full account of all impacts.", 2: "S1 sets its own requirements where adopted.", 3: "Matters over the short, medium and long term are included." },
      why: "IFRS S1 requires sustainability-related risks and opportunities that could reasonably be expected to affect the entity's cash flows, access to finance or cost of capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-09", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the ISSB.\n1. Its standards focus on information that is useful to investors.\n2. Its standards set emission targets that entities must meet.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the ISSB sets disclosure requirements, not targets.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the standards are aimed at capital markets." },
      why: "ISSB standards require entities to disclose information useful to investors, including any targets they have set; they do not impose targets.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-10", o: "a3e", type: "mc", marks: 2, diff: 3,
      stem: "Elsa, finance director of Tarnby Co, applies IFRS S1 and IFRS S2 for the first time and plans to report only on climate-related matters this year. Is this allowed?",
      options: ["No: all sustainability matters are needed from the start", "Yes: first-year relief allows climate only", "No: IFRS S2 cannot be applied without IFRS S1 in full", "Yes: climate-only reporting is allowed every year"],
      answer: 1,
      wrong: { 0: "The standards give relief in the first annual reporting period.", 2: "The relief is given within IFRS S1 itself.", 3: "The relief applies to the first year only." },
      why: "In its first annual reporting period applying the standards, an entity may disclose information on climate-related risks and opportunities only.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-11", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "When does IFRS S1 normally require sustainability-related financial disclosures to be reported?",
      options: ["At the same time as the financial statements", "Five years after the financial statements are issued", "Only when the government asks for them", "Before the year to which they relate"],
      answer: 0,
      wrong: { 1: "The disclosures must be timely and connected with the statements.", 2: "Where adopted, the standard sets the timing itself.", 3: "They report on the period just ended." },
      why: "IFRS S1 requires the disclosures for the same reporting entity and period, at the same time as the financial statements, with relief in the first year.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-12", o: "a3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are benefits of a global baseline of sustainability disclosures?",
      options: ["Investors can compare companies across countries", "Emissions are certain to fall", "Fewer competing frameworks for companies to follow", "Financial statements are no longer needed", "Every disclosure is checked by the ISSB"],
      answer: [0, 2],
      wrong: { 1: "Disclosure rules do not guarantee lower emissions.", 3: "Sustainability disclosures add to financial statements.", 4: "The ISSB does not check reports." },
      why: "A common baseline makes sustainability information comparable and cuts the cost and confusion of many overlapping frameworks.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-13", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a role of the ISSB?",
      options: ["Developing sustainability disclosure standards", "Consulting the public on its proposals", "Enforcing its standards in each country", "Giving industry-based guidance"],
      answer: 2,
      wrong: { 0: "This is its main role.", 1: "It follows due process with public consultation.", 3: "It provides industry guidance based on the SASB Standards." },
      why: "Like the IASB, the ISSB develops standards through due process; adoption and enforcement are for each jurisdiction.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-14", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "IFRS S1 and IFRS S2 are effective for annual reporting periods beginning on or after which date, where a jurisdiction adopts them?",
      options: ["1 January 2021", "1 January 2024", "1 January 2023", "1 January 2027"],
      answer: 1,
      wrong: { 0: "2021 is when the ISSB was set up, before the standards existed.", 2: "The standards were issued in June 2023, so 2023 periods had already begun.", 3: "This is the effective date of IFRS 18, not of IFRS S1 and S2." },
      why: "The ISSB issued IFRS S1 and IFRS S2 in June 2023, effective for annual periods beginning on or after 1 January 2024, subject to adoption by each jurisdiction.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-15", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "IFRS S1 refers entities to which set of industry-based standards when identifying sustainability-related risks and opportunities?",
      options: ["The SASB Standards", "IFRS Accounting Standards", "International Standards on Auditing", "The IFRS for SMEs"],
      answer: 0,
      wrong: { 1: "IFRS Accounting Standards cover financial statements.", 2: "Auditing standards guide auditors, not disclosures.", 3: "The IFRS for SMEs is an accounting standard for small entities." },
      why: "IFRS S1 requires entities to refer to and consider the SASB Standards, which the ISSB now maintains, for industry-based disclosure topics.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: cases in the specimen's style, TWO of 4, and a grid whose rows share one answer
    {
      id: "a3a-15", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "The government of Brevania is deciding whether its listed companies should stop using the national accounting rules and adopt IFRS Accounting Standards. Many Brevanian companies want to raise money from investors abroad and compete with foreign rivals. The national rules were written to match the country's tax law. Which TWO of the following are advantages of adopting IFRS Accounting Standards for Brevania's listed companies?",
      options: [
        "Foreign investors who already read IFRS statements may lend or invest more cheaply",
        "Their statements will always agree with the figures used for Brevanian tax",
        "Their results can be compared more easily with those of overseas competitors",
        "No national regulator will be needed to enforce the standards"
      ],
      answer: [0, 2],
      wrong: { 1: "IFRS statements are not written for tax; the link to the national tax rules would weaken, not strengthen.", 3: "Standards do not enforce themselves; a national regulator is still needed to make companies follow them." },
      why: "Common standards make statements comparable across borders and familiar to foreign investors, which can lower the cost of capital. They are written for investors, not for tax, and need national enforcement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-15", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Dravenland adopted IFRS Accounting Standards for all listed companies five years ago. This year a large listed retailer, Morsk Co, was found to have overstated its profits for three years by booking sales that never took place. A newspaper claims this proves the standards have failed. Which of the following best explains why adopting the standards alone did not prevent the overstatement?",
      options: [
        "The standards set the accounting but do not audit, enforce or punish breaches",
        "IFRS Accounting Standards do not deal with the recognition of revenue",
        "Listed companies may choose which IFRS Accounting Standards they follow",
        "IFRS Accounting Standards apply only to the consolidated statements of groups"
      ],
      answer: 0,
      wrong: { 1: "IFRS 15 deals fully with revenue; the problem was that the rules were broken, not missing.", 2: "A company reporting under IFRS must follow every applicable standard; it cannot pick and choose.", 3: "IFRS can be required for single-entity statements as well; the scope was not the problem." },
      why: "A complete system of regulation needs more than standards: company law, auditors, stock exchange rules and a regulator that checks and enforces compliance and penalises breaches.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-15", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Under the old national rules of Kestavia, a lease had to be shown in the lessee's statement of financial position only if its term was 75% or more of the asset's useful life. Coldharbour Co, a Kestavian airline, wrote all its aircraft leases for exactly 74% of each aircraft's life, so that none appeared as a liability. What does this illustrate?",
      options: [
        "A weakness of a framework built on principles: it relies on judgement",
        "Substance over form being applied as a principles-based system would",
        "A strength of a framework built on rules: it is more comparable",
        "A weakness of rules: deals can be shaped around a bright line"
      ],
      answer: 3,
      wrong: { 0: "The rule here was a fixed percentage, not a principle needing judgement.", 1: "The airline followed the legal form to avoid a liability, the opposite of substance over form.", 2: "Structuring every lease to 74% made the statements less, not more, comparable with airlines that bore the same risks." },
      why: "Detailed rules with bright lines invite arrangements designed to fall just outside them. A principles-based framework asks what the substance is, so a lease that is in effect financing is shown as a liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-15", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Lena Varga, a technical partner at an audit firm, has found that listed companies apply one requirement of an existing IFRS Accounting Standard in two different ways, and that both are widespread. The standard is otherwise working well, and Lena wants a quick, authoritative answer so that practice becomes consistent. To which body should the issue be referred to develop an interpretation?",
      options: [
        "The IFRS Interpretations Committee",
        "The IFRS Advisory Council",
        "The International Sustainability Standards Board",
        "The IFRS Foundation's Monitoring Board"
      ],
      answer: 0,
      wrong: { 1: "The Advisory Council advises the IASB and the Trustees on priorities; it does not issue interpretations.", 2: "The ISSB writes sustainability disclosure standards, not interpretations of accounting standards.", 3: "The Monitoring Board links the Trustees with public authorities; it does not interpret standards." },
      why: "The IFRS Interpretations Committee deals with divergent or unacceptable practice under existing standards; its interpretations are ratified by the IASB before they take effect.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-16", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about how IFRS Accounting Standards are developed true or false?",
      rows: [
        "An exposure draft of a proposed standard is published for public comment",
        "A discussion paper may be issued before an exposure draft",
        "Interpretations of the IFRS Interpretations Committee are ratified by the IASB",
        "National standard setters may comment on the IASB's proposals"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "The IASB's due process includes an optional discussion paper and a required exposure draft, each open to comment from anyone, national standard setters included. Interpretations need the IASB's ratification.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-16", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Oriel Co is a listed manufacturer with investors in several countries. Its investors ask for sustainability information that is consistent from one company to the next and that shows how sustainability risks could affect Oriel's cash flows and value. Its chair, Ruth Ambler, asks what the International Sustainability Standards Board (ISSB) provides. Which of the following describes it?",
      options: [
        "Rules, set by the IASB, for measuring sustainability costs in profit or loss",
        "Disclosures for all stakeholders on a company's impact on society, set by the IASB",
        "A global baseline of sustainability disclosures for investors, set under the IFRS Foundation",
        "Standards that every country using IFRS Accounting Standards must apply at once"
      ],
      answer: 2,
      wrong: { 0: "The ISSB sets disclosure standards, not measurement rules for the statement of profit or loss, and it is a board separate from the IASB.", 1: "The ISSB's standards are aimed at investors and other providers of capital, and the ISSB is not the IASB.", 3: "Each jurisdiction decides whether and when to require the ISSB's standards." },
      why: "The ISSB, a sister board of the IASB under the IFRS Foundation, issues IFRS Sustainability Disclosure Standards (IFRS S1 and S2): a global baseline of information for investors on sustainability-related risks and opportunities.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a3-01", area: "a",
      o: ["a3a", "a3b", "a3c", "a3d", "a3e"],
      scenario: "Varnia, a mid-sized country, uses its own accounting standards, written by the Varnian Accounting Board. They contain many detailed rules with percentage thresholds and follow the tax code closely. Varnian companies increasingly raise capital abroad, and foreign investors complain that their statements are hard to compare. The finance minister proposes that all listed Varnian companies use IFRS Accounting Standards from 20X8, and that they also report sustainability information under the ISSB's standards. A member of parliament asks who would check that companies comply, and who would settle questions on how a standard should be applied.",
      items: [
        {
          id: "mtq-a3-01-1", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO benefits are listed Varnian companies most likely to gain from IFRS Accounting Standards?",
          options: ["Easier raising of capital from foreign investors", "Taxable profit that is sure to fall", "Statements comparable with foreign peers", "Freedom from the need for an audit", "Standards written around Varnian tax law"],
          answer: [0, 2],
          wrong: { 1: "IFRS does not aim to change tax; any effect depends on Varnian tax law.", 3: "Audit remains a legal requirement.", 4: "IFRS is written for investors, not for one country's tax law." },
          why: "IFRS gives foreign investors statements in a familiar, comparable form, which eases raising capital abroad.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Who would make IFRS compulsory for listed Varnian companies and check that they comply?",
          options: ["The IASB, through inspections", "The IFRS Interpretations Committee", "Varnian law, regulators and auditors", "The ISSB, through its own due process"],
          answer: 2,
          wrong: { 0: "The IASB has no power to require or inspect.", 1: "The Committee interprets standards; it does not enforce them.", 3: "The ISSB writes sustainability standards and enforces nothing." },
          why: "IFRS applies only through national law; securities regulators enforce it and auditors report on each company's statements.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-3", type: "match", marks: 2, diff: 2,
          stem: "Is each feature typical of the current Varnian standards or of IFRS Accounting Standards?",
          rows: ["Percentage thresholds decide the treatment", "Broad principles from a conceptual framework", "More room to structure deals around the rules", "More judgement needed to apply the standards"],
          cols: ["Varnian standards", "IFRS Accounting Standards"],
          answer: [0, 1, 0, 1],
          why: "Varnia's standards are rules-based, with bright lines that invite structuring. IFRS is mainly principles-based and needs more judgement.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-4", type: "mc", marks: 2, diff: 2,
          stem: "After adoption, Varnian companies apply one requirement of an existing IFRS Accounting Standard in different ways. To which body should the Varnian Accounting Board take the question?",
          options: ["The IFRS Interpretations Committee", "The IFRS Advisory Council", "The Monitoring Board", "The ISSB"],
          answer: 0,
          wrong: { 1: "The Advisory Council advises the Trustees and boards on strategy and priorities, not on applying a standard.", 2: "The Monitoring Board links the Trustees to capital market authorities; it does not answer technical questions.", 3: "The ISSB writes sustainability disclosure standards, not accounting standards." },
          why: "The Interpretations Committee considers questions on applying existing standards: it may develop an interpretation for the IASB to approve or publish an agenda decision explaining how the standard applies.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Which statement about the minister's sustainability proposal is correct?",
          options: ["IFRS S1 and S2 already apply in Varnia without any decision", "The ISSB would check each company's sustainability report", "Varnian companies would set emission targets under IFRS S2", "Varnia can choose to require IFRS S1 and S2 by its own law"],
          answer: 3,
          wrong: { 0: "ISSB standards apply only where a jurisdiction adopts them.", 1: "The ISSB writes standards; it does not check reports.", 2: "IFRS S2 requires disclosure of any targets, not the setting of them." },
          why: "IFRS Sustainability Disclosure Standards are a global baseline that each jurisdiction may adopt and enforce through its own law and regulators.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
