// ACCA AA part A2: Regulating external audit. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).a2 = {
  lessons: {
    a2a: {
      cap: "Regulating auditors",
      tldr: "Law requires audits and says who may do them; professional bodies register, monitor and discipline auditors under oversight.",
      icon: "law",
      points: [
        { h: "Why regulate", t: "Many users rely on audit opinions they cannot check. Regulation protects the **public interest** by making sure auditors are **competent, independent** and work to **high standards**." },
        { h: "Company law", t: "National law **requires** most companies to be audited, sets out **who may be appointed**, how auditors are appointed and removed, and their **rights and duties**." },
        { h: "Who may audit", t: "Usually a member of a **recognised supervisory body** (such as ACCA) holding a **practising certificate** or registered as an auditor, with the right qualifications and experience." },
        { h: "Who may not", t: "An **officer or employee** of the company being audited, or a **partner or employee** of such a person, is **ineligible**. A person who is not independent may not act." },
        { h: "Supervisory bodies", t: "Recognised bodies **register** auditors, set **eligibility** rules, require **CPD**, set **ethical** and technical rules, **monitor** audit work through inspection visits, and **investigate and discipline** members." },
        { h: "Oversight", t: "The professional bodies are themselves overseen by an **independent public oversight body** in most countries, so the profession does not simply regulate itself." },
        { h: "Global standard setters", t: "The **IAASB** sets the International Standards on Auditing; the **IESBA** sets the international Code of Ethics. Both work within the **IFAC** structure, with public interest oversight." }
      ],
      visual: {
        kind: "flow",
        title: "Layers of audit regulation",
        steps: [
          { h: "Company law", t: "Requires audit and sets eligibility, appointment, rights and duties" },
          { h: "Oversight body", t: "Independent public body that supervises the professional bodies" },
          { h: "Supervisory bodies", t: "Register, monitor, set rules, discipline" },
          { h: "Audit firms", t: "Quality management, ethics and the ISAs on every audit" }
        ]
      },
      terms: [
        { t: "Recognised supervisory body", d: "A professional body allowed by law to register auditors and supervise their work, such as ACCA." },
        { t: "Practising certificate", d: "A licence from a professional body that allows a member to offer audit or other public practice services." },
        { t: "Ineligible auditor", d: "A person the law bars from acting as a company's auditor, such as its own officer or employee." },
        { t: "IAASB", d: "The International Auditing and Assurance Standards Board, which issues the International Standards on Auditing." },
        { t: "Continuing professional development (CPD)", d: "Ongoing learning that members must undertake to keep their knowledge and skills up to date." }
      ],
      example: {
        scenario: "Tobias is the part-time financial controller of Harrowgate Fabrics Co. He is also a qualified accountant with a practising certificate and offers to become Harrowgate's auditor.",
        steps: [
          "Qualification: Tobias holds a practising certificate, which normally supports eligibility.",
          "Position: he is an employee and officer-level manager of Harrowgate.",
          "Rule: an officer or employee of the company is ineligible to audit it.",
          "Reason: he would be checking his own work and could not be independent."
        ],
        answer: "Tobias cannot be Harrowgate's auditor, however well qualified, because he works for the company."
      },
      traps: [
        { wrong: "Any qualified accountant can audit any company.", right: "The auditor must be registered with a supervisory body and must not be an officer or employee of the client." },
        { wrong: "The profession regulates itself with no outside check.", right: "Independent oversight bodies supervise the professional bodies in most countries." },
        { wrong: "The IAASB sets the Code of Ethics.", right: "The IAASB sets auditing standards; the IESBA sets the ethics code." },
        { wrong: "Supervisory bodies only collect fees.", right: "They register, monitor, set rules, require CPD and discipline members." }
      ],
      check: {
        q: "Who is ineligible to be a company's auditor?",
        options: [
          "A registered auditor with no links to the company",
          "An employee of the company",
          "A firm that audits the company's main supplier"
        ],
        answer: 1,
        why: "Law bars an officer or employee of the company, or their partner or employee, from being its auditor."
      }
    },
    a2b: {
      cap: "Appointing auditors",
      tldr: "Members appoint and remove auditors; auditors who are removed or resign have rights to explain their side.",
      icon: "people",
      points: [
        { h: "Who appoints", t: "Normally the **shareholders** by **ordinary resolution**, usually at the general meeting where the accounts are laid. The **directors** may appoint the **first** auditor and fill a **casual vacancy**." },
        { h: "Why shareholders", t: "The auditor reports to the **shareholders** on the directors' account. If directors controlled the appointment, the auditor's **independence** would suffer." },
        { h: "Removal", t: "Shareholders may remove an auditor before the term ends by **ordinary resolution**, with **special notice** given to the company. Directors cannot remove the auditor on their own." },
        { h: "Rights on removal", t: "The auditor may make **written representations** to be sent to members, and may **attend and speak** at the meeting where removal is proposed." },
        { h: "Resignation", t: "The auditor resigns by **written notice** sent to the company's registered office, with a **statement of circumstances** for members and creditors, or a statement that there are none." },
        { h: "Rights on resignation", t: "A resigning auditor may **requisition a general meeting** to explain the reasons, ask for a **statement to be circulated** to members, and **attend and speak** at the meeting." },
        { h: "Why these rights", t: "Directors who dislike the auditor's findings might push it out quietly. The rights let the auditor **tell the shareholders** why it is leaving or being removed." }
      ],
      visual: {
        kind: "compare",
        title: "Appointment, removal and resignation",
        cols: ["Who acts", "Auditor's rights"],
        rows: [
          {
            h: "Appointment",
            cells: ["Shareholders; directors for first or casual vacancy", "Agree terms in an engagement letter"]
          },
          {
            h: "Removal",
            cells: ["Shareholders, ordinary resolution with special notice", "Written representations; attend and speak"]
          },
          {
            h: "Resignation",
            cells: ["The auditor, by written notice", "Statement of circumstances; requisition a meeting; speak"]
          }
        ]
      },
      terms: [
        { t: "Ordinary resolution", d: "A resolution passed by a simple majority of the votes of shareholders." },
        { t: "Special notice", d: "Extra advance notice to the company of a resolution, required for example to remove an auditor." },
        { t: "Casual vacancy", d: "A vacancy in the office of auditor arising between general meetings, such as on resignation." },
        { t: "Statement of circumstances", d: "A statement by a departing auditor of matters connected with leaving that members or creditors should know of." }
      ],
      example: {
        scenario: "Kingsmere Tools Co's directors are unhappy that their auditor, Ivers & Co, has challenged an inventory valuation. The finance director emails Ivers saying it is dismissed with immediate effect.",
        steps: [
          "Power: removal belongs to the shareholders, not the directors.",
          "Process: an ordinary resolution with special notice is needed.",
          "Ivers's rights: written representations circulated to members, and to attend and speak at the meeting.",
          "Result: the email has no effect; Ivers remains auditor until shareholders vote to remove it."
        ],
        answer: "The directors cannot dismiss Ivers. Only the shareholders can, and Ivers can put its side to them first."
      },
      traps: [
        { wrong: "Directors can remove the auditor.", right: "Only shareholders can, by ordinary resolution with special notice." },
        { wrong: "Removal needs a special resolution.", right: "It needs an ordinary resolution, with special notice." },
        { wrong: "A resigning auditor simply leaves.", right: "It must deposit a statement of circumstances (or say there are none)." },
        { wrong: "Directors can never appoint the auditor.", right: "They may appoint the first auditor and fill a casual vacancy." }
      ],
      check: {
        q: "Who normally appoints a company's auditor?",
        options: ["The finance director", "The shareholders", "The audit firm itself"],
        answer: 1,
        why: "Shareholders appoint the auditor by ordinary resolution, which protects the auditor's independence from the directors."
      }
    },
    a2c: {
      cap: "Rights and duties",
      tldr: "Auditors may see all records and question officers, and must report to members on the statements and by exception.",
      icon: "lock",
      points: [
        { h: "Access to records", t: "A **right of access at all times** to the company's books, accounts and vouchers, wherever they are kept." },
        { h: "Information and explanations", t: "A right to **require information and explanations** from the company's officers and employees that the auditor thinks necessary." },
        { h: "General meetings", t: "A right to **receive notice** of, **attend** and **be heard** at general meetings on matters that concern the auditor, and to receive copies of **written resolutions**." },
        { h: "The main duty", t: "To **report to the members** whether the financial statements give a **true and fair view** (or present fairly) and are prepared in line with the framework and the law." },
        { h: "Reporting by exception", t: "The auditor reports only if a problem exists: **adequate accounting records** were not kept, the statements **do not agree** with the records, or the auditor **did not receive** all information and explanations needed." },
        { h: "Other information", t: "The auditor **reads the other information** in the annual report, such as the directors' report, and reports any **material inconsistency** with the statements or with knowledge from the audit." },
        { h: "Duty of care", t: "Auditors must do the work with **reasonable skill and care**, following the ISAs and ethical rules. Their duty is owed mainly to the **company and its shareholders as a body**." }
      ],
      visual: {
        kind: "compare",
        title: "The auditor's rights and duties",
        cols: ["Rights", "Duties"],
        rows: [
          { h: "Records", cells: ["Access to books and vouchers at all times", "Report if records are inadequate"] },
          {
            h: "People",
            cells: ["Require information and explanations from officers", "Report if explanations were not received"]
          },
          {
            h: "Meetings",
            cells: ["Notice, attendance and the right to speak", "Report to members on the statements"]
          }
        ]
      },
      terms: [
        { t: "Right of access", d: "The auditor's legal right to see a company's books, accounts and vouchers at all times." },
        { t: "Reporting by exception", d: "Reporting a matter only when a problem is found, such as inadequate accounting records." },
        { t: "Other information", d: "Information in the annual report other than the financial statements and the auditor's report." },
        { t: "Material inconsistency", d: "A significant difference between the other information and the financial statements or the auditor's knowledge." }
      ],
      example: {
        scenario: "At Ruthven Textiles Co the managing director refuses to let the auditor see the board minutes, saying they are confidential. The auditor also finds that no inventory records were kept at one of the three warehouses.",
        steps: [
          "Right: the auditor has a right of access to the company's books and records and to explanations from officers.",
          "Action: the auditor reminds the managing director of the legal right and asks again.",
          "If still refused: the auditor has not received all information and explanations needed and reports this.",
          "Warehouse: missing records mean adequate accounting records may not have been kept, also reported by exception.",
          "Opinion: if evidence cannot be obtained, the auditor considers a modified opinion."
        ],
        answer: "Ruthven cannot lawfully keep its minutes from the auditor; continued refusal and the missing records are reported, and may affect the opinion."
      },
      traps: [
        { wrong: "Auditors may see records only with the directors' permission.", right: "They have a legal right of access at all times." },
        { wrong: "Auditors report on everything they look at.", right: "Some matters, such as inadequate records, are reported only by exception." },
        { wrong: "Auditors may not attend general meetings.", right: "They have the right to notice, to attend and to be heard." },
        { wrong: "The auditor reports to the directors.", right: "The auditor's report is addressed to the members." }
      ],
      check: {
        q: "To whom is the auditor's report on the financial statements addressed?",
        options: ["The company's members", "The board of directors", "The tax authority"],
        answer: 0,
        why: "The auditor is appointed by and reports to the members on the directors' financial statements."
      }
    },
    a2d: {
      cap: "Limits of an audit",
      tldr: "An audit cannot give certainty: reporting needs judgement, evidence persuades, testing samples, and fraud can be hidden.",
      icon: "warning",
      points: [
        { h: "Reasonable, not absolute", t: "The auditor can reduce audit risk to an **acceptably low** level, never to nil. This is due to **inherent limitations**, not poor work." },
        { h: "Nature of financial reporting", t: "Many figures rest on **judgement**: estimates, provisions, valuations, useful lives. Some uncertainty cannot be removed by more audit work." },
        { h: "Nature of procedures", t: "Evidence is mostly **persuasive, not conclusive**. Management may not give complete information, and **fraud** may be **concealed**, involve **collusion** or **forged documents**." },
        { h: "Management override", t: "Senior managers can **override controls**, so even good systems may not stop a fraud by those at the top." },
        { h: "Testing and sampling", t: "Auditors test **samples**, chosen by risk, rather than every item, so a misstatement may sit in items not tested." },
        { h: "Time and cost", t: "Users want reports **promptly** and at **reasonable cost**. The auditor cannot chase every possible matter without limit; this is a balance, not an excuse for poor work." },
        { h: "Not about future or efficiency", t: "The opinion speaks of the **statements**: it does not guarantee **future survival**, the **efficiency** of management or the absence of all fraud." },
        { h: "The expectation gap", t: "The difference between what users **think** an audit does and what it **actually** does. It is narrowed by explaining responsibilities in the auditor's report." }
      ],
      visual: {
        kind: "compare",
        title: "Why audit assurance is never absolute",
        cols: ["Source", "Example"],
        rows: [
          { h: "Financial reporting", cells: ["Judgement and estimates", "Provision for a lawsuit"] },
          { h: "Evidence", cells: ["Persuasive, not conclusive", "A customer confirms a balance"] },
          { h: "Fraud", cells: ["Concealment, collusion, forgery", "Staff collude to fake invoices"] },
          { h: "Controls", cells: ["Management override", "Director posts a journal past controls"] },
          { h: "Testing", cells: ["Samples, not every item", "60 of 9,000 invoices tested"] },
          { h: "Timeliness", cells: ["Report needed on time, at reasonable cost", "Signing deadline"] }
        ]
      },
      terms: [
        { t: "Inherent limitations of an audit", d: "Features of financial reporting, audit procedures and timing that mean an audit cannot give absolute assurance." },
        { t: "Management override", d: "Managers bypassing or ignoring controls that would otherwise stop or detect a misstatement." },
        { t: "Collusion", d: "Two or more people acting together to get round controls, often to commit fraud." },
        { t: "Expectation gap", d: "The difference between what users believe an audit provides and what it actually provides." }
      ],
      example: {
        scenario: "After the audit of Glenholme Seeds Co, it emerges that the sales manager and a customer's buyer forged delivery notes for goods never sent. The auditor had tested a sample of sales against delivery notes that looked genuine.",
        steps: [
          "Collusion: two people outside normal checks acted together.",
          "Forgery: the documents the auditor saw looked genuine.",
          "Sampling: the auditor tested a selection, chosen by risk.",
          "Limit: an audit carried out under the ISAs may still miss well-concealed fraud.",
          "Question: was the audit planned and performed with scepticism? If so, the auditor met the standard."
        ],
        answer: "Missing a concealed, collusive fraud does not by itself show the audit was poor: reasonable assurance has inherent limits."
      },
      traps: [
        { wrong: "If fraud is found after an audit, the auditor failed.", right: "An audit done under the ISAs may still miss well-concealed fraud." },
        { wrong: "Cost and time are acceptable reasons to skip procedures.", right: "They limit the audit's scope in general but never justify skipping needed work." },
        { wrong: "An unmodified opinion means the company will survive.", right: "The opinion is about the statements, not future survival." },
        { wrong: "More testing would give absolute assurance.", right: "Judgement in reporting and the nature of evidence remain, whatever the testing." }
      ],
      check: {
        q: "Which of these is an inherent limitation of an audit?",
        options: [
          "The auditor must be independent",
          "Evidence is mostly persuasive, not conclusive",
          "The auditor reports to shareholders"
        ],
        answer: 1,
        why: "Because evidence persuades rather than proves, an audit gives reasonable, not absolute, assurance."
      }
    },
    a2e: {
      cap: "Setting the ISAs",
      tldr: "The IAASB writes ISAs through open due process; countries adopt them through law or their own standards, and local law comes first.",
      icon: "book",
      points: [
        { h: "Who writes them", t: "The **International Auditing and Assurance Standards Board (IAASB)**, an independent board within the **IFAC** structure, sets ISAs and other assurance standards." },
        { h: "Public interest oversight", t: "The **Public Interest Oversight Board (PIOB)** checks that the IAASB follows **due process** and acts in the public interest. A **Consultative Advisory Group** gives stakeholders' views." },
        { h: "Due process", t: "A **project** is agreed and researched; the board issues an **exposure draft** for **public comment**; it reviews the comments, revises, then **votes** to approve the final standard." },
        { h: "Why consult", t: "Open comment from firms, regulators, preparers and users makes standards **practical**, **widely accepted** and **in the public interest**." },
        { h: "Authority", t: "ISAs have **no force on their own** in a country: they gain authority when **adopted** by law, a regulator or a national standard setter. Many countries adopt them, some with additions." },
        { h: "Local law first", t: "ISAs do **not override local law**. Where law sets extra requirements, the auditor meets them as well; an auditor may claim ISA compliance only after complying with **every relevant ISA**." },
        { h: "Using ISAs worldwide", t: "Common standards give **consistent audit quality** across borders, help **international investors** and groups, and let national bodies save effort by **building on** a shared base." }
      ],
      visual: {
        kind: "flow",
        title: "How an ISA is made",
        steps: [
          { h: "Project", t: "IAASB agrees a need, researches it" },
          { h: "Exposure draft", t: "Proposed standard published for public comment" },
          { h: "Comments", t: "Board reviews responses and revises" },
          { h: "Approval", t: "Board votes; PIOB confirms due process was followed" },
          { h: "Adoption", t: "Countries adopt through law or national standards" }
        ]
      },
      terms: [
        { t: "International Standards on Auditing (ISAs)", d: "Standards issued by the IAASB that set out how audits of financial statements should be carried out." },
        { t: "Due process", d: "The open, step-by-step procedure, including public consultation, used to develop a standard." },
        { t: "Exposure draft", d: "A proposed standard published for public comment before it is finalised." },
        { t: "Public Interest Oversight Board (PIOB)", d: "The body that oversees the IAASB to make sure its standards are set in the public interest." }
      ],
      example: {
        scenario: "Velmora, a small country, adopts the ISAs. Its company law also requires auditors to report whether the company has paid its staff pension contributions, something the ISAs do not ask.",
        steps: [
          "Adoption: the ISAs gain authority in Velmora through its own law.",
          "Extra rule: the pension report is a local legal requirement.",
          "Precedence: ISAs do not override local law, and local law adds to them here.",
          "Action: Velmora's auditors follow the ISAs and also report on pensions."
        ],
        answer: "Auditors in Velmora comply with both: the ISAs and the extra local requirement."
      },
      traps: [
        { wrong: "ISAs override national law.", right: "They do not; local law comes first and may add requirements." },
        { wrong: "IFAC member bodies write the ISAs one by one.", right: "The IAASB writes them, under public interest oversight." },
        { wrong: "ISAs are issued without consultation.", right: "Exposure drafts are published for public comment first." },
        { wrong: "An auditor may claim ISA compliance after following most ISAs.", right: "Only after complying with every ISA relevant to the audit." }
      ],
      check: {
        q: "Which body issues the International Standards on Auditing?",
        options: ["The IAASB", "The IASB", "The IESBA"],
        answer: 0,
        why: "The IAASB issues the ISAs. The IASB issues IFRS, and the IESBA issues the Code of Ethics."
      }
    },
    a2f: {
      cap: "Why quality matters",
      tldr: "A firm runs a system of quality management so its people meet standards and its reports are right; risk drives its design.",
      icon: "shield",
      points: [
        { h: "Why it matters", t: "Users rely on audit opinions. A poor audit can let **material misstatement** through, harm users and damage the **firm's reputation** and the **profession**." },
        { h: "Two levels", t: "**ISQM 1** covers the **firm's** system of quality management. **ISQM 2** covers **engagement quality reviews**. **ISA 220** covers quality on each **audit**." },
        { h: "The objective", t: "A system that gives the firm **reasonable assurance** that the firm and its people **meet professional standards and legal rules**, and that the **reports** it issues are **appropriate**." },
        { h: "Risk-based", t: "The firm sets **quality objectives**, identifies **quality risks** that could stop it meeting them, and designs **responses** to those risks. A larger firm with listed clients needs more than a sole practitioner." },
        { h: "Leadership", t: "Ultimate **responsibility and accountability** for the system lies with the firm's **chief executive or managing partner**, who must show that **quality comes first**, above fees and targets." },
        { h: "Annual evaluation", t: "At least **once a year**, the person ultimately responsible **evaluates** whether the system gives reasonable assurance that its objectives are met." },
        { h: "Public interest", t: "Consistent quality supports **trust in financial reporting**. Quality management is not optional paperwork: it is how the firm earns that trust." }
      ],
      visual: {
        kind: "cycle",
        title: "A risk-based system of quality management",
        steps: [
          { h: "Set objectives", t: "What good quality looks like in each area" },
          { h: "Identify risks", t: "What could stop the objectives being met" },
          { h: "Design responses", t: "Policies and procedures to address each risk" },
          { h: "Monitor", t: "Inspect files, find deficiencies" },
          { h: "Remediate", t: "Fix causes; evaluate the system each year" }
        ]
      },
      terms: [
        { t: "System of quality management", d: "The firm's policies and procedures, designed around risk, that give reasonable assurance of quality work and appropriate reports." },
        { t: "ISQM 1", d: "The standard on a firm's system of quality management for audits, reviews and other assurance and related services." },
        { t: "Quality objectives", d: "The results a firm's system of quality management aims to achieve." },
        { t: "Quality risk", d: "A risk that could, alone or with others, stop a firm achieving a quality objective." }
      ],
      example: {
        scenario: "Pryor Stannard, a firm of 12 partners, has just won its first two listed audit clients. Its quality manual was written ten years ago for small private clients.",
        steps: [
          "Objective: the firm's work and reports must meet standards for every client.",
          "New risks: listed audits raise risks around independence, expertise and engagement quality reviews.",
          "Response: update the system, assign specialists, plan engagement quality reviews.",
          "Leadership: the managing partner must own the update and evaluate it at the year end."
        ],
        answer: "A risk-based system must change as the firm's clients change; an old manual cannot cover new risks."
      },
      traps: [
        { wrong: "Quality is only the engagement partner's concern.", right: "The firm needs a system; ultimate responsibility sits with its leadership." },
        { wrong: "Every firm needs the same procedures.", right: "The system is scaled to the firm's own quality risks." },
        { wrong: "Quality management gives absolute assurance.", right: "It gives reasonable assurance." },
        { wrong: "ISA 220 covers the firm's whole system.", right: "ISA 220 covers each audit; ISQM 1 covers the firm's system." }
      ],
      check: {
        q: "Who has ultimate responsibility for a firm's system of quality management?",
        options: ["Each audit junior", "The firm's chief executive or managing partner", "The client's audit committee"],
        answer: 1,
        why: "ISQM 1 places ultimate responsibility and accountability on the firm's chief executive or managing partner (or equivalent)."
      }
    },
    a2g: {
      cap: "Quality components",
      tldr: "ISQM 1 has eight components, from governance and ethics to resources, engagement performance and monitoring and remediation.",
      icon: "layers",
      points: [
        { h: "The eight components", t: "**Risk assessment process**, **governance and leadership**, **relevant ethical requirements**, **acceptance and continuance**, **engagement performance**, **resources**, **information and communication**, **monitoring and remediation**." },
        { h: "Ethics", t: "Staff must follow the ethical rules, including **independence**: annual **independence confirmations**, records of financial interests, policies on **long association**, prompt handling of breaches." },
        { h: "Acceptance and continuance", t: "Take on or keep a client only after considering its **integrity**, the firm's **competence and resources**, and **ethical** issues. A fee pressure must not override these." },
        { h: "Resources", t: "**People** with the right skills and enough time, **technology** that works, and **intellectual resources** such as methodology. Training, appraisal and reward should value **quality**." },
        { h: "Engagement performance", t: "On each audit (ISA 220): the **engagement partner** is responsible for quality, with **direction, supervision and review**; **consultation** on difficult matters; **differences of opinion** resolved before the report is dated." },
        { h: "Engagement quality review", t: "An **objective evaluation** of significant judgements by a reviewer **outside the engagement team**, required for **listed** audits and others the firm chooses. The report is dated only after it. A former **engagement partner** must cool off for **two years** first." },
        { h: "Monitoring and remediation", t: "The firm **monitors** its system, for example by **inspecting completed files** (cold reviews). It finds the **root cause** of deficiencies and **fixes** them." },
        { h: "Information and communication", t: "Quality information flows **both ways**: firm to staff (policies, changes) and staff to firm (concerns, without fear of reprisal)." }
      ],
      visual: {
        kind: "compare",
        title: "ISQM 1 components in practice",
        cols: ["Component", "What it looks like"],
        rows: [
          {
            h: "Governance and leadership",
            cells: ["Quality first; clear responsibility", "Partner pay not driven by fees alone"]
          },
          { h: "Ethical requirements", cells: ["Independence and other rules", "Annual independence confirmations"] },
          {
            h: "Acceptance and continuance",
            cells: ["Right clients, right skills", "Integrity checks before accepting"]
          },
          {
            h: "Engagement performance",
            cells: ["Direction, supervision, review", "Partner reviews key judgements"]
          },
          { h: "Resources", cells: ["People, technology, methodology", "Specialists for complex areas"] },
          { h: "Monitoring and remediation", cells: ["Inspect, find root causes, fix", "Cold file reviews"] }
        ]
      },
      terms: [
        { t: "Engagement quality review", d: "An objective evaluation of the engagement team's significant judgements, done by a reviewer outside the team before the report is dated." },
        { t: "Cold file review", d: "An inspection of a completed audit file, after the report is signed, to monitor quality." },
        { t: "Hot review", d: "A review of an audit file before the auditor's report is signed." },
        { t: "Direction, supervision and review", d: "How the engagement partner guides the team, oversees their work and checks it before the report is signed." },
        { t: "Root cause", d: "The underlying reason a quality deficiency happened, which must be found to fix it." }
      ],
      example: {
        scenario: "At Corbel Lyle, the partner on the audit of Henstead Marine Co, a listed company, is away for the final two weeks. A senior manager signs off the file and the report is dated without anyone else reviewing it.",
        steps: [
          "Engagement performance: the engagement partner must review significant judgements before the report is dated.",
          "Listed client: an engagement quality review was required and was not done.",
          "Risk: material misstatement or an inappropriate opinion could go unnoticed.",
          "Fix: assign a partner to review, perform the EQR, and not date the report until both are complete."
        ],
        answer: "The report should not have been dated: both the partner's review and the engagement quality review were missing."
      },
      traps: [
        { wrong: "An engagement quality reviewer can come from the engagement team.", right: "The reviewer must be outside the team and objective." },
        { wrong: "The report can be dated before the EQR is finished.", right: "It is dated only once the review is complete." },
        { wrong: "Cold reviews happen before signing.", right: "Cold reviews inspect completed files; hot reviews happen before signing." },
        { wrong: "Monitoring means listing errors.", right: "Remediation needs the root cause found and fixed." }
      ],
      check: {
        q: "For which audits must an engagement quality review be performed?",
        options: ["Audits of listed entities", "Only audits with a fee over a set amount", "Only first-year audits"],
        answer: 0,
        why: "ISQM 1 requires an engagement quality review for audits of listed entities, and for others where law or the firm's own risk assessment calls for one."
      }
    },
    a2h: {
      cap: "Fixing weak quality",
      tldr: "In a scenario, link each fact to a quality component, explain why it threatens quality and recommend a practical fix.",
      icon: "target",
      points: [
        { h: "How to answer", t: "**Identify** the weakness from the facts, **explain** why it puts audit quality at risk, then **recommend** a specific fix. One mark each is the usual pattern." },
        { h: "Staffing", t: "Juniors left **unsupervised**, a team with **no industry experience**, or too few staff for the timetable. Fix: proper **supervision**, **training**, specialists, realistic budgets." },
        { h: "Review", t: "Work signed off **without review**, or a partner who reviews only the report. Fix: **manager and partner review** of all significant areas before the report is dated." },
        { h: "Ethics", t: "No **independence checks**, staff holding **shares** in a client, a long-serving partner, gifts accepted. Fix: annual **confirmations**, **rotation**, gift policy, removing the person from the team." },
        { h: "Acceptance", t: "Taking on a client **without checks** on integrity or competence, or keeping one after a **dispute** about fees. Fix: **acceptance procedures** before agreeing to act." },
        { h: "Pressure", t: "**Deadlines** cut short, staff told to **reduce hours**, partner pay tied to **selling other services**. Fix: leadership that rewards **quality**, not only fees." },
        { h: "Consultation and EQR", t: "Difficult issues settled **without consulting**, or a **listed** client with no engagement quality review. Fix: required consultation, an **EQR** before signing." }
      ],
      visual: {
        kind: "flow",
        title: "Answering a quality scenario",
        steps: [
          { h: "Spot", t: "Find the fact that breaks good practice" },
          { h: "Explain", t: "Why it puts the opinion or the firm at risk" },
          { h: "Recommend", t: "A specific, practical fix" },
          { h: "Link", t: "Name the ISQM 1 or ISA 220 area if it helps" }
        ]
      },
      terms: [
        { t: "Quality deficiency", d: "A weakness in a firm's system of quality management, or in an engagement, that may stop quality objectives being met." },
        { t: "Consultation", d: "Seeking advice on a difficult or contentious matter from people with suitable expertise, inside or outside the firm." },
        { t: "Engagement partner", d: "The partner responsible for an audit, its performance and the auditor's report issued for the firm." }
      ],
      example: {
        scenario: "At Ferrand Dalby, the audit of Quenby Logistics Co was given to a team with no experience of transport companies. A trainee tested the complex fuel-hedging balance alone. The partner signed the report the day after a manager raised doubts about the hedge accounting, without discussion.",
        steps: [
          "Weakness 1: no relevant experience. Risk: misunderstanding the client's risks. Fix: assign experienced staff or a specialist.",
          "Weakness 2: a trainee alone on a complex area. Risk: errors not found. Fix: assign complex areas to senior staff, with supervision.",
          "Weakness 3: an unresolved difference of opinion. Risk: a wrong opinion. Fix: resolve it, consulting if needed, before dating the report.",
          "Each point: identify, explain, recommend."
        ],
        answer: "Three weaknesses, each with a risk and a fix, would earn marks in a constructed-response answer."
      },
      traps: [
        { wrong: "Listing weaknesses is enough.", right: "Each needs an explanation of the risk and a specific recommendation." },
        { wrong: "Recommend 'better quality' in general.", right: "Recommendations must be specific and practical: who does what, when." },
        { wrong: "A small firm needs no quality policies.", right: "Every firm needs a system, scaled to its risks." },
        { wrong: "Differences of opinion can be settled after signing.", right: "They must be resolved before the report is dated." }
      ],
      check: {
        q: "An audit junior has tested a complex area with no supervision. What is the best recommendation?",
        options: [
          "Leave it, as the junior is qualified to read",
          "Assign the area to senior staff and review the work",
          "Remove the area from the audit"
        ],
        answer: 1,
        why: "Complex areas need experienced staff, with direction, supervision and review, to reduce the risk of undetected misstatement."
      }
    }
  },
  questions: [
    // a2a
    {
      id: "a2a-01", o: "a2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are normally ineligible to act as auditor of Larkhill Cement Co?",
      options: [
        "An employee of Larkhill Cement Co",
        "A registered audit firm with no links to Larkhill",
        "A business partner of Larkhill's finance director",
        "A firm that audited Larkhill's previous owner",
        "A member of a recognised supervisory body"
      ],
      answer: [0, 2],
      wrong: { 1: "A registered firm with no links to the client is eligible.", 3: "Auditing a former owner does not by itself make a firm ineligible.", 4: "Membership of a recognised body is part of being eligible." },
      why: "Law bars an officer or employee of the company, and a partner or employee of such a person, from being its auditor. They could not be independent.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-02", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a role of a recognised supervisory body?",
      options: [
        "Monitoring the work of its registered auditors",
        "Requiring members to undertake continuing professional development",
        "Preparing the financial statements of audit clients",
        "Investigating and disciplining members"
      ],
      answer: 2,
      wrong: { 0: "Supervisory bodies monitor audit work through inspections.", 1: "CPD requirements are set by supervisory bodies.", 3: "Supervisory bodies investigate complaints and discipline members." },
      why: "Recognised supervisory bodies register, monitor, set rules for, require CPD from and discipline auditors. Preparing clients' statements is management's job and no part of their role.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-03", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "The board that issues the International Standards on Auditing is the ________.\nWhich words correctly complete this sentence?",
      options: [
        "International Accounting Standards Board",
        "International Ethics Standards Board for Accountants",
        "International Auditing and Assurance Standards Board",
        "Public Interest Oversight Board"
      ],
      answer: 2,
      wrong: { 0: "The IASB issues IFRS, not auditing standards.", 1: "The IESBA issues the Code of Ethics.", 3: "The PIOB oversees standard setters; it does not write ISAs." },
      why: "The IAASB develops and issues the ISAs and other international assurance standards, under public interest oversight.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-04", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Why is external audit regulated?",
      options: [
        "So that auditors can charge higher fees for the work they carry out",
        "So that directors can choose the opinion they want",
        "So that companies can avoid publishing accounts",
        "So that users can rely on audits being competent and independent"
      ],
      answer: 3,
      wrong: { 0: "Fees are not the purpose of regulation.", 1: "Regulation aims to stop directors influencing the opinion.", 2: "Audit regulation does not affect the duty to publish accounts." },
      why: "Users rely on opinions they cannot check themselves. Regulation protects the public interest by making sure auditors are eligible, competent, independent and follow standards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-05", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "Match each body to what it does.",
      rows: ["IAASB", "IESBA", "A recognised supervisory body", "An independent oversight body"],
      cols: [
        "Sets auditing standards",
        "Sets the ethics code",
        "Registers and monitors auditors",
        "Supervises the professional bodies"
      ],
      answer: [0, 1, 2, 3],
      why: "The IAASB sets ISAs and the IESBA the Code of Ethics. Recognised supervisory bodies register and monitor auditors, and independent oversight bodies supervise them in turn.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-06", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Odette, a qualified accountant, holds 1% of the shares in Brockley Vans Co but is not employed by it. Under the usual eligibility rules in company law, can she be appointed its auditor?",
      options: [
        "Yes, but under the ethics code she must dispose of the shares before she acts",
        "No, because any shareholder is barred by company law",
        "Yes, and the shareholding raises no issue at all under any rules",
        "No, because she is not a director of the company"
      ],
      answer: 0,
      wrong: { 1: "Company law usually bars officers and employees, not shareholders; the ethics code deals with the shares.", 2: "A direct financial interest in an audit client is a self-interest threat so significant that no safeguard can reduce it; the ethics code does not allow it.", 3: "Being a director would make her ineligible, not eligible." },
      why: "The legal bar covers officers and employees and their partners or employees. A shareholding is dealt with by ethics: no safeguard can reduce the threat from a direct financial interest in an audit client, so she must dispose of the shares before she could act.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-07", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are usually needed for a person to be eligible as a company auditor?",
      options: [
        "Membership of a recognised supervisory body",
        "A shareholding in the company",
        "A practising certificate or registration as an auditor",
        "Approval of the appointment by the tax authority",
        "Employment by the company"
      ],
      answer: [0, 2],
      wrong: { 1: "A shareholding is a threat to independence, not a requirement.", 3: "The tax authority does not approve auditors.", 4: "Employees of the company are ineligible." },
      why: "Eligibility normally needs membership of a recognised supervisory body and registration or a practising certificate under its rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-08", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following usually sets out the legal requirement for a company to have an audit?",
      options: ["The ISAs", "The IESBA Code", "National company law", "The audit firm's own manual"],
      answer: 2,
      wrong: { 0: "ISAs say how to audit, not which companies must be audited.", 1: "The Code sets ethical rules for accountants.", 3: "A firm's manual binds its staff, not companies." },
      why: "Company law in each country requires audits, sets exemptions and governs appointment, removal, rights and duties. The ISAs govern how the audit is done.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-09", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 Recognised supervisory bodies may inspect the audit files of their registered auditors.\n2 Recognised supervisory bodies are themselves overseen by an independent body in most countries.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: oversight bodies supervise the professional bodies.", 1: "Statement 1 is also correct: monitoring includes file inspections.", 3: "Both statements are correct." },
      why: "Supervisory bodies monitor audit quality, including by inspecting files, and are subject to independent public oversight so the profession does not simply police itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-10", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "Are these true or false of a recognised supervisory body such as ACCA?",
      rows: [
        "It may withdraw a member's practising certificate",
        "It requires members to keep their knowledge up to date",
        "It appoints auditors to companies",
        "It sets rules members must follow on ethics"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Supervisory bodies can discipline members, including withdrawing certificates, require CPD and set ethical rules. Appointing a company's auditor is for its shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-11", o: "a2a", type: "mc", marks: 2, diff: 3,
      stem: "Which is the strongest reason why the employee of a company may not be its auditor?",
      options: [
        "An employee would lack the independence needed to give an objective opinion",
        "Employees are not allowed to read the accounting records",
        "Employees are not allowed to belong to professional bodies",
        "An employee is paid by the company, so the audit fee would have to be too low"
      ],
      answer: 0,
      wrong: { 1: "Employees do read records as part of their work.", 2: "Employees may be members of professional bodies.", 3: "The concern is independence, not the size of the fee." },
      why: "An employee works under the directors and may have prepared the figures, so could not be seen as, or be, independent: self-review, self-interest and intimidation threats would all arise.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-12", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Which body sets the international Code of Ethics that applies to professional accountants, including auditors?",
      options: ["The IAASB", "The IASB", "The PIOB", "The IESBA"],
      answer: 3,
      wrong: { 0: "The IAASB sets auditing and assurance standards.", 1: "The IASB sets financial reporting standards.", 2: "The PIOB oversees the standard setters' due process." },
      why: "The International Ethics Standards Board for Accountants (IESBA) issues the international Code of Ethics, including the International Independence Standards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-13", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "A complaint is made that Wyvern & Co carried out an audit without proper evidence. Which body would normally investigate and, if needed, discipline the firm?",
      options: [
        "The audited company's board of directors",
        "The firm's recognised supervisory body",
        "The IAASB",
        "The company's largest customer"
      ],
      answer: 1,
      wrong: { 0: "The board has no power to discipline the audit firm.", 2: "The IAASB sets standards; it does not discipline firms.", 3: "A customer has no regulatory role." },
      why: "Recognised supervisory bodies investigate complaints against their members and can discipline them, for example with fines or withdrawal of registration.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-14", o: "a2a", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following are typical sanctions a supervisory body may impose on an auditor?",
      options: [
        "A fine",
        "Reversing the company's dividend",
        "Withdrawing registration as an auditor",
        "Removing the company's directors",
        "Changing the company's financial statements"
      ],
      answer: [0, 2],
      wrong: { 1: "Dividends are a matter for the company, not the auditor's regulator.", 3: "Only shareholders or a court can remove directors.", 4: "The regulator cannot rewrite a company's statements." },
      why: "Disciplinary sanctions on auditors include reprimands, fines and withdrawal of registration or a practising certificate. They act on the auditor, not on the client.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-15", o: "a2a", type: "mc", marks: 2, diff: 3,
      stem: "Imran is a member of ACCA but does not hold a practising certificate. A small company asks him to sign its statutory auditor's report. What should he do?",
      options: [
        "Sign it, as ACCA membership alone makes him eligible",
        "Sign it, but charge a lower fee",
        "Sign it, as the company is small and the audit is simple",
        "Decline, as he is not registered to act as an auditor"
      ],
      answer: 3,
      wrong: { 0: "Membership alone is not enough; registration or a certificate is needed.", 1: "The fee has no bearing on eligibility.", 2: "A statutory audit of a small company still needs an eligible auditor." },
      why: "To act as a statutory auditor a person must be eligible under the rules of a recognised supervisory body, which usually means holding a practising certificate or registration.",
      rev: ['solve', 'fact']
    },
    // a2b
    {
      id: "a2b-01", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "A company's auditor is normally appointed by ________.\nWhich words correctly complete this sentence?",
      options: ["the finance director", "the shareholders", "the audit committee alone", "the supervisory body"],
      answer: 1,
      wrong: { 0: "Appointment by a director would threaten independence.", 2: "The audit committee recommends, but shareholders appoint.", 3: "The supervisory body registers auditors; it does not appoint them to companies." },
      why: "Shareholders normally appoint the auditor by ordinary resolution at a general meeting. This keeps the auditor answerable to the owners, not the directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-02", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "In which TWO situations may the directors usually appoint the auditor?",
      options: [
        "The company's first auditor",
        "A replacement chosen at the meeting where shareholders vote to remove the auditor",
        "To fill a casual vacancy",
        "Whenever the directors disagree with the auditor",
        "Every year, at a board meeting"
      ],
      answer: [0, 2],
      wrong: { 1: "At that meeting the shareholders appoint the replacement themselves.", 3: "Directors cannot replace an auditor because they disagree with it.", 4: "Annual appointment is the shareholders' matter." },
      why: "Directors may appoint the first auditor before the first general meeting and fill a casual vacancy, such as after a resignation. Otherwise shareholders appoint.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-03", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "How do shareholders remove an auditor before the end of its term?",
      options: [
        "By ordinary resolution, with special notice",
        "By special resolution, with no notice to the auditor",
        "By a decision of the board",
        "By writing to the supervisory body"
      ],
      answer: 0,
      wrong: { 1: "Removal needs only an ordinary resolution, but with special notice.", 2: "The board cannot remove the auditor.", 3: "The supervisory body has no part in a company's choice of auditor." },
      why: "Removal requires an ordinary resolution of the shareholders, of which special notice has been given to the company, so the auditor can be told and can respond.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-04", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "At general meetings of Halsey Print Co, each resolution below received the share of the votes cast shown. Was each validly passed?",
      rows: [
        "Reappoint the auditor: 61% for",
        "Remove the auditor before its term ends, with special notice given: 54% for",
        "Remove the auditor before its term ends, with special notice given: 47% for",
        "Remove the auditor before its term ends, with no special notice given: 72% for"
      ],
      cols: ["Validly passed", "Not validly passed"],
      answer: [0, 0, 1, 1],
      why: "Appointing and removing an auditor need only an ordinary resolution, a simple majority of the votes cast, so 61% and 54% pass and 47% fails. Removal also needs special notice to the company; without it the resolution is not validly passed, whatever the vote.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-05", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Hollis & Co wishes to resign as auditor of Penwyn Dairies Co because it suspects the directors of hiding losses. What must it deposit with its notice of resignation?",
      options: [
        "A copy of its audit working papers",
        "A statement of the circumstances connected with its resignation",
        "A signed unmodified auditor's report for the current year",
        "A letter from the directors approving the firm's decision to leave"
      ],
      answer: 1,
      wrong: { 0: "Working papers belong to the firm and are not deposited.", 2: "No report is issued on resignation.", 3: "The directors' approval is not needed to resign." },
      why: "A resigning auditor deposits a statement of any circumstances connected with the resignation that members or creditors should know of, or a statement that there are none.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-06", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO rights does a resigning auditor usually have?",
      options: [
        "To requisition a general meeting to explain its reasons",
        "To appoint its own successor",
        "To have a statement circulated to members before the meeting",
        "To keep receiving the audit fee for the rest of the year",
        "To have the directors removed"
      ],
      answer: [0, 2],
      wrong: { 1: "The successor is appointed by the shareholders or, for a casual vacancy, the directors.", 3: "Fees cover work done; there is no right to fees for work not done.", 4: "Removing directors is for the shareholders." },
      why: "A resigning auditor with circumstances to report may requisition a general meeting, have a statement circulated to members beforehand, and attend and speak at the meeting.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-07", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Why are the auditor's rights on removal and resignation important?",
      options: [
        "They guarantee the auditor will keep the client for as long as it wishes",
        "They allow the auditor to set the audit fee",
        "They let the auditor tell shareholders if directors are pushing it out",
        "They let the auditor audit the directors' tax returns"
      ],
      answer: 2,
      wrong: { 0: "Shareholders can still remove the auditor.", 1: "The rights have nothing to do with fees.", 3: "Tax returns are unrelated to these rights." },
      why: "Without these rights, directors could get rid of an auditor quietly to hide problems. The rights let the auditor put its side to the shareholders, protecting independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-08", o: "a2b", type: "mc", marks: 2, diff: 3,
      stem: "The directors of Tanbridge Glass Co email their auditor, Selwood & Co, to say it is dismissed with immediate effect because it questioned a provision. What is the position?",
      options: [
        "Selwood is dismissed, as directors may end any contract",
        "Selwood is dismissed once the email is filed with the registrar",
        "Selwood must resign at once to protect its reputation",
        "Selwood remains auditor until shareholders vote to remove it"
      ],
      answer: 3,
      wrong: { 0: "The auditor's appointment is by the shareholders and only they can end it early.", 1: "Filing does not give directors a power they lack.", 2: "Selwood need not resign; it may stay and use its rights." },
      why: "Only shareholders can remove the auditor, by ordinary resolution with special notice. The directors' email has no legal effect, and Selwood can put its views to the members.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-09", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 The audit committee may recommend an auditor for appointment.\n2 The audit committee may appoint the auditor without a shareholder vote.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: shareholders appoint.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct: recommending is a usual committee role." },
      why: "Audit committees usually recommend the appointment, reappointment or removal of the auditor, but the decision belongs to the shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-10", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Who normally does each of the following?",
      rows: [
        "Appoints the auditor at the general meeting",
        "Fills a casual vacancy",
        "Removes the auditor before the term ends",
        "Gives notice of resignation"
      ],
      cols: ["Shareholders", "Directors", "Auditor"],
      answer: [0, 1, 0, 2],
      why: "Shareholders appoint and remove; directors may fill a casual vacancy; the auditor gives written notice to resign.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-11", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "A resigning auditor's statement of circumstances is meant to bring matters to the attention of which group?",
      options: [
        "The company's members and creditors",
        "The tax authority and the company's bank",
        "Only the board",
        "The incoming auditor only, before it accepts"
      ],
      answer: 0,
      wrong: { 1: "The statement is not addressed to the tax authority.", 2: "The point is to reach people beyond the board.", 3: "A new auditor will ask about it, but the statement is for members and creditors." },
      why: "The statement is for those relying on the company, its members and creditors, so they learn of any matter connected with the resignation the directors might prefer to hide.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-12", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "What kind of resolution of shareholders appoints an auditor at a general meeting?",
      options: ["A special resolution", "A unanimous resolution", "A board resolution", "An ordinary resolution"],
      answer: 3,
      wrong: { 0: "A special resolution is not needed to appoint an auditor.", 1: "Unanimity is not required.", 2: "A board resolution is a directors' decision." },
      why: "The auditor is appointed by ordinary resolution: a simple majority of the votes cast by shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-13", o: "a2b", type: "mr", marks: 2, diff: 3,
      stem: "Pellow & Co resigned as auditor of Fairhaven Boats Co in March, between general meetings. It knows of nothing connected with its leaving that members or creditors should be told. Which TWO statements are correct?",
      options: [
        "The directors may appoint a new auditor to fill the casual vacancy",
        "Fairhaven must go without an auditor until the next general meeting",
        "Pellow must deposit a statement that there are no such circumstances",
        "The resignation takes effect only if the shareholders approve it",
        "Pellow must stay in office until the next general meeting, as an auditor cannot leave between meetings"
      ],
      answer: [0, 2],
      wrong: { 1: "The directors may fill a casual vacancy, so the company need not wait.", 3: "An auditor resigns by written notice; no shareholder approval is needed.", 4: "An auditor may resign at any time by written notice to the company." },
      why: "A resignation between meetings leaves a casual vacancy, which the directors may fill. The resigning auditor deposits a statement of the circumstances connected with its leaving or, as here, a statement that there are none.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-14", o: "a2b", type: "mc", marks: 2, diff: 3,
      stem: "Why does company law require special notice of a resolution to remove an auditor?",
      options: [
        "To give the auditor time to prepare and respond",
        "To make removal impossible",
        "To let the directors choose a new auditor in secret",
        "To give the supervisory body time to approve"
      ],
      answer: 0,
      wrong: { 1: "Removal remains possible by ordinary resolution.", 2: "Special notice makes the process more open, not secret.", 3: "The supervisory body does not approve removals." },
      why: "Special notice means the company and the auditor learn of the resolution in good time, so the auditor can make representations and plan to speak at the meeting.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-15", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a casual vacancy in the office of auditor?",
      options: [
        "The auditor is reappointed at the general meeting",
        "The shareholders remove the auditor and appoint another at once",
        "The auditor resigns part-way through the year",
        "The company is formed and has no auditor yet"
      ],
      answer: 2,
      wrong: { 0: "Reappointment leaves no vacancy.", 1: "The shareholders fill the place at the same meeting.", 3: "The first appointment is a separate case, also open to the directors." },
      why: "A casual vacancy arises between general meetings, typically when the auditor resigns. The directors (or shareholders) may fill it until the next meeting.",
      rev: ['solve', 'fact']
    },
    // a2c
    {
      id: "a2c-01", o: "a2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are rights of a company's auditor?",
      options: [
        "Access at all times to the company's books and records",
        "A vote at general meetings",
        "To require information and explanations from officers",
        "To approve the directors' pay",
        "To sign the company's cheques"
      ],
      answer: [0, 2],
      wrong: { 1: "The auditor may attend and speak but does not vote.", 3: "Directors' pay is set by the board or its remuneration committee.", 4: "Signing cheques would make the auditor part of management." },
      why: "The auditor has a right of access to the books and records at all times and a right to require information and explanations from officers.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-02", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "What is the auditor's main duty under company law?",
      options: [
        "To prepare financial statements that comply with the reporting framework",
        "To check the directors' private finances",
        "To make sure the company makes a profit",
        "To report to members on whether the statements give a true and fair view"
      ],
      answer: 3,
      wrong: { 0: "Management prepares the statements.", 1: "The directors' private affairs are outside the audit.", 2: "Profitability is management's concern." },
      why: "The auditor's main statutory duty is to report to the members on whether the financial statements give a true and fair view and are prepared in line with the framework and law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-03", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "Is each of these reported by the auditor only by exception (that is, only if there is a problem)?",
      rows: [
        "Adequate accounting records have not been kept",
        "The opinion on whether the statements give a true and fair view",
        "The statements do not agree with the accounting records",
        "The auditor did not receive all the information and explanations needed"
      ],
      cols: ["By exception", "Always reported"],
      answer: [0, 1, 0, 0],
      why: "The opinion is always given. Inadequate records, disagreement with the records and missing information and explanations are reported only when they occur.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-04", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "The managing director of Ashworth Bakeries Co refuses to give the auditor the board minutes, calling them private. What right is the auditor relying on in asking for them?",
      options: [
        "The right to speak at general meetings",
        "The right to receive written resolutions",
        "The right of access to the company's books and records",
        "The right to make written representations on removal"
      ],
      answer: 2,
      wrong: { 0: "Speaking at meetings is a separate right.", 1: "Written resolutions are a separate matter.", 3: "Representations apply on removal, which is not the issue." },
      why: "The auditor has a right of access at all times to the company's books, accounts and vouchers, and to explanations from officers. Board minutes are records the auditor may see.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-05", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the auditor's duty in respect of the other information in an annual report, such as the directors' report?",
      options: [
        "To audit it to the same level as the financial statements",
        "To rewrite it where the auditor disagrees",
        "To ignore it, as it is outside the audit",
        "To read it and report any material inconsistency"
      ],
      answer: 3,
      wrong: { 0: "Other information is read, not audited.", 1: "The auditor does not rewrite management's information.", 2: "The auditor has a duty to read and consider it." },
      why: "The auditor reads the other information and considers whether it is materially inconsistent with the statements or the auditor's knowledge, and reports in the auditor's report if it is.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-06", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "The auditor has a right to receive notice of, attend and ________ at general meetings.\nWhich words correctly complete this sentence?",
      options: ["vote", "chair the meeting", "be heard", "appoint directors"],
      answer: 2,
      wrong: { 0: "The auditor has no vote as auditor.", 1: "The chair is chosen under the articles, not the auditor.", 3: "Only members appoint directors." },
      why: "The auditor may receive notice of, attend and be heard at general meetings on any part of the business that concerns it as auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-07", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "At Chalcot Paper Co, no inventory records were kept at one warehouse, and the auditor cannot verify that warehouse's inventory, which is material. Consider these matters.\n1 Reporting that adequate accounting records were not kept.\n2 Modifying the opinion for lack of evidence.\nWhich of the matters will the auditor need to consider?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also relevant: material inventory could not be verified.", 1: "Statement 1 is also relevant: the records were inadequate.", 3: "Both matters arise." },
      why: "Missing records are reported by exception, and an inability to obtain sufficient appropriate evidence about a material balance leads the auditor to consider a modified opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-08", o: "a2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following describe duties of the external auditor?",
      options: [
        "Carrying out the audit with reasonable skill and care",
        "Preventing all fraud at the client",
        "Reporting to the members on the financial statements",
        "Keeping the client's accounting records",
        "Approving the company's budget"
      ],
      answer: [0, 2],
      wrong: { 1: "Preventing fraud is management's responsibility.", 3: "Keeping records is the company's duty.", 4: "Budgets are a management matter." },
      why: "The auditor must carry out the audit with reasonable skill and care, following the ISAs, and report to the members on the statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-09", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "To whom does the auditor mainly owe a duty of care for the statutory audit?",
      options: [
        "The company and its shareholders as a body",
        "Any person who reads the financial statements",
        "The company's employees",
        "The directors personally"
      ],
      answer: 0,
      wrong: { 1: "The duty is not owed to everyone who reads the statements; wider liability arises only in special circumstances.", 2: "Employees are not the parties the report is made to.", 3: "The report is made to the members, not to directors personally." },
      why: "The statutory audit report is made to the company's members as a body, so the main duty of care is owed to the company and its shareholders as a body.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-10", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "Is each a right or a duty of the auditor?",
      rows: [
        "Requiring explanations from officers",
        "Reporting to the members",
        "Attending general meetings",
        "Reading the other information"
      ],
      cols: ["Right", "Duty"],
      answer: [0, 1, 0, 1],
      why: "Requiring explanations and attending meetings are rights that let the auditor work. Reporting to members and reading the other information are duties.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-11", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Under the auditor's right to information, from whom may the auditor require information and explanations?",
      options: [
        "Only the finance director and the chief executive",
        "Officers and employees of the company",
        "Only the shareholders",
        "Only the company's bank"
      ],
      answer: 1,
      wrong: { 0: "The right is not limited to one director.", 2: "Shareholders are not the source of company records.", 3: "Third parties are asked through confirmations, not under this right." },
      why: "The right lets the auditor require information and explanations from the company's officers and employees, and from others holding company records where the law provides.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-12", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "The chairman's statement of Kelso Garden Co says revenue rose by 15%. The audited statements show a 5% rise. What should the auditor do?",
      options: [
        "Nothing, as the chairman's statement is not covered by the audit opinion",
        "Correct the chairman's statement directly",
        "Ask management to correct it and, if they refuse, report the inconsistency",
        "Withdraw from the audit at once"
      ],
      answer: 2,
      wrong: { 0: "The auditor must read the other information and deal with material inconsistencies.", 1: "The auditor does not change management's documents.", 3: "Withdrawal is an extreme step not needed at first." },
      why: "This is a material inconsistency in the other information. The auditor asks management to correct it and, if it is not corrected, describes it in the auditor's report.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-13", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a right of the auditor?",
      options: [
        "Access to the company's books at all times",
        "Receiving copies of written resolutions",
        "Being heard at general meetings",
        "Voting on the appointment of directors"
      ],
      answer: 3,
      wrong: { 0: "The right of access is a statutory right.", 1: "Auditors receive written resolutions.", 2: "Auditors may be heard on matters concerning them." },
      why: "The auditor has rights of access, information, notice and attendance and to be heard, but does not vote: voting is for members.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-14", o: "a2c", type: "mr", marks: 2, diff: 3,
      stem: "The auditor of Sefton Brushes Co was refused explanations about a large payment to a consultant. Which TWO are likely consequences?",
      options: [
        "The auditor reports that it did not receive all information and explanations required",
        "The auditor must accept the refusal and say nothing",
        "The auditor considers whether a modified opinion is needed",
        "The directors may remove the auditor by board resolution",
        "The auditor must pay the consultant's fee"
      ],
      answer: [0, 2],
      wrong: { 1: "The auditor reports failures to receive explanations.", 3: "Directors cannot remove the auditor.", 4: "This has no connection to the auditor." },
      why: "Not receiving necessary explanations is reported by exception, and if it stops the auditor getting sufficient appropriate evidence on a material matter, a modified opinion is considered.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-15", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Why is the auditor given the right to attend and be heard at general meetings?",
      options: [
        "So it can explain matters about the audit directly to members",
        "So it can vote on resolutions put to the members at the meeting",
        "So it can appoint the chair",
        "So it can approve the dividend"
      ],
      answer: 0,
      wrong: { 1: "Auditors have no vote.", 2: "The chair is chosen under the articles.", 3: "Dividends are proposed by directors and approved by members." },
      why: "Being heard at meetings lets the auditor speak directly to the members it reports to, on any matter that concerns it as auditor.",
      rev: ['solve', 'fact']
    },
    // a2d
    {
      id: "a2d-01", o: "a2d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are inherent limitations of an audit?",
      options: [
        "Fraud may be concealed by collusion",
        "The auditor must follow the ISAs",
        "Auditors test samples rather than every item",
        "The auditor must be independent",
        "The auditor reports to the shareholders"
      ],
      answer: [0, 2],
      wrong: { 1: "Following ISAs is a requirement that supports quality.", 3: "Independence is a requirement, not a limitation.", 4: "Reporting to shareholders is a feature of the audit." },
      why: "Inherent limitations include concealed or collusive fraud, sampling, judgement in reporting, persuasive evidence and management override.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-02", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "The difference between what users think an audit provides and what it actually provides is called the ________.\nWhich words correctly complete this sentence?",
      options: ["materiality gap", "expectation gap", "information gap", "assurance gap"],
      answer: 1,
      wrong: { 0: "Materiality is a threshold, not a gap in understanding.", 2: "The information gap is between directors and shareholders.", 3: "This is not the usual term for users' misunderstanding." },
      why: "The expectation gap describes users' mistaken beliefs, for example that an audit checks every transaction or finds all fraud. The auditor's report explains responsibilities to narrow it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-03", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Which limitation arises from the nature of financial reporting?",
      options: [
        "Many amounts depend on management's estimates and judgement",
        "Auditors test only a sample of the transactions in the year",
        "Staff may collude to hide fraud",
        "The report must be issued by a deadline"
      ],
      answer: 0,
      wrong: { 1: "Sampling is a limitation of the audit procedures.", 2: "Collusion relates to the nature of audit procedures and fraud.", 3: "The deadline relates to timeliness and cost." },
      why: "Financial reporting involves judgements and estimates, such as provisions and useful lives, whose uncertainty cannot be removed by more audit work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-04", o: "a2d", type: "match", marks: 2, diff: 2,
      stem: "Match each example to the source of the limitation.",
      rows: [
        "A provision for a court case depends on a judgement about the outcome",
        "The finance director posts a journal that bypasses controls",
        "The auditor tests 50 of 8,000 invoices"
      ],
      cols: ["Nature of financial reporting", "Management override", "Sampling"],
      answer: [0, 1, 2],
      why: "Estimates arise from the nature of reporting; a senior manager bypassing controls is management override; testing a selection is sampling.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-05", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "After a clean audit report, Pemberly Lighting Co collapses. A shareholder says the auditor guaranteed the company was safe. Which statement is correct?",
      options: [
        "The shareholder is right: an unmodified opinion guarantees survival",
        "The auditor must refund its fee automatically",
        "The opinion was on the statements, not a guarantee of future survival",
        "The opinion becomes void when a company fails"
      ],
      answer: 2,
      wrong: { 0: "An audit opinion gives no guarantee about the future.", 1: "There is no automatic refund; liability depends on whether the audit was negligent.", 3: "The opinion relates to the statements at the date signed." },
      why: "An audit opinion addresses whether the statements are free from material misstatement. It is not a guarantee of future viability, though the auditor does consider going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-06", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 Time and cost limits mean the auditor may leave out procedures needed to support the opinion.\n2 Audit evidence is generally persuasive rather than conclusive.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: difficulty, time or cost are not valid reasons to omit needed procedures.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct." },
      why: "Users expect timely reports at reasonable cost, but that never justifies leaving out procedures for which there is no alternative. Evidence is mostly persuasive.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-07", o: "a2d", type: "mc", marks: 2, diff: 3,
      stem: "The sales director of Marchmont Pipes Co and a customer's buyer forged delivery notes for goods never sent. The auditor tested a sample of sales to delivery notes that looked genuine. Which limitations of audit best explain why the fraud was missed?",
      options: [
        "Management override and timeliness",
        "Collusion and forged documents",
        "Sampling and the nature of financial reporting",
        "Estimates and independence"
      ],
      answer: 1,
      wrong: { 0: "No control was bypassed by a director's journal, and there was no time pressure stated.", 2: "Sampling did not cause the miss, as the notes tested were themselves forged, and no estimate was involved.", 3: "Independence is a requirement, not a limitation, and no estimate was involved." },
      why: "Two people acting together outside normal checks (collusion) and documents made to look genuine (forgery) are classic reasons a properly run audit may miss fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-08", o: "a2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO beliefs are part of the expectation gap?",
      options: [
        "The auditor checks every transaction",
        "The auditor gives reasonable assurance",
        "An unmodified opinion means the company is well managed",
        "The auditor reports to the members",
        "Management prepares the statements"
      ],
      answer: [0, 2],
      wrong: { 1: "This is correct, not a mistaken belief.", 3: "This is correct.", 4: "This is correct." },
      why: "The expectation gap consists of mistaken beliefs: that every transaction is checked or that a clean opinion vouches for good management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-09", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "How do auditors try to narrow the expectation gap?",
      options: [
        "By testing every transaction",
        "By giving absolute assurance to listed companies",
        "By refusing to audit small companies, where users understand audit least",
        "By explaining their and management's responsibilities in the auditor's report"
      ],
      answer: 3,
      wrong: { 0: "Testing everything is impractical and would not give absolute assurance.", 1: "No audit gives absolute assurance.", 2: "Refusing small audits does not change users' expectations." },
      why: "The auditor's report sets out the responsibilities of management and of the auditor, and what reasonable assurance means, to correct mistaken expectations.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-10", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following can an audit opinion NOT provide?",
      options: [
        "An opinion on whether the statements are free from material misstatement",
        "An opinion on whether the statements follow the framework",
        "Reasonable assurance",
        "Certainty that there is no fraud at all"
      ],
      answer: 3,
      wrong: { 0: "This is exactly what the opinion addresses.", 1: "The opinion considers compliance with the framework.", 2: "The audit is designed to give reasonable assurance." },
      why: "Concealment, collusion and sampling mean the auditor can never be certain no fraud has occurred; the audit gives reasonable assurance about material misstatement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-11", o: "a2d", type: "match", marks: 2, diff: 2,
      stem: "Are these true or false?",
      rows: [
        "An audit done under the ISAs may still fail to detect a material fraud",
        "Finding a fraud after the audit always proves the audit was negligent",
        "Management override is a reason controls may fail",
        "Representations from management are conclusive evidence"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Concealed fraud can escape a proper audit, so later discovery does not prove negligence. Management can override controls. Representations support other evidence but are not conclusive.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-12", o: "a2d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following best explains why audit evidence is persuasive rather than conclusive?",
      options: [
        "Auditors are not allowed to inspect original documents",
        "Most evidence points towards, rather than proves, an assertion",
        "Clients may refuse to give the auditor any evidence",
        "Auditors may only use evidence that the client itself provides to them"
      ],
      answer: 1,
      wrong: { 0: "Auditors may inspect originals.", 2: "Refusal is a scope limitation, not the general nature of evidence.", 3: "Auditors use external evidence too, such as confirmations." },
      why: "Even good evidence, such as a confirmation or a document, supports an assertion without proving it beyond doubt, so the auditor reaches reasonable assurance by gathering enough of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-13", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a limitation arising from timeliness and cost?",
      options: [
        "The auditor cannot investigate every matter indefinitely",
        "The auditor cannot inspect assets",
        "The auditor cannot use sampling for any balance in the statements",
        "The auditor cannot be paid by the client"
      ],
      answer: 0,
      wrong: { 1: "Auditors can inspect assets.", 2: "Sampling is allowed and normal.", 3: "Auditors are paid by the client." },
      why: "Users need reports promptly and at reasonable cost, so the auditor cannot pursue every possible line of enquiry for ever. This shapes the audit but never excuses missing needed work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-14", o: "a2d", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following statements about an unmodified audit opinion are correct?",
      options: [
        "It gives reasonable assurance about material misstatement",
        "It confirms the directors have acted efficiently",
        "It may be given even though immaterial errors remain",
        "It means every balance was tested",
        "It confirms the company will not fail in the next year"
      ],
      answer: [0, 2],
      wrong: { 1: "The opinion does not cover efficiency.", 3: "Testing is on a sample and risk basis.", 4: "It is not a guarantee of future viability." },
      why: "An unmodified opinion means the auditor has reasonable assurance the statements are free from material misstatement; immaterial errors may remain uncorrected.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-15", o: "a2d", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Tarrant Mills Co relies on the directors' written confirmation that all related party transactions have been disclosed. Why is this a limitation of the audit?",
      options: [
        "Written representations are not allowed by the ISAs",
        "The directors are independent of the company and so may not be questioned",
        "Directors may withhold information the auditor cannot otherwise find",
        "The auditor must disclose the confirmation to the press"
      ],
      answer: 2,
      wrong: { 0: "Written representations are required by the ISAs.", 1: "Directors are not independent of their own company.", 3: "There is no such duty." },
      why: "Some matters, such as related party transactions, may be known only to management. If directors hide them, the auditor may not find them, so representations limit the assurance possible.",
      rev: ['solve', 'fact']
    },
    // a2e
    {
      id: "a2e-01", o: "a2e", type: "mc", marks: 2, diff: 1,
      stem: "During the development of an ISA, the IAASB publishes a proposed standard for public comment, called an ________.\nWhich words correctly complete this sentence?",
      options: ["interpretation", "exposure draft", "practice note", "audit guide"],
      answer: 1,
      wrong: { 0: "Interpretations explain existing standards, not proposals.", 2: "Practice notes give guidance; they are not the consultation document.", 3: "An audit guide is not part of the due process." },
      why: "An exposure draft is published for public comment. The IAASB considers the responses before approving the final standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-02", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "What is the role of the Public Interest Oversight Board in relation to the IAASB?",
      options: [
        "It writes the ISAs",
        "It audits listed companies",
        "It oversees that standards are set through due process in the public interest",
        "It sets International Financial Reporting Standards for listed companies worldwide"
      ],
      answer: 2,
      wrong: { 0: "The IAASB writes ISAs.", 1: "The PIOB does not audit companies.", 3: "IFRS are set by the IASB." },
      why: "The PIOB oversees the IAASB and IESBA to make sure their standards are set through proper due process and respond to the public interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-03", o: "a2e", type: "match", marks: 2, diff: 2,
      stem: "Put the IAASB's due process in order: which stage comes at each step?",
      rows: ["First", "Second", "Third", "Last"],
      cols: [
        "Agree and research a project",
        "Publish an exposure draft",
        "Review the comments received",
        "Approve the final standard"
      ],
      answer: [0, 1, 2, 3],
      why: "The IAASB agrees and researches a project, publishes an exposure draft, considers the comments and revises, then approves the final standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-04", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "Where national law conflicts with an ISA, which should the auditor follow?",
      options: [
        "The ISA, as international standards override national law",
        "Whichever is less work",
        "Neither, and resign from the audit",
        "National law, as ISAs do not override it"
      ],
      answer: 3,
      wrong: { 0: "ISAs do not override local laws.", 1: "Effort does not decide which rules apply.", 2: "Resignation is not the expected response." },
      why: "ISAs do not override the local laws or regulations that govern an audit. The auditor complies with law, and may claim compliance with ISAs only if every relevant ISA is also met.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-05", o: "a2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are benefits of using International Standards on Auditing around the world?",
      options: [
        "Consistent audit quality across countries",
        "Auditors no longer need to follow local law",
        "International investors can better trust audits from other countries",
        "Every company must be audited",
        "Auditors give absolute assurance"
      ],
      answer: [0, 2],
      wrong: { 1: "Local law still applies.", 3: "Which companies are audited is set by national law.", 4: "ISAs give reasonable assurance." },
      why: "Shared standards make audits more consistent and comparable across borders, helping groups and international investors rely on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-06", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "How do ISAs usually gain authority within a country?",
      options: [
        "Through adoption by law, a regulator or a national standard setter",
        "Automatically, in every country, as soon as the IAASB issues them",
        "Only when every company agrees to them",
        "Through approval by the IASB"
      ],
      answer: 0,
      wrong: { 1: "ISAs have no force in a country until adopted there.", 2: "Companies do not choose auditing standards.", 3: "The IASB sets accounting standards and has no role in adopting ISAs." },
      why: "ISAs take effect in a country when adopted, directly or through national standards based on them, by law, a regulator or a standard setter.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-07", o: "a2e", type: "mc", marks: 2, diff: 3,
      stem: "In Torvaine, a country that adopts the ISAs, local law also requires auditors to report on whether the company paid its staff pensions on time. What should the auditor of a Torvaine company do?",
      options: [
        "Follow the ISAs only, as they replace local requirements",
        "Follow local law only, ignoring the ISAs",
        "Follow the ISAs and also report on pensions as the law requires",
        "Ask the directors which to follow"
      ],
      answer: 2,
      wrong: { 0: "ISAs do not replace local law.", 1: "Torvaine has adopted ISAs, so they apply as well.", 3: "Directors do not choose the auditor's obligations." },
      why: "Local law can add requirements on top of the ISAs. The auditor meets both: the ISAs and the extra local reporting duty.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-08", o: "a2e", type: "mc", marks: 2, diff: 1,
      stem: "Within which international organisation's structure does the IAASB operate?",
      options: ["IFAC", "The IASB", "The World Bank", "The OECD"],
      answer: 0,
      wrong: { 1: "The IASB is the accounting standard setter, separate from the IAASB.", 2: "The World Bank is not the IAASB's parent structure.", 3: "The OECD issues governance principles, not auditing standards." },
      why: "The IAASB is an independent standard-setting board supported within the International Federation of Accountants (IFAC) structure, with public interest oversight by the PIOB.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-09", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 An auditor may say an audit complied with ISAs after following most of the relevant ISAs.\n2 National standards based on ISAs may add requirements of their own.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: compliance with every relevant ISA is needed.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct." },
      why: "An auditor may refer to compliance with ISAs only after complying with every ISA relevant to the audit. Countries may adopt ISAs with additions.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-10", o: "a2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO groups would typically comment on an IAASB exposure draft?",
      options: [
        "Audit firms",
        "Only an audited company's customers",
        "National audit regulators",
        "The IAASB's own auditors only",
        "No one outside the IAASB"
      ],
      answer: [0, 2],
      wrong: { 1: "Comment is invited widely, not from one narrow group.", 3: "Comment is open to all, not limited to one group.", 4: "The exposure draft exists to gather outside views." },
      why: "Exposure drafts invite comment from all interested parties, including audit firms, regulators, professional bodies, preparers and users.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-11", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "What is the main purpose of publishing an exposure draft for public comment?",
      options: [
        "To delay the standard",
        "To raise fees for the IAASB",
        "To let companies vote the standard down if they think it will cost them more",
        "To test whether the proposal is practical and in the public interest"
      ],
      answer: 3,
      wrong: { 0: "Delay is not the purpose.", 1: "Exposure drafts are free to comment on.", 2: "Comments inform the board; they are not a vote." },
      why: "Consultation lets those who use and apply standards point out problems, improving their quality, practicality and acceptance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-12", o: "a2e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about ISAs true or false?",
      rows: [
        "ISAs are issued by the IAASB",
        "ISAs override national law",
        "ISAs apply to audits of historical financial information",
        "ISAs are developed through public consultation"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "The IAASB issues ISAs through open due process for audits of historical financial information. They do not override national law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-13", o: "a2e", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is a reason a country might adopt ISAs with its own additions rather than write its own standards from scratch?",
      options: [
        "It saves effort and keeps international consistency while meeting local law",
        "ISAs cannot be used without changes",
        "Additions make the ISAs optional for auditors of small and medium-sized companies",
        "It lets local auditors ignore independence"
      ],
      answer: 0,
      wrong: { 1: "ISAs can be adopted as they are.", 2: "Additions add requirements; they do not make ISAs optional.", 3: "Independence rules still apply." },
      why: "Building on ISAs means a country benefits from international due process and consistency, adding only what its own law or market needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-14", o: "a2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following does the IAASB NOT issue?",
      options: [
        "International Standards on Auditing",
        "International Standards on Review Engagements",
        "International Standards on Assurance Engagements",
        "International Financial Reporting Standards"
      ],
      answer: 3,
      wrong: { 0: "The IAASB issues ISAs.", 1: "Review standards are issued by the IAASB.", 2: "Assurance standards are issued by the IAASB." },
      why: "The IAASB issues auditing, review, assurance and related services standards, and quality management standards. IFRS come from the IASB.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2e-15", o: "a2e", type: "mc", marks: 2, diff: 3,
      stem: "Why does the IAASB's due process include oversight by a body outside the profession?",
      options: [
        "So that audit firms can write the standards they prefer to use",
        "So standards serve the public interest, not just the profession",
        "So standards can be issued without consultation",
        "So ISAs override national law"
      ],
      answer: 1,
      wrong: { 0: "Oversight aims to prevent standards being shaped only by firms' interests.", 2: "Oversight checks that consultation happens.", 3: "ISAs never override national law." },
      why: "Public interest oversight gives confidence that standards are set for the benefit of users and the public, not only to suit auditors.",
      rev: ['solve', 'fact']
    },
    // a2f
    {
      id: "a2f-01", o: "a2f", type: "mc", marks: 2, diff: 1,
      stem: "Which standard deals with a firm's system of quality management?",
      options: ["ISA 200", "ISRE 2400", "ISA 700", "ISQM 1"],
      answer: 3,
      wrong: { 0: "ISA 200 covers the overall objectives of the auditor.", 1: "ISRE 2400 covers reviews of historical financial statements.", 2: "ISA 700 covers forming an opinion and reporting." },
      why: "ISQM 1 sets out the firm's responsibilities for its system of quality management. ISQM 2 covers engagement quality reviews, and ISA 220 quality at the engagement level.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-02", o: "a2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements describe the objective of a firm's system of quality management?",
      options: [
        "Reasonable assurance that the firm and its people meet professional standards and legal requirements",
        "A guarantee that no audit will ever be wrong",
        "Reasonable assurance that the reports the firm issues are appropriate",
        "Maximising fee income from each client",
        "Making sure every client receives an unmodified opinion"
      ],
      answer: [0, 2],
      wrong: { 1: "The system gives reasonable, not absolute, assurance.", 3: "Fees must never be put ahead of quality.", 4: "An appropriate report may be modified." },
      why: "ISQM 1's objective is a system giving reasonable assurance that the firm and its people fulfil their responsibilities under standards and law, and that reports issued are appropriate.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-03", o: "a2f", type: "mc", marks: 2, diff: 2,
      stem: "Under ISQM 1, who has ultimate responsibility and accountability for the firm's system of quality management?",
      options: [
        "The firm's chief executive or managing partner",
        "Each engagement partner for their own clients",
        "The firm's most junior qualified staff",
        "The supervisory body"
      ],
      answer: 0,
      wrong: { 1: "Engagement partners are responsible for quality on their engagements, not the whole system.", 2: "Junior staff follow the system; they are not accountable for it.", 3: "The supervisory body monitors firms from outside." },
      why: "ISQM 1 assigns ultimate responsibility and accountability for the system to the firm's chief executive officer or managing partner, or equivalent.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-04", o: "a2f", type: "match", marks: 2, diff: 2,
      stem: "Match each standard to what it covers.",
      rows: ["ISQM 1", "ISQM 2", "ISA 220"],
      cols: [
        "The firm's system of quality management",
        "Engagement quality reviews",
        "Quality management for an individual audit"
      ],
      answer: [0, 1, 2],
      why: "ISQM 1 covers the firm-wide system, ISQM 2 the appointment and work of engagement quality reviewers, and ISA 220 quality on each audit engagement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-05", o: "a2f", type: "mc", marks: 2, diff: 2,
      stem: "ISQM 1 requires a firm to set quality objectives, identify quality risks and design responses. This is described as a ________ approach.\nWhich word correctly completes this sentence?",
      options: ["rules-based", "risk-based", "fee-based", "client-based"],
      answer: 1,
      wrong: { 0: "ISQM 1 replaced a more rules-based approach with a risk-based one.", 2: "Fees do not drive the design.", 3: "The system is about the firm's risks, not chosen by clients." },
      why: "ISQM 1 takes a risk-based approach: the firm tailors its system to the risks that threaten its quality objectives, given its own nature and circumstances.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-06", o: "a2f", type: "mc", marks: 2, diff: 2,
      stem: "Why might the system of quality management at a small two-partner firm differ from that of a large international firm?",
      options: [
        "Small firms are exempt from quality management",
        "The system is scaled to the firm's own quality risks",
        "Large firms need no policies on ethics",
        "Small firms may not audit any clients"
      ],
      answer: 1,
      wrong: { 0: "Every firm needs a system of quality management.", 2: "Every firm needs ethics policies.", 3: "Small firms can and do audit clients." },
      why: "Under the risk-based approach the firm designs responses to its own quality risks. A small firm with simple clients faces fewer and different risks than a large firm with listed clients.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-07", o: "a2f", type: "mc", marks: 2, diff: 2,
      stem: "How often must the individual with ultimate responsibility evaluate the system of quality management?",
      options: ["Every five years", "Only after a complaint", "At least annually", "Only when the regulator asks"],
      answer: 2,
      wrong: { 0: "Five years is too infrequent for ISQM 1.", 1: "Evaluation is regular, not only reactive.", 3: "The evaluation is the firm's own duty." },
      why: "ISQM 1 requires an evaluation at least annually of whether the system provides reasonable assurance that its quality objectives are being achieved.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-08", o: "a2f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the main reason audit quality matters?",
      options: [
        "Users rely on audit opinions to make decisions",
        "Quality work always costs the client less in fees",
        "Clients prefer longer audits",
        "It lets firms avoid ethical rules"
      ],
      answer: 0,
      wrong: { 1: "Quality work may cost more, not less.", 2: "Length is not the point of quality.", 3: "Quality management includes meeting ethical rules." },
      why: "Users trust audit opinions they cannot check. A poor audit can mislead them and damage the firm and the profession, so firms manage quality systematically.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-09", o: "a2f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 A system of quality management gives the firm absolute assurance of quality.\n2 A firm's leadership should show that quality comes before commercial targets.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the system gives reasonable assurance.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct." },
      why: "ISQM 1 aims at reasonable assurance, and the governance and leadership component requires leaders to show a commitment to quality ahead of fees and targets.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-10", o: "a2f", type: "match", marks: 2, diff: 2,
      stem: "Are these true or false under ISQM 1?",
      rows: [
        "A quality risk is one that could stop the firm achieving a quality objective",
        "Only firms with listed clients need a system of quality management",
        "The firm designs responses to its assessed quality risks",
        "Quality objectives are set by each client"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Every firm performing audits or reviews needs a system. The firm sets objectives, identifies risks to them and designs responses; clients do not set them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-11", o: "a2f", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO events would most likely require Ostler Venn, an audit firm, to update its quality risks?",
      options: [
        "Accepting its first listed audit client",
        "Renewing its office lease",
        "Starting to use a new audit software tool",
        "A partner's holiday",
        "Changing its brand colours"
      ],
      answer: [0, 2],
      wrong: { 1: "An office lease does not affect audit quality risks.", 3: "Normal leave does not change the firm's risks.", 4: "Branding has no effect on audit quality." },
      why: "New types of client and new technology change what could go wrong in audits, so the firm's quality risks and responses must be reassessed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-12", o: "a2f", type: "mc", marks: 2, diff: 3,
      stem: "Which is the LEAST appropriate response by a firm's leadership to show commitment to quality?",
      options: [
        "Rewarding partners mainly on fees from selling other services",
        "Giving enough experienced staff and time to complex audits",
        "Making quality part of staff appraisals",
        "Communicating that quality comes first"
      ],
      answer: 0,
      wrong: { 1: "Resourcing complex audits supports quality.", 2: "Appraising quality reinforces the culture.", 3: "Clear communication is part of good leadership." },
      why: "Rewarding partners chiefly for selling other services signals that fees matter more than quality and creates self-interest threats. The others support a culture of quality.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-13", o: "a2f", type: "mc", marks: 2, diff: 2,
      stem: "What is a quality risk?",
      options: [
        "A risk that a client will not pay its fee",
        "A risk that could stop the firm achieving one of its quality objectives",
        "The risk that a client's financial statements are materially misstated",
        "A risk the client faces in its industry"
      ],
      answer: 1,
      wrong: { 0: "Credit risk on fees is a business matter, not a quality risk.", 2: "That is the risk of material misstatement at the client.", 3: "That is a client's business risk." },
      why: "In ISQM 1, a quality risk is one with a reasonable possibility of occurring that could, alone or with others, adversely affect the achievement of a quality objective.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-14", o: "a2f", type: "mc", marks: 2, diff: 1,
      stem: "Which standard covers quality management for an individual audit of financial statements?",
      options: ["ISQM 1", "ISQM 2", "ISA 220", "ISA 260"],
      answer: 2,
      wrong: { 0: "ISQM 1 covers the firm's system.", 1: "ISQM 2 covers engagement quality reviews.", 3: "ISA 260 covers communication with those charged with governance." },
      why: "ISA 220 deals with the engagement partner's and team's responsibilities for managing and achieving quality on each audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2f-15", o: "a2f", type: "mc", marks: 2, diff: 3,
      stem: "Harcourt Bell's annual evaluation finds that its system did not give reasonable assurance in the area of independence. What should follow?",
      options: [
        "Nothing until the regulator inspects",
        "Close the firm's audit practice until the regulator inspects it",
        "Hide the finding from staff",
        "Take prompt action to remediate and communicate the conclusion"
      ],
      answer: 3,
      wrong: { 0: "The firm must act on its own findings.", 1: "Closing the firm is out of proportion.", 2: "Information and communication requires sharing what staff need to know." },
      why: "When the evaluation shows the system falls short, the firm must take prompt and appropriate action and communicate the conclusion to relevant staff.",
      rev: ['solve', 'fact']
    },
    // a2g
    {
      id: "a2g-01", o: "a2g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are components of a system of quality management under ISQM 1?",
      options: [
        "Acceptance and continuance",
        "Marketing and sales",
        "Monitoring and remediation",
        "Fee setting",
        "Client entertainment"
      ],
      answer: [0, 2],
      wrong: { 1: "Marketing is not a quality component.", 3: "Fees are not a component, though fee pressure is a quality risk.", 4: "Entertainment is not a component." },
      why: "ISQM 1's eight components include acceptance and continuance of client relationships and the monitoring and remediation process, among others.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-02", o: "a2g", type: "mc", marks: 2, diff: 2,
      stem: "For which of the following must an engagement quality review be performed under ISQM 1?",
      options: [
        "Audits of listed entities",
        "Every audit, whatever its size",
        "Only audits with a modified opinion",
        "Only the firm's first audit of a client"
      ],
      answer: 0,
      wrong: { 1: "It is not required for every audit.", 2: "The requirement does not depend on the opinion.", 3: "A first-year audit may need one if the firm decides, but this is not the rule." },
      why: "ISQM 1 requires an engagement quality review for audits of listed entities, audits where law or regulation requires one, and engagements the firm decides need one as a response to quality risks.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-03", o: "a2g", type: "mc", marks: 2, diff: 2,
      stem: "Who may act as engagement quality reviewer on the audit of Ellwood Chemicals Co?",
      options: [
        "The audit manager on the engagement",
        "Ellwood's finance director",
        "An objective, suitably experienced partner outside the engagement team",
        "The audit senior who prepared most of the working papers on the file"
      ],
      answer: 2,
      wrong: { 0: "A member of the team cannot review its own judgements objectively.", 1: "A client officer cannot review the auditor's work.", 3: "The senior is part of the team." },
      why: "The reviewer must not be a member of the engagement team, must be objective and must have the competence and authority to evaluate the team's significant judgements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-04", o: "a2g", type: "match", marks: 2, diff: 2,
      stem: "Match each activity to the ISQM 1 component it belongs to.",
      rows: [
        "Annual independence confirmations from staff",
        "Integrity checks on a prospective client",
        "Inspecting completed audit files",
        "Hiring a valuation specialist for a complex audit"
      ],
      cols: ["Relevant ethical requirements", "Acceptance and continuance", "Monitoring and remediation", "Resources"],
      answer: [0, 1, 2, 3],
      why: "Independence confirmations address ethics; checks on new clients are acceptance; file inspections are monitoring; specialists are resources.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-05", o: "a2g", type: "mc", marks: 2, diff: 2,
      stem: "When must an engagement quality review be completed?",
      options: [
        "Within a year after the report is signed",
        "At any time the reviewer chooses",
        "Before the auditor's report is dated",
        "Only if the client asks"
      ],
      answer: 2,
      wrong: { 0: "A review after signing could not affect the report.", 1: "Timing is fixed by the requirement.", 3: "The client does not decide." },
      why: "The engagement partner must not date the auditor's report until notified that the engagement quality review is complete.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-06", o: "a2g", type: "mc", marks: 2, diff: 2,
      stem: "A review of a completed audit file after the auditor's report has been signed, to monitor quality, is called a ________.\nWhich words correctly complete this sentence?",
      options: ["cold review", "hot review", "engagement quality review", "peer appraisal"],
      answer: 0,
      wrong: { 1: "A hot review takes place before the report is signed.", 2: "An EQR is done before the report is dated.", 3: "Appraisal assesses people, not files." },
      why: "Cold reviews inspect completed engagements and are part of monitoring. Hot reviews and engagement quality reviews happen before signing.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-07", o: "a2g", type: "mr", marks: 2, diff: 2,
      stem: "Under ISA 220, which TWO are responsibilities of the engagement partner?",
      options: [
        "Taking overall responsibility for managing and achieving quality on the audit",
        "Setting the firm's quality objectives",
        "Reviewing significant matters and judgements before the report is dated",
        "Performing the engagement quality review",
        "Preparing the client's financial statements"
      ],
      answer: [0, 2],
      wrong: { 1: "Quality objectives are set at firm level under ISQM 1.", 3: "The EQR must be done by someone outside the team.", 4: "Preparing statements would breach independence." },
      why: "The engagement partner is responsible for quality on the audit, with sufficient involvement throughout, and reviews significant matters and judgements before dating the report.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-08", o: "a2g", type: "mc", marks: 2, diff: 3,
      stem: "The audit manager and engagement partner of Bramley Seeds Co disagree about whether a provision is needed. What should happen before the auditor's report is dated?",
      options: [
        "The partner's view prevails without discussion, as the partner signs",
        "The report is issued and the matter settled next year",
        "The audit junior decides",
        "The difference is resolved under the firm's policies, consulting if needed"
      ],
      answer: 3,
      wrong: { 0: "Differences must be dealt with through the firm's policies, not overridden.", 1: "The report cannot be dated with an unresolved difference.", 2: "A junior has neither the experience nor the authority." },
      why: "ISA 220 and ISQM 1 require differences of opinion within the team, or with the reviewer, to be resolved under the firm's policies before the report is dated.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-09", o: "a2g", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the eight components of ISQM 1?",
      options: ["Governance and leadership", "Resources", "Information and communication", "Client marketing"],
      answer: 3,
      wrong: { 0: "Governance and leadership is a component.", 1: "Resources is a component.", 2: "Information and communication is a component." },
      why: "The eight are: risk assessment process, governance and leadership, relevant ethical requirements, acceptance and continuance, engagement performance, resources, information and communication, and monitoring and remediation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-10", o: "a2g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about monitoring and remediation.\n1 The firm should find the root cause of a deficiency before fixing it.\n2 Monitoring may include inspecting a selection of completed engagements.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct.", 1: "Statement 1 is also correct.", 3: "Both are correct." },
      why: "ISQM 1 expects the firm to investigate the root cause of deficiencies to design remediation, and inspecting completed engagements is a common monitoring activity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-11", o: "a2g", type: "match", marks: 2, diff: 2,
      stem: "Is each a feature of direction, supervision or review on an audit?",
      rows: [
        "Briefing the team on the client's risks",
        "Tracking progress against the budget",
        "Checking working papers support the conclusions",
        "Choosing the firm's office location"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 1],
      why: "Briefing the team is direction, tracking progress is supervision and checking working papers is review. Office location has nothing to do with engagement performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-12", o: "a2g", type: "mc", marks: 2, diff: 2,
      stem: "Under the resources component, which of the following best supports audit quality?",
      options: [
        "Appraising and rewarding staff partly on the quality of their work",
        "Rewarding staff only for finishing their audits under the time budget",
        "Assigning the cheapest staff to every audit",
        "Cutting training to reduce costs"
      ],
      answer: 0,
      wrong: { 1: "Rewarding only speed encourages cutting corners.", 2: "Staff must have the right skills, not just low cost.", 3: "Training keeps people competent." },
      why: "ISQM 1 expects the firm to hire, develop and retain competent people and to recognise quality in appraisal and reward, so behaviour supports good audits.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-13", o: "a2g", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO matters should a firm consider before accepting a new audit client under the acceptance and continuance component?",
      options: [
        "The integrity of the client's owners and management",
        "Whether the client's offices are near the firm",
        "Whether the firm has the competence and time to do the audit",
        "Whether the client will promise an unmodified opinion",
        "Whether the client will buy other services"
      ],
      answer: [0, 2],
      wrong: { 1: "Location is a practical matter, not a quality consideration.", 3: "The opinion cannot be promised in advance.", 4: "Selling other services must not drive acceptance." },
      why: "Firms accept clients only after considering management's integrity, the firm's competence and resources, and ethical requirements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-14", o: "a2g", type: "mc", marks: 2, diff: 3,
      stem: "The former engagement partner of Nantwich Oils Co wants to become its engagement quality reviewer straight away. What is the issue?",
      options: [
        "None, as the partner already knows the client and its risks very well",
        "Only that the partner must be paid more",
        "The partner's objectivity may be impaired; a cooling-off period is needed",
        "The partner must first be employed by the client"
      ],
      answer: 2,
      wrong: { 0: "Familiarity is the problem: the partner would review judgements they made.", 1: "Pay has nothing to do with objectivity.", 3: "Employment by the client would create far worse threats." },
      why: "ISQM 2 requires a cooling-off period of two years (or longer if the ethics rules require) before a former engagement partner can act as reviewer on the same engagement, as they would otherwise review their own past judgements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2g-15", o: "a2g", type: "mc", marks: 2, diff: 2,
      stem: "When should an audit team consult others in the firm?",
      options: [
        "Only when the client asks",
        "On difficult or contentious matters",
        "Never, as it breaches confidentiality",
        "Only after the report is signed"
      ],
      answer: 1,
      wrong: { 0: "The client does not decide when the team consults.", 2: "Consulting within the firm does not breach confidentiality.", 3: "Consultation is meant to inform the opinion before signing." },
      why: "ISA 220 requires the engagement partner to make sure the team consults on difficult or contentious matters, and that the conclusions are agreed and put into effect.",
      rev: ['solve', 'fact']
    },
    // a2h
    {
      id: "a2h-01", o: "a2h", type: "mc", marks: 2, diff: 1,
      stem: "On the audit of Rookwood Leather Co, a first-year trainee tested the complex foreign currency balances alone and no one reviewed the work. What is the main quality weakness?",
      options: [
        "The trainee should have been paid more",
        "A lack of direction, supervision and review",
        "The trainee should not have used audit software",
        "The client should have tested the balances"
      ],
      answer: 1,
      wrong: { 0: "Pay is not the quality issue.", 2: "Using software is not the weakness.", 3: "Testing is the auditor's job." },
      why: "Complex areas need experienced staff, and all work needs direction, supervision and review. Unreviewed work by a trainee risks material misstatement going unnoticed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-02", o: "a2h", type: "mr", marks: 2, diff: 2,
      stem: "At Rowntree Mayes, the partner on the listed audit of Quaywell Ports Co signed the report while the engagement quality review was still under way. Which TWO recommendations are most appropriate?",
      options: [
        "Date reports only after the reviewer confirms the review is complete",
        "Remove engagement quality reviews for listed clients",
        "Train partners on the firm's policy and monitor compliance",
        "Let the engagement partner act as reviewer",
        "Ask the client to approve the timing"
      ],
      answer: [0, 2],
      wrong: { 1: "Listed audits require an EQR.", 3: "The reviewer must be outside the team.", 4: "The client does not decide the firm's quality procedures." },
      why: "The report must not be dated until the EQR is complete. Training and monitoring compliance address the cause so it does not recur.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-03", o: "a2h", type: "mc", marks: 2, diff: 2,
      stem: "An audit senior at Whitlow & Co owns shares in an audit client. The firm has no system for staff to declare their financial interests. Which component of quality management is weakest?",
      options: ["Resources", "Relevant ethical requirements", "Engagement performance", "Information and communication"],
      answer: 1,
      wrong: { 0: "Resources concerns people, technology and methodology.", 2: "Engagement performance concerns how audits are carried out.", 3: "Communication matters, but the core gap is the ethics process." },
      why: "Relevant ethical requirements include independence: the firm needs policies requiring staff to declare interests and confirm their independence, and to act on breaches.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-04", o: "a2h", type: "match", marks: 2, diff: 2,
      stem: "Match each weakness found at Jessop Leigh to the best recommendation.",
      rows: [
        "A team with no experience of the client's industry",
        "A new client accepted without integrity checks",
        "Staff told to record fewer hours than worked"
      ],
      cols: [
        "Assign staff with industry experience or train them",
        "Perform acceptance procedures before agreeing to act",
        "Set realistic budgets and reward quality"
      ],
      answer: [0, 1, 2],
      why: "Lack of experience needs suitable people; missing acceptance checks need acceptance procedures; pressure on hours needs realistic budgets and a culture that values quality.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-05", o: "a2h", type: "mc", marks: 2, diff: 2,
      stem: "The partner on the audit of Dunmore Foods Co reviews only the final auditor's report, not the working papers. What is the risk?",
      options: [
        "The report may be signed too slowly",
        "The client may be overcharged",
        "Significant judgements may not be reviewed before the opinion is given",
        "The audit team may finish the work early and leave the client too soon"
      ],
      answer: 2,
      wrong: { 0: "Speed is not the main risk.", 1: "Fees are not the quality risk here.", 3: "Finishing early is not a risk to quality." },
      why: "The engagement partner must review significant matters and judgements before dating the report. Reviewing only the report means errors in key areas may not be found.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-06", o: "a2h", type: "mc", marks: 2, diff: 3,
      stem: "At Fenwick Garth, partners' bonuses depend mainly on how many non-audit services they sell to audit clients. Which is the best recommendation?",
      options: [
        "Link partner rewards to quality measures instead of sales to audit clients",
        "Raise the bonuses so partners sell more",
        "Stop all non-audit services across the firm, for audit and non-audit clients",
        "Let audit clients set partner bonuses"
      ],
      answer: 0,
      wrong: { 1: "That makes the threat worse.", 2: "This goes further than needed; the issue is the incentive.", 3: "Clients setting pay would create an intimidation and self-interest threat." },
      why: "Governance and leadership must show quality comes first. Rewarding partners for selling services to audit clients creates self-interest threats and puts fees ahead of quality.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-07", o: "a2h", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO facts in a scenario point to a weakness in acceptance and continuance?",
      options: [
        "The firm accepted a client after its previous auditor resigned over a dispute, without contacting it",
        "Working papers were reviewed by the manager",
        "The firm kept a client after the directors were convicted of fraud, without reassessing",
        "An engagement quality review was performed",
        "Staff completed annual CPD"
      ],
      answer: [0, 2],
      wrong: { 1: "Manager review is good practice.", 3: "An EQR is good practice.", 4: "CPD supports competence." },
      why: "Firms must assess integrity and other risks before accepting or keeping a client, including contacting the previous auditor and reassessing when significant new information arises.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-08", o: "a2h", type: "mc", marks: 2, diff: 2,
      stem: "An audit team at Marlow Teague cannot agree whether goodwill is impaired. The partner signs the report anyway, leaving the matter for next year. What should the firm recommend?",
      options: [
        "Allow the partner to decide alone in future",
        "Resolve differences of opinion before the report is dated, consulting if needed",
        "Stop testing goodwill",
        "Ask the client's board to choose which view on goodwill the firm adopts"
      ],
      answer: 1,
      wrong: { 0: "Overriding the team without resolving the difference is the weakness.", 2: "Goodwill impairment is often a significant risk.", 3: "The client cannot decide the audit conclusion." },
      why: "Differences of opinion must be resolved under the firm's policies before the report is dated. Consultation with technical experts helps where the matter is complex.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-09", o: "a2h", type: "mc", marks: 2, diff: 3,
      stem: "Hartley Moss has not inspected any completed audit files for three years. Which is the best recommendation?",
      options: [
        "Wait until the regulator inspects",
        "Inspect only files with unmodified opinions",
        "Ask clients to rate each audit and act on any low scores they give",
        "Carry out cold reviews on a selection of completed audits and fix root causes"
      ],
      answer: 3,
      wrong: { 0: "Monitoring is the firm's own responsibility.", 1: "Selection should not exclude any type of engagement.", 2: "Client ratings are not a substitute for inspecting quality." },
      why: "The monitoring and remediation component requires the firm to monitor its system, including inspecting completed engagements, and to find and remedy the root causes of deficiencies.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-10", o: "a2h", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a quality weakness?",
      rows: [
        "The partner reviewed key judgements before signing",
        "A junior set materiality without review",
        "Specialists valued the client's derivatives",
        "Planning was skipped to meet the deadline"
      ],
      cols: ["Weakness", "Good practice"],
      answer: [1, 0, 1, 0],
      why: "Partner review and using specialists are good practice. Materiality set by a junior without review, and skipping planning, are weaknesses.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-11", o: "a2h", type: "mc", marks: 2, diff: 2,
      stem: "At Corby Lund the same partner has led the audit of a listed client for 12 years. Which is the best recommendation?",
      options: [
        "Rotate the partner off the engagement under the ethics rules",
        "Add a second partner from the same team",
        "Nothing, as experience improves quality",
        "Ask the client's board whether it would like a change of partner"
      ],
      answer: 0,
      wrong: { 1: "Adding a partner does not remove the familiarity threat.", 2: "Long association creates familiarity and self-interest threats.", 3: "The firm must apply the rules, not the client's preference." },
      why: "Long association with a listed audit client creates familiarity threats. The IESBA Code requires key audit partners on public interest entities to rotate after a set time on the engagement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-12", o: "a2h", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about a scenario answer on quality weaknesses.\n1 Each weakness should be explained, not just listed.\n2 A recommendation should be specific and practical.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct.", 1: "Statement 1 is also correct.", 3: "Both statements are correct." },
      why: "Marks are earned by identifying a weakness, explaining why it threatens quality and recommending a specific, practical fix.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-13", o: "a2h", type: "mr", marks: 2, diff: 2,
      stem: "The audit of Stanway Bricks Co was finished in half the planned time because two staff were moved to another client. Which TWO risks does this create?",
      options: [
        "Procedures may have been cut short",
        "The firm may earn more",
        "Work may not have been properly reviewed",
        "The client's controls will improve",
        "The auditor's report will be more detailed"
      ],
      answer: [0, 2],
      wrong: { 1: "Fees are not a quality risk.", 3: "Staff moves at the firm do not affect the client's controls.", 4: "Fewer staff would not make the report more detailed." },
      why: "Insufficient resources risk procedures being cut and review being rushed, both of which raise the chance of an inappropriate opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-14", o: "a2h", type: "mc", marks: 2, diff: 2,
      stem: "At Penrose Hale, staff have no channel for raising concerns about audit quality, and changes to the firm's policies are not passed on to audit teams. Which component of quality management is weakest?",
      options: ["Acceptance and continuance", "Resources", "Information and communication", "Engagement performance"],
      answer: 2,
      wrong: { 0: "Acceptance concerns taking on clients.", 1: "Resources concern people, technology and methods.", 3: "Engagement performance is about how audits are run; the gap here is in how information moves through the firm." },
      why: "ISQM 1 expects quality information to flow both ways: from the firm to its people, such as changes in policy, and from staff to the firm, such as concerns about audits.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2h-15", o: "a2h", type: "mc", marks: 2, diff: 3,
      stem: "Callow Firth's audit methodology has not been updated for changes in the ISAs over five years. Which is the best recommendation?",
      options: [
        "Update the methodology and train staff on the changes",
        "Let each audit team decide which of the ISAs it wishes to follow",
        "Keep the old methodology until a complaint is made",
        "Ask clients to explain the new ISAs"
      ],
      answer: 0,
      wrong: { 1: "Every relevant ISA must be followed.", 2: "Waiting for a complaint risks non-compliant audits.", 3: "Clients are not responsible for auditing standards." },
      why: "Methodology is an intellectual resource under ISQM 1. It must reflect current standards, with staff trained, so audits comply with the ISAs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-16",
      o: "a2b",
      type: "match",
      marks: 2,
      diff: 2,
      stem: "Are the following statements about removing or replacing an auditor true or false?",
      rows: [
        "The directors may remove the auditor by a resolution of the board",
        "An auditor facing removal has no right to speak at the general meeting",
        "A resigning auditor may not ask for a statement to be circulated to members",
        "Shareholders may remove an auditor only when its term of office ends"
      ],
      cols: ["True", "False"],
      answer: [1, 1, 1, 1],
      why: "All four are false: removal is by the shareholders' ordinary resolution, at any time; the auditor may make written representations and speak at the meeting, and a resigning auditor may ask for a statement to be circulated.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a2-01", area: "a", o: ["a2a", "a2b", "a2c"],
      scenario: "Brenton Varley & Co has audited Ashdown Marine Co for six years. This year the audit senior found that Ashdown's managing director, Felix Oram, had made several large payments to a company owned by his brother, and asked to see the board minutes approving them. Felix refused, saying the minutes were private. Two weeks later Felix wrote to Brenton Varley saying the board had decided to dismiss the firm and appoint Ashdown's new financial controller, Ines Calloway, a qualified accountant with a practising certificate, as auditor. Ines would keep her job as controller. Brenton Varley's partner, Rowena Hale, believes the directors want to avoid questions about the payments and is considering whether to resign before any meeting takes place.",
      items: [
        {
          id: "mtq-a2-01-1", type: "mc", marks: 2, diff: 2,
          stem: "Was Felix entitled to refuse to show the board minutes to the audit senior?",
          options: [
            "Yes, as board minutes are confidential to the directors",
            "Yes, unless the shareholders vote to release them",
            "No, as the auditor has a right of access to the company's records",
            "No, but only because the payments are to a relative"
          ],
          answer: 2,
          wrong: { 0: "The auditor's right of access covers the company's books and records, including minutes.", 1: "No shareholder vote is needed for the auditor to see records.", 3: "The right of access applies whatever the payments are." },
          why: "The auditor has a right of access at all times to the company's books, accounts and vouchers and to information and explanations from officers.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Is the board's decision to dismiss Brenton Varley effective?",
          options: [
            "Yes, as directors may change the auditor at any time they think the fees are too high",
            "No, only shareholders can remove it, by ordinary resolution with special notice",
            "Yes, once Felix's letter is sent to the supervisory body",
            "No, as an auditor can never be removed during its term"
          ],
          answer: 1,
          wrong: { 0: "Directors have no power to remove the auditor.", 2: "Notifying a supervisory body gives the board no such power.", 3: "Shareholders can remove the auditor before its term ends." },
          why: "Removal requires an ordinary resolution of the shareholders with special notice. A board decision has no effect on the appointment.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Can Ines Calloway be appointed as Ashdown's auditor?",
          options: [
            "Yes, because she holds a practising certificate",
            "Yes, if the board approves her appointment",
            "No, because she is not a partner in an audit firm",
            "No, because she is an employee of Ashdown"
          ],
          answer: 3,
          wrong: { 0: "A certificate is not enough if she is ineligible for another reason.", 1: "Board approval cannot make an ineligible person eligible.", 2: "Sole practitioners can be eligible; her employment is the bar." },
          why: "An officer or employee of the company is ineligible to be its auditor, however well qualified. As financial controller she would also be auditing her own work.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-4", type: "mr", marks: 2, diff: 2,
          stem: "If the shareholders propose to remove Brenton Varley, which TWO rights will the firm have?",
          options: [
            "To have written representations circulated to members",
            "To appoint its successor",
            "To attend and speak at the meeting",
            "To block the resolution",
            "To be paid fees for the following year"
          ],
          answer: [0, 2],
          wrong: { 1: "Shareholders appoint the successor.", 3: "The auditor cannot veto the resolution.", 4: "There is no right to fees for work not done." },
          why: "An auditor facing removal may have written representations sent to members and may attend and be heard at the meeting.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-5", type: "match", marks: 2, diff: 3,
          stem: "If Rowena decides that Brenton Varley should resign instead, are the following true or false?",
          rows: [
            "The firm must deposit a statement of circumstances connected with its resignation",
            "The firm may requisition a general meeting to explain its reasons",
            "The firm may resign by telling Felix by telephone",
            "The firm's resignation statement is meant for members and creditors"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "Resignation is by written notice with a statement of circumstances for members and creditors. A resigning auditor may requisition a meeting to explain. A phone call is not enough.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-a2-02", area: "a", o: ["a2d", "a2f", "a2g", "a2h"],
      scenario: "Merriott Calder is a ten-partner audit firm. It has just won its first listed client, Kilbride Solar Co. The audit was led by partner Damian Fry, who had been Kilbride's finance director until 18 months ago. Owing to a busy season, the work on Kilbride's complex power-purchase contracts was given to a second-year trainee working alone, and Damian reviewed only the draft auditor's report. Damian's annual bonus depends on the fees he earns from the client. The firm decided that no engagement quality review was needed, to keep costs down. The report was signed in a rush to meet a deadline set by Kilbride's chair. Three months later Kilbride found that a sales manager had colluded with a customer to fake invoices, and its chair now says the auditor should have caught every error.",
      items: [
        {
          id: "mtq-a2-02-1", type: "mc", marks: 2, diff: 2,
          stem: "Was Merriott Calder right to decide that no engagement quality review was needed?",
          options: [
            "Yes, as it is the firm's choice for every client",
            "Yes, as the review would add cost",
            "No, as an engagement quality review is required for audits of listed entities",
            "No, as every audit, listed or not, must have an engagement quality review"
          ],
          answer: 2,
          wrong: { 0: "For listed audits the review is required, not a matter of choice.", 1: "Cost does not override the requirement.", 3: "Not every audit needs one; listed audits do." },
          why: "ISQM 1 requires an engagement quality review for audits of listed entities. Kilbride is listed, so the review was needed before the report was dated.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO facts show weaknesses in engagement performance (direction, supervision and review)?",
          options: [
            "A trainee worked alone on the complex contracts",
            "The firm has ten partners",
            "Damian reviewed only the draft auditor's report",
            "Kilbride is a listed company",
            "The sales manager colluded with a customer"
          ],
          answer: [0, 2],
          wrong: { 1: "Firm size is not a weakness.", 3: "Being listed raises requirements but is not itself a weakness.", 4: "This is a fraud at the client, not a weakness in the firm's engagement performance." },
          why: "Complex areas need experienced staff under supervision, and the partner must review significant matters and judgements before dating the report.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-02-3", type: "mc", marks: 2, diff: 3,
          stem: "What is the best recommendation about Damian's role on the Kilbride audit?",
          options: [
            "Keep Damian, as he knows Kilbride well",
            "Keep Damian but ask Kilbride's chair to supervise his work and approve the opinion",
            "Raise Damian's bonus so he is not tempted by fees",
            "Replace Damian with a partner with no link to Kilbride, and end fee-based pay"
          ],
          answer: 3,
          wrong: { 0: "His recent role as finance director creates self-review and familiarity threats.", 1: "The client cannot supervise its own auditor.", 2: "A bonus tied to client fees is itself a self-interest threat." },
          why: "A former finance director auditing figures he helped prepare faces self-review and familiarity threats, and fee-based pay adds a self-interest threat. Both need removing.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-02-4", type: "match", marks: 2, diff: 2,
          stem: "Match each weakness to the ISQM 1 component it most concerns.",
          rows: [
            "The firm's leaders putting cost savings ahead of a required review",
            "Damian leading the audit 18 months after leaving his post as Kilbride's finance director",
            "A busy season leaving no experienced staff free for the complex contracts"
          ],
          cols: ["Governance and leadership", "Relevant ethical requirements", "Resources"],
          answer: [0, 1, 2],
          why: "Decisions that put cost ahead of quality show a failure of governance and leadership; a former finance director auditing the company is an independence matter under relevant ethical requirements; not having enough experienced people for complex work is a resources issue.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-02-5", type: "mc", marks: 2, diff: 2,
          stem: "How should Merriott Calder respond to the chair's view that the auditor should have caught every error?",
          options: [
            "Agree, as an unmodified opinion means there were no errors",
            "Explain that an audit gives reasonable assurance and collusive fraud may escape detection",
            "Agree, and refund the audit fee automatically",
            "Explain that auditors never look for fraud and that fraud is entirely the directors' job"
          ],
          answer: 1,
          wrong: { 0: "An unmodified opinion allows immaterial errors and is not a guarantee.", 2: "Liability depends on whether the audit was negligent, not on the fraud alone.", 3: "Auditors do consider the risk of material misstatement due to fraud." },
          why: "The chair's view reflects the expectation gap. Collusion and forged documents are inherent limitations of an audit, which gives reasonable, not absolute, assurance.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
