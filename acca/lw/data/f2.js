// ACCA LW part F2: Other company officers. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).f2 = {
  lessons: {
    f2a: {
      cap: "The company secretary",
      tldr: "The board appoints and removes the secretary, who runs the company's administration and can bind it to administrative contracts.",
      icon: "book",
      points: [
        { h: "An officer", t: "The **company secretary** is an **officer** of the company, chiefly responsible for its **administration** and its compliance with company law." },
        { h: "Who has one", t: "Whether a company must have a secretary depends on the law that applies to it; larger and public companies usually have one. The directors should choose someone with the **knowledge and experience** the role needs." },
        { h: "Appointment and removal", t: "The **directors** appoint the secretary, on the terms they decide, and the **directors** can remove them. The appointment must be **notified to the registry**." },
        { h: "Typical duties", t: "Keeping the company's **registers** (such as members and directors), **filing** returns and documents with the registry, **calling meetings** by sending notices, and keeping **minutes**." },
        { h: "Supporting the board", t: "The secretary often **advises the board** on its legal duties and on good governance, and makes sure board decisions are **carried out and recorded**." },
        { h: "Old view of authority", t: "Courts once saw the secretary as a **mere servant** with no authority to bind the company (**Barnett Hoares v South London Tramways**, 1887)." },
        { h: "Modern view", t: "Today a secretary has **apparent authority** to make contracts on the **administrative side** of the business, such as hiring cars or staff for the office (**Panorama Developments v Fidelis Furnishing Fabrics**, 1971)." },
        { h: "Limits", t: "That authority does **not** extend to **commercial or trading** decisions, such as buying stock or borrowing money, unless the board gives it." }
      ],
      visual: {
        kind: "compare", title: "What a secretary can bind the company to",
        cols: ["Within apparent authority?", "Why"],
        rows: [
          { h: "Hiring office cars", cells: ["Yes", "Administrative, as in Panorama"] },
          { h: "Hiring office staff", cells: ["Yes", "Running the company's office"] },
          { h: "Ordering registers and stationery", cells: ["Yes", "Part of keeping records"] },
          { h: "Buying trading stock", cells: ["No", "Commercial, for the board"] },
          { h: "Borrowing money", cells: ["No", "Commercial, needs actual authority"] }
        ]
      },
      terms: [
        { t: "Company secretary", d: "The officer responsible for a company's administration, records and compliance with company law." },
        { t: "Officer", d: "A person holding a formal post in a company, such as a director or the secretary." },
        { t: "Statutory registers", d: "Records the law requires a company to keep, such as its registers of members and of directors." },
        { t: "Minutes", d: "The written record of the decisions taken at a meeting." }
      ],
      example: {
        scenario: "Bastian Krol is secretary of Hollins Mead plc. Without the board's knowledge he hires luxury cars from Velocity Hire, saying they are to collect important customers, and uses them himself. He also signs a contract to buy $200,000 of raw materials. Hollins Mead refuses to pay for either.",
        steps: [
          "Rule: a secretary has apparent authority for contracts on the administrative side, as in Panorama.",
          "Car hire: arranging transport for visitors is administrative, so Velocity Hire may rely on it.",
          "His misuse of the cars does not defeat the outsider, who acted in good faith.",
          "Raw materials: buying trading stock is a commercial decision, outside a secretary's apparent authority.",
          "Without actual authority from the board, that contract does not bind the company."
        ],
        answer: "Hollins Mead must pay Velocity Hire but is not bound by the raw materials contract."
      },
      traps: [
        { wrong: "The members appoint the secretary.", right: "The directors appoint and can remove the secretary." },
        { wrong: "A secretary has no authority at all.", right: "That was the old view; today they have apparent authority for administrative contracts." },
        { wrong: "A secretary can make any contract.", right: "Commercial contracts are outside their apparent authority." },
        { wrong: "Misuse by the secretary always protects the company.", right: "An outsider in good faith can still hold the company to an administrative contract." }
      ],
      check: {
        q: "Who appoints a company secretary?",
        options: ["The members", "The directors", "The auditor"],
        answer: 1,
        why: "The directors appoint the company secretary on the terms they decide, and may also remove them."
      }
    },
    f2b: {
      cap: "The auditor",
      tldr: "Members normally appoint the auditor, who reports to them on whether the accounts give a true and fair view and has rights to do the job.",
      icon: "search",
      points: [
        { h: "Why an auditor", t: "Directors prepare the accounts; the **members** need an **independent** check. The auditor examines the accounts and **reports to the members**." },
        { h: "Who appoints", t: "Normally the **members** appoint the auditor by **ordinary resolution**. The **directors** may appoint the **first** auditor and fill a **casual vacancy**." },
        { h: "Who may act", t: "An auditor must be **properly qualified** and registered with a recognised professional body, and **independent**: not an officer or employee of the company." },
        { h: "Pay", t: "Where the members appoint, they fix the auditor's **remuneration** or decide how it is fixed, often leaving it to the directors. Where the directors appoint, they fix it." },
        { h: "The main duty", t: "To report to the members whether the financial statements give a **true and fair view** and have been properly prepared under the relevant framework and law." },
        { h: "Reporting problems", t: "The auditor must also say in the report if **proper accounting records** were not kept, the accounts **do not agree** with the records, or they did not get all the **information and explanations** they needed." },
        { h: "Rights", t: "Access to the company's **books, accounts and vouchers at all times**; to require **information and explanations** from officers and employees; to receive notice of, **attend and speak** at general meetings; to receive **written resolutions**." },
        { h: "To whom care is owed", t: "The auditor owes a duty of care to the **company** and its members **as a body**, not to individual investors deciding whether to buy shares (**Caparo Industries v Dickman**, 1990)." }
      ],
      visual: {
        kind: "flow", title: "The auditor's year",
        steps: [
          { h: "Appointed", t: "By the members, or the directors for the first or a vacancy" },
          { h: "Examines", t: "Uses rights of access and to explanations" },
          { h: "Reports", t: "True and fair view, to the members" },
          { h: "General meeting", t: "Attends and may speak on audit matters" }
        ]
      },
      terms: [
        { t: "Auditor", d: "An independent, qualified person or firm that examines a company's financial statements and reports on them to the members." },
        { t: "True and fair view", d: "The standard an auditor reports against: accounts free from material error and fairly presenting the company's position and results." },
        { t: "Casual vacancy", d: "A gap that arises when an office holder leaves unexpectedly between normal appointments." },
        { t: "Auditor's report", d: "The auditor's formal statement to the members of their opinion on the financial statements." }
      ],
      example: {
        scenario: "The finance director of Tidewell plc refuses to show the auditor, Orla Finch, the company's sales invoices, saying they are confidential, and asks her to leave the coming general meeting early.",
        steps: [
          "Right of access: the auditor may see the company's books, accounts and vouchers at all times.",
          "Right to explanations: Orla may require information and explanations from officers such as the finance director.",
          "General meetings: she is entitled to attend and be heard on matters that concern her as auditor.",
          "If she still cannot get what she needs, she must say so in her report to the members."
        ],
        answer: "The finance director cannot lawfully refuse; Orla has a right to the invoices and to stay at the meeting."
      },
      traps: [
        { wrong: "The directors appoint the auditor each year.", right: "The members normally appoint; directors only for the first auditor or a casual vacancy." },
        { wrong: "The auditor reports to the directors.", right: "The report is addressed to the members." },
        { wrong: "An employee may audit the company.", right: "Officers and employees are not independent and cannot be its auditor." },
        { wrong: "An auditor owes care to every investor.", right: "Caparo limits the duty to the company and members as a body." }
      ],
      check: {
        q: "To whom is the auditor's report addressed?",
        options: ["The directors", "The members", "The company's bank"],
        answer: 1,
        why: "The auditor reports to the members, who appoint the auditor and need an independent opinion on the accounts the directors prepare."
      }
    },
    f2c: {
      cap: "When an auditor leaves",
      tldr: "Members can remove an auditor by ordinary resolution, and an auditor can resign, but safeguards make sure members hear why.",
      icon: "warning",
      points: [
        { h: "Why safeguards", t: "Directors may want to be rid of an **awkward auditor** who asks hard questions. The rules make sure the **members**, not the directors, decide and learn the reasons." },
        { h: "Removal", t: "The members may remove an auditor at any time by **ordinary resolution** at a general meeting, with **special notice**. A **written resolution** cannot be used." },
        { h: "Auditor's right to reply", t: "The auditor facing removal may make **written representations**, which the company must **circulate** to members (or have **read out** at the meeting), and may **attend and speak**." },
        { h: "Compensation survives", t: "Removal does not take away any right the auditor has to **compensation** or damages under the terms of the appointment." },
        { h: "Resignation", t: "An auditor may resign by **written notice** to the company's registered office." },
        { h: "Statement of circumstances", t: "A leaving auditor gives a **statement of the circumstances** connected with leaving that should be brought to the attention of members or creditors. The company must **send it to members** unless a court rules otherwise." },
        { h: "Calling a meeting", t: "A resigning auditor who gives such a statement may **require the directors to call a general meeting** to hear the explanation, and may ask for a written statement to be **circulated** before it." },
        { h: "Being replaced", t: "Where the members are asked to appoint someone else **in place of** the existing auditor, that auditor is told and may put their side to the members." }
      ],
      visual: {
        kind: "compare", title: "Two ways out",
        cols: ["Removal", "Resignation"],
        rows: [
          { h: "Who acts", cells: ["Members", "Auditor"] },
          { h: "How", cells: ["Ordinary resolution, special notice", "Written notice to registered office"] },
          { h: "Auditor's voice", cells: ["Representations circulated; may speak", "Statement of circumstances sent to members"] },
          { h: "Meeting", cells: ["Must be at a meeting", "Auditor may require one"] },
          { h: "Aim", cells: ["Members decide, hear both sides", "Members learn why"] }
        ]
      },
      terms: [
        { t: "Written representations", d: "A statement an auditor facing removal may make, which the company must send to members or read at the meeting." },
        { t: "Statement of circumstances", d: "A leaving auditor's statement of matters connected with leaving that members or creditors should know about." },
        { t: "Requisition", d: "A formal demand that a meeting be called, here by a resigning auditor." },
        { t: "Registered office", d: "The official address of a company, where formal notices are sent." }
      ],
      example: {
        scenario: "The auditor of Greywell Mills Ltd, Dalton & Moss, has found that the directors are hiding large losses. The directors ask the members to remove the firm by written resolution before it can report.",
        steps: [
          "Rule: an auditor is removed by ordinary resolution at a general meeting, with special notice.",
          "A written resolution cannot be used, because the auditor has rights to make representations and to speak.",
          "Dalton & Moss may have written representations circulated to the members explaining its concerns.",
          "It may attend the meeting and be heard, so members learn of the hidden losses before voting.",
          "If removed, it may still claim any compensation due under its terms of appointment."
        ],
        answer: "The directors cannot remove Dalton & Moss quietly; a meeting with special notice is needed, and the firm can put its concerns to the members."
      },
      traps: [
        { wrong: "The directors can dismiss the auditor.", right: "Only the members can remove an auditor, by ordinary resolution." },
        { wrong: "A written resolution can remove an auditor.", right: "A meeting is needed so the auditor can be heard." },
        { wrong: "A resigning auditor simply leaves.", right: "A statement of circumstances goes to the company and, through it, to members." },
        { wrong: "Removal needs a special resolution.", right: "An ordinary resolution is enough, with special notice." }
      ],
      check: {
        q: "Who can remove a company's auditor?",
        options: ["The directors", "The company secretary", "The members"],
        answer: 2,
        why: "Removal is for the members, by ordinary resolution with special notice, so directors cannot quietly get rid of an auditor."
      }
    }
  },
  questions: [
    {
      id: "f2a-01", o: "f2a", type: "mc", marks: 1, diff: 1,
      stem: "A company secretary is appointed by ________.\nWhich words correctly complete this sentence?",
      options: ["the members", "the directors", "the auditor"],
      answer: 1,
      wrong: { 0: "The members appoint directors and auditors, but the board appoints the secretary.", 2: "The auditor is independent of management and appoints no officers." },
      why: "The directors appoint the company secretary on terms they decide, and the directors may remove the secretary.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-02", o: "f2a", type: "mc", marks: 1, diff: 1,
      stem: "The company secretary's role is mainly concerned with the company's ________.\nWhich word correctly completes this sentence?",
      options: ["administration", "trading strategy", "audit"],
      answer: 0,
      wrong: { 1: "Strategy is for the board of directors.", 2: "The audit is carried out by the independent auditor." },
      why: "The secretary runs the company's administration: registers, filings, meetings and minutes, and compliance with company law.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-03", o: "f2a", type: "mc", marks: 1, diff: 2,
      stem: "According to Panorama Developments v Fidelis Furnishing Fabrics, a company secretary has apparent authority to bind the company to which contracts?",
      options: ["Contracts of an administrative nature", "Any contract that the board itself could make", "Only contracts the members have approved"],
      answer: 0,
      wrong: { 1: "The secretary's apparent authority covers the administrative side only; trading contracts are for the directors.", 2: "No approval by the members was needed in Panorama: the authority comes from the secretary's role." },
      why: "In Panorama (1971) the court held that a secretary has apparent authority for contracts connected with the administrative side of the company, such as hiring cars.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-04", o: "f2a", type: "mc", marks: 1, diff: 2,
      stem: "Which case held that a company was bound by car hire contracts made by its secretary, even though he used the cars for himself?",
      options: ["Caparo Industries v Dickman", "Freeman & Lockyer v Buckhurst Park Properties", "Panorama v Fidelis Furnishing Fabrics"],
      answer: 2,
      wrong: { 0: "Caparo concerns the auditor's duty of care.", 1: "Freeman & Lockyer concerns a director held out as managing director, not a secretary." },
      why: "In Panorama (1971) the secretary hired cars saying they were to meet customers. Hiring cars was administrative, so the company was bound despite his fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-05", o: "f2a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a typical duty of a company secretary?",
      options: ["Keeping the company's statutory registers", "Filing returns and documents with the Registrar of Companies", "Setting the company's sales targets"],
      answer: 2,
      wrong: { 0: "Keeping the statutory registers is a core part of the secretary's work.", 1: "Filing returns and documents with the Registrar of Companies is a core part of the secretary's work." },
      why: "The secretary looks after the company's administration and compliance, such as registers and filings. Sales targets are a commercial matter for the directors and managers.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-06", o: "f2a", type: "match", marks: 1, diff: 2,
      stem: "Is each contract likely to be within a secretary's apparent authority?",
      rows: ["Hiring a temporary receptionist for the head office", "Borrowing money from a bank for the business", "Ordering new filing cabinets for the registers"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0],
      why: "Office staff and record-keeping equipment are administrative. Borrowing is a commercial decision outside a secretary's apparent authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-07", o: "f2a", type: "mc", marks: 1, diff: 2,
      stem: "The written record of decisions taken at board and general meetings, which the secretary usually keeps, is called the ________.\nWhich word correctly completes this sentence?",
      options: ["articles", "minutes", "register"],
      answer: 1,
      wrong: { 0: "The articles are the company's constitution, not a record of meetings.", 2: "Registers record people such as members and directors, not decisions." },
      why: "Minutes record the proceedings and decisions of meetings. Keeping them is a usual task of the company secretary.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-08", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually part of a company secretary's role?",
      options: [
        "Sending out notices of general meetings to members",
        "Keeping the register of members",
        "Deciding which products the company will sell",
        "Advising the board on its legal duties"
      ],
      answer: 2,
      wrong: { 0: "Calling meetings by sending notices is a usual secretarial task.", 1: "Keeping registers is a central secretarial duty.", 3: "Secretaries commonly advise the board on compliance and governance." },
      why: "The secretary handles administration, records and compliance and advises the board. Product decisions are commercial and belong to the directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-09", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The directors may remove the company secretary.\n2. The company secretary may bind the company to any trading contract.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: trading contracts are outside a secretary's apparent authority.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the directors appoint and may remove the secretary." },
      why: "The board appoints and removes the secretary. The secretary's apparent authority covers administrative contracts, not commercial or trading ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-10", o: "f2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the company secretary true or false?",
      rows: [
        "A secretary can bind the company to administrative contracts",
        "The company secretary is an officer of the company",
        "The members fix the secretary's terms of appointment",
        "Courts today still treat the secretary as a mere servant with no authority"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "A secretary can bind the company on the administrative side and is an officer. The directors, not the members, fix the terms. The old 'mere servant' view was replaced by the modern view in Panorama.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-11", o: "f2a", type: "mc", marks: 2, diff: 3,
      stem: "Jasper Okoye, secretary of Lowmoor plc, orders twelve laptops from Wrenfield Computers for the company's administration office, telling the supplier they are for staff. In fact he sells them for himself. Lowmoor's board never approved the order. Is Lowmoor bound?",
      options: [
        "No, because the board never approved the order",
        "No, because a secretary can never bind the company",
        "Yes, but only once the members ratify the order",
        "Yes, as equipping the office is administrative"
      ],
      answer: 3,
      wrong: { 0: "The secretary's apparent authority does not depend on board approval of each order.", 1: "That old view has given way to the modern view in Panorama.", 2: "No ratification is needed where the secretary had apparent authority." },
      why: "As in Panorama, equipping the office is on the administrative side, within a secretary's apparent authority. Wrenfield acted in good faith, so Lowmoor is bound despite Jasper's fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-12", o: "f2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following contracts are most likely to be outside a secretary's apparent authority?",
      options: [
        "Buying raw materials for the company's factory",
        "Hiring a car to collect visitors from the airport",
        "Booking a room for the annual general meeting",
        "Agreeing to sell the company's main product range to a distributor",
        "Hiring an assistant to keep the registers"
      ],
      answer: [0, 3],
      wrong: { 1: "Arranging transport for visitors is administrative, as in Panorama.", 2: "Arranging meetings is part of the secretary's role.", 4: "Hiring office staff for record keeping is administrative." },
      why: "A secretary's apparent authority covers the administrative side of the business. Buying materials and agreeing sales of products are commercial decisions for the board.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-13", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Why is the decision in Panorama Developments v Fidelis Furnishing Fabrics important?",
      options: [
        "It held that secretaries are employees of the members",
        "It held that the members must approve a secretary's every contract",
        "It recognised a secretary's authority for administrative contracts",
        "It held that a secretary may be appointed only by the members"
      ],
      answer: 2,
      wrong: { 0: "The secretary is an officer appointed by the directors, not an employee of members.", 1: "No such rule was laid down; the case is about apparent authority.", 3: "The directors, not the members, appoint the secretary; the case concerned authority." },
      why: "Panorama (1971) reflected the secretary's modern role as a senior officer and held they have apparent authority for the administrative side of the company's business.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-14", o: "f2a", type: "match", marks: 2, diff: 2,
      stem: "For each task, say whether it is usually done by the company secretary or by the auditor.",
      rows: [
        "Keeping the register of directors",
        "Reporting whether the accounts give a true and fair view",
        "Sending notices of a general meeting",
        "Examining the company's books and vouchers to form an opinion"
      ],
      cols: ["Secretary", "Auditor"],
      answer: [0, 1, 0, 1],
      why: "The secretary runs administration such as registers and notices. The auditor independently examines the records and reports on the accounts to the members.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-15", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "The board of Shalecombe plc is unhappy with its secretary, Maud Ferreira, and wants to replace her. What is the correct position?",
      options: [
        "The board may remove Maud and appoint a new secretary",
        "Only the members can remove Maud, by special resolution",
        "Maud can be removed only by a court order",
        "The auditor must approve Maud's removal"
      ],
      answer: 0,
      wrong: { 1: "The secretary is appointed and removed by the directors, not the members.", 2: "No court order is needed to remove a secretary.", 3: "The auditor has no role in appointing or removing officers." },
      why: "The directors appoint the secretary and may remove them, subject to any claim the secretary has under their contract. The change must be notified to the registry.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-01", o: "f2b", type: "mc", marks: 1, diff: 1,
      stem: "A company's auditor is normally appointed by ________.\nWhich words correctly complete this sentence?",
      options: ["the members", "the directors", "the company secretary"],
      answer: 0,
      wrong: { 1: "Directors appoint only the first auditor or fill a casual vacancy.", 2: "The secretary appoints no officers." },
      why: "The members normally appoint the auditor by ordinary resolution, because the auditor reports to them on the directors' accounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-02", o: "f2b", type: "mc", marks: 1, diff: 1,
      stem: "The auditor reports to the members on whether the financial statements give a ________ view.\nWhich words correctly complete this sentence?",
      options: ["cautious and prudent", "complete and exact", "true and fair"],
      answer: 2,
      wrong: { 0: "Prudence is one consideration in preparing accounts, not the audit standard.", 1: "An audit gives reasonable assurance, not a guarantee that every figure is exact." },
      why: "The auditor's opinion is whether the financial statements give a true and fair view and are properly prepared.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-03", o: "f2b", type: "mc", marks: 1, diff: 1,
      stem: "Tomas, a qualified accountant, is employed in a company's finance team. Can he act as the company's auditor?",
      options: ["Yes, because he is suitably qualified", "No, as the law makes an employee ineligible", "Yes, if the directors approve it"],
      answer: 1,
      wrong: { 0: "Qualification is not enough: the Companies Act 2006 (s.1214) makes an officer or employee of the company ineligible.", 2: "The directors cannot waive a statutory bar; an employee is ineligible whatever they approve." },
      why: "Under the Companies Act 2006 (s.1214), an officer or employee of a company is ineligible to be its statutory auditor, whatever their qualifications. The rule protects the auditor's independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-04", o: "f2b", type: "mc", marks: 1, diff: 2,
      stem: "When an auditor leaves suddenly in the middle of a year, who may fill the casual vacancy?",
      options: ["The company secretary", "The directors", "The company's bank"],
      answer: 1,
      wrong: { 0: "The secretary has no power to appoint the auditor.", 2: "A lender has no role in appointing the auditor." },
      why: "Directors may fill a casual vacancy in the office of auditor, and may appoint the first auditor; otherwise the members appoint.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-05", o: "f2b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is a right of a company's auditor?",
      options: ["Access to the books at all times", "A vote on resolutions at general meetings", "A seat on the board as a director"],
      answer: 0,
      wrong: { 1: "The auditor may attend and speak at general meetings on audit matters, but has no vote as auditor.", 2: "An auditor must be independent of the company, so it cannot also be one of its directors." },
      why: "An auditor may see the company's books, accounts and vouchers at all times and require information and explanations from officers and employees.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-06", o: "f2b", type: "match", marks: 1, diff: 2,
      stem: "Who usually makes each appointment of an auditor?",
      rows: ["The company's first auditor", "The auditor for each later year"],
      cols: ["Directors", "Members"],
      answer: [0, 1],
      why: "The directors may appoint the first auditor. After that the members normally appoint the auditor by ordinary resolution.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-07", o: "f2b", type: "mc", marks: 1, diff: 2,
      stem: "In Caparo Industries v Dickman, the auditor's duty of care was held to be owed to the company's members ________.\nWhich words correctly complete this sentence?",
      options: ["as a body", "as individual investors", "and all future buyers of shares"],
      answer: 0,
      wrong: { 1: "Caparo rejected a duty to members in their own investment decisions.", 2: "A duty to anyone who might buy shares would be far too wide." },
      why: "Caparo (1990) held that the audit is for the members as a body, to oversee the management, not to guide individuals' decisions to buy shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-08", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a right of a company's auditor?",
      options: [
        "To receive notice of general meetings",
        "To attend general meetings and be heard on audit matters",
        "To receive copies of proposed written resolutions",
        "To approve the directors' pay"
      ],
      answer: 3,
      wrong: { 0: "Auditors are entitled to notices of general meetings.", 1: "Auditors may attend and speak on matters concerning them as auditors.", 2: "Auditors are entitled to receive written resolutions." },
      why: "An auditor's rights support an independent audit: access, explanations, and taking part in meetings. Approving directors' pay is no part of the auditor's role.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-09", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The auditor's report is addressed to the company's members.\n2. An auditor must say in the report if it did not receive all the information and explanations it needed.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the auditor must report such a failure.", 1: "Statement 1 is also correct: the report goes to the members.", 3: "Both statements are correct." },
      why: "The auditor reports to the members and must state if information and explanations were not obtained, or if records were inadequate or did not match the accounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-10", o: "f2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about company auditors true or false?",
      rows: [
        "An auditor must be properly qualified",
        "The auditor fixes its own pay for each year's audit",
        "The auditor prepares the company's financial statements",
        "An auditor must say if proper accounting records have not been kept"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Auditors must be qualified. Pay is fixed by those who appoint the auditor, or as the members decide, not by the auditor. Directors prepare the accounts; the auditor reports on them, including on inadequate records.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-11", o: "f2b", type: "mc", marks: 2, diff: 3,
      stem: "Relying on the audited accounts of Hexley plc, Nadim Obi buys a large shareholding in the company. The accounts were negligently audited and overstated profits, and Nadim loses money. Based on Caparo Industries v Dickman, can Nadim sue the auditor?",
      options: [
        "Yes, as any reader of audited accounts is owed a duty",
        "Yes, as he became a member by buying the shares",
        "No, as an auditor owes no duty of care to anyone",
        "No, as the duty is owed to the members as a body"
      ],
      answer: 3,
      wrong: { 0: "Caparo held that the auditor owes no duty to the public at large.", 1: "Being a member does not create a duty for his personal investment decisions.", 2: "The auditor does owe a duty, to the company and its members as a body." },
      why: "In Caparo (1990) the audit was held to serve the members as a body in overseeing the management. It was not prepared to guide individuals buying shares, so no duty was owed to them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-12", o: "f2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following people could NOT act as auditor of Pembury Ltd?",
      options: [
        "Pembury's finance director, who is a qualified accountant",
        "An independent firm of registered auditors",
        "A qualified accountant employed in Pembury's accounts department",
        "A registered auditor with no other link to Pembury",
        "A firm registered with a recognised professional body"
      ],
      answer: [0, 2],
      wrong: { 1: "An independent registered firm is exactly who should audit.", 3: "A qualified, independent person may act.", 4: "Registration with a recognised professional body is the usual qualification." },
      why: "An auditor must be qualified and independent. Officers and employees of the company, however qualified, cannot be its auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-13", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main purpose of a statutory audit of a company's accounts?",
      options: [
        "To prepare the accounts on behalf of the directors",
        "To guarantee to the members that no fraud has taken place",
        "To set the company's tax bill",
        "To give members an independent view of the accounts"
      ],
      answer: 3,
      wrong: { 0: "The directors prepare the accounts; the auditor reports on them.", 1: "An audit gives reasonable assurance, not a guarantee against fraud.", 2: "Tax is assessed by the tax authority, not by the auditor." },
      why: "Members own the company but the directors run it and prepare its accounts. The audit gives members an independent opinion on whether those accounts give a true and fair view.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-14", o: "f2b", type: "match", marks: 2, diff: 2,
      stem: "For each item, say whether it is a right or a duty of a company's auditor.",
      rows: [
        "Reporting to the members on the financial statements",
        "Seeing the company's books and vouchers at all times",
        "Stating in the report that the accounts do not agree with the records",
        "Speaking at a general meeting on audit matters"
      ],
      cols: ["Right", "Duty"],
      answer: [1, 0, 1, 0],
      why: "Reporting to the members, including reporting where the accounts and records disagree, is the auditor's duty. Access to records and being heard at meetings are rights that let the auditor do the job.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-15", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "The managing director of Calderbrook Ltd refuses to let the auditor, Simone Arkwright, see the company's purchase invoices, saying the auditor needs only the summary accounts. What is the correct position?",
      options: [
        "The managing director may refuse, as invoices are confidential",
        "Simone may see the invoices only with the members' approval",
        "Simone may see the invoices and require explanations",
        "Simone must resign, as she cannot complete the audit"
      ],
      answer: 2,
      wrong: { 0: "Confidentiality does not override the auditor's right of access.", 1: "The right of access is given by law; no members' approval is needed.", 3: "Her right of access means she need not resign, and if still refused she reports it." },
      why: "An auditor has a right of access at all times to the company's books, accounts and vouchers, and may require information and explanations from its officers.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-01", o: "f2c", type: "mc", marks: 1, diff: 1,
      stem: "Members can remove an auditor before the end of the term by ________ resolution.\nWhich word correctly completes this sentence?",
      options: ["special", "unanimous", "ordinary"],
      answer: 2,
      wrong: { 0: "A special resolution is not needed; a simple majority is enough.", 1: "No unanimous vote is required." },
      why: "An auditor can be removed at any time by ordinary resolution at a general meeting, after special notice.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-02", o: "f2c", type: "mc", marks: 1, diff: 1,
      stem: "An auditor resigns by giving written notice to the company's ________.\nWhich words correctly complete this sentence?",
      options: ["registered office", "largest shareholder", "bank"],
      answer: 0,
      wrong: { 1: "Notice goes to the company, not to one member.", 2: "The company's bank plays no part in an auditor's resignation." },
      why: "An auditor resigns by sending written notice to the company at its registered office, its official address.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-03", o: "f2c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT correct about removing a company's auditor?",
      options: ["The members remove the auditor by ordinary resolution", "Special notice of the resolution is required", "The board may remove the auditor itself"],
      answer: 2,
      wrong: { 0: "This is correct: removal is by ordinary resolution of the members at a general meeting.", 1: "This is correct: a resolution to remove an auditor needs special notice." },
      why: "Only the members can remove an auditor, by ordinary resolution with special notice at a general meeting, so that directors cannot silence an awkward auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-04", o: "f2c", type: "mc", marks: 1, diff: 2,
      stem: "Why can an auditor not be removed by written resolution?",
      options: ["Written resolutions need unanimity", "The auditor has the right to be heard at the meeting", "Auditors can be removed only by an order of the court"],
      answer: 1,
      wrong: { 0: "The reason lies in the auditor's rights, not in voting thresholds.", 2: "The members, not the court, remove an auditor." },
      why: "An auditor facing removal may make representations and speak at the meeting. A written resolution would deny that safeguard, so a meeting is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-05", o: "f2c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a right of an auditor whom the members propose to remove?",
      options: ["To have written representations circulated", "To veto the resolution", "To attend and speak at the meeting"],
      answer: 1,
      wrong: { 0: "The auditor may make written representations, which the company must circulate or have read out.", 2: "The auditor may attend the meeting and be heard." },
      why: "The auditor can put their case, in writing and at the meeting, but the members decide by ordinary resolution; there is no veto.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-06", o: "f2c", type: "match", marks: 1, diff: 2,
      stem: "Match each way of leaving to the person who starts it.",
      rows: ["Removal from office", "Resignation from office"],
      cols: ["The members", "The auditor"],
      answer: [0, 1],
      why: "Members remove an auditor by ordinary resolution. An auditor resigns by written notice to the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-07", o: "f2c", type: "mc", marks: 1, diff: 2,
      stem: "A resolution to remove an auditor requires ________ to be given to the company.\nWhich words correctly complete this sentence?",
      options: ["the auditor's consent", "special notice", "the court's approval"],
      answer: 1,
      wrong: { 0: "The auditor's agreement is not needed for removal.", 2: "Removal is the members' decision; no court approval is needed." },
      why: "Special notice gives the auditor time to prepare representations and to attend the meeting to be heard.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-08", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a safeguard that applies when an auditor resigns?",
      options: [
        "A statement of circumstances connected with leaving",
        "The right to require a general meeting to be called",
        "The right to have a statement circulated before that meeting",
        "A right to stay until the members accept the resignation"
      ],
      answer: 3,
      wrong: { 0: "A leaving auditor gives a statement of relevant circumstances.", 1: "A resigning auditor may requisition a general meeting.", 2: "The resigning auditor may ask for a written statement to be circulated." },
      why: "Resignation takes effect by written notice; members' agreement is not needed. The safeguards make sure members learn why the auditor left.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-09", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Removing an auditor takes away any right the auditor has to compensation under the terms of the appointment.\n2. An auditor facing removal may have written representations sent to the members.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: compensation rights survive removal.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the auditor may put their case in writing." },
      why: "Removal does not deprive the auditor of compensation due under the appointment. The auditor may have written representations circulated, or read out, and may speak at the meeting.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-10", o: "f2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about an auditor leaving office true or false?",
      rows: [
        "An auditor may be removed at any time by the members",
        "A resigning auditor's statement of circumstances is kept secret from members",
        "An auditor facing removal may speak at the meeting",
        "An auditor's written representations may be read out at the meeting if not circulated in time"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Members may remove an auditor at any time. The statement of circumstances goes to members unless a court rules otherwise. An auditor facing removal may be heard, and representations not circulated may be read out.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-11", o: "f2c", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Ravensby Ltd, Kemble & Hart, has asked hard questions about the directors' expenses. The directors propose a written resolution to the members removing the firm. What is the correct position?",
      options: [
        "The written resolution is valid if most members sign it",
        "The directors may remove the firm themselves without the members",
        "A written resolution cannot be used; a meeting is needed",
        "The firm may be removed only if it agrees to go"
      ],
      answer: 2,
      wrong: { 0: "A written resolution cannot be used to remove an auditor.", 1: "Only the members can remove the auditor.", 3: "The auditor's agreement is not needed; the members decide at a meeting." },
      why: "An auditor is removed by ordinary resolution at a meeting after special notice. The firm may circulate representations and speak, so members hear its concerns before voting.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-12", o: "f2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following may a resigning auditor do?",
      options: [
        "Require the directors to call a general meeting to explain the circumstances",
        "Choose the next auditor of the company",
        "Ask for a written statement of the circumstances to be circulated before the meeting",
        "Veto any resolution at the meeting",
        "Withhold the company's books until paid"
      ],
      answer: [0, 2],
      wrong: { 1: "The members, or the directors for a casual vacancy, appoint the next auditor.", 3: "An auditor has no vote or veto at general meetings.", 4: "The auditor has no right to hold the company's records." },
      why: "A resigning auditor who gives a statement of circumstances may requisition a general meeting and ask for a written statement to be circulated before it, so members learn why.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-13", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "What is the main purpose of the rules on removal and resignation of auditors?",
      options: [
        "To let the directors change auditors quickly and quietly",
        "To prevent auditors ever leaving before their term ends",
        "To give the auditor control of the company's meetings",
        "To make sure members learn why an auditor leaves"
      ],
      answer: 3,
      wrong: { 0: "The rules aim at the opposite: stopping directors silencing an auditor.", 1: "Auditors may resign and may be removed; the rules govern how.", 2: "The auditor gains rights to be heard, not control of meetings." },
      why: "Directors may wish to be rid of an auditor who raises concerns. The safeguards keep the decision with the members and make sure they hear the auditor's side.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-14", o: "f2c", type: "match", marks: 2, diff: 3,
      stem: "For each safeguard, say whether it applies mainly to removal or to resignation of an auditor.",
      rows: [
        "Written representations circulated before the vote",
        "Written notice to the registered office",
        "Requiring the directors to call a meeting",
        "Special notice of the resolution"
      ],
      cols: ["Removal", "Resignation"],
      answer: [0, 1, 1, 0],
      why: "On removal: special notice and the auditor's representations before the vote. On resignation: written notice to the registered office and the right to requisition a meeting to explain the circumstances.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-15", o: "f2c", type: "mc", marks: 2, diff: 3,
      stem: "Juniper Rowe, auditor of Stonecrop plc, resigns after the directors refuse to correct an error in the accounts. She deposits a statement of the circumstances at the registered office. The directors say they will not send it to the members. Which is correct?",
      options: [
        "The directors may keep it from members, as it criticises them",
        "Juniper must withdraw her resignation for the statement to count",
        "Only the next auditor may decide whether members see it",
        "The statement must go to members unless a court rules otherwise"
      ],
      answer: 3,
      wrong: { 0: "Criticism of the directors is exactly what the statement is meant to reveal.", 1: "The statement accompanies the resignation; no withdrawal is needed.", 2: "The new auditor has no say over the old auditor's statement." },
      why: "The company must send the statement of circumstances to members. Only a court, for example where the right is being abused, can relieve it of that duty.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "f2b-16", o: "f2b", type: "mc", marks: 1, diff: 2,
      stem: "Tessa is the auditor of Urquhart plc. The directors refuse to let her see the minutes of board meetings, saying they are confidential, and tell her she may not attend the annual general meeting, as she is not a member of the company. Which statement is correct?",
      options: [
        "She has a right to the minutes and to attend the general meeting",
        "She has a right to attend the general meeting, but not to the minutes",
        "She has a right to the minutes, but not to attend the general meeting"
      ],
      answer: 0,
      wrong: { 1: "The auditor's access extends to all the company's books and records, minutes included.", 2: "An auditor may receive notice of, attend and speak at general meetings without being a member." },
      why: "An auditor has a right of access at all times to the company's books, accounts and vouchers, and a right to receive notice of, attend and be heard at general meetings.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-16", o: "f2c", type: "match", marks: 2, diff: 2,
      stem: "Under the Companies Act 2006, is each of these statements on the removal or resignation of an auditor true or false?",
      rows: [
        "The members may remove an auditor at any time by ordinary resolution, with special notice",
        "An auditor facing removal may have written representations circulated to the members",
        "Removal does not take away the auditor's right to compensation under its appointment",
        "A resigning auditor that gives a statement of circumstances may require the directors to call a general meeting"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: the members remove by ordinary resolution with special notice, the auditor may put its case to them, compensation rights survive, and a resigning auditor may require a meeting to explain.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f2-01", area: "f", o: ["f2a", "f2b", "f2c"],
      scenario: "Larkspur Homes plc builds houses. Its company secretary, Ezra Doolan, recently hired two cars from a local firm, saying they were to drive visiting investors, and booked a hotel suite for the annual general meeting. Without the board's knowledge he also signed a contract to buy $500,000 of bricks. The company's auditor, Petrova & Lyle, has asked to see the board minutes and the sales ledgers. The finance director refused, saying the auditor should rely on the summary figures he provides. The directors now want to get rid of Petrova & Lyle and propose to the members a written resolution removing the firm.",
      items: [
        {
          id: "mtq-f2-01-1", type: "match", marks: 2, diff: 2,
          stem: "Is Larkspur Homes plc likely to be bound by each contract Ezra made?",
          rows: ["The car hire", "The hotel booking for the meeting", "The purchase of bricks", "A contract to hire a temporary clerk for the registers"],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 0],
          why: "As in Panorama, a secretary has apparent authority for administrative contracts such as car hire, meeting arrangements and office staff. Buying building materials is a commercial decision outside that authority.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the position on the finance director's refusal?",
          options: [
            "He may refuse, as the auditor needs only the summary figures",
            "He may refuse unless the members vote to allow access",
            "Petrova & Lyle may see the records and require explanations",
            "Petrova & Lyle must accept his figures but may note its doubts privately"
          ],
          answer: 2,
          wrong: { 0: "The auditor has a right of access to the company's books and records at all times.", 1: "The right of access comes from the law; no vote of members is needed.", 3: "If information is refused, the auditor must say so in the report to the members." },
          why: "An auditor may see the company's books, accounts and vouchers at all times and require information and explanations from officers such as the finance director.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-01-3", type: "mc", marks: 1, diff: 2,
          stem: "Can the directors' plan to remove Petrova & Lyle by written resolution succeed?",
          options: [
            "Yes, if a majority of members sign it",
            "Yes, if the board approves it first at a board meeting",
            "No, it needs an ordinary resolution at a meeting"
          ],
          answer: 2,
          wrong: { 0: "A written resolution cannot be used to remove an auditor.", 1: "Board approval cannot replace a members' resolution at a meeting." },
          why: "Because the auditor has the right to make representations and to be heard, removal must be by ordinary resolution at a general meeting of which special notice has been given.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-01-4", type: "mr", marks: 1, diff: 2,
          stem: "If a removal resolution is properly proposed, which TWO of the following may Petrova & Lyle do?",
          options: [
            "Have written representations sent to the members",
            "Choose its successor as auditor",
            "Attend the meeting and be heard",
            "Block the resolution by refusing to leave"
          ],
          answer: [0, 2],
          wrong: { 1: "The members appoint the next auditor.", 3: "The auditor cannot block an ordinary resolution of the members." },
          why: "An auditor facing removal may have written representations circulated to members and may attend and speak at the meeting, so the members hear its side before voting.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
