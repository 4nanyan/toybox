// ACCA AA part A3: Corporate governance and audit committees. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).a3 = {
  lessons: {
    a3a: {
      cap: "Why governance matters",
      tldr: "Corporate governance is how companies are directed and controlled; it protects owners and others and shapes the audit.",
      icon: "building",
      points: [
        { h: "What it is", t: "**Corporate governance** is the system by which companies are **directed and controlled**: who decides, who oversees them, and how they answer to owners and others." },
        { h: "Why it exists", t: "It responds to the **agency problem**: when **ownership and control** are separated, owners need ways to make sure directors act in the company's interests, not their own." },
        { h: "For shareholders", t: "Good governance protects their **investment**, gives them **reliable information** and a **voice** (votes on directors and auditors), and makes **misconduct** less likely." },
        { h: "For other stakeholders", t: "Lenders, employees, suppliers and the public also gain from honest, well-run companies: **fewer collapses**, fairer dealing, sound **risk management**." },
        { h: "For auditors", t: "Governance shapes the **control environment** the auditor assesses. Strong oversight lowers the risk of material misstatement; weak oversight raises it, including **fraud risk**." },
        { h: "Those charged with governance", t: "The people who **oversee** the company's direction and reporting, usually the **board** and its **audit committee**. The auditor **communicates** key audit matters to them." },
        { h: "Codes, not laws (often)", t: "Many countries set governance through **codes** for listed companies, applied on a **comply or explain** basis, alongside some rules in law." }
      ],
      visual: {
        kind: "flow",
        title: "Why governance is needed",
        steps: [
          { h: "Separation", t: "Owners do not run the company" },
          { h: "Agency risk", t: "Directors may serve themselves" },
          { h: "Governance", t: "Board structure, committees, disclosure, controls" },
          { h: "Trust", t: "Owners and others can rely on the company" }
        ]
      },
      terms: [
        { t: "Corporate governance", d: "The system by which companies are directed and controlled." },
        { t: "Those charged with governance", d: "The people responsible for overseeing a company's strategic direction and its accountability, including financial reporting." },
        { t: "Comply or explain", d: "An approach where companies follow a governance code or explain publicly why they have not." },
        { t: "Control environment", d: "The attitudes, awareness and actions of those charged with governance and management towards internal control." }
      ],
      example: {
        scenario: "At Morrow Bay Hotels Co, a listed company, the founder is both chair and chief executive, and the board has no independent directors. The auditor is planning this year's audit.",
        steps: [
          "Governance: one person controls both running the company and leading the board that oversees it.",
          "Shareholders: no independent voice challenges the founder.",
          "Auditor: the control environment is weak, as no one oversees the top.",
          "Effect: the auditor assesses a higher risk of management override and plans more scepticism."
        ],
        answer: "Weak governance at Morrow Bay matters to shareholders and raises audit risk, so the auditor responds in planning."
      },
      traps: [
        { wrong: "Governance is only about the law.", right: "Much governance practice comes from codes applied on a comply or explain basis." },
        { wrong: "Governance matters only to shareholders.", right: "Lenders, staff, suppliers and auditors all rely on it." },
        { wrong: "The auditor is responsible for the company's governance.", right: "The board is; the auditor considers governance when assessing risk." },
        { wrong: "Those charged with governance are the auditors.", right: "They are the board and its committees." }
      ],
      check: {
        q: "What does corporate governance describe?",
        options: ["How a company is directed and controlled", "How the audit is planned", "How taxes are calculated"],
        answer: 0,
        why: "Corporate governance is the system by which companies are directed and controlled."
      }
    },
    a3b: {
      cap: "Governance codes",
      tldr: "International codes such as the OECD principles stress shareholder rights, disclosure and a board that oversees management.",
      icon: "globe",
      points: [
        { h: "OECD principles", t: "The **G20/OECD Principles of Corporate Governance** set out what a good framework covers. They are **principles**, not rules, for governments and companies to build on." },
        { h: "Their main themes", t: "An effective **framework**; **shareholder rights and fair treatment**; **institutional investors and markets**; **disclosure and transparency**; the **board's responsibilities**; **sustainability and resilience**." },
        { h: "Shareholder rights", t: "Shareholders should be able to **vote** on key matters, such as electing directors and appointing auditors, and **minority** and foreign shareholders treated **fairly**." },
        { h: "Disclosure", t: "Timely, accurate disclosure of **results, ownership, governance and risks**, with an **annual independent audit** by a competent, independent auditor." },
        { h: "The board", t: "The board should act **in good faith**, guide **strategy and risk policy**, oversee **internal control**, ensure the **integrity of reporting** (including an independent audit) and judge independently of management. Codes such as the **UK Code** add:" },
        { h: "Board structure", t: "Separate **chair** and **chief executive**; at least **half the board, excluding the chair**, independent NEDs (UK Code); **committees** for audit, pay and nominations; regular **re-election** and **evaluation**; NEDs paid a **fee**, not share options." },
        { h: "Independent NEDs", t: "Unlikely to be **independent** if, for example, **recently employed** there, in a **material business relationship**, with **close family ties** to directors, **representing a major shareholder**, on **performance pay** or serving **over nine years**. A board that disagrees must **explain** why." },
        { h: "What matters to auditors", t: "Independent oversight of reporting, an **audit committee**, sound **internal control**, and **transparency** with the auditor all lower audit risk." }
      ],
      visual: {
        kind: "compare",
        title: "Good-practice board features",
        cols: ["Feature", "Why it matters"],
        rows: [
          { h: "Chair and CEO split", cells: ["Different people", "No one person holds unchecked power"] },
          { h: "Independent NEDs", cells: ["Enough to challenge executives", "Objective oversight of management"] },
          {
            h: "Audit committee",
            cells: ["Independent NEDs, financial expertise", "Oversees reporting and the auditor"]
          },
          { h: "Remuneration committee", cells: ["Independent NEDs", "No one sets their own pay"] },
          { h: "Nomination committee", cells: ["Majority independent", "Fair, open board appointments"] }
        ]
      },
      terms: [
        { t: "Non-executive director (NED)", d: "A board member who does not manage the company day to day and provides independent oversight." },
        { t: "Independent non-executive director", d: "A non-executive with no relationships or circumstances likely to affect their judgement." },
        { t: "Remuneration committee", d: "A board committee of independent non-executives that sets executive directors' pay." },
        { t: "Nomination committee", d: "A board committee that leads the process for appointing new directors." }
      ],
      example: {
        scenario: "Kestwick Brands Co proposes Lionel as an independent non-executive director. He retired as the company's sales director two years ago and still receives a performance bonus from it.",
        steps: [
          "Recent employment: he was an executive only two years ago.",
          "Pay: a performance bonus links his rewards to the results he would oversee.",
          "Test: codes treat both as likely to affect independence.",
          "Conclusion: Lionel should not count as independent."
        ],
        answer: "Lionel may join as a non-executive, but not as an independent one."
      },
      traps: [
        { wrong: "The OECD principles are binding law.", right: "They are principles for governments and companies to build on." },
        { wrong: "Any non-executive is independent.", right: "Relationships such as recent employment or family ties can impair independence." },
        { wrong: "The chief executive should chair the board.", right: "Codes recommend separate people in the two roles." },
        { wrong: "Executives sit on the remuneration committee.", right: "It is made up of independent non-executives." }
      ],
      check: {
        q: "Who should normally make up a remuneration committee?",
        options: ["Executive directors", "Independent non-executive directors", "The external auditors"],
        answer: 1,
        why: "Independent non-executives set executive pay so that no director decides their own remuneration."
      }
    },
    a3c: {
      cap: "Directors and auditors",
      tldr: "Directors must manage risk, run sound internal control and review it; auditors report deficiencies and key findings to governance.",
      icon: "shield",
      points: [
        { h: "Directors' duties", t: "The **board** is responsible for **risk management** and **internal control**: setting risk appetite, making sure controls work, and reviewing their **effectiveness** at least once a year." },
        { h: "Reporting on it", t: "Governance codes expect directors to **report to shareholders** on how they manage risk and review internal control, and on how they have applied the code." },
        { h: "Reliable reporting", t: "Directors must make sure the company keeps **adequate records** and prepares financial statements that give a **true and fair view**." },
        { h: "Auditor: communicate (ISA 260)", t: "The auditor tells **those charged with governance** about its **responsibilities**, the **planned scope and timing**, **significant findings** (difficulties, uncorrected misstatements, accounting judgements) and, for listed entities, **independence**." },
        { h: "Auditor: deficiencies (ISA 265)", t: "The auditor reports **significant deficiencies** in internal control to those charged with governance **in writing**, and tells management of other deficiencies worth their attention." },
        { h: "Not an opinion on controls", t: "In an audit of financial statements the auditor considers controls to **plan the audit**, but does **not** give an opinion on whether internal control is **effective**." },
        { h: "Other reporting", t: "The auditor **reads** the governance statement as part of the other information, and in some countries **reviews** specific code statements. For listed entities, **key audit matters** are reported." },
        { h: "Misstated other information", t: "If the governance statement seems **materially misstated**, the auditor **discusses it with management**; if uncorrected, tells **those charged with governance** and describes it in the report. The opinion on the statements is **not modified** for it." }
      ],
      visual: {
        kind: "compare",
        title: "Who does what on control and governance",
        cols: ["Directors", "Auditor"],
        rows: [
          { h: "Internal control", cells: ["Design, run and review it", "Assess it to plan the audit"] },
          { h: "Deficiencies", cells: ["Fix them", "Report significant ones in writing"] },
          {
            h: "Reporting",
            cells: ["Report to shareholders on risk and control", "Read governance statement; report inconsistencies"]
          },
          {
            h: "Communication",
            cells: ["Oversee the audit relationship", "Communicate scope, findings, independence"]
          }
        ]
      },
      terms: [
        { t: "Significant deficiency", d: "A weakness in internal control that, in the auditor's judgement, is important enough to merit the attention of those charged with governance." },
        { t: "Risk management", d: "How a company identifies, assesses and responds to the risks that could stop it achieving its objectives." },
        { t: "Risk appetite", d: "The amount and type of risk a company is willing to accept in pursuing its objectives." },
        { t: "Key audit matters", d: "The matters that, in the auditor's judgement, were most significant in the audit of a listed entity's statements, described in the auditor's report." }
      ],
      example: {
        scenario: "During the audit of Brookfield Pharma Co, the auditor finds that one finance clerk can both set up new suppliers and approve payments to them. No compensating control exists.",
        steps: [
          "Directors: responsible for designing controls that separate these duties.",
          "Auditor: judges this a significant deficiency, as fictitious suppliers could be paid.",
          "Communication: report it in writing to the audit committee, with its effect.",
          "Audit: plan more substantive testing of payments, as controls cannot be relied on.",
          "Limit: the auditor does not give an opinion on internal control as a whole."
        ],
        answer: "The directors must fix the weakness; the auditor reports it in writing and adjusts the audit."
      },
      traps: [
        { wrong: "The auditor is responsible for the company's internal control.", right: "The directors are; the auditor assesses it to plan the audit." },
        { wrong: "Significant deficiencies can be mentioned orally.", right: "ISA 265 requires them in writing to those charged with governance." },
        { wrong: "An audit gives an opinion on internal control.", right: "A financial statement audit does not, though controls are considered." },
        { wrong: "Directors review controls only when something goes wrong.", right: "Codes expect a review at least annually." }
      ],
      check: {
        q: "How must the auditor report significant deficiencies in internal control to those charged with governance?",
        options: ["Orally, at the year-end meeting", "In writing", "Only in the auditor's report"],
        answer: 1,
        why: "ISA 265 requires significant deficiencies to be communicated in writing to those charged with governance on a timely basis."
      }
    },
    a3d: {
      cap: "Fixing weak governance",
      tldr: "In a scenario, spot each governance weakness, explain why it matters and recommend the change good practice expects.",
      icon: "target",
      points: [
        { h: "How to answer", t: "**Identify** the weakness from the facts, **explain** why it matters, then **recommend** the specific change. One mark for each is a common pattern." },
        { h: "Concentrated power", t: "One person is **chair and chief executive**. Risk: no one challenges them. Fix: **split** the roles and appoint an **independent chair**." },
        { h: "No senior independent director", t: "No one else on the board hears concerns about the chair. Fix: appoint an **independent NED** as **senior independent director**, who also leads the NEDs' **yearly appraisal of the chair**." },
        { h: "Board make-up", t: "Mostly executives, NEDs **not independent**, or a NED **overstretched** by other roles. Risk: weak challenge. Fix: enough **genuinely independent** NEDs (UK Code: half the board, excluding the chair), each with **enough time** for the role." },
        { h: "Pay", t: "Executives set **their own pay**, bonuses reward **short-term** profit and cannot be **recovered**, or **notice periods** are long. Fix: a **remuneration committee** of independent NEDs; long-term measures, **deferral and clawback**; notice of **one year or less**." },
        { h: "Audit oversight", t: "**No audit committee**, or the **finance director** or **board chair** sits on it. Risk: reporting and the auditor lack independent oversight. Fix: **independent NEDs** only, one with **financial expertise**." },
        { h: "Internal audit and whistleblowing", t: "**No internal audit** in a large or complex company, or no **confidential way** for staff to raise concerns. Fix: the audit committee **considers each year** whether internal audit is needed; set up **whistleblowing arrangements** that are reviewed." },
        { h: "Re-election, evaluation, succession", t: "Directors **never stand for re-election**, or only **two retire by rotation** each AGM; no board **evaluation**; no plan for **replacing key directors**. Fix: **every director re-elected annually**, a formal **annual evaluation** and a nomination committee's **succession plan**." }
      ],
      visual: {
        kind: "flow",
        title: "Answering a governance scenario",
        steps: [
          { h: "Spot", t: "The fact that breaks good practice" },
          { h: "Explain", t: "Why it puts shareholders or reporting at risk" },
          { h: "Recommend", t: "The change good practice expects" }
        ]
      },
      terms: [
        { t: "Executive director", d: "A director who is also an employee with management responsibilities in the company." },
        { t: "Board evaluation", d: "A formal review of how well the board, its committees and its directors are performing." },
        { t: "Internal audit function", d: "A function that assesses and helps improve a company's governance, risk management and internal control." }
      ],
      example: {
        scenario: "Harlowe Engineering Co is listed. Its chief executive, Dominic, also chairs the board. Four of six directors are executives. Executive pay is set by Dominic and the finance director. The audit committee is the finance director and one NED.",
        steps: [
          "Weakness: CEO is chair. Fix: split the roles; appoint an independent chair.",
          "Weakness: board dominated by executives. Fix: appoint more independent NEDs.",
          "Weakness: executives set their own pay. Fix: a remuneration committee of independent NEDs.",
          "Weakness: finance director on the audit committee, too few members. Fix: independent NEDs only, at least one with financial expertise."
        ],
        answer: "Four weaknesses, each explained with a specific recommendation."
      },
      traps: [
        { wrong: "Just list the weaknesses.", right: "Explain the risk and give a specific recommendation for each." },
        { wrong: "Recommend 'improve governance'.", right: "Say exactly what should change, such as splitting the chair and CEO roles." },
        { wrong: "The finance director should sit on the audit committee.", right: "Executives may attend by invitation but should not be members." },
        { wrong: "Any NED makes the board independent.", right: "NEDs must be independent, and there must be enough of them." }
      ],
      check: {
        q: "The chief executive of a listed company also chairs its board. What should be recommended?",
        options: [
          "Split the roles and appoint an independent chair",
          "Add a second chief executive",
          "Ask the auditor to chair meetings"
        ],
        answer: 0,
        why: "Separating the roles stops one person holding unchecked power, and an independent chair can lead the board's oversight."
      }
    },
    a3e: {
      cap: "Audit committees",
      tldr: "An audit committee of independent NEDs oversees reporting, controls, internal audit and the external auditor; it helps, but has limits.",
      icon: "people",
      points: [
        { h: "Make-up", t: "**Independent NEDs**: under the UK Code at least **three** (**two** in smaller companies), one with **recent and relevant financial experience**. The **board chair** is not a member; executives may **attend by invitation**." },
        { h: "Reporting", t: "**Monitors** the integrity of the financial statements and reviews **significant reporting judgements**." },
        { h: "Control and risk", t: "**Reviews** internal financial controls and, unless a separate committee does it, **risk management** systems." },
        { h: "Internal audit", t: "**Monitors and reviews** the internal audit function's work and resources; where there is none, considers **each year** whether one is needed." },
        { h: "External auditor", t: "**Recommends** the auditor's **appointment, reappointment or removal** and fee; reviews its **independence, objectivity and effectiveness**; sets policy on **non-audit services**." },
        { h: "Whistleblowing and reporting", t: "Reviews the arrangements for staff to raise concerns about **wrongdoing** in confidence. Reports to the **board** on how it carried out its duties; the **annual report** describes its work." },
        { h: "Benefits", t: "Stronger **independence** of the external auditor, better **reporting**, an **independent channel** for auditors and internal audit, more **confidence** for investors, and less pressure on executives to oversee themselves." },
        { h: "Limits", t: "**Cost** and NED time; members may **lack expertise** or real **independence**; it may be **dominated** by executives or the board; and smaller companies may find it **impractical**." }
      ],
      visual: {
        kind: "forces",
        title: "What the audit committee oversees",
        centre: { h: "Audit committee", t: "Independent NEDs, one with financial expertise" },
        around: [
          { h: "Financial reporting", t: "Integrity of statements and key judgements" },
          { h: "Controls and risk", t: "Internal financial controls and risk systems" },
          { h: "Internal audit", t: "Its work, resources and need" },
          { h: "External auditor", t: "Appointment, independence, non-audit services" }
        ]
      },
      terms: [
        { t: "Audit committee", d: "A board committee of independent non-executive directors that oversees financial reporting, internal control, internal audit and the external auditor." },
        { t: "Whistleblowing", d: "Raising a concern about wrongdoing at work, through a protected channel." },
        { t: "Non-audit services", d: "Services other than the audit that an audit firm provides to an audit client, such as tax advice." }
      ],
      example: {
        scenario: "Selby Wharf Co's new audit committee has three independent NEDs, including a retired accountant. The finance director wants to give the external audit firm a large IT consultancy project.",
        steps: [
          "Make-up: independent NEDs, one with financial experience: good practice.",
          "Role: the committee sets policy on non-audit services by the auditor.",
          "Concern: a large IT project could create self-interest and self-review threats.",
          "Action: the committee reviews the threat and approves only if it can be reduced to an acceptable level, or refuses."
        ],
        answer: "The committee, not the finance director, decides whether the auditor may take on the project."
      },
      traps: [
        { wrong: "The finance director should be a member.", right: "Members are independent NEDs; the finance director may attend by invitation." },
        { wrong: "The audit committee appoints the auditor.", right: "It recommends; shareholders appoint." },
        { wrong: "An audit committee guarantees good reporting.", right: "It helps, but has limits such as members' time and expertise." },
        { wrong: "Every small company needs one.", right: "Governance codes aim mainly at listed companies; small companies may find it impractical." }
      ],
      check: {
        q: "Who should be members of an audit committee?",
        options: [
          "The finance director and chief executive",
          "Independent non-executive directors",
          "The external audit partner"
        ],
        answer: 1,
        why: "Audit committees are made up of independent non-executives, with at least one having recent and relevant financial experience."
      }
    },
    a3f: {
      cap: "Control and risk",
      tldr: "Internal control and risk management help a business meet its aims, protect assets, report reliably and obey the law, within limits.",
      icon: "lock",
      points: [
        { h: "Why control matters", t: "Internal control helps a business **achieve its objectives**: efficient operations, **reliable financial reporting**, **compliance** with laws, and **safeguarding assets**." },
        { h: "Five components", t: "The **control environment**, the **risk assessment process**, the process to **monitor** controls, the **information system and communication**, and **control activities**." },
        { h: "Risk management", t: "**Identify** risks, **assess** their likelihood and impact, **respond** (accept, reduce, transfer or avoid), then **monitor** and report." },
        { h: "Directors' role", t: "Directors are responsible for internal control and risk management: setting the **tone at the top**, deciding the **risk appetite**, and **reviewing** how well systems work." },
        { h: "Benefits", t: "Fewer **errors** and **frauds**, **better decisions** from reliable information, **lower cost** of losses, and greater **confidence** from investors, lenders and auditors." },
        { h: "Limits", t: "Controls give **reasonable, not absolute**, assurance: **human error**, **collusion**, **management override**, controls built for **routine** transactions only, and **cost** that must not exceed benefit." },
        { h: "Why auditors care", t: "Strong controls can let the auditor **rely on them** and reduce substantive work; weak controls raise **control risk** and the auditor's response." }
      ],
      visual: {
        kind: "cycle",
        title: "The risk management cycle",
        steps: [
          { h: "Identify", t: "What could stop the business meeting its aims?" },
          { h: "Assess", t: "How likely, and how big the impact?" },
          { h: "Respond", t: "Accept, reduce, transfer or avoid" },
          { h: "Monitor", t: "Check responses work; report to the board" }
        ]
      },
      terms: [
        { t: "Internal control", d: "The processes management designs and runs to give reasonable assurance about reliable reporting, efficient operations, compliance and safeguarding assets." },
        { t: "Control activities", d: "Policies and procedures such as authorisation, segregation of duties, reconciliations and physical controls that address risks." },
        { t: "Risk transfer", d: "Moving the impact of a risk to another party, for example by insurance." },
        { t: "Tone at the top", d: "The attitude to control and ethics shown by the board and senior managers." }
      ],
      example: {
        scenario: "Dunloe Wines Co stores $3m of wine in a bonded warehouse. The board fears theft, fire and errors in stock records.",
        steps: [
          "Identify: theft, fire, record errors.",
          "Assess: fire is unlikely but very costly; theft and errors more likely.",
          "Respond to fire: transfer the risk by insurance.",
          "Respond to theft and errors: reduce them with access controls, CCTV and regular counts reconciled to records.",
          "Monitor: the board reviews losses and count differences each quarter."
        ],
        answer: "Dunloe uses risk management to choose a response for each risk, backed by internal controls."
      },
      traps: [
        { wrong: "Good controls stop all fraud.", right: "Collusion and management override can defeat them." },
        { wrong: "Any control is worth having.", right: "A control's cost should not exceed its benefit." },
        { wrong: "Risk management means avoiding every risk.", right: "Risks may be accepted, reduced, transferred or avoided." },
        { wrong: "Internal control is the auditor's job.", right: "It is management's and the board's responsibility." }
      ],
      check: {
        q: "A company buys insurance against fire at its warehouse. Which risk response is this?",
        options: ["Avoid", "Transfer", "Accept"],
        answer: 1,
        why: "Insurance moves the financial impact of the risk to another party: risk transfer."
      }
    }
  },
  questions: [
    // a3a
    {
      id: "a3a-01", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Corporate governance is the system by which companies are ________.\nWhich words correctly complete this sentence?",
      options: ["directed and controlled", "audited and taxed", "financed, valued and taxed", "listed and traded"],
      answer: 0,
      wrong: { 1: "Audit and tax are parts of a company's obligations, not the definition of governance.", 2: "Finance and valuation are not what governance describes.", 3: "Listing and trading relate to markets, not governance itself." },
      why: "Corporate governance describes how companies are directed and controlled: who makes decisions, who oversees them and how they are held to account.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-02", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Which problem does corporate governance mainly respond to?",
      options: [
        "The separation of ownership from control",
        "The need for companies to pay tax",
        "The cost of raising new share capital",
        "Competition between companies in a market"
      ],
      answer: 0,
      wrong: { 1: "Tax compliance is a legal duty, not the core problem governance addresses.", 2: "Good governance may lower the cost of capital, but that is a result, not the problem.", 3: "Competition is a market matter." },
      why: "Where owners do not run the company, directors may act in their own interests. Governance gives owners ways to direct and oversee those who run it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-03", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are ways good corporate governance benefits shareholders?",
      options: [
        "Reliable information about the company's results",
        "A guarantee that the share price will rise",
        "A vote on the appointment of directors",
        "Freedom from any need for an audit",
        "Protection from all business risk"
      ],
      answer: [0, 2],
      wrong: { 1: "No governance arrangement can guarantee share price growth.", 3: "Good governance includes an independent audit.", 4: "Governance manages risk; it cannot remove it." },
      why: "Governance gives shareholders reliable, transparent information and a voice, such as votes on directors and auditors, so they can hold the board to account.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-04", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Why does an auditor care about a client's corporate governance?",
      options: [
        "It must design the client's governance structure",
        "It is the only thing the auditor's report covers",
        "It decides whether the auditor is paid its fee on time each year",
        "It shapes the control environment and the risk of misstatement"
      ],
      answer: 3,
      wrong: { 0: "Designing governance is the board's responsibility.", 1: "The auditor's report is about the financial statements.", 2: "Payment terms are unrelated to the assessment of governance." },
      why: "Governance is part of the control environment. Strong independent oversight lowers the risk of material misstatement; weak oversight, such as one dominant executive, raises it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-05", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "In most listed companies, who are those charged with governance?",
      options: ["The external auditors", "The shareholders in general meeting", "The board of directors", "The finance staff"],
      answer: 2,
      wrong: { 0: "Auditors report to those charged with governance; they are not part of it.", 1: "Shareholders own the company; the board oversees it for them.", 3: "Finance staff are part of management." },
      why: "Those charged with governance oversee the company's strategic direction and accountability, including reporting: usually the board, often acting through its audit committee.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-06", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "Would each group normally benefit from good corporate governance at a company?",
      rows: ["Its lenders", "Its employees", "Its shareholders", "Directors who want to hide poor results"],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 1],
      why: "Lenders, staff and owners gain from honest, well-overseen companies. Directors wanting to hide results lose, as good governance makes concealment harder.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-07", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "A governance code applied on a 'comply or explain' basis means companies ________.\nWhich words correctly complete this sentence?",
      options: [
        "must follow every provision or face a fine",
        "may ignore the code without saying so",
        "are inspected by the auditor for compliance",
        "follow the code or say why they have not"
      ],
      answer: 3,
      wrong: { 0: "Comply or explain allows departures if they are explained.", 1: "Departures must be explained, not hidden.", 2: "The auditor does not enforce the code." },
      why: "Under comply or explain, companies may depart from a provision but must explain the departure to shareholders, who judge whether it is acceptable.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-08", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 Corporate governance is only of interest to shareholders.\n2 Weak governance can raise the risk of fraud.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: lenders, staff, auditors and the public also care.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct." },
      why: "Governance matters to many stakeholders. Weak oversight, such as one person holding all power, makes fraud and management override easier.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-09", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "At Penhallow Retail Co the founder is chair and chief executive and controls who sits on the board. How does this most affect the audit?",
      options: [
        "It lowers audit risk, as one person knows everything about the business",
        "It means the auditor must take over the chair's role",
        "It raises the risk of management override and calls for more scepticism",
        "It has no effect, as governance is outside the audit"
      ],
      answer: 2,
      wrong: { 0: "Concentrated power weakens oversight and raises risk.", 1: "The auditor cannot take a management or governance role.", 3: "Governance is part of the control environment the auditor assesses." },
      why: "With no one to challenge the founder, the control environment is weaker and management override more likely. The auditor plans more scepticism and focused procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-10", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely result of good corporate governance?",
      options: [
        "More investor confidence",
        "Fewer chances for directors to act in self-interest",
        "Better oversight of financial reporting",
        "No further need for internal controls"
      ],
      answer: 3,
      wrong: { 0: "Investor confidence is a typical result.", 1: "Governance limits self-interest.", 2: "Oversight of reporting is a core aim." },
      why: "Governance relies on internal control rather than replacing it. Directors remain responsible for sound controls and risk management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-11", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO features of a company's governance would reduce the auditor's assessed risk?",
      options: [
        "An active audit committee of independent directors",
        "A chief executive who also chairs the board",
        "Directors' bonuses based only on this year's profit",
        "Independent oversight of the financial reporting process",
        "No independent directors on the board"
      ],
      answer: [0, 3],
      wrong: { 1: "Combining the roles weakens oversight.", 2: "Short-term profit bonuses add pressure to misstate.", 4: "No independent directors means little challenge." },
      why: "Independent oversight of reporting, such as an active audit committee, strengthens the control environment and lowers the risk of material misstatement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-12", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "To whom does the external auditor communicate significant audit findings?",
      options: [
        "Those charged with governance",
        "The company's customers",
        "The tax authority",
        "The company's competitors, to keep the market fair"
      ],
      answer: 0,
      wrong: { 1: "Customers are not entitled to audit findings.", 2: "The tax authority is not the audience for audit communications.", 3: "Competitors must never receive client information." },
      why: "Under ISA 260 the auditor communicates its responsibilities, scope and timing, and significant findings to those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-13", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements true or false?",
      rows: [
        "Governance codes for listed companies are often applied on a comply or explain basis",
        "The auditor is responsible for a company's governance",
        "Good governance helps make the company's reporting reliable",
        "Governance is relevant only to public sector bodies"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Many codes use comply or explain and good governance supports reliable reporting. The board, not the auditor, is responsible for governance, which applies to companies as well as public bodies.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-14", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following best describes why governance matters more in a listed company than in a small owner-managed one?",
      options: [
        "Listed companies pay more tax and so need more careful oversight",
        "Listed companies have many owners who do not run the business",
        "Small companies are not allowed to have boards",
        "Small companies never make mistakes in their accounts"
      ],
      answer: 1,
      wrong: { 0: "Tax is not the reason.", 2: "Small companies do have boards.", 3: "Small companies can make mistakes." },
      why: "In a listed company ownership is spread among many shareholders who rely on directors. In an owner-managed company the owners run it themselves, so the agency gap is small.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-15", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a typical part of a company's governance arrangements?",
      options: [
        "A list of product prices agreed by the sales team",
        "A marketing plan",
        "A board committee that oversees audit",
        "A staff canteen"
      ],
      answer: 2,
      wrong: { 0: "Pricing is an operational matter.", 1: "Marketing is an operational matter.", 3: "Facilities are not governance." },
      why: "Governance arrangements include the board's make-up and its committees, such as the audit committee, which oversees reporting and the external audit.",
      rev: ['solve', 'fact']
    },
    // a3b
    {
      id: "a3b-01", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a recommendation of good-practice governance codes?",
      options: [
        "The chief executive should also chair the board",
        "Executives should set their own pay, as they know the business best",
        "The roles of chair and chief executive should be held by different people",
        "Non-executive directors should run daily operations"
      ],
      answer: 2,
      wrong: { 0: "Combining the roles concentrates power.", 1: "Pay should be set by independent non-executives.", 3: "Non-executives oversee; executives manage." },
      why: "Codes recommend splitting the roles so that no one individual has unfettered powers of decision, and the chair can lead the board's oversight of management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-02", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are key functions the G20/OECD Principles of Corporate Governance give the board?",
      options: [
        "Reviewing and guiding corporate strategy and risk policy",
        "Approving each customer's credit limit",
        "Ensuring the integrity of the accounting and reporting systems",
        "Guaranteeing shareholders a minimum dividend",
        "Setting the external auditor's materiality level"
      ],
      answer: [0, 2],
      wrong: { 1: "Credit limits are day-to-day management decisions.", 3: "No board can guarantee a dividend; it depends on profits and law.", 4: "Materiality is the auditor's own judgement." },
      why: "The principles expect the board to review and guide strategy and risk policy, and to ensure the integrity of the accounting and financial reporting systems, including an independent audit, alongside overseeing management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-03", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of these is a theme of the G20/OECD Principles of Corporate Governance?",
      options: [
        "Setting the prices of listed companies' products",
        "Disclosure and transparency",
        "Requiring all companies to be state-owned",
        "Banning non-executive directors"
      ],
      answer: 1,
      wrong: { 0: "Product pricing is not a governance principle.", 2: "The principles do not require state ownership.", 3: "The principles support independent board judgement." },
      why: "The principles cover the framework, shareholder rights, investors and markets, disclosure and transparency, the board's responsibilities, and sustainability and resilience.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-04", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "How do good-practice codes say non-executive directors should normally be paid?",
      options: [
        "A bonus based on the year's reported profit",
        "Share options linked to the share price",
        "A fee for their time and responsibilities",
        "Whatever the chief executive decides"
      ],
      answer: 2,
      wrong: { 0: "A profit bonus would tie the NED's reward to the results they oversee.", 1: "Share options are performance-related and could affect independent judgement.", 3: "An executive setting NEDs' pay would compromise their independence." },
      why: "Codes such as the UK Corporate Governance Code say NEDs' pay should reflect their time and responsibilities and should not include share options or other performance-related elements, which could affect their independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-05", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Match each board committee to its main role.",
      rows: ["Audit committee", "Remuneration committee", "Nomination committee"],
      cols: ["Oversees reporting and the external auditor", "Sets executive pay", "Leads board appointments"],
      answer: [0, 1, 2],
      why: "The audit committee oversees reporting, controls and auditors; the remuneration committee sets executive pay; the nomination committee leads the appointment of directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-06", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Under the OECD principles, what should shareholders be able to vote on?",
      options: [
        "Each purchase the company makes",
        "Daily pricing decisions",
        "The election of board members",
        "Staff holidays"
      ],
      answer: 2,
      wrong: { 0: "Purchases are management decisions.", 1: "Pricing is operational.", 3: "Holidays are an HR matter." },
      why: "The principles stress shareholders' basic rights, including to take part in and vote at general meetings on key matters such as electing directors and approving the auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-07", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Grace has been an independent non-executive director of Holbeck Mining Co for 11 years. She has no other links with the company. Under the UK Corporate Governance Code, which statement is correct?",
      options: [
        "She is independent, as she has never been an employee of Holbeck",
        "Her long service is likely to impair her independence",
        "She must become an executive director after nine years",
        "She is independent, as long service gives the deepest knowledge"
      ],
      answer: 1,
      wrong: { 0: "Independence can be affected by circumstances other than employment, such as long service.", 2: "Long service does not turn a NED into an executive; it affects whether they count as independent.", 3: "Knowledge is useful, but long service may make a NED too close to the executives." },
      why: "The code treats service of more than nine years as a circumstance likely to impair independence. If the board still considers her independent, it must explain why.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-08", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the G20/OECD Principles.\n1 They are a binding international law.\n2 They are intended to help governments and companies improve governance frameworks.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the principles are not binding law.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct." },
      why: "The principles are non-binding: they guide governments and companies in building and improving their own legal, regulatory and institutional frameworks.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-09", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are recommended by good-practice governance codes?",
      options: [
        "Regular re-election of directors by shareholders",
        "Directors serving for life without review",
        "A formal evaluation of the board's performance",
        "One person holding all executive power",
        "No disclosure of directors' pay"
      ],
      answer: [0, 2],
      wrong: { 1: "Codes recommend regular re-election and review.", 3: "Codes seek to avoid concentrated power.", 4: "Codes require transparency about pay." },
      why: "Codes recommend that directors stand for regular re-election and that the board evaluate its own performance formally and regularly.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-10", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Would each of the following usually stop a non-executive director being independent?",
      rows: [
        "Receiving a bonus linked to company profit",
        "Representing the company's largest shareholder",
        "Sitting on the board for one year",
        "Living in the same town as the head office"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Performance-related pay and representing a major shareholder can affect a NED's judgement. A short time on the board or where they live does not.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-11", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Why do governance codes call for enough independent non-executive directors on a board?",
      options: [
        "To replace the external auditor",
        "To reduce the cost of running the board and its committees",
        "To prepare the financial statements",
        "To challenge executives objectively and protect shareholders"
      ],
      answer: 3,
      wrong: { 0: "NEDs do not replace the external audit.", 1: "NEDs add cost; that is not the reason for them.", 2: "Executives and management prepare the statements." },
      why: "Independent NEDs bring objective judgement and challenge to the board, which helps reduce the agency problem between shareholders and executives.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-12", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Under the disclosure principle, which of the following should a listed company disclose?",
      options: [
        "Its detailed customer lists",
        "Its material risks and governance arrangements",
        "The home addresses and salaries of each member of staff",
        "Its auditor's working papers"
      ],
      answer: 1,
      wrong: { 0: "Customer lists are commercially confidential.", 2: "Personal data must be protected.", 3: "Working papers belong to the auditor and are confidential." },
      why: "The OECD principles call for timely, accurate disclosure of material matters, including financial results, ownership, governance structures and foreseeable risks.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-13", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "A board member who does not manage the company day to day and provides oversight is a ________.\nWhich words correctly complete this sentence?",
      options: ["chief executive", "finance director", "non-executive director", "company secretary or registrar"],
      answer: 2,
      wrong: { 0: "The chief executive leads management.", 1: "The finance director is an executive.", 3: "The company secretary handles administration and is not usually a director." },
      why: "Non-executive directors sit on the board without managing the business, bringing outside judgement and oversight.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-14", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the main reason codes recommend a nomination committee?",
      options: [
        "To set the audit fee",
        "To approve each large sale before the contract is signed",
        "To prepare the tax return",
        "To make board appointments fair and open"
      ],
      answer: 3,
      wrong: { 0: "Audit fees are overseen by the audit committee.", 1: "Sales are management decisions.", 2: "Tax returns are prepared by management or advisers." },
      why: "A nomination committee, with a majority of independent NEDs, leads a formal and transparent process for appointing directors, so the board is not filled by friends of the chief executive.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-15", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "The board of Wraxall Foods Co has eight members: the chair, five executives and two NEDs, one of whom retired as an executive last year. What is the main weakness?",
      options: [
        "The board is too small for a listed company of this size and complexity",
        "There are too few independent NEDs to challenge the executives",
        "NEDs should not attend board meetings, only committee meetings",
        "The chair should also be chief executive"
      ],
      answer: 1,
      wrong: { 0: "Size alone is not the weakness here.", 2: "NEDs are expected to attend.", 3: "Codes recommend separate roles." },
      why: "Only one NED might be independent, as the other was an executive last year. Executives dominate, so the board lacks enough independent challenge.",
      rev: ['solve', 'fact']
    },
    // a3c
    {
      id: "a3c-01", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "Who is responsible for a company's system of internal control?",
      options: ["The external auditor", "The shareholders", "The tax authority", "The directors"],
      answer: 3,
      wrong: { 0: "The auditor assesses controls to plan the audit.", 1: "Shareholders do not run controls.", 2: "The tax authority has no such role." },
      why: "The board is responsible for risk management and internal control, including reviewing their effectiveness.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-02", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "How often do governance codes expect directors to review the effectiveness of risk management and internal control?",
      options: ["At least annually", "Every five years", "Only when the auditor asks", "Only after a fraud"],
      answer: 0,
      wrong: { 1: "Five years is too long.", 2: "The review is the board's own duty.", 3: "Reviews should be regular, not only reactive." },
      why: "Codes expect the board to monitor risk management and internal control and to review their effectiveness at least once a year, reporting on it to shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-03", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "Under ISA 265, how must significant deficiencies in internal control be communicated to those charged with governance?",
      options: ["Orally", "In writing", "Only in the auditor's report", "Only if management agrees"],
      answer: 1,
      wrong: { 0: "Oral communication is not enough for significant deficiencies.", 2: "They are reported to governance separately, not in the opinion.", 3: "Management's agreement is not needed." },
      why: "ISA 265 requires the auditor to communicate significant deficiencies in internal control in writing to those charged with governance on a timely basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-04", o: "a3c", type: "mr", marks: 2, diff: 2,
      stem: "Under ISA 260, which TWO matters does the auditor communicate to those charged with governance?",
      options: [
        "The planned scope and timing of the audit",
        "The personal finances of the audit team",
        "Significant findings, such as uncorrected misstatements",
        "Other clients' audit findings",
        "Draft budgets for the next five years"
      ],
      answer: [0, 2],
      wrong: { 1: "Staff's personal finances are not communicated.", 3: "Other clients' information is confidential.", 4: "Budgets are management's documents." },
      why: "ISA 260 covers the auditor's responsibilities, planned scope and timing, significant findings and, for listed entities, independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-05", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Does an audit of financial statements include an opinion on the effectiveness of the company's internal control?",
      options: [
        "Yes, it is a key part of every audit opinion",
        "Yes, but only for listed companies",
        "No, controls are considered only to plan the audit",
        "No, controls are never considered in an audit"
      ],
      answer: 2,
      wrong: { 0: "The opinion is on the financial statements, not on controls.", 1: "Listed status does not add a controls opinion under the ISAs.", 3: "The auditor obtains an understanding of controls and may test them." },
      why: "The auditor considers internal control relevant to the audit to design procedures, but does not express an opinion on its effectiveness in an ISA audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-06", o: "a3c", type: "match", marks: 2, diff: 2,
      stem: "Who is responsible for each of the following?",
      rows: [
        "Designing internal control",
        "Reporting significant deficiencies to the audit committee",
        "Reviewing control effectiveness each year",
        "Assessing control risk to plan procedures"
      ],
      cols: ["Directors", "External auditor"],
      answer: [0, 1, 0, 1],
      why: "Directors design and review controls. The auditor assesses control risk to plan the audit and reports significant deficiencies in writing.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-07", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "A significant deficiency in internal control is ________.\nWhich words correctly complete this sentence?",
      options: [
        "one that merits the attention of those charged with governance",
        "any control the auditor decided not to test during the audit of the year",
        "a fraud committed by a director",
        "a deficiency that the client has already fixed"
      ],
      answer: 0,
      wrong: { 1: "Not testing a control does not make it deficient.", 2: "A fraud may reveal a deficiency but is not its definition.", 3: "A fixed deficiency may no longer need reporting." },
      why: "ISA 265 defines a significant deficiency as one, or a combination, that in the auditor's judgement is important enough to merit the attention of those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-08", o: "a3c", type: "mc", marks: 2, diff: 3,
      stem: "Calder Fibres Co's governance statement says the board reviewed its internal controls during the year. The auditor finds no record of any such review, and the directors confirm none took place. What should the auditor do first?",
      options: [
        "Qualify the opinion on the financial statements",
        "Rewrite the governance statement itself",
        "Ignore it, as the governance statement is not audited",
        "Discuss it with management and ask for a correction"
      ],
      answer: 3,
      wrong: { 0: "A misstatement in the other information does not by itself make the financial statements misstated.", 1: "The statement is the directors'; the auditor must not take on their role.", 2: "The auditor reads the other information and must respond to a material misstatement in it." },
      why: "The governance statement is other information, which the auditor reads. If it appears materially misstated, the auditor discusses it with management; if not corrected, it is raised with those charged with governance and described in the auditor's report.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-09", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 Directors are responsible for setting the company's risk appetite.\n2 The auditor reads the governance statement in the annual report as other information.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct.", 1: "Statement 1 is also correct.", 3: "Both statements are correct." },
      why: "The board decides how much risk the company will take. The governance statement forms part of the other information, which the auditor reads for material inconsistency.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-10", o: "a3c", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO items would an auditor normally include in a written report on significant deficiencies?",
      options: [
        "A description of each deficiency and its possible effects",
        "A guarantee that no other deficiencies exist",
        "Enough information for those charged with governance to understand the matter",
        "The audit opinion",
        "The audit team's appraisal ratings"
      ],
      answer: [0, 2],
      wrong: { 1: "The auditor reports what it found; it cannot guarantee there are no others.", 3: "The opinion is in the auditor's report, not the deficiency letter.", 4: "Staff appraisals are internal to the firm." },
      why: "ISA 265 requires a description of the deficiencies and their potential effects, with enough information for those charged with governance and management to understand the context.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-11", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "What are key audit matters?",
      options: [
        "All misstatements found in the audit",
        "Matters the client's directors want highlighted to shareholders in the annual report",
        "The audit fee and timetable",
        "The matters of most significance in the audit, in the report"
      ],
      answer: 3,
      wrong: { 0: "Not every misstatement is a key audit matter.", 1: "The auditor, not the client, selects them.", 2: "Fees and timing are not key audit matters." },
      why: "Key audit matters are those that, in the auditor's judgement, were of most significance in the audit. They are described in the auditor's report for listed entities.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-12", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Which is the directors' responsibility rather than the auditor's?",
      options: [
        "Communicating significant findings to the audit committee",
        "Keeping adequate accounting records",
        "Reading the other information in the annual report",
        "Reporting key audit matters"
      ],
      answer: 1,
      wrong: { 0: "Communicating audit findings is the auditor's duty under ISA 260.", 2: "The auditor reads the other information.", 3: "Key audit matters are reported by the auditor." },
      why: "Directors must make sure the company keeps adequate accounting records and prepares the financial statements. The auditor reports on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-13", o: "a3c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the auditor's communications with a client true or false?",
      rows: [
        "The auditor communicates independence matters to governance for listed entities",
        "The auditor must design the company's risk management system",
        "Other deficiencies may be reported to management at a suitable level",
        "Significant deficiencies need not be reported if the directors object"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "For listed entities the auditor confirms independence to those charged with governance, and other deficiencies go to management. The auditor never designs the client's systems, and directors cannot stop significant deficiencies being reported.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-14", o: "a3c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following would be the LEAST appropriate matter for the auditor to raise with those charged with governance?",
      options: [
        "Uncorrected misstatements found during the audit",
        "Significant difficulties met during the audit",
        "The colour scheme of the annual report",
        "Management's significant accounting judgements"
      ],
      answer: 2,
      wrong: { 0: "Uncorrected misstatements are significant findings.", 1: "Significant difficulties should be communicated.", 3: "Qualitative aspects of accounting practices are communicated." },
      why: "ISA 260 significant findings include uncorrected misstatements, difficulties and the quality of accounting practices. Presentation choices like colours are not audit matters.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-15", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "During the audit of Ingram Tiles Co the auditor finds that petty cash, a small balance, is counted monthly rather than weekly. The auditor judges this a deficiency, but not a significant one. What should the auditor do?",
      options: [
        "Report it in writing to the audit committee as significant",
        "Tell management, if it merits their attention",
        "Ignore it, as only significant deficiencies are reported",
        "Describe it in the auditor's report to the shareholders"
      ],
      answer: 1,
      wrong: { 0: "The auditor has judged it not significant, so it does not need a written report to those charged with governance.", 2: "Other deficiencies that merit management's attention are communicated to management.", 3: "Control deficiencies are not reported in the auditor's report." },
      why: "ISA 265 requires significant deficiencies to go in writing to those charged with governance, and other deficiencies that merit management's attention to be communicated to management at a suitable level.",
      rev: ['solve', 'fact']
    },
    // a3d
    {
      id: "a3d-01", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Staff at Brierley Sound Co, a listed company, can raise concerns about wrongdoing only through their own line managers. What should be recommended?",
      options: [
        "Let line managers decide which concerns reach the board",
        "Set up a confidential channel that the board reviews",
        "Ask staff to raise concerns in public at the annual meeting",
        "Ask staff to take every concern to the external auditor"
      ],
      answer: 1,
      wrong: { 0: "A manager involved in the wrongdoing could block the concern.", 2: "Staff need to raise concerns in confidence, without fear of reprisal.", 3: "The auditor is not the company's channel for staff concerns." },
      why: "Good practice expects whistleblowing arrangements that let staff raise concerns in confidence, outside their line, with the board or audit committee reviewing them and their follow-up.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-02", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "Ridgeway Paints Co, a listed company, has no senior independent director. Shareholders unhappy with the chair have no one else on the board to approach, and no one reviews the chair's performance. Which TWO recommendations follow good practice?",
      options: [
        "Appoint one of the independent NEDs as senior independent director",
        "Make the chief executive the contact for concerns about the chair",
        "Have the NEDs, led by that director, appraise the chair each year",
        "Ask the external auditor to handle shareholders' concerns",
        "Appoint the finance director as senior independent director"
      ],
      answer: [0, 2],
      wrong: { 1: "The chief executive is an executive, not an independent voice on the board.", 3: "The auditor has no governance role.", 4: "The role must be held by an independent non-executive." },
      why: "Codes such as the UK Code recommend a senior independent director, chosen from the independent NEDs, as a sounding board for the chair and a contact for shareholders, who leads the NEDs' annual appraisal of the chair.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-03", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Lynton Freight Co pays its executives large cash bonuses on this year's profit as soon as the accounts are signed. The bonuses cannot be recovered if the profit later proves misstated. What should be recommended?",
      options: [
        "Let the executives decide the terms of their own bonuses",
        "Defer part of each bonus and add terms to recover it",
        "Pay bonuses only once the external auditor approves them",
        "Base the bonuses on revenue instead of profit"
      ],
      answer: 1,
      wrong: { 0: "Executives setting their own terms is a self-interest conflict.", 2: "Approving pay is not the auditor's role and would threaten independence.", 3: "Revenue can be misstated too, and the bonus would still be short-term and unrecoverable." },
      why: "Pay should support long-term success. Deferring part of a bonus, with terms to withhold or recover it (malus and clawback) if results prove misstated, reduces the pressure to overstate profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-04", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "Match each weakness at Corrie Sports Co to the recommended change.",
      rows: [
        "Directors have never stood for re-election",
        "No one has assessed how well the board performs",
        "The company has no internal audit and has never considered one"
      ],
      cols: [
        "Put directors up for regular re-election",
        "Carry out a formal board evaluation",
        "Have the audit committee consider each year whether internal audit is needed"
      ],
      answer: [0, 1, 2],
      why: "Codes recommend regular re-election, a formal and regular evaluation of the board, and an annual review of the need for internal audit where none exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-05", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Halsey Cables Co's board has six executive directors and one non-executive. Which recommendation best addresses this?",
      options: [
        "Remove the non-executive director",
        "Appoint more executive directors to balance the board",
        "Appoint more independent non-executive directors",
        "Let the shareholders run the board"
      ],
      answer: 2,
      wrong: { 0: "That would remove the only outside view.", 1: "That would worsen the imbalance.", 3: "Shareholders elect the board; they do not run it." },
      why: "Codes call for a balance of executives and independent non-executives so that the board can challenge management objectively.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-06", o: "a3d", type: "mc", marks: 2, diff: 3,
      stem: "The only non-executive director of Fairholme Hotels Co is the chief executive's brother. Why is this a weakness?",
      options: [
        "NEDs may not be related to anyone who works in the company in any role",
        "Family ties make him unlikely to be independent of the executives",
        "He should be paid as an executive",
        "NEDs must be accountants"
      ],
      answer: 1,
      wrong: { 0: "The issue is ties to the company's directors, not any family at all.", 2: "Pay type does not solve the independence issue.", 3: "NEDs need not be accountants." },
      why: "Close family ties with an executive are likely to affect his judgement, so he cannot provide the independent challenge a NED should.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-07", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these weaknesses at Selwyn Toys Co, a listed company.\n1 Executive bonuses are based only on this year's profit.\n2 The annual report gives no information about how the board manages risk.\nWhich of the weaknesses would good practice ask the company to address?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Weakness 2 should also be addressed: codes expect reporting on risk and control.", 1: "Weakness 1 should also be addressed: pay should support long-term success.", 3: "Both are departures from good practice." },
      why: "Pay should be linked to long-term performance, not only one year's profit, and directors should report to shareholders on how risk and internal control are managed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-08", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO facts point to governance weaknesses at a listed company?",
      options: [
        "The remuneration committee has only independent NEDs",
        "The chair was the chief executive until last month",
        "The audit committee meets the external auditor without executives present",
        "Board appointments are made by the chief executive alone",
        "Directors stand for re-election regularly"
      ],
      answer: [1, 3],
      wrong: { 0: "That is good practice.", 2: "Private meetings with the auditor are good practice.", 4: "Regular re-election is good practice." },
      why: "A chair who was just the chief executive is not independent on appointment, and appointments made by one executive bypass a fair nomination process.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-09", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "The chair of Ellison Glass Co's board, who was independent on appointment, also chairs its audit committee. What should be recommended?",
      options: [
        "Keep him, as he was independent on appointment",
        "Let the finance director chair the committee",
        "Merge the audit committee into the full board",
        "Have another independent NED chair it"
      ],
      answer: 3,
      wrong: { 0: "The UK Code says the board chair should not be a member of the audit committee at all.", 1: "An executive would be overseeing his own reporting.", 2: "The committee exists to give focused, independent oversight that the full board cannot." },
      why: "Under the UK Code the audit committee is made up of independent NEDs and the board chair should not be a member, so the committee can oversee reporting independently of the board's leadership.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-10", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "Is each fact at Thornaby Steel Co a governance weakness?",
      rows: [
        "The chair and chief executive are different people",
        "At least half the board, excluding the chair, are independent NEDs",
        "The remuneration committee includes the chief executive",
        "The board formally evaluates itself each year"
      ],
      cols: ["Weakness", "Good practice"],
      answer: [1, 1, 0, 1],
      why: "Split roles, a board at least half independent (excluding the chair) and annual evaluation are good practice. An executive on the remuneration committee undermines its independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-11", o: "a3d", type: "mc", marks: 2, diff: 3,
      stem: "The chief executive of Tolland Mills Co retires next year and the board has no plan for replacing him. Which recommendation best addresses this weakness?",
      options: [
        "Ask the remuneration committee to agree a retirement bonus for him",
        "Have the nomination committee prepare a succession plan",
        "Ask shareholders to pick the next chief executive at the annual meeting",
        "Ask the chief executive to stay on indefinitely"
      ],
      answer: 1,
      wrong: { 0: "A bonus does nothing to find or prepare a successor.", 2: "Impractical: the board appoints executives, on the nomination committee's lead.", 3: "This only delays the problem and keeps power with one person." },
      why: "A specific, practical recommendation names the change: the nomination committee should keep a succession plan for the board and senior management, so key roles can be filled in an orderly way.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-12", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "A non-executive director of Ashby Fabrics Co sits on the boards of seven other companies and missed most of this year's board meetings. What is the best recommendation?",
      options: [
        "Reclassify him as an executive director",
        "Let him send a deputy to board meetings",
        "Review whether he has time for the role",
        "Keep him, as attendance is optional for NEDs"
      ],
      answer: 2,
      wrong: { 0: "He does not manage the company, so this does not fit his role or fix the problem.", 1: "Directors cannot hand their duties to a deputy.", 3: "NEDs are expected to attend and to give enough time to oversee management." },
      why: "Codes expect NEDs to have enough time to meet their responsibilities. The board, through the nomination committee, should review his commitments and replace him if he cannot give the time needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-13", o: "a3d", type: "mr", marks: 2, diff: 3,
      stem: "The audit committee of Kenmore Steel Co meets once a year and has never met the external auditor without management present. Which TWO recommendations are most appropriate?",
      options: [
        "Meet often enough to cover its duties, such as around each reporting date",
        "Stop meeting the auditor at all",
        "Meet the auditor at least once a year without executives present",
        "Let the finance director chair future meetings",
        "Ask the auditor to report only to the chief executive"
      ],
      answer: [0, 2],
      wrong: { 1: "The committee must oversee the auditor, which needs meetings.", 3: "Executives should not chair the committee.", 4: "The auditor should be able to speak freely to the committee." },
      why: "The committee should meet often enough to do its job and should meet the external auditor without management present so that the auditor can raise concerns freely.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-14", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Why should the finance director not be a member of the audit committee?",
      options: [
        "It would mean overseeing the reporting they are responsible for",
        "The finance director is never qualified to judge accounting matters",
        "Members must be shareholders",
        "The finance director must chair the board instead"
      ],
      answer: 0,
      wrong: { 1: "The issue is independence, not qualification.", 2: "Members need not be shareholders.", 3: "There is no such requirement." },
      why: "The committee independently oversees financial reporting and the auditor. The finance director runs reporting, so membership would mean overseeing their own work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-15", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "The executive directors of Garnet Leisure Co, a listed company, have three-year notice periods, so removing one would cost up to three years' pay. What should be recommended?",
      options: [
        "Lengthen the notice periods to keep good directors",
        "Let the chief executive set each director's notice period",
        "Reduce notice periods to one year or less",
        "Remove the directors' right to any notice"
      ],
      answer: 2,
      wrong: { 0: "Longer notice raises the cost of removing a failing director.", 1: "An executive setting colleagues' terms is a conflict of interest.", 3: "Directors are entitled to fair contract terms; the aim is a reasonable limit." },
      why: "Long notice periods make it costly for shareholders to remove a poorly performing director. The UK Code recommends notice or contract periods of one year or less.",
      rev: ['solve', 'fact']
    },
    // a3e
    {
      id: "a3e-01", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "An audit committee should be made up of ________.\nWhich words correctly complete this sentence?",
      options: [
        "executive directors",
        "independent non-executive directors",
        "the external auditors",
        "senior finance staff and internal auditors"
      ],
      answer: 1,
      wrong: { 0: "Executives may attend by invitation but are not members.", 2: "The auditor reports to the committee; it is not a member.", 3: "Finance staff are management." },
      why: "Audit committees consist of independent non-executive directors, at least one of whom has recent and relevant financial experience.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-02", o: "a3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are normal duties of an audit committee?",
      options: [
        "Monitoring the integrity of the financial statements",
        "Setting the chief executive's pay",
        "Recommending the appointment of the external auditor",
        "Approving daily sales orders",
        "Preparing the tax computation"
      ],
      answer: [0, 2],
      wrong: { 1: "Executive pay is for the remuneration committee.", 3: "Sales orders are management decisions.", 4: "Tax computations are prepared by management or advisers." },
      why: "The audit committee monitors financial reporting and recommends the auditor's appointment, reappointment or removal, among its other oversight duties.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-03", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a benefit of an audit committee to the external auditor?",
      options: [
        "The auditor no longer needs to gather evidence",
        "The auditor can set its own fee without discussion with management",
        "The auditor can join the board",
        "The auditor has an independent channel to raise concerns"
      ],
      answer: 3,
      wrong: { 0: "Evidence is still required for the opinion.", 1: "Fees are agreed with the client, overseen by the committee.", 2: "The auditor cannot be a director of its client." },
      why: "The committee gives the auditor a channel, independent of executives, to raise matters such as disagreements with management, strengthening the auditor's independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-04", o: "a3e", type: "match", marks: 2, diff: 2,
      stem: "Is each a benefit or a limitation of an audit committee?",
      rows: [
        "Stronger independence of the external auditor",
        "Members may lack the time to probe deeply",
        "More investor confidence in reporting",
        "Members may lack financial expertise"
      ],
      cols: ["Benefit", "Limitation"],
      answer: [0, 1, 0, 1],
      why: "Independence and investor confidence are benefits. Limited time and expertise among members are common limitations.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-05", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "What should an audit committee do about the external auditor's non-audit services?",
      options: [
        "Approve every service the finance director requests",
        "Ban the auditor from all other work for the company, whatever the threat",
        "Leave decisions to the audit firm",
        "Set and apply a policy on which services the auditor may provide"
      ],
      answer: 3,
      wrong: { 0: "The committee should judge threats, not simply approve.", 1: "A blanket ban goes beyond what is needed; the committee judges each service against the threats it creates.", 2: "The firm assesses its own threats, but the committee oversees the policy." },
      why: "The committee develops and applies a policy on non-audit services by the auditor, considering threats to independence and objectivity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-06", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "At least one member of an audit committee should have ________.\nWhich words correctly complete this sentence?",
      options: [
        "recent and relevant financial experience",
        "a large shareholding in the company",
        "an executive role in the company's finance team",
        "a role in the audit firm"
      ],
      answer: 0,
      wrong: { 1: "A large shareholding may affect independence.", 2: "Members should be non-executives.", 3: "A role in the audit firm would break independence." },
      why: "Codes require at least one member with recent and relevant financial experience so that the committee can challenge reporting judgements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-07", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Which body decides whether to appoint the external auditor recommended by the audit committee?",
      options: ["The audit committee itself", "The finance director", "The shareholders", "The supervisory body"],
      answer: 2,
      wrong: { 0: "The committee recommends; it does not appoint.", 1: "The finance director has no power to appoint.", 3: "The supervisory body registers auditors, not appointments." },
      why: "The committee recommends; the shareholders appoint the auditor by ordinary resolution.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-08", o: "a3e", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO are limitations of audit committees?",
      options: [
        "They cost money and take NEDs' time",
        "They always lower the quality of reporting",
        "Members may not be truly independent of the executives",
        "They stop the auditor communicating with management",
        "They replace the board's responsibility for the statements"
      ],
      answer: [0, 2],
      wrong: { 1: "They usually improve reporting.", 3: "The auditor still communicates with management.", 4: "The whole board remains responsible." },
      why: "Committees add cost and depend on members' time, expertise and real independence. They do not lift the board's collective responsibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-09", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 The audit committee reviews the arrangements for staff to raise concerns in confidence.\n2 The audit committee monitors and reviews the internal audit function.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct.", 1: "Statement 1 is also correct.", 3: "Both are correct." },
      why: "Audit committees review whistleblowing arrangements and monitor and review the effectiveness of internal audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-10", o: "a3e", type: "mc", marks: 2, diff: 3,
      stem: "Hepworth Cars Co's audit committee meets regularly, but its work is never reported to the board or described in the annual report. What should be recommended?",
      options: [
        "Report only to the finance director, who prepares the accounts",
        "Keep its work confidential to protect its independence",
        "Report to the board and describe its work in the annual report",
        "Ask the external auditor to report on the committee's behalf"
      ],
      answer: 2,
      wrong: { 0: "The finance director is an executive whose reporting the committee oversees.", 1: "Shareholders need to see the committee's work to judge its oversight.", 3: "The committee answers for its own work; the auditor reports on the financial statements." },
      why: "The committee should report to the board on how it has carried out its duties, and the annual report should describe its work, such as significant reporting issues and how it assessed the auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-11", o: "a3e", type: "match", marks: 2, diff: 2,
      stem: "Is each a normal duty of the audit committee?",
      rows: [
        "Reviewing the external auditor's independence",
        "Reviewing significant reporting judgements",
        "Setting the price of the company's products",
        "Reviewing internal financial controls"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Independence, reporting judgements and internal financial controls are core oversight duties. Product pricing is an executive decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-12", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Why can an audit committee be impractical for a small owner-managed company?",
      options: [
        "Small companies may not have accounts",
        "Small companies are banned from having committees",
        "It needs independent NEDs the company may not have or afford",
        "It would replace the shareholders as the company's decision makers"
      ],
      answer: 2,
      wrong: { 0: "All companies keep accounts.", 1: "There is no ban.", 3: "A committee never replaces shareholders." },
      why: "A committee needs independent NEDs with time and expertise. A small company may have none and the cost may outweigh the benefit where owners run the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-13", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Which of these may attend audit committee meetings by invitation but should not be a member?",
      options: [
        "The finance director",
        "An independent NED with financial experience",
        "An independent NED from another industry",
        "The committee chair"
      ],
      answer: 0,
      wrong: { 1: "Such a NED is an ideal member.", 2: "Independent NEDs from other industries may be members.", 3: "The chair is a member, usually an independent NED." },
      why: "Executives such as the finance director often attend to answer questions, but membership is for independent non-executives.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-14", o: "a3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO actions would the audit committee take when reviewing the external auditor's effectiveness?",
      options: [
        "Consider the auditor's findings and how management responded",
        "Rewrite the auditor's working papers",
        "Ask for the auditor's view on the quality of reporting judgements",
        "Set the auditor's materiality level",
        "Instruct the auditor which balances to skip"
      ],
      answer: [0, 2],
      wrong: { 1: "The committee cannot alter the auditor's files.", 3: "Materiality is the auditor's judgement.", 4: "Directing the scope would threaten independence." },
      why: "The committee assesses the audit's quality through the auditor's findings, management's responses and the auditor's views on reporting, without interfering in the auditor's judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-15", o: "a3e", type: "mc", marks: 2, diff: 3,
      stem: "The audit committee of Lowther Media Co has three NEDs, but all are close friends of the chief executive and none has a finance background. Which limitation does this show?",
      options: [
        "The committee is too large for a company of this size",
        "Members may lack independence and expertise",
        "The committee meets too often",
        "The committee costs too little"
      ],
      answer: 1,
      wrong: { 0: "Three members is a usual size.", 2: "Meeting frequency is not mentioned.", 3: "Low cost is not a limitation." },
      why: "A committee's value depends on its members being independent and capable. Friends of the chief executive with no finance background may not challenge reporting effectively.",
      rev: ['solve', 'fact']
    },
    // a3f
    {
      id: "a3f-01", o: "a3f", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO are objectives of internal control?",
      options: [
        "Reliable financial reporting",
        "Guaranteed profit growth",
        "Safeguarding the company's assets",
        "Removing the need for an audit",
        "Removing all business risk"
      ],
      answer: [0, 2],
      wrong: { 1: "Controls cannot guarantee growth.", 3: "An audit is still required.", 4: "Controls reduce, not remove, risk." },
      why: "Internal control aims at reliable reporting, efficient operations, compliance with laws and safeguarding assets, giving reasonable assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-02", o: "a3f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a component of internal control?",
      options: ["The control environment", "The audit fee", "The share price", "The tax return"],
      answer: 0,
      wrong: { 1: "The fee is not part of the client's control system.", 2: "The share price is a market measure.", 3: "A tax return is an output, not a component of control." },
      why: "The five components are the control environment, the risk assessment process, the process to monitor controls, the information system and communication, and control activities.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-03", o: "a3f", type: "match", marks: 2, diff: 2,
      stem: "Match each risk response to an example.",
      rows: [
        "Buying insurance against fire",
        "Closing a loss-making overseas branch",
        "Fitting CCTV to deter theft",
        "Taking no action on a small, unlikely risk"
      ],
      cols: ["Transfer", "Avoid", "Reduce", "Accept"],
      answer: [0, 1, 2, 3],
      why: "Insurance transfers the impact; leaving the activity avoids the risk; CCTV reduces likelihood; doing nothing on a minor risk accepts it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-04", o: "a3f", type: "mc", marks: 2, diff: 1,
      stem: "Why does a sound system of internal control matter to a company's directors?",
      options: [
        "It passes their responsibility for the accounts to the staff",
        "It helps them safeguard assets and report reliably",
        "It means they no longer need to review the company's risks",
        "It guarantees that the company meets its profit targets"
      ],
      answer: 1,
      wrong: { 0: "Directors stay responsible for the accounts and for control.", 2: "Directors must keep reviewing risks and controls.", 3: "Controls give reasonable assurance; they cannot guarantee results." },
      why: "Directors are responsible for safeguarding the company's assets and for reliable reporting. Internal control is how they meet those duties and help the business achieve its objectives.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-05", o: "a3f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an inherent limitation of internal control?",
      options: [
        "Controls can be defeated by collusion",
        "Controls are designed by management",
        "Controls are reviewed by the board",
        "Controls are documented in writing"
      ],
      answer: 0,
      wrong: { 1: "Design by management is normal, not a limitation.", 2: "Board review is good practice.", 3: "Documentation supports control." },
      why: "Controls give reasonable assurance only: collusion, human error, management override and cost limits mean they can fail.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-06", o: "a3f", type: "mc", marks: 2, diff: 2,
      stem: "The amount and type of risk a company is willing to accept in pursuing its objectives is its ________.\nWhich words correctly complete this sentence?",
      options: ["risk appetite", "risk register", "control risk", "audit risk"],
      answer: 0,
      wrong: { 1: "A risk register lists risks; it does not set how much is acceptable.", 2: "Control risk is an audit term for controls failing to catch misstatement.", 3: "Audit risk is the risk of an inappropriate audit opinion." },
      why: "The board sets the risk appetite: how much risk the company will take on. Risk responses are chosen to keep risks within it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-07", o: "a3f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 A control should not cost more than the benefit it brings.\n2 Strong internal controls remove all risk of fraud.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: collusion and override can defeat controls.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct." },
      why: "Cost-benefit is a limit on control design, and even strong controls give only reasonable assurance against fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-08", o: "a3f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are control activities?",
      options: [
        "Segregation of duties between ordering and paying",
        "The board's attitude to ethics",
        "Monthly bank reconciliations reviewed by a manager",
        "The company's mission statement",
        "Choosing a risk appetite"
      ],
      answer: [0, 2],
      wrong: { 1: "Attitude to ethics is part of the control environment.", 3: "A mission statement is not a control activity.", 4: "Setting risk appetite is part of risk management, not a control activity." },
      why: "Control activities are specific procedures such as segregation of duties, authorisation, reconciliations and physical controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-09", o: "a3f", type: "mc", marks: 2, diff: 3,
      stem: "At Wexcombe Tea Co, the managing director tells the finance team to post a large sales journal at the year end without the usual approval. Which limitation of internal control does this show?",
      options: ["Human error", "Cost-benefit", "Management override", "Controls built only for routine items"],
      answer: 2,
      wrong: { 0: "The act is deliberate, not a mistake.", 1: "The control exists; cost is not the issue.", 3: "Approval exists for journals; it was bypassed." },
      why: "A senior manager directing staff to bypass approval is management override: controls can fail when those at the top choose to ignore them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-10", o: "a3f", type: "match", marks: 2, diff: 2,
      stem: "Match each example to the component of internal control.",
      rows: [
        "The board sets a strict code of conduct and follows it",
        "Internal audit tests controls during the year",
        "Invoices are matched to orders before payment"
      ],
      cols: ["Control environment", "Monitoring of controls", "Control activities"],
      answer: [0, 1, 2],
      why: "Leadership's ethics form the control environment; testing controls during the year is monitoring; matching invoices to orders is a control activity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-11", o: "a3f", type: "mc", marks: 2, diff: 2,
      stem: "Why does the external auditor care about the strength of a client's internal control?",
      options: [
        "Strong controls may let the auditor rely on them and reduce substantive work",
        "The auditor is paid more for weak controls",
        "The auditor must design new controls wherever the existing ones are weak",
        "Strong controls mean no audit is needed"
      ],
      answer: 0,
      wrong: { 1: "Fees should reflect work needed, not reward weakness.", 2: "Designing controls is management's job.", 3: "An audit is still required." },
      why: "Effective controls lower control risk, so the auditor may test and rely on them, reducing substantive procedures. Weak controls need more substantive work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-12", o: "a3f", type: "mc", marks: 2, diff: 1,
      stem: "A company's risk management cycle has four steps: identify, assess, respond and monitor. What does the company do at the respond step?",
      options: [
        "List the risks that could stop it meeting its aims",
        "Choose to accept, reduce, transfer or avoid each risk",
        "Judge how likely each risk is and how big its impact",
        "Check that the responses are working and report on them"
      ],
      answer: 1,
      wrong: { 0: "Listing risks is the identify step.", 2: "Judging likelihood and impact is the assess step.", 3: "Checking responses is the monitor step." },
      why: "In the identify, assess, respond and monitor cycle, the respond step chooses how to treat each assessed risk: accept, reduce, transfer or avoid it, within the risk appetite.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-13", o: "a3f", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO are benefits of sound internal control to a business?",
      options: [
        "Fewer losses from error and fraud",
        "A guarantee that the auditor's opinion will be unmodified",
        "More reliable information for management decisions",
        "No further need for the board to review risks",
        "No exposure to market risk"
      ],
      answer: [0, 2],
      wrong: { 1: "The opinion depends on the statements; controls cannot guarantee it.", 3: "The board must keep reviewing risks.", 4: "Controls cannot remove market risk." },
      why: "Good controls reduce losses from error and fraud and produce reliable information for decisions, though they give only reasonable assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-14", o: "a3f", type: "mc", marks: 2, diff: 3,
      stem: "Tregarth Boats Co's controls work well for routine sales but not for a one-off sale of a building. Which limitation does this show?",
      options: [
        "Controls are often designed for routine transactions",
        "Collusion between staff",
        "Management override",
        "Human error by staff in a routine, well-understood process"
      ],
      answer: 0,
      wrong: { 1: "No collusion is described.", 2: "No one bypassed the controls.", 3: "The issue is that the transaction is not routine." },
      why: "Controls are usually designed for regular transactions, so unusual, one-off items may not be covered and need extra attention.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-15", o: "a3f", type: "mc", marks: 2, diff: 2,
      stem: "The board's attitude to control and ethics, shown in what it does as well as says, is known as the ________.\nWhich words correctly complete this sentence?",
      options: ["control activity", "risk register", "tone at the top", "audit trail"],
      answer: 2,
      wrong: { 0: "Control activities are specific procedures.", 1: "A risk register lists risks.", 3: "An audit trail is the record linking transactions to the accounts." },
      why: "The tone at the top is a key part of the control environment: staff take their lead from what senior people do.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a3-01", area: "a", o: ["a3a", "a3b", "a3d"],
      scenario: "Quarrington Foods Co is listed and has grown fast. Its founder, Elspeth Rourke, is both chair and chief executive. The board has seven members: Elspeth, four other executives and two non-executives. One non-executive, Marcus Lyle, retired as Quarrington's sales director 18 months ago and still receives a share of the sales bonus pool. The other, Priya Hollins, is a partner in the law firm that handles most of Quarrington's legal work. The executive directors agree their own pay at a board meeting each year. New directors are chosen by Elspeth. The annual report says nothing about which parts of the governance code the company follows.",
      items: [
        {
          id: "mtq-a3-01-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO facts mean the non-executive directors are unlikely to be independent?",
          options: [
            "Marcus still shares in the sales bonus pool",
            "The board has seven members",
            "Priya's firm does most of Quarrington's legal work",
            "Priya is a lawyer",
            "Quarrington is listed"
          ],
          answer: [0, 2],
          wrong: { 1: "Board size does not affect a NED's independence.", 3: "Being a lawyer is not the problem; the business relationship is.", 4: "Listing makes independence matter more but does not impair it." },
          why: "Performance-related pay and recent employment affect Marcus's judgement; a material business relationship through her firm affects Priya's.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the best recommendation about Elspeth's roles?",
          options: [
            "Keep both roles, as she founded the company and knows it best",
            "Split the roles and appoint an independent chair",
            "Make Marcus chief executive",
            "Let the external auditor chair the board"
          ],
          answer: 1,
          wrong: { 0: "Founding the company does not remove the risk of unchecked power.", 2: "Marcus is a former executive and not independent; the issue is splitting the roles.", 3: "The auditor cannot take part in governance." },
          why: "Combining chair and chief executive concentrates power. Codes recommend separate people, with a chair independent on appointment.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "How should Quarrington's executive pay be set?",
          options: [
            "By the executives at a board meeting, as now",
            "By Elspeth alone",
            "By a remuneration committee of independent non-executives",
            "By the shareholders voting on each director's salary each month"
          ],
          answer: 2,
          wrong: { 0: "Executives setting their own pay is the weakness.", 1: "One executive deciding is no better.", 3: "Monthly votes are impractical." },
          why: "Codes recommend a remuneration committee of independent NEDs so no director decides their own pay.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-4", type: "mc", marks: 2, diff: 2,
          stem: "What is the best recommendation about how new directors are chosen?",
          options: [
            "Let the finance director choose instead",
            "Choose directors only from the existing staff",
            "Ask Quarrington's largest customer to choose",
            "Set up a nomination committee with a majority of independent NEDs"
          ],
          answer: 3,
          wrong: { 0: "One executive choosing is still not a fair process.", 1: "Limiting candidates does not make the process independent.", 2: "Customers have no role in appointing directors." },
          why: "A nomination committee led by independent NEDs runs a formal, transparent process, so appointments are not in one person's gift.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-5", type: "match", marks: 2, diff: 3,
          stem: "Are the following statements about Quarrington's annual report true or false?",
          rows: [
            "Quarrington should state how it has applied the code and explain any departures",
            "Departures from the code are never allowed",
            "Shareholders cannot judge governance properly without this information",
            "The auditor should write the governance statement"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Under comply or explain, departures are allowed if explained, so shareholders can judge them. The statement is the directors', not the auditor's.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-a3-02", area: "a", o: ["a3c", "a3e", "a3f"],
      scenario: "Haldane Logistics Co is a large listed company. Its audit committee has three members: the finance director, Oliver Brandt, and two independent non-executives, neither of whom has a finance background. The committee meets once a year and has never met the external auditor, Tullis & Co, without Oliver present. Haldane has no internal audit function. During this year's audit Tullis found that one payroll clerk can add new employees to the payroll and also approve the monthly payment run. Oliver has asked Tullis to design a new payroll system next year. He has also suggested that, since Tullis tests controls, the board no longer needs to review them.",
      items: [
        {
          id: "mtq-a3-02-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO changes to the audit committee follow good practice?",
          options: [
            "Replace Oliver with an independent non-executive",
            "Add the chief executive as a member",
            "Include a member with recent and relevant financial experience",
            "Let Tullis's partner chair the committee",
            "Reduce meetings to once every two years"
          ],
          answer: [0, 2],
          wrong: { 1: "Another executive would weaken independence.", 3: "The auditor cannot sit on its client's committee.", 4: "Fewer meetings would weaken oversight." },
          why: "Members should be independent NEDs, at least one with recent and relevant financial experience. Executives may attend by invitation.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-02-2", type: "mc", marks: 2, diff: 2,
          stem: "How should Tullis report the payroll weakness?",
          options: [
            "In writing to those charged with governance, as a significant deficiency",
            "Only orally to the payroll clerk",
            "Only in the opinion paragraph of the auditor's report",
            "It need not be reported, as payroll is not a material area for most companies"
          ],
          answer: 0,
          wrong: { 1: "A significant deficiency must go in writing to those charged with governance.", 2: "Deficiencies are reported separately, not in the opinion.", 3: "Payroll is usually a large cost, and the risk of fictitious employees is significant." },
          why: "Letting one person add employees and approve payment allows fictitious employees to be paid: a significant deficiency to report in writing under ISA 265.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-02-3", type: "mc", marks: 2, diff: 3,
          stem: "Who should decide whether Tullis may design the new payroll system?",
          options: [
            "Oliver, as finance director",
            "The payroll clerk",
            "The audit committee, under its policy on non-audit services",
            "No one: Tullis may accept any work it is offered"
          ],
          answer: 2,
          wrong: { 0: "Oliver is an executive with an interest in the decision.", 1: "The clerk has no authority over this.", 3: "Work that creates threats to independence needs assessment and oversight." },
          why: "Designing a system the auditor will later audit creates a self-review threat. The audit committee applies its non-audit services policy to such requests.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-02-4", type: "mc", marks: 2, diff: 2,
          stem: "Is Oliver right that the board no longer needs to review controls?",
          options: [
            "Yes, as the auditor already gives a formal opinion on Haldane's controls",
            "No, the board remains responsible and should review controls at least annually",
            "Yes, if Tullis agrees",
            "No, but only because Haldane is listed"
          ],
          answer: 1,
          wrong: { 0: "An ISA audit gives no opinion on controls.", 2: "The auditor cannot take on the board's responsibility.", 3: "The responsibility applies to all boards; listing adds reporting expectations." },
          why: "Directors are responsible for internal control and should review its effectiveness at least annually. The auditor considers controls only to plan its audit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-02-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following recommendations for Haldane appropriate?",
          rows: [
            "The audit committee should consider each year whether internal audit is needed",
            "The committee should meet Tullis without executives present",
            "Haldane should stop all payroll controls to save cost",
            "The payroll duties should be split between two people"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 0],
          why: "Reviewing the need for internal audit, private meetings with the auditor and segregating payroll duties are good practice. Removing controls would raise risk.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-a3-03",
      area: "a",
      o: ["a3d", "a3e"],
      scenario: "Tamberlin Co is a listed retailer of home furnishings with 140 shops and a central warehouse. Its revenue grew by 30% last year after it bought a rival chain. The board has eight members: five executive directors and three non-executive directors (NEDs). You are reviewing its governance and have noted the following.\n\n(1) Alan Rees has been both chair and chief executive for six years.\n\n(2) The audit committee has three members: two NEDs and the finance director, Mia Holt, who chairs it. Neither NED has any financial background.\n\n(3) The executive directors decide their own pay each year, and their bonuses are based only on that year's profit.\n\n(4) At each annual general meeting two directors retire by rotation and stand for re-election.\n\nOne of the NEDs, Jonas Pell, was Tamberlin's finance director until two years ago and now also chairs the board of a supplier. Tamberlin has no internal audit function, and staff have no confidential way to raise concerns about wrongdoing. The board has said it will consider internal audit 'once the new IT system is in', which is expected in about two years. Board papers often reach directors on the morning of the meeting, and the board has never assessed its own performance.",
      items: [
        {
          id: "mtq-a3-03-1",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Which of the facts numbered (1) to (4) show a deficiency in Tamberlin's corporate governance?",
          options: ["1, 2 and 3 only", "1, 3 and 4 only", "2, 3 and 4 only", "1, 2, 3 and 4"],
          answer: 3,
          wrong: {
            0: "Fact (4) is also a deficiency: re-electing two directors a year leaves most directors unchallenged for years; good practice is annual re-election of every director.",
            1: "Fact (2) is also a deficiency: the finance director is an executive and should not sit on, let alone chair, the audit committee.",
            2: "Fact (1) is also a deficiency: one person as chair and chief executive concentrates power."
          },
          why: "All four are deficiencies: concentrated power at the top, an audit committee led by an executive and without financial expertise, executives setting their own short-term pay, and too infrequent re-election.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-03-2",
          type: "mr",
          marks: 2,
          diff: 1,
          stem: "Which TWO recommendations would deal with the weaknesses in Tamberlin's audit committee set out in fact (2)?",
          options: [
            "Replace Mia Holt on the committee with an independent NED",
            "Appoint Jonas Pell to chair the committee, given his finance experience",
            "Make sure at least one member has recent and relevant financial experience",
            "Make the chief executive a member so the board's view is heard"
          ],
          answer: [0, 2],
          wrong: { "1": "Jonas Pell was finance director until recently and chairs a supplier's board, so he is unlikely to be independent.", "3": "Executives may attend by invitation but should not be members of the committee." },
          why: "The audit committee should be made up of independent NEDs only, at least one with recent and relevant financial experience, so that reporting and the auditor are overseen objectively.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-03-3",
          type: "mc",
          marks: 2,
          diff: 1,
          stem: "Which words correctly complete this sentence?\nJonas Pell is ________ to be regarded as an independent NED, because he ________.",
          options: [
            "likely / no longer works for Tamberlin as an employee",
            "unlikely / was employed by Tamberlin until recently",
            "unlikely / is a non-executive rather than an executive",
            "likely / knows Tamberlin's finances in detail"
          ],
          answer: 1,
          wrong: {
            0: "Leaving employment two years ago is recent; past employment still affects independence for some years.",
            2: "Being a NED is a role, not independence; many NEDs are not independent.",
            3: "Detailed knowledge from a former executive role is a reason he is not independent, not a reason he is."
          },
          why: "Recent employment by the company, and here a role at a supplier, make a NED unlikely to be independent, as he may be reluctant to challenge decisions he once shared in.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-03-4",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "What should Tamberlin's board do about fact (4)?",
          options: [
            "Have every director stand for re-election at each AGM",
            "Keep rotation, as every director stands at least once in four years",
            "Have only the executive directors stand for re-election each year",
            "Have NEDs stand for re-election only when their term of office ends"
          ],
          answer: 0,
          wrong: {
            1: "Four years without facing shareholders is too long; good practice is annual re-election.",
            2: "NEDs as well as executives should be accountable to shareholders every year.",
            3: "Waiting until a term ends leaves NEDs unaccountable for years."
          },
          why: "Annual re-election of all directors lets shareholders hold each director to account every year; two directors a year by rotation is too infrequent.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-03-5",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Which recommendation best deals with the lack of internal audit at Tamberlin?",
          options: [
            "Ask the external auditor to carry out internal audit work as well",
            "Set up an internal audit team now that reports to the finance director",
            "Wait until the new IT system is in, as the board has proposed",
            "Have the audit committee review the need and set up internal audit now"
          ],
          answer: 3,
          wrong: {
            0: "For a listed client the external auditor cannot provide internal audit services that create a self-review threat.",
            1: "Internal audit should report to the audit committee, not to the finance director whose area it reviews.",
            2: "A large, growing company with 140 shops and a new system needs internal audit now; delay leaves the risks unmonitored."
          },
          why: "The audit committee should consider each year whether internal audit is needed; with 140 shops, an acquisition and a new system, the need is clear now, reporting to the committee.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-a3-01",
      area: "a",
      o: ["a3d", "a3e", "a4b", "a4c"],
      scenario: "Vellacott Co is a listed company that designs and makes pumps for the water industry. Its revenue is $410m and it employs 2,600 people at four sites. Your firm, Ashby Quarrell & Co, has audited Vellacott for three years, and you are the audit manager. While planning this year's audit you have reviewed Vellacott's governance arrangements and noted the following.\n\nThe board. Oliver Vellacott, whose family founded the company, is both chair and chief executive. The board has six members: four executive directors and two non-executive directors (NEDs). One NED, Daniel Vellacott, is Oliver's brother; the other, Priya Nair, also sits on the boards of five other listed companies. There is no senior independent director. Board papers are sent out on the day of each meeting, and the board has never formally assessed its own performance or that of individual directors.\n\nPay. There is no remuneration committee. Each year the executive directors agree their own salaries and bonuses at a board meeting. Bonuses are paid in cash and are based only on that year's profit before tax; once paid, they cannot be recovered even if profit is later restated.\n\nAudit committee. The audit committee is made up of Daniel Vellacott, Priya Nair and the finance director, Grant Ellis, who chairs it. None of the members has recent financial experience apart from Grant Ellis. The committee meets once a year, just before the financial statements are approved.\n\nRe-election. Under the company's articles, two directors retire by rotation at each annual general meeting and stand for re-election.\n\nInternal audit and whistleblowing. Vellacott has no internal audit function; the board says the external audit gives it all the assurance it needs. Staff who are worried about wrongdoing have been told to raise it with their line manager.\n\nEthical matters. Oliver Vellacott has invited the audit engagement partner, Simone Clarke, to join the board as a NED once Daniel retires next year, because of her knowledge of the business. Grant Ellis has also offered the members of the audit team the free use of the company's holiday villa in Spain for a week each this summer, as thanks for their hard work.",
      items: [
        {
          id: "cr-a3-01-1",
          type: "write",
          marks: 12,
          diff: 2,
          stem: "Identify and explain SIX corporate governance deficiencies at Vellacott Co and recommend a change to address each. (1 mark for each deficiency explained and 1 mark for each recommendation.)",
          guide: [
            { p: "Deficiency: Oliver Vellacott is both chair and chief executive, so power is concentrated in one person and no one leads the board in challenging him.", m: 1 },
            { p: "Recommendation: split the roles; appoint an independent NED as chair, with Oliver remaining chief executive.", m: 1 },
            { p: "Deficiency: only two of six directors are NEDs and neither is independent (Daniel is Oliver's brother), so the executives face little independent challenge.", m: 1 },
            { p: "Recommendation: appoint more independent NEDs so that at least half the board, excluding the chair, is independent; Daniel should not be counted as independent.", m: 1 },
            { p: "Deficiency: Priya Nair sits on five other listed boards, so she may not have enough time to carry out her role.", m: 1 },
            { p: "Recommendation: the nomination committee should confirm she can commit enough time, or replace her with a NED who can.", m: 1 },
            { p: "Deficiency: there is no senior independent director, so shareholders and directors have no one other than the chair to take concerns to.", m: 1 },
            { p: "Recommendation: appoint an independent NED as senior independent director, who also leads the yearly appraisal of the chair.", m: 1 },
            { p: "Deficiency: there is no remuneration committee and the executives set their own pay, so pay may be excessive and not linked to performance.", m: 1 },
            { p: "Recommendation: set up a remuneration committee of independent NEDs to set executive pay; no director should decide their own pay.", m: 1 },
            { p: "Deficiency: bonuses are cash, based only on one year's profit, with no clawback, encouraging short-term decisions and manipulation of profit.", m: 1 },
            { p: "Recommendation: link part of the bonus to longer-term measures, defer part of it (for example in shares) and add clawback if results are restated.", m: 1 },
            { p: "Deficiency: the finance director is a member and chair of the audit committee and the NED members are not independent or financially experienced, so there is no independent oversight of reporting or the auditor.", m: 1 },
            { p: "Recommendation: the committee should consist only of independent NEDs, with at least one having recent and relevant financial experience; the finance director attends by invitation only.", m: 1 },
            { p: "Deficiency: the audit committee meets only once a year, just before approval, too late to oversee the audit or controls during the year.", m: 1 },
            { p: "Recommendation: the committee should meet at least three or four times a year, timed around the audit plan, interim results and the financial statements.", m: 1 },
            { p: "Deficiency: only two directors stand for re-election each year by rotation, so directors may go several years without facing shareholders.", m: 1 },
            { p: "Recommendation: every director should stand for re-election at each annual general meeting.", m: 1 },
            { p: "Deficiency: no internal audit function in a large listed company with four sites; the external audit is not designed to give assurance on controls to the board.", m: 1 },
            { p: "Recommendation: the audit committee should review the need for internal audit and set up a function (in-house or outsourced) reporting to the committee.", m: 1 },
            { p: "Deficiency: staff can only raise concerns with their line manager, who may be involved, so wrongdoing may go unreported.", m: 1 },
            { p: "Recommendation: set up confidential whistleblowing arrangements, such as a hotline to the audit committee chair, reviewed by the committee.", m: 1 },
            { p: "Deficiency: board papers arrive on the day of the meeting and the board is never evaluated, so directors cannot prepare and weaknesses go unaddressed.", m: 1 },
            { p: "Recommendation: send papers about a week before each meeting and carry out a formal annual evaluation of the board, its committees and each director.", m: 1 }
          ],
          model: "1 Deficiency: Oliver Vellacott is both chair and chief executive. One person runs the company and leads the board that should challenge him, so his decisions are unlikely to be questioned. Recommendation: the roles should be split, with an independent NED appointed as chair.\n\n2 Deficiency: only two of the six directors are NEDs, and Daniel Vellacott, the chief executive's brother, cannot be regarded as independent. The executives therefore dominate the board. Recommendation: Vellacott should appoint further independent NEDs so that at least half of the board, excluding the chair, is independent.\n\n3 Deficiency: there is no remuneration committee and the executives agree their own pay, with cash bonuses based on one year's profit and no clawback. This encourages excessive pay and short-term decisions, and gives directors a reason to overstate profit. Recommendation: a remuneration committee of independent NEDs should set executive pay, with part of any bonus based on longer-term targets, deferred in shares and subject to clawback.\n\n4 Deficiency: the finance director chairs the audit committee, and its NED members are neither independent nor financially experienced. The person responsible for the financial statements is overseeing their audit, so there is no independent oversight. Recommendation: the committee should be made up only of independent NEDs, at least one with recent and relevant financial experience; the finance director should attend only by invitation.\n\n5 Deficiency: two directors retire by rotation each year, so most directors go years without facing shareholders. Recommendation: every director should stand for re-election at each annual general meeting.\n\n6 Deficiency: there is no internal audit function, although Vellacott is a large listed company with four sites, and staff can raise concerns only with their line managers. The board has no independent assurance on its controls, and wrongdoing may go unreported. Recommendation: the audit committee should review the need for internal audit and set up a function reporting to it, and the company should set up a confidential whistleblowing line to the audit committee chair.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-a3-01-2",
          type: "write",
          marks: 4,
          diff: 1,
          stem: "Explain FOUR benefits to Vellacott Co of having an effective audit committee.",
          guide: [
            { p: "It oversees financial reporting, so the financial statements are more likely to be reliable, increasing shareholders' and lenders' confidence.", m: 1 },
            { p: "It strengthens the external auditor's independence: it recommends the auditor's appointment and fee, reviews non-audit services and gives the auditor a channel that bypasses the executives.", m: 1 },
            { p: "It reviews the effectiveness of internal control and risk management, helping the board meet its responsibility for them.", m: 1 },
            { p: "It oversees internal audit, approving its plan and receiving its reports, which protects internal audit's independence.", m: 1 },
            { p: "It allows NEDs with relevant expertise to spend time on complex reporting issues, freeing the full board's time.", m: 1 },
            { p: "It can oversee whistleblowing arrangements so that staff concerns are investigated independently.", m: 1 }
          ],
          model: "An effective audit committee would oversee Vellacott's financial reporting, so that judgements such as provisions and revenue recognition are challenged by independent directors, making the statements more reliable for shareholders. It would strengthen the external auditor's independence, as the committee rather than the executives would recommend the appointment and fee of the auditor and approve any non-audit services, and the auditor could raise concerns with it directly. It would review internal control and risk management and report on them to the board, helping the directors meet their responsibilities. It would also oversee internal audit and whistleblowing, approving internal audit's plan and receiving its reports, which protects its independence from the managers whose areas it reviews.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-a3-01-3",
          type: "write",
          marks: 4,
          diff: 2,
          stem: "Identify and explain the ethical threat raised by each of the two ethical matters, and describe how Ashby Quarrell & Co should respond to each.",
          guide: [
            { p: "Simone Clarke joining Vellacott's board: a self-review threat (she would take part in decisions and statements her firm audits) and a familiarity threat with the directors; she would also take on management responsibility.", m: 1 },
            { p: "No safeguard can reduce this to an acceptable level: she must decline while the firm is auditor (or the firm must resign if she accepts); if she later joins, a cooling-off period applies.", m: 1 },
            { p: "While she considers the offer, her possible future employment creates a self-interest threat now: she should tell the firm, be removed from the audit team at once, and her recent work on the audit should be reviewed.", m: 1 },
            { p: "The free use of the villa: a self-interest threat (and possibly familiarity or intimidation), as the team may be reluctant to challenge the finance director who gave a valuable gift.", m: 1 },
            { p: "A week's free holiday is not trivial and inconsequential, so the offer must be declined, and the matter reported to the engagement partner and noted on file.", m: 1 }
          ],
          model: "The invitation to Simone Clarke to join Vellacott's board creates a self-review threat, as she would share in decisions and approve financial statements that her firm audits, and a familiarity threat, as she would become part of the board whose work the audit examines. No safeguard could reduce this to an acceptable level, so she must decline the invitation while the firm is Vellacott's auditor; if she accepted, the firm could not continue as auditor.\n\nThe offer of a week in the company villa to each team member creates a self-interest threat, as the team may be reluctant to challenge the finance director who has given them a valuable benefit. A week's free holiday is not trivial and inconsequential, so the team must decline it, and the offer should be reported to the engagement partner and recorded on the audit file.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
