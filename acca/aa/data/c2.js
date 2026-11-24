// ACCA AA part C2: Recording and evaluating controls. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).c2 = {
  lessons: {
    c2a: {
      cap: "Recording systems",
      tldr: "Auditors record systems with narrative notes, flowcharts or questionnaires, then confirm the record with a walk-through.",
      icon: "book",
      points: [
        { h: "Why record", t: "ISA 315 requires the auditor to **document its understanding** of the system of internal control. A clear record helps **evaluate design**, spot **deficiencies** and **plan tests**." },
        { h: "Narrative notes", t: "A **written description** of the system. **Simple** to prepare and suited to **small, simple** systems, but long and hard to follow for complex ones, and weaknesses are easy to miss." },
        { h: "Flowcharts", t: "A **diagram** of documents, processes and controls. Shows the **flow** at a glance and makes missing **segregation** or controls easy to see, but takes **skill and time** and is hard to **amend** after big changes." },
        { h: "Internal control questionnaire", t: "An **ICQ** asks 'Is there a control that...?' for each objective, answered yes or no. **Standard** and **quick**, it helps ensure no control is overlooked; a **no** points to a possible deficiency." },
        { h: "Limits of ICQs", t: "ICQs can be **too general** for unusual systems, may be answered **without thought**, and client staff may **overstate** controls. A yes does **not** prove the control works." },
        { h: "Evaluation questionnaire", t: "An **internal control evaluation questionnaire** (ICEQ) asks whether a **key control objective** could be defeated, such as 'Can goods be sent to customers who are poor credit risks?'. It focuses on **significant** weaknesses." },
        { h: "Confirm the record", t: "Whatever the method, a **walk-through** of one or two transactions confirms the record matches the system in use and that controls are **implemented**." },
        { h: "Mix and keep", t: "Auditors often **combine** methods, such as a flowchart with an ICQ. Records are usually kept on the **permanent file** and **updated** each year." }
      ],
      visual: {
        kind: "compare", title: "Three ways to record a system",
        cols: ["Narrative notes", "Flowcharts", "Questionnaires"],
        rows: [
          { h: "Form", cells: ["Written description", "Diagram with symbols", "Yes or no questions"] },
          { h: "Best for", cells: ["Small, simple systems", "Complex systems", "Any system, standard checks"] },
          { h: "Strength", cells: ["Quick and easy to write", "Gaps and segregation visible", "Few controls overlooked"] },
          { h: "Weakness", cells: ["Hard to follow when long", "Takes skill; hard to amend", "Too general; may be ticked"] }
        ]
      },
      terms: [
        { t: "Narrative notes", d: "A written description of how a system works and the controls in it." },
        { t: "Flowchart", d: "A diagram that shows, with standard symbols, the documents, steps and controls in a system." },
        { t: "Internal control questionnaire", d: "A list of questions asking whether specific controls exist, answered yes or no; a no shows a possible deficiency." },
        { t: "Internal control evaluation questionnaire", d: "A questionnaire asking whether key control objectives could be defeated, to judge whether significant errors or frauds could occur." }
      ],
      example: {
        scenario: "The audit team must record two systems. Linnet Pharmacy Co, a single shop, has a till system run by the owner and one assistant. Quenby Plastics Co has a purchases system spread over four departments with many documents.",
        steps: [
          "Linnet: the system is small and simple, so short narrative notes are quick and clear.",
          "Quenby: many departments and documents make narrative notes long and hard to follow.",
          "A flowchart shows Quenby's documents moving between departments and makes any missing approval or segregation easy to see.",
          "An ICQ can be used alongside to check that standard controls exist in both.",
          "In both cases a walk-through confirms the record matches what actually happens."
        ],
        answer: "Narrative notes for Linnet; a flowchart, perhaps with an ICQ, for Quenby; then a walk-through for each."
      },
      traps: [
        { wrong: "A yes on an ICQ proves the control works.", right: "It shows the control is said to exist; tests of controls show it operates." },
        { wrong: "Flowcharts suit every system best.", right: "For a very simple system, narrative notes are quicker and just as clear." },
        { wrong: "Once recorded, the system needs no checking.", right: "A walk-through confirms the record, and it is updated each year." }
      ],
      check: {
        q: "Which method shows the flow of documents between departments most clearly?",
        options: ["Narrative notes", "A flowchart", "An internal control questionnaire"],
        answer: 1,
        why: "A flowchart draws the documents and steps across departments, so the flow and any gaps are visible at a glance."
      }
    },
    c2b: {
      cap: "Finding deficiencies",
      tldr: "A deficiency is a missing or failing control; a significant one merits the attention of those charged with governance, in writing.",
      icon: "warning",
      points: [
        { h: "Deficiency", t: "A **deficiency in internal control** exists when a control is designed, implemented or operated so that it **cannot prevent, or detect and correct**, misstatements on time, or when a needed control is **missing**." },
        { h: "Significant deficiency", t: "A deficiency, or **combination** of deficiencies, that in the auditor's **professional judgement** is important enough to merit the attention of **those charged with governance**." },
        { h: "Weighing significance", t: "Consider the **likelihood** of material misstatement, the **amounts** exposed, how **susceptible** the asset is to loss or **fraud**, **complexity** and judgement involved, transaction **volumes**, the **cause and frequency** of failures and links with other deficiencies." },
        { h: "Strong signs", t: "**Fraud** by senior management of any size, significant deficiencies reported before but **not fixed**, ineffective **oversight** by those charged with governance, and misstatements found by the auditor that controls **did not catch**." },
        { h: "Who is told, and how", t: "ISA 265: significant deficiencies go **in writing** to **those charged with governance**, on a **timely** basis, and to management. Other deficiencies worth management's attention go to **management**." },
        { h: "What the letter says", t: "A **description** of each deficiency and its **possible effects**, and that the audit aimed at an opinion on the statements, **not** on controls, so only deficiencies **found** are reported." },
        { h: "Answering in the exam", t: "Per point: the **deficiency** (the fact), its **implication** and a practical **recommendation** naming who does what. Find the deficiency in what is **not** done; never assume one the facts do not show." },
        { h: "Tests of controls", t: "For a control that exists, a **test of control** checks it worked: inspect evidence of approval, re-perform a check, observe the control, or use test data, on a sample across the period." }
      ],
      visual: {
        kind: "flow", title: "From finding to reporting",
        steps: [
          { h: "Find", t: "A control missing or not working" },
          { h: "Deficiency?", t: "Could misstatements go unprevented or undetected?" },
          { h: "Significant?", t: "Likelihood, amount, fraud risk, cause, frequency" },
          { h: "Report", t: "Significant: in writing to governance and management" },
          { h: "Respond", t: "More substantive work where controls fail" }
        ]
      },
      terms: [
        { t: "Deficiency in internal control", d: "A control that cannot prevent, or detect and correct, misstatements on time, or a necessary control that is missing." },
        { t: "Significant deficiency", d: "A deficiency, or combination of deficiencies, important enough in the auditor's judgement to merit the attention of those charged with governance." },
        { t: "Report to management", d: "The auditor's written communication of deficiencies in internal control, their possible effects and recommendations." },
        { t: "Test of control", d: "An audit procedure designed to check whether a control operated effectively throughout the period." }
      ],
      example: {
        scenario: "At Corran Electricals Co the auditor finds: (1) goods are sent to new customers before any credit check; (2) petty cash of about $300 is counted monthly rather than weekly; (3) the sales director can issue credit notes of any value without approval, and several went to a company owned by his brother.",
        steps: [
          "Finding 1 is a deficiency: sales to poor credit risks could lead to irrecoverable debts and overstated receivables. Recommend the credit controller checks and sets a limit before the first order is accepted.",
          "Finding 2 is a deficiency, but the small amount exposed makes it unlikely to be significant; it goes to management.",
          "Finding 3 is a significant deficiency: a senior person can reduce revenue and receivables unchecked, with signs of possible fraud involving a related party.",
          "Recommendation for 3: credit notes approved by a second senior person independent of sales, with regular review of all credit notes by the finance director.",
          "Reporting: finding 3 goes in writing to those charged with governance; all three go to management."
        ],
        answer: "Two deficiencies for management, one significant deficiency reported in writing to those charged with governance, each with implication and recommendation."
      },
      traps: [
        { wrong: "Only deficiencies that caused a misstatement count.", right: "A deficiency exists if a misstatement could go unprevented or undetected, whether or not one has occurred." },
        { wrong: "Fraud must be material to be a significant deficiency.", right: "Fraud by senior management of any size indicates a significant deficiency." },
        { wrong: "The letter gives an opinion on the controls.", right: "It says the audit was not designed to give an opinion on internal control." }
      ],
      check: {
        q: "To whom must significant deficiencies be communicated in writing?",
        options: ["The shareholders", "Those charged with governance", "The tax authorities"],
        answer: 1,
        why: "ISA 265 requires significant deficiencies to be communicated in writing to those charged with governance on a timely basis."
      }
    },
    c2c: {
      cap: "Why controls fail",
      tldr: "Even well-designed controls give only reasonable assurance: people err, collude and override, and some risks cost too much to control.",
      icon: "shield",
      points: [
        { h: "Reasonable assurance only", t: "No system of internal control, however well designed, can give **absolute** assurance. Its **inherent limitations** mean misstatements can still occur and go undetected." },
        { h: "Human error", t: "People make **mistakes** through tiredness, distraction or misunderstanding, and **judgements** in decisions can be faulty." },
        { h: "Collusion", t: "Two or more people **acting together** can defeat **segregation of duties**, since each covers for the other." },
        { h: "Management override", t: "Managers can **override** controls, such as instructing staff to post journals without support. It is a risk at every entity, as controls are run by people who report to management." },
        { h: "Cost against benefit", t: "Management may decide that a control **costs more than the loss** it would prevent, so some risks are left **uncontrolled** on purpose." },
        { h: "Routine, not unusual", t: "Controls are designed for **routine** transactions; **one-off** or **unusual** transactions may fall outside them." },
        { h: "Changing conditions", t: "Controls can become **outdated** when the business, staff or systems change but the controls are not updated." },
        { h: "Small entities", t: "With **few staff**, full segregation is often impossible. Owner involvement can **compensate**, but it also raises the risk of **override**." }
      ],
      visual: {
        kind: "forces", title: "Inherent limitations of internal control",
        centre: { h: "Reasonable assurance only", t: "Misstatements can still occur and go undetected" },
        around: [
          { h: "Human error", t: "Mistakes and faulty judgement" },
          { h: "Collusion", t: "People working together defeat segregation" },
          { h: "Management override", t: "Managers bypass controls" },
          { h: "Cost against benefit", t: "Some risks left uncontrolled on purpose" }
        ]
      },
      terms: [
        { t: "Inherent limitations", d: "Features of any system of internal control, such as human error and collusion, that mean it can never give absolute assurance." },
        { t: "Collusion", d: "Two or more people working together secretly to get round a control." },
        { t: "Management override", d: "Managers bypassing or overruling controls, for example to manipulate the financial statements." },
        { t: "Compensating control", d: "A control that reduces a risk left by a weakness elsewhere, such as owner review where duties cannot be split." }
      ],
      example: {
        scenario: "Brindlecombe Wines Co has well-designed controls over inventory: a storekeeper issues goods only against signed dispatch notes, and a gate guard checks every lorry against its note. Over six months, the storekeeper and a guard together let extra cases leave on lorries and shared the proceeds.",
        steps: [
          "Design: the controls split custody (storekeeper) from checking (guard), which would normally catch unauthorised removals.",
          "Failure: the two people acted together, so each covered for the other.",
          "Limitation: collusion defeats segregation of duties, however good the design.",
          "Audit effect: the auditor cannot assume strong controls prevent all loss, so it still performs substantive work such as attending the inventory count and analysing losses."
        ],
        answer: "The controls failed through collusion, an inherent limitation; good design alone gave only reasonable assurance."
      },
      traps: [
        { wrong: "A well-designed system gives full assurance.", right: "Inherent limitations mean only reasonable assurance is possible." },
        { wrong: "Segregation of duties cannot be beaten.", right: "Collusion between the people involved defeats it." },
        { wrong: "Strong controls remove the need for substantive work.", right: "Material areas always need some substantive procedures." }
      ],
      check: {
        q: "Two staff work together to get round segregation of duties. This limitation is called:",
        options: ["management override", "collusion", "human error"],
        answer: 1,
        why: "Collusion is two or more people acting together to defeat a control such as segregation of duties."
      }
    }
  },
  questions: [
    // c2a: recording systems
    {
      id: "c2a-01", o: "c2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are advantages of narrative notes for recording a system?",
      options: [
        "They are simple to prepare",
        "They show missing segregation of duties at a glance",
        "They suit small, simple systems",
        "Standard questions make sure no control is overlooked",
        "They stay short and clear for complex systems"
      ],
      answer: [0, 2],
      wrong: { 1: "Seeing segregation gaps at a glance is a strength of flowcharts.", 3: "Standard questions are a feature of questionnaires.", 4: "Notes on complex systems become long and hard to follow." },
      why: "Narrative notes are a written description: easy to prepare and well suited to small, simple systems, but unwieldy for complex ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-02", o: "c2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are disadvantages of flowcharts?",
      options: [
        "They take skill and time to prepare",
        "They hide the flow of documents",
        "They cannot show who does what",
        "Major changes to the system make them hard to amend",
        "They are too short to be useful"
      ],
      answer: [0, 3],
      wrong: { 1: "Showing the flow of documents is a flowchart's main strength.", 2: "Flowcharts usually show each department or person in its own column.", 4: "Length is not a known weakness; drawing time is." },
      why: "Flowcharts need skill to draw and can be time-consuming, and when the system changes a lot they may have to be redrawn.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-03", o: "c2a", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the method of recording a system.",
      rows: [
        "A list of questions answered yes or no",
        "A diagram with symbols for documents and processes",
        "A written description of how the system works"
      ],
      cols: ["Narrative notes", "Flowchart", "Internal control questionnaire"],
      answer: [2, 1, 0],
      why: "An ICQ is a set of yes or no questions; a flowchart is a diagram; narrative notes are a written description.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-04", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a typical question in an internal control evaluation questionnaire?",
      options: [
        "Are purchase orders signed by the buyer before they are sent?",
        "Is the bank reconciliation done monthly?",
        "Can goods be sent to customers who are poor credit risks?",
        "Are dispatch notes numbered in sequence?"
      ],
      answer: 2,
      wrong: { 0: "Asking whether a specific control exists is an ICQ question.", 1: "This asks about one control, as an ICQ does.", 3: "This asks whether one control exists, as an ICQ does." },
      why: "An ICEQ asks whether a key control objective could be defeated, here whether bad credit risks could be supplied, rather than whether a particular control exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-05", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about internal control questionnaires.\n1. They are prepared in advance, so they can be completed quickly.\n2. They may be too general for an unusual system.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: standard questions may not fit unusual systems.", 1: "Statement 1 is also correct: standard ICQs are quick to use.", 3: "Both statements are correct." },
      why: "Standard ICQs are quick to complete and help make sure no control is missed, but their general questions may not fit a system that is unusual or small.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-06", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "After recording the sales system, how does the auditor best confirm that the record matches the system in use?",
      options: [
        "By performing a walk-through of a transaction",
        "By asking the finance director to sign the record",
        "By reading last year's record",
        "By sending the record to the audit committee"
      ],
      answer: 0,
      wrong: { 1: "A signature is a form of enquiry and does not show what happens in practice.", 2: "Last year's record may be out of date.", 3: "The audit committee does not confirm the auditor's record." },
      why: "A walk-through follows a transaction through the system, confirming the record and that controls have been implemented.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-07", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Aston Mabey runs a market stall business with one assistant and a simple cash till. Which method is most suitable for recording its system?",
      options: [
        "A detailed flowchart of every document",
        "An internal control evaluation questionnaire",
        "A full set of standard questionnaires for a large company",
        "Narrative notes"
      ],
      answer: 3,
      wrong: { 0: "A detailed flowchart takes time that a very simple system does not need.", 1: "An ICEQ focuses on key objectives in larger systems; a short note is enough here.", 2: "Questionnaires for large companies would be mostly irrelevant." },
      why: "For a small, simple system narrative notes are quick to prepare and easy to follow.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-08", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a disadvantage of internal control questionnaires?",
      options: [
        "A no answer gives no sign of a weakness",
        "They make it impossible to cover every usual control in the system",
        "They can only be used by partners",
        "Client staff may say yes to controls that fail in practice"
      ],
      answer: 3,
      wrong: { 0: "A no answer is exactly what points to a possible deficiency.", 1: "Standard questions help cover all the usual controls.", 2: "ICQs are easy for less experienced staff to use." },
      why: "Answers usually come from client staff, who may overstate controls; a yes shows only that a control is said to exist, so tests of controls are still needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-09", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage of flowcharts?",
      options: [
        "They show the flow of documents clearly",
        "They make missing segregation easy to spot",
        "They are quick to amend when the system changes a lot",
        "They help make sure the whole system is recorded from start to end"
      ],
      answer: 2,
      wrong: { 0: "A clear view of the flow is the main advantage.", 1: "Columns for each person show segregation problems.", 3: "Following the flow from start to end shows gaps in the record." },
      why: "Major changes to a system often mean a flowchart has to be redrawn, so being hard to amend is a disadvantage.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-10", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about recording systems true or false?",
      rows: [
        "A no answer on an ICQ points to a possible deficiency",
        "Flowcharts make missing segregation of duties easy to spot",
        "Narrative notes are the best method for large, complex systems",
        "Records of systems are usually kept on the permanent file and updated"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "ICQs are phrased so a no shows a possible weakness, and flowcharts show who does what. Narrative notes suit simple systems, and records sit on the permanent file, updated yearly.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-11", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "A questionnaire that asks whether a key control objective could be defeated, such as 'Can liabilities be incurred but not recorded?', is ________.\nWhich words correctly complete this sentence?",
      options: [
        "an internal control questionnaire",
        "an internal control evaluation questionnaire",
        "a narrative note",
        "a walk-through"
      ],
      answer: 1,
      wrong: { 0: "An ICQ asks whether specific controls exist.", 2: "A narrative note describes the system in prose.", 3: "A walk-through follows a transaction; it is not a questionnaire." },
      why: "An ICEQ asks whether significant errors or frauds could occur, testing key control objectives rather than listing individual controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-12", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "The purchases system of Hartwell Moulds Co passes through four departments and uses six documents. Which method is most suitable for recording it?",
      options: [
        "A flowchart",
        "Short narrative notes",
        "Enquiry of the purchasing manager with nothing written down",
        "A copy of last year's system notes, unchanged"
      ],
      answer: 0,
      wrong: { 1: "Notes on a system this size would be long and hard to follow.", 2: "The understanding must be documented.", 3: "Last year's notes may not reflect this year's system." },
      why: "A flowchart shows documents passing between departments, making a complex system easy to follow and gaps in control easy to see.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-13", o: "c2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of internal control questionnaires?",
      options: [
        "Standard questions help make sure no key control is overlooked",
        "They prove that the controls operated effectively",
        "They fit every unusual system without any change",
        "They can be completed quickly",
        "They cannot be completed without careful thought"
      ],
      answer: [0, 3],
      wrong: { 1: "Answers show what controls are said to exist, not that they worked.", 2: "Standard questions often fit unusual systems poorly.", 4: "One weakness of ICQs is that they can be completed without thought." },
      why: "Prepared in advance, ICQs are quick to complete and their standard questions help make sure all the usual controls are considered.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-14", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Why does the auditor document the client's system of internal control?",
      options: [
        "To give the client a free system manual",
        "To replace the client's own written procedure manuals for its staff",
        "To record the understanding used to assess risk and plan tests",
        "To prove the client's controls are effective"
      ],
      answer: 2,
      wrong: { 0: "The record is the auditor's working paper, not a service to the client.", 1: "The client keeps its own procedures; the auditor's record does not replace them.", 3: "Recording a system does not show its controls work." },
      why: "ISA 315 requires the auditor to document its understanding, which supports the assessment of risks and the design of further procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-15", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "At Hollin Brushes Co, the purchasing manager answers yes to the internal control questionnaire question 'Are orders over $2,000 approved by the buyer's manager?'. The auditor plans to rely on this control. What further work is needed?",
      options: [
        "None, as the yes answer shows the control operated all year",
        "Tests of the control on a sample of orders over $2,000 from across the year",
        "A second questionnaire on the same control, answered by another member of staff",
        "Narrative notes describing the same control"
      ],
      answer: 1,
      wrong: { 0: "A yes shows only that the control is said to exist; it is not evidence that it operated.", 2: "A second answer is still enquiry and gives no evidence that the control operated.", 3: "Describing the control again records it but does not test it." },
      why: "An ICQ answer comes from enquiry of client staff. To rely on the control the auditor needs tests of controls, such as inspecting orders over $2,000 for the manager's approval, across the period.",
      rev: ['solve', 'fact']
    },

    // c2b: deficiencies and significant deficiencies
    {
      id: "c2b-01", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "Under ISA 265, when does a deficiency in internal control exist?",
      options: [
        "Only when a material misstatement has been found",
        "When a control is missing or cannot stop or catch misstatements on time",
        "Whenever the auditor did not test a control",
        "Only when management agrees in writing that one of its controls has failed"
      ],
      answer: 1,
      wrong: { 0: "A deficiency can exist before any misstatement occurs.", 2: "Not testing a control is the auditor's choice; it does not make the control deficient.", 3: "The auditor judges deficiencies; management's agreement is not needed." },
      why: "A deficiency exists when a control is designed, implemented or operated so it cannot prevent, or detect and correct, misstatements on a timely basis, or a necessary control is missing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-02", o: "c2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are indicators of a significant deficiency in internal control?",
      options: [
        "Fraud by a senior manager, whatever its size",
        "A $50 petty cash error found by the client's own check",
        "A significant deficiency reported last year that is still not fixed",
        "A control that the auditor decided not to test",
        "Staff taking annual leave in the busy season"
      ],
      answer: [0, 2],
      wrong: { 1: "A tiny error caught by the client's own control shows the control working.", 3: "The auditor's choice of tests says nothing about the control.", 4: "Leave planning is not a control deficiency as such." },
      why: "Indicators include fraud of any size involving senior management and failure to remedy significant deficiencies communicated before.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-03", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "How must the auditor communicate significant deficiencies to those charged with governance?",
      options: [
        "Orally, at the closing meeting only",
        "In the auditor's report",
        "Only if management agrees",
        "In writing, on a timely basis"
      ],
      answer: 3,
      wrong: { 0: "ISA 265 requires a written communication for significant deficiencies.", 1: "The auditor's report is about the statements, not control deficiencies.", 2: "Communication does not depend on management's consent." },
      why: "ISA 265 requires significant deficiencies to be communicated in writing to those charged with governance on a timely basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-04", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the auditor's written communication of significant deficiencies.\n1. It gives an opinion on the effectiveness of internal control.\n2. It explains that only deficiencies found during the audit are reported.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the audit gives no opinion on internal control.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct." },
      why: "ISA 265 requires the communication to explain that the audit aimed at an opinion on the statements, not on internal control, and that only deficiencies identified are reported.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-05", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "At Torvald Hardware Co, the sales director can issue credit notes of any value without approval, and several large ones went to a company owned by his brother. How should the auditor most likely classify this?",
      options: [
        "Not a deficiency, as directors need freedom to act",
        "A deficiency, reported to management only",
        "A significant deficiency, given the fraud risk involving a senior person",
        "A matter for the auditor's report on the statements, not for control reporting"
      ],
      answer: 2,
      wrong: { 0: "Unchecked authority over credit notes is a missing control.", 1: "The fraud risk and a senior person's involvement make it important enough for governance.", 3: "A control deficiency is reported under ISA 265, not in the auditor's opinion as such." },
      why: "A senior person able to reduce revenue unchecked, with signs of related-party benefit, is highly susceptible to fraud, so it merits the attention of those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-06", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "At Elmsworth Signs Co, the petty cash float of $250 is counted monthly rather than weekly, as the policy requires. How should this be classified?",
      options: [
        "A deficiency, but unlikely to be significant",
        "A significant deficiency, as policy was broken",
        "Not a deficiency, as petty cash is never audited",
        "A reason to modify the auditor's opinion"
      ],
      answer: 0,
      wrong: { 1: "A breach of policy is not enough: the small amount exposed makes it unlikely to be significant.", 2: "Petty cash may be small, but the control still exists to stop loss.", 3: "A small control weakness does not by itself lead to a modified opinion." },
      why: "Fewer counts mean losses could go undetected longer, so it is a deficiency; with only $250 exposed it is unlikely to merit the attention of those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-07", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Match each deficiency to the most suitable recommendation.",
      rows: [
        "Supplier bank details are changed on a phone request",
        "Goods are sent to new customers with no credit check",
        "Inventory count sheets are not numbered"
      ],
      cols: ["Credit controller checks credit before the first order is accepted", "Number count sheets and check that all are returned", "Changes need a written request, a call-back and approval"],
      answer: [2, 0, 1],
      why: "Bank detail changes need independent verification to stop payment fraud; credit checks before acceptance cut bad debts; numbered sheets make sure every count is recorded.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-08", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Match each deficiency to its most likely implication.",
      rows: [
        "Nobody reviews changes to the payroll master file",
        "Supplier invoices are not matched to goods received notes",
        "Dispatch notes are not checked for missing numbers"
      ],
      cols: ["Paying for goods not received", "Sales going unrecorded", "Fictitious employees being paid"],
      answer: [2, 0, 1],
      why: "Unchecked payroll changes allow false employees; unmatched invoices may be paid for goods never received; gaps in dispatch notes may hide goods sent but not invoiced.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-09", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "At Mossgiel Joinery Co, purchase invoices should be matched to goods received notes and stamped and signed by the clerk who matched them. Which is the best test of this control?",
      options: [
        "Ask the clerk whether all invoices are matched before they are paid",
        "Inspect paid invoices for the stamp, signature and attached note",
        "Review the total of purchases for the year",
        "Confirm the year-end balance with suppliers"
      ],
      answer: 1,
      wrong: { 0: "Enquiry alone is not enough evidence that the control operated.", 2: "Reviewing a total is analytical work, not a test of the control.", 3: "A supplier confirmation tests the balance, not the matching control." },
      why: "Inspecting a sample across the year for evidence of matching and sign-off tests whether the control operated effectively.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-10", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT relevant in deciding whether a deficiency is significant?",
      options: [
        "The value of the assets or transactions exposed to the deficiency",
        "How susceptible the asset is to fraud",
        "Whether the deficiency was found by a junior or a senior auditor",
        "How often the control failed"
      ],
      answer: 2,
      wrong: { 0: "The exposure is a key factor in judging significance.", 1: "Susceptibility to loss or fraud is a factor ISA 265 names.", 3: "The cause and frequency of exceptions is a factor." },
      why: "Significance depends on the deficiency itself (likelihood, amounts, fraud risk, frequency), not on who on the team found it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-11", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "A deficiency, or combination of deficiencies, that in the auditor's professional judgement is important enough to merit the attention of those charged with governance is a ________.\nWhich words correctly complete this sentence?",
      options: [
        "material misstatement",
        "key audit matter",
        "control risk",
        "significant deficiency"
      ],
      answer: 3,
      wrong: { 0: "A material misstatement is an error in the statements, not a control weakness.", 1: "Key audit matters are reported in the auditor's report of listed entities.", 2: "Control risk is a part of audit risk, not a reported weakness." },
      why: "ISA 265 defines a significant deficiency as a deficiency, or combination of deficiencies, that merits the attention of those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-12", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT required in the auditor's written communication of significant deficiencies?",
      options: [
        "A description of the deficiencies and their possible effects",
        "A statement that the audit was not designed to give an opinion on internal control",
        "A statement that internal control is effective overall",
        "A statement that only deficiencies identified during the audit are reported"
      ],
      answer: 2,
      wrong: { 0: "ISA 265 requires a description and an explanation of potential effects.", 1: "The context that the audit gives no opinion on controls is required.", 3: "The communication must explain that it covers only deficiencies found." },
      why: "The audit gives no assurance on internal control, so the communication must not say controls are effective overall.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-13", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about control deficiencies true or false?",
      rows: [
        "Significant deficiencies are communicated in writing",
        "A deficiency can be significant even if no misstatement has yet occurred",
        "Several minor deficiencies together can make a significant deficiency",
        "The auditor must test every control to find all deficiencies"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Significant deficiencies go in writing; significance depends on what could happen, and deficiencies can combine. The auditor tests only the controls it relies on and reports those found.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-14", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "The finance director of Pellworth Kitchens Co asks the auditor not to tell the audit committee about a significant deficiency, as it will be fixed next month. What should the auditor do?",
      options: [
        "Agree, as long as the fix is made next month",
        "Tell the audit committee about it orally, at a meeting only",
        "Report it to the shareholders instead",
        "Still communicate it in writing to the audit committee"
      ],
      answer: 3,
      wrong: { 0: "The duty does not depend on management's plans to fix it.", 1: "Significant deficiencies must be communicated in writing.", 2: "The communication goes to those charged with governance, not the shareholders." },
      why: "ISA 265 requires significant deficiencies to be communicated in writing to those charged with governance; management's request cannot override this.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-15", o: "c2b", type: "mr", marks: 2, diff: 2,
      stem: "At Ferrby Tiles Co, cheques over $10,000 need two signatures from a list of authorised signatories. Which TWO procedures test whether this control operated?",
      options: [
        "Inspect a sample of paid cheques over $10,000 for two authorised signatures",
        "Ask the cashier whether two signatures are always obtained",
        "Agree the signatures on the sample to the list of authorised signatories",
        "Confirm the year-end bank balance with the bank",
        "Recalculate total payments for the year"
      ],
      answer: [0, 2],
      wrong: { 1: "Enquiry alone does not show the control operated.", 3: "A bank confirmation tests the balance, not the signing control.", 4: "Recalculating totals does not test authorisation." },
      why: "Inspecting cheques for two signatures, and checking those signatories are authorised, gives evidence that the control operated as designed.",
      rev: ['solve', 'fact']
    },

    // c2c: limitations of internal control
    {
      id: "c2c-01", o: "c2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are inherent limitations of internal control?",
      options: [
        "Collusion between employees",
        "The auditor's choice of materiality",
        "Management override of controls",
        "The size of the audit fee",
        "External confirmations from banks"
      ],
      answer: [0, 2],
      wrong: { 1: "Materiality is part of the audit, not a limitation of the client's controls.", 3: "The audit fee has nothing to do with the client's controls.", 4: "Bank confirmations are audit evidence, not a feature of internal control." },
      why: "Any system of internal control is limited by human error, collusion, management override and cost-benefit choices.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-02", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Match each event to the limitation of internal control it shows.",
      rows: [
        "A warehouse manager and a guard agree to let goods out unrecorded",
        "The managing director tells the accounts team to post a journal raising revenue",
        "A tired clerk keys 10,000 instead of 1,000",
        "The company decides CCTV would cost more than the losses it might prevent"
      ],
      cols: ["Collusion", "Management override", "Human error", "Cost against benefit"],
      answer: [0, 1, 2, 3],
      why: "Two people acting together is collusion; a director overruling procedures is override; a keying slip is human error; choosing not to install a control on cost grounds is cost against benefit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-03", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements.\n1. Well-designed internal control gives absolute assurance against misstatement.\n2. Segregation of duties can be defeated by collusion.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: only reasonable assurance is possible.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct." },
      why: "Inherent limitations mean internal control gives only reasonable assurance, and people acting together can get round segregation of duties.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-04", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Varnell Logistics Co sold its head office in a one-off deal negotiated by the chief executive. None of the routine sales controls applied. Which limitation does this show?",
      options: [
        "Controls are designed for routine, not unusual, transactions",
        "Human error in keying data",
        "Collusion between staff",
        "Controls that would cost the company more than their real benefit"
      ],
      answer: 0,
      wrong: { 1: "No keying mistake is described.", 2: "No two people are described working together.", 3: "No decision about cost is described." },
      why: "Controls are built around routine transactions, so a one-off sale may pass outside them; the auditor gives such transactions extra attention.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-05", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "Because of its inherent limitations, even well-designed internal control gives only ________ assurance.\nWhich word correctly completes this sentence?",
      options: ["absolute", "reasonable", "negative", "full"],
      answer: 1,
      wrong: { 0: "No system can give absolute assurance.", 2: "Negative assurance is a form of review conclusion, not a feature of controls.", 3: "Full assurance means the same as absolute, which is not possible." },
      why: "Human error, collusion, override and cost-benefit choices mean internal control can only give reasonable assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-06", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Which limitation is most typical of a small company with two members of finance staff?",
      options: [
        "Too many layers of approval",
        "An internal audit team that is too large",
        "Controls that cover every unusual transaction",
        "Full segregation of duties is impractical"
      ],
      answer: 3,
      wrong: { 0: "Small companies usually have few layers of approval.", 1: "Small companies rarely have internal audit at all.", 2: "No system covers every unusual transaction, whatever its size." },
      why: "With so few staff, incompatible duties often fall to the same person; owner review may compensate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-07", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an inherent limitation of internal control?",
      options: [
        "Mistakes made by tired staff",
        "Managers overriding procedures",
        "Staff working together to get round controls",
        "Controls being tested by the external auditor"
      ],
      answer: 3,
      wrong: { 0: "Human error is an inherent limitation.", 1: "Management override is an inherent limitation.", 2: "Collusion is an inherent limitation." },
      why: "External testing is part of the audit, not a weakness of the client's controls; the others are limitations every system faces.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-08", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Ardent Clinics Co moved its booking and billing to a new online system, but kept its old manual checks, which no longer match how bills are produced. Which limitation does this show?",
      options: [
        "Controls becoming outdated as conditions change",
        "Collusion between staff",
        "Management override",
        "Human error in the judgement of a single manager"
      ],
      answer: 0,
      wrong: { 1: "No one is described working together to defeat controls.", 2: "No manager is described bypassing controls.", 3: "No faulty decision by a person is described." },
      why: "Controls designed for the old process no longer fit the new one; changes in systems or conditions can make controls inadequate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-09", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the limitations of internal control true or false?",
      rows: [
        "Management override is a risk even where controls are well designed",
        "Collusion can defeat segregation of duties",
        "Cost-benefit choices mean some risks are left uncontrolled",
        "Inherent limitations mean the auditor need not understand controls"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Override, collusion and cost-benefit choices limit every system. The auditor must still understand controls to assess risk, whatever their limitations.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-10", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "What does the existence of inherent limitations mean for the auditor?",
      options: [
        "Controls should never be tested or relied on",
        "Material areas still need substantive procedures",
        "The auditor must design the client's controls for it",
        "Only management override need be considered"
      ],
      answer: 1,
      wrong: { 0: "Controls can still be tested and relied on to reduce substantive work.", 2: "Designing client controls is management's job.", 3: "All the limitations, not just override, affect the reliance placed." },
      why: "Because controls give only reasonable assurance, ISA 330 requires some substantive procedures for every material class, balance and disclosure.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-11", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "At Kinross Valve Co, a manager approved a large credit limit for a new customer after misreading its financial statements; the customer later failed to pay. Which limitation does this show?",
      options: [
        "Collusion",
        "Cost against benefit",
        "Management override",
        "Faulty human judgement"
      ],
      answer: 3,
      wrong: { 0: "Only one person was involved.", 1: "The control was applied; its cost was not the issue.", 2: "The manager applied the control rather than bypassing it." },
      why: "The control was followed, but the decision was based on a mistaken judgement; judgements in decision-making can be faulty.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-12", o: "c2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following help reduce the risk of management override?",
      options: [
        "An independent audit committee overseeing management",
        "Giving the chief executive sole power over journals",
        "Internal audit reporting directly to the audit committee",
        "Removing review of journals to save time",
        "Paying large bonuses based on reported profit"
      ],
      answer: [0, 2],
      wrong: { 1: "Sole power over journals makes override easier.", 3: "Removing review leaves override undetected.", 4: "Profit-based bonuses raise the incentive to override controls." },
      why: "Independent oversight by an audit committee, and internal audit reporting to it rather than to management, make override harder to hide.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-13", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a small company run by its owner.\n1. The owner's close involvement can make up for limited segregation of duties.\n2. The owner's close involvement also raises the risk of management override.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the owner can bypass controls.", 1: "Statement 1 is also correct: owner review is a common compensating control.", 3: "Both statements are correct." },
      why: "Owner review can compensate for few staff, but an owner who controls everything can also override controls, so both effects matter to the auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-14", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "At Sallowmere Pumps Co, an IT administrator with full system rights switched off the check that stops duplicate supplier payments, then made two payments to a supplier he controls. Which limitation of internal control does this best show?",
      options: [
        "The control was designed only for routine transactions, not unusual ones",
        "The control cost more than its benefit",
        "A person with system access got round a programmed control",
        "Changing conditions made the control outdated"
      ],
      answer: 2,
      wrong: { 0: "The payments were ordinary; the problem was the control being switched off.", 1: "No decision about the control's cost is described.", 3: "The control still fitted the process; it was deliberately disabled." },
      why: "Programmed controls can be circumvented by people with access to change them, which is why access rights and change controls matter. An IT administrator is not management, so this is not management override, which is in any case not among the options.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-15", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "Why can internal control give only reasonable assurance?",
      options: [
        "Because of limitations such as human error and collusion",
        "Because auditors test it",
        "Because only large companies are able to afford real controls",
        "Because laws forbid absolute assurance"
      ],
      answer: 0,
      wrong: { 1: "Testing by the auditor does not limit the client's controls.", 2: "All entities have some internal control.", 3: "The limit comes from the nature of controls, not from law." },
      why: "Inherent limitations, including human error, faulty judgement, collusion, override and cost-benefit choices, prevent any system from giving absolute assurance.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c2-01", area: "c", o: ["c2a", "c2b", "c2c"],
      scenario: "Wyvern Lane & Co is auditing Belhaven Seafoods Co, which buys fish from boats and sells to restaurants. The purchases system runs across the quay office, the cold store and the accounts department, with five documents. At the interim visit the team noted: (1) buyers pay boat owners in cash on the quay, with no receipt; (2) the cold store manager records goods received and also authorises supplier invoices for payment; (3) supplier invoices over $5,000 need the finance director's approval, and all 30 tested had it; (4) last year the auditor reported in writing to the board that supplier bank details could be changed without checks, and this has not been fixed. The finance director says controls cannot stop everything, as staff could always work together against them.",
      items: [
        {
          id: "mtq-c2-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Which method would best record Belhaven's purchases system?",
          options: [
            "A flowchart",
            "A single short paragraph of notes",
            "Enquiry of the finance director, not written down",
            "Last year's notes, unchanged"
          ],
          answer: 0,
          wrong: { 1: "A system over three departments with five documents is too complex for a short note.", 2: "The understanding must be documented.", 3: "Last year's notes may not reflect the current system." },
          why: "A flowchart shows documents moving between the quay office, cold store and accounts, so gaps such as missing segregation are easy to see.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-2", type: "match", marks: 2, diff: 2,
          stem: "Is each finding a deficiency in internal control?",
          rows: [
            "Cash paid to boat owners with no receipt",
            "The cold store manager records goods received and authorises invoices",
            "Invoices over $5,000 approved by the finance director in all cases tested",
            "Bank detail changes still made without checks"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 0],
          why: "Unreceipted cash, combined duties and unchecked bank details are deficiencies. The approval control over large invoices operated in every case tested.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Why is finding (4) likely to be a significant deficiency?",
          options: [
            "Because last year's reported deficiency is still not fixed",
            "Because it concerns the bank",
            "Because the finance director raised it",
            "Because it was found at the interim visit, not the final one"
          ],
          answer: 0,
          wrong: { 1: "A link to the bank alone does not make a deficiency significant.", 2: "The auditor raised it last year; the finance director did not.", 3: "When a deficiency is found does not decide its significance." },
          why: "Failure to remedy a significant deficiency communicated before is an indicator of a significant deficiency, and unchecked bank detail changes expose the company to payment fraud.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO recommendations would best address finding (2)?",
          options: [
            "Goods received are recorded by cold store staff and invoices authorised by someone outside the cold store",
            "The cold store manager is given a deputy who does the same tasks",
            "Invoices are matched to goods received notes by an accounts clerk before authorisation",
            "The auditor authorises invoices at each visit",
            "Invoices are authorised once a year in a single batch"
          ],
          answer: [0, 2],
          wrong: { 1: "A deputy doing the same combined tasks leaves the duties unsplit.", 3: "Authorising client transactions is a management task that would threaten the auditor's independence.", 4: "Yearly batch authorisation is too late to stop wrong payments." },
          why: "Splitting recording of receipts from authorising payment, with independent matching of invoices to goods received, restores segregation of duties.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Which limitation of internal control is the finance director describing?",
          options: [
            "Management override",
            "Cost against benefit",
            "Controls designed for routine transactions",
            "Collusion"
          ],
          answer: 3,
          wrong: { 0: "Override is a manager bypassing controls, not staff working together.", 1: "He is not describing a decision about cost.", 2: "He is not describing unusual transactions." },
          why: "Staff working together against controls is collusion, which can defeat segregation of duties however well it is designed.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
