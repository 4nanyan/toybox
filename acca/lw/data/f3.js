// ACCA LW part F3: Company meetings and resolutions. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).f3 = {
  lessons: {
    f3a: {
      cap: "Kinds of meeting",
      tldr: "Members decide in general meetings; a public company must hold an AGM each year, a private company need not unless its articles say so.",
      icon: "people",
      points: [
        { h: "Two decision-makers", t: "The **board of directors** manages the business at **board meetings**. The **members** take the decisions the law or the articles keep for them at **general meetings**." },
        { h: "The annual general meeting", t: "An **AGM** is a general meeting held once a year. A **public company** must hold one within **six months** of the end of its financial year (**Companies Act 2006 s.336**)." },
        { h: "Private companies", t: "A **private company** need not hold an AGM unless its **articles** require one. It may take most decisions by **written resolution** instead of meeting." },
        { h: "Usual AGM business", t: "Laying the **annual accounts and reports**, appointing or re-appointing the **auditor**, electing **directors** who retire by rotation and declaring a **final dividend** the directors recommend." },
        { h: "Other general meetings", t: "Any general meeting other than the AGM may be called **whenever business needs it** during the year, such as a change to the articles. Older laws called these extraordinary general meetings." },
        { h: "Members, not managers", t: "Members vote at general meetings because they **own** the company. They do not run its daily business: that belongs to the board under the articles." }
      ],
      visual: {
        kind: "compare", title: "Meetings in a company",
        cols: ["AGM", "Other general meeting", "Board meeting"],
        rows: [
          { h: "Who attends", cells: ["Members (and directors, auditor)", "Members (and directors)", "Directors"] },
          { h: "When", cells: ["Once a year", "Whenever needed", "As the board decides"] },
          { h: "Who must hold it", cells: ["Public companies", "Any company, when called", "Any company"] },
          { h: "Typical business", cells: ["Accounts, auditor, directors, dividend", "Articles, name, removing a director", "Running the business"] }
        ]
      },
      terms: [
        { t: "General meeting", d: "A meeting of a company's members at which they take the decisions the law or the articles reserve for them." },
        { t: "Annual general meeting (AGM)", d: "The general meeting a public company must hold every year, within six months of its financial year end." },
        { t: "Board meeting", d: "A meeting of the directors at which they take decisions about managing the company." }
      ],
      example: {
        scenario: "Larchfield plc has a year end of 31 March. In August its directors also want the members to approve new articles.",
        steps: [
          "Larchfield is a public company, so it must hold an AGM.",
          "Six months from the 31 March year end runs to 30 September, the latest date for the AGM.",
          "The change to the articles cannot wait if it is urgent: the board may call a separate general meeting for it.",
          "Day-to-day matters, such as choosing suppliers, stay with the board."
        ],
        answer: "Larchfield must hold its AGM by 30 September and may call another general meeting at any time for the new articles."
      },
      traps: [
        { wrong: "Every company must hold an AGM.", right: "Only public companies must; a private company holds one only if its articles require it." },
        { wrong: "Members can only decide at the AGM.", right: "A general meeting can be called at any time of year." },
        { wrong: "A board meeting is a kind of general meeting.", right: "Board meetings are for directors; general meetings are for members." }
      ],
      check: {
        q: "Which company must hold an annual general meeting?",
        options: ["A private company with no AGM rule in its articles", "A public company", "A dormant private company"],
        answer: 1,
        why: "The law requires a public company to hold an AGM each year. A private company need not, unless its articles require it."
      }
    },
    f3b: {
      cap: "Three resolutions",
      tldr: "An ordinary resolution needs a simple majority, a special one 75%; a written resolution lets a private company decide without meeting.",
      icon: "scale",
      points: [
        { h: "Ordinary resolution", t: "Passed by a **simple majority** (more than half) of the votes cast (**s.282**). It is the default for any decision that does not need more, such as **appointing** or **removing a director** or **removing the auditor**." },
        { h: "Special resolution", t: "Needs at least **75% of the votes cast** (**s.283**). The notice must set out the resolution's **full text** and say it is proposed as a special resolution." },
        { h: "Uses of a special resolution", t: "**Altering the articles**, **changing the name** (unless the articles allow another method), **reducing share capital**, **re-registering** as a public or private company and starting a **voluntary winding up**." },
        { h: "Votes cast", t: "Majorities at a meeting count only the votes **actually cast**: members who abstain or stay away are left out of the sum." },
        { h: "Written resolution", t: "Only a **private company** may pass one. It passes once members holding **more than half** (ordinary) or **75%** (special) of the **total voting rights** of eligible members agree: votes entitled to be cast, not votes cast." },
        { h: "Not by written resolution", t: "Removing a **director** or an **auditor** before the end of their term must be done at a **meeting**, so that the person can be heard." },
        { h: "Special notice", t: "A resolution to remove a director or auditor is an ordinary resolution, but the proposer must give the company **28 days' special notice** of it." },
        { h: "Becoming unlimited", t: "A private limited company re-registers as **unlimited** only with the assent of **every member** (100%, s.102), not by special resolution. Going from **unlimited to limited** needs a **special resolution** (s.105)." }
      ],
      visual: {
        kind: "compare", title: "Resolutions compared",
        cols: ["Ordinary", "Special", "Written (private only)"],
        rows: [
          { h: "Majority", cells: ["Over 50% of votes cast", "At least 75% of votes cast", "Over 50% or 75% of all eligible votes"] },
          { h: "Used for", cells: ["Default; remove director or auditor", "Articles, name, capital, winding up", "Most decisions of a private company"] },
          { h: "Not for", cells: ["Decisions that need a special one", "Nothing beyond the law's list", "Removing a director or auditor"] }
        ]
      },
      terms: [
        { t: "Ordinary resolution", d: "A resolution passed by a simple majority of the votes cast." },
        { t: "Special resolution", d: "A resolution passed by at least 75% of the votes cast, needed for major decisions such as altering the articles." },
        { t: "Written resolution", d: "A resolution of a private company passed by members signifying agreement in writing, without a meeting." },
        { t: "Special notice", d: "Notice of 28 days given to the company of an intention to propose a resolution to remove a director or auditor." }
      ],
      example: {
        scenario: "Thornbury Ltd's articles set no other way of changing its name. At a general meeting, a resolution to change the name gets 330 votes for and 120 against; 50 votes abstain.",
        steps: [
          "Changing the name needs a special resolution: at least 75% of the votes cast.",
          "Votes cast are 330 + 120 = 450; the 50 abstentions are not counted.",
          "75% of 450 is 337.5, so 330 votes are not enough.",
          "330 is more than half of 450, but an ordinary resolution cannot change the name."
        ],
        answer: "The resolution fails: it has a simple majority but not the 75% a special resolution needs."
      },
      traps: [
        { wrong: "A written resolution needs every member to sign.", right: "It needs the same majority as at a meeting, counted on all eligible voting rights." },
        { wrong: "Removing a director needs a special resolution.", right: "An ordinary resolution, after special notice, is enough." },
        { wrong: "Abstentions count as votes against.", right: "Only votes cast count towards the majority." },
        { wrong: "Public companies may use written resolutions.", right: "Only private companies may." }
      ],
      check: {
        q: "What majority does a special resolution need?",
        options: ["More than half of the votes cast", "At least 75% of the votes cast", "Every member's vote"],
        answer: 1,
        why: "A special resolution is passed by at least three quarters of the votes cast."
      }
    },
    f3c: {
      cap: "Calling a meeting",
      tldr: "Directors call general meetings; members with enough votes or the court can force one; notice is 14 days, 21 for a public AGM.",
      icon: "flag",
      points: [
        { h: "The board calls", t: "General meetings are normally called by the **directors**, acting as a board." },
        { h: "Members can require one", t: "Members holding at least **5%** of the paid-up voting capital can require a general meeting (**Companies Act 2006 s.303**). The directors must call it within **21 days**, for a date within **28 days** of the notice (s.304)." },
        { h: "If the directors fail", t: "The members who made the request may **call the meeting themselves**. The company must repay their **reasonable expenses** and may recover them from the directors at fault." },
        { h: "The court", t: "If it is **impracticable** to call or hold a meeting in the normal way, the court may order one and set how it is run, even with a **quorum of one** (**Re El Sombrero Ltd**, 1958)." },
        { h: "Others", t: "A public company's directors must call a meeting if its **net assets fall to half or less** of its called-up share capital. A resigning **auditor** may require a meeting to explain the reasons." },
        { h: "Length of notice", t: "At least **14 clear days** for a general meeting; **21 clear days** for a public company's AGM (**s.307**). The notice gives the date, time, place, the general nature of the business and the right to appoint a proxy." },
        { h: "Short notice", t: "A general meeting may be held at shorter notice if members holding **90%** of the voting shares agree (**95%** in a public company). A public company's AGM needs **all** members entitled to vote (s.337)." }
      ],
      visual: {
        kind: "flow", title: "When members want a meeting",
        steps: [
          { h: "Members with enough votes ask", t: "A request to the directors stating the business" },
          { h: "Directors call it", t: "Within 21 days, for a date within 28 days of the notice" },
          { h: "Directors do nothing", t: "The members who asked may call it themselves" },
          { h: "Costs repaid", t: "The company pays their reasonable expenses" },
          { h: "Meeting impossible", t: "The court may order one and set its rules" }
        ]
      },
      terms: [
        { t: "Clear days", d: "Days of notice that leave out the day the notice is given and the day of the meeting." },
        { t: "Short notice", d: "Agreement by a set majority of members to hold a meeting with less notice than the law requires." },
        { t: "Requisition", d: "A request by members holding enough of the voting capital that forces the directors to call a general meeting." }
      ],
      example: {
        scenario: "Members holding 12% of the paid-up voting capital of Ferncastle Ltd ask the directors to call a meeting to remove the chair. Five weeks later, nothing has happened.",
        steps: [
          "12% is above the 5% the Companies Act 2006 s.303 sets, so the request is valid.",
          "The directors had 21 days to call the meeting, and that time has passed.",
          "The members who asked may now call the meeting themselves.",
          "Ferncastle must repay their reasonable costs and may claim them back from the directors at fault.",
          "To remove the chair as a director, the members must also give the company 28 days' special notice."
        ],
        answer: "The members can hold the meeting without the board, at the company's expense."
      },
      traps: [
        { wrong: "Only the directors can ever call a meeting.", right: "Members with enough of the voting capital, and the court, can force one." },
        { wrong: "Members who call a meeting pay the costs.", right: "The company repays their reasonable expenses." },
        { wrong: "Every general meeting needs 21 days' notice.", right: "14 clear days is the rule; 21 applies to a public company's AGM." }
      ],
      check: {
        q: "What is the usual minimum notice for a general meeting of a private company?",
        options: ["7 clear days", "14 clear days", "28 clear days"],
        answer: 1,
        why: "A general meeting needs at least 14 clear days' notice; only a public company's AGM needs 21."
      }
    },
    f3d: {
      cap: "Running a meeting",
      tldr: "A meeting needs a quorum and a chair; votes go by show of hands or by poll; members may send proxies; minutes record what was decided.",
      icon: "people",
      points: [
        { h: "Quorum", t: "The **minimum** number who must be present for business to be done: usually **two** qualifying persons (members, proxies or company representatives), or **one** in a single-member company." },
        { h: "One is not a meeting", t: "A single person cannot form a meeting of a company with more members (**Sharp v Dawes**, 1876): decisions he takes alone are invalid." },
        { h: "The chair", t: "Usually the chair of the board. The **chair** keeps order, makes sure the business is dealt with, puts resolutions to the vote, **declares the result** and may adjourn if disorder stops the meeting." },
        { h: "Show of hands", t: "Each member present has **one vote**, however many shares they hold. The chair's declaration of the result stands unless a poll is demanded." },
        { h: "Poll", t: "Each member usually has **one vote per share**. The chair or enough **members** (for example **five** with votes, or **10%** of the voting rights) may demand one. The poll result replaces the show of hands." },
        { h: "Proxies", t: "Every member entitled to vote may appoint a **proxy**, who **need not be a member**, to attend, speak and vote for them. The notice of the meeting must say so." },
        { h: "Minutes", t: "The company must keep **minutes** of general meetings for at least **ten years**. Minutes signed by the chair are **evidence** of what was decided." }
      ],
      visual: {
        kind: "compare", title: "Two ways to vote",
        cols: ["Show of hands", "Poll"],
        rows: [
          { h: "Votes", cells: ["One per member present", "Usually one per share"] },
          { h: "Speed", cells: ["Quick", "Slower: votes are counted"] },
          { h: "When used", cells: ["First, as the normal method", "When validly demanded"] },
          { h: "Who wins", cells: ["The most hands", "The most shares voted"] }
        ]
      },
      terms: [
        { t: "Quorum", d: "The minimum number of qualifying persons who must be present for a meeting to do business." },
        { t: "Poll", d: "A vote in which each member's votes depend on the shares held, usually one vote per share." },
        { t: "Proxy", d: "A person appointed by a member to attend, speak and vote at a meeting on the member's behalf." },
        { t: "Minutes", d: "The written record of the proceedings and decisions of a meeting." }
      ],
      example: {
        scenario: "At a meeting of Gorsefield Ltd, a resolution is carried on a show of hands by 14 members to 6. Ula, who holds 30% of the voting shares, demands a poll. On the poll 2,400 shares vote for and 3,600 against.",
        steps: [
          "On a show of hands each member has one vote, so 14 to 6 carries the resolution.",
          "Ula holds 30% of the voting rights, well above the share needed to demand a poll, so her demand is valid.",
          "On a poll the votes count by shares: 2,400 for, 3,600 against.",
          "The poll result replaces the show of hands."
        ],
        answer: "The resolution fails: the poll, not the show of hands, decides."
      },
      traps: [
        { wrong: "A proxy must be a member.", right: "Anyone may be appointed as a proxy." },
        { wrong: "A show of hands counts shares.", right: "It counts members present; a poll counts shares." },
        { wrong: "One member can hold a meeting alone.", right: "Only in a single-member company, or where the court orders it." }
      ],
      check: {
        q: "On a poll, how are votes usually counted?",
        options: ["One vote per member present", "One vote per share held", "One vote per director"],
        answer: 1,
        why: "A poll weighs votes by shares, usually one vote per share, unlike a show of hands."
      }
    }
  },
  questions: [
    // F3(a): AGMs and other general meetings
    {
      id: "f3a-01", o: "f3a", type: "mc", marks: 1, diff: 1,
      stem: "A ________ company must hold an annual general meeting every year.\nWhich word correctly completes this sentence?",
      options: ["private", "public", "dormant"],
      answer: 1,
      wrong: { 0: "A private company need not hold an AGM unless its articles require one.", 2: "Being dormant does not create a duty to hold an AGM; the duty depends on being a public company." },
      why: "The law requires every public company to hold an AGM each year, within six months of its financial year end. Private companies are free of this rule unless their articles impose it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-02", o: "f3a", type: "mc", marks: 1, diff: 1,
      stem: "When must a private company hold an annual general meeting?",
      options: [
        "Every year, within six months of its year end",
        "Only if it has more than 50 members",
        "Only if its articles require one"
      ],
      answer: 2,
      wrong: { 0: "The six-month rule applies to public companies only.", 1: "The number of members does not decide it." },
      why: "A private company has no legal duty to hold an AGM. It must hold one only if its articles require it, and it can take most decisions by written resolution.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-03", o: "f3a", type: "mc", marks: 1, diff: 1,
      stem: "A public company must hold its AGM within ________ of the end of its financial year.\nWhich words correctly complete this sentence?",
      options: ["three months", "nine months", "six months"],
      answer: 2,
      wrong: { 0: "Three months is too short; the law allows six.", 1: "Nine months is longer than the law allows." },
      why: "The AGM of a public company must be held within six months of the day after its financial year ends.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-04", o: "f3a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is usually dealt with at a public company's AGM?",
      options: [
        "Setting the pay of junior staff",
        "Approving each week's spending by the managers",
        "Appointing or re-appointing the auditor"
      ],
      answer: 2,
      wrong: { 0: "Staff pay is a management matter for the board and its executives.", 1: "Day-to-day spending is management, which belongs to the board." },
      why: "The AGM is where the members receive the accounts and reports and appoint the auditor. Running the business is left to the directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-05", o: "f3a", type: "match", marks: 1, diff: 1,
      stem: "Match each meeting to its kind.",
      rows: [
        "The directors meet to approve a contract with a supplier",
        "In mid-year, the members meet to change the articles",
        "A public company's yearly meeting at which its accounts are laid"
      ],
      cols: ["Annual general meeting", "Other general meeting", "Board meeting"],
      answer: [2, 1, 0],
      why: "Directors decide at board meetings. A members' meeting called when needed is a general meeting other than the AGM. The yearly members' meeting that receives the accounts is the AGM.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-06", o: "f3a", type: "mc", marks: 1, diff: 1,
      stem: "Who takes the decisions at a general meeting?",
      options: ["The employees", "The members", "The auditor"],
      answer: 1,
      wrong: { 0: "Employees have no vote at a general meeting unless they are also members.", 2: "The auditor may attend and speak on audit matters but does not vote." },
      why: "A general meeting is a meeting of the company's members, who vote on the decisions the law or the articles keep for them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-07", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Halden Ltd is a private company. Its articles say nothing about annual general meetings. The finance director, Moira Quist, asks whether Halden must hold an AGM this year.\nWhich of the following is correct?",
      options: [
        "Yes, within six months of its year end",
        "Yes, but only in a year it pays a dividend",
        "No, a private company may never hold one",
        "No, unless its articles come to require one"
      ],
      answer: 3,
      wrong: { 0: "The six-month rule applies to public companies only.", 1: "Paying a dividend creates no duty to hold an AGM.", 2: "A private company may hold an AGM if it wishes; it just need not." },
      why: "A private company need not hold an AGM. If its articles are changed to require one, it must follow them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-08", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Corvane plc's financial year ends on 31 December 2026.\nWhat is the latest date by which it must hold its AGM?",
      options: ["31 March 2027", "30 June 2027", "30 September 2027", "31 December 2027"],
      answer: 1,
      wrong: { 0: "This allows only three months; the law allows six.", 2: "This is nine months after the year end, too late.", 3: "This is a full year later, far beyond the six months allowed." },
      why: "A public company must hold its AGM within six months of its year end. Six months from 31 December 2026 ends on 30 June 2027.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-09", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. An AGM is one kind of general meeting.\n2. A general meeting other than the AGM can only be called by order of the court.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: directors call general meetings whenever needed, and members can force one.", 2: "Only statement 1 is correct; statement 2 is wrong.", 3: "Statement 1 is correct: the AGM is a general meeting of the members held yearly." },
      why: "The AGM is a general meeting held once a year. Other general meetings are usually called by the directors at any time, so a court order is only a last resort.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-10", o: "f3a", type: "match", marks: 2, diff: 2,
      stem: "Kinds of meeting: is each of the following statements true or false?",
      rows: [
        "A general meeting other than the AGM may be held at any time it is needed",
        "Only public companies may hold general meetings",
        "At a general meeting, the votes are the members' votes",
        "A board meeting is a general meeting of the directors"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Any company may call a general meeting when business needs it, and the members vote there. A board meeting is a separate meeting of the directors, not a general meeting.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-11", o: "f3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are true of a private company?",
      options: [
        "It need not hold an AGM unless its articles require one",
        "It must hold an AGM within six months of its year end",
        "It may take many decisions by written resolution",
        "It may never hold a general meeting",
        "It must call a general meeting for every board decision"
      ],
      answer: [0, 2],
      wrong: { 1: "The six-month AGM rule applies to public companies only.", 3: "A private company may hold general meetings and must do so for some decisions, such as removing a director.", 4: "Board decisions are taken by the directors, not by the members in general meeting." },
      why: "Private companies have no duty to hold an AGM and may use written resolutions for most members' decisions, which saves the cost of meetings.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-12", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually dealt with at a public company's AGM?",
      options: [
        "Laying the annual accounts",
        "Electing directors who retire by rotation",
        "Setting the prices of the company's products",
        "Declaring a final dividend"
      ],
      answer: 2,
      wrong: { 0: "Laying the accounts is a normal item of AGM business.", 1: "Re-electing retiring directors is usual AGM business.", 3: "Members commonly declare the final dividend, as the directors recommend, at the AGM." },
      why: "Pricing is part of managing the business, which the articles give to the board. The AGM deals with the members' yearly matters: accounts, auditor, directors and dividend.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-13", o: "f3a", type: "match", marks: 2, diff: 2,
      stem: "Under typical articles, who decides each of the following?",
      rows: [
        "Choosing a new office supplier",
        "Removing a director before the end of the term",
        "Recommending the amount of a final dividend",
        "Altering the articles"
      ],
      cols: ["Board of directors", "Members in general meeting"],
      answer: [0, 1, 0, 1],
      why: "The board runs the business and recommends dividends. Removing a director and changing the articles are decisions the law keeps for the members.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-14", o: "f3a", type: "mc", marks: 2, diff: 3,
      stem: "Tessaly plc held its AGM in May. In September, its directors need the members to approve a change to the articles before a deal closes in November.\nWhat should the directors do?",
      options: [
        "Wait for next year's AGM, as articles change only there",
        "Call a general meeting now to propose the change",
        "Pass a board resolution changing the articles",
        "Ask the court to change the articles for them"
      ],
      answer: 1,
      wrong: { 0: "Articles can be changed at any general meeting, not only the AGM.", 2: "Altering the articles needs a special resolution of the members, not a board decision.", 3: "The court is not needed: the board can call a meeting itself." },
      why: "Directors can call a general meeting whenever business needs it. The members then decide on the change by special resolution.",
      rev: ['solve', 'fact']
    },

    // F3(b): ordinary, special and written resolutions
    {
      id: "f3b-01", o: "f3b", type: "mc", marks: 1, diff: 1,
      stem: "An ordinary resolution is passed by ________ of the votes cast.\nWhich words correctly complete this sentence?",
      options: ["a simple majority", "at least 75%", "every one"],
      answer: 0,
      wrong: { 1: "75% is the majority for a special resolution.", 2: "Unanimity is not needed for an ordinary resolution." },
      why: "An ordinary resolution needs more than half of the votes cast, a simple majority.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-02", o: "f3b", type: "mc", marks: 1, diff: 1,
      stem: "A special resolution needs at least ________ of the votes cast.\nWhich word correctly completes this sentence?",
      options: ["51%", "90%", "75%"],
      answer: 2,
      wrong: { 0: "A bare majority passes only an ordinary resolution.", 1: "90% is a short-notice threshold, not the majority for a special resolution." },
      why: "A special resolution is passed by a majority of at least three quarters of the votes cast.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-03", o: "f3b", type: "mc", marks: 1, diff: 1,
      stem: "Which companies may pass a members' written resolution instead of holding a meeting?",
      options: ["Any company", "Public companies only", "Private companies only"],
      answer: 2,
      wrong: { 0: "The written resolution procedure is limited to private companies.", 1: "Public companies must hold meetings; the written procedure is not open to them." },
      why: "Only a private company may pass members' resolutions in writing. A public company must hold a meeting.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-04", o: "f3b", type: "mc", marks: 1, diff: 1,
      stem: "The articles set no other method for any of these. Which of the following decisions does NOT need a special resolution?",
      options: ["Changing the company's name", "Appointing a director", "Altering the articles"],
      answer: 1,
      wrong: { 0: "Changing the name needs a special resolution unless the articles set another method.", 2: "Altering the articles needs a special resolution." },
      why: "A director is appointed by ordinary resolution. Changing the name and altering the articles are changes to the constitution, so they need a special resolution (75%).",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-05", o: "f3b", type: "match", marks: 1, diff: 2,
      stem: "Match each decision to the resolution it needs.",
      rows: ["Reducing the share capital", "Removing a director", "Re-registering as a public company"],
      cols: ["Ordinary resolution", "Special resolution"],
      answer: [1, 0, 1],
      why: "Reducing capital and re-registering change the company's structure, so they need a special resolution. Removing a director needs only an ordinary resolution, after special notice.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-06", o: "f3b", type: "mc", marks: 1, diff: 2,
      stem: "At a meeting, a resolution receives 60% of the votes cast.\nIt would pass as which kind of resolution?",
      options: ["A special resolution", "An ordinary resolution only", "Neither kind"],
      answer: 1,
      wrong: { 0: "A special resolution needs at least 75% of the votes cast.", 2: "60% is more than half, enough for an ordinary resolution." },
      why: "60% is a simple majority, which passes an ordinary resolution, but it is below the 75% a special resolution needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-07", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "At a general meeting of Brenmoor Ltd, a special resolution to alter the articles is put to a poll. 300 votes are cast for it and 100 against; holders of a further 50 votes are present but abstain.\nWhat is the result?",
      options: [
        "It fails: 300 is under 75% of the 450 votes present",
        "It passes as an ordinary resolution only",
        "It passes: 300 is 75% of the 400 votes cast",
        "It fails: a special resolution must be unanimous"
      ],
      answer: 2,
      wrong: { 0: "Abstentions are not votes cast, so they are left out of the sum.", 1: "The vote reaches 75% of the votes cast, so it passes as a special resolution.", 3: "A special resolution needs 75%, not every vote." },
      why: "Majorities at a meeting are counted on votes actually cast. 300 out of 400 is exactly 75%, which is enough for a special resolution.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-08", o: "f3b", type: "mc", marks: 2, diff: 3,
      stem: "Wickham Ltd has 1,000 shares, each with one vote. A written ordinary resolution is sent to all members. Holders of 450 shares agree, holders of 100 shares disagree and the rest do not reply.\nWhat is the position?",
      options: [
        "Passed: 450 is a majority of the replies",
        "Passed: silence counts as agreement",
        "Not passed: it needs every member's agreement",
        "Not passed: over 500 votes must agree"
      ],
      answer: 3,
      wrong: { 0: "A written resolution counts all eligible voting rights, not only replies.", 1: "Silence is not agreement; members must signify agreement.", 2: "Unanimity is not needed for a written resolution." },
      why: "A written ordinary resolution needs a simple majority of the total voting rights of eligible members: more than 500 of the 1,000 votes. 450 is not enough.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-09", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "A private company's members wish to take each of the following decisions by written resolution.\nWhich one may NOT be taken that way?",
      options: [
        "Altering the articles",
        "Removing a director before the end of the term",
        "Changing the company's name",
        "Approving a long service contract for a director"
      ],
      answer: 1,
      wrong: { 0: "Altering the articles may be done by written special resolution.", 2: "A change of name may be made by written special resolution.", 3: "Members may approve such a contract by written resolution." },
      why: "Removing a director (or an auditor) before the term ends must be done at a meeting, so that the person can be heard. Other decisions may be taken in writing.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-10", o: "f3b", type: "match", marks: 2, diff: 2,
      stem: "Resolutions: is each of the following statements true or false?",
      rows: [
        "The notice of a special resolution must set out its full text",
        "Abstentions count as votes against a resolution",
        "A written resolution of a private company needs every member's agreement",
        "A resolution to remove a director needs special notice"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "A special resolution's text must appear in the notice. Only votes cast count, so abstentions count for neither side. A written resolution needs the usual majority, not unanimity. Removing a director needs 28 days' special notice.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-11", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a private company:\n1. A written special resolution needs at least 75% of the total voting rights of the eligible members.\n2. A written resolution can remove the company's auditor before the end of the term.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: removing an auditor early must be done at a meeting.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: a written special resolution needs 75% of all eligible votes." },
      why: "Written resolutions use the meeting majorities but count every eligible vote. Removing a director or auditor before the term ends cannot be done in writing.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-12", o: "f3b", type: "mr", marks: 2, diff: 2,
      stem: "The articles set no rule of their own for any of these. Which TWO of the following may be done by ordinary resolution?",
      options: [
        "Removing the auditor",
        "Reducing the share capital",
        "Changing the company's name",
        "Appointing a new director",
        "Starting a members' voluntary winding up"
      ],
      answer: [0, 3],
      wrong: { 1: "A reduction of capital needs a special resolution.", 2: "A change of name needs a special resolution.", 4: "A voluntary winding up is started by special resolution." },
      why: "An ordinary resolution is the default. Removing an auditor (after special notice) and appointing a director need only a simple majority.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-13", o: "f3b", type: "match", marks: 2, diff: 2,
      stem: "Which kind of resolution does each of these decisions call for?",
      rows: [
        "Starting a voluntary winding up of the company",
        "Appointing a director",
        "Re-registering a private company as public",
        "Removing the auditor"
      ],
      cols: ["Ordinary resolution", "Special resolution"],
      answer: [1, 0, 1, 0],
      why: "Winding up voluntarily and re-registering are major changes needing 75%. Appointing a director and removing an auditor need a simple majority.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-14", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Kasper Ridley proposes, at a general meeting of Fenwick Ltd, a resolution to alter the articles. 70% of the votes cast are for it and 30% against.\nWhat is the result?",
      options: [
        "It fails, as a special resolution needs 75%",
        "It passes, as most members voted for it",
        "It passes, as Kasper gave special notice",
        "It fails, as the articles can never be changed"
      ],
      answer: 0,
      wrong: { 1: "A simple majority passes only an ordinary resolution; altering the articles needs a special one.", 2: "Special notice is for removing a director or auditor and does not lower the majority needed.", 3: "Articles may be altered by special resolution." },
      why: "Altering the articles requires a special resolution, passed by at least 75% of the votes cast. 70% falls short.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-15", o: "f3b", type: "mc", marks: 1, diff: 1,
      stem: "A member who wants to propose removing a director must give the company ________ days' special notice.\nWhich number correctly completes this sentence?",
      options: ["14", "21", "28"],
      answer: 2,
      wrong: { 0: "14 days is the usual notice of a general meeting, not special notice.", 1: "21 days is the notice of a public company's AGM." },
      why: "Special notice of 28 days must be given to the company of a resolution to remove a director or auditor.",
      rev: ['solve', 'fact']
    },

    // F3(c): calling a meeting and notice
    {
      id: "f3c-01", o: "f3c", type: "mc", marks: 1, diff: 1,
      stem: "General meetings are normally called by the ________.\nWhich words correctly complete this sentence?",
      options: ["auditor", "company secretary alone", "board of directors"],
      answer: 2,
      wrong: { 0: "An auditor may require a meeting in limited cases but does not normally call them.", 1: "The secretary sends notices on the board's instructions but does not decide alone to call a meeting." },
      why: "The directors, acting as a board, have the power to call general meetings.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-02", o: "f3c", type: "mc", marks: 1, diff: 1,
      stem: "Members holding the minimum share of the paid-up voting capital that the law sets can require ________ to call a general meeting.\nWhich words correctly complete this sentence?",
      options: ["the auditor", "the directors", "the registrar"],
      answer: 1,
      wrong: { 0: "The auditor has no duty to call a meeting at the members' request.", 2: "The registrar of companies keeps the public register and does not call companies' meetings." },
      why: "A valid members' request obliges the directors to call a general meeting within a set time; if they fail, the members who asked may call it themselves.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-03", o: "f3c", type: "mc", marks: 1, diff: 1,
      stem: "The directors ignore a valid members' request for a general meeting.\nWhat may the members who made the request do?",
      options: [
        "Call it themselves, at the company's cost",
        "Nothing, as only the board can call meetings",
        "Call it themselves, at their own cost"
      ],
      answer: 0,
      wrong: { 1: "The law lets the requesting members call the meeting when the directors fail to.", 2: "The company must repay the members' reasonable expenses." },
      why: "Where directors fail to call a requested meeting in time, the members who asked may call it, and the company must repay their reasonable expenses.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-04", o: "f3c", type: "mc", marks: 1, diff: 1,
      stem: "What is the minimum notice for a general meeting of a private company, unless short notice is agreed?",
      options: ["7 clear days", "14 clear days", "28 clear days"],
      answer: 1,
      wrong: { 0: "Seven days is less than the law requires.", 2: "28 days is the special notice period, not the notice of a meeting." },
      why: "A general meeting needs at least 14 clear days' notice. Only a public company's AGM needs 21.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-05", o: "f3c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following does a notice of a general meeting NOT need to state?",
      options: [
        "The date, time and place of the meeting",
        "The names of members who will vote in favour",
        "The general nature of the business"
      ],
      answer: 1,
      wrong: { 0: "The notice must give the date, time and place.", 2: "The notice must give the general nature of the business." },
      why: "How members will vote is not known in advance. Members need to know when and where the meeting is and what it will deal with, so they can decide whether to attend or send a proxy.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-06", o: "f3c", type: "match", marks: 1, diff: 2,
      stem: "Match each meeting to its minimum notice period.",
      rows: ["The AGM of a public company", "A general meeting of a private company"],
      cols: ["14 clear days", "21 clear days", "28 clear days"],
      answer: [1, 0],
      why: "A public company's AGM needs 21 clear days. Other general meetings, including all those of a private company, need 14.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-07", o: "f3c", type: "mc", marks: 2, diff: 3,
      stem: "Ingrid Saltash holds 90% of the shares in Pelham Ltd. The other two members, who hold 5% each, refuse to attend any meeting so that the quorum of two is never present. Ingrid wants to replace the board.\nWhat can she do?",
      options: [
        "Sign a written resolution removing the directors",
        "Act alone at a meeting, since she holds most shares",
        "Ask the court to order a meeting with a quorum of one",
        "Nothing, as a meeting without a quorum is impossible"
      ],
      answer: 2,
      wrong: { 0: "Directors cannot be removed before their term ends by written resolution.", 1: "Without a court order, one person cannot form a quorate meeting of a company with three members.", 3: "The court can step in where holding a meeting is impracticable." },
      why: "In Re El Sombrero Ltd (1958) the court ordered a meeting with a quorum of one where minority members blocked the quorum to stop the majority acting.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-08", o: "f3c", type: "mc", marks: 2, diff: 2,
      stem: "A private company wants to hold a general meeting at less than the normal notice.\nUnder the general rule, who must agree?",
      options: [
        "Members holding 75% of the voting shares",
        "Every member entitled to vote",
        "A majority of the directors",
        "Members holding 90% of the voting shares"
      ],
      answer: 3,
      wrong: { 0: "75% is the majority for a special resolution, not for short notice.", 1: "Unanimity is needed for a public company's AGM, not for a private company's general meeting.", 2: "Short notice protects members, so members, not directors, must agree." },
      why: "A private company's general meeting may be held at short notice if a majority holding at least 90% of the voting shares agrees (95% for a public company).",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-09", o: "f3c", type: "mc", marks: 2, diff: 2,
      stem: "Who must agree before a public company's AGM may be held at short notice?",
      options: [
        "Members holding 90% of the voting shares",
        "Members holding 95% of the voting shares",
        "The chair and the auditor",
        "All the members entitled to attend and vote"
      ],
      answer: 3,
      wrong: { 0: "90% is the private company figure for other general meetings.", 1: "95% applies to a public company's other general meetings, not its AGM.", 2: "Neither the chair nor the auditor can waive members' notice." },
      why: "Because the AGM is the members' yearly chance to hold the board to account, short notice of a public company's AGM needs every member entitled to attend and vote to agree.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-10", o: "f3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. The court may order a general meeting when it is impracticable to call one in the usual way.\n2. A public company's directors must call a general meeting if its net assets fall to half or less of its called-up share capital.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: a serious loss of capital obliges the directors to call a meeting.", 1: "Statement 1 is also correct: the court has this power.", 3: "Both statements are correct." },
      why: "The court can order a meeting where it cannot otherwise be called or held. A public company that loses half its called-up capital in net assets must call a meeting to consider what to do.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-11", o: "f3c", type: "match", marks: 2, diff: 2,
      stem: "Calling a meeting: is each of the following statements true or false?",
      rows: [
        "After a valid members' request, the directors must call the meeting within 21 days",
        "Members who call a meeting after the directors fail to act must pay all its costs",
        "Special notice is given to the company, not to the members",
        "A meeting called with too little notice is valid if the directors agree"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Directors have 21 days to call a requested meeting; if they fail, the company repays the members' reasonable costs. Special notice goes to the company. Short notice needs agreement by members, not directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-12", o: "f3c", type: "mr", marks: 2, diff: 2,
      stem: "Apart from the directors, which TWO of the following can cause a general meeting to be held?",
      options: [
        "Members holding enough of the paid-up voting capital",
        "A trade creditor owed money",
        "Any single member, however few shares they hold",
        "The court",
        "The company's bank"
      ],
      answer: [0, 3],
      wrong: { 1: "Creditors are not members and have no power to call a general meeting.", 2: "A member needs the minimum share of the paid-up voting capital the law sets, alone or with others.", 4: "A lender is an outsider with no right to call a members' meeting." },
      why: "Members with enough of the paid-up voting capital can require a meeting, and the court can order one when it is impracticable to call it normally.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-13", o: "f3c", type: "mc", marks: 2, diff: 2,
      stem: "On 1 March, members of Rowntree Ltd holding 12% of the paid-up voting capital, more than the law requires, ask the directors to call a meeting. By 15 April the directors have done nothing.\nWhat may the members do?",
      options: [
        "Call it themselves, the company repaying their costs",
        "Nothing until the next AGM, as only the board may call meetings",
        "Nothing, as the directors may refuse any members' request",
        "Only apply to the court, which alone may call the meeting"
      ],
      answer: 0,
      wrong: { 1: "Members with enough of the voting capital can force a meeting, so they need not wait.", 2: "A valid request binds the directors; they cannot simply refuse it.", 3: "The law lets the requesting members call the meeting themselves; the court is not the only route." },
      why: "The directors had 21 days to call the meeting and failed. The requesting members may call it, and the company must repay their reasonable expenses.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-14", o: "f3c", type: "mc", marks: 1, diff: 2,
      stem: "Who may require the directors to call a general meeting to hear the reasons for leaving office?",
      options: ["A resigning auditor", "A dismissed employee", "A former company secretary"],
      answer: 0,
      wrong: { 1: "An employee has no right to make the directors call a general meeting.", 2: "A company secretary has no such right." },
      why: "A resigning auditor who has matters to bring to the members' attention may require the directors to call a general meeting to consider them.",
      rev: ['solve', 'fact']
    },

    // F3(d): running a meeting
    {
      id: "f3d-01", o: "f3d", type: "mc", marks: 1, diff: 1,
      stem: "Unless the articles say otherwise, the quorum for a general meeting of a company with several members is ________ qualifying persons.\nWhich word correctly completes this sentence?",
      options: ["one", "two", "three"],
      answer: 1,
      wrong: { 0: "A quorum of one applies only to a single-member company.", 2: "Three is more than the general rule requires." },
      why: "The general rule is a quorum of two qualifying persons, such as members, proxies or company representatives.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-02", o: "f3d", type: "mc", marks: 1, diff: 1,
      stem: "Whom may a member appoint as proxy to vote at a general meeting?",
      options: ["Only another member", "Any person", "Only a director"],
      answer: 1,
      wrong: { 0: "A proxy need not be a member.", 2: "The choice is not limited to directors." },
      why: "Under the Companies Act 2006 s.324, a member may appoint any person as proxy to attend, speak and vote on the member's behalf.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-03", o: "f3d", type: "mc", marks: 1, diff: 1,
      stem: "On a ________, each member usually has one vote for each share held.\nWhich words correctly complete this sentence?",
      options: ["show of hands", "poll", "board vote"],
      answer: 1,
      wrong: { 0: "On a show of hands each member present has one vote, whatever the shareholding.", 2: "Directors vote at board meetings; shares do not count there." },
      why: "A poll weighs votes by shareholding, usually one vote per share.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-04", o: "f3d", type: "mc", marks: 1, diff: 1,
      stem: "How many votes does a member present have on a show of hands?",
      options: ["One for each share held", "One for each year as a member", "One, whatever the shareholding"],
      answer: 2,
      wrong: { 0: "Votes per share are counted on a poll.", 1: "Length of membership has no effect on voting." },
      why: "A show of hands gives one vote to each member present. It is quick but ignores the size of shareholdings.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-05", o: "f3d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is part of the chair's role at a general meeting?",
      options: [
        "Declaring the result of each vote",
        "Deciding alone which resolutions pass",
        "Choosing which members may vote"
      ],
      answer: 0,
      wrong: { 1: "Resolutions pass or fail on the members' votes, not on the chair's own decision.", 2: "The right to vote comes from the shares and the articles, not from the chair." },
      why: "The chair runs the meeting, puts resolutions to the vote and declares the results; the members decide.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-06", o: "f3d", type: "match", marks: 1, diff: 1,
      stem: "Match each way of counting votes to the method of voting.",
      rows: ["Votes counted per member present", "Votes counted per share held"],
      cols: ["Show of hands", "Poll"],
      answer: [0, 1],
      why: "A show of hands counts heads; a poll counts shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-07", o: "f3d", type: "mc", marks: 2, diff: 2,
      stem: "Westbury Ltd has 40 members. Only one member, Gareth Lomax, attends its general meeting. He declares that he has passed a resolution to change the company's auditor.\nWhat is the position?",
      options: [
        "Valid, as Gareth was the only member present",
        "Valid, if Gareth holds most of the shares",
        "Invalid, but only if another member objects within a year",
        "Invalid, as one person cannot form a meeting"
      ],
      answer: 3,
      wrong: { 0: "A meeting needs a quorum; one person cannot be a meeting of a 40-member company.", 1: "The size of his holding does not make one person a meeting.", 2: "The resolution was never validly passed; there is no time limit for objection that saves it." },
      why: "In Sharp v Dawes (1876) one person present was held not to be a meeting. With no quorum, no business can validly be done.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-08", o: "f3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is true of the right to demand a poll at a general meeting?",
      options: [
        "Only the chair of the meeting may demand one",
        "Members may demand one, not only the chair",
        "Only members who are also directors may demand one",
        "It must be demanded before the meeting opens"
      ],
      answer: 1,
      wrong: { 0: "Members also have a right to demand a poll; it is not the chair's alone.", 2: "The right belongs to members, whether or not they are directors.", 3: "A poll is demanded at the meeting, on or before the result of a show of hands is declared." },
      why: "The law protects members' right to demand a poll: besides the chair, a set number of members with votes, or members with a set share of the voting rights, may demand one.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-09", o: "f3d", type: "mc", marks: 2, diff: 2,
      stem: "At a meeting of Hollis Ltd, a resolution is carried on a show of hands by 12 members to 8. A poll is then validly demanded: 3,000 shares vote for and 5,000 against.\nWhat is the result?",
      options: [
        "It passes, as the show of hands came first",
        "It passes, as more members voted for it",
        "It must be voted on again at a new meeting",
        "It fails, as the poll result now decides"
      ],
      answer: 3,
      wrong: { 0: "Once a poll is validly demanded, the show of hands no longer decides.", 1: "The number of members counts only on a show of hands; the poll counts shares.", 2: "The poll settles the matter; no new meeting is needed." },
      why: "A valid poll decides the resolution, and on a poll votes count by shares: 3,000 for against 5,000 against.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-10", o: "f3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Minutes signed by the chair are evidence of what was done at the meeting.\n2. A company may destroy the minutes of its general meetings after one year.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: minutes must be kept for at least ten years.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: signed minutes are evidence of the proceedings." },
      why: "A company must keep minutes of general meetings for at least ten years, and minutes signed by the chair are evidence of the decisions taken.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-11", o: "f3d", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following statements about proxies true or false?",
      rows: [
        "A proxy may speak at the meeting",
        "A proxy may vote on a poll",
        "The notice of the meeting must tell members they may appoint a proxy",
        "A member who appoints a proxy loses the right to attend"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "A proxy may attend, speak and vote, and the notice must state the right to appoint one. Appointing a proxy does not stop the member attending in person.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-12", o: "f3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are true of the quorum at a general meeting?",
      options: [
        "If no quorum is present, the meeting cannot validly do business",
        "The quorum is the majority needed to pass a resolution",
        "A proxy can never count towards the quorum",
        "A single-member company may hold a meeting with a quorum of one",
        "The quorum is always half the members"
      ],
      answer: [0, 3],
      wrong: { 1: "The quorum is a number of people present, not a voting majority.", 2: "Proxies are qualifying persons and count towards the quorum.", 4: "The general rule is two qualifying persons, unless the articles say otherwise." },
      why: "Business done without a quorum is invalid. A company with one member is the exception: one qualifying person is a quorum.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-13", o: "f3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT part of the chair's role at a general meeting?",
      options: [
        "Keeping order at the meeting",
        "Adjourning when disorder stops the business",
        "Declaring the result of a vote",
        "Refusing a valid demand for a poll"
      ],
      answer: 3,
      wrong: { 0: "Keeping order is a central part of the chair's role.", 1: "The chair may adjourn a meeting that cannot continue because of disorder.", 2: "The chair declares the result of each vote." },
      why: "A valid demand for a poll is a member's right that the chair must respect; the chair cannot override it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-14", o: "f3d", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the term it describes.",
      rows: [
        "A person appointed to attend and vote for a member",
        "The minimum number who must be present to do business",
        "A count of votes based on shares held",
        "The written record of the meeting"
      ],
      cols: ["Proxy", "Quorum", "Poll", "Minutes"],
      answer: [0, 1, 2, 3],
      why: "A proxy acts for a member; the quorum is the minimum attendance; a poll counts votes by shares; minutes record the proceedings.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-16", o: "f3b", type: "mc", marks: 1, diff: 2,
      stem: "A private limited company may re-register as unlimited only if ________ of its members assent.\nWhich word(s) correctly complete this sentence?",
      options: ["75%", "90%", "all"],
      answer: 2,
      wrong: { 0: "75% is a special resolution, which is enough for most changes but not for giving up limited liability.", 1: "90% is the figure for short notice of a private company's meeting." },
      why: "Under the Companies Act 2006 s.102, every member must assent, because each member gives up limited liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-17", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Thornwick Ltd has 1,000 voting shares, one vote each. On a poll at a general meeting, a special resolution to alter the articles gets 460 votes for and 140 against. The other 400 shares are not voted.\nWhat is the result?",
      options: [
        "It passes, as at least 75% of the votes cast are for it",
        "It fails, as fewer than 75% of all the votes are for it",
        "It fails, as a special resolution needs every member's consent",
        "It passes only if it is later confirmed in writing"
      ],
      answer: 0,
      wrong: { 1: "At a meeting only the votes cast count; 460 of 1,000 is the wrong measure.", 2: "A special resolution needs 75%, not unanimity.", 3: "A resolution passed at a meeting needs no written confirmation." },
      why: "Votes cast are 460 + 140 = 600; 460 / 600 = 76.7%, which is at least 75%, so it passes (s.283). Shares not voted are left out.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-18", o: "f3b", type: "mc", marks: 2, diff: 3,
      stem: "The members of Helmsdale Ltd, a private company, hold 1,000 votes in all. A written special resolution to change its name is agreed by members holding 720 votes; no one else replies before it lapses.\nWhat is the result?",
      options: [
        "It passes, as everyone who replied agreed",
        "It fails, as it needs 75% of the total voting rights",
        "It passes, as 720 votes is more than half",
        "It fails, as a name can be changed only at a meeting"
      ],
      answer: 1,
      wrong: { 0: "A written resolution counts all eligible votes, not only those who reply.", 2: "More than half is enough for an ordinary resolution, not a special one.", 3: "A change of name can be made by written special resolution." },
      why: "A written special resolution needs 75% of the total voting rights of eligible members: 750 of 1,000. 720 / 1,000 = 72%, so it fails.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-15", o: "f3c", type: "mc", marks: 1, diff: 2,
      stem: "Members can require the directors to call a general meeting if they hold at least ________ of the paid-up voting capital.\nWhich figure correctly completes this sentence?",
      options: ["5%", "10%", "25%"],
      answer: 0,
      wrong: { 1: "10% was the figure under older UK law; the Companies Act 2006 s.303 now sets 5%.", 2: "25% is far above the figure the law sets." },
      why: "Under the Companies Act 2006 s.303, members holding at least 5% of the paid-up voting capital can require a general meeting.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-16", o: "f3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about notice of general meetings under the Companies Act 2006:\n1. A general meeting of a private company needs at least 14 clear days' notice.\n2. A public company's AGM needs at least 21 clear days' notice.\n3. A public company's AGM may be held at short notice if members holding 95% of the voting shares agree.\nWhich statements are correct?",
      options: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"],
      answer: 0,
      wrong: { 1: "Statement 3 is wrong: short notice of a public company's AGM needs all members entitled to vote; and statement 2 is correct.", 2: "Statement 3 is wrong, and statement 1 is correct.", 3: "Statement 3 is wrong, so not all three are correct." },
      why: "Notice is 14 clear days, or 21 for a public company's AGM (s.307). Short notice of a public company's AGM needs every member entitled to vote (s.337); 95% applies to its other general meetings.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-17", o: "f3c", type: "mc", marks: 1, diff: 2,
      stem: "Under the Companies Act 2006 s.304, once members with enough of the voting capital validly require a general meeting, the directors must send out the notice calling it within ________ of receiving the request.\nWhich words correctly complete this sentence?",
      options: ["14 days", "21 days", "28 days"],
      answer: 1,
      wrong: { 0: "14 days is the usual notice for a general meeting, not the time to call it.", 2: "28 days is the latest date for holding the meeting after the notice, not the time to call it." },
      why: "Under the Companies Act 2006 s.304, directors must call the meeting within 21 days, for a date not more than 28 days after the notice.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-19", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "The articles set no other method for any of these. Which of the following is NOT done by special resolution under the Companies Act 2006?",
      options: [
        "Altering the articles",
        "Changing the company's name",
        "Re-registering a private limited company as unlimited",
        "Reducing the share capital"
      ],
      answer: 2,
      wrong: { 0: "Altering the articles needs a special resolution.", 1: "A change of name may be made by special resolution.", 3: "A reduction of share capital needs a special resolution." },
      why: "A private limited company re-registers as unlimited only with the assent of every member (s.102), because each gives up limited liability. The other changes need a special resolution.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "f3a-15", o: "f3a", type: "mc", marks: 1, diff: 2,
      stem: "Vyner plc's board is preparing the notice of its annual general meeting. The draft gives the date, time and place, the general nature of the business and the right to appoint a proxy, and allows 14 clear days' notice. It does not say that the meeting is the annual general meeting. The members have not agreed to short notice. Which change is needed?",
      options: [
        "Give at least 21 days, but no need to say it is the AGM",
        "Say it is the AGM and give at least 21 days",
        "Say it is the AGM, but 14 days is enough"
      ],
      answer: 1,
      wrong: { 0: "The notice of an AGM must say that the meeting is an annual general meeting.", 2: "A public company's AGM needs 21 clear days unless every member entitled to vote agrees to less." },
      why: "A public company's AGM needs at least 21 clear days' notice, and the notice must state that the meeting is the annual general meeting.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-20", o: "f3b", type: "mc", marks: 2, diff: 3,
      stem: "Wakefield Tiles Ltd, a private company, has 1,000 shares, each with one vote, held by five members. The directors circulate a written resolution to change the articles. Members holding 700 shares agree to it; the holder of 100 shares replies opposing it; the holders of the other 200 shares do not reply before the resolution lapses. Which statement is correct?",
      options: [
        "It is passed, as 700 of the 800 votes returned agreed",
        "It is passed, as more than half of all the votes agreed",
        "It fails, as it needed 75% of all members' votes and got 70%",
        "It fails, as the articles cannot be changed by written resolution"
      ],
      answer: 2,
      wrong: { 0: "A written resolution counts the votes of all eligible members, not only those who reply.", 1: "More than half is enough for an ordinary resolution, but changing the articles needs a special resolution.", 3: "A private company may pass a special resolution in writing; only removing a director or an auditor cannot be done that way." },
      why: "Changing the articles needs a special resolution. In writing, that needs 75% of the total voting rights of eligible members: 750 of 1,000. 700 agreed, 70%, so it fails.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3c-18", o: "f3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about calling a general meeting true or false?",
      rows: [
        "Members holding 5% of the paid-up voting capital may require the directors to call a general meeting",
        "Directors who receive such a request must call the meeting within 21 days",
        "A private company's general meeting needs at least 14 clear days' notice",
        "The court may order a meeting where it is impracticable to call one in the normal way"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: 5% may require a meeting (s.303), the directors call it within 21 days (s.304), 14 clear days is the general minimum (s.307), and the court may order a meeting (s.306).",
      rev: ['solve', 'fact']
    },
    {
      id: "f3d-15", o: "f3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about proxies at a general meeting are correct?",
      options: [
        "A member may appoint a proxy who is not a member",
        "A proxy may attend and speak, but may not vote",
        "A proxy may vote on a show of hands as well as on a poll",
        "Only a member of the company may be appointed as a proxy"
      ],
      answer: [0, 2],
      wrong: { 1: "A proxy may attend, speak and vote for the member.", 3: "A proxy need not be a member." },
      why: "Every member entitled to vote may appoint a proxy, who need not be a member, to attend, speak and vote, including on a show of hands.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f3-01", area: "f", o: ["f3b", "f3c", "f3d"],
      scenario: "Quillon Ltd is a private company with 1,000 shares, each carrying one vote. Nadia Ferro holds 520 shares, Omar Bexley 250, Priya Lund 150 and Pieter Vane 80. Pieter is also a director. Nadia wants to remove Pieter from the board and to alter the articles so that the board may hold meetings online. She asks the other directors to call a general meeting.",
      items: [
        {
          id: "mtq-f3-01-1", type: "mc", marks: 2, diff: 2,
          stem: "How can Pieter be removed as a director before his term ends?",
          options: [
            "By a written resolution signed by Nadia alone, as majority holder",
            "Only by a special resolution at a general meeting",
            "By ordinary resolution at a meeting, on special notice",
            "By a resolution of the other directors at a board meeting"
          ],
          answer: 2,
          wrong: { 0: "A director cannot be removed early by written resolution, as he must be able to be heard at a meeting.", 1: "A simple majority is enough; a special resolution is not required.", 3: "Removing a director is a decision for the members, not the board." },
          why: "A director is removed by ordinary resolution at a general meeting, and special notice of 28 days must be given to the company.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-2", type: "match", marks: 2, diff: 2,
          stem: "All four members attend and vote on a poll. On the alteration of the articles, Nadia and Omar vote for, and Priya and Pieter vote against. Is each statement correct?",
          rows: [
            "The alteration passes as a special resolution",
            "If Omar had voted against, Nadia's votes alone would have passed the alteration",
            "Nadia's votes alone are enough to pass an ordinary resolution on this poll",
            "On a show of hands, Nadia would have one vote"
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 0],
          why: "770 of 1,000 votes is 77%, enough for a special resolution; Nadia's 520 (52%) is a simple majority but below 75%. On a show of hands each member present has one vote.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the notice of the meeting are correct?",
          options: [
            "At least 14 clear days' notice is needed unless short notice is agreed",
            "Nadia and Omar together hold enough shares to agree to short notice",
            "Members holding 90% of the voting shares could agree to short notice",
            "Quillon must give 21 days' notice because the meeting is a general meeting",
            "Notice need be sent only to members who will vote for the resolutions"
          ],
          answer: [0, 2],
          wrong: { 1: "Together they hold 77%, below the 90% needed for short notice.", 3: "21 days applies to a public company's AGM; Quillon is private.", 4: "Every member entitled to attend must receive notice." },
          why: "A private company's general meeting needs 14 clear days' notice, which members holding 90% of the voting shares may agree to shorten.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
