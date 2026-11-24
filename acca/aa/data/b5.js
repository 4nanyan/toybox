// ACCA AA part B5: Fraud, laws and regulations. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).b5 = {
  lessons: {
    b5a: {
      cap: "Fraud and the plan",
      tldr: "A risk of fraud is a significant risk: it calls for more scepticism, senior staff, unpredictable tests and more, later work.",
      icon: "warning",
      points: [
        { h: "Fraud and error", t: "**Fraud** is an **intentional** act involving deception to gain an unjust or illegal advantage; **error** is **unintentional**. Both can cause material misstatement, and the auditor plans for both." },
        { h: "Two kinds of fraud", t: "ISA 240 deals with **fraudulent financial reporting** (making the statements misleading, such as overstated profit) and **misappropriation of assets** (theft, such as stolen inventory or false payroll)." },
        { h: "The fraud triangle", t: "Fraud risk factors fall into three groups: **incentive or pressure** (targets, covenants), **opportunity** (weak controls, cash) and **attitude or rationalisation** (a view that the rules do not matter)." },
        { h: "Required steps", t: "Keep **professional scepticism**; hold a **team discussion** of how fraud could happen; **inquire** of management, those charged with governance and internal audit; look for **risk factors**." },
        { h: "Two presumed risks", t: "The auditor **presumes** a fraud risk in **revenue recognition**, which may be rebutted with documented reasons. The risk of **management override** of controls is present in **every** audit and cannot be rebutted." },
        { h: "Overall responses", t: "**More experienced** staff and **closer supervision**, **unpredictable** procedures (unannounced visits, unusual items), and a careful look at management's choice of **accounting policies**." },
        { h: "Answering override", t: "Every audit must **test journal entries** and adjustments, **review estimates for bias**, and evaluate the **business reason** for significant unusual transactions." },
        { h: "More, later, better work", t: "Fraud risks are treated as **significant risks**: more **substantive** work, **larger samples**, work **at or near the year end**, and more **external** evidence such as confirmations." }
      ],
      visual: {
        kind: "cycle", title: "The fraud triangle",
        steps: [
          { h: "Incentive or pressure", t: "Bonuses, targets, covenants, personal debt" },
          { h: "Opportunity", t: "Weak controls, cash, poor oversight" },
          { h: "Attitude", t: "A belief that it is justified or harmless" }
        ]
      },
      terms: [
        { t: "Fraud", d: "An intentional act by one or more people involving deception to obtain an unjust or illegal advantage." },
        { t: "Error", d: "An unintentional misstatement, including leaving out an amount or a disclosure." },
        { t: "Fraudulent financial reporting", d: "Intentional misstatements or omissions in the financial statements to deceive users." },
        { t: "Misappropriation of assets", d: "Theft of an entity's assets, often hidden by false records." },
        { t: "Management override", d: "Management bypassing controls that otherwise seem to work, for example by posting false journals." }
      ],
      example: {
        scenario: "Pickerell Co's directors will share a bonus if profit before tax exceeds $5m, and the bank loan needs profit of $4.5m. The finance director posts all year-end journals herself, and nobody reviews them. Draft profit is $5.1m.",
        steps: [
          "Incentive: the bonus and the covenant both reward a higher profit.",
          "Opportunity: the finance director posts journals with no review, so she could override controls.",
          "Response at the statement level: more senior staff, more supervision, more scepticism.",
          "Procedures: test year-end journals, review estimates such as provisions and allowances for bias, extend revenue cut-off testing.",
          "Treat these as significant risks: do more of the work at the year end and seek external evidence."
        ],
        answer: "The fraud risk changes the strategy (staffing and supervision) and the extent of work (journals, estimates and cut-off tested in depth)."
      },
      traps: [
        { wrong: "Revenue fraud risk can never be rebutted.", right: "It can be rebutted with documented reasons; management override cannot." },
        { wrong: "An honest past means no scepticism is needed.", right: "Scepticism is kept whatever the auditor's past experience of management's honesty." },
        { wrong: "Fraud risk means more tests of controls.", right: "Fraud often overrides controls, so the response leans on substantive work." },
        { wrong: "Unpredictability means skipping planned work.", right: "It means adding unexpected tests, sites or timing, not dropping work." }
      ],
      check: {
        q: "Which fraud risk is present in every audit and cannot be rebutted?",
        options: ["Revenue recognition", "Management override of controls", "Theft of inventory"],
        answer: 1,
        why: "ISA 240 treats management override as a risk in every entity, answered by testing journals, estimates and unusual transactions."
      }
    },
    b5b: {
      cap: "Who must stop fraud",
      tldr: "Management and governance must prevent and detect fraud; the auditor seeks reasonable assurance and reports what it finds.",
      icon: "shield",
      points: [
        { h: "Management's job", t: "The **primary** responsibility for **preventing and detecting** fraud lies with **those charged with governance** and **management**: a culture of honesty, and controls that make fraud hard and catch it." },
        { h: "Those charged with governance", t: "They **oversee** management, including the risk that management **overrides** controls or manipulates the statements." },
        { h: "The external auditor", t: "Must obtain **reasonable assurance** that the statements as a whole are free from **material** misstatement, whether from fraud or error. It does **not** have to prevent fraud." },
        { h: "Inherent limitations", t: "Fraud is **hidden** by forgery, collusion and false explanations, so it is harder to find than error, and **management fraud** harder than employee fraud. An audit may miss it even when done properly." },
        { h: "Reporting what is found", t: "Tell the **right level of management** promptly; tell **those charged with governance** where management or key staff are involved or the fraud is material. Obtain **written representations** about fraud." },
        { h: "Outside the entity", t: "Report to an **authority** where law or regulation requires it, which can **override** confidentiality; take **legal advice** if unsure. In rare cases the auditor may **withdraw**." },
        { h: "Internal audit's role", t: "Internal audit has **no legal duty**, but it helps management: it **assesses** controls against fraud, **investigates** suspected frauds and reports to the **audit committee**. It needs enough knowledge to recognise signs of fraud." }
      ],
      visual: {
        kind: "compare", title: "Fraud: who does what",
        cols: ["Prevent and detect", "Assurance", "Report to"],
        rows: [
          { h: "Management", cells: ["Primary duty, with controls", "No", "Board and audit committee"] },
          { h: "Governance", cells: ["Oversee management", "No", "Shareholders"] },
          { h: "External auditor", cells: ["No duty to prevent", "Reasonable, material fraud only", "Management, governance, authorities"] },
          { h: "Internal audit", cells: ["Helps: tests controls, investigates", "To management, not an opinion", "Audit committee"] }
        ]
      },
      terms: [
        { t: "Those charged with governance", d: "The people who oversee the entity's direction and accountability, such as the board or an audit committee." },
        { t: "Reasonable assurance", d: "A high, but not absolute, level of assurance." },
        { t: "Written representation", d: "A letter from management to the auditor confirming certain matters, such as that all known frauds have been disclosed." },
        { t: "Collusion", d: "Two or more people working together in secret to commit and hide a fraud." }
      ],
      example: {
        scenario: "During the audit of Thrumwell Co, the team finds that the sales director has been approving refunds to a company owned by his wife. The amounts are below materiality, but the director sits on the board.",
        steps: [
          "Responsibility: preventing and detecting this was for management and those charged with governance.",
          "The auditor's duty is reasonable assurance on material misstatement, but a fraud involving a director is significant whatever its size.",
          "Reporting: because a director is involved, the auditor tells those charged with governance, such as the audit committee, not only the finance team.",
          "The auditor reconsiders the reliability of management's representations and of other evidence.",
          "It considers whether the law requires a report to an outside authority, taking legal advice if needed."
        ],
        answer: "The auditor reports the fraud to those charged with governance and reassesses its evidence, though preventing the fraud was never its duty."
      },
      traps: [
        { wrong: "Auditors must prevent fraud.", right: "Prevention and detection are management's and governance's responsibility." },
        { wrong: "An unmodified opinion means no fraud.", right: "It gives reasonable assurance only; a well-hidden fraud may be missed." },
        { wrong: "Confidentiality always stops reporting.", right: "Law or regulation can require reports to an authority, overriding it." },
        { wrong: "Internal audit gives an opinion on fraud.", right: "It helps management with controls and investigations; it gives no audit opinion." }
      ],
      check: {
        q: "Who has the primary responsibility for preventing and detecting fraud?",
        options: ["The external auditor", "Management and those charged with governance", "The internal audit function"],
        answer: 1,
        why: "ISA 240 places the primary responsibility on those charged with governance and management."
      }
    },
    b5c: {
      cap: "Laws and regulations",
      tldr: "ISA 250 splits laws into two groups, sets the work for each, and says how to respond, and whom to tell, when a breach is found.",
      icon: "law",
      points: [
        { h: "Management's job", t: "**Management**, overseen by **those charged with governance**, must make sure the entity **complies** with laws and regulations. The auditor is **not** responsible for preventing non-compliance and cannot find every breach." },
        { h: "Laws with a direct effect", t: "Laws that directly affect **material amounts and disclosures**, such as **tax** and **pension** law: the auditor obtains **sufficient appropriate evidence** of compliance." },
        { h: "Other laws", t: "Laws fundamental to the **business** but not to the figures, such as an **operating licence**, safety or environmental rules: the auditor **inquires** of management and governance and **inspects correspondence** with regulators." },
        { h: "On a suspected breach", t: "Understand the **nature and circumstances**, get information to judge the **effect** on the statements (fines, provisions, going concern), and **discuss** it with management and governance, unless that would tip off." },
        { h: "Who to tell", t: "Tell **those charged with governance** unless clearly inconsequential. If they are involved, go to the **next level**, such as the audit committee; if there is none, take **legal advice**." },
        { h: "Outside authorities", t: "Consider reporting to an **authority** where law requires it or it is in the **public interest**; the IESBA Code's **NOCLAR** section guides this and can **override confidentiality**." },
        { h: "Money laundering", t: "A suspicion of money laundering goes to the firm's **money laundering reporting officer** without telling the client: warning them is **tipping off**, an offence." },
        { h: "The opinion", t: "A material breach not properly reflected leads to a **qualified or adverse** opinion; a **limitation** on evidence to a qualified opinion or a **disclaimer**. Obtain **written representations** about known breaches." }
      ],
      visual: {
        kind: "flow", title: "When a breach is suspected",
        steps: [
          { h: "Understand", t: "Nature and circumstances of the act" },
          { h: "Evaluate", t: "Effect on the statements: fines, provisions, going concern" },
          { h: "Discuss", t: "With management and governance, unless tipping off" },
          { h: "Report", t: "To governance; to authorities where required" },
          { h: "Opinion", t: "Modify if material and not reflected" }
        ]
      },
      terms: [
        { t: "Non-compliance", d: "Acts or omissions by the entity, intended or not, that break laws or regulations." },
        { t: "NOCLAR", d: "The IESBA Code's section on responding to non-compliance with laws and regulations." },
        { t: "Tipping off", d: "Warning a person that a suspicion of money laundering has been, or will be, reported, which is an offence." },
        { t: "Money laundering reporting officer", d: "The person in a firm who receives reports of suspected money laundering and decides whether to report them on." }
      ],
      example: {
        scenario: "Gallowbrook Co runs a chemical plant under a licence from an environmental regulator. During the audit, the team finds a letter from the regulator saying the plant broke its discharge limits and that it intends to fine Gallowbrook $350,000. Materiality is $200,000. No provision has been made.",
        steps: [
          "The licence is an 'other' law fundamental to the business, so the auditor inspects correspondence with the regulator, which is how this letter came to light.",
          "Understand the breach and its effect: a fine is likely, and losing the licence could threaten going concern.",
          "Discuss with management and those charged with governance, and ask for a provision or disclosure under IAS 37.",
          "Consider whether the law requires a report to an authority, taking legal advice.",
          "If management refuses to provide for a probable, material fine, the opinion is qualified."
        ],
        answer: "The auditor evaluates the fine and going concern, reports to governance, seeks correction, and modifies the opinion if a material effect is not reflected."
      },
      traps: [
        { wrong: "The auditor must find every breach.", right: "It must help identify material breaches; it cannot detect all non-compliance." },
        { wrong: "All laws need the same work.", right: "Direct-effect laws need evidence of compliance; others need inquiry and inspection." },
        { wrong: "Discuss money laundering with the client.", right: "That would be tipping off; report to the firm's reporting officer instead." },
        { wrong: "Confidentiality forbids any outside report.", right: "Law or the public interest can require or permit a report." }
      ],
      check: {
        q: "Which kind of law has a direct effect on material amounts in the financial statements?",
        options: ["Tax law", "A food hygiene licence", "Fire safety rules"],
        answer: 0,
        why: "Tax law determines the tax charge and liability, which are amounts in the financial statements."
      }
    }
  },
  questions: [
    // b5a: fraud risk and the audit strategy
    {
      id: "b5a-01", o: "b5a", type: "mc", marks: 2, diff: 1,
      stem: "The auditor of Quarrendon Co has identified a risk of fraud at the financial statement level. Which is an appropriate overall response?",
      options: [
        "Relying more heavily on management's explanations for unusual items",
        "Assigning more experienced staff and adding unpredictable procedures",
        "Lowering the sample sizes on revenue, as controls will be tested later",
        "Raising materiality so the team can focus on the largest balances only"
      ],
      answer: 1,
      wrong: { 0: "A fraud risk calls for more scepticism, not more reliance on management.", 2: "Smaller samples raise detection risk when risk is higher.", 3: "Raising materiality would reduce work at a time when more is needed." },
      why: "ISA 240 and ISA 330 call for overall responses: more experienced and skilled staff, closer supervision, unpredictability in the procedures, and a review of the accounting policies chosen.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-02", o: "b5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures does ISA 240 require in every audit to address the risk of management override of controls?",
      options: [
        "Send confirmation requests to every customer of the entity",
        "Test the appropriateness of journal entries and other adjustments",
        "Attend every inventory count the entity holds during the year",
        "Review accounting estimates for bias",
        "Raise materiality for revenue to reflect the risk"
      ],
      answer: [1, 3],
      wrong: { 0: "Confirmations may help with receivables but are not required for every customer to address override.", 2: "Count attendance is not one of the required responses to override.", 4: "Raising materiality is never a response to a higher risk." },
      why: "ISA 240 requires the auditor to test journal entries, review estimates for bias and evaluate the business reason for significant unusual transactions, whatever its assessment of controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-03", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "What does ISA 240 say about the risk of fraud in revenue recognition?",
      options: [
        "It applies only to listed entities with revenue targets",
        "It cannot be rebutted in any audit, whatever the facts",
        "It is presumed, but may be rebutted with documented reasons",
        "It need be considered only when internal controls are weak"
      ],
      answer: 2,
      wrong: { 0: "The presumption applies to all entities, not only listed ones.", 1: "That is true of management override, not of revenue recognition.", 3: "The presumption applies whatever the strength of controls." },
      why: "The auditor presumes a risk of fraud in revenue recognition. If it concludes the presumption does not apply, for example for a simple single revenue stream, it must document why.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-04", o: "b5a", type: "match", marks: 2, diff: 2,
      stem: "Classify each fact found at Ellerwick Co under the part of the fraud triangle it shows.",
      rows: [
        "Bonuses depend on reaching a profit target",
        "Nobody reviews the cashier's work",
        "The finance director calls accounting rules 'just red tape'",
        "A bank covenant will be breached if profit falls"
      ],
      cols: ["Incentive or pressure", "Opportunity", "Attitude or rationalisation"],
      answer: [0, 1, 2, 0],
      why: "Targets and covenants create pressure; a lack of review creates opportunity; a dismissive view of the rules shows an attitude that could justify fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-05", o: "b5a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following adds unpredictability to the audit procedures, as a response to a fraud risk?",
      options: [
        "Visiting a branch without notice to count the cash and inventory",
        "Telling the client in advance exactly which items will be tested",
        "Testing the same accounts in the same way as in every past year",
        "Testing only items above materiality, as the client would expect"
      ],
      answer: 0,
      wrong: { 1: "Advance notice lets anyone hiding a fraud prepare.", 2: "Repeating the same tests is predictable.", 3: "Testing only large items is exactly what a fraudster would expect." },
      why: "Unpredictable procedures, such as surprise visits, unusual items or different timing, make it harder for someone hiding a fraud to anticipate the audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-06", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "During the audit of Brockholme Co, the team finds that a misstatement was caused by fraud. What must the auditor do?",
      options: [
        "Continue the audit as planned, as the misstatement has been found",
        "Withdraw from the engagement in every case without delay",
        "Reassess the reliability of representations and other evidence",
        "Ask management to investigate and accept its conclusions without question"
      ],
      answer: 2,
      wrong: { 0: "A fraud may point to others, so the plan and the evidence must be reassessed.", 1: "Withdrawal is considered only in exceptional circumstances.", 3: "Management's conclusions must be evaluated with professional scepticism." },
      why: "ISA 240 requires the auditor to consider what a fraud means for the rest of the audit, including how far it can rely on representations and other evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-07", o: "b5a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO kinds of intentional misstatement does ISA 240 deal with?",
      options: [
        "Errors in applying accounting policies",
        "Misappropriation of assets",
        "Breaches of tax law by customers",
        "Fraudulent financial reporting",
        "Poor investment decisions by the board"
      ],
      answer: [1, 3],
      wrong: { 0: "Errors are unintentional, so they are not fraud.", 2: "Customers' breaches of law are not the entity's fraud, and laws are dealt with in ISA 250.", 4: "A poor decision is not a misstatement or a fraud." },
      why: "ISA 240 covers fraudulent financial reporting, which misleads users of the statements, and misappropriation of assets, which is theft hidden in the records.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-08", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. A risk of fraud at the financial statement level calls for an overall response.\n2. An assessed risk of material misstatement due to fraud is treated as a significant risk.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct under ISA 240.", 1: "Statement 1 is also correct: pervasive risks need overall responses.", 3: "Both statements are correct." },
      why: "ISA 240 requires overall responses to fraud risks at the statement level and requires assessed fraud risks to be treated as significant risks, with specific responses.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-09", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "How does an assessed fraud risk over receivables usually change the extent and timing of the audit work?",
      options: [
        "More reliance on controls, with fewer substantive procedures at the interim",
        "The same work as last year, but done earlier to save time at the year end",
        "More substantive work, at or near the year end, with larger samples",
        "Less work on receivables and more on non-current assets instead"
      ],
      answer: 2,
      wrong: { 0: "Fraud can involve overriding controls, so reliance on controls is weaker.", 1: "Moving work earlier leaves more time for manipulation before the year end.", 3: "The risk is over receivables, so work there must increase." },
      why: "A higher risk lowers acceptable detection risk: more substantive work, larger samples, external evidence such as confirmations, and work at or near the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-10", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Sadie Kwan, finance director of a listed company, Ostley Co, faces strong pressure from analysts. This year she has cut several provisions and extended assets' useful lives. What is the most suitable response?",
      options: [
        "Review the estimates for bias, comparing past estimates with outcomes",
        "Accept the changes, as accounting estimates are for management to make",
        "Test the controls over the payroll system in greater depth",
        "Send confirmation letters to a larger sample of suppliers"
      ],
      answer: 0,
      wrong: { 1: "Management makes the estimates, but the auditor must evaluate them, especially under pressure.", 2: "Payroll controls do not address bias in provisions and useful lives.", 3: "Supplier confirmations do not test the estimates." },
      why: "Pressure plus changes that all raise profit suggest management bias. ISA 240 requires a review of estimates for bias, including a look back at how past estimates turned out.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-11", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Why is the risk of not detecting a material misstatement from fraud higher than from error?",
      options: [
        "Because fraud is always much larger in amount than any error",
        "Because the auditor is not permitted to look for fraud",
        "Because errors are always found and corrected by the client's own controls",
        "Because fraud is usually concealed, for example by forgery or collusion"
      ],
      answer: 3,
      wrong: { 0: "Frauds are not always larger; the difference is concealment.", 1: "The auditor must plan to obtain reasonable assurance about fraud as well as error.", 2: "Controls do not always find errors." },
      why: "Fraud involves deliberate efforts to hide it, such as forged documents, collusion or false explanations, which make it harder to detect than unintentional error.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-12", o: "b5a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about fraud and the audit true or false?",
      rows: [
        "An unmodified opinion guarantees that no fraud occurred",
        "Management fraud is generally harder to detect than employee fraud",
        "Scepticism must be kept even if management has always been honest",
        "On suspecting fraud, the auditor must stop all work at once"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "An audit gives reasonable, not absolute, assurance. Management can override controls, so its fraud is harder to find. Scepticism does not depend on past honesty. A suspected fraud leads to more work and reporting, not an end to the audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-13", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "At Rimmington Co, there is a risk that payroll staff have added fictitious employees. Which procedure best responds to it?",
      options: [
        "Recalculate the total payroll charge from the payroll summary",
        "Check a sample of payroll employees exist, using HR records",
        "Compare total wages with last year's total wages",
        "Agree the net pay total to the bank payment made in each month of the year"
      ],
      answer: 1,
      wrong: { 0: "Recalculation checks arithmetic, not whether employees are real.", 2: "A fictitious employee may cause too small a change to show in totals.", 3: "Payments to a ghost employee would still agree to the bank." },
      why: "To test for ghost employees, the auditor checks that people paid are real: HR files, contracts, identity and tax records, or meeting staff in person.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-14", o: "b5a", type: "mc", marks: 2, diff: 1,
      stem: "The engagement team discussion required by ISA 240 should focus on ________.\nWhich words correctly complete this sentence?",
      options: [
        "how and where the statements could be materially misstated by fraud",
        "whether the team believes the managers are honest and can be trusted",
        "the audit fee and the budget of hours for each member",
        "which team members should carry out the inventory count"
      ],
      answer: 0,
      wrong: { 1: "The discussion sets aside beliefs about management's honesty.", 2: "Fees and budgets are not the purpose of the fraud discussion.", 3: "Staffing details are not the purpose of the discussion." },
      why: "ISA 240 requires the team to discuss how and where the entity's statements may be open to material misstatement from fraud, setting aside any belief that management is honest.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5a-15", o: "b5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO facts about Selhurst Vale Co give an opportunity for fraud?",
      options: [
        "An experienced finance team that has worked together for years",
        "Most sales are paid for in cash at the counter",
        "Internal audit visits every branch twice a year",
        "Its inventory is small, valuable and easy to carry",
        "An active audit committee reviews all large payments"
      ],
      answer: [1, 3],
      wrong: { 0: "A stable, experienced team does not itself create an opportunity.", 2: "Regular internal audit visits reduce opportunity.", 4: "Active oversight reduces opportunity." },
      why: "Cash and small, valuable goods are easy to steal and hide, giving opportunity, one side of the fraud triangle.",
      rev: ['solve', 'fact']
    },

    // b5b: responsibilities for fraud and error
    {
      id: "b5b-01", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "Who has the primary responsibility for preventing and detecting fraud in a company?",
      options: [
        "The external auditor, through its annual audit",
        "Those charged with governance and management",
        "The internal audit function on its own",
        "The shareholders, at the general meeting"
      ],
      answer: 1,
      wrong: { 0: "The external auditor's duty is reasonable assurance on material misstatement, not prevention.", 2: "Internal audit helps but does not hold the primary responsibility.", 3: "Shareholders own the company but do not run its controls." },
      why: "ISA 240 places the primary responsibility for preventing and detecting fraud on those charged with governance and on management.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-02", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "What is the external auditor's responsibility in relation to fraud?",
      options: [
        "To prevent fraud by designing the client's controls",
        "To detect every fraud, however small, during the year",
        "To obtain reasonable assurance that there is no material misstatement",
        "To guarantee to shareholders that no fraud of any kind has taken place in the year"
      ],
      answer: 2,
      wrong: { 0: "Designing controls is management's job; doing it would threaten independence.", 1: "The auditor is concerned with material misstatement, not every fraud.", 3: "An audit gives reasonable, not absolute, assurance." },
      why: "The auditor must obtain reasonable assurance that the statements as a whole are free from material misstatement, whether caused by fraud or error.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-03", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Wexcombe Co finds evidence of fraud by the managing director. To whom should it be reported first?",
      options: [
        "The managing director, so that he can explain",
        "The shareholders, at the next general meeting",
        "The finance team, which keeps the records",
        "Those charged with governance, such as the audit committee"
      ],
      answer: 3,
      wrong: { 0: "Reporting only to the person involved would not deal with the fraud.", 1: "Shareholders are not the first point of report.", 2: "The finance team reports to management and lacks the authority to act on a director." },
      why: "Where fraud involves management, ISA 240 requires the auditor to communicate it to those charged with governance, who oversee management.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-04", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "When may the auditor report a fraud to an authority outside the entity?",
      options: [
        "Never, as the duty of confidentiality always applies",
        "Whenever any fraud is found, however small it is",
        "Only when the client's board agrees in writing that the report may be made",
        "When law or regulation requires it, which overrides confidentiality"
      ],
      answer: 3,
      wrong: { 0: "Confidentiality can be overridden by law or regulation.", 1: "A legal or regulatory duty, or the public interest, is needed, not just any fraud.", 2: "A legal duty to report does not depend on the client's agreement." },
      why: "ISA 240 and the IESBA Code allow, and law may require, a report to an authority; such a duty overrides confidentiality. The auditor may take legal advice first.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-05", o: "b5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are roles internal audit may play in relation to fraud?",
      options: [
        "Giving an opinion on whether the statements are free of fraud",
        "Assessing whether controls against fraud are well designed and working",
        "Taking over the board's responsibility for preventing fraud",
        "Investigating suspected frauds at the request of the audit committee",
        "Guaranteeing to the board that no fraud will occur"
      ],
      answer: [1, 3],
      wrong: { 0: "The opinion on the statements is the external auditor's.", 2: "The responsibility stays with management and the board.", 4: "No one can guarantee that fraud will not happen." },
      why: "Internal audit helps management by assessing controls against fraud and investigating suspected frauds, reporting to the audit committee. It does not take over management's responsibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-06", o: "b5b", type: "match", marks: 2, diff: 2,
      stem: "Match each task with the party responsible for it at Yaxley Moor Co.",
      rows: [
        "Setting up controls to prevent and detect fraud",
        "Seeking reasonable assurance that the statements are free from material fraud",
        "Carrying out a fraud investigation for the audit committee",
        "Confirming in writing that all known frauds have been disclosed"
      ],
      cols: ["Management", "External auditor", "Internal audit"],
      answer: [0, 1, 2, 0],
      why: "Management runs the controls and gives written representations; the external auditor seeks reasonable assurance; internal audit may investigate frauds at the audit committee's request.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-07", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Which written representation about fraud does ISA 240 require from management?",
      options: [
        "That the auditor is responsible for finding any fraud that happened in the year",
        "That management has disclosed its knowledge of fraud or suspected fraud",
        "That the auditor will not report fraud outside the entity",
        "That no fraud of any size can have occurred in the year"
      ],
      answer: 1,
      wrong: { 0: "Management acknowledges its own responsibility, not the auditor's.", 2: "Management cannot limit the auditor's legal duties to report.", 3: "Management cannot make such an absolute claim, and it is not required." },
      why: "Management confirms its responsibility for controls against fraud and that it has disclosed its fraud risk assessment and its knowledge of any fraud or suspected fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-08", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements:\n1. External auditors are responsible for preventing fraud at their clients.\n2. An audit carried out in line with the ISAs may still fail to detect a material fraud.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: prevention is management's responsibility.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct: inherent limitations mean a fraud can be missed." },
      why: "Prevention belongs to management and governance. Because of an audit's inherent limitations, especially concealment, a material fraud may go undetected even in a properly performed audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-09", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Zennor Brook Co finds that a warehouse assistant stole goods worth far less than materiality. No managers are involved. To whom should the auditor report it?",
      options: [
        "To the police directly, without telling the company",
        "To the shareholders, in the auditor's report",
        "To management at an appropriate level, promptly",
        "To no one, as the amount is not material"
      ],
      answer: 2,
      wrong: { 0: "There is no legal duty here that requires going round the company.", 1: "An immaterial theft is not reported in the auditor's report.", 3: "Fraud found must be communicated even if immaterial." },
      why: "ISA 240 requires fraud found to be communicated promptly to the appropriate level of management. Governance must be told where management or key staff are involved, or the fraud is material.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-10", o: "b5b", type: "mc", marks: 2, diff: 3,
      stem: "When might the auditor consider withdrawing from an engagement because of fraud?",
      options: [
        "Whenever a fraud below materiality is discovered by a member of the audit team",
        "When the client asks the firm to investigate a fraud it has found",
        "When the audit fee has been reduced since the fraud came to light",
        "When exceptional circumstances bring into question its ability to continue"
      ],
      answer: 3,
      wrong: { 0: "A small fraud is reported, not a reason to withdraw.", 1: "A request to investigate is a separate engagement, not a reason to withdraw.", 2: "A fee change is not a reason under ISA 240." },
      why: "ISA 240 envisages withdrawal, where the law allows it, only in exceptional cases, such as management failing to act on a fraud, so that the auditor can no longer continue.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-11", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following explains why an audit cannot give absolute assurance about fraud?",
      options: [
        "The ISAs forbid auditors to look for fraud",
        "Most frauds are too small ever to be material",
        "Auditors are allowed to test only the entity's controls, not its balances",
        "Concealment and collusion can defeat even properly designed procedures"
      ],
      answer: 3,
      wrong: { 0: "Auditors must consider fraud when planning and performing the audit.", 1: "Many frauds are material; size is not the reason.", 2: "Auditors also perform substantive procedures." },
      why: "Inherent limitations, such as forgery, collusion and management override, mean some material frauds may not be found even when the audit follows the ISAs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-12", o: "b5b", type: "match", marks: 2, diff: 2,
      stem: "Under ISA 240, are these statements about the external auditor's duties regarding fraud true or false?",
      rows: [
        "The auditor must ask management how it identifies fraud risks",
        "The auditor must ask internal audit whether it knows of any fraud",
        "The auditor must check every transaction for signs of fraud",
        "Finding a fraud ends the auditor's duty of confidentiality in every case"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "ISA 240 requires inquiries of management and internal audit. Testing every transaction is not required. Confidentiality is overridden only where law, regulation or the public interest calls for it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-13", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Bettina Lowe, head of internal audit at Ambergate Co, discovers that a depot manager has been stealing fuel. To whom should she normally report?",
      options: [
        "The audit committee, in line with internal audit's terms of reference",
        "The depot manager, so he can return the fuel quietly",
        "The external auditor only, as fraud is its responsibility",
        "The shareholders, by writing to each of them"
      ],
      answer: 0,
      wrong: { 1: "Telling only the person involved would not deal with the fraud.", 2: "Fraud is management's responsibility, not the external auditor's, and internal audit reports within the entity.", 3: "Shareholders are not internal audit's reporting line." },
      why: "Internal audit reports to the audit committee or board, which oversees management and can act on the fraud, for example by disciplinary or legal action.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-14", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "What distinguishes error from fraud?",
      options: [
        "Error always involves smaller amounts than fraud",
        "Error is found by auditors, while fraud is found by management",
        "Error affects only disclosures, while fraud affects only amounts",
        "Error is unintentional, while fraud is intentional"
      ],
      answer: 3,
      wrong: { 0: "Errors can be large, and frauds small.", 1: "Either may be found by anyone.", 2: "Both can affect amounts and disclosures." },
      why: "The difference is intent: error is an unintentional misstatement, including an omission, while fraud is intentional and involves deception.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5b-15", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "What is the role of those charged with governance in relation to fraud?",
      options: [
        "Overseeing management, including the risk of management override",
        "Preparing the journal entries that record each transaction",
        "Giving the audit opinion on the financial statements",
        "Carrying out the year-end inventory count each year"
      ],
      answer: 0,
      wrong: { 1: "Preparing journals is a task for staff, under management.", 2: "The opinion is the external auditor's.", 3: "Counting inventory is an operational task." },
      why: "Those charged with governance oversee management's processes for identifying and responding to fraud risks, and the risk that management overrides controls.",
      rev: ['solve', 'fact']
    },

    // b5c: laws and regulations
    {
      id: "b5c-01", o: "b5c", type: "match", marks: 2, diff: 2,
      stem: "Classify each law that applies to Abbotsfold Co under the two groups in ISA 250.",
      rows: [
        "Tax law setting the company's tax charge",
        "Pension law setting the pension liability",
        "The licence it needs to run its care homes",
        "Health and safety rules in its kitchens"
      ],
      cols: ["Direct effect on material amounts", "Other laws and regulations"],
      answer: [0, 0, 1, 1],
      why: "Tax and pension law determine amounts in the statements, so they have a direct effect. A licence and safety rules are fundamental to operations but do not set amounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-02", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "For laws that have a direct effect on material amounts and disclosures, what must the auditor do?",
      options: [
        "Give a legal opinion on whether every one of them has been complied with",
        "Obtain sufficient appropriate evidence about compliance with them",
        "Rely on management's written assurance alone that they are met",
        "Inquire of management only, as for all other laws"
      ],
      answer: 1,
      wrong: { 0: "The auditor is not a lawyer and gives no legal opinion.", 2: "Written representations cannot replace evidence that can be obtained.", 3: "Inquiry alone is the approach for other laws, not direct-effect ones." },
      why: "ISA 250 requires sufficient appropriate evidence about compliance with laws that directly determine material amounts and disclosures, such as tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-03", o: "b5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures does ISA 250 require to help identify non-compliance with other laws and regulations?",
      options: [
        "Test compliance with every law to which the entity is subject",
        "Inquire of management and those charged with governance whether the entity complies",
        "Report every breach found to the shareholders",
        "Inspect correspondence with licensing or regulatory authorities",
        "Give an opinion on whether the entity's licence will be renewed"
      ],
      answer: [1, 3],
      wrong: { 0: "Testing every law is not required or possible.", 2: "Breaches are reported to governance and, where required, authorities, not to shareholders in general.", 4: "The auditor does not give opinions on licence renewal." },
      why: "For other laws, the auditor performs specific procedures: inquiries of management and governance about compliance, and inspection of correspondence with the relevant authorities.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-04", o: "b5c", type: "mc", marks: 2, diff: 1,
      stem: "Who is responsible for ensuring that an entity complies with laws and regulations?",
      options: [
        "The external auditor, through its audit procedures",
        "The regulator, which inspects the entity from time to time",
        "Management, under the oversight of those charged with governance",
        "The entity's lawyers, who advise it from time to time"
      ],
      answer: 2,
      wrong: { 0: "The auditor is not responsible for preventing non-compliance.", 1: "The regulator enforces the law; the entity must comply.", 3: "Lawyers advise, but the duty to comply is the entity's." },
      why: "ISA 250 puts the responsibility for ensuring compliance on management, overseen by those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-05", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Cressington Co suspects that the company has broken a regulation. What should the auditor do first?",
      options: [
        "Report the suspicion to the regulator before speaking to anyone at the client",
        "Understand the nature and circumstances of the act and its possible effect",
        "Issue a modified opinion straight away, whatever the amount",
        "Resign from the audit before the matter becomes public"
      ],
      answer: 1,
      wrong: { 0: "The auditor first gathers information; whether to report outside comes later.", 2: "The opinion depends on the effect on the statements, which must first be judged.", 3: "Resignation is a last resort, not a first step." },
      why: "ISA 250 requires the auditor to understand the act and its circumstances and obtain information to evaluate its effect on the statements, before discussing and reporting it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-06", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "An audit senior at Dawlish Reach Co suspects that a customer's large cash payments are the proceeds of crime. What should she do?",
      options: [
        "Ask the finance director whether the customer can be trusted",
        "Tell the customer that the payments will be looked into",
        "Report it to the firm's money laundering officer without telling the client",
        "Ignore it, as the customer, not the company, is the one who may be at fault"
      ],
      answer: 2,
      wrong: { 0: "Raising it with the client could amount to tipping off.", 1: "Warning the customer would be tipping off, an offence.", 3: "Suspicions arising in the course of the audit must be reported, whoever is involved." },
      why: "Suspected money laundering is reported internally to the money laundering reporting officer. Telling the client or the customer risks tipping off, which is an offence.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-07", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. The auditor is expected to detect all non-compliance with laws and regulations.\n2. Non-compliance found during the audit should be communicated to those charged with governance unless clearly inconsequential.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: an audit cannot detect all non-compliance.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct under ISA 250." },
      why: "Many breaches have no effect on the statements and fall outside an audit's reach. ISA 250 requires the auditor to tell governance of breaches it finds, unless clearly inconsequential.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-08", o: "b5c", type: "mc", marks: 2, diff: 3,
      stem: "The auditor suspects that the board of Eggleston Co is itself involved in a serious breach of regulations. What should the auditor do?",
      options: [
        "Report only to the board, as it is responsible for compliance",
        "Say nothing until the board admits the breach in writing",
        "Tell the shareholders at once in a letter sent directly from the audit firm",
        "Report to a higher level, such as the audit committee, or take legal advice"
      ],
      answer: 3,
      wrong: { 0: "Reporting only to those involved would not lead to action.", 1: "The auditor cannot wait for an admission before acting.", 2: "A direct letter to shareholders is not the route ISA 250 sets out." },
      why: "Where those charged with governance may be involved, ISA 250 requires communication to the next higher level of authority, such as an audit committee, or, if none exists, legal advice.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-09", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Felsham Co has been told by a regulator that it will be fined $400,000, well above materiality, for breaking environmental rules. No provision has been made. What follows if management refuses to make one?",
      options: [
        "An unmodified opinion, as the fine has not yet been paid",
        "An unmodified opinion with an emphasis of matter paragraph",
        "A disclaimer of opinion, as the amount is uncertain",
        "A modified opinion, as a material liability is left out"
      ],
      answer: 3,
      wrong: { 0: "A probable fine is a liability under IAS 37 whether or not paid.", 1: "An emphasis of matter cannot cure a material misstatement.", 2: "The fine is known, so evidence is not lacking." },
      why: "Under IAS 37 a probable fine for a past breach needs a provision. Leaving out a material liability is a misstatement, leading to a qualified (or, if pervasive, adverse) opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-10", o: "b5c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about reporting non-compliance outside the entity true or false?",
      rows: [
        "Confidentiality may be overridden where law requires a report",
        "The auditor may never report outside the entity",
        "The auditor should consider legal advice before reporting",
        "The IESBA Code's NOCLAR section guides how to respond"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "A legal duty, or the public interest under NOCLAR, can require or permit a report to an authority, overriding confidentiality. Legal advice helps the auditor decide.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-11", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Which written representation does ISA 250 require from management?",
      options: [
        "That the auditor has tested compliance with every law",
        "That all known actual or possible breaches have been disclosed",
        "That the entity will never break any law or regulation in the future",
        "That the regulator has approved the financial statements"
      ],
      answer: 1,
      wrong: { 0: "Management cannot confirm the auditor's work, and testing every law is not required.", 2: "No one can promise future compliance.", 3: "Regulators do not approve financial statements in this way." },
      why: "ISA 250 requires management to confirm that it has disclosed all known actual or possible non-compliance whose effects should be considered in preparing the statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-12", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Management of Gosmere Co will not let the auditor see papers about a suspected breach of regulations. What effect may this have on the opinion?",
      options: [
        "A qualified opinion or a disclaimer, because evidence is limited",
        "None, as management decides which papers the auditor sees",
        "An adverse opinion, as the breach is proved",
        "An unmodified opinion with an other matter paragraph"
      ],
      answer: 0,
      wrong: { 1: "Management cannot limit the evidence the auditor needs without consequence.", 2: "The breach is not proved; the problem is a lack of evidence.", 3: "An other matter paragraph does not deal with a limitation on scope." },
      why: "When management prevents the auditor obtaining evidence, the auditor cannot conclude; this is a limitation that leads to a qualified opinion or, if possibly pervasive, a disclaimer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-13", o: "b5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following may indicate non-compliance with laws and regulations?",
      options: [
        "Payment of a normal dividend after the year end",
        "Large payments to consultants for services that are not described",
        "Paying tax on time each quarter",
        "An investigation of the entity by a regulator",
        "A change of the entity's banker for better rates"
      ],
      answer: [1, 3],
      wrong: { 0: "A normal dividend is not an indicator of a breach.", 2: "Paying tax on time indicates compliance.", 4: "A change of bank for better rates is a normal business decision." },
      why: "ISA 250 lists indicators such as regulatory investigations and payments for unspecified services, which could hide bribes or other breaches.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-14", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Harlowfield Co's licence to operate may be withdrawn because of repeated breaches. Which other matter must the auditor consider?",
      options: [
        "Whether the entity can continue as a going concern",
        "Whether the audit fee should be increased",
        "Whether the inventory count should be moved",
        "Whether to change the materiality benchmark to revenue"
      ],
      answer: 0,
      wrong: { 1: "The fee is not a matter for the statements.", 2: "The count date is not affected by a licence threat.", 3: "A licence threat does not by itself change the benchmark." },
      why: "Without its licence the entity might not be able to trade, so a threat to it raises doubt about going concern, which the auditor must assess under ISA 570.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-15", o: "b5c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT the auditor's responsibility under ISA 250?",
      options: [
        "Preventing the entity from breaking laws and regulations",
        "Obtaining evidence of compliance with laws that directly affect amounts",
        "Inquiring of management about compliance with other laws",
        "Considering the effect of a breach on the financial statements"
      ],
      answer: 0,
      wrong: { 1: "This is required for direct-effect laws.", 2: "This is required for other laws.", 3: "The auditor must evaluate the effect of any breach found." },
      why: "Preventing non-compliance is management's responsibility. The auditor obtains evidence, performs specific procedures and evaluates effects.",
      rev: ['solve', 'fact']
    },
    {
      id: "b5c-16",
      o: "b5c",
      type: "match",
      marks: 2,
      diff: 2,
      stem: "Are the following statements about laws and regulations in an audit true or false?",
      rows: [
        "Management is responsible for making sure the entity complies with laws and regulations",
        "The auditor must obtain evidence of compliance with laws that directly affect material amounts, such as tax law",
        "For other laws, the auditor's procedures include enquiry of management and inspecting correspondence with regulators",
        "A suspected breach is normally discussed with management, unless law forbids telling them"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "All four are true under ISA 250: compliance is management's duty; the auditor gets evidence on laws with a direct effect on amounts, performs limited procedures on others, and discusses suspected breaches unless that would tip off those involved.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b5-01", area: "b", o: ["b5a", "b5b", "b5c"],
      scenario: "Wendmoor Co collects and disposes of industrial waste under a permit from an environmental regulator. While planning the audit, the team learns that the regulator has written to Wendmoor about waste stored beyond its permitted limits and that a fine is possible. Each depot takes cash from small customers, and depot managers bank it weekly with no check by head office. The finance director, Callum Reyes, earns a bonus if profit rises by 10%. The team also notices regular payments to an overseas consultant, described only as 'facilitation', which Callum approves himself.",
      items: [
        {
          id: "mtq-b5-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Under ISA 250, into which group does Wendmoor's environmental permit fall, and what work does it call for?",
          options: [
            "A law with a direct effect: obtain evidence of compliance",
            "Another law: inquire of management and inspect regulator correspondence",
            "Not relevant to the audit, as the permit does not affect any amounts",
            "A law with a direct effect: report the breach to the regulator"
          ],
          answer: 1,
          wrong: { 0: "The permit is fundamental to operations but does not set amounts in the statements.", 2: "A breach could lead to fines or loss of the permit, so it is relevant.", 3: "The permit is not a direct-effect law, and reporting comes only after evaluation." },
          why: "An operating permit is an 'other' law fundamental to the business. ISA 250 requires inquiry of management and governance and inspection of correspondence with the regulator.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO facts give an opportunity for fraud at Wendmoor?",
          options: [
            "The regulator's letter about stored waste",
            "Depot managers bank cash with no check by head office",
            "The finance director's bonus on profit growth",
            "The finance director approves the consultant's payments himself",
            "The permit was issued by an environmental regulator"
          ],
          answer: [1, 3],
          wrong: { 0: "The letter concerns compliance, not an opportunity for fraud.", 2: "A bonus is an incentive or pressure, not an opportunity.", 4: "Who issued the permit gives no opportunity for fraud." },
          why: "Unchecked cash handling and a director approving payments with no other review are weaknesses that give opportunity; the bonus is the incentive side of the triangle.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-3", type: "mc", marks: 2, diff: 2,
          stem: "The team suspects that the 'facilitation' payments may be bribes. What should the team member who noticed them do?",
          options: [
            "Ask Callum Reyes to explain each payment in writing",
            "Report the payments straight to the police, without telling anyone at the firm",
            "Report the suspicion to the engagement partner under the firm's procedures",
            "Ignore the payments, as each one of them is well below materiality for the audit"
          ],
          answer: 2,
          wrong: { 0: "Callum approves the payments himself, so asking him may alert him and will not resolve the matter.", 1: "A team member reports within the firm first; the firm decides, with legal advice, whether a report to an authority is required.", 3: "Possible bribery matters by nature, whatever the amount." },
          why: "A team member reports a suspicion within the firm, to the engagement partner (and to the money laundering reporting officer if money laundering is suspected). The firm then decides whether to tell governance above Callum, unless that would tip off, and whether to report to an authority.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-4", type: "mc", marks: 2, diff: 2,
          stem: "How should the fraud risk factors at Wendmoor change the audit strategy?",
          options: [
            "Rely on the controls over cash, as managers bank it weekly",
            "Reduce work on revenue, as cash sales are a small part of it",
            "Treat them as significant risks, with more senior staff and substantive work",
            "Leave the strategy unchanged, as preventing fraud is management's responsibility"
          ],
          answer: 2,
          wrong: { 0: "There is no head office check, so the controls cannot be relied on.", 1: "Cash sales with no checks are a fraud risk, so work should rise, not fall.", 3: "Management's responsibility does not remove the auditor's duty to respond to fraud risk." },
          why: "Fraud risks are significant risks. The auditor responds with experienced staff and supervision, unpredictable cash checks, tests of journals and more substantive work.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Wendmoor true or false?",
          rows: [
            "Wendmoor's management must ensure it complies with its permit",
            "The auditor must make sure Wendmoor stops storing excess waste",
            "While a material fine is only possible, it needs disclosure, not a provision",
            "The auditor must find every fraud at the depots, however small"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Compliance is management's duty, not the auditor's. Under IAS 37 a fine that is possible but not probable is a contingent liability, disclosed but not provided for. The auditor seeks reasonable assurance about material misstatement, not every fraud.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
