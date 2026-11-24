// ACCA FA part A4: The regulatory framework. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).a4 = {
  lessons: {
    a4a: {
      cap: "Who sets the rules",
      tldr: "Reporting is regulated so users can trust and compare it; the IFRS Foundation oversees the IASB and ISSB, helped by two advisory bodies.",
      icon: "law",
      points: [
        { h: "Why regulate at all", t: "Investors and lenders **cannot see inside** a company; they rely on what directors publish. Rules make statements **reliable and comparable**, limit the choices directors can use to flatter results, and protect users." },
        { h: "Sources of regulation", t: "**Company law** (keeping records, preparing and filing accounts), **accounting standards** (how items are recognised, measured and disclosed) and, for listed companies, **stock exchange rules**." },
        { h: "IFRS Foundation", t: "An independent, not-for-profit body. Its **trustees** appoint the members of the standard-setting boards, raise funds, and oversee **governance and due process**. A Monitoring Board of public authorities oversees the trustees." },
        { h: "IASB", t: "The **International Accounting Standards Board** develops and issues **IFRS Accounting Standards**, after public consultation (discussion papers and exposure drafts), and approves interpretations." },
        { h: "ISSB", t: "The **International Sustainability Standards Board**, set up by the IFRS Foundation in 2021, issues **IFRS Sustainability Disclosure Standards**, mainly for **investors**: IFRS S1 (general requirements) and IFRS S2 (climate-related disclosures)." },
        { h: "IFRS Interpretations Committee", t: "Looks at **problems in applying** existing standards, where practice differs or guidance is unclear. It drafts **interpretations**, which take effect once the IASB approves them, or publishes agenda decisions." },
        { h: "IFRS Advisory Council", t: "A forum of users, preparers, auditors, regulators and academics. It **advises** the IASB, the ISSB and the trustees on agenda, priorities and strategy; it sets no standards." }
      ],
      visual: {
        kind: "compare", title: "The IFRS bodies and their jobs",
        cols: ["What it is", "Main job"],
        rows: [
          { h: "IFRS Foundation", cells: ["Trustees, the parent body", "Appoints boards, funds and oversees them"] },
          { h: "IASB", cells: ["Accounting standard-setter", "Issues IFRS Accounting Standards"] },
          { h: "ISSB", cells: ["Sustainability standard-setter", "Issues IFRS Sustainability Disclosure Standards"] },
          { h: "Interpretations Committee", cells: ["Applies existing standards", "Drafts interpretations for IASB approval"] },
          { h: "Advisory Council", cells: ["Broad group of interested parties", "Advises on agenda and priorities"] }
        ]
      },
      terms: [
        { t: "IFRS Foundation", d: "The independent, not-for-profit parent body whose trustees appoint, fund and oversee the IASB and the ISSB." },
        { t: "IASB", d: "The International Accounting Standards Board, which develops and issues IFRS Accounting Standards." },
        { t: "ISSB", d: "The International Sustainability Standards Board, which issues IFRS Sustainability Disclosure Standards." },
        { t: "IFRS Interpretations Committee", d: "The body that deals with questions on applying standards and drafts interpretations for the IASB to approve." },
        { t: "IFRS Advisory Council", d: "A body of varied interested parties that advises the boards and trustees on priorities and strategy." },
        { t: "Exposure draft", d: "A proposed standard published for public comment before the final version is issued." }
      ],
      example: {
        scenario: "Several airlines account differently for loyalty points under the existing revenue standard, because the standard does not spell out the case clearly. Investors complain they cannot compare the airlines.",
        steps: [
          "The question is how to apply an existing standard, so it goes to the IFRS Interpretations Committee.",
          "The Committee studies the issue and either explains how the standard already applies or drafts an interpretation.",
          "A draft interpretation is published for comment, then passed to the IASB.",
          "Once the IASB approves it, every company reporting under IFRS must follow it."
        ],
        answer: "The Interpretations Committee handles the problem, the IASB gives the final approval, and the airlines' figures become comparable again."
      },
      traps: [
        { wrong: "The IFRS Foundation issues the standards.", right: "Its trustees appoint and oversee the boards; the IASB and the ISSB issue the standards." },
        { wrong: "The Advisory Council approves standards.", right: "It only advises; it has no power to issue or approve standards." },
        { wrong: "Interpretations come into force when the Committee agrees them.", right: "They take effect only once the IASB approves them." },
        { wrong: "The ISSB is a committee of the IASB.", right: "It is a separate board alongside the IASB, both under the IFRS Foundation." }
      ],
      check: {
        q: "Which body issues IFRS Sustainability Disclosure Standards?",
        options: ["The IASB", "The ISSB", "The IFRS Advisory Council"],
        answer: 1,
        why: "The International Sustainability Standards Board issues IFRS Sustainability Disclosure Standards; the IASB issues IFRS Accounting Standards."
      }
    },
    a4b: {
      cap: "How IFRS shapes FS",
      tldr: "Standards fix how items are recognised, measured, presented and disclosed; the Conceptual Framework guides but never overrides them.",
      icon: "book",
      points: [
        { h: "What standards decide", t: "IFRS Accounting Standards say **when** an item is recognised, **how** it is measured, **where** it is presented and **what** the notes must disclose. This narrows the choices open to directors." },
        { h: "Principles, not a rulebook", t: "IFRS is mainly **principles-based**: it states aims and principles rather than a rule for every case, so it is harder to dodge by designing transactions around detailed rules. **Judgement** is still needed." },
        { h: "Fair presentation", t: "Applying IFRS, with extra disclosure where needed, is presumed to give a **fair presentation**. A company that complies must say so in an **explicit and unreserved statement** in its notes." },
        { h: "The Conceptual Framework", t: "Sets out the **concepts** behind the standards (users, qualitative characteristics, elements, measurement). It helps the IASB write consistent standards and helps preparers where no standard applies. It is **not a standard** and never overrides one." },
        { h: "When no standard fits", t: "Management uses **judgement** to give relevant, reliable information: first looking at standards that deal with **similar issues**, then at the **Conceptual Framework**." },
        { h: "Choices remain", t: "Some standards allow options (such as cost or revaluation for property) and most need **estimates**, so two compliant companies can still differ. A policy a standard sets out need not be applied where its effect is **immaterial**." },
        { h: "Why it helps", t: "One set of standards gives **comparability** across countries, cheaper reporting for groups, easier access to **foreign investors** and less room for creative accounting. Critics point to cost for small entities." }
      ],
      visual: {
        kind: "flow", title: "Choosing a treatment",
        steps: [
          { h: "A standard covers it", t: "Apply that standard and any approved interpretation" },
          { h: "No standard covers it", t: "Use judgement to give relevant, faithful information" },
          { h: "Look at similar issues", t: "Apply standards dealing with similar or related matters" },
          { h: "Then the Framework", t: "Use its definitions, recognition criteria and measurement concepts" }
        ]
      },
      terms: [
        { t: "IFRS Accounting Standards", d: "The standards issued by the IASB (and earlier IASs still in force) that set recognition, measurement, presentation and disclosure." },
        { t: "Conceptual Framework", d: "The IASB's statement of the concepts behind financial reporting; it guides standard-setting but is not itself a standard." },
        { t: "Principles-based", d: "Standards built on stated aims and principles that need judgement, rather than detailed rules for every case." },
        { t: "Fair presentation", d: "Showing faithfully the effects of transactions and events in line with the definitions and recognition criteria of IFRS." },
        { t: "Statement of compliance", d: "An explicit and unreserved note that the statements comply with IFRS, made only if every requirement is met." }
      ],
      example: {
        scenario: "Tamsin, finance director of Holbeck Ltd, must account for a new kind of carbon credit that no IFRS Accounting Standard deals with directly.",
        steps: [
          "Check whether any standard or interpretation covers the item: none does.",
          "Use judgement to develop a policy that gives relevant information and represents the credits faithfully.",
          "Look at standards on similar items, such as those for intangible assets or inventory.",
          "Test the result against the Conceptual Framework's definition of an asset and its recognition criteria.",
          "Apply the chosen policy consistently and disclose it."
        ],
        answer: "Holbeck builds its policy from similar standards and the Conceptual Framework, then applies and discloses it consistently."
      },
      traps: [
        { wrong: "The Conceptual Framework overrides a standard it conflicts with.", right: "The standard applies; the Framework is not a standard." },
        { wrong: "Complying with IFRS makes every company's statements identical.", right: "Options and estimates remain, so judgement still produces differences." },
        { wrong: "A company may claim IFRS compliance while ignoring one standard.", right: "The statement of compliance is allowed only if every requirement is met." },
        { wrong: "Principles-based means no rules at all.", right: "Standards still set requirements; they rest on principles and need judgement to apply." }
      ],
      check: {
        q: "If no IFRS Accounting Standard applies to a transaction, what should management do first?",
        options: ["Leave the transaction out", "Use judgement, looking at standards on similar issues", "Ask the auditor to choose a treatment"],
        answer: 1,
        why: "Management develops a policy by judgement, drawing first on standards dealing with similar issues and then on the Conceptual Framework."
      }
    }
  },
  questions: [
    // a4a: why regulate; the IFRS bodies
    {
      id: "a4a-01", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Which body develops and issues IFRS Accounting Standards?",
      options: ["The trustees of the IFRS Foundation", "The International Accounting Standards Board", "The IFRS Interpretations Committee", "The IFRS Advisory Council"],
      answer: 1,
      wrong: { 0: "The trustees appoint, fund and oversee the boards; they do not write standards.", 2: "The Committee deals with applying existing standards and drafts interpretations.", 3: "The Advisory Council only advises on priorities and strategy." },
      why: "The IASB is the independent board that develops IFRS Accounting Standards through public consultation and issues them.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-02", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "IFRS S2, which deals with climate-related disclosures, was issued by ________.\nWhich words correctly complete this sentence?",
      options: ["the IFRS Interpretations Committee of the IFRS Foundation", "the International Accounting Standards Board", "the IFRS Advisory Council", "the International Sustainability Standards Board"],
      answer: 3,
      wrong: { 0: "The Committee interprets existing accounting standards; it issues no standards.", 1: "The IASB issues IFRS Accounting Standards, not sustainability disclosure standards.", 2: "The Advisory Council gives advice and issues nothing." },
      why: "The ISSB, set up by the IFRS Foundation in 2021, issues IFRS Sustainability Disclosure Standards, including IFRS S1 and IFRS S2.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-03", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Match each body to its main role.",
      rows: ["IFRS Interpretations Committee", "International Sustainability Standards Board", "IFRS Foundation trustees", "IFRS Advisory Council"],
      cols: ["Appoint, fund and oversee the boards", "Advise on agenda and priorities", "Deal with problems in applying standards", "Issue sustainability disclosure standards"],
      answer: [2, 3, 0, 1],
      why: "The trustees govern the structure; the Advisory Council gives advice; the Interpretations Committee handles questions on applying existing standards; the ISSB issues IFRS Sustainability Disclosure Standards.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-04", o: "a4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are reasons why financial reporting is regulated?",
      options: [
        "To guarantee that companies remain profitable",
        "To make statements of different companies comparable",
        "To remove the need for an external audit",
        "To protect users who cannot check the figures themselves",
        "To let directors pick whichever treatment suits them"
      ],
      answer: [1, 3],
      wrong: { 0: "Regulation governs how results are reported, not whether a company makes a profit.", 2: "Regulation and audit work together; rules do not replace an independent check.", 4: "Regulation narrows directors' choices; free choice is what it is meant to prevent." },
      why: "Outside users rely on information prepared by directors. Regulation makes that information reliable and comparable, protecting users and limiting the room for flattering results.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-05", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "A draft interpretation prepared by the IFRS Interpretations Committee comes into force once ________.\nWhich words correctly complete this sentence?",
      options: ["the IFRS Advisory Council endorses it", "the IASB approves it", "the ISSB adopts it", "a majority of listed companies accept it"],
      answer: 1,
      wrong: { 0: "The Advisory Council advises; it has no power to approve interpretations.", 2: "The ISSB deals with sustainability disclosures, not accounting interpretations.", 3: "Interpretations are not put to a vote of companies." },
      why: "The Interpretations Committee drafts interpretations of IFRS Accounting Standards, but they are issued only after the IASB approves them.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-06", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The trustees of the IFRS Foundation appoint the members of the IASB.\n2. The IFRS Advisory Council issues IFRS Accounting Standards.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the Advisory Council only advises, and statement 1 is right.", 2: "Statement 2 is wrong: the IASB, not the Advisory Council, issues the standards.", 3: "Statement 1 is right: appointing board members is one of the trustees' jobs." },
      why: "The trustees appoint, fund and oversee the IASB and the ISSB. The Advisory Council gives advice; it issues nothing.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-07", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Priya, an accountant at Kestrel Logistics, finds that companies in her industry apply an existing IFRS Accounting Standard to the same kind of contract in three different ways, because the standard is unclear on the point. Which body should consider the issue?",
      options: ["The IFRS Advisory Council", "The International Sustainability Standards Board", "The IFRS Interpretations Committee", "The Monitoring Board"],
      answer: 2,
      wrong: { 0: "The Advisory Council advises on priorities and strategy, not on applying a standard.", 1: "The ISSB sets sustainability disclosure standards, not accounting treatments.", 3: "The Monitoring Board oversees the trustees; it does not deal with technical questions." },
      why: "Differing practice in applying an existing standard is exactly what the IFRS Interpretations Committee is for: it explains the requirement or drafts an interpretation for the IASB to approve.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-08", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a role of the trustees of the IFRS Foundation?",
      options: ["Appointing members of the IASB and the ISSB", "Raising the funds the organisation needs", "Overseeing governance and due process", "Writing the text of new accounting standards"],
      answer: 3,
      wrong: { 0: "Appointing board members is a core job of the trustees.", 1: "The trustees are responsible for financing the organisation.", 2: "The trustees oversee the boards' governance and their consultation process." },
      why: "The trustees govern the organisation: they appoint, fund and oversee the boards. The technical work of writing accounting standards is done by the IASB.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-09", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the International Sustainability Standards Board true or false?",
      rows: [
        "It was set up within the IFRS Foundation",
        "Its standards replace IFRS Accounting Standards",
        "Its standards are aimed mainly at the needs of investors",
        "It is a sub-committee of the IASB"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The ISSB is a board of the IFRS Foundation, alongside (not under) the IASB. Its sustainability disclosure standards add to IFRS Accounting Standards rather than replacing them, and are written mainly for investors.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-10", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Why does the IASB publish an exposure draft before issuing a new standard?",
      options: [
        "To invite comments from the public before the standard is finalised",
        "To tell auditors which listed companies will be inspected next year",
        "To give the IFRS Advisory Council a vote on the final text",
        "To let each country decide the standard's effective date"
      ],
      answer: 0,
      wrong: { 1: "Exposure drafts are proposals for standards, not inspection plans.", 2: "The Advisory Council advises; the IASB itself votes to issue standards.", 3: "The effective date is set by the IASB, though countries decide how to adopt IFRS." },
      why: "Due process requires public consultation: the exposure draft sets out the proposed standard so investors, preparers, auditors and others can comment before the IASB finalises it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-11", o: "a4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements describe the IFRS Advisory Council?",
      options: [
        "It advises the boards and trustees on agenda and priorities",
        "It approves IFRS Accounting Standards before they are issued",
        "Its members come from many groups, such as users, preparers and regulators",
        "It answers questions on how existing standards should be applied",
        "It issues IFRS Sustainability Disclosure Standards"
      ],
      answer: [0, 2],
      wrong: { 1: "The IASB issues accounting standards; the Advisory Council has no approval power.", 3: "Questions on applying standards go to the IFRS Interpretations Committee.", 4: "Sustainability disclosure standards are issued by the ISSB." },
      why: "The Advisory Council is a broad forum of interested parties that advises the IASB, the ISSB and the trustees; it sets and approves nothing.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-12", o: "a4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following regulate how a listed company prepares its financial statements?",
      options: [
        "National company law",
        "The company's staff handbook",
        "Accounting standards adopted in its country",
        "Its bank's internal lending policy",
        "A trade association's marketing code"
      ],
      answer: [0, 2],
      wrong: { 1: "A staff handbook sets internal working rules, not reporting rules.", 3: "A lender's policy governs its loans; it does not regulate the company's statements.", 4: "A marketing code is about advertising, not financial reporting." },
      why: "Company law sets duties such as keeping records and preparing and filing accounts, and accounting standards (such as IFRS where adopted) set recognition, measurement and disclosure. Stock exchange rules add to these for listed companies.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-13", o: "a4a", type: "match", marks: 2, diff: 3,
      stem: "Which body carries out each task?",
      rows: [
        "Publishes an agenda decision explaining how an existing standard applies",
        "Approves a new interpretation of an accounting standard",
        "Appoints the members of the ISSB"
      ],
      cols: ["IFRS Foundation trustees", "IASB", "IFRS Interpretations Committee"],
      answer: [2, 1, 0],
      why: "The Interpretations Committee explains how standards apply, through agenda decisions or draft interpretations; the IASB approves interpretations; the trustees appoint the members of both boards.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-14", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "If there were no rules, two companies with identical transactions could report very different profits. Users would then lose ________.\nWhich word correctly completes this sentence?",
      options: ["liquidity", "comparability", "materiality", "solvency"],
      answer: 1,
      wrong: { 0: "Liquidity is a company's ability to meet short-term debts, not a quality of reporting.", 2: "Materiality is about which items matter to decisions, not about consistent methods across companies.", 3: "Solvency is a financial position, not something regulation of reporting provides." },
      why: "Regulation limits the treatments companies may use, so users can compare the figures of different companies. Without it, differences in method would hide real differences in performance.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-15", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about the International Sustainability Standards Board is correct?",
      options: [
        "It was set up by national tax authorities to collect carbon levies",
        "It is part of the IASB and issues IFRS Accounting Standards",
        "It audits the sustainability reports of listed companies",
        "The IFRS Foundation set it up to issue sustainability standards"
      ],
      answer: 3,
      wrong: { 0: "The ISSB is not a government or tax body.", 1: "It is a separate board, and IFRS Accounting Standards come from the IASB.", 2: "The ISSB sets standards; it does not audit anyone's reports." },
      why: "The IFRS Foundation set up the ISSB in 2021 to develop a global baseline of sustainability disclosures for investors, issued as IFRS Sustainability Disclosure Standards.",
      rev: ["solve", "fact"]
    },

    // a4b: how IFRS Accounting Standards shape financial statements
    {
      id: "a4b-01", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "Applying IFRS Accounting Standards, with extra disclosure where needed, is presumed to result in ________.\nWhich words correctly complete this sentence?",
      options: ["a tax-efficient profit figure", "statements that need no audit", "a fair presentation", "a guaranteed share price"],
      answer: 2,
      wrong: { 0: "Standards aim at faithful reporting, not at lowering tax.", 1: "Compliance does not remove audit requirements set by law.", 3: "Standards cannot guarantee any share price." },
      why: "Financial statements that apply IFRS, with additional disclosure when needed, are presumed to give a fair presentation of the entity's position, performance and cash flows.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-02", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "A requirement in an IFRS Accounting Standard appears to conflict with a concept in the Conceptual Framework. What should a company preparing its statements do?",
      options: [
        "Follow the Conceptual Framework, as it overrides standards",
        "Follow the standard, as the Framework is not a standard",
        "Choose whichever gives the higher profit",
        "Ignore both and follow local tax rules"
      ],
      answer: 1,
      wrong: { 0: "The Conceptual Framework is not a standard and does not override any standard.", 2: "Picking the more flattering answer is not permitted and breaks neutrality.", 3: "Tax rules do not decide how IFRS statements are prepared." },
      why: "The Conceptual Framework guides the IASB and helps preparers where no standard applies, but it has no authority over a standard. Where they conflict, the standard's requirement applies.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-03", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "No IFRS Accounting Standard deals with a transaction that Coldwell Ltd has entered into. In developing an accounting policy, which source should its directors consider first?",
      options: [
        "The Conceptual Framework's definitions and concepts",
        "The accounting policy adopted by its largest competitor",
        "IFRS Accounting Standards dealing with similar issues",
        "The treatment that gives the lowest tax charge"
      ],
      answer: 2,
      wrong: { 0: "The Framework is used, but after standards dealing with similar issues.", 1: "A competitor's policy is not an authoritative source.", 3: "Tax effects do not decide the accounting treatment." },
      why: "Management uses judgement, looking first at the requirements of standards that deal with similar and related issues, and then at the definitions and concepts in the Conceptual Framework.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-04", o: "a4b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following do IFRS Accounting Standards set out?",
      options: [
        "The price at which goods must be sold",
        "How items are recognised and measured",
        "Which audit firm a company must appoint",
        "What information the notes must disclose",
        "The dividend a company must pay"
      ],
      answer: [1, 3],
      wrong: { 0: "Pricing is a business decision; standards deal with reporting.", 2: "Appointing auditors is a matter for company law and shareholders.", 4: "Dividends are decided by directors and shareholders within company law." },
      why: "Standards govern reporting: when an item is recognised, how it is measured, how it is presented and what is disclosed in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-05", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about IFRS Accounting Standards true or false?",
      rows: [
        "Some standards allow a choice, such as cost or revaluation for property",
        "A company may claim compliance while ignoring one standard it dislikes",
        "A policy a standard sets out need not be applied where its effect is immaterial",
        "IFRS can be used only by companies listed in one country"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Standards allow some options, and a policy they set out need not be applied where its effect is immaterial. A statement of compliance needs every requirement to be met. IFRS is used in many countries, by listed and some unlisted entities.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-06", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. IFRS Accounting Standards are mainly principles-based.\n2. The Conceptual Framework helps the IASB develop standards based on consistent concepts.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: guiding the IASB is a main purpose of the Framework.", 1: "Statement 1 is also right: IFRS rests on principles needing judgement rather than detailed rules.", 3: "Both statements are right." },
      why: "IFRS states principles and aims rather than a rule for every case, and the Conceptual Framework gives the IASB consistent concepts to build each standard on.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-07", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "Ola, finance director of Brightwater plc, thinks following one requirement of a standard would make the statements slightly less useful, and wants to depart from it. When may a company depart from a requirement of IFRS?",
      options: [
        "Whenever the directors think a different treatment is more useful",
        "Whenever the auditor agrees to the departure in writing",
        "Only if the item is material and the departure raises reported profit",
        "Only where compliance would be so misleading it defeats their aim"
      ],
      answer: 3,
      wrong: { 0: "Directors' preference is not enough; departures are allowed only in extremely rare cases.", 1: "An auditor's agreement does not create a right to depart from a standard.", 2: "Raising profit is never a ground for departure." },
      why: "A departure is allowed only in extremely rare circumstances where compliance would be so misleading that it conflicts with the objective of financial statements, and it must be disclosed. A slight loss of usefulness does not qualify.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-08", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "Halvard Group has subsidiaries in eleven countries, all of which report under IFRS. Which is the most likely benefit to the group?",
      options: [
        "It no longer needs to prepare tax computations",
        "Its subsidiaries will all report the same profit",
        "It can raise capital more easily from foreign investors",
        "It no longer has to follow any of the local company laws"
      ],
      answer: 2,
      wrong: { 0: "Tax is computed under tax law, which IFRS does not replace.", 1: "Common standards make figures comparable, not equal.", 3: "Local company law still applies alongside accounting standards." },
      why: "One set of global standards makes statements familiar and comparable to investors worldwide, which lowers the cost of raising finance abroad and of preparing group statements.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-09", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main advantage of a principles-based approach to accounting standards over a rules-based one?",
      options: [
        "It removes the need for judgement by preparers",
        "It is harder to get round with cleverly structured deals",
        "It gives a single correct figure for every estimate",
        "It means companies need not disclose their accounting policies"
      ],
      answer: 1,
      wrong: { 0: "Principles need more judgement, not less.", 2: "Estimates still need judgement under either approach.", 3: "Accounting policies must still be disclosed." },
      why: "Detailed rules invite transactions structured to fall just outside them. Principles focus on the aim and the substance, so they are harder to avoid, though they rely more on judgement.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-10", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Morrow Ltd and Pell Ltd both comply fully with IFRS Accounting Standards, yet their statements are not fully comparable. What is the most likely reason?",
      options: [
        "One of them must have broken a standard",
        "IFRS applies only to the larger of the two",
        "Standards allow some choices and need estimates",
        "The Conceptual Framework gives each company its own rules"
      ],
      answer: 2,
      wrong: { 0: "Differences can arise without any breach of standards.", 1: "Size does not decide whether IFRS applies once a company reports under it.", 3: "The Framework sets shared concepts, not separate rules for each company." },
      why: "Standards allow some options (such as cost or revaluation models) and need estimates such as useful lives, so full compliance still leaves room for differences between companies.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-11", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Does each item describe an IFRS Accounting Standard or the Conceptual Framework?",
      rows: [
        "Sets out the qualities that make information useful",
        "Requires a particular basis for measuring inventory",
        "Defines an asset and a liability for use in setting standards",
        "Must be followed by a company claiming compliance with IFRS"
      ],
      cols: ["Accounting standard", "Conceptual Framework"],
      answer: [1, 0, 1, 0],
      why: "The Conceptual Framework sets out concepts such as the qualitative characteristics and the definitions of the elements. Standards set specific requirements, such as inventory measurement, that must all be met to claim compliance.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-12", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "A company whose financial statements comply with IFRS Accounting Standards must include ________ in its notes.\nWhich words correctly complete this sentence?",
      options: ["a certificate from the IASB", "an explicit and unreserved statement of compliance", "a list of every shareholder", "a forecast of next year's profit and its main assumptions"],
      answer: 1,
      wrong: { 0: "The IASB does not certify individual companies.", 2: "A list of shareholders is not a disclosure IFRS requires in the notes.", 3: "IFRS does not require profit forecasts." },
      why: "A company that meets every requirement of IFRS must say so in an explicit and unreserved statement; it may not describe its statements as compliant unless they meet all the requirements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-13", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "How do accounting standards most directly reduce the scope for creative accounting?",
      options: [
        "By requiring every company to use the same auditor",
        "By fixing the profit each company must report",
        "By banning all estimates in financial statements",
        "By narrowing the range of permitted treatments"
      ],
      answer: 3,
      wrong: { 0: "Standards do not choose auditors.", 1: "Standards set methods, not results.", 2: "Estimates are unavoidable; standards guide how they are made." },
      why: "Creative accounting uses free choice of method to flatter results. Standards limit the treatments allowed and require disclosure, so directors have less room to present figures as they please.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-14", o: "a4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are fair criticisms of having accounting standards?",
      options: [
        "They make statements less comparable between companies",
        "Complying can be costly, especially for small entities",
        "They let directors choose any treatment they want",
        "They cannot foresee every situation, so judgement is still needed",
        "They remove all estimates from financial statements"
      ],
      answer: [1, 3],
      wrong: { 0: "Standards improve comparability; that is their main aim.", 2: "Standards restrict directors' choices.", 4: "Estimates remain; standards cannot remove uncertainty." },
      why: "Standards bring a compliance cost that weighs most on small entities, and no set of standards can cover every case, so judgement, and with it some inconsistency, remains.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-15", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of the Conceptual Framework for Financial Reporting?",
      options: [
        "To replace individual standards with one set of principles",
        "To help the IASB develop standards based on consistent concepts",
        "To set the rules auditors follow when testing accounts",
        "To decide how much tax each company owes on its profits"
      ],
      answer: 1,
      wrong: { 0: "The Framework sits behind the standards; it does not replace them.", 2: "Auditing has its own standards; the Framework is about reporting concepts.", 3: "Tax is set by tax law, not by the Framework." },
      why: "The Framework sets out the concepts behind financial reporting so the IASB can develop consistent standards; it also helps preparers develop policies where no standard applies.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-16", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the bodies that set IFRS Accounting Standards true or false?",
      rows: [
        "The IASB develops and issues IFRS Accounting Standards",
        "The IFRS Foundation oversees the work of the IASB",
        "The IFRS Interpretations Committee answers questions on applying the standards",
        "The IFRS Advisory Council advises the IASB and the Trustees"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. The Foundation's Trustees oversee and fund the IASB, which issues the standards; the Interpretations Committee deals with questions of application; the Advisory Council gives advice from a wide range of interested parties.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
