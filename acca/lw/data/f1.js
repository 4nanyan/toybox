// ACCA LW part F1: Company directors. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).f1 = {
  lessons: {
    f1a: {
      cap: "What directors do",
      tldr: "A company acts through people: the members own it, and the board of directors, as its agent, runs it and owes its duties to it.",
      icon: "building",
      points: [
        { h: "A company needs people", t: "A company is a **separate legal person** but cannot think or act by itself. It acts through **human agents**, and the main ones are its **directors**." },
        { h: "Owners and managers", t: "The **members** (shareholders) own the company; the **directors** manage it. In a small company they may be the same people, but the two roles stay legally separate." },
        { h: "The board", t: "The articles usually give the **board of directors** power to manage the business and use all the company's powers. The board normally acts **collectively**, by decisions taken at board meetings." },
        { h: "Delegation", t: "The board may **delegate** its powers, as the articles allow, to committees, to a **managing director** or to other executives." },
        { h: "Members' control", t: "Where the articles give management to the board, the members cannot simply **overrule** its business decisions by ordinary resolution. They control the board mainly by **changing the articles** or **removing directors**." },
        { h: "Agents of the company", t: "Directors are **agents of the company**, not of the members. When they contract properly for it, the **company** is bound, not the directors personally." },
        { h: "Duties owed to the company", t: "Directors owe their duties to the **company**, not to individual shareholders (**Percival v Wright**, 1902). They hold a position of trust, a **fiduciary** position." },
        { h: "Director and employee", t: "Holding the office of director does not by itself make a person an **employee**. An executive director is usually an employee too, under a **service contract**." }
      ],
      visual: {
        kind: "flow", title: "Who runs a company",
        steps: [
          { h: "Members", t: "Own the company; appoint and remove directors" },
          { h: "Board", t: "Manages the business as a body" },
          { h: "Managing director", t: "Runs the business day to day, as delegated" },
          { h: "Staff and outsiders", t: "Deal with the company through its agents" }
        ]
      },
      terms: [
        { t: "Director", d: "A person who takes part in managing a company as a member of its board, by whatever title they are called." },
        { t: "Board of directors", d: "The directors acting together as the body that manages the company." },
        { t: "Fiduciary position", d: "A position of trust in which a person must act in good faith for another, not for their own benefit." },
        { t: "Articles of association", d: "The company's internal rule book, which sets out how it is run and how power is shared." }
      ],
      example: {
        scenario: "The articles of Kilnworth Ltd give the board power to manage the business. At a general meeting, the members pass an ordinary resolution telling the board to cancel a supply contract the board has just signed.",
        steps: [
          "Rule: where the articles give management to the board, members cannot overrule its management decisions by ordinary resolution.",
          "Facts: signing a supply contract is a management decision within the board's powers.",
          "Members' options: change the articles by special resolution, or remove directors and appoint new ones.",
          "So the ordinary resolution does not bind the board."
        ],
        answer: "The board need not cancel the contract; the members must use their own powers over the articles or the board's make-up instead."
      },
      traps: [
        { wrong: "Directors act for the shareholders.", right: "Directors are agents of the company and owe their duties to it." },
        { wrong: "Members can give the board orders by majority vote.", right: "Where the articles give the board management, members act by changing the articles or the directors." },
        { wrong: "Every director is an employee.", right: "Only a director with a contract of employment, usually an executive, is an employee." },
        { wrong: "A director is liable on contracts made for the company.", right: "Acting properly as agent, the director binds the company, not themself." }
      ],
      check: {
        q: "To whom do directors owe their duties?",
        options: ["Each shareholder personally", "The company", "The company's creditors only"],
        answer: 1,
        why: "Directors are agents of the company and owe their duties to the company itself, not to individual shareholders."
      }
    },
    f1b: {
      cap: "Kinds of director",
      tldr: "Executives manage and non-executives oversee; de jure directors are appointed, de facto ones just act, and shadows direct from behind.",
      icon: "people",
      points: [
        { h: "Executive director", t: "Works **full time** in the business, usually as an **employee** under a service contract, with a management job such as finance director." },
        { h: "Non-executive director", t: "Sits on the board **without a day-to-day management role**. Brings outside experience and **independent judgement**, and monitors the executives. NEDs owe the **same legal duties** as other directors." },
        { h: "De jure director", t: "A director **validly appointed** in line with the law and the articles: a director 'in law'." },
        { h: "De facto director", t: "A person who **acts as a director** and is held out as one although never validly appointed, or whose appointment is defective. The law treats them as a director, with the **same duties**." },
        { h: "Shadow director", t: "A person, not on the board, in accordance with whose **directions or instructions the directors are accustomed to act** (**Companies Act 2006 s.251**). It may be an individual or a company, and is bound by directors' duties and liabilities." },
        { h: "Advice is not shadowing", t: "Someone whose advice is given only in a **professional capacity**, such as a lawyer or accountant, is **not** a shadow director because the board follows it." },
        { h: "Title does not matter", t: "A **director** is anyone who occupies the position of director, **by whatever name** called. What the person does counts more than their job title." },
        { h: "How many directors", t: "A **private** company needs at least **one** director and a **public** company at least **two** (**Companies Act 2006 s.154**). At least one must be a **natural person** (s.155), aged **16** or over (s.157)." }
      ],
      visual: {
        kind: "compare", title: "Telling directors apart",
        cols: ["Appointed?", "Acts as director?", "Key test"],
        rows: [
          { h: "De jure", cells: ["Yes, validly", "Yes, openly", "Valid appointment"] },
          { h: "De facto", cells: ["No, or defectively", "Yes, openly", "Acts and is held out"] },
          { h: "Shadow", cells: ["No", "No, from behind", "Board used to obey them"] },
          { h: "Executive", cells: ["Yes", "Yes, full time", "Management job"] },
          { h: "Non-executive", cells: ["Yes", "Yes, part time", "Oversight, no daily role"] }
        ]
      },
      terms: [
        { t: "Executive director", d: "A director who works in the business, usually as an employee, with a management role." },
        { t: "Non-executive director", d: "A director without a day-to-day management role who brings independent oversight to the board." },
        { t: "De jure director", d: "A director who has been validly appointed." },
        { t: "De facto director", d: "A person who acts as a director without being validly appointed and is treated by the law as one." },
        { t: "Shadow director", d: "A person, not on the board, in accordance with whose directions or instructions the directors are used to acting." }
      ],
      example: {
        scenario: "Wendell Ash owns most of the shares in Cardale Ltd but is not on its board. For three years the directors have done whatever he tells them, and they sign nothing without his say. The company's lawyer also advises the board, which usually takes her advice.",
        steps: [
          "Test: is there a person in accordance with whose directions the board is accustomed to act?",
          "Wendell: the board habitually acts on his instructions, so he is a shadow director.",
          "Lawyer: her advice is given in a professional capacity, so she is not a shadow director.",
          "Effect: Wendell owes directors' duties and can face directors' liabilities."
        ],
        answer: "Wendell is a shadow director of Cardale Ltd; the lawyer is not."
      },
      traps: [
        { wrong: "Non-executives owe lighter duties.", right: "They owe the same legal duties; only their role on the board differs." },
        { wrong: "No valid appointment means no director.", right: "A person acting as a director can be a de facto director with full duties." },
        { wrong: "Any adviser the board follows is a shadow director.", right: "Advice given in a professional capacity does not make the adviser a shadow director." },
        { wrong: "The job title decides who is a director.", right: "The role the person actually plays decides it, by whatever name called." }
      ],
      check: {
        q: "A director with no day-to-day management role who monitors the executives is a:",
        options: ["shadow director", "de facto director", "non-executive director"],
        answer: 2,
        why: "A non-executive director sits on the board to give independent oversight and has no day-to-day management job."
      }
    },
    f1c: {
      cap: "Joining and leaving",
      tldr: "Directors are appointed under the articles and may leave in several ways, including removal by the members by ordinary resolution.",
      icon: "cycle",
      points: [
        { h: "First directors", t: "The **first directors** are named in the documents filed to register the company and take office when it is registered." },
        { h: "Later appointments", t: "Later directors are appointed as the **articles** say: usually by the **members by ordinary resolution**, and often also by the **board** to fill a vacancy or add a director." },
        { h: "Ways to leave", t: "A director leaves office by **resignation**, **retirement** (for example by rotation under the articles), **death**, **disqualification**, **removal** by the members, a ground in the **articles** (such as bankruptcy), or the company's **dissolution**." },
        { h: "Removal by members", t: "Under **Companies Act 2006 s.168**, members can remove a director by **ordinary resolution** at a general meeting, **whatever the articles or any agreement** say. **Special notice** of **28 days** must be given (s.312)." },
        { h: "Director's safeguards", t: "The director may send **written representations** to be circulated to members and has the **right to be heard** at the meeting. So removal cannot be done by **written resolution**." },
        { h: "Weighted votes", t: "Articles may give a director's shares **extra votes** on a resolution to remove them, which can defeat it in practice (**Bushell v Faith**, 1970)." },
        { h: "Compensation survives", t: "Removal ends the office but does **not** take away any right the director has to **damages** for breach of their service contract." },
        { h: "Notifying the Registrar", t: "The company notifies the **Registrar of Companies** of each appointment and departure within **14 days** (s.167), so outsiders can see who the directors are. A new director's **identity must be verified** with Companies House." }
      ],
      visual: {
        kind: "flow", title: "Removing a director",
        steps: [
          { h: "Special notice", t: "Given to the company of the resolution" },
          { h: "Copy to director", t: "Director may make written representations" },
          { h: "General meeting", t: "Director has the right to be heard" },
          { h: "Ordinary resolution", t: "Simple majority of votes cast" },
          { h: "Aftermath", t: "Office ends; contract claims survive" }
        ]
      },
      terms: [
        { t: "Ordinary resolution", d: "A resolution passed by a simple majority of the votes cast by members." },
        { t: "Special notice", d: "Advance notice to the company that a resolution, such as removing a director, will be proposed." },
        { t: "Retirement by rotation", d: "A rule in some articles that a share of the directors must stand down at intervals and may seek reappointment." },
        { t: "Weighted voting rights", d: "Extra votes that the articles give to certain shares on certain resolutions." }
      ],
      example: {
        scenario: "The members of Hartree Ltd want to remove Ottilie Brand as a director. Her service contract says she cannot be removed for five years, and the articles say directors may be removed only by special resolution. The other directors suggest passing a written resolution to avoid a meeting.",
        steps: [
          "Rule: members may remove a director by ordinary resolution despite the articles or any agreement.",
          "So the articles' demand for a special resolution and the five-year clause do not stop removal.",
          "Procedure: special notice is needed, and Ottilie may circulate representations and speak at a meeting.",
          "So a written resolution cannot be used; a general meeting must be held.",
          "Ottilie keeps any claim for damages for breach of her service contract."
        ],
        answer: "Hartree's members can remove Ottilie by ordinary resolution at a meeting, but she may claim damages under her contract."
      },
      traps: [
        { wrong: "Removal needs a special resolution.", right: "An ordinary resolution is enough, with special notice." },
        { wrong: "A service contract can block removal.", right: "Members can remove despite any agreement; the contract gives only a claim for damages." },
        { wrong: "A written resolution can remove a director.", right: "The director's right to be heard means a meeting is needed." },
        { wrong: "Bushell v Faith clauses are invalid.", right: "Weighted voting rights in the articles were upheld." }
      ],
      check: {
        q: "What kind of resolution removes a director?",
        options: ["An ordinary resolution with special notice", "A special resolution", "A unanimous written resolution"],
        answer: 0,
        why: "Members can remove a director by ordinary resolution at a meeting, after special notice, whatever the articles say."
      }
    },
    f1d: {
      cap: "Disqualification",
      tldr: "A court may bar a person from being a director to protect the public from those whose conduct shows them unfit to manage companies.",
      icon: "shield",
      points: [
        { h: "Why disqualify", t: "The **Company Directors Disqualification Act 1986** (CDDA) aims to **protect the public**, creditors and investors, from people whose conduct shows they should not run companies. It is not mainly a **punishment**." },
        { h: "Grounds: crimes and fraud", t: "A court may disqualify a person **convicted of an indictable offence** connected with managing a company (**s.2**), or found in a winding up to have committed **fraud** or **fraudulent trading** (**s.4**): up to **15 years**." },
        { h: "Grounds: filing", t: "**Persistent default** in filing returns, accounts or other documents with the **Registrar** (**s.3**): **three defaults in five years** prove it. The order lasts up to **five years**." },
        { h: "Grounds: unfitness", t: "If a director of an **insolvent** company is **unfit**, the court **must** disqualify them (**s.6**) for **two to 15 years**. The **Secretary of State** applies, within **three years** of the insolvency." },
        { h: "Incompetence can be enough", t: "Unfitness need not involve dishonesty. **Serious incompetence**, such as a failure to supervise, can show it (**Re Barings plc (No 5)**, 1999)." },
        { h: "What it stops", t: "A disqualified person may not, **without the court's permission**, be a director or take part, **directly or indirectly**, in the promotion, formation or management of a company for the period set." },
        { h: "Breaking the order", t: "Acting in breach of a disqualification is a **criminal offence** (s.13), and the person is **personally liable** for the company's debts run up while they acted (s.15)." },
        { h: "Undertakings and s.10", t: "The **Secretary of State** may accept a **disqualification undertaking** instead of going to court (s.1A). A court that finds a person liable for **fraudulent or wrongful trading** may also disqualify them (**s.10**)." }
      ],
      visual: {
        kind: "flow", title: "From conduct to disqualification",
        steps: [
          { h: "Conduct", t: "Crime, fraud, filing default or unfit management" },
          { h: "Court order", t: "Court disqualifies for a set period" },
          { h: "The bar", t: "No directorship or management role without leave" },
          { h: "Breach", t: "Crime plus personal liability for debts" }
        ]
      },
      terms: [
        { t: "Disqualification order", d: "A court order barring a person from acting as a director or managing a company for a set period." },
        { t: "Unfitness", d: "Conduct as a director, dishonest or seriously incompetent, that shows a person should not manage companies." },
        { t: "Fraudulent trading", d: "Carrying on a company's business with intent to defraud creditors or for another fraudulent purpose." },
        { t: "Leave of the court", d: "The court's permission, which can let a disqualified person take a role the order would otherwise bar." }
      ],
      example: {
        scenario: "Linnea Fosse was finance director of Brightwater Ltd, which went into insolvent liquidation. She never checked the bank statements, let the company keep trading on customer deposits it could not repay, and filed no accounts for three years. Two years after a disqualification order, she starts running a new company's finances under the title 'consultant'.",
        steps: [
          "Grounds: the company is insolvent, and her conduct shows unfitness; the filing default is a ground too.",
          "Unfitness does not need dishonesty: serious incompetence is enough.",
          "Effect: she may not take part in managing a company, directly or indirectly, without the court's leave.",
          "The title 'consultant' does not help: she is still taking part in management.",
          "Breach: a criminal offence and personal liability for the debts incurred while she acts."
        ],
        answer: "Linnea is in breach of her disqualification and risks prosecution and personal liability for the new company's debts."
      },
      traps: [
        { wrong: "Only dishonest directors are disqualified.", right: "Serious incompetence can show unfitness too." },
        { wrong: "A disqualified person may manage if not called director.", right: "The bar covers any part, direct or indirect, in management." },
        { wrong: "Disqualification is a punishment.", right: "Its main purpose is to protect the public." },
        { wrong: "The bar can never be lifted.", right: "The court may give leave for a particular role." }
      ],
      check: {
        q: "What is the main purpose of disqualifying a director?",
        options: ["To punish the director", "To protect the public", "To compensate the creditors"],
        answer: 1,
        why: "Disqualification keeps people who are unfit to manage companies away from them, protecting creditors, investors and the public."
      }
    },
    f1e: {
      cap: "Who binds the company",
      tldr: "The board binds the company, a managing director has usual authority, and a single director binds it only with authority given or held out.",
      icon: "handshake",
      points: [
        { h: "The board", t: "The **board acting together** has the actual authority the articles give it, normally to make any contract within the company's business." },
        { h: "Agency rules apply", t: "A director binds the company as its **agent**: through **express actual**, **implied actual** (usual) or **apparent** (ostensible) authority." },
        { h: "Managing director", t: "Once appointed, a **managing director** or chief executive has **implied actual authority** to make the contracts that come within the **usual scope** of running the business." },
        { h: "Single director", t: "An ordinary director has **no authority of their own** to bind the company just by being a director. They bind it only when the board has **authorised** them or **held them out** as having authority." },
        { h: "Apparent authority", t: "If the board **lets a director act** as managing director, and an outsider relies on that, the company is bound (**Freeman & Lockyer v Buckhurst Park Properties**, 1964)." },
        { h: "Implied from conduct", t: "Where the board has let a director act as chief executive for a long time, **implied actual authority** can arise from that conduct (**Hely-Hutchinson v Brayhead**, 1968)." },
        { h: "Indoor management", t: "An outsider may assume the company's **internal procedures** have been followed (**Royal British Bank v Turquand**, 1856), unless they **knew or should have suspected** they were not." }
      ],
      visual: {
        kind: "compare", title: "Authority to bind the company",
        cols: ["Authority", "Where it comes from"],
        rows: [
          { h: "Board", cells: ["Actual, under the articles", "The articles"] },
          { h: "Managing director", cells: ["Usual, of the office", "Appointment by the board"] },
          { h: "Director held out", cells: ["Apparent", "Board's conduct towards outsiders"] },
          { h: "Ordinary director", cells: ["None of their own", "Only what the board gives"] }
        ]
      },
      terms: [
        { t: "Actual authority", d: "Authority the company has really given an agent, either in words (express) or by implication from the role (implied)." },
        { t: "Apparent authority", d: "Authority an agent seems to have because the company has held them out to outsiders as having it." },
        { t: "Managing director", d: "A director to whom the board has delegated the running of the business day to day." },
        { t: "Indoor management rule", d: "The rule that outsiders may assume a company's internal procedures have been properly followed." }
      ],
      example: {
        scenario: "The board of Maplestead Ltd has never appointed a managing director, but for two years it has let Rufus Tull run the business, sign contracts and call himself managing director, and it knows this. Rufus orders a new delivery van from Kerrow Motors, which believes he is managing director. The board now says he had no authority.",
        steps: [
          "Rule: a company is bound where it holds out a person as having authority and the outsider relies on it.",
          "Holding out: the board knowingly let Rufus act as managing director.",
          "Usual scope: buying a delivery van is within what a managing director usually does.",
          "Reliance: Kerrow Motors believed he was managing director and had no reason to doubt it.",
          "This matches Freeman & Lockyer v Buckhurst Park Properties."
        ],
        answer: "Maplestead Ltd is bound by the van contract through Rufus's apparent authority."
      },
      traps: [
        { wrong: "Every director can bind the company.", right: "An ordinary director has no authority of their own; it must come from the board." },
        { wrong: "Apparent authority comes from the agent's own claims.", right: "It comes from the company's holding out, not from the agent's word." },
        { wrong: "Outsiders must check internal procedures.", right: "Under Turquand they may assume them, unless on notice of a problem." },
        { wrong: "A managing director can bind the company to anything.", right: "Usual authority covers contracts within the usual scope of running the business." }
      ],
      check: {
        q: "An ordinary director, without the board's authority or any holding out, signs a contract. The company is:",
        options: ["bound, as every director is an agent", "not bound by the contract", "bound only if the contract is profitable"],
        answer: 1,
        why: "An ordinary director has no authority of their own to bind the company; it must come from actual or apparent authority."
      }
    },
    f1f: {
      cap: "Directors' duties",
      tldr: "Directors must act within powers, promote success, judge independently, take care and avoid conflicts, or face remedies.",
      icon: "scale",
      points: [
        { h: "Within powers (s.171)", t: "Act in line with the company's **constitution** and use powers only for the **purposes** for which they were given, for example not issuing shares just to block a takeover (**Howard Smith v Ampol Petroleum**, 1974)." },
        { h: "Promote success (s.172)", t: "Act in **good faith** in the way most likely to promote the company's success for the **members as a whole**, having regard to the **long term**, employees, suppliers and customers, the community and environment, reputation and fairness between members." },
        { h: "Independent judgement (s.173)", t: "Reach their **own decisions**, not simply follow another person's orders. Acting under an agreement the company has approved is allowed." },
        { h: "Care, skill, diligence (s.174)", t: "Meet the standard of a reasonably diligent person with the knowledge, skill and experience **expected of anyone in that role** (objective), and also of **this director's own** greater knowledge and skill (subjective)." },
        { h: "Care in practice", t: "Signing a form **without reading it** fell below the standard (**Re D'Jan of London**, 1993)." },
        { h: "Avoid conflicts (s.175)", t: "Avoid situations where personal interests **conflict** with the company's, especially exploiting its **property, information or opportunities**. Liability follows even if the company could not have taken the opportunity (**Regal (Hastings) v Gulliver**, 1942)." },
        { h: "Benefits, interests (ss.176-177)", t: "Do not accept **benefits from third parties** given because of the directorship, and **declare** any personal interest in a proposed transaction with the company." },
        { h: "Remedies", t: "A director in breach may have to **account for profits**, pay **compensation**, or see the contract **set aside**; the company may also get an **injunction**. Members may sometimes **ratify** a breach." }
      ],
      visual: {
        kind: "compare", title: "The general duties",
        cols: ["What it asks", "Broken when"],
        rows: [
          { h: "Within powers", cells: ["Follow constitution, proper purposes", "Shares issued to block a bid"] },
          { h: "Promote success", cells: ["Good faith, members as a whole", "Acting to favour a friend"] },
          { h: "Independent judgement", cells: ["Decide for oneself", "Voting as told by an outsider"] },
          { h: "Care and skill", cells: ["Objective and subjective standard", "Signing forms unread"] },
          { h: "Avoid conflicts", cells: ["No use of company opportunities", "Taking a contract for oneself"] },
          { h: "Benefits and interests", cells: ["No bribes; declare interests", "Secret commission from supplier"] }
        ]
      },
      terms: [
        { t: "Proper purpose", d: "The purpose for which a power was given to directors; using it for another aim is a breach." },
        { t: "Objective test", d: "A standard set by what a reasonable person in the same role would know and do." },
        { t: "Subjective test", d: "A standard raised by the particular knowledge, skill and experience the director actually has." },
        { t: "Account of profits", d: "A remedy making a person hand over the profit they made from a breach of duty." },
        { t: "Ratification", d: "Approval by the members, after the event, of a director's act or breach." }
      ],
      example: {
        scenario: "Tobias Venn, managing director of Grisedale Ltd, meets a client who wants a design contract. The client says it will not deal with Grisedale but would hire Tobias personally. Tobias resigns, says he is ill, and takes the contract for himself.",
        steps: [
          "Duty: a director must avoid conflicts and must not exploit an opportunity that came to him as a director.",
          "Facts: Tobias learned of the contract while managing director, in that role.",
          "The client's refusal to deal with Grisedale is no defence; the company's inability to take the opportunity does not matter.",
          "Resigning to take it does not end the duty for that opportunity.",
          "This matches Industrial Development Consultants v Cooley (1972)."
        ],
        answer: "Tobias must account to Grisedale Ltd for the profit he makes on the contract."
      },
      traps: [
        { wrong: "No harm to the company means no breach.", right: "A director who profits from a company opportunity must account even if the company lost nothing." },
        { wrong: "Care and skill is judged only by the director's own ability.", right: "There is an objective minimum, raised by any extra skill the director has." },
        { wrong: "Duties are owed to each shareholder.", right: "They are owed to the company." },
        { wrong: "Good motives excuse an improper purpose.", right: "Using a power for a purpose other than that for which it was given is a breach." }
      ],
      check: {
        q: "A director signs an insurance form without reading it and the claim later fails. Which duty is most in question?",
        options: ["Reasonable care, skill and diligence", "Acting within powers", "Declaring an interest"],
        answer: 0,
        why: "As in Re D'Jan of London, signing without reading falls below the care, skill and diligence expected of a director."
      }
    },
    f1g: {
      cap: "Deals with directors",
      tldr: "Because directors could favour themselves, the members must approve big asset deals, loans and long service contracts with them.",
      icon: "lock",
      points: [
        { h: "Why controls", t: "When a company deals with **its own director**, the director sits on **both sides** of the deal. The law adds safeguards so that the **members** can see and approve it." },
        { h: "Declaring interests", t: "A director with an interest in a **transaction with the company**, existing or proposed, must **declare** its nature and extent to the other directors." },
        { h: "Substantial property deals", t: "A company buying from or selling to a director (or a **connected** person) a **substantial non-cash asset** needs **members' approval** (**s.190**): worth over **£100,000**, or over **10%** of the company's asset value and over **£5,000**." },
        { h: "If not approved", t: "An unapproved substantial property deal is **voidable** by the company, and the director must **account for any gain** and make good any **loss** to the company." },
        { h: "Loans to directors", t: "**Loans** to a director, and guarantees or security for a director's borrowing, need the **members' approval** (**s.197**), apart from small ones: loans up to **£10,000**, or up to **£50,000** to meet business **expenses**." },
        { h: "Long service contracts", t: "A director's service contract **guaranteed to last more than two years** (**s.188**), without the company being able to end it by notice, needs **members' approval**. If not approved, the company can end it on **reasonable notice**." },
        { h: "Paying for loss of office", t: "**Payments for loss of office** to a director, beyond what the director is legally entitled to, need the **members' approval**." },
        { h: "Connected persons", t: "The controls also catch deals with people **connected** to a director, such as close family and companies they control, so they cannot be avoided by using a relative." }
      ],
      visual: {
        kind: "compare", title: "Deals that need the members' approval",
        cols: ["What is caught", "Without approval"],
        rows: [
          { h: "Substantial property deal", cells: ["Big non-cash asset with director", "Voidable; director accounts"] },
          { h: "Loan to director", cells: ["Loan, guarantee or security", "Voidable; director accounts"] },
          { h: "Long service contract", cells: ["Guaranteed term beyond set period", "Ended on reasonable notice"] },
          { h: "Loss of office payment", cells: ["Payment beyond legal entitlement", "Held for the company"] }
        ]
      },
      terms: [
        { t: "Substantial property transaction", d: "A deal in which a company buys from or sells to a director, or a connected person, a non-cash asset of substantial value." },
        { t: "Connected person", d: "A person, such as a close family member or a company the director controls, treated as linked to a director." },
        { t: "Non-cash asset", d: "Any property or interest in property other than cash." },
        { t: "Voidable", d: "Valid unless and until the party with the right to do so chooses to set it aside." }
      ],
      example: {
        scenario: "The board of Penhallow Boats Ltd agrees to buy a large warehouse from Delphine Roy, one of its directors, at a price well above its value. Delphine declares her interest to the board, but no one asks the members.",
        steps: [
          "Classify: a non-cash asset of substantial value bought from a director is a substantial property transaction.",
          "Rule: it needs approval by the members, not just the board.",
          "Facts: declaring her interest to the board was required but is not enough.",
          "Effect: the purchase is voidable by Penhallow Boats Ltd.",
          "Delphine must account for any gain and make good the company's loss."
        ],
        answer: "Penhallow Boats Ltd can avoid the purchase, and Delphine is liable for her gain and the company's loss."
      },
      traps: [
        { wrong: "Board approval is enough.", right: "These deals need the members' approval; the board is the conflicted party." },
        { wrong: "An unapproved deal is void.", right: "It is voidable by the company, which may choose to keep it." },
        { wrong: "Using a spouse avoids the rules.", right: "The rules also cover connected persons." },
        { wrong: "An unapproved long contract binds the company for its full term.", right: "The company can end it on reasonable notice." }
      ],
      check: {
        q: "Who must approve a company's purchase of a valuable building from one of its directors?",
        options: ["The members", "The auditors", "The director's own manager"],
        answer: 0,
        why: "A substantial property transaction with a director needs the approval of the members, so the board cannot approve a deal with one of its own."
      }
    }
  },
  questions: [
    {
      id: "f1a-01", o: "f1a", type: "mc", marks: 1, diff: 1,
      stem: "The articles of most companies give the power to manage the business to the ________.\nWhich words correctly complete this sentence?",
      options: ["members in general meeting", "company secretary", "board of directors"],
      answer: 2,
      wrong: { 0: "The members own the company; the articles usually leave management to the board.", 1: "The secretary carries out administration, not management of the business." },
      why: "Articles normally give the board of directors the power to manage the company's business and to use all its powers, subject to the articles themselves.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-02", o: "f1a", type: "mc", marks: 1, diff: 1,
      stem: "Directors owe their duties to ________.\nWhich words correctly complete this sentence?",
      options: ["the company", "each shareholder", "the company's employees"],
      answer: 0,
      wrong: { 1: "Percival v Wright held that directors owe no duty to individual shareholders.", 2: "Directors must have regard to employees' interests, but the duty is owed to the company." },
      why: "Directors are agents of the company and owe their duties to the company itself, as Percival v Wright (1902) showed for individual shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-03", o: "f1a", type: "mc", marks: 1, diff: 1,
      stem: "When directors make a contract on behalf of the company within their authority, who is party to it?",
      options: ["The company", "The directors personally", "The members"],
      answer: 0,
      wrong: { 1: "Acting as agents within their authority, directors bind the company, not themselves.", 2: "Directors are agents of the company, not of the members." },
      why: "Directors act as agents of the company. An agent acting within authority creates a contract between the principal, here the company, and the third party.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-04", o: "f1a", type: "mc", marks: 1, diff: 2,
      stem: "How does a board of directors normally take its decisions?",
      options: ["Each director decides alone for their own area", "Collectively, at meetings of the board", "By a vote of the members on each decision"],
      answer: 1,
      wrong: { 0: "An individual director has only the powers the board delegates to them.", 2: "Members do not vote on management decisions the articles give to the board." },
      why: "The board's powers are given to the directors as a body. Unless the articles or a delegation say otherwise, they act collectively by decisions at board meetings.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-05", o: "f1a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a way in which members can control a board that has full management powers under the articles?",
      options: [
        "Overruling any board decision by ordinary resolution",
        "Removing directors by ordinary resolution",
        "Changing the articles by special resolution"
      ],
      answer: 0,
      wrong: { 1: "Members may remove any director by ordinary resolution.", 2: "Members may change the articles, and so the board's powers, by special resolution." },
      why: "Where the articles give management to the board, an ordinary resolution cannot override its decisions. The members' control lies in removing directors and changing the articles.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-06", o: "f1a", type: "match", marks: 1, diff: 1,
      stem: "Match each role to the people who usually hold it in a company.",
      rows: ["Owning the company", "Managing the company's business"],
      cols: ["Members", "Directors"],
      answer: [0, 1],
      why: "Members (shareholders) own the company; directors manage it. In a small company the same people may fill both roles, but the roles stay distinct.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-07", o: "f1a", type: "mc", marks: 1, diff: 2,
      stem: "Because directors must act in good faith for the company rather than for themselves, they are said to hold a ________ position.\nWhich word correctly completes this sentence?",
      options: ["contractual", "fiduciary", "statutory"],
      answer: 1,
      wrong: { 0: "Some directors have contracts, but the position of trust comes from the office itself.", 2: "The word for a position of trust and good faith is fiduciary." },
      why: "A fiduciary is a person in a position of trust who must act in good faith for another. Directors stand in that position towards the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-08", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes the legal relationship between a company and its directors?",
      options: [
        "The directors are agents of the members",
        "The directors are trustees of the company's creditors",
        "The directors own the company's assets",
        "The directors are agents of the company"
      ],
      answer: 3,
      wrong: { 0: "Directors act for the company, a separate person, not for the members.", 1: "Directors must consider creditors when a company is in difficulty, but they are not their trustees.", 2: "The company, as a separate legal person, owns its own assets." },
      why: "A company can act only through people. Its directors act on its behalf as its agents and owe it fiduciary duties.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-09", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A person becomes an employee of a company simply by being appointed as its director.\n2. A board may delegate some of its powers to a managing director if the articles allow.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: office as director and employment are separate.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: articles usually allow delegation." },
      why: "The office of director is not employment; an executive director is an employee only through a service contract. Articles usually let the board delegate powers to a managing director or committee.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-10", o: "f1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about directors true or false?",
      rows: [
        "A company can only act through human agents such as its directors",
        "A director owes a duty to each shareholder to disclose good news before buying their shares",
        "In a small company, the directors and the members may be the same people",
        "An executive director usually has a service contract with the company"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "A company acts through people. Percival v Wright held that directors owe no duty to individual shareholders when buying their shares. Owners may also be directors, and executives usually have service contracts.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-11", o: "f1a", type: "mc", marks: 2, diff: 3,
      stem: "The articles of Quillon Ltd give the board full power to manage the business. The board decides to close a branch. At a general meeting the members pass an ordinary resolution ordering the board to keep it open. What is the effect of the resolution?",
      options: [
        "It binds the board, as the members own the company",
        "It binds the board only if the directors are also members",
        "It does not bind the board, but members may change the articles or board",
        "It is void, and the members have no way at all to influence the board's decisions"
      ],
      answer: 2,
      wrong: { 0: "Owning shares does not let members overrule powers the articles give to the board.", 1: "Whether directors hold shares does not change where the articles put management power.", 3: "Members keep the power to change the articles by special resolution and to remove directors." },
      why: "Where the articles give management to the board, the members cannot override its business decisions by ordinary resolution. Their remedies are to change the articles or remove and replace directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-12", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the role of directors are correct?",
      options: [
        "A company must have at least one director",
        "Directors who contract properly for the company are personally liable on the contract",
        "Directors are in a fiduciary position towards the company",
        "Members of a company may not also act as its directors",
        "Directors' duties are owed mainly to the company's customers"
      ],
      answer: [0, 2],
      wrong: { 1: "Acting as agent within authority, a director binds the company, not themself.", 3: "Members may also be directors, as is common in small companies.", 4: "Duties are owed to the company; customers are among the interests directors consider." },
      why: "Every company needs directors to act for it. They hold a position of trust and owe fiduciary duties to the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-13", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a function of a company's board of directors?",
      options: [
        "Setting the company's strategy",
        "Appointing a managing director",
        "Deciding to pay an interim dividend under the articles",
        "Removing a fellow director from office"
      ],
      answer: 3,
      wrong: { 0: "Strategy is a core management function of the board.", 1: "Articles usually let the board appoint a managing director.", 2: "Articles commonly let the board pay interim dividends." },
      why: "Removing a director is a power of the members by ordinary resolution, which cannot be taken away. Strategy, delegation and interim dividends are usually for the board.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-14", o: "f1a", type: "match", marks: 2, diff: 2,
      stem: "For each decision, say whether it is usually taken by the board of directors or by the members.",
      rows: [
        "Agreeing a contract to buy new machinery",
        "Changing the company's articles",
        "Appointing a managing director",
        "Removing a director before the end of their term"
      ],
      cols: ["Board", "Members"],
      answer: [0, 1, 0, 1],
      why: "Day-to-day contracts and delegation to a managing director are management matters for the board. Changing the articles (special resolution) and removing a director (ordinary resolution) belong to the members.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-15", o: "f1a", type: "mc", marks: 2, diff: 3,
      stem: "Eamon Price, a director of Stowmarsh Ltd, buys shares from Nell Garvey, a member, knowing the company is about to receive a takeover offer at a much higher price. He does not tell her. Nell sues Eamon for breach of a director's duty to her. Based on Percival v Wright, what is the likely outcome?",
      options: [
        "Nell wins, as directors owe fiduciary duties to every member",
        "Nell wins, as a director may never buy shares in the company",
        "Nell loses, as directors owe their duties only to the company's creditors",
        "Nell loses, as the duties are owed to the company, not to each member"
      ],
      answer: 3,
      wrong: { 0: "Percival v Wright held that the fiduciary duties are owed to the company, not to each member.", 1: "Directors may own and buy shares in their company.", 2: "Directors' duties are owed to the company; creditors' interests matter mainly near insolvency." },
      why: "In Percival v Wright (1902) directors who bought shares from members without disclosing takeover talks were not liable to them, because directors owe their duties to the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-01", o: "f1b", type: "mc", marks: 1, diff: 1,
      stem: "A director who has been validly appointed in line with the law and the articles is a ________ director.\nWhich words correctly complete this sentence?",
      options: ["de facto", "shadow", "de jure"],
      answer: 2,
      wrong: { 0: "A de facto director acts as a director without a valid appointment.", 1: "A shadow director is not appointed at all and directs the board from behind." },
      why: "De jure means 'in law': a de jure director holds office through a valid appointment.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-02", o: "f1b", type: "mc", marks: 1, diff: 1,
      stem: "A director who sits on the board but has no day-to-day management role is a ________ director.\nWhich word(s) correctly complete this sentence?",
      options: ["non-executive", "shadow", "managing"],
      answer: 0,
      wrong: { 1: "A shadow director is not on the board; the board follows their instructions.", 2: "A managing director runs the business day to day, the opposite of this role." },
      why: "A non-executive director gives independent judgement and oversight at board level without managing the business day to day.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-03", o: "f1b", type: "mc", marks: 1, diff: 1,
      stem: "What duties does a non-executive director owe the company?",
      options: [
        "The same duties as an executive director",
        "Only a duty of honesty",
        "No duties, as they do not manage"
      ],
      answer: 0,
      wrong: { 1: "A non-executive owes all the general duties, care and skill included.", 2: "Having no management role does not remove a director's duties." },
      why: "Executive and non-executive directors are all directors in law and owe the same general duties to the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-04", o: "f1b", type: "mc", marks: 1, diff: 2,
      stem: "A person, not on the board, in accordance with whose directions or instructions the directors are accustomed to act is a ________ director.\nWhich word correctly completes this sentence?",
      options: ["de facto", "shadow", "alternate"],
      answer: 1,
      wrong: { 0: "A de facto director acts openly as a director, not from behind the board.", 2: "An alternate director stands in for a named director at board meetings." },
      why: "A shadow director does not claim to be a director but controls the board, which is used to acting on their instructions.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-05", o: "f1b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a typical feature of an executive director?",
      options: [
        "No day-to-day role in the company",
        "A management job in the business",
        "A service contract with the company"
      ],
      answer: 0,
      wrong: { 1: "An executive director holds a management job, such as finance director.", 2: "An executive director is usually employed under a service contract." },
      why: "Having no day-to-day role describes a non-executive director. An executive works in the business, usually under a service contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-06", o: "f1b", type: "match", marks: 1, diff: 2,
      stem: "Match each person to the kind of director they are.",
      rows: [
        "Appointed at a general meeting by a valid resolution",
        "Acts openly as a director although the appointment was never made",
        "Not on the board, but the board always follows their orders"
      ],
      cols: ["De jure", "De facto", "Shadow"],
      answer: [0, 1, 2],
      why: "A de jure director is validly appointed; a de facto director acts as one without valid appointment; a shadow director controls the board from outside it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-07", o: "f1b", type: "mc", marks: 1, diff: 2,
      stem: "Whether a person is a director depends on ________.\nWhich words correctly complete this sentence?",
      options: ["the role they actually play", "the job title they are given", "whether they own shares"],
      answer: 0,
      wrong: { 1: "A director is anyone occupying the position, by whatever name called.", 2: "Directors need not own shares, and shareholders are not directors by owning them." },
      why: "The law treats as a director anyone who occupies the position of director, whatever title is used, so the role decides it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-08", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT be a shadow director of a company merely because the board follows their directions?",
      options: [
        "An investor company whose orders the board follows",
        "A major shareholder whom the board always obeys",
        "A lender whose orders the board has long acted on",
        "A solicitor advising in a professional capacity"
      ],
      answer: 3,
      wrong: { 0: "A company, not only an individual, can be a shadow director if the board is used to following its instructions.", 1: "A person whose instructions the board habitually follows is a shadow director, whether or not a shareholder.", 2: "Anyone, including a lender, can be a shadow director if the board is accustomed to act on their instructions." },
      why: "Advice given in a professional capacity does not make the adviser a shadow director, even if the board acts on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-09", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A de facto director owes the same duties as a validly appointed director.\n2. A shadow director is free of directors' duties because they were never appointed.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: shadow directors are bound by directors' duties.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a de facto director is treated as a director." },
      why: "The law treats a person who acts as a director as one, with the same duties. A shadow director is also bound by directors' duties and liabilities despite never being appointed.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-10", o: "f1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about kinds of director true or false?",
      rows: [
        "A non-executive director is expected to bring independent judgement to the board",
        "A person called 'consultant' cannot be a director, whatever they do",
        "A de facto director may be someone whose appointment was defective",
        "A shadow director sits on the board but takes no part in its meetings"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "NEDs give independent oversight. Title does not matter: anyone acting as director is one. A defective appointment can leave a de facto director. A shadow director is not on the board at all.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-11", o: "f1b", type: "mc", marks: 2, diff: 3,
      stem: "Gideon Marr was never appointed a director of Ruddock Ltd, but he attends every board meeting, votes, signs contracts as 'director' and is listed as a director on the company's website. What kind of director is Gideon most likely to be?",
      options: ["A shadow director", "A de jure director", "A non-executive director", "A de facto director"],
      answer: 3,
      wrong: { 0: "Gideon acts openly as a director; a shadow director controls the board from behind.", 1: "He was never validly appointed, so he is not a de jure director.", 2: "Executive or non-executive describes the role of an appointed director, and Gideon was never appointed." },
      why: "A de facto director acts as a director and is held out as one without a valid appointment. Gideon does both, so the law treats him as a director.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-12", o: "f1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are usual roles of non-executive directors?",
      options: [
        "Monitoring the performance of the executive directors",
        "Running a department of the business day to day",
        "Bringing outside experience to board decisions",
        "Taking instructions from the managing director",
        "Acting as the company's secretary"
      ],
      answer: [0, 2],
      wrong: { 1: "Day-to-day management is for executive directors.", 3: "A NED's value lies in independent judgement, not in following the executives.", 4: "The secretary is a separate officer with an administrative role." },
      why: "Non-executive directors give oversight of the executives and an outside view on strategy and risk, without a management job.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-13", o: "f1b", type: "match", marks: 2, diff: 3,
      stem: "For each person, say whether they are likely to be a shadow director of Tewkes Ltd.",
      rows: [
        "Ardal Byrne, who owns 80% of the shares and whose written orders the board has obeyed for years",
        "The company's auditor, whose recommendations on controls the board usually follows",
        "Holdwell plc, an investor company whose instructions the board is used to acting on",
        "Corinna Sale, a customer whose complaints the board once acted on"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "A shadow director is someone whose instructions the board is accustomed to follow. Ardal and Holdwell fit; a company can be a shadow director. The auditor advises professionally, and acting once on a complaint is not a habit of obedience.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-14", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main reason the law extends directors' duties to shadow and de facto directors?",
      options: [
        "To stop people escaping duties by avoiding appointment",
        "To give them the right to vote at board meetings",
        "To let them claim the same directors' fees as appointed directors",
        "To make them employees of the company"
      ],
      answer: 0,
      wrong: { 1: "The point is to impose duties, not to grant voting rights.", 2: "The rules impose duties and liabilities; they give no right to fees.", 3: "Being treated as a director does not create employment." },
      why: "The law looks at what a person actually does. Treating shadow and de facto directors as directors prevents those who control or run a company from escaping duties by avoiding a formal appointment.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-15", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Sorrel Danby is finance director of Wexmoor plc. She works there full time, heads the finance team and has a service contract. Marcus Ide, also on the board, attends board meetings six times a year and chairs the audit committee, with no management job. Which is correct?",
      options: [
        "Sorrel is a non-executive director and Marcus an executive director",
        "Both are executive directors, as both sit on the board",
        "Sorrel is an executive director and Marcus a non-executive director",
        "Both are shadow directors, as neither owns the company"
      ],
      answer: 2,
      wrong: { 0: "The roles are reversed: Sorrel has the management job.", 1: "Sitting on the board does not make a director executive; a management role does.", 3: "Both are on the board, and owning shares has nothing to do with being a shadow director." },
      why: "Sorrel works in the business with a management role and a service contract: executive. Marcus gives oversight without managing: non-executive.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-01", o: "f1c", type: "mc", marks: 1, diff: 1,
      stem: "Members can remove a director before the end of their term by ________ resolution.\nWhich word correctly completes this sentence?",
      options: ["special", "ordinary", "unanimous"],
      answer: 1,
      wrong: { 0: "A special resolution is not needed; a simple majority is enough.", 2: "No unanimous vote is needed; a simple majority of votes cast removes a director." },
      why: "A director can be removed by ordinary resolution, a simple majority, at a general meeting of which special notice has been given.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-02", o: "f1c", type: "mc", marks: 1, diff: 1,
      stem: "A company's first directors are named in ________.\nWhich words correctly complete this sentence?",
      options: ["its first set of annual accounts", "the first board minutes", "its registration documents"],
      answer: 2,
      wrong: { 0: "Accounts come after the company starts trading and do not appoint directors.", 1: "A board can meet only once the company and its directors exist." },
      why: "The documents sent to the registry to form the company name its first directors, who take office when it is registered.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-03", o: "f1c", type: "mc", marks: 1, diff: 2,
      stem: "How must a resolution to remove a director under the Companies Act 2006 s.168 be passed?",
      options: ["By written resolution", "At a general meeting", "By the board alone"],
      answer: 1,
      wrong: { 0: "The director's right to be heard means removal cannot be done by written resolution.", 2: "Removal under s.168 is the members' power, not the board's." },
      why: "A director facing removal has the right to make representations and to be heard at the meeting, so the resolution must be passed at a general meeting.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-04", o: "f1c", type: "mc", marks: 1, diff: 2,
      stem: "Which case upheld weighted voting rights in the articles that allowed a director to defeat a resolution to remove him?",
      options: ["Bushell v Faith", "Percival v Wright", "Royal British Bank v Turquand"],
      answer: 0,
      wrong: { 1: "Percival v Wright is about to whom directors owe their duties.", 2: "Turquand is about outsiders assuming internal procedures have been followed." },
      why: "In Bushell v Faith (1970) the director's shares carried three votes each on a resolution to remove him, which let him defeat it. The court upheld the clause.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-05", o: "f1c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following does NOT by itself end a person's office as a director?",
      options: ["Resignation by notice to the company", "Removal by the members", "A fall in the company's profits"],
      answer: 2,
      wrong: { 0: "Resignation by notice ends the office.", 1: "Removal by ordinary resolution ends the office." },
      why: "Poor results may lead members to act, but do not by themselves end the office. A director leaves by resigning, removal, retirement, death, disqualification or a ground in the articles.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-06", o: "f1c", type: "match", marks: 1, diff: 2,
      stem: "Who usually makes each appointment under typical articles?",
      rows: ["Appointing a new director at a general meeting", "Filling a sudden vacancy on the board between meetings"],
      cols: ["Members", "Board"],
      answer: [0, 1],
      why: "Members usually appoint directors by ordinary resolution. Articles commonly also let the board appoint a director to fill a vacancy or add to its number.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-07", o: "f1c", type: "mc", marks: 1, diff: 2,
      stem: "A resolution to remove a director requires ________ to be given to the company.\nWhich words correctly complete this sentence?",
      options: ["no notice", "special notice", "the director's consent"],
      answer: 1,
      wrong: { 0: "Removal is a serious step, so the law requires advance special notice.", 2: "The director's consent is not needed; that is the point of removal." },
      why: "Special notice gives the company and the director time to prepare: the director can make written representations and attend to be heard.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-08", o: "f1c", type: "mc", marks: 2, diff: 2,
      stem: "The articles of Frome Valley Ltd say that a director may be removed only by a special resolution. What majority do the members need to remove a director?",
      options: [
        "A special resolution, as the articles say",
        "A unanimous vote, as the articles add to the law",
        "An ordinary resolution, despite the articles",
        "No vote: only the board can remove a director"
      ],
      answer: 2,
      wrong: { 0: "The members' power to remove by ordinary resolution applies whatever the articles say.", 1: "Nothing in the law or the articles calls for unanimity.", 3: "Removal is the members' power; the board cannot take it away." },
      why: "Members can remove a director by ordinary resolution despite anything in the articles or any agreement. Articles cannot raise the majority, though weighted votes can affect the result.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-09", o: "f1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a director removed by the members.\n1. The removal is invalid if the director's service contract has years left to run.\n2. The director may still be able to claim damages for breach of the service contract.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: removal is valid whatever the contract says.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: contract rights survive removal." },
      why: "Members can remove a director whatever any agreement says, but removal does not take away the director's right to compensation or damages for breach of contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-10", o: "f1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following true or false of a director facing removal by the members?",
      rows: [
        "They may ask for written representations to be sent to the members",
        "They have the right to be heard at the meeting",
        "They can block removal by refusing to resign",
        "They must be given the chance to buy the company's shares first"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "The director may circulate representations and speak at the meeting. Removal does not need their agreement, and there is no right to buy shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-11", o: "f1c", type: "mc", marks: 2, diff: 3,
      stem: "Haldon Ltd has 300 shares: Bram Tisdall holds 100 and two others hold 100 each. The articles say that on a resolution to remove a director, that director's shares carry three votes each. The other two members vote to remove Bram. What is the result?",
      options: [
        "Bram is removed, as weighted votes are invalid",
        "Bram is removed, as two of three members voted for it",
        "The resolution fails, but only if the board agrees",
        "The resolution fails, by 300 votes to 200"
      ],
      answer: 3,
      wrong: { 0: "Bushell v Faith upheld such weighted voting clauses.", 1: "Votes are counted by shares and their voting rights, not by heads.", 2: "The board has no say in the members' vote." },
      why: "Bram's 100 shares carry 300 votes against the others' 200. Bushell v Faith (1970) upheld such clauses, so the ordinary resolution fails.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-12", o: "f1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are ways a director may leave office?",
      options: [
        "Retirement by rotation under the articles",
        "A vote of the other directors, where the articles give them no such power",
        "A disqualification order made by the court",
        "A complaint from a customer",
        "The appointment of a new auditor"
      ],
      answer: [0, 2],
      wrong: { 1: "Fellow directors cannot remove a director unless the articles give them that power.", 3: "A complaint may prompt action but does not end the office.", 4: "Changing auditors has no effect on the directors." },
      why: "Directors leave by resignation, retirement (including by rotation), death, disqualification, removal by members, a ground set in the articles, or dissolution.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-13", o: "f1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a safeguard for a director whom the members propose to remove?",
      options: [
        "Special notice of the resolution",
        "The right to circulate written representations",
        "The right to be heard at the meeting",
        "A power to veto the resolution"
      ],
      answer: 3,
      wrong: { 0: "Special notice is one of the safeguards, giving time to respond.", 1: "The director may have written representations circulated to members.", 2: "The director may speak at the meeting on the resolution." },
      why: "The procedure gives the director notice and a fair chance to put their case, but no veto: an ordinary resolution of the members decides.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-14", o: "f1c", type: "match", marks: 2, diff: 2,
      stem: "For each change, say whether it must be notified to the public registry.",
      rows: [
        "A new director is appointed",
        "A director resigns",
        "A director takes a long holiday",
        "A director is removed by the members"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Appointments and every way of leaving office must be notified so that outsiders can see who the directors are. A holiday changes nothing about who holds office.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-15", o: "f1c", type: "mc", marks: 2, diff: 3,
      stem: "Imelda Crowe has a five-year service contract as sales director of Lynchmere Ltd. After one year the members validly pass an ordinary resolution removing her. What is the legal position?",
      options: [
        "The removal is void, so she stays in office for five years",
        "She is removed and loses every claim against the company",
        "She is removed but may claim damages for breach of contract",
        "She stays a director until her contract ends but loses her pay"
      ],
      answer: 2,
      wrong: { 0: "Members may remove a director whatever any agreement says.", 1: "Removal does not take away the right to damages for breach of the service contract.", 3: "Once removed she ceases to be a director at once." },
      why: "Removal by ordinary resolution overrides the contract term, but ending the contract early is a breach, so Imelda may claim damages for her lost contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-01", o: "f1d", type: "mc", marks: 1, diff: 1,
      stem: "The main purpose of disqualifying a director is to ________.\nWhich words correctly complete this sentence?",
      options: ["protect the public", "punish the director", "repay the creditors"],
      answer: 0,
      wrong: { 1: "Disqualification may feel like punishment, but its aim is protection.", 2: "A disqualification order bars a person; it does not pay creditors." },
      why: "Disqualification keeps people whose conduct shows them unfit away from managing companies, protecting creditors, investors and the public.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-02", o: "f1d", type: "mc", marks: 1, diff: 1,
      stem: "A disqualified person may not act as a director without ________.\nWhich words correctly complete this sentence?",
      options: ["the members' consent", "the board's approval", "the court's permission"],
      answer: 2,
      wrong: { 0: "The members cannot override a court order.", 1: "The board has no power to set aside a disqualification." },
      why: "Only the court that controls disqualification can give leave for a disqualified person to take a role the order would otherwise bar.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-03", o: "f1d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following can show that a director is unfit, for the purposes of disqualification?",
      options: [
        "Dishonest conduct only",
        "Serious incompetence, not only dishonesty",
        "Any business decision that turns out badly"
      ],
      answer: 1,
      wrong: { 0: "Serious incompetence can show unfitness too, as Re Barings plc (No 5) shows.", 2: "An honest decision that fails does not by itself show unfitness." },
      why: "Unfitness covers dishonesty and also serious incompetence, such as a failure to understand or supervise the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-04", o: "f1d", type: "mc", marks: 1, diff: 2,
      stem: "Which case shows that a director's serious failure to supervise, without dishonesty, can justify disqualification?",
      options: ["Re D'Jan of London", "Re Barings plc (No 5)", "Regal (Hastings) v Gulliver"],
      answer: 1,
      wrong: { 0: "Re D'Jan is about a director's duty of care, not disqualification.", 2: "Regal (Hastings) is about directors profiting from their position." },
      why: "In Re Barings plc (No 5) (1999) senior managers who failed to supervise a trader whose losses ruined the bank were disqualified for incompetence, not dishonesty.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-05", o: "f1d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a possible result of acting as a director while disqualified?",
      options: [
        "Criminal liability",
        "Personal liability for debts incurred while acting",
        "An automatic right to fees"
      ],
      answer: 2,
      wrong: { 0: "Acting in breach of a disqualification is a crime.", 1: "The person is personally liable for debts run up while acting." },
      why: "Breaking the order brings penalties, not rights to payment: a crime under the CDDA 1986 s.13 and personal liability for debts under s.15.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-06", o: "f1d", type: "match", marks: 1, diff: 2,
      stem: "Is each of the following a ground on which a court may disqualify a person as a director?",
      rows: [
        "Persistent failure to file accounts and returns",
        "Fraudulent trading found in a winding up",
        "Making a single honest business loss"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1],
      why: "Persistent filing default and fraud in a winding up are grounds. An honest loss is a normal business risk and does not by itself show unfitness.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-07", o: "f1d", type: "mc", marks: 1, diff: 2,
      stem: "A disqualified person may not take part ________ in the promotion, formation or management of a company.\nWhich words correctly complete this sentence?",
      options: ["only as a director", "only when paid", "directly or indirectly"],
      answer: 2,
      wrong: { 0: "The bar is wider than the title: any part in management is caught.", 1: "Unpaid involvement in management is barred too." },
      why: "The order covers any part, direct or indirect, in promoting, forming or managing a company, so changing the title or working unpaid does not escape it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-08", o: "f1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a ground on which a court may disqualify a person from acting as a director?",
      options: [
        "Conviction of a serious offence connected with managing a company",
        "Unfit conduct as a director of a company that became insolvent",
        "Being outvoted at board meetings",
        "Persistent default in filing documents with the registry"
      ],
      answer: 2,
      wrong: { 0: "A conviction connected with a company's promotion, formation or management is a ground.", 1: "Unfitness in an insolvent company is a main ground.", 3: "Persistent filing default is a ground." },
      why: "Disqualification follows misconduct or unfitness: crimes, fraud, filing default and unfit management. Losing a board vote is ordinary business, not misconduct.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-09", o: "f1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A disqualified person may act as a company's manager as long as they are not called a director.\n2. A court may allow a disqualified person to act in a particular company.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: any part in management is barred.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the court may give leave." },
      why: "The bar covers any direct or indirect part in management, whatever the title. The court can, however, give leave for a particular role.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-10", o: "f1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about disqualification true or false?",
      rows: [
        "A disqualification order is made by a court",
        "The members can lift a disqualification by ordinary resolution",
        "Disqualification lasts for a period set by the court",
        "Unfitness can be shown by serious incompetence"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Disqualification is ordered by a court for a set period, and only the court can give leave. Unfitness covers incompetence as well as dishonesty.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-11", o: "f1d", type: "mc", marks: 2, diff: 3,
      stem: "Nikolai Ferro was disqualified for five years after his company collapsed. A year later he becomes 'operations adviser' to Brisk Couriers Ltd, attends board meetings and decides which contracts it signs, though he is not a director. Which is correct?",
      options: [
        "He is in breach, as he is taking part in management",
        "He is in breach only if he is paid",
        "He is not in breach, as he holds no directorship",
        "He is not in breach, as the order covered only his old company"
      ],
      answer: 0,
      wrong: { 1: "Payment is irrelevant; taking part in management is enough.", 2: "The bar covers taking part in management, not only being a director.", 3: "A disqualification order bars the person from managing any company." },
      why: "A disqualified person may not take part, directly or indirectly, in managing any company without leave. Deciding contracts and attending board meetings is management, whatever the title.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-12", o: "f1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are barred by a disqualification order, unless the court gives leave?",
      options: [
        "Acting as a director of a company",
        "Owning shares in a listed company",
        "Taking part in forming a new company",
        "Working as a sales assistant in a shop",
        "Voting as a shareholder at a general meeting"
      ],
      answer: [0, 2],
      wrong: { 1: "Holding shares as an investor is not management.", 3: "Ordinary employment with no management role is not barred.", 4: "Voting as a shareholder is not managing the company." },
      why: "The order bars being a director and taking part in promoting, forming or managing a company. It does not stop investing or ordinary work.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-13", o: "f1d", type: "mc", marks: 2, diff: 2,
      stem: "Why does the law allow a court to disqualify a director of an insolvent company whose conduct shows unfitness?",
      options: [
        "To force the director to repay the company's debts",
        "To keep people unfit to manage away from companies",
        "To transfer the director's shares to the creditors",
        "To give the liquidator control of the director's assets"
      ],
      answer: 1,
      wrong: { 0: "Disqualification bars a person; making them pay is a different remedy.", 2: "Disqualification does not affect who owns shares.", 3: "A liquidator controls the company's assets, not the director's." },
      why: "The aim is protection: preventing those whose conduct in a failed company shows them unfit from managing other companies and harming creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-14", o: "f1d", type: "match", marks: 2, diff: 3,
      stem: "Rosalind Kerr has been disqualified. For each plan, say whether she needs the court's leave.",
      rows: [
        "Becoming a director of her brother's company",
        "Buying shares in a large plc as an investment",
        "Helping to form and register a new company she will run",
        "Taking a job stacking shelves at a supermarket"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Being a director or taking part in forming a company is barred without leave. Investing in shares or doing a job with no management role is not.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-15", o: "f1d", type: "mc", marks: 2, diff: 3,
      stem: "Petra Lomax was the director of Glasshouse Events Ltd, which has gone into insolvent liquidation. She kept no proper records, took deposits she knew could not be honoured, and let the company file nothing for years. Which is the most accurate statement?",
      options: [
        "She cannot be disqualified, as she was not convicted of a crime",
        "She can be disqualified only if the members agree",
        "She can be disqualified only if she acted for her own gain",
        "She may be disqualified for conduct showing unfitness"
      ],
      answer: 3,
      wrong: { 0: "Unfitness in an insolvent company is a ground without any criminal conviction.", 1: "Disqualification is a court matter; the members' agreement is not needed.", 2: "Unfitness does not require personal gain or dishonesty." },
      why: "Petra was a director of an insolvent company, and her conduct, including poor records and persistent filing default, shows unfitness. A court may disqualify her.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-01", o: "f1e", type: "mc", marks: 1, diff: 1,
      stem: "Authority that an agent appears to have because the company has held them out as having it is ________ authority.\nWhich word correctly completes this sentence?",
      options: ["express", "apparent", "implied actual"],
      answer: 1,
      wrong: { 0: "Express authority is actually given in words by the company.", 2: "Implied actual authority is really given, by implication from the role." },
      why: "Apparent (ostensible) authority arises from the company's representation to an outsider, who relies on it, even where no actual authority was given.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-02", o: "f1e", type: "mc", marks: 1, diff: 1,
      stem: "A managing director has ________ to make contracts within the usual scope of running the business.\nWhich words correctly complete this sentence?",
      options: ["no authority", "implied actual authority", "authority only in writing"],
      answer: 1,
      wrong: { 0: "Appointing a managing director carries the authority usual for that office.", 2: "Usual authority comes from the appointment; no written grant is needed." },
      why: "By appointing a managing director the board gives them, by implication, the authority usually held by someone in that position.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-03", o: "f1e", type: "mc", marks: 1, diff: 1,
      stem: "What authority does an ordinary director have to bind the company simply by being a director?",
      options: ["Authority for any contract", "Authority for contracts below a set value", "No authority of their own"],
      answer: 2,
      wrong: { 0: "Being a director gives no authority of one's own to bind the company.", 1: "No such value limit gives a single director authority." },
      why: "The board acts collectively. A single director binds the company only with authority the board has given or appears to have given.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-04", o: "f1e", type: "mc", marks: 1, diff: 2,
      stem: "Which case decided that a company was bound where its board knowingly let a director act as managing director without appointing him?",
      options: ["Freeman & Lockyer v Buckhurst Park Properties", "Bushell v Faith", "Re Barings plc (No 5)"],
      answer: 0,
      wrong: { 1: "Bushell v Faith concerns weighted votes on removing a director.", 2: "Re Barings is about disqualification for incompetence." },
      why: "In Freeman & Lockyer (1964) the board let a director act as managing director, so he had apparent authority and the company was bound by his contract with architects.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-05", o: "f1e", type: "mc", marks: 1, diff: 2,
      stem: "Which kind of authority can NOT let a single director bind the company?",
      options: [
        "Actual authority given by the board",
        "Apparent authority from the board's holding out",
        "Authority the director claims for themself"
      ],
      answer: 2,
      wrong: { 0: "Actual authority from the board lets a director bind the company.", 1: "Apparent authority from the company's holding out binds it." },
      why: "An agent cannot create their own authority by claiming it; holding out must come from the company. A director binds the company with actual or apparent authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-06", o: "f1e", type: "match", marks: 1, diff: 2,
      stem: "Match each source to the authority it gives.",
      rows: ["The board's resolution telling a director to sign a lease", "The company letting outsiders believe a director is its chief executive"],
      cols: ["Express actual", "Apparent"],
      answer: [0, 1],
      why: "A resolution authorising a specific act gives express actual authority. A representation by the company to outsiders gives apparent authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-07", o: "f1e", type: "mc", marks: 1, diff: 2,
      stem: "Under the rule in Royal British Bank v Turquand, an outsider may assume that the company's ________ have been followed.\nWhich words correctly complete this sentence?",
      options: ["internal procedures", "published trading forecasts", "tax returns"],
      answer: 0,
      wrong: { 1: "The rule concerns internal procedures for decisions, not forecasts.", 2: "The rule has nothing to do with tax filings." },
      why: "The indoor management rule lets outsiders assume that internal steps, such as a resolution needed under the articles, have been properly taken.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-08", o: "f1e", type: "mc", marks: 2, diff: 2,
      stem: "When may an outsider NOT rely on the rule in Royal British Bank v Turquand?",
      options: [
        "When the company's articles are long",
        "When the outsider knew the procedure was not followed",
        "When the contract was signed by the company's managing director",
        "When the company later regrets the contract"
      ],
      answer: 1,
      wrong: { 0: "The length of the articles does not matter.", 2: "A contract signed by the managing director is the normal case where the rule helps.", 3: "A company's regret does not take away the outsider's protection." },
      why: "The rule protects outsiders acting in good faith. One who knew, or should have suspected, that the internal procedure was not followed cannot rely on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-09", o: "f1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A managing director's usual authority covers contracts within the ordinary scope of running the business.\n2. Apparent authority arises from what the agent tells the outsider.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: apparent authority comes from the company's holding out.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: that is the scope of usual authority." },
      why: "A managing director has implied authority for contracts normally made in running the business. Apparent authority depends on the principal's representation, not on the agent's own claims.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-10", o: "f1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about directors' authority true or false?",
      rows: [
        "The board acting together can bind the company within the powers the articles give",
        "Implied actual authority can arise from the board's conduct over time",
        "Apparent authority needs the outsider to have relied on the company's representation",
        "An outsider must always inspect the board minutes before contracting"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "The board has actual authority under the articles; Hely-Hutchinson shows conduct can create implied actual authority; apparent authority needs reliance. Under Turquand outsiders need not check internal records.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-11", o: "f1e", type: "mc", marks: 2, diff: 3,
      stem: "Lorcan Hewitt is chairman of Corlett plc. The board has for months let him act as its chief executive and approve deals, without formally appointing him. He signs a guarantee for Corlett to support a business partner's loan, and the board has always accepted such deals. Which case most closely supports the view that Corlett is bound?",
      options: [
        "Percival v Wright",
        "Re D'Jan of London",
        "Regal (Hastings) v Gulliver",
        "Hely-Hutchinson v Brayhead"
      ],
      answer: 3,
      wrong: { 0: "Percival v Wright concerns to whom directors owe their duties.", 1: "Re D'Jan concerns the duty of care and skill.", 2: "Regal (Hastings) concerns profiting from a directorship." },
      why: "In Hely-Hutchinson v Brayhead (1968) a chairman acting as de facto chief executive with the board's acquiescence had implied actual authority, arising from that conduct, to give guarantees.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-12", o: "f1e", type: "mr", marks: 2, diff: 2,
      stem: "For apparent authority to bind a company, which TWO of the following are needed?",
      options: [
        "A representation by the company that the agent has authority",
        "A written contract appointing the agent",
        "Reliance on the representation by the outsider",
        "A resolution of the members approving the contract",
        "Payment of a fee to the agent"
      ],
      answer: [0, 2],
      wrong: { 1: "Apparent authority exists precisely where there may be no actual appointment.", 3: "No members' resolution is needed for an ordinary contract.", 4: "Whether the agent is paid is irrelevant to authority." },
      why: "Apparent authority arises where the company, usually through its board, represents that the agent has authority and the outsider relies on that when contracting.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-13", o: "f1e", type: "mc", marks: 2, diff: 2,
      stem: "Halvard Fenn, an ordinary director of Ketley Ltd, has no authority from the board and has never been held out as having any. He signs a contract for Ketley to buy new premises. Which statement is correct?",
      options: [
        "Ketley is bound, as every director is the company's agent",
        "Ketley is not bound unless it later ratifies the contract",
        "Ketley is bound if the price is fair",
        "Ketley is bound once the seller has relied on Halvard's word"
      ],
      answer: 1,
      wrong: { 0: "Being a director gives no authority of one's own to bind the company.", 2: "Fairness of the price does not create authority.", 3: "Apparent authority needs a representation by the company, not by the agent." },
      why: "Without actual or apparent authority Halvard cannot bind Ketley. As with any unauthorised act of an agent, the company may choose to ratify the contract afterwards.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-14", o: "f1e", type: "match", marks: 2, diff: 3,
      stem: "For each case, say whether the company is likely to be bound.",
      rows: [
        "The managing director orders office furniture for the business",
        "An ordinary director, never held out, buys a lorry for the company",
        "A director the board has long allowed to act as managing director signs a supply contract with a supplier who believed he was managing director",
        "An outsider who knew the board had refused permission signs a contract with a director"
      ],
      cols: ["Bound", "Not bound"],
      answer: [0, 1, 0, 1],
      why: "Furniture falls within a managing director's usual authority. An ordinary director has none of their own. Holding out gives apparent authority (Freeman & Lockyer). An outsider who knew of the refusal cannot rely on authority or Turquand.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1e-15", o: "f1e", type: "mc", marks: 2, diff: 3,
      stem: "The articles of Orchard Lane Ltd say that contracts over $50,000 need a board resolution. Saskia Holm, the managing director, signs a $70,000 contract with Varne Supplies, saying the board has approved it. It has not. Varne had no reason to doubt her. Is Orchard Lane bound?",
      options: [
        "No, because the articles set a limit",
        "No, because Varne should have asked for the minutes",
        "Yes, but only if the members later approve",
        "Yes, as Varne may assume the approval was given"
      ],
      answer: 3,
      wrong: { 0: "An internal requirement does not defeat an outsider acting in good faith under Turquand.", 1: "Outsiders need not inspect internal records unless put on inquiry.", 2: "No later approval by members is needed for the outsider to rely on the rule." },
      why: "Under Royal British Bank v Turquand an outsider who has no reason to suspect a problem may assume internal procedures, such as a board resolution, were followed.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-01", o: "f1f", type: "mc", marks: 1, diff: 1,
      stem: "Directors must use their powers only for the ________ for which they were given.\nWhich word correctly completes this sentence?",
      options: ["profit", "purposes", "period"],
      answer: 1,
      wrong: { 0: "A power may be used profitably and still for an improper purpose.", 2: "The duty concerns why a power is used, not how long it lasts." },
      why: "The duty to act within powers includes using powers only for their proper purposes, as Howard Smith v Ampol Petroleum showed for a share issue.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-02", o: "f1f", type: "mc", marks: 1, diff: 1,
      stem: "A director must act in the way most likely to promote the success of the company for the benefit of ________.\nWhich words correctly complete this sentence?",
      options: ["its members as a whole", "its largest shareholder", "the directors themselves"],
      answer: 0,
      wrong: { 1: "The duty is to the members as a whole, not to one shareholder.", 2: "Acting for their own benefit is exactly what the duty forbids." },
      why: "The duty to promote the company's success is judged by the benefit of the members as a whole, while having regard to other interests such as employees and the environment.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-03", o: "f1f", type: "mc", marks: 1, diff: 2,
      stem: "A director profits from an opportunity that came to them as a director, which the company could not have taken itself.\nWhat is the director's position?",
      options: [
        "They must account for the profit",
        "They may keep it, as the company lost nothing",
        "They may keep it if they acted in good faith"
      ],
      answer: 0,
      wrong: { 1: "Regal (Hastings) v Gulliver held directors liable even though the company could not take the opportunity.", 2: "Good faith is no answer; the rule is strict." },
      why: "The no-profit rule is strict. In Regal (Hastings) v Gulliver (1942) directors acting in good faith still had to account for profits made through their position.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-04", o: "f1f", type: "mc", marks: 1, diff: 2,
      stem: "A director with accounting qualifications is judged on the duty of care, skill and diligence by:",
      options: ["the standard of an ordinary director only", "the ordinary standard, raised by her own skill", "her own skill only, even if below the ordinary standard"],
      answer: 1,
      wrong: { 0: "The test also takes account of the greater skill this director actually has.", 2: "There is an objective minimum; lower skill does not lower the standard." },
      why: "The test has two parts: an objective minimum for anyone in the role, and a subjective part raising it for a director's own greater knowledge, skill and experience.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-05", o: "f1f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a factor a director must have regard to when promoting the success of the company?",
      options: [
        "The long-term consequences of decisions",
        "The interests of the company's employees",
        "The director's own career prospects"
      ],
      answer: 2,
      wrong: { 0: "The long-term consequences are listed in s.172.", 1: "The interests of employees are listed in s.172." },
      why: "A director's personal interests are not a factor; putting them first may breach the duty. Section 172 lists the long term, employees, suppliers and customers, the community and environment, reputation and fairness between members.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-06", o: "f1f", type: "match", marks: 1, diff: 2,
      stem: "Match each case to the duty it is best known for.",
      rows: ["Re D'Jan of London", "Industrial Development Consultants v Cooley", "Howard Smith v Ampol Petroleum"],
      cols: ["Care and skill", "Avoiding conflicts", "Proper purposes"],
      answer: [0, 1, 2],
      why: "Re D'Jan: signing a form unread was careless. IDC v Cooley: a director took a contract for himself. Howard Smith: shares were issued for an improper purpose.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-07", o: "f1f", type: "mc", marks: 1, diff: 2,
      stem: "A director who takes a secret commission from a supplier for placing the company's orders breaches the duty not to accept ________.\nWhich words correctly complete this sentence?",
      options: ["benefits from third parties", "a service contract", "shares in the company"],
      answer: 0,
      wrong: { 1: "Executive directors commonly hold service contracts lawfully.", 2: "Directors may hold shares in their company." },
      why: "A director must not accept a benefit from a third party given because of the directorship or anything done as director, such as a secret commission.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-08", o: "f1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the general duties directors owe their company?",
      options: [
        "To exercise independent judgement",
        "To avoid conflicts of interest with the company",
        "To guarantee the company makes a profit",
        "To act within their powers"
      ],
      answer: 2,
      wrong: { 0: "Exercising independent judgement is a general duty.", 1: "Avoiding conflicts of interest is a general duty.", 3: "Acting within powers is a general duty." },
      why: "Directors must act properly, in good faith and with care, but they do not guarantee results. A loss alone is not a breach of duty.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-09", o: "f1f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A director who issues shares for the main purpose of defeating a takeover bid may breach the duty to act within powers.\n2. A director who acts honestly cannot breach the duty to use proper purposes.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: honesty does not cure an improper purpose.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct, as Howard Smith v Ampol Petroleum shows." },
      why: "Issuing shares to alter control rather than to raise capital was an improper purpose in Howard Smith v Ampol Petroleum, even though the directors believed it was for the company's good.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-10", o: "f1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about directors' duties true or false?",
      rows: [
        "A director must declare an interest in a proposed transaction with the company",
        "The duty of care is judged only by what the director personally knows",
        "A director in breach may have to account for profits made",
        "Directors' general duties are owed to the company"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Interests in proposed transactions must be declared. The care test has an objective minimum as well as a subjective part. Account of profits is a remedy, and the duties are owed to the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-11", o: "f1f", type: "mc", marks: 2, diff: 3,
      stem: "Ffion Agbaje, a director of Tarnside Ltd, learns through her work that a rival's factory is for sale cheaply. The board decides Tarnside cannot afford it. Ffion buys it herself and makes a large profit. Which is correct?",
      options: [
        "She is not liable, as Tarnside could not afford the factory",
        "She is not liable, as she acted openly and honestly",
        "She is liable only if Tarnside suffered a loss",
        "She must account for her profit to Tarnside"
      ],
      answer: 3,
      wrong: { 0: "In Regal (Hastings) v Gulliver it did not matter that the company could not take the opportunity.", 1: "Good faith is no defence to the strict rule against profiting from the position.", 2: "The company need not have suffered a loss; the profit itself must be handed over." },
      why: "Ffion learned of the opportunity as a director. Under the duty to avoid conflicts, illustrated by Regal (Hastings) v Gulliver, she must account for the profit, unless the conflict was properly authorised.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-12", o: "f1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are remedies a company may seek against a director who breaches a duty?",
      options: [
        "An account of the profits the director made",
        "A fine paid to the company's auditor",
        "Compensation for the company's loss",
        "Transfer of the director's home to the members",
        "Cancellation of the company's registration"
      ],
      answer: [0, 2],
      wrong: { 1: "Auditors have no claim arising from a director's breach of duty to the company.", 3: "Remedies are owed to the company, and none transfers a director's home to members.", 4: "Ending the company's existence is not a remedy for a director's breach." },
      why: "Civil remedies for breach of duty include an account of profits, compensation (damages), setting aside a contract and an injunction.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-13", o: "f1f", type: "mc", marks: 2, diff: 3,
      stem: "Dorian Achebe is a non-executive director of Pellworth plc and a qualified accountant. At a board meeting he approves accounts that contain an obvious error any accountant would spot. A director without his training might have missed it. How will the court judge his care, skill and diligence?",
      options: [
        "By the standard of a non-executive with no training, as NEDs owe less",
        "By the standard for his role, raised by his skill as an accountant",
        "Only by what Dorian himself believed was reasonable",
        "By the standard of a full-time finance director in every case"
      ],
      answer: 1,
      wrong: { 0: "Non-executives owe the same duty, and the test also takes account of Dorian's skill.", 2: "The test is not his own belief; it has an objective minimum and a subjective raising.", 3: "The objective part looks at the functions this director carries out, raised by his own skill." },
      why: "The test sets an objective minimum for a person in his position and raises it for the general knowledge, skill and experience he actually has. As an accountant, he should have spotted the error.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-14", o: "f1f", type: "match", marks: 2, diff: 2,
      stem: "Match each conduct to the duty it mainly breaches.",
      rows: [
        "Voting at board meetings exactly as a major customer instructs",
        "Taking a bribe from a supplier for placing orders",
        "Signing an important form without reading it",
        "Issuing shares to keep the current board in control"
      ],
      cols: ["Independent judgement", "Benefits from third parties", "Care and skill", "Within powers"],
      answer: [0, 1, 2, 3],
      why: "Following an outsider's orders fails independent judgement; a bribe is a benefit from a third party; signing unread fails care and skill; using a share issue to keep control is an improper purpose.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-15", o: "f1f", type: "mc", marks: 2, diff: 2,
      stem: "Kwame Hollis, managing director of Severn Glaze Ltd, is approached by a client about a large contract. He tells the board nothing, resigns claiming ill health, and takes the contract through his own firm. Which case is closest to these facts?",
      options: [
        "Percival v Wright",
        "Re D'Jan of London",
        "Freeman & Lockyer v Buckhurst Park Properties",
        "Industrial Development Consultants v Cooley"
      ],
      answer: 3,
      wrong: { 0: "Percival v Wright concerns duties to individual shareholders.", 1: "Re D'Jan concerns care and skill.", 2: "Freeman & Lockyer concerns apparent authority, not conflicts." },
      why: "In IDC v Cooley (1972) a managing director who resigned on false grounds to take a contract offered to him personally had to account for his profit for breaching the duty to avoid conflicts.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-01", o: "f1g", type: "mc", marks: 1, diff: 1,
      stem: "A company's purchase of a valuable non-cash asset from one of its directors is a ________.\nWhich words correctly complete this sentence?",
      options: ["fixed charge over company property", "substantial property transaction", "pre-incorporation contract"],
      answer: 1,
      wrong: { 0: "A fixed charge is security over property, not a sale to or from a director.", 2: "A pre-incorporation contract is made before a company exists." },
      why: "A deal in which a company buys from or sells to a director, or a connected person, a non-cash asset of substantial value is a substantial property transaction.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-02", o: "f1g", type: "mc", marks: 1, diff: 1,
      stem: "A substantial property transaction with a director needs the approval of ________.\nWhich words correctly complete this sentence?",
      options: ["the board", "the auditor", "the members"],
      answer: 2,
      wrong: { 0: "The board includes the conflicted director, so its approval is not enough.", 1: "The auditor reports on the accounts and approves no transactions." },
      why: "Because a director is on both sides, the law gives the decision to the members, who can judge the deal independently.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-03", o: "f1g", type: "mc", marks: 1, diff: 2,
      stem: "What is the status of a substantial property transaction made without the required approval?",
      options: ["Void and of no effect", "Voidable at the company's choice", "Valid and binding on the company"],
      answer: 1,
      wrong: { 0: "The deal is voidable at the company's choice, not automatically void.", 2: "The company may set the deal aside; it is not simply binding." },
      why: "An unapproved substantial property transaction is voidable by the company, which may choose to keep it; the director must also account for gains and make good losses.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-04", o: "f1g", type: "mc", marks: 1, diff: 2,
      stem: "Why does the law require members' approval for certain deals between a company and its directors?",
      options: ["Directors cannot sign contracts", "The members manage the company day to day", "A director is on both sides of the deal"],
      answer: 2,
      wrong: { 0: "Directors sign contracts for the company all the time.", 1: "The board, not the members, usually manages the company." },
      why: "In these deals the director's personal interest conflicts with the duty to the company, so the members, not the conflicted board, decide.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-05", o: "f1g", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a connected person of a director for these controls?",
      options: ["The director's spouse", "A company the director controls", "A customer the director once met"],
      answer: 2,
      wrong: { 0: "A spouse is a connected person.", 1: "A company the director controls is a connected person." },
      why: "A passing acquaintance has no connection the law recognises. Connected persons include close family and companies a director controls, so the controls cannot be dodged by dealing through them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-06", o: "f1g", type: "match", marks: 1, diff: 2,
      stem: "Match each unapproved arrangement to its usual consequence.",
      rows: ["A long service contract guaranteed beyond the set period", "A substantial property transaction"],
      cols: ["Company can end it on reasonable notice", "Voidable by the company"],
      answer: [0, 1],
      why: "Without approval, the long-term guarantee in a service contract does not bind the company, which can end it on reasonable notice. An unapproved property deal is voidable.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-07", o: "f1g", type: "mc", marks: 1, diff: 2,
      stem: "A director who has an interest in a proposed contract with the company must ________ the interest to the other directors.\nWhich word correctly completes this sentence?",
      options: ["declare", "transfer", "conceal"],
      answer: 0,
      wrong: { 1: "There is nothing to transfer; the duty is to disclose.", 2: "Hiding the interest would be a breach." },
      why: "Directors must declare the nature and extent of any direct or indirect interest in a proposed transaction or arrangement with the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-08", o: "f1g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT usually need the members' approval?",
      options: [
        "A loan by the company to a director",
        "A director's service contract that is guaranteed for a long fixed period",
        "The purchase of a substantial asset from a director",
        "A director buying from the company's shop at the normal price"
      ],
      answer: 3,
      wrong: { 0: "Loans to directors are controlled and need the members' approval.", 1: "Long guaranteed service contracts need the members' approval.", 2: "A substantial property transaction needs the members' approval." },
      why: "Members must approve loans, long guaranteed service contracts and substantial property deals. A small purchase on ordinary terms is not a substantial property transaction.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-09", o: "f1g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The controls on substantial property transactions can be avoided by selling the asset to the director's spouse.\n2. An unapproved substantial property transaction may leave the director liable to make good the company's loss.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the rules cover connected persons such as a spouse.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the director must account for gains and indemnify losses." },
      why: "The controls extend to connected persons. Where the deal is not approved, the director is liable to account for any gain and to make good any loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-10", o: "f1g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about dealings with directors true or false?",
      rows: [
        "A payment to a director for loss of office, beyond legal entitlement, needs members' approval",
        "Declaring an interest to the board is always enough for a substantial property transaction",
        "A loan to a director to meet expenses of the company's business may fall within an exception",
        "The members may approve a long service contract for a director"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Members must approve loss-of-office payments and long contracts, and may do so. Declaring an interest does not replace members' approval of a property deal. Small advances for business expenses are an exception for loans.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-11", o: "f1g", type: "mc", marks: 2, diff: 3,
      stem: "The board of Corriemoor Ltd sells a valuable office building to Leopold Sandoval, one of its directors, at well below its value. Leopold declared his interest at the board meeting. The members were not asked. Which is correct?",
      options: [
        "The sale is valid, as Leopold properly declared his interest to the board",
        "The sale is void, and Leopold commits no other wrong",
        "The sale stands, but only the auditor may challenge it",
        "The sale is voidable, and Leopold may have to account for his gain"
      ],
      answer: 3,
      wrong: { 0: "Declaring an interest does not replace the members' approval.", 1: "The deal is voidable, not void, and Leopold is liable for his gain.", 2: "The company, not the auditor, may avoid the deal." },
      why: "This is a substantial property transaction needing members' approval. Without it, the sale is voidable by the company and Leopold must account for any gain and make good any loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-12", o: "f1g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are controlled because a director may have a personal interest that conflicts with the company's?",
      options: [
        "A loan by the company to a director",
        "The company's sale of goods to an unconnected customer",
        "A long guaranteed service contract for a director",
        "The appointment of an auditor",
        "The payment of a dividend to all members"
      ],
      answer: [0, 2],
      wrong: { 1: "An ordinary sale to an unconnected customer involves no director's interest.", 3: "Appointing an auditor is a members' decision but not a deal with a director.", 4: "A dividend to all members equally is not a deal with a director." },
      why: "Loans to directors and long service contracts benefit a director personally, so members must approve them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-13", o: "f1g", type: "mc", marks: 2, diff: 3,
      stem: "Ingrid Lowther's service contract as director of Fellbeck Ltd guarantees her the job for a long fixed term that needed members' approval, and the company cannot end it early by notice. The members never approved it. What is the effect?",
      options: [
        "The whole contract is void, so Ingrid must repay her salary",
        "The contract binds the company for the full term",
        "Fellbeck may end the contract on reasonable notice",
        "Ingrid stops being a director automatically"
      ],
      answer: 2,
      wrong: { 0: "Only the long-term guarantee fails; the contract itself, and past pay, stand.", 1: "Without approval, the guaranteed term does not bind the company.", 3: "The contract's terms do not affect whether she holds office." },
      why: "A long guaranteed term that the members have not approved does not bind the company. The contract is treated as one the company can end by reasonable notice.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-14", o: "f1g", type: "match", marks: 2, diff: 2,
      stem: "For each arrangement, say whether it is likely to need the members' approval.",
      rows: [
        "Sale of a factory by the company to a director's son",
        "Guarantee by the company of a bank loan to a director",
        "Purchase of stationery from an unconnected supplier",
        "Payment to a director, on leaving, above what her contract entitles her to"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "A substantial deal with a connected person, security for a director's borrowing, and an extra loss-of-office payment all need members' approval. Ordinary purchases from outsiders do not.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-15", o: "f1g", type: "mc", marks: 2, diff: 2,
      stem: "The board of Ambleside Tools Ltd wants to buy a warehouse from a company wholly owned by Harriet Quist, one of its directors. What must happen for the deal to be fully protected?",
      options: [
        "Harriet must declare her interest and the members must approve",
        "Harriet must resign as a director before the sale",
        "The board alone must approve it, as long as Harriet does not vote",
        "The auditor must sign the contract"
      ],
      answer: 0,
      wrong: { 1: "Resignation is not required; the safeguard is disclosure and members' approval.", 2: "Board approval alone is not enough for a substantial property deal with a connected person.", 3: "Auditors do not approve or sign company contracts." },
      why: "A company Harriet controls is a connected person, so buying a substantial asset from it is a substantial property transaction needing members' approval, and Harriet must declare her interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-16", o: "f1c", type: "mc", marks: 1, diff: 2,
      stem: "A company must notify the Registrar of Companies of a change among its directors within ________.\nWhich words correctly complete this sentence?",
      options: ["14 days", "21 days", "28 days"],
      answer: 0,
      wrong: { 1: "21 days is the notice for a public company's AGM, not the filing period.", 2: "28 days is the special notice for a resolution to remove a director." },
      why: "Under the Companies Act 2006 s.167, a company notifies the Registrar of the appointment of a director, or a director ceasing to hold office, within 14 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-16", o: "f1d", type: "mc", marks: 1, diff: 2,
      stem: "When the court finds a director of an insolvent company unfit under the Company Directors Disqualification Act 1986 s.6, it must disqualify them for at least ________.\nWhich words correctly complete this sentence?",
      options: ["one year", "two years", "five years"],
      answer: 1,
      wrong: { 0: "One year is below the minimum the Act sets.", 2: "Five years is the maximum for persistent filing default, not the s.6 minimum." },
      why: "Disqualification under s.6 is mandatory once unfitness is found: at least two years and at most 15 years.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-17", o: "f1d", type: "mc", marks: 1, diff: 3,
      stem: "Under the Company Directors Disqualification Act 1986 s.3, persistent default in filing documents with the Registrar is conclusively proved by ________ defaults within five years.\nWhich word correctly completes this sentence?",
      options: ["two", "three", "five"],
      answer: 1,
      wrong: { 0: "Two defaults are not enough for the conclusive proof in s.3.", 2: "Five is the number of years, not the number of defaults." },
      why: "Under s.3, three or more defaults in five years conclusively show persistent default, and the court may disqualify for up to five years.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-18", o: "f1d", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about the Company Directors Disqualification Act 1986:\n1. The longest disqualification for unfitness under s.6 is 15 years.\n2. The Secretary of State may accept a disqualification undertaking instead of applying to the court.\n3. A person who acts as a director while disqualified is personally liable for the company's debts incurred while acting.\nWhich statements are correct?",
      options: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"],
      answer: 3,
      wrong: { 0: "Statement 3 is also correct: s.15 makes the person personally liable.", 1: "Statement 2 is also correct: s.1A allows undertakings.", 2: "Statement 1 is also correct: the s.6 range is two to 15 years." },
      why: "Section 6 sets two to 15 years; s.1A lets the Secretary of State accept an undertaking with the same effect as an order; s.15 makes a person acting while disqualified personally liable.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-19", o: "f1d", type: "match", marks: 2, diff: 3,
      stem: "Match each ground of disqualification under the Company Directors Disqualification Act 1986 to the longest period the court may order.",
      rows: [
        "Persistent default in filing with the Registrar (s.3)",
        "Unfitness as a director of an insolvent company (s.6)",
        "Fraud found in a winding up (s.4)"
      ],
      cols: ["Five years", "Ten years", "15 years"],
      answer: [0, 2, 2],
      why: "Persistent filing default carries at most five years. Unfitness under s.6 and fraud in a winding up under s.4 carry up to 15 years.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-16", o: "f1f", type: "match", marks: 2, diff: 2,
      stem: "Match each directors' duty to its section of the Companies Act 2006.",
      rows: [
        "To promote the success of the company",
        "To exercise reasonable care, skill and diligence",
        "To avoid conflicts of interest"
      ],
      cols: ["s.174", "s.175", "s.172"],
      answer: [2, 0, 1],
      why: "The general duties run from s.171 to s.177: within powers (s.171), promote success (s.172), independent judgement (s.173), care, skill and diligence (s.174), avoid conflicts (s.175), no third-party benefits (s.176) and declare interests (s.177).",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-16", o: "f1g", type: "mc", marks: 2, diff: 3,
      stem: "Under the Companies Act 2006, a non-cash asset bought from a director is substantial, and needs the members' approval, if its value is more than ________, or more than 10% of the company's asset value and over £5,000.\nWhich figure correctly completes this sentence?",
      options: ["£10,000", "£50,000", "£100,000", "£250,000"],
      answer: 2,
      wrong: { 0: "£10,000 is the limit for small loans to directors.", 1: "£50,000 is the limit for money advanced for business expenses.", 3: "£250,000 is not a figure the Act uses here." },
      why: "Under s.191, an asset is of substantial value if it is worth more than £100,000, or more than 10% of the company's asset value and more than £5,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1g-17", o: "f1g", type: "mc", marks: 1, diff: 2,
      stem: "Under the Companies Act 2006 s.188, a director's service contract guaranteed to last more than ________ needs the members' approval.\nWhich words correctly complete this sentence?",
      options: ["one year", "two years", "five years"],
      answer: 1,
      wrong: { 0: "One year is shorter than the limit the Act sets.", 2: "Five years was the limit under older law; the Companies Act 2006 sets two." },
      why: "A guaranteed term of more than two years needs approval by the members. Without it, the company may end the contract at any time on reasonable notice.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-17", o: "f1c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a requirement of the Companies Act 2006 for the directors of a private company?",
      options: ["At least one director", "At least one director who is a natural person", "At least two directors"],
      answer: 2,
      wrong: { 0: "A private company must have at least one director (s.154).", 1: "At least one director must be a natural person (s.155)." },
      why: "Two directors are required only for a public company. A private company needs one director, and at least one director must be a natural person.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "f1b-16", o: "f1b", type: "mc", marks: 2, diff: 3,
      stem: "Rhiannon is not a director of Selby Ltd, but she holds 90% of its shares, and for years its three directors have done whatever she tells them about the company's affairs. She takes no part in board meetings and has never been appointed or held out as a director. Which statement is correct?",
      options: [
        "She is a de facto director, and the directors' general duties apply to her",
        "She is a shadow director, and the directors' general duties apply to her",
        "She is a shadow director, but the directors' general duties do not apply to her",
        "She is a de jure director, as the board acts on her instructions"
      ],
      answer: 1,
      wrong: { 0: "A de facto director acts as a director and is held out as one; Rhiannon stays in the background.", 2: "The general duties apply to a shadow director so far as they are capable of applying.", 3: "A de jure director is one validly appointed, which Rhiannon never was." },
      why: "A person on whose directions the directors are accustomed to act is a shadow director, and the general duties of directors apply to a shadow director so far as they can.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1c-18", o: "f1c", type: "mc", marks: 1, diff: 2,
      stem: "Ottoline holds 30% of the shares in Pendle Ltd and has the support of members holding a further 25%, but she cannot reach 75% of the votes. She wants to remove Quentin, a director whose service contract has three years to run. The articles say nothing about removal. Which of the following is correct?",
      options: [
        "An ordinary resolution with special notice can remove him",
        "Only a special resolution, passed by 75% of votes, can remove him",
        "No resolution can remove him before his contract ends"
      ],
      answer: 0,
      wrong: { 1: "Section 168 needs only an ordinary resolution, whatever the articles say.", 2: "Members can remove a director at any time; the contract gives Quentin a claim for damages, not his office." },
      why: "Under the Companies Act 2006 s.168 members may remove a director by ordinary resolution at a meeting, with 28 days' special notice. Quentin keeps any claim for breach of his service contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1d-20", o: "f1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the disqualification of directors true or false?",
      rows: [
        "A court may disqualify a person it finds liable for wrongful trading",
        "A person may be disqualified for persistent failure to file documents with the Registrar",
        "Acting as a director while disqualified is a criminal offence",
        "A person who acts while disqualified can be personally liable for the company's debts run up then"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true under the Company Directors Disqualification Act 1986: s.10 (fraudulent or wrongful trading), s.3 (persistent default), s.13 (the offence) and s.15 (personal liability).",
      rev: ['solve', 'fact']
    },
    {
      id: "f1f-17", o: "f1f", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are general duties of directors under the Companies Act 2006?",
      options: [
        "To promote the success of the company for the benefit of its members as a whole",
        "To promote the interests of the member who appointed the director",
        "To exercise independent judgement",
        "To follow the instructions of the largest shareholder"
      ],
      answer: [0, 2],
      wrong: { 1: "A director's duties are owed to the company, not to the member who appointed them.", 3: "Following a shareholder's orders is the opposite of the duty to exercise independent judgement." },
      why: "The general duties include promoting the success of the company for its members as a whole (s.172) and exercising independent judgement (s.173).",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f1-01", area: "f", o: ["f1c", "f1e", "f1f"],
      scenario: "Bellcourt Ltd makes garden furniture. Its board has four directors. Yolanda Pike has never been appointed managing director, but for two years the board has let her run the business and sign contracts as 'managing director'. Last month she ordered a $40,000 timber-drying machine from Sandrock Engineering, which believed she was managing director. Another director, Aurelio Mendes, learned through his work for Bellcourt that a rival's sawmill was for sale. The board said Bellcourt could not afford it, so Aurelio bought it himself and has made a large profit. The members are angry and want to remove Aurelio. His service contract has three years left to run, and the articles say a director can be removed only by a unanimous vote.",
      items: [
        {
          id: "mtq-f1-01-1", type: "mc", marks: 2, diff: 2,
          stem: "Is Bellcourt bound by the contract with Sandrock Engineering?",
          options: [
            "No, because Yolanda was never appointed managing director",
            "No, because only the full board can order machinery",
            "Yes, as the board held her out as managing director",
            "Yes, but only if the members ratify the contract"
          ],
          answer: 2,
          wrong: { 0: "Apparent authority does not need an appointment; it arises from the board's holding out.", 1: "A managing director usually has authority to buy equipment for the business.", 3: "The company is bound through apparent authority without ratification." },
          why: "As in Freeman & Lockyer v Buckhurst Park Properties, the board knowingly let Yolanda act as managing director. Buying machinery is within that usual role, and Sandrock relied on it, so Bellcourt is bound.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f1-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about Aurelio's purchase of the sawmill are correct?",
          options: [
            "Aurelio has no liability because Bellcourt could not afford the sawmill",
            "Aurelio may have to account to Bellcourt for his profit",
            "Aurelio's honesty is a complete defence",
            "The opportunity came to Aurelio through his position as a director",
            "Aurelio owes his duties to each member personally"
          ],
          answer: [1, 3],
          wrong: { 0: "Regal (Hastings) v Gulliver shows the company's inability to take the opportunity is no defence.", 2: "The rule against profiting from the position applies even to directors acting in good faith.", 4: "Directors' duties are owed to the company, not to each member." },
          why: "Aurelio learned of the sawmill as a director, so exploiting it breached the duty to avoid conflicts. He must account for the profit, whatever the company's finances or his good faith.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f1-01-3", type: "match", marks: 2, diff: 3,
          stem: "Are the following statements about removing Aurelio correct?",
          rows: [
            "The members can remove him by ordinary resolution despite the articles",
            "Special notice of the resolution is needed",
            "The members may use a written resolution to avoid a meeting",
            "Removal ends any claim he has for breach of his service contract"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 1],
          why: "Members can remove a director by ordinary resolution, with special notice, whatever the articles or his contract say. Because he has the right to be heard, a meeting is needed, and his claim for damages under the contract survives.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-f1-02", area: "f", o: ["f1c", "f1d", "f1g"],
      scenario: "Ostrava Kitchens Ltd has three directors: Bettina Marsh, the managing director, Callum Reyes and Ines Haldane. Members holding 60% of the votes want to remove Callum before his term ends. Two years ago Ines was a director of Quayside Interiors Ltd, which went into insolvent liquidation; its liquidator reports that she let it keep taking customers' deposits when it could not supply them. Bettina has agreed to buy from Ostrava a warehouse worth £180,000. Ostrava's net assets are £2m. The articles say nothing on any of these matters.",
      items: [
        {
          id: "mtq-f1-02-1", type: "mc", marks: 2, diff: 2,
          stem: "What must the members do to remove Callum?",
          options: [
            "Pass an ordinary resolution at a meeting, on 28 days' special notice",
            "Pass a special resolution at a general meeting, called on 14 days' notice",
            "Pass a written resolution of members holding 60% of the votes",
            "Ask the board to dismiss him by a majority of the directors"
          ],
          answer: 0,
          wrong: { 1: "Removal needs only an ordinary resolution, but special notice of 28 days.", 2: "Removal cannot be done by written resolution, as Callum has the right to be heard.", 3: "Removal under s.168 is the members' power, not the board's." },
          why: "Under the Companies Act 2006 s.168, members remove a director by ordinary resolution at a meeting; s.312 requires 28 days' special notice, and the director may be heard.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f1-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements about disqualifying Ines are correct?",
          options: [
            "The Secretary of State may apply to the court under the Company Directors Disqualification Act 1986 s.6",
            "If the court finds her unfit, it must disqualify her for at least two years",
            "The court may disqualify her for up to 25 years",
            "She can be disqualified only if she acted dishonestly",
            "Only Quayside's creditors may apply for her disqualification"
          ],
          answer: [0, 1],
          wrong: { 2: "The longest period under s.6 is 15 years.", 3: "Unfitness can be shown by serious incompetence as well as dishonesty.", 4: "Applications under s.6 are made by the Secretary of State, not by creditors." },
          why: "Within three years of the insolvency, the Secretary of State may apply under s.6. A court that finds unfitness must disqualify for two to 15 years.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f1-02-3", type: "mc", marks: 2, diff: 3,
          stem: "What approval does Bettina's purchase of the warehouse need?",
          options: [
            "Approval by an ordinary resolution of Ostrava's members",
            "Only the board's approval, once Bettina declares her interest",
            "Approval by a special resolution of Ostrava's members",
            "No approval, as it is under 10% of Ostrava's net assets"
          ],
          answer: 0,
          wrong: { 1: "Declaring the interest to the board is needed but is not enough for a substantial property transaction.", 2: "The Act requires a resolution of the members, which is an ordinary resolution unless the articles say more.", 3: "The asset is worth more than £100,000, so it is substantial whatever the 10% test shows." },
          why: "£180,000 is more than £100,000, so the purchase is a substantial property transaction under the Companies Act 2006 s.190 and needs approval by a resolution of the members, an ordinary resolution.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
