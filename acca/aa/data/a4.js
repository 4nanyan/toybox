// ACCA AA part A4: Professional ethics. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).a4 = {
  lessons: {
    a4a: {
      cap: "Five principles",
      tldr: "Five principles bind every accountant: integrity, objectivity, competence and due care, confidentiality, professional behaviour.",
      icon: "shield",
      points: [
        { h: "Why a code", t: "Users rely on the audit opinion only if they trust the auditor. ACCA's Code, based on the **IESBA Code**, sets five **fundamental principles** that every member must keep, at work for clients or as an employee." },
        { h: "Integrity", t: "Be **straightforward and honest** in all professional and business relationships. Never knowingly be linked with information that is **materially false or misleading**, or that leaves out something so that it misleads." },
        { h: "Objectivity", t: "Do not let **bias, a conflict of interest or undue influence** from others override professional or business judgement. For an auditor, objectivity is protected by **independence**." },
        { h: "Competence and due care", t: "**Professional competence and due care**: keep knowledge and skill at the level clients need, and act **diligently**, thoroughly and on time, in line with technical and professional standards." },
        { h: "Confidentiality", t: "Do not **disclose** information gained at work without proper authority, unless there is a legal or professional right or duty to do so, and never **use** it for your own or a third party's advantage." },
        { h: "Professional behaviour", t: "**Comply with laws and regulations** and avoid any conduct the accountant knows, or should know, might **discredit the profession**: for example exaggerated claims or running down other firms in marketing." },
        { h: "Principles, not rules", t: "The Code is **principles-based**: members apply the principles and the conceptual framework to any situation, rather than looking for a rule that fits. Breaches can lead to **disciplinary action** by ACCA." }
      ],
      visual: {
        kind: "compare", title: "The five fundamental principles",
        cols: ["Asks the accountant to", "Broken when"],
        rows: [
          { h: "Integrity", cells: ["be straightforward and honest", "signing something known to be false"] },
          { h: "Objectivity", cells: ["judge free of bias or pressure", "a friendship softens a judgement"] },
          { h: "Competence and due care", cells: ["know enough and work diligently", "taking work beyond the team's skill"] },
          { h: "Confidentiality", cells: ["keep client information private", "telling a friend about a client deal"] },
          { h: "Professional behaviour", cells: ["obey the law, protect the profession", "adverts that run down rival firms"] }
        ]
      },
      terms: [
        { t: "Fundamental principles", d: "The five standards of conduct every professional accountant must keep: integrity, objectivity, professional competence and due care, confidentiality and professional behaviour." },
        { t: "Integrity", d: "Being straightforward and honest in all professional and business relationships." },
        { t: "Objectivity", d: "Not letting bias, a conflict of interest or the undue influence of others override professional judgement." },
        { t: "Professional competence and due care", d: "Keeping knowledge and skill at the level clients need and acting diligently in line with professional standards." },
        { t: "Confidentiality", d: "Not disclosing or using information gained at work without authority, unless there is a legal or professional right or duty to disclose." },
        { t: "Professional behaviour", d: "Complying with laws and regulations and avoiding conduct that might discredit the profession." }
      ],
      example: {
        scenario: "Corwin Ashby, an audit manager at Tilbray & Vane, is reviewing the audit of a builders' merchant. The client's finance director, a friend from university, asks him to accept the inventory figure without the count results, which are 'running late'. Corwin then mentions the client's weak cash position to his brother, who supplies the client.",
        steps: [
          "Accepting the figure because of the friendship lets a personal relationship override judgement: objectivity.",
          "Signing off inventory without evidence would fall short of acting diligently in line with standards: professional competence and due care.",
          "Telling his brother about the client's cash position discloses information gained at work without authority: confidentiality.",
          "His brother could use it to protect his own position as a supplier, so the information has also been used for a third party's advantage."
        ],
        answer: "Corwin's conduct threatens objectivity and breaches due care and confidentiality; he should insist on the count evidence and keep client matters private."
      },
      traps: [
        { wrong: "Independence is one of the five principles.", right: "It is not on the list; independence is what protects objectivity for an auditor." },
        { wrong: "Confidentiality ends when the client leaves.", right: "It continues after the relationship ends, and covers prospective clients too." },
        { wrong: "The Code applies only to auditors in practice.", right: "It applies to every professional accountant, in practice or in business." },
        { wrong: "If no rule covers it, it is allowed.", right: "The Code is principles-based: the principles apply to every situation." }
      ],
      check: {
        q: "Which principle requires an accountant to be straightforward and honest?",
        options: ["Integrity", "Objectivity", "Confidentiality"],
        answer: 0,
        why: "Integrity means being straightforward and honest in all professional and business relationships."
      }
    },
    a4b: {
      cap: "Threats",
      tldr: "The conceptual framework asks the accountant to identify threats to the principles, evaluate them and address them; there are five kinds.",
      icon: "warning",
      points: [
        { h: "The conceptual framework", t: "The accountant must **identify** threats to the fundamental principles, **evaluate** whether each is at an acceptable level, and **address** any that are not. The test is the **reasonable and informed third party**." },
        { h: "Self-interest", t: "A financial or other **interest** could improperly sway judgement: shares in the client, a loan, **fee dependence**, overdue fees, a **contingent fee**, a valuable gift, fear of losing the client." },
        { h: "Self-review", t: "The firm will not properly evaluate **its own earlier work** or judgement: preparing figures it then audits, valuing an asset in the financial statements, or a former client employee auditing their own records." },
        { h: "Advocacy", t: "The firm **promotes the client's position** so far that objectivity suffers: acting for the client in a legal or tax dispute, or promoting the client's shares." },
        { h: "Familiarity", t: "A **long or close relationship** makes the firm too sympathetic to the client or too accepting of its work: years on the same audit, a close relative or friend in a key post at the client." },
        { h: "Intimidation", t: "**Actual or perceived pressure** deters objective work: a threat to dismiss the firm, threatened litigation, pressure to cut work to reduce the fee, a dominant finance director." },
        { h: "One fact, several threats", t: "A single situation often brings **more than one** threat. Fee dependence is both self-interest and intimidation; a former partner on the client's board brings familiarity and intimidation." }
      ],
      visual: {
        kind: "flow", title: "The conceptual framework",
        steps: [
          { h: "Identify", t: "Spot facts that threaten a fundamental principle" },
          { h: "Evaluate", t: "Would a reasonable and informed third party find it acceptable?" },
          { h: "Address", t: "Remove the cause, apply safeguards, or decline or end the work" },
          { h: "Conclude", t: "Step back: is the overall level of threat now acceptable?" }
        ]
      },
      terms: [
        { t: "Conceptual framework", d: "The Code's approach of identifying, evaluating and addressing threats to the fundamental principles." },
        { t: "Self-interest threat", d: "The threat that a financial or other interest improperly influences the accountant's judgement or behaviour." },
        { t: "Self-review threat", d: "The threat that the firm will not properly evaluate results of its own earlier work or judgement." },
        { t: "Advocacy threat", d: "The threat that the firm promotes a client's position to the point that its objectivity is compromised." },
        { t: "Familiarity threat", d: "The threat that a long or close relationship makes the accountant too sympathetic to the client or too accepting of its work." },
        { t: "Intimidation threat", d: "The threat that actual or perceived pressure, including attempts at undue influence, deters the accountant from acting objectively." },
        { t: "Reasonable and informed third party", d: "A test of how a well-informed outsider, weighing all the facts, would view a situation." }
      ],
      example: {
        scenario: "Wexley Prior LLP audits Cardrovie Boats Co. This year Wexley also prepared Cardrovie's tax computation and its fixed asset register. Cardrovie's managing director has said he will 'look at other firms' if the audit finds problems with his boat valuations.",
        steps: [
          "Preparing the fixed asset register, which feeds figures the firm then audits, is a self-review threat.",
          "The managing director's warning is pressure on the team: an intimidation threat.",
          "Extra fees from the tax and asset work add to the firm's financial interest in keeping the client: a self-interest threat.",
          "Each threat is evaluated: would an informed outsider think the team could still be objective?"
        ],
        answer: "Three threats: self-review, intimidation and self-interest; each must be evaluated and, if not acceptable, addressed."
      },
      traps: [
        { wrong: "A threat means a breach has happened.", right: "A threat is a risk to a principle; the accountant evaluates it and may reduce it to an acceptable level." },
        { wrong: "Advocacy means any advice to the client.", right: "It means taking the client's side in public, such as a dispute or promoting its shares." },
        { wrong: "Each situation brings one threat.", right: "Many bring two or more, such as fee dependence (self-interest and intimidation)." },
        { wrong: "The test is what the partner thinks.", right: "The test is what a reasonable and informed third party would conclude." }
      ],
      check: {
        q: "An audit partner has led the same audit for 14 years. Which threat is this mainly?",
        options: ["Advocacy", "Familiarity", "Self-review"],
        answer: 1,
        why: "A long relationship can make the partner too sympathetic to the client and too accepting of its work: a familiarity threat."
      }
    },
    a4c: {
      cap: "Safeguards",
      tldr: "Remove the cause of a threat, cut it to an acceptable level with safeguards, or decline the work when nothing else will do.",
      icon: "lock",
      points: [
        { h: "Three ways to address", t: "Remove the **circumstances** that create the threat (sell the shares, take the person off the team); apply **safeguards**; or **decline or end** the engagement. Safeguards are actions that effectively reduce a threat to an acceptable level." },
        { h: "Common safeguards", t: "A **review** by a partner or accountant not on the team; **separate teams** for audit and other services; **rotating** senior staff; **consulting** an ethics partner; telling **those charged with governance**; an **engagement quality review**." },
        { h: "No safeguard is enough", t: "Some threats are so serious that only removing the cause or refusing works: a **direct financial interest** of a team member; a **contingent fee** for an audit; serving as a **director** of the client; taking **management responsibilities**." },
        { h: "Fee dependence", t: "**IESBA Code**: if a **public interest entity** pays over **15%** of the firm's fees **two years running**, tell those charged with governance, get an outside **pre-issuance review** and disclose it **publicly**. After **five years**, the firm steps down." },
        { h: "Overdue fees and gifts", t: "Significant **overdue fees** should normally be paid **before the audit report** is issued, or they act like a loan to the client. Gifts and hospitality may be accepted only if **trivial and inconsequential**." },
        { h: "Long association", t: "For a **public interest entity**, a key audit partner serves at most **seven years**, then cools off; for the engagement partner the cooling-off is **five years**. Elsewhere, **rotate** senior staff or add an independent review." },
        { h: "Non-audit services", t: "Never take **management decisions**. For other clients, routine **bookkeeping** is allowed with a **separate team** and the client deciding; for a public interest entity, services creating a self-review threat are banned." }
      ],
      visual: {
        kind: "scale", title: "How serious is the threat?",
        left: { h: "Acceptable", t: "Proceed; document the judgement" },
        right: { h: "Too great", t: "Remove the cause or decline the work" },
        marks: [
          { at: 15, h: "Tax return work" },
          { at: 40, h: "Bookkeeping, small client" },
          { at: 65, h: "Fees over 15%, listed" },
          { at: 95, h: "Contingent audit fee" }
        ]
      },
      terms: [
        { t: "Safeguards", d: "Actions, alone or together, that effectively reduce threats to the fundamental principles to an acceptable level." },
        { t: "Public interest entity", d: "A listed entity, or another entity of significant public interest because of its business, size or number of stakeholders, such as a bank." },
        { t: "Contingent fee", d: "A fee set by reference to the outcome of a transaction or the result of the work, such as a share of profit." },
        { t: "Management responsibility", d: "Leading and directing an entity, including making decisions on its resources and transactions." },
        { t: "Cooling-off period", d: "The time a partner who has rotated off an audit must stay away from it before returning." },
        { t: "Trivial and inconsequential", d: "So small that a reasonable and informed third party would see no effect on the accountant's objectivity." }
      ],
      example: {
        scenario: "Pemberly Haig & Co audits Ormwick Rail plc, a listed company. Fees from Ormwick were 16% of the firm's total fees last year and 17% this year. The engagement partner, Lucinda Garvey, is about to start her eighth year on the audit.",
        steps: [
          "Fees over 15% for two consecutive years from a public interest entity: self-interest and intimidation threats.",
          "Actions: tell Ormwick's audit committee, have an accountant from outside the firm review this year's audit before the opinion is issued, and make sure the fee dependence is disclosed publicly.",
          "Seven years as engagement partner of a public interest entity: the time-on limit is reached.",
          "Lucinda must rotate off the audit and cool off for five years; a new engagement partner takes over."
        ],
        answer: "Disclose the fee level to those charged with governance and publicly, arrange a pre-issuance review by an outside accountant, and rotate the engagement partner now."
      },
      traps: [
        { wrong: "Any threat can be cured by a second-partner review.", right: "Some, like a contingent audit fee, cannot be reduced by any safeguard." },
        { wrong: "Gifts are fine below a set amount.", right: "The test is trivial and inconsequential, judged by an informed third party." },
        { wrong: "The 15% fee rule applies to every client.", right: "The two-year 15% rule is for public interest entities." },
        { wrong: "A rotated partner may return after a year.", right: "For a public interest entity the engagement partner cools off for five years." },
        { wrong: "A safeguard is a rule, or simply resigning.", right: "A safeguard is an action, such as telling the client the fee will be based on the work done; resigning is the last resort." }
      ],
      check: {
        q: "Which of these is a safeguard against a self-review threat from bookkeeping work?",
        options: ["A higher audit fee", "Staff who are not on the audit team", "A longer audit timetable"],
        answer: 1,
        why: "Using separate staff for the bookkeeping means the audit team is not checking its own work."
      }
    },
    a4d: {
      cap: "Independence",
      tldr: "Be independent in mind and appearance, manage conflicts of interest, and disclose client facts only with authority or a duty.",
      icon: "people",
      points: [
        { h: "Two kinds of independence", t: "**Independence of mind**: a state of mind that allows an opinion without being affected by influences that compromise judgement. **Independence in appearance**: avoiding facts so significant that an **informed third party** would doubt the firm's objectivity." },
        { h: "Interests and loans", t: "A team member or their immediate family may not hold a **direct financial interest** in the client. A **loan from a bank** client is allowed on **normal commercial terms**; close **business relationships** are not, unless immaterial and insignificant." },
        { h: "People and posts", t: "No partner or employee of the firm may serve as a **director or officer** of an audit client. Staff on **loan** to a client may work only briefly, take no management decisions, and be directed by the client." },
        { h: "Moving to the client", t: "A team member in **job talks** with the client must tell the firm and leave the team. A former partner joining the client's board brings **familiarity and intimidation** threats." },
        { h: "Conflicts of interest", t: "Acting for two clients whose interests **clash**, such as competitors in a deal. Safeguards: **tell both** and get **consent**, **separate teams**, **information barriers**, an independent review. If unmanageable, **decline** one engagement." },
        { h: "Confidentiality: must disclose", t: "Disclosure is **required by law** when, for example, a court orders documents or money laundering must be reported to the authorities (without **tipping off** the client)." },
        { h: "Confidentiality: may disclose", t: "Disclosure is allowed with the **client's consent**, or under a **professional right or duty**: a quality review by ACCA, an ACCA inquiry, protecting the firm in **legal proceedings**, or complying with technical standards." }
      ],
      visual: {
        kind: "compare", title: "When client information may be disclosed",
        cols: ["Example", "Client consent needed?"],
        rows: [
          { h: "Client authorises it", cells: ["Letter to the client's bank", "Yes, it is the authority"] },
          { h: "Required by law", cells: ["Court order; money laundering report", "No"] },
          { h: "Professional right or duty", cells: ["ACCA quality review; defending a claim", "No"] },
          { h: "None of these", cells: ["Journalist or rival asks", "Disclosure not allowed"] }
        ]
      },
      terms: [
        { t: "Independence of mind", d: "A state of mind that allows an opinion to be given without being affected by influences that compromise professional judgement." },
        { t: "Independence in appearance", d: "Avoiding facts and circumstances that would lead an informed third party to doubt the firm's integrity, objectivity or scepticism." },
        { t: "Conflict of interest", d: "A situation in which the firm's work for one client, or its own interest, clashes with its duty to another client." },
        { t: "Information barrier", d: "Measures that keep information about one client away from staff working for another, such as separate teams and restricted files." },
        { t: "Tipping off", d: "Telling a person that a suspicion of money laundering has been reported or is being investigated, which is an offence." }
      ],
      example: {
        scenario: "Hallard Brisk LLP audits Fenwold Foods Co. Fenwold's rival, Garriston Snacks Co, asks Hallard Brisk to advise on a bid for a supplier that Fenwold also wants to buy.",
        steps: [
          "The two clients' interests clash over the same purchase: a conflict of interest, threatening objectivity and confidentiality.",
          "Tell both clients about the conflict and ask for their consent to act.",
          "If both agree, use separate partners and teams, with information barriers and restricted files.",
          "Have a partner not involved review the arrangements; if consent is refused or the risk is too great, decline the Garriston work."
        ],
        answer: "Act only with both clients' informed consent and strong information barriers; otherwise decline the new engagement."
      },
      traps: [
        { wrong: "Independence in mind is enough.", right: "The firm must also be seen to be independent by an informed third party." },
        { wrong: "Any loan from a client is banned.", right: "A loan from a bank client on normal commercial terms is allowed." },
        { wrong: "Ask the client before reporting money laundering.", right: "That would be tipping off; report to the authorities without telling the client." },
        { wrong: "Unnamed client facts may be shared.", right: "Client information may not be used for another client's benefit, named or not." }
      ],
      check: {
        q: "An audit firm receives a court order to produce a client's working papers. The firm should:",
        options: ["refuse without the client's consent", "comply, as disclosure is required by law", "ask ACCA for permission first"],
        answer: 1,
        why: "A court order creates a legal duty to disclose, which overrides confidentiality without the client's consent."
      }
    },
    a4e: {
      cap: "When rules are broken",
      tldr: "End the cause of a breach, judge how serious it is, tell those charged with governance, and end the audit if it cannot be put right.",
      icon: "flag",
      points: [
        { h: "Breaches happen", t: "A breach of the independence rules can be found despite the firm's policies, for example a junior who bought client shares. The firm must act **promptly**; a breach does not always mean resignation." },
        { h: "Stop the cause", t: "First **end, suspend or eliminate** the interest or relationship that caused the breach: the shares are sold or the person leaves the team." },
        { h: "Judge its significance", t: "Evaluate how **serious** the breach is and its effect on objectivity: its nature and **how long** it lasted, the person's **role**, whether they knew, how much of their **work** is affected, and any earlier breaches." },
        { h: "Put it right", t: "Decide whether action can deal with the consequences: remove the person, have their work **reviewed or re-performed** by others, or recommend another firm re-performs part of the audit." },
        { h: "Tell those charged with governance", t: "Discuss the breach **promptly** with those charged with governance and confirm **in writing**: what happened, its significance, and the action taken. They must **agree** that the action deals with it." },
        { h: "When it cannot be fixed", t: "If no action can satisfactorily address the breach, or those charged with governance do not agree, the firm **ends the engagement**, where the law allows. It also meets any **legal or regulatory reporting** duty." },
        { h: "Record and learn", t: "Document the breach, the action, the decisions and the discussions. Individuals who find a breach raise it **within the firm**; ACCA can take **disciplinary action** against members who break the Code." }
      ],
      visual: {
        kind: "flow", title: "Dealing with a breach of independence",
        steps: [
          { h: "End the cause", t: "Dispose of the interest or remove the person" },
          { h: "Evaluate", t: "How serious, how long, whose work, any earlier breaches" },
          { h: "Act", t: "Review or re-perform affected work" },
          { h: "Discuss", t: "With those charged with governance, confirmed in writing" },
          { h: "Continue or end", t: "End the audit if the breach cannot be addressed" }
        ]
      },
      terms: [
        { t: "Breach", d: "A failure to comply with a requirement of the Code, such as an independence rule." },
        { t: "Those charged with governance", d: "The people who oversee the entity's direction and its accountability, such as the board or audit committee." },
        { t: "Re-performance", d: "Doing affected audit work again with different staff to make sure the conclusion still holds." }
      ],
      example: {
        scenario: "Tresolt Lowe & Co finds that Ines Kavanagh, an audit senior on the audit of Brackwater Mills Co, bought shares in Brackwater four months ago. She has tested receivables, a material balance.",
        steps: [
          "End the cause: Ines sells the shares at once or is removed from the engagement team.",
          "Evaluate: a direct financial interest by a team member, held for four months, on a material area she tested.",
          "Act: another senior re-performs the receivables work and the partner reviews it.",
          "Discuss the breach with Brackwater's audit committee and confirm it in writing; continue only if they agree the action deals with it."
        ],
        answer: "The audit may continue if the shares go, the receivables work is redone and those charged with governance agree; otherwise the firm ends the engagement."
      },
      traps: [
        { wrong: "A breach means the firm must resign.", right: "The firm first tries to address it; resignation follows only if it cannot be." },
        { wrong: "A minor breach need not be reported.", right: "Breaches are discussed with those charged with governance and recorded." },
        { wrong: "Selling the shares ends the matter.", right: "The firm must still evaluate the breach and deal with the affected work." },
        { wrong: "A verbal word with the finance director is enough.", right: "The firm confirms the matters in writing with those charged with governance." }
      ],
      check: {
        q: "What should a firm do first on finding that an audit team member holds client shares?",
        options: ["Resign as auditor at once", "Have the interest disposed of or remove the person", "Mention it in the audit report"],
        answer: 1,
        why: "The firm first ends the interest that caused the breach, then evaluates its significance and acts on the consequences."
      }
    }
  },
  questions: [
    // a4a: the fundamental principles
    {
      id: "a4a-01", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Which fundamental principle requires a professional accountant to be straightforward and honest in all professional and business relationships?",
      options: ["Objectivity", "Integrity", "Professional behaviour", "Confidentiality"],
      answer: 1,
      wrong: { 0: "Objectivity is about not letting bias, conflicts or undue influence override judgement.", 2: "Professional behaviour is about complying with laws and not discrediting the profession.", 3: "Confidentiality is about not disclosing or using information gained at work." },
      why: "Integrity is the principle of being straightforward and honest. It also means not knowingly being associated with false or misleading information.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-02", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "The principle of objectivity requires a professional accountant to ________.\nWhich words correctly complete this sentence?",
      options: [
        "keep technical knowledge and skills up to date with standards",
        "avoid any action that discredits the profession",
        "not let bias, conflicts or pressure override judgement",
        "be straightforward and honest in all dealings"
      ],
      answer: 2,
      wrong: { 0: "Keeping knowledge up to date is part of professional competence and due care.", 1: "Avoiding discredit is professional behaviour.", 3: "Being straightforward and honest is integrity." },
      why: "Objectivity means professional or business judgement is not compromised by bias, a conflict of interest or the undue influence of others.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-03", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the fundamental principle it most directly breaches.",
      rows: [
        "A partner tells a friend at dinner about a client's planned takeover",
        "A manager signs a report he knows contains a false statement",
        "A firm's advert claims that rival firms do poor-quality work",
        "A senior's friendship with the finance director makes her accept a doubtful estimate"
      ],
      cols: ["Integrity", "Objectivity", "Confidentiality", "Professional behaviour"],
      answer: [2, 0, 3, 1],
      why: "Telling a friend discloses client information; signing a known falsehood is dishonest; running down rivals discredits the profession; letting a friendship sway judgement is a loss of objectivity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-04", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Rafferty & Quint, a small firm with no experience of banking, is asked to audit a bank. If it accepts without getting the skills it lacks, which principle is most at risk?",
      options: ["Confidentiality", "Integrity", "Objectivity", "Professional competence and due care"],
      answer: 3,
      wrong: { 0: "Nothing in the facts involves disclosing client information.", 1: "Nothing in the facts involves dishonesty or misleading information.", 2: "No bias, conflict or pressure is described." },
      why: "Professional competence and due care requires the firm to have, or obtain, the knowledge and skill the work needs. Without banking expertise it cannot do the audit to the required standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-05", o: "a4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following form part of the principle of professional competence and due care?",
      options: [
        "Keeping knowledge and skill at the level clients need",
        "Not disclosing client information without authority",
        "Acting diligently in line with technical and professional standards",
        "Complying with relevant laws and regulations",
        "Avoiding relationships that could bias judgement"
      ],
      answer: [0, 2],
      wrong: { 1: "That is confidentiality.", 3: "Complying with laws and regulations is professional behaviour.", 4: "Avoiding bias is objectivity." },
      why: "Professional competence and due care has two parts: attaining and keeping professional knowledge and skill, and acting diligently, carefully and on time in line with applicable standards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-06", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the five fundamental principles of the Code?",
      options: ["Integrity", "Professional behaviour", "Independence", "Confidentiality"],
      answer: 2,
      wrong: { 0: "Integrity is one of the five principles.", 1: "Professional behaviour is one of the five principles.", 3: "Confidentiality is one of the five principles." },
      why: "The five principles are integrity, objectivity, professional competence and due care, confidentiality and professional behaviour. Independence is required of auditors to protect objectivity, but it is not one of the five.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-07", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about confidentiality is/are correct?\n(1) The duty of confidentiality continues after the relationship with the client has ended.\n(2) The duty of confidentiality also covers information from a prospective client.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: information disclosed by a prospective client is protected.", 1: "Statement 1 is also correct: the duty does not end with the engagement.", 3: "Both statements describe the reach of the principle correctly." },
      why: "Confidentiality applies to information from current, former and prospective clients and employers, and it continues after the relationship has ended.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-08", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Tomas Brierly, an audit junior, learns during the audit of Ashquill Pumps Co that it will soon announce a large new contract. He buys shares in Ashquill before the news is public. Which fundamental principle includes, in its own definition, the duty not to use information gained at work for personal advantage?",
      options: ["Confidentiality", "Objectivity", "Professional competence and due care", "Integrity"],
      answer: 0,
      wrong: { 1: "Objectivity concerns bias in judgement, not the use of information.", 2: "Competence and due care concerns skill and diligence in the work.", 3: "His dealing is also dishonest, but integrity is defined as being straightforward and honest; the express bar on using information gained at work is part of the definition of confidentiality." },
      why: "Confidentiality forbids both disclosing information gained at work without authority and using it for the accountant's own advantage or that of third parties.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-09", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Professional behaviour requires an accountant to comply with relevant laws and regulations and to avoid any conduct that ________.\nWhich words correctly complete this sentence?",
      options: [
        "the client's directors disapprove of",
        "might discredit the profession",
        "reduces the firm's fee income",
        "goes beyond the terms agreed in the engagement letter"
      ],
      answer: 1,
      wrong: { 0: "The test is harm to the profession's reputation, not the client's approval.", 2: "Fee income is not the test of professional behaviour.", 3: "Work outside the engagement letter is a contract matter, not the test of this principle." },
      why: "Professional behaviour means complying with laws and regulations and avoiding conduct that the accountant knows, or should know, might discredit the profession.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-10", o: "a4a", type: "mr", marks: 2, diff: 2,
      stem: "Hollis Fenn, a partner at Brannock & Co, is told by the chief executive of a client that the firm will lose the audit unless he agrees to leave out a note about a large legal claim against the client. Hollis agrees. Which TWO fundamental principles has he breached?",
      options: ["Confidentiality", "Integrity", "Objectivity", "Professional competence and due care"],
      answer: [1, 2],
      wrong: { 0: "No client information has been disclosed or misused.", 3: "The problem is not lack of skill or care but giving in to pressure and accepting a misleading omission." },
      why: "Giving in to the threat lets undue influence override judgement (objectivity), and he is knowingly associated with statements that mislead by omission (integrity).",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-11", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Under the principle of integrity, an accountant must not knowingly be associated with information that ________.\nWhich words correctly complete this sentence?",
      options: [
        "has not been reviewed by a second partner",
        "was prepared by someone who is not a qualified accountant",
        "is materially false or misleading",
        "will be sent to people outside the client"
      ],
      answer: 2,
      wrong: { 0: "A second-partner review is a safeguard, not the test of integrity.", 1: "Who prepared the information does not decide whether it is honest.", 3: "Information may properly go to outsiders; the problem is only if it misleads." },
      why: "Integrity includes not being associated with reports or information that contain a materially false or misleading statement, are furnished recklessly, or omit information so that they mislead.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-12", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the fundamental principles true or false?",
      rows: [
        "The principles apply only to partners of audit firms",
        "Professional behaviour includes making no exaggerated claims in marketing",
        "Due care means acting carefully, thoroughly and on time",
        "A member may ignore a principle if no specific rule covers the situation"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The principles apply to every professional accountant. Honest marketing is part of professional behaviour, and diligence is part of due care. The Code is principles-based, so the principles apply even where no rule fits.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-13", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Saoirse Delacey, an audit manager, reviews a large audit file in two hours to meet a deadline and misses several obvious errors in the team's work. Which principle has she failed to keep?",
      options: ["Professional competence and due care", "Confidentiality", "Objectivity", "Professional behaviour"],
      answer: 0,
      wrong: { 1: "No information has been disclosed or misused.", 2: "No bias, conflict or pressure from others is described.", 3: "Nothing illegal or discreditable to the profession is described beyond the careless review." },
      why: "Due care means acting diligently, thoroughly and on time in line with standards. A rushed review that misses obvious errors falls short of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-14", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "The Code of Ethics is described as principles-based because ________.\nWhich words correctly complete this sentence?",
      options: [
        "it is written by the profession rather than set by law",
        "it applies only to audit and assurance work",
        "it lists every banned action for members to follow exactly",
        "members apply its principles to any situation"
      ],
      answer: 3,
      wrong: { 0: "Who writes the Code does not make it principles-based.", 1: "The Code applies to all professional accountants, in practice and in business.", 2: "That would be a rules-based code, the opposite of the Code's approach." },
      why: "A principles-based code sets fundamental principles and a conceptual framework that members apply to their own facts, so it covers situations no rule could foresee.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-15", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) A member who breaches the fundamental principles can face disciplinary action by ACCA.\n(2) Members need apply the principles only when working for clients, not as employees.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: the Code applies to accountants in business as well as in practice.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is correct: ACCA can discipline members who breach the Code." },
      why: "ACCA can take disciplinary action against members who breach its Code. The principles apply to every member, whether in practice or employed in business.",
      rev: ['solve', 'fact']
    },
    // a4b: threats and the conceptual framework
    {
      id: "a4b-01", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "The threat that a firm will not properly evaluate the results of work it did earlier is a ________ threat.\nWhich word correctly completes this sentence?",
      options: ["familiarity", "self-review", "advocacy", "self-interest"],
      answer: 1,
      wrong: { 0: "Familiarity comes from a long or close relationship.", 2: "Advocacy comes from promoting the client's position.", 3: "Self-interest comes from a financial or other interest." },
      why: "A self-review threat arises when the firm must evaluate its own earlier work or judgement, such as auditing figures it prepared.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-02", o: "a4b", type: "match", marks: 2, diff: 1,
      stem: "Match each situation at an audit client to the threat it mainly creates.",
      rows: [
        "The audit manager owns shares in the client",
        "The firm prepared the fixed asset register it now audits",
        "The engagement partner has led the audit for twelve years",
        "The finance director says he will move the audit unless the partner accepts his treatment"
      ],
      cols: ["Self-interest", "Self-review", "Familiarity", "Intimidation"],
      answer: [0, 1, 2, 3],
      why: "Shares give a financial interest in the client; preparing records the firm then audits means checking its own work; long service breeds familiarity; threatening to move the audit is pressure, an intimidation threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-03", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "Kilbrenna Moss LLP audits Dornhallow Textiles Co and has agreed to represent Dornhallow before a tax tribunal in a dispute with the tax authority. Which threat does this mainly create?",
      options: ["Familiarity", "Self-review", "Intimidation", "Advocacy"],
      answer: 3,
      wrong: { 0: "Familiarity comes from long or close relationships, not from taking the client's side.", 1: "Self-review comes from auditing the firm's own work.", 2: "Intimidation comes from pressure on the firm, not from acting for the client." },
      why: "Arguing the client's case in a dispute promotes its position, so the firm may lose objectivity: an advocacy threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-04", o: "a4b", type: "mr", marks: 2, diff: 2,
      stem: "Fees from one audit client make up a large share of an audit firm's total income. Which TWO threats does this create?",
      options: ["Self-interest", "Self-review", "Advocacy", "Intimidation", "Familiarity"],
      answer: [0, 3],
      wrong: { 1: "Self-review arises from checking the firm's own work, not from the size of fees.", 2: "Advocacy arises from promoting the client's position.", 4: "Familiarity arises from long or close relationships, not from fee size." },
      why: "Dependence on one client's fees gives the firm a financial interest in keeping it (self-interest) and makes the firm fear losing it (intimidation).",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-05", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Last year's audit fee from Pellingham Glass Co is still unpaid, and this year's audit has begun. Which threat does the unpaid fee mainly create?",
      options: ["Self-interest", "Self-review", "Advocacy", "Familiarity"],
      answer: 0,
      wrong: { 1: "The firm is not evaluating its own earlier work.", 2: "The firm is not promoting the client's position.", 3: "No long or close relationship is described." },
      why: "Significant overdue fees act like a loan to the client: the firm may be reluctant to issue a critical report in case it is never paid, a self-interest threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-06", o: "a4b", type: "mr", marks: 2, diff: 2,
      stem: "Gideon Thorne, who until last month was the audit partner of Selwen Crest Co, has joined Selwen Crest as its finance director. The audit team knows him well. Which TWO threats does this create for the audit?",
      options: ["Advocacy", "Familiarity", "Self-review", "Intimidation", "Contingent fee"],
      answer: [1, 3],
      wrong: { 0: "The firm is not promoting the client's position.", 2: "The firm is not auditing its own earlier work as a result of the move itself.", 4: "A contingent fee is a fee arrangement, not a kind of threat." },
      why: "The team may be too trusting of a former colleague (familiarity), and he knows the audit approach and may pressure the team he once led (intimidation).",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-07", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "The directors of Wrenquist Co propose that the audit fee should be 0.5% of the profit before tax shown in the audited financial statements. Which threat does this mainly create?",
      options: ["Advocacy", "Familiarity", "Self-interest", "Self-review"],
      answer: 2,
      wrong: { 0: "The firm is not asked to argue the client's case.", 1: "No long or close relationship is involved.", 3: "The firm is not evaluating its own earlier work." },
      why: "A fee that rises with reported profit gives the firm a financial interest in a higher profit figure, a contingent fee and a self-interest threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-08", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Ottilie Marsh was the payroll manager of Castlewray Hotels Co until she joined an audit firm in June. In September she is asked to audit Castlewray's payroll for the year she ran it. Which threat arises from her checking her own records?",
      options: ["Advocacy", "Self-review", "Intimidation", "Self-interest"],
      answer: 1,
      wrong: { 0: "She is not promoting the client's position.", 2: "No pressure on her is described.", 3: "The threat described comes from evaluating her own work, not from an interest." },
      why: "Auditing records she prepared means she would be evaluating her own earlier work: a self-review threat. She should not audit that period's payroll.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-09", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "A familiarity threat is the threat that, because of a long or close relationship, the accountant ________.\nWhich words correctly complete this sentence?",
      options: [
        "will not properly evaluate work the firm did earlier",
        "becomes too sympathetic to the client or too accepting of its work",
        "promotes the client's position so far that objectivity is compromised",
        "is deterred from acting objectively by pressure"
      ],
      answer: 1,
      wrong: { 0: "That is a self-review threat.", 2: "That is an advocacy threat.", 3: "That is an intimidation threat." },
      why: "Familiarity comes from closeness or long service: the accountant trusts the client too readily and challenges its work too little.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-10", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "The audit firm of Larchwyn Energy plc is asked to promote Larchwyn's new share issue to investors. Which threat does this mainly create?",
      options: ["Self-review", "Familiarity", "Advocacy", "Intimidation"],
      answer: 2,
      wrong: { 0: "The firm is not evaluating its own earlier work.", 1: "No long or close relationship is involved.", 3: "No pressure on the firm is described." },
      why: "Promoting a client's shares means taking its side in public, so the firm may lose objectivity: an advocacy threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-11", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Identifying a threat means the firm must decline or end the engagement.\n(2) A threat is judged by whether a reasonable and informed third party would think the principles are compromised.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: many threats can be reduced to an acceptable level.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is correct: it is the test the Code uses." },
      why: "Under the conceptual framework a threat is evaluated and, where needed, addressed; declining is only one option. The level of a threat is judged by the reasonable and informed third party test.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-12", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT create a self-review threat for the auditor?",
      options: [
        "Preparing the financial statements the firm audits",
        "Valuing an asset that is included in the audited figures",
        "Designing the payroll system that the firm audits",
        "The audit partner's wife holding shares in the client"
      ],
      answer: 3,
      wrong: { 0: "Auditing statements the firm prepared is checking its own work.", 1: "The firm would audit a figure it produced itself.", 2: "The firm would test controls in a system it designed." },
      why: "A spouse's shareholding gives a financial interest in the client, a self-interest threat. The other three all lead the firm to audit its own work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-13", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the threat it mainly creates.",
      rows: [
        "The firm acts for the client in a court case against a supplier",
        "The audit fee is linked to the profit the client reports",
        "The partner and the client's chief executive are close friends who holiday together"
      ],
      cols: ["Self-interest", "Advocacy", "Familiarity"],
      answer: [1, 0, 2],
      why: "Acting for the client in court takes its side (advocacy); a profit-linked fee gives a financial stake in the result (self-interest); a close friendship risks the partner being too accepting (familiarity).",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-14", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "Under the conceptual framework, once a threat to the fundamental principles has been identified, the accountant must next ________ it.\nWhich word correctly completes this sentence?",
      options: ["report", "evaluate", "disclose", "remove"],
      answer: 1,
      wrong: { 0: "There is no general duty to report every threat to ACCA.", 2: "Threats are not disclosed publicly as a step of the framework.", 3: "Removing the cause is one way to address a threat, but first its level is evaluated." },
      why: "The framework has three steps: identify threats, evaluate whether they are at an acceptable level, and address those that are not.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-15", o: "a4b", type: "mr", marks: 2, diff: 3,
      stem: "Rosalind Hythe, the audit engagement partner of Quarrowell Steel Co, learns that Quarrowell is threatening to sue her firm for negligence over last year's audit. Which TWO threats does the threatened claim create?",
      options: ["Self-interest", "Advocacy", "Familiarity", "Intimidation", "Self-review"],
      answer: [0, 3],
      wrong: { 1: "The firm is not promoting the client's position; the two are in dispute.", 2: "A legal dispute does not make the firm too sympathetic to the client.", 4: "The threat comes from the dispute, not from auditing work the firm prepared." },
      why: "Litigation, actual or threatened, sets the firm's interests against the client's (self-interest) and puts pressure on the team to avoid conflict (intimidation).",
      rev: ['solve', 'fact']
    },
    // a4c: safeguards
    {
      id: "a4c-01", o: "a4c", type: "mc", marks: 2, diff: 1,
      stem: "In the Code, safeguards are actions, individually or in combination, that ________.\nWhich words correctly complete this sentence?",
      options: [
        "remove every threat to the fundamental principles",
        "the client agrees to in the engagement letter",
        "effectively reduce threats to an acceptable level",
        "allow the firm to accept any engagement"
      ],
      answer: 2,
      wrong: { 0: "Safeguards reduce threats; they do not need to remove them completely.", 1: "Safeguards are taken by the firm; the client's agreement is not the test.", 3: "Some threats are so great that no safeguard allows the work." },
      why: "Safeguards are actions the accountant takes that effectively reduce threats to compliance with the fundamental principles to an acceptable level.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-02", o: "a4c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the ways the Code gives for addressing a threat that is not at an acceptable level?",
      options: [
        "Eliminating the circumstances that are creating the threat",
        "Applying safeguards to reduce the threat",
        "Declining or ending the engagement",
        "Getting the client's consent to ignore the threat"
      ],
      answer: 3,
      wrong: { 0: "Removing the cause, such as selling shares, is one of the three ways.", 1: "Applying safeguards is one of the three ways.", 2: "Declining or ending the work is the third way." },
      why: "A threat is addressed by eliminating its cause, applying safeguards or declining or ending the engagement. A client cannot consent away a threat to the firm's objectivity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-03", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Imogen Starke, a manager on the audit of Bellquay Marine Co, holds shares in Bellquay. What should the firm do?",
      options: [
        "Have a second partner review her audit work",
        "Have her sell the shares, or remove her from the audit team",
        "Disclose her holding in the audit report",
        "Ask Bellquay's audit committee to approve the holding in writing"
      ],
      answer: 1,
      wrong: { 0: "No safeguard can reduce the threat from a direct financial interest held by a team member.", 2: "Disclosure in the report does not remove the threat.", 3: "The client's approval cannot make the holding acceptable." },
      why: "A direct financial interest held by a team member creates a self-interest threat so significant that no safeguard works: the shares must be disposed of or she must leave the team.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-04", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "A client offers its audit firm a fee of $40,000 plus a bonus of $20,000 if the audit is finished without any modification of the opinion. How should the firm respond?",
      options: [
        "Accept, with a second partner reviewing the audit",
        "Accept, if the bonus is disclosed to the shareholders",
        "Accept, if the bonus is less than the basic fee",
        "Refuse the bonus: no safeguard is enough"
      ],
      answer: 3,
      wrong: { 0: "A review cannot reduce the self-interest threat of a contingent audit fee.", 1: "Disclosure does not make a contingent audit fee acceptable.", 2: "The size of the bonus does not matter: any fee contingent on the result is banned." },
      why: "A fee that depends on the outcome of the audit is a contingent fee. For an audit the self-interest threat is so great that the Code prohibits it outright.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-05", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "For the audit of a public interest entity, what is the longest time a key audit partner, such as the engagement partner, may serve before rotating off?",
      options: ["Three years", "Five years", "Seven years", "Ten years"],
      answer: 2,
      wrong: { 0: "Three years is the cooling-off period for an engagement quality reviewer, not the time-on.", 1: "Five years is the engagement partner's cooling-off period, not the time-on.", 3: "Ten years is longer than the Code allows." },
      why: "For a public interest entity the Code limits a key audit partner's time on the engagement to seven cumulative years, after which a cooling-off period follows.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-06", o: "a4c", type: "mr", marks: 2, diff: 2,
      stem: "The audit manager of Mortwynd Joinery Ltd, a private company that is not a public interest entity, has worked on the audit for nine years. Which TWO actions are appropriate safeguards against the familiarity threat?",
      options: [
        "Rotating a different manager onto the audit",
        "Raising the audit fee to reflect his experience",
        "Asking the client to confirm it has no concerns",
        "A review of his work by a partner not on the audit",
        "Telling him to spend less time with the client's staff"
      ],
      answer: [0, 3],
      wrong: { 1: "A higher fee does nothing to reduce familiarity.", 2: "The client's view does not reduce the threat to objectivity.", 4: "Vague guidance is not an effective safeguard; the relationship remains." },
      why: "For a client that is not a public interest entity there is no fixed rotation rule; the firm evaluates the threat and may rotate the senior person or have an independent partner review the work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-07", o: "a4c", type: "mr", marks: 2, diff: 3,
      stem: "Total fees from Ellerdane Freight plc, a listed audit client, have exceeded 15% of the audit firm's total fees for each of the last two years. Which TWO of the following actions does the current IESBA Code require?",
      options: [
        "Cut the audit work to bring the fee below 15%",
        "Disclose the fee level to Ellerdane's audit committee",
        "Resign immediately as Ellerdane's auditor",
        "Have an accountant outside the firm review the audit",
        "Stop all non-audit work for Ellerdane at once"
      ],
      answer: [1, 3],
      wrong: { 0: "Cutting work would harm audit quality and breach due care.", 2: "Resignation is not required now; the firm must stop being the auditor only if fees stay above 15% for five years in a row.", 4: "The Code does not require all non-audit work to stop; the threat is addressed by disclosure and an outside review." },
      why: "For a public interest entity, fees above 15% for two consecutive years require disclosure to those charged with governance and a pre-issuance review of the audit by a professional accountant who is not a member of the firm. The fee dependence is also disclosed publicly.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-08", o: "a4c", type: "num", marks: 2, diff: 2,
      stem: "Halsquire & Co's total fee income for the year is $4,000,000. From one listed client it earned an audit fee of $520,000 and tax advisory fees of $160,000. What percentage of the firm's total fees came from this client? Give your answer to one decimal place.",
      answer: { value: 17, dp: 1, unit: "%" },
      steps: [
        "Total fees from the client = $520,000 + $160,000 = $680,000.",
        "Share of firm's fees = $680,000 ÷ $4,000,000 x 100 = 17.0%."
      ],
      why: "Fee dependence is measured on total fees from the client, audit and non-audit together, against the firm's total fees. At 17.0% it is above the 15% level that matters for a public interest entity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-09", o: "a4c", type: "mc", marks: 2, diff: 1,
      stem: "A member of an audit team may accept a gift from an audit client only if its value is ________.\nWhich words correctly complete this sentence?",
      options: [
        "below the amount the firm's policy sets",
        "approved in advance by the client's board",
        "declared to the engagement partner",
        "trivial and inconsequential"
      ],
      answer: 3,
      wrong: { 0: "The test is not a fixed amount but how an informed third party would see it.", 1: "The client's approval does not make a gift acceptable.", 2: "Declaring a gift does not make a significant one acceptable." },
      why: "Gifts and hospitality from an audit client may be accepted only if a reasonable and informed third party would regard their value as trivial and inconsequential.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-10", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "The managing director of Ravensholt Co asks its audit firm to approve and authorise supplier payments while she is on leave for a month. How should the firm respond?",
      options: [
        "Agree, if a manager outside the audit team does it",
        "Agree, if the payments are reviewed after her return",
        "Decline: it is a management responsibility",
        "Agree, if the payments are below materiality"
      ],
      answer: 2,
      wrong: { 0: "Separate staff do not help: the firm itself would be taking management decisions.", 1: "A later review does not change the fact that the firm made the decisions.", 3: "The size of the payments does not make a management responsibility acceptable." },
      why: "Authorising transactions is a management responsibility. A firm must never assume management responsibilities for an audit client, and no safeguard can reduce the threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-11", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Lindqvist Bakery Ltd, a small private audit client that is not a public interest entity, asks its auditor to keep its routine bookkeeping records. Which safeguard is most appropriate?",
      options: [
        "Use separate staff, with the client making all decisions",
        "Have the audit team do the bookkeeping, so it knows the records well",
        "Charge the bookkeeping fee only if the audit is unmodified",
        "Ask the client's bank to approve the arrangement"
      ],
      answer: 0,
      wrong: { 1: "That would make the self-review threat worse, not reduce it.", 2: "That would create a banned contingent fee.", 3: "The bank's approval does nothing to reduce the threat." },
      why: "For a client that is not a public interest entity, routine bookkeeping is allowed if management takes all decisions and the work is done by staff outside the audit team, reducing the self-review threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-12", o: "a4c", type: "match", marks: 2, diff: 2,
      stem: "For an audit client that is not a public interest entity, is each of the following allowed, with safeguards where needed, or not allowed?",
      rows: [
        "Preparing the client's tax returns from its records",
        "An audit fee set as a share of the client's profit",
        "An audit partner serving as a non-executive director of the client",
        "Routine bookkeeping by a separate team, the client taking decisions"
      ],
      cols: ["Allowed", "Not allowed"],
      answer: [0, 1, 1, 0],
      why: "Tax return preparation and routine bookkeeping are allowed when management takes responsibility and safeguards are applied. A contingent audit fee and serving as a director of an audit client are prohibited.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-13", o: "a4c", type: "mc", marks: 2, diff: 3,
      stem: "Dorothea Quill is a sole practitioner, the only partner in her firm. Her husband has just been appointed finance director of Tamberlow Lane Co, one of her audit clients. What should she do?",
      options: [
        "Continue, with her husband not dealing with the audit",
        "Continue, but tell Tamberlow Lane's shareholders",
        "Arrange for an outside accountant to review the audit",
        "Resign as auditor of Tamberlow Lane"
      ],
      answer: 3,
      wrong: { 0: "A finance director is central to the records; keeping him away from the audit is not possible or enough.", 1: "Disclosure does not reduce a threat this significant.", 2: "A review cannot cure the threat when the partner herself is closely related to the finance director." },
      why: "An immediate family member in a post of significant influence over the financial statements requires the person to leave the engagement team. As the only partner, she cannot be replaced, so the firm must resign.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-14", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) For a public interest entity, a review by a second partner allows the firm to prepare the financial statements it audits.\n(2) For a client that is not a public interest entity, a review by a partner not on the audit is one safeguard against familiarity from long association.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: preparing accounts for a public interest audit client is prohibited.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is correct: an independent review is a recognised safeguard." },
      why: "Accounting and bookkeeping services for a public interest audit client are prohibited whatever safeguards are used. For other clients, an independent partner review can reduce a familiarity threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-15", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "A significant part of last year's audit fee from Brockwhistle Dairies Co is still unpaid as this year's audit nears completion. What would normally be expected?",
      options: [
        "The overdue fee is paid before the audit report is issued",
        "The overdue fee is added to this year's fee",
        "The overdue fee is written off so as to keep the client happy",
        "The overdue fee is disclosed in the audit report"
      ],
      answer: 0,
      wrong: { 1: "Rolling the debt forward makes the effective loan to the client larger.", 2: "Writing off a fee to keep the client is itself driven by self-interest.", 3: "The audit report is not the place for the firm's fee dispute." },
      why: "Significant overdue fees can act like a loan to the client. The Code expects them generally to be paid before the audit report for the next year is issued; otherwise the firm considers whether to continue.",
      rev: ['solve', 'fact']
    },
    // a4d: independence, conflicts and confidentiality
    {
      id: "a4d-01", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Independence in appearance means avoiding facts and circumstances so significant that a reasonable and informed third party would conclude ________.\nWhich words correctly complete this sentence?",
      options: [
        "the firm's fee is too high for the work",
        "the firm's integrity, objectivity or scepticism had been compromised",
        "the firm did not follow the instructions the client gave it on the audit",
        "the firm lacks the skills to do the audit"
      ],
      answer: 1,
      wrong: { 0: "Fee level is not the test of independence in appearance.", 2: "Auditors are not meant to follow the client's instructions on their opinion.", 3: "Lack of skill is a matter of competence, not independence." },
      why: "Independence in appearance is about how the firm is seen: it must avoid facts that would lead an informed outsider to doubt its integrity, objectivity or professional scepticism.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-02", o: "a4d", type: "match", marks: 2, diff: 2,
      stem: "Does each description below relate to independence of mind or independence in appearance?",
      rows: [
        "A state of mind that lets an opinion be given free of compromising influences",
        "Avoiding circumstances an informed outsider would see as compromising",
        "A partner unaffected in fact by a friendship may still fail this test",
        "Actually applying objectivity and scepticism in the work"
      ],
      cols: ["Independence of mind", "Independence in appearance"],
      answer: [0, 1, 1, 0],
      why: "Independence of mind is the auditor's actual state of mind. Independence in appearance is how an informed third party would see the facts, which a visible friendship can fail even if judgement is in fact unaffected.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-03", o: "a4d", type: "mr", marks: 2, diff: 2,
      stem: "Thackeray Bligh LLP audits Corriemoor Water Co and is asked to audit its direct competitor, Glenarrow Springs Co. Which TWO safeguards would help manage the conflict of interest?",
      options: [
        "Charging each client a lower fee",
        "Telling both clients and obtaining their consent",
        "Sharing findings between the two teams to improve quality",
        "Using separate engagement teams with information barriers",
        "Relying on the clients' own confidentiality policies"
      ],
      answer: [1, 3],
      wrong: { 0: "Fees do not affect the conflict.", 2: "Sharing information between teams would breach confidentiality.", 4: "The clients' policies do not protect information inside the firm." },
      why: "Where the firm acts for clients whose interests may conflict, it tells both and obtains consent, and keeps their information apart with separate teams and information barriers.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-04", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "A firm has identified a conflict of interest between two clients. One client refuses consent and the firm judges that no safeguard can reduce the threat to an acceptable level. What should the firm do?",
      options: [
        "Decline or end one of the engagements",
        "Continue, recording the reasons on file",
        "Continue, using a more senior partner",
        "Ask ACCA to decide which client to keep"
      ],
      answer: 0,
      wrong: { 1: "Recording reasons does not reduce an unacceptable threat.", 2: "A more senior partner does not remove the conflict itself.", 3: "The decision is the firm's own; ACCA does not choose clients for it." },
      why: "When a conflict of interest cannot be reduced to an acceptable level, the firm must decline or end the engagement that creates it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-05", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "During the audit of Strathlowan Logistics Co, an audit manager comes to suspect that the managing director is laundering money through the company. What should the manager do?",
      options: [
        "Ask the managing director to explain before acting",
        "Report it through the firm to the authorities",
        "Keep the matter confidential unless the client consents to disclosure",
        "Mention the suspicion in the audit report"
      ],
      answer: 1,
      wrong: { 0: "Raising it with the suspect risks tipping off, which is an offence.", 2: "The law requires the report; client consent is not needed and must not be sought.", 3: "The audit report is not the route for reporting a suspicion of money laundering." },
      why: "Reporting suspected money laundering is a legal duty that overrides confidentiality. It is made through the firm's reporting officer to the authorities, and the client must not be tipped off.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-06", o: "a4d", type: "match", marks: 2, diff: 3,
      stem: "For each request for client information, is disclosure required by law, permitted under a professional right or duty, or not permitted?",
      rows: [
        "A court orders the firm to produce a client's working papers",
        "ACCA's monitoring team asks to inspect the audit file in a quality review",
        "A bank thinking of lending to the client asks about its cash problems; the client has not agreed",
        "The firm needs the papers to defend itself against a negligence claim"
      ],
      cols: ["Required by law", "Professional right or duty", "Not permitted"],
      answer: [0, 1, 2, 1],
      why: "A court order is a legal duty. A professional body's quality review and defending the firm in legal proceedings are professional rights or duties. Telling a lender without the client's consent breaches confidentiality.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-07", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following allows an auditor to give a client's information to a third party without any legal or professional duty to do so?",
      options: [
        "The third party pays a fee for it",
        "The information is more than a year old and no longer sensitive",
        "The client has given authority for the disclosure",
        "The third party is another audit firm"
      ],
      answer: 2,
      wrong: { 0: "Payment never authorises disclosure.", 1: "Confidentiality does not lapse with time.", 3: "Another firm has no right to the information without authority or a duty." },
      why: "Confidential information may be disclosed when the client has authorised it, or when there is a legal or professional right or duty to disclose.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-08", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Mirela Okafor's firm audits Hartquill Paper Co. Mirela has begun talks with Hartquill about becoming its financial controller. What should she do?",
      options: [
        "Finish this year's audit first and then tell the firm about the talks",
        "Tell the firm, which should remove her from the audit team",
        "Carry on, as no offer has yet been made",
        "Tell Hartquill's shareholders about the talks"
      ],
      answer: 1,
      wrong: { 0: "Staying on the team during the talks creates a self-interest threat.", 2: "The threat arises from the negotiations themselves, before any offer.", 3: "The firm, not the shareholders, must be told so it can act." },
      why: "A team member negotiating employment with the audit client has a self-interest threat. The firm must require such members to tell it, and remove them from the team; it may review their work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-09", o: "a4d", type: "mr", marks: 2, diff: 2,
      stem: "An audit firm acts for two clients bidding for the same contract. Which TWO measures are information barriers?",
      options: [
        "Keeping the two clients' files in separate, access-restricted systems",
        "Holding joint team meetings to share progress",
        "Staff signing undertakings not to discuss the other client",
        "Appointing one partner to lead both engagements",
        "Charging both clients the same fee"
      ],
      answer: [0, 2],
      wrong: { 1: "Joint meetings would let information pass between the teams.", 3: "One partner leading both defeats the separation.", 4: "Fees have no effect on the flow of information." },
      why: "Information barriers keep each client's information away from the other team: restricted files and systems, physical separation and confidentiality undertakings.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-10", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Darrowind Mills Co, an audit client, asks its auditor to lend it an accountant for three weeks while its own is ill. On which basis may the firm agree?",
      options: [
        "The accountant also audits the work she does there",
        "The accountant takes over the finance director's decisions",
        "The loan lasts for as long as the client needs",
        "It is short, with no management decisions"
      ],
      answer: 3,
      wrong: { 0: "Auditing her own work would create a self-review threat.", 1: "Taking management decisions is never allowed for an audit client.", 2: "Loans of staff must be for a short period only." },
      why: "A loan of staff to an audit client is allowed only for a short period, where the person takes no management responsibilities and the client directs and supervises the work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-11", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "A partner of an audit firm is invited to join the board of Quillmont Foods Co, an audit client, as a non-executive director. What does the Code say?",
      options: [
        "It is allowed if the partner is not on the audit team",
        "It is allowed for a non-executive role only",
        "It is not allowed for any partner",
        "It is allowed if Quillmont's shareholders approve"
      ],
      answer: 2,
      wrong: { 0: "The bar applies to any partner or employee of the firm.", 1: "The bar covers non-executive as well as executive directors.", 3: "Shareholder approval cannot make the role acceptable." },
      why: "Serving as a director or officer of an audit client creates threats so significant that no safeguard can reduce them, so the Code prohibits it for any partner or employee of the firm.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-12", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) A firm must not use information from one client to help another, even if the first client is not named.\n(2) A firm may disclose confidential information when needed to protect its professional interests in legal proceedings.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: defending the firm in legal proceedings is a professional right to disclose.", 1: "Statement 1 is also correct: information may not be used for another's advantage, named or not.", 3: "Both statements are correct." },
      why: "Confidentiality bars using information for the advantage of others, whether or not the source is named. Defending the firm's interests in legal proceedings is a recognised right to disclose.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-13", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "In which of the following situations is an auditor NOT entitled to disclose confidential client information?",
      options: [
        "A court has ordered the information to be produced for a hearing",
        "The client has given written consent",
        "ACCA is investigating a complaint about the audit",
        "A journalist asks about a rumoured fraud at the client"
      ],
      answer: 3,
      wrong: { 0: "A court order creates a legal duty to disclose.", 1: "Client consent authorises disclosure.", 2: "Responding to an inquiry by the professional body is a professional duty." },
      why: "A journalist's request gives no authority, legal duty or professional right to disclose. The other three are recognised grounds for disclosure.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-14", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Fergus Allard, an audit manager, takes a mortgage from Norrowby Bank plc, an audit client, on the bank's normal lending terms. Which statement is correct?",
      options: [
        "It is allowed, as it is on normal terms",
        "It is not allowed, as any loan from an audit client is banned",
        "It is allowed only if Fergus leaves the audit team",
        "It is allowed only if the loan is below materiality"
      ],
      answer: 0,
      wrong: { 1: "Loans from a bank client under its normal procedures and terms are an exception.", 2: "On normal terms, the loan does not require him to leave the team.", 3: "The test is normal lending terms, not the size of the loan against materiality." },
      why: "A loan from an audit client that is a bank, made under normal lending procedures, terms and conditions, does not create an unacceptable threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-15", o: "a4d", type: "mc", marks: 2, diff: 3,
      stem: "Wavendry Stone LLP is invited to form a joint venture with Brightwhistle Homes Co, an audit client, to develop a housing site. The venture would be material to both. What does the Code require?",
      options: [
        "It is allowed if separate partners run the venture",
        "It is allowed if Brightwhistle's audit committee agrees",
        "It is not allowed",
        "It is allowed if the venture is on commercial terms"
      ],
      answer: 2,
      wrong: { 0: "Separate partners do not reduce the firm's own financial stake.", 1: "The client's agreement cannot make the relationship acceptable.", 3: "Commercial terms do not cure a material close business relationship." },
      why: "A close business relationship with an audit client creates self-interest and intimidation threats. It is prohibited unless any financial interest is immaterial and the relationship insignificant to both.",
      rev: ['solve', 'fact']
    },
    // a4e: dealing with a breach
    {
      id: "a4e-01", o: "a4e", type: "mc", marks: 2, diff: 1,
      stem: "When an audit firm finds that an independence requirement has been breached, what must it do first?",
      options: [
        "Resign as auditor immediately",
        "End the interest that caused it",
        "Report the breach to the client's shareholders",
        "Re-perform the whole audit with a new team"
      ],
      answer: 1,
      wrong: { 0: "Resignation follows only if the breach cannot be addressed.", 2: "The firm discusses it with those charged with governance, not the shareholders.", 3: "Re-performing work may be needed later, depending on the evaluation." },
      why: "The firm first ends, suspends or eliminates the cause, then evaluates the breach and decides whether action can deal with its consequences.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-02", o: "a4e", type: "mr", marks: 2, diff: 2,
      stem: "After a breach of independence on an audit, which TWO of the following must the firm do?",
      options: [
        "Keep the breach confidential if it is minor",
        "Evaluate the significance of the breach",
        "Resign in every case",
        "Discuss the breach promptly with those charged with governance",
        "Describe the breach in the audit report"
      ],
      answer: [1, 3],
      wrong: { 0: "All breaches are discussed with those charged with governance, whatever their size.", 2: "The firm continues if the breach can be satisfactorily addressed.", 4: "The audit report is not where breaches are reported." },
      why: "The firm evaluates the breach's significance and its effect on objectivity, and discusses it promptly with those charged with governance, then confirms in writing.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-03", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "A firm concludes that no action can satisfactorily address the consequences of a serious breach of independence on an audit. What should it do?",
      options: [
        "Continue and qualify the audit opinion",
        "Continue, with an extra engagement quality review",
        "End the audit engagement, where the law allows",
        "Ask the client to agree to ignore the breach"
      ],
      answer: 2,
      wrong: { 0: "A qualified opinion is about the financial statements, not the auditor's independence.", 1: "An extra review cannot help when the firm has concluded nothing can address the breach.", 3: "The client cannot consent away the firm's lack of independence." },
      why: "If the consequences of a breach cannot be satisfactorily addressed, the firm takes the steps needed to end the audit engagement, in line with any law or regulation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-04", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "After discussing a breach of independence with those charged with governance, the firm must confirm the matters discussed ________.\nWhich words correctly complete this sentence?",
      options: ["in the audit report", "in writing", "at the general meeting", "to the tax authority"],
      answer: 1,
      wrong: { 0: "The audit report is not used to report independence breaches.", 2: "The confirmation goes to those charged with governance, not to a general meeting.", 3: "The tax authority has no role in independence breaches." },
      why: "The firm communicates in writing with those charged with governance: the breach, its significance, the action taken and why it deals with the consequences, and seeks their agreement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-05", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Lorcan Pryde & Co finds that Elspeth Dunmore, a senior on the audit of Wrayburn Motors Co, bought shares in Wrayburn three months ago against the firm's policy. Which response is most appropriate?",
      options: [
        "No action, since she bought only a few shares",
        "Resign as Wrayburn's auditor at once",
        "Let her keep the shares and stay on the team, with a partner review",
        "She sells the shares or leaves the team, and her work is reviewed"
      ],
      answer: 3,
      wrong: { 0: "A direct financial interest of a team member is a breach whatever its size.", 1: "Resignation is needed only if the breach cannot be addressed.", 2: "A review cannot make a direct financial interest of a team member acceptable." },
      why: "The firm ends the breach by having her dispose of the shares or leave the team, evaluates its significance, deals with the affected work and discusses it with those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-06", o: "a4e", type: "mr", marks: 2, diff: 3,
      stem: "When evaluating the significance of a breach of independence, which TWO of the following should the firm consider?",
      options: [
        "How long the breach lasted",
        "The size of the audit fee",
        "Whether the client's share price has fallen",
        "The role of the person who caused the breach",
        "How busy the firm is this month"
      ],
      answer: [0, 3],
      wrong: { 1: "The fee does not affect how serious the breach is for objectivity.", 2: "The share price is irrelevant to the breach.", 4: "The firm's workload does not change the significance of the breach." },
      why: "Significance depends on matters such as the nature and duration of the breach, whether the person was on the team and their role, how much work they did, and any earlier breaches.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-07", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Which action could help deal with the consequences of a breach caused by an audit team member who held client shares?",
      options: [
        "Having that member's work re-performed",
        "Raising the audit fee to pay for the breach",
        "Asking the client to sign a waiver",
        "Moving the audit to a later year end"
      ],
      answer: 0,
      wrong: { 1: "A higher fee does nothing for objectivity.", 2: "A client waiver cannot cure the firm's breach.", 3: "Changing the year end does not deal with the affected work." },
      why: "Reviewing or re-performing work done by the person who caused the breach is a recognised action to address its consequences, along with removing that person.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-08", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Those charged with governance of an audit client do not agree that the firm's action satisfactorily deals with a breach of independence. What should the firm do?",
      options: [
        "Take the steps needed to end the audit engagement",
        "Carry on, as the firm's own view on the matter prevails",
        "Ask the shareholders to vote on the matter",
        "Issue the audit report early"
      ],
      answer: 0,
      wrong: { 1: "The Code requires their agreement; without it the firm cannot continue.", 2: "The Code does not provide for a shareholder vote.", 3: "Rushing the report does not deal with the breach." },
      why: "If those charged with governance do not concur that the action addresses the consequences of the breach, the firm must take the steps needed to end the audit engagement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-09", o: "a4e", type: "mc", marks: 2, diff: 1,
      stem: "Hamish Corrie, an audit assistant, notices that his manager has accepted an expensive holiday from a client. What should Hamish do first?",
      options: [
        "Tell the client's audit committee",
        "Report the manager to the police",
        "Raise it with the ethics partner",
        "Say nothing, as it is the manager's own business"
      ],
      answer: 2,
      wrong: { 0: "The matter should first be raised inside the firm.", 1: "Accepting hospitality is an ethics matter, not normally a crime.", 3: "An unacceptable gift threatens the audit and must not be ignored." },
      why: "Individuals who find a possible breach raise it inside the firm, for example with the engagement or ethics partner, so the firm can evaluate and address it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-10", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) A breach of independence always forces the firm to resign.\n(2) Once the cause of the breach is removed, the firm need not tell those charged with governance.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: the firm may continue if the breach is satisfactorily addressed.", 1: "Statement 2 is false: every breach is discussed with those charged with governance.", 2: "Both statements are false." },
      why: "Resignation is needed only if the breach cannot be addressed. Removing the cause is only the first step: the firm still evaluates the breach and discusses it promptly with those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-11", o: "a4e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about a breach of independence true or false?",
      rows: [
        "The firm documents the breach, the action taken and the discussions held",
        "A breach that was inadvertent needs no action",
        "The firm must obtain the agreement of those charged with governance that its action addresses the consequences of the breach",
        "The firm may continue once the cause is removed, without evaluating the breach"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The firm records the breach and its handling and needs the agreement of those charged with governance. An inadvertent breach still needs action, and the breach must be evaluated even after its cause is removed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-12", o: "a4e", type: "mc", marks: 2, diff: 1,
      stem: "Which body can take disciplinary action against an ACCA member who breaches the Code of Ethics and Conduct?",
      options: ["ACCA", "The audit client", "The International Federation of Accountants", "The member's bank"],
      answer: 0,
      wrong: { 1: "A client may sue for loss but cannot discipline the member.", 2: "IFAC sets standards through IESBA but does not discipline ACCA members.", 3: "A bank has no disciplinary role." },
      why: "ACCA enforces its own Code: it can investigate members and apply sanctions such as reprimands, fines or exclusion from membership.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-13", o: "a4e", type: "mc", marks: 2, diff: 3,
      stem: "Lorrimer Grange & Co finds that the engagement partner of a listed client held shares in it throughout the audit, which is complete but not yet signed. Why is this breach likely to be especially hard to address?",
      options: [
        "The report has not yet been signed",
        "Shares in a listed company cannot be sold quickly",
        "The partner made the key judgements",
        "Any breach on a listed client ends the engagement"
      ],
      answer: 2,
      wrong: { 0: "An unsigned report makes action easier, not harder: work can still be redone.", 1: "Listed shares can usually be sold at once; selling is not the difficulty.", 3: "No breach ends an engagement automatically; the firm first evaluates whether it can be addressed." },
      why: "The engagement partner directs the audit and makes its key judgements, so a financial interest held throughout affects the whole engagement. Reviewing or re-performing one area cannot easily address that, so ending the engagement becomes likely.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-14", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "When a firm discusses a breach of independence with those charged with governance, which of the following must it cover?",
      options: [
        "The fees earned from the client since the breach",
        "The breach, its significance and the action",
        "The name of the shareholder who reported it",
        "The partners' views on the client's directors"
      ],
      answer: 1,
      wrong: { 0: "Fees are not part of the required communication on a breach.", 2: "Breaches are found by the firm; no shareholder report is involved.", 3: "Views on directors are not part of the communication." },
      why: "The firm explains the breach and its significance, the action taken or proposed, and why that action satisfactorily addresses the consequences so that the firm can still issue its report.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-16",
      o: "a4b",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "Tessa Varley has been the audit manager on Harrowdene Foods Co for two years. Harrowdene has just appointed her sister, Leila, as its financial controller, responsible for the accounting records and for preparing the draft financial statements. Tessa holds no shares in Harrowdene, and no one has disputed the audit or its fee. Which threat does Leila's appointment mainly create?",
      options: [
        "Familiarity, as a close relative holds a key post at the client",
        "Self-review, as Tessa would be auditing records she prepared herself",
        "Advocacy, as Tessa would be promoting Harrowdene's position to others",
        "Intimidation, as Harrowdene is pressing the firm over the audit or fee"
      ],
      answer: 0,
      wrong: {
        1: "Leila, not Tessa, prepares the records; self-review needs the firm to evaluate its own earlier work.",
        2: "Nothing asks Tessa to act for Harrowdene or promote it, as in a dispute or a share issue.",
        3: "No pressure is described: there is no dispute and no threat over the fee."
      },
      why: "A close family member in a post that influences the financial statements may make Tessa too sympathetic to, or too accepting of, her sister's work: a familiarity threat. The usual response is to remove Tessa from the audit team.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a4-01", area: "a", o: ["a4b", "a4c", "a4d"],
      scenario: "Aldwinch Prentice LLP is planning the audit of Morrow Peake plc, a listed retailer, for the year ended 31 March 20X6. Total fees from Morrow Peake, for audit and tax work, were 16% of the firm's fees last year and are expected to be 17% this year. The engagement partner, Bernard Calloway, has been engagement partner for each of the last seven years' audits; this would be his eighth. Morrow Peake's finance director has asked the firm to value a brand it bought this year, which will be a material intangible asset, and to help recruit a new financial controller by drawing up a shortlist and choosing the successful candidate. At the end of the last audit, Morrow Peake gave each team member a $50 store voucher. Separately, one of the firm's other clients, Sallowfield Retail Co, has asked the firm to advise on a bid for a chain of shops that Morrow Peake also wants to buy.",
      items: [
        {
          id: "mtq-a4-01-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following actions does the current IESBA Code require of Aldwinch Prentice because of the level of fees from Morrow Peake?",
          options: [
            "Disclose the fee level to Morrow Peake's audit committee",
            "Reduce the audit fee to below 15% of the firm's fees",
            "Have an accountant outside the firm review the audit",
            "Stop all tax work for Morrow Peake immediately",
            "Resign before the next audit"
          ],
          answer: [0, 2],
          wrong: { 1: "Cutting the fee could harm audit quality; the Code requires disclosure and a review.", 3: "Stopping tax work is not what the Code requires at this level.", 4: "Resignation is not required after two years above 15%; the firm must stop being the auditor only if fees stay above 15% for five years in a row." },
          why: "For a public interest entity whose fees exceed 15% of the firm's total for two consecutive years, the firm discloses this to those charged with governance and has a professional accountant outside the firm do a pre-issuance review of the audit. The fee dependence is also disclosed publicly.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Under the current IESBA Code, what should happen about Bernard Calloway's role as engagement partner?",
          options: [
            "He may continue indefinitely with an independent partner review",
            "He must rotate off now and not return for five years",
            "He must rotate off now but may return after two years",
            "He may serve three more years if the audit committee agrees"
          ],
          answer: 1,
          wrong: { 0: "For a public interest entity the time-on limit cannot be replaced by a review.", 2: "Two years is the cooling-off for other key audit partners, not the engagement partner.", 3: "The audit committee cannot extend the time-on beyond seven years in this way." },
          why: "For a public interest entity a key audit partner may serve seven years. Under the current IESBA Code the engagement partner must then cool off for five consecutive years.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-3", type: "mc", marks: 2, diff: 3,
          stem: "How should Aldwinch Prentice respond to the request to value the brand?",
          options: [
            "Accept, using a separate valuation team",
            "Accept, if Morrow Peake's directors approve the value",
            "Decline: it creates a self-review threat",
            "Accept, if the fee is not contingent on the value"
          ],
          answer: 2,
          wrong: { 0: "For a public interest entity, a service that creates a self-review threat is prohibited whatever the team.", 1: "Director approval does not remove the firm's self-review threat.", 3: "A fixed fee does not remove the self-review threat." },
          why: "A material valuation that the firm would then audit creates a self-review threat. For a public interest entity the Code prohibits non-assurance services that create a self-review threat.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the scenario true or false?",
          rows: [
            "Choosing the new financial controller would be a management responsibility",
            "The firm may draw up the shortlist and make the final choice if paid separately",
            "A gift is acceptable if every team member receives the same value",
            "Gifts must be judged by how an informed third party would see them"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1, 0],
          why: "Deciding whom to hire is a management decision the firm must not take. A separate fee does not change that. Gifts are judged by whether an informed third party would see their value as trivial and inconsequential, not by whether they are shared equally.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What should Aldwinch Prentice do about Sallowfield Retail Co's request?",
          options: [
            "Act for Sallowfield, as the two engagements are different services",
            "Act only with both clients' consent and barriers",
            "Act for Sallowfield and share relevant audit knowledge to help the bid",
            "Act for Sallowfield without telling Morrow Peake"
          ],
          answer: 1,
          wrong: { 0: "Different services do not remove the clash of interests over the same purchase.", 2: "Using Morrow Peake's information for Sallowfield would breach confidentiality.", 3: "Both clients must be told of the conflict." },
          why: "The two clients want the same purchase: a conflict of interest. The firm may act only if both are told and consent and its information is kept apart; otherwise it declines.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-a4-02",
      area: "a",
      o: ["a4b", "a4c", "a2b"],
      scenario: "Larkspur & Venn is the external auditor of Breckmoor Co, a listed manufacturer of farm machinery, and you are the audit manager. Breckmoor's fees make up 6% of the firm's total fee income. While planning the audit for the year ending 30 September 20X7, you note the following matters.\n\n(1) The engagement partner, Huw Talbot, has led the audit for seven years. Breckmoor's finance director has asked that he stay on for one more year because 'he understands the business'.\n\n(2) The finance director, Carys Oduya, has told the audit senior that Breckmoor's main supplier, Penwith Co, is also an audit client of Larkspur & Venn. She has asked the senior to find out whether Penwith's audit team has any doubts about Penwith's going concern, and said that this year's audit fee will be 'reconsidered' if the firm cannot help.\n\n(3) Breckmoor has asked Larkspur & Venn to value its brands, which are material, so that they can be included in this year's financial statements.\n\n(4) Last year's audit fee of $86,000 has not been paid. Breckmoor has said it will pay once this year's auditor's report has been signed.\n\nThe board is unhappy with the firm's proposed fee for this year, and some directors have suggested that the shareholders be asked to remove Larkspur & Venn before its term of office ends.",
      items: [
        {
          id: "mtq-a4-02-1",
          type: "match",
          marks: 2,
          diff: 1,
          stem: "What is the main threat to objectivity created by each of matters (1), (3) and (4)?",
          rows: [
            "Matter (1): the partner's seven years on the audit",
            "Matter (3): valuing the brands",
            "Matter (4): last year's unpaid fee"
          ],
          cols: ["Familiarity", "Self-review", "Self-interest"],
          answer: [0, 1, 2],
          why: "A long association makes the partner too close to the client (familiarity); the firm would audit a valuation it made (self-review); an unpaid fee acts like a loan, so the firm has an interest in the client (self-interest).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-02-2",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Which of the following best describes the ethical issue raised by matter (2)?",
          options: [
            "Advocacy, as the firm is asked to support Breckmoor against Penwith",
            "Confidentiality, with an intimidation threat in the remark on the fee",
            "Self-review, as the firm would be relying on its own audit work on Penwith",
            "Familiarity, as the firm knows both companies and their directors"
          ],
          answer: 1,
          wrong: {
            0: "Advocacy is promoting the client's position, as in a dispute; being asked for information about another client is not that.",
            2: "Self-review needs the firm to evaluate its own earlier work in Breckmoor's statements; nothing here does.",
            3: "Nothing in the matter shows a long or close relationship."
          },
          why: "What the firm learns on Penwith's audit is confidential and cannot be passed to Breckmoor. Linking the fee to the firm's help is pressure: an intimidation threat.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-02-3",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Consider these statements about matter (1).\n(1) Huw Talbot must be rotated off the audit now.\n(2) Huw Talbot may serve one more year because the finance director has asked for it.\n(3) Huw Talbot may not return as engagement partner on Breckmoor for five years.\n(4) Huw Talbot may act as engagement quality reviewer on Breckmoor next year.\nWhich of the statements are correct?",
          options: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "3 and 4 only"],
          answer: 1,
          wrong: {
            0: "A client's wish for continuity is not a ground to extend the seven-year limit for a listed entity.",
            2: "Statement 2 is wrong: the limit is not extended because the client asks.",
            3: "During the cooling-off period the partner may not be the engagement quality reviewer or influence the audit."
          },
          why: "Breckmoor is listed, so it is a public interest entity: a key audit partner serves at most seven years, and the engagement partner then cools off for five years, taking no part in the audit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-02-4",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Which is the most appropriate action for Larkspur & Venn in response to matter (4)?",
          options: [
            "Resign from the audit at once, as the fee is overdue",
            "Accept Breckmoor's plan, as its fees are under 15% of the firm's income",
            "Require last year's fee to be paid before this year's report is signed",
            "Reduce this year's fee so that the total owed stays the same"
          ],
          answer: 2,
          wrong: {
            0: "Resigning is the last resort; the threat can be dealt with by requiring payment first.",
            1: "The 15% test is about fee dependence, not overdue fees; an unpaid fee is a self-interest threat whatever its size.",
            3: "Cutting the fee does not remove the debt and may itself affect the quality of the work."
          },
          why: "A significant overdue fee acts like a loan to the client. The usual safeguard is an action: the fee must be paid before the next auditor's report is issued.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-02-5",
          type: "mr",
          marks: 2,
          diff: 1,
          stem: "If a resolution to remove Larkspur & Venn is put to Breckmoor's shareholders, which TWO of the following rights does the firm have?",
          options: [
            "To block the resolution while any fee is unpaid",
            "To make written representations to be sent to the shareholders",
            "To insist on staying in office until its term ends",
            "To attend and speak at the meeting where removal is proposed"
          ],
          answer: [1, 3],
          wrong: { "0": "An auditor cannot block its removal; unpaid fees give it no such right.", "2": "Shareholders may remove an auditor before its term ends by ordinary resolution." },
          why: "An auditor facing removal may have written representations circulated to the members and may attend and speak at the meeting, so the shareholders hear its side.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-a4-01", area: "a", o: ["a4b", "a4c", "a4d", "a4e"],
      scenario: "You are an audit manager at Ferrand Hollister & Co, a firm of Chartered Certified Accountants. The firm has audited Quennick Medical plc, a listed maker of hospital equipment, for six years, and you are planning the audit for the year ending 30 September 20X6. You have gathered the following matters.\n(1) Fees from Quennick Medical, for audit, tax and advisory work, were 15.8% of the firm's total fees last year and are expected to be 16.5% this year.\n(2) Quennick Medical has asked the firm to design and put in place a new inventory costing system, which will produce the inventory figure in the financial statements. Inventory is material.\n(3) Petra Lindell, an audit senior who has worked on the audit for three years, told you last week that her brother has just been appointed Quennick Medical's head of financial reporting.\n(4) As a thank-you for last year's audit, Quennick Medical's chief executive has invited the whole audit team and their partners to spend a weekend at a luxury hotel, at the company's expense.\n(5) Quennick Medical is in a dispute with the tax authority over a large tax deduction. The finance director has asked the firm to represent the company at the tax tribunal hearing next spring.\n(6) Last year's audit fee of $180,000 has not been paid. The finance director has said it will be paid 'once this year's audit is signed off'.\n(7) The chief executive has told the engagement partner that if the audit 'causes trouble' over the valuation of a new product line, the company will put the audit out to tender next year.\nTwo further matters have arisen. Quennick Medical's main lender, Carraway Bank, has telephoned the audit partner to ask whether the firm has any concerns about the company's cash flow, as it is reviewing Quennick Medical's loan. And a routine check by the firm's ethics partner has found that Tobias Wren, an audit assistant on last year's audit, bought shares in Quennick Medical in the middle of that audit and still holds them; he worked on the audit of trade payables. Last year's auditor's report has been issued, and Tobias has been assigned to this year's audit team as an assistant again.",
      items: [
        {
          id: "cr-a4-01-1", type: "write", marks: 12, diff: 2,
          stem: "Identify and explain SIX ethical threats to Ferrand Hollister & Co's independence in matters (1) to (7) and, for each threat, recommend a safeguard to reduce it to an acceptable level.",
          guide: [
            { p: "Fees (1): over 15% of the firm's fees from a listed client for two years in a row; the firm depends on Quennick Medical: self-interest and intimidation threat.", m: 1 },
            { p: "Fees safeguard: tell Quennick Medical's audit committee of the fee level, and have an accountant outside the firm carry out a pre-issuance review of this year's audit; the fee dependence is also disclosed publicly.", m: 1 },
            { p: "Inventory system (2): the firm would audit an inventory figure produced by a system it designed: a self-review threat.", m: 1 },
            { p: "Inventory system safeguard: Quennick Medical is a listed (public interest) entity, so a service creating a self-review threat on material figures is prohibited: decline the system work.", m: 1 },
            { p: "Petra (3): her brother holds a key post over the financial statements, so she may be too trusting of his work or reluctant to challenge it: familiarity (and self-interest) threat.", m: 1 },
            { p: "Petra safeguard: remove her from the audit team, and have her work on areas her brother is responsible for reviewed.", m: 1 },
            { p: "Hotel weekend (4): a valuable gift that is not trivial and inconsequential; the team may feel obliged to the client: self-interest and familiarity threat.", m: 1 },
            { p: "Hotel safeguard: decline the invitation, as gifts may be accepted only if trivial and inconsequential; remind staff of the firm's policy.", m: 1 },
            { p: "Tax tribunal (5): representing the client in a dispute means promoting its position, and the deduction may be material to the tax figure the firm audits: advocacy (and self-review) threat.", m: 1 },
            { p: "Tribunal safeguard: decline to represent Quennick Medical at the tribunal (for a listed client the outcome is likely to be material); it should use another adviser.", m: 1 },
            { p: "Overdue fee (6): $180,000 unpaid acts like a loan to the client; the firm may avoid a critical opinion in case it is not paid: self-interest threat.", m: 1 },
            { p: "Overdue fee safeguard: require payment before this year's audit report is signed; if it is not paid, consider whether to continue, and have an independent partner review the work.", m: 1 },
            { p: "Tender threat (7): the chief executive is pressuring the partner to accept the product line valuation: intimidation threat.", m: 1 },
            { p: "Tender safeguard: tell the audit committee about the pressure, have an independent partner (engagement quality reviewer) review the valuation work; resign if pressure continues.", m: 1 }
          ],
          model: "Fee dependence. Fees from Quennick Medical, a listed company, were 15.8% of the firm's total fees last year and are expected to be 16.5% this year. The firm may become so reliant on this income that it is reluctant to issue a critical opinion or lose the client, a self-interest and intimidation threat. Because the fees exceed 15% for two consecutive years for a public interest entity, the firm should disclose this to Quennick Medical's audit committee and arrange for an accountant outside the firm to review the audit before the report is issued (a pre-issuance review); under the current IESBA Code the fee dependence is also disclosed publicly.\n\nInventory costing system. Designing and installing the system that produces the material inventory figure means the audit team would be testing a figure generated by the firm's own work, a self-review threat. Quennick Medical is a public interest entity, and the Code prohibits non-assurance services that create a self-review threat for such a client, so the firm should decline the system work.\n\nPetra Lindell's brother. Her brother is now head of financial reporting, a post with significant influence over the financial statements. Petra may be too willing to accept his work or reluctant to challenge him, a familiarity threat, and she may have a personal interest in the outcome. She should be removed from the audit team, and the work she did in areas her brother controls should be reviewed by another senior.\n\nHotel weekend. A weekend at a luxury hotel for the team and their partners is not trivial and inconsequential. Accepting it could leave the team feeling obliged to the chief executive, a self-interest and familiarity threat. The invitation should be declined, and staff should be reminded that gifts and hospitality may be accepted only if trivial and inconsequential.\n\nTax tribunal. Representing Quennick Medical before the tribunal means arguing the company's case, an advocacy threat, and the firm would later audit the tax balance that depends on the outcome, a self-review threat. As the deduction is large and the client is listed, the firm should decline this work and suggest Quennick Medical uses another adviser.\n\nOverdue fees. The unpaid $180,000 is in effect a loan to the client. The firm may be unwilling to raise problems for fear of never being paid, a self-interest threat. The firm should require the fee to be paid before this year's audit report is signed; if it is not, the partner should consider whether the firm can continue, and an independent partner should review the audit.\n\nThreat to put the audit out to tender. The chief executive's remark is an attempt to pressure the partner over the product line valuation, an intimidation threat. The partner should report the pressure to the audit committee, and an engagement quality reviewer should review the valuation work. If the pressure continues, the firm should consider resigning.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-a4-01-2", type: "write", marks: 4, diff: 2,
          stem: "Explain how the audit partner should respond to Carraway Bank's request, and describe the situations in which an auditor may disclose confidential client information.",
          guide: [
            { p: "The partner should not answer the bank: information gained in the audit is confidential, and the bank has no authority or right to it.", m: 1 },
            { p: "The partner may tell the bank only with Quennick Medical's authority (consent), for example by asking the client and confirming in writing what may be said.", m: 1 },
            { p: "Disclosure is allowed where the client has given authority.", m: 1 },
            { p: "Disclosure is required by law, for example a court order or reporting suspected money laundering to the authorities.", m: 1 },
            { p: "Disclosure is allowed under a professional right or duty: a quality review or inquiry by ACCA, protecting the firm in legal proceedings, or complying with technical or ethical standards.", m: 1 },
            { p: "Even when disclosure is allowed, the firm discloses only what is needed and to the proper person, and records the decision.", m: 1 }
          ],
          model: "The partner should not discuss Quennick Medical's cash flow with Carraway Bank. Everything the firm learns in the audit is confidential, and the bank has no authority to receive it, however reasonable its question. The partner should tell the bank that he cannot comment, and suggest it asks Quennick Medical directly. If Quennick Medical wants the firm to speak to the bank, it must give its authority, ideally in writing, setting out what may be disclosed.\n\nAn auditor may disclose confidential information in three kinds of situation. First, when the client has authorised the disclosure. Second, when the law requires it, for example when a court orders documents to be produced or when suspected money laundering must be reported to the authorities, without tipping off the client. Third, when there is a professional right or duty to disclose: complying with a quality review or an inquiry by ACCA, protecting the firm's professional interests in legal proceedings, or complying with technical and ethical standards. Even then the firm should disclose only what is needed, to the right person, and record what it did and why.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-a4-01-3", type: "write", marks: 4, diff: 3,
          stem: "Explain the steps Ferrand Hollister & Co should take now that it has found Tobias Wren's shareholding in Quennick Medical.",
          guide: [
            { p: "Tobias's holding is a direct financial interest of an audit team member: a breach of the independence rules that no safeguard could have made acceptable.", m: 1 },
            { p: "End the breach: Tobias must sell the shares at once, and he should be removed from this year's engagement team.", m: 1 },
            { p: "Evaluate the significance of the breach: its duration (during and since last year's audit), his junior role, whether others knew, and that he worked on trade payables.", m: 1 },
            { p: "Address the consequences: have his work on trade payables reviewed or re-performed by other staff to confirm last year's conclusions still hold.", m: 1 },
            { p: "As the breach began before last year's report was issued, consider its effect on the firm's objectivity for that report, and whether the report needs to be withdrawn, and discuss this with the audit committee.", m: 1 },
            { p: "Discuss the breach promptly with Quennick Medical's audit committee and confirm in writing the breach, its significance and the action taken; obtain their agreement.", m: 1 },
            { p: "If the action cannot satisfactorily deal with it, or the audit committee disagrees, end the engagement; meet any regulatory reporting duty and document everything.", m: 1 }
          ],
          model: "Tobias holds a direct financial interest in an audit client and held it while on the engagement team, which breaches the independence rules: no safeguard could have reduced that threat. The firm must first end the breach, by requiring Tobias to dispose of the shares immediately and removing him from this year's audit team. It should then evaluate how significant the breach was: Tobias was a junior member of the team, the interest has lasted since the middle of last year's audit, and he worked on trade payables, which is likely to be a material balance. To address the consequences, another member of staff should review or re-perform his payables work to confirm that last year's conclusions still stand. Because the breach began before last year's auditor's report was issued, the firm must also consider whether its objectivity in giving that report was affected, and whether the report should be withdrawn. The firm must discuss the breach promptly with Quennick Medical's audit committee and confirm in writing what happened, its significance and the action taken, and obtain the committee's agreement that the action deals with it. If the firm decides no action can satisfactorily address the breach, or the committee does not agree, it must take steps to end the engagement. The firm should also meet any regulatory reporting duty and document the whole matter.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-a4-02", area: "a", o: ["a4b", "a4c", "a4d"],
      scenario: "You are an audit manager at Brexlow Rourke LLP. The firm audits Pendragon Tiles Co, a family-owned company that makes ceramic floor tiles. Pendragon Tiles is not a public interest entity. You are planning the audit for the year ending 31 December 20X6 and have noted the following.\n(1) The managing director, Alastair Pendragon, wants to borrow $3 million from a bank to build a new kiln. He has suggested that this year's audit fee should be $35,000, rising to $55,000 if the bank approves the loan on the strength of the audited financial statements.\n(2) Brexlow Rourke prepares Pendragon Tiles' financial statements from its trial balance and runs its monthly payroll. Both services are done by members of the audit team to save time.\n(3) Gwen Ashdown, the audit manager before you, has just left the firm and joined Pendragon Tiles as finance director. She led the audit for the last four years and knows the firm's audit approach well.\n(4) Rhys Calder, the engagement partner, has led the audit for ten years. He and Alastair Pendragon play golf together most weekends.\n(5) Alastair Pendragon has offered the audit team the use of the family's holiday villa for a week, free of charge, 'as a thank-you for all your hard work'.\n(6) Rhys Calder's wife inherited 2,000 shares in Pendragon Tiles from her father last month. The holding is material to her.\n(7) Pendragon Tiles has asked Brexlow Rourke to act for it in a court claim brought by a customer over faulty tiles. The claim, if lost, could be material.\nIn addition, Brexlow Rourke has been asked to audit Marlowe Ceramics Co, Pendragon Tiles' main competitor. Both companies are bidding for a large hotel flooring contract.",
      items: [
        {
          id: "cr-a4-02-1", type: "write", marks: 12, diff: 2,
          stem: "Identify and explain SIX ethical threats to Brexlow Rourke LLP's independence in matters (1) to (7) and, for each threat, recommend a safeguard to reduce it to an acceptable level.",
          guide: [
            { p: "Contingent fee (1): the extra $20,000 depends on the bank approving the loan using the audited statements, so the firm gains from a favourable report: self-interest threat.", m: 1 },
            { p: "Contingent fee safeguard: no safeguard is enough; refuse the arrangement and agree a fixed fee based on the work needed.", m: 1 },
            { p: "Accounts and payroll (2): the audit team would audit figures it prepared itself: self-review threat (there may also be a risk of taking management decisions).", m: 1 },
            { p: "Accounts and payroll safeguard: Pendragon Tiles is not a public interest entity, so the work may continue if done by staff outside the audit team, with management approving the figures and taking all decisions.", m: 1 },
            { p: "Gwen Ashdown (3): a former audit manager now finance director knows the audit approach and the team, who may trust her too readily: familiarity and intimidation threat.", m: 1 },
            { p: "Gwen safeguard: change the audit plan and approach so it is not predictable, use team members who did not work with her, and have an independent review of the work on her areas.", m: 1 },
            { p: "Rhys's long service and friendship (4): ten years and a close personal relationship with the managing director may make him too accepting: familiarity threat.", m: 1 },
            { p: "Rhys safeguard: rotate the engagement partner, or at least have the audit reviewed by a partner not involved (engagement quality review).", m: 1 },
            { p: "Villa (5): a week's free use of a holiday villa is not trivial and inconsequential and may make the team feel obliged: self-interest and familiarity threat.", m: 1 },
            { p: "Villa safeguard: decline the offer and remind staff that gifts may be accepted only if trivial and inconsequential.", m: 1 },
            { p: "Shares (6): Rhys's wife is his immediate family; her shares are a direct financial interest of the engagement partner, material to her: self-interest threat.", m: 1 },
            { p: "Shares safeguard: the shares must be disposed of as soon as practicable, or Rhys must be removed from the engagement; no other safeguard works.", m: 1 },
            { p: "Court claim (7): acting for Pendragon Tiles in court is taking its side, and the outcome affects a provision the firm audits: advocacy and self-review threat.", m: 1 },
            { p: "Court claim safeguard: as the claim could be material, decline to act and suggest Pendragon Tiles uses a separate legal adviser.", m: 1 }
          ],
          model: "Contingent fee. Alastair Pendragon proposes an audit fee of $35,000 that rises to $55,000 if the bank approves the loan on the basis of the audited statements. Part of the fee would then depend on the result of the audit, a contingent fee that gives the firm a financial interest in a favourable report, a self-interest threat. The Code prohibits contingent fees for audits because no safeguard can reduce the threat, so the firm must refuse and agree a fixed fee based on the time and skill the audit needs.\n\nAccounts and payroll. The audit team prepares the financial statements and runs the payroll, so it will audit figures it produced itself, a self-review threat. As Pendragon Tiles is not a public interest entity, these services are allowed if they are routine and management takes responsibility. The work should be done by staff who are not on the audit team, and management should review and approve the statements and payroll and take all decisions.\n\nGwen Ashdown. Gwen led the audit for four years and is now finance director. The team knows her well and may accept her explanations too readily, a familiarity threat, and she knows the audit approach and may pressure former colleagues, an intimidation threat. The firm should change the audit approach and testing so that it is not predictable, staff the audit with people who did not work closely with her, and have an independent partner review work on areas she controls.\n\nRhys Calder's long service and friendship. Ten years as engagement partner, together with weekly golf with the managing director, may make Rhys too sympathetic to the client, a familiarity threat. Although there is no fixed rotation rule for a company that is not a public interest entity, the firm should consider rotating him off the audit, or at least arrange an engagement quality review by a partner not involved.\n\nHoliday villa. A free week in a holiday villa is not trivial and inconsequential. Accepting it may leave the team feeling indebted to the managing director, a self-interest and familiarity threat. The offer should be politely declined and staff reminded of the firm's policy on gifts and hospitality.\n\nShares held by Rhys's wife. As his spouse is immediate family, her inherited shares are treated as a direct financial interest of the engagement partner, and they are material to her, a self-interest threat that no safeguard can reduce. The shares must be disposed of as soon as practicable or Rhys must be removed from the engagement.\n\nCourt claim. Acting for Pendragon Tiles in court means promoting its position, an advocacy threat, and the firm would then audit any provision for the claim, a self-review threat. Because the claim could be material, the firm should decline and suggest Pendragon Tiles appoints separate legal advisers.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-a4-02-2", type: "write", marks: 4, diff: 2,
          stem: "Explain the threat that auditing both Pendragon Tiles Co and Marlowe Ceramics Co would create, and the steps Brexlow Rourke LLP should take before accepting the Marlowe Ceramics audit.",
          guide: [
            { p: "Auditing two competitors bidding for the same contract is a conflict of interest: a threat to objectivity and to confidentiality, as each would fear its information reaching the other.", m: 1 },
            { p: "Tell both Pendragon Tiles and Marlowe Ceramics about the conflict and obtain their consent before accepting.", m: 1 },
            { p: "Use separate engagement partners and teams for the two audits.", m: 1 },
            { p: "Set up information barriers: restricted, separate files and systems, physical separation, and confidentiality undertakings from staff.", m: 1 },
            { p: "Have a partner not involved in either audit monitor and review the safeguards.", m: 1 },
            { p: "If either client refuses consent, or the threat cannot be reduced to an acceptable level, decline the Marlowe Ceramics audit.", m: 1 },
            { p: "Complete the usual acceptance steps for Marlowe Ceramics: communicate with its outgoing auditor (with its permission), customer due diligence, and check the firm has the competence and resources.", m: 1 }
          ],
          model: "Pendragon Tiles and Marlowe Ceramics are competitors bidding for the same hotel contract, so auditing both creates a conflict of interest. The firm's objectivity may be threatened if it favours one client, and each client will worry that its confidential information, such as costs and pricing, could reach the other. Before accepting the Marlowe Ceramics audit, Brexlow Rourke should tell both companies about the conflict and obtain their consent to act for both. It should then use different engagement partners and teams for the two audits and set up information barriers, such as separate files with restricted access, physical separation of the teams and confidentiality undertakings from the staff involved. A partner who works on neither audit should monitor these arrangements. If either company refuses consent, or the firm concludes that the threat cannot be reduced to an acceptable level, it should decline the Marlowe Ceramics engagement. It should also complete its usual acceptance procedures, such as contacting Marlowe Ceramics' outgoing auditor with the company's permission and carrying out customer due diligence.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-a4-02-3", type: "write", marks: 4, diff: 1,
          stem: "Describe the conceptual framework that the Code requires Brexlow Rourke LLP to apply to threats such as those above.",
          guide: [
            { p: "The Code is principles-based: the framework applies to any situation, not only those with a specific rule.", m: 1 },
            { p: "Identify threats to compliance with the fundamental principles (self-interest, self-review, advocacy, familiarity, intimidation).", m: 1 },
            { p: "Evaluate whether each threat is at an acceptable level, using the reasonable and informed third party test.", m: 1 },
            { p: "Address threats that are not acceptable: eliminate the circumstances, apply safeguards, or decline or end the engagement.", m: 1 },
            { p: "Form an overall conclusion on whether the threats are at an acceptable level, and document the judgements made.", m: 1 },
            { p: "Consider threats in combination, use professional judgement, and re-evaluate when new facts or changes arise.", m: 1 }
          ],
          model: "The Code is principles-based. Rather than a rule for every case, it requires the firm to apply a conceptual framework to any situation that may threaten the fundamental principles. First, the firm identifies threats to compliance with the principles, which fall into five categories: self-interest, self-review, advocacy, familiarity and intimidation. Second, it evaluates whether each threat is at an acceptable level, judged by whether a reasonable and informed third party, weighing all the facts, would conclude that the principles are not compromised. Third, it addresses any threat that is not at an acceptable level, by eliminating the circumstances that create it, by applying safeguards that reduce it to an acceptable level, or, if neither is possible, by declining or ending the engagement. Threats are considered together as well as one by one, and the firm re-evaluates them when facts change. Finally, the firm forms an overall conclusion on whether the remaining threats are acceptable and documents its judgements.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
