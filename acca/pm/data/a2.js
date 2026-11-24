// ACCA PM part A2: Using and controlling information. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).a2 = {
  lessons: {
    a2a: {
      cap: "Sources for control",
      tldr: "Internal records show what the business did; external sources show how that compares with markets and rivals. Control needs both.",
      icon: "search",
      points: [
        { h: "Internal sources", t: "The business's own records: the **financial accounts** and ledgers, payroll and time records, production and quality records, sales and order data, inventory records, HR files, customer complaints logged." },
        { h: "External sources", t: "From outside: **government statistics**, trade associations and industry surveys, competitors' published accounts and prices, suppliers' price lists, market research, the trade press, the internet, banks and credit agencies." },
        { h: "Primary and secondary", t: "**Primary** data is collected by the business for its own purpose, such as a customer survey. **Secondary** data was collected by someone else for another purpose, such as published industry figures." },
        { h: "The control cycle", t: "Set a plan or standard, **measure** actual results, **compare** them, then **act** on significant differences. Internal sources feed the measurement; budgets and standards are the yardstick." },
        { h: "External yardsticks", t: "Comparing results with industry averages, competitors or the economy shows whether a problem is the firm's own or affects everyone, and whether the budget itself was realistic." },
        { h: "Weighing a source", t: "Internal data is cheap, quick and about the firm's own operations, but can be inward-looking. External data widens the view but may be costly, out of date, of doubtful accuracy and not tailored to the firm." },
        { h: "Financial and non-financial", t: "Control uses money figures (costs, revenue, margins) and **non-financial** ones (waiting times, defects, complaints, staff turnover), which often warn of trouble before the financial results show it." }
      ],
      visual: {
        kind: "cycle", title: "Using information to control",
        steps: [
          { h: "Plan", t: "Budgets, standards and targets set" },
          { h: "Measure", t: "Actual results from internal records" },
          { h: "Compare", t: "Against plan and external benchmarks" },
          { h: "Act", t: "Correct the cause or revise the plan" }
        ]
      },
      terms: [
        { t: "Internal source", d: "Information that comes from the organisation's own records and systems." },
        { t: "External source", d: "Information that comes from outside the organisation, such as government statistics or competitors' accounts." },
        { t: "Primary data", d: "Data collected by the organisation itself for the purpose it is being used for." },
        { t: "Secondary data", d: "Data collected by someone else for another purpose and then used by the organisation." },
        { t: "Benchmarking", d: "Comparing an organisation's results or methods with those of others, such as competitors or the industry average." }
      ],
      traps: [
        { wrong: "Control uses internal information only.", right: "External benchmarks show whether results are good compared with the market and rivals." },
        { wrong: "Published external data can be taken as accurate and up to date.", right: "Check who produced it, when and for what purpose; it may not fit the firm's needs." },
        { wrong: "A survey the firm runs itself is secondary data.", right: "Data collected by the firm for its own purpose is primary." },
        { wrong: "Only financial figures matter for control.", right: "Non-financial measures often show problems earlier." }
      ],
      check: {
        q: "Which of these is an external source of management information?",
        options: ["The payroll records", "A trade association's industry survey", "The sales ledger"],
        answer: 1,
        why: "An industry survey comes from outside the organisation; the other two are its own records."
      }
    },
    a2b: {
      cap: "Controls on reports",
      tldr: "Controls over input, processing and output make internal information complete, accurate and seen only by the people who should see it.",
      icon: "shield",
      points: [
        { h: "Why controls", t: "Reports are only as good as the data in them. Controls make information **complete**, **accurate**, **authorised** and **timely**, and make sure it reaches the right people and no one else." },
        { h: "Input controls", t: "**Authorisation** of source documents, and **validation** checks: range, format, existence, completeness and **check digits**. Batch **control totals** and **hash totals** confirm nothing is lost or added at input." },
        { h: "Processing controls", t: "**Run-to-run** control totals between stages, reconciliations (report totals to the ledger), standard tested programs and spreadsheet controls: locked formula cells, version control, independent review." },
        { h: "Output controls", t: "A **distribution list** for each report, numbered pages or copies, review of output for **reasonableness** before issue, and secure disposal of spare copies." },
        { h: "Organisational controls", t: "**Segregation of duties**, so no one person both records and authorises; **audit trails** showing who changed what and when; supervision; trained staff; documented procedures." },
        { h: "Distribution", t: "Information should go on a **need-to-know** basis, in time to act, in a form the reader can use. Sending everything to everyone causes overload and breaches confidentiality." },
        { h: "Limits", t: "Validation shows data is **reasonable**, not that it is right: a valid but wrong figure still passes. Controls cost money, so match them to the risk." }
      ],
      visual: {
        kind: "flow", title: "Controls from data to report",
        steps: [
          { h: "Input", t: "Authorisation, validation checks, batch and hash totals" },
          { h: "Processing", t: "Run-to-run totals, reconciliations, locked formulae" },
          { h: "Output", t: "Reasonableness review, numbering, distribution list" },
          { h: "Distribution", t: "Need-to-know, on time, secure disposal" }
        ]
      },
      terms: [
        { t: "Validation check", d: "An automatic test that input data is reasonable, such as within a range or in the right format." },
        { t: "Check digit", d: "An extra digit worked out from the other digits of a code, so that a mistyped code is rejected." },
        { t: "Batch control total", d: "A total of an amount, such as invoice values, worked out before input and compared with the total the system records." },
        { t: "Hash total", d: "A total of numbers with no meaning when added, such as account codes, used only to check that a batch is complete." },
        { t: "Segregation of duties", d: "Splitting the steps of a task between different people so that one person cannot both carry out and hide an error or fraud." },
        { t: "Audit trail", d: "A record showing who entered or changed each item of data, and when." }
      ],
      traps: [
        { wrong: "Data that passes validation is correct.", right: "Validation tests only that data is reasonable; a plausible wrong figure still gets through." },
        { wrong: "Sending reports to everyone improves control.", right: "Information goes to those who need it; wider distribution adds overload and confidentiality risk." },
        { wrong: "A hash total is a total of the money amounts.", right: "That is a control total; a hash total adds figures with no meaning, such as codes." },
        { wrong: "Spreadsheets need no controls because the formulae calculate automatically.", right: "Formula errors, wrong versions and overwritten cells are common: lock, review and reconcile." }
      ],
      check: { q: "A payroll system rejects any weekly hours figure above 80. What kind of check is this?", options: ["A range check", "A hash total", "A distribution list"], answer: 0, why: "A range check rejects a value outside set limits." }
    },
    a2c: {
      cap: "Keeping secrets safe",
      tldr: "Confidential information needs physical, logical and people controls, plus backups and a recovery plan, matched to how sensitive it is.",
      icon: "lock",
      points: [
        { h: "What is at risk", t: "Highly confidential internal information: salaries, personal data on staff and customers, unpublished results, bid prices, product designs, merger plans. Leaks harm competitiveness, break the law and damage trust." },
        { h: "Threats", t: "Hacking, malware and **ransomware**, **phishing** emails, theft or loss of laptops and phones, careless or dishonest staff, leavers who keep access, fire, flood and system failure." },
        { h: "Physical controls", t: "Locked server rooms, **swipe-card** entry, visitor logs, CCTV, a **clean desk** policy, locked cabinets, shredding of confidential paper, fire and flood protection." },
        { h: "Logical access controls", t: "User IDs and strong **passwords**, **multi-factor authentication**, access rights set by role on a **need-to-know** basis, prompt removal of leavers' access, automatic log-out." },
        { h: "Protecting the data itself", t: "**Encryption** makes stolen data unreadable without the key. **Firewalls** filter traffic from outside. Anti-malware software, timely updates and **access logs** that are reviewed." },
        { h: "People controls", t: "Vetting staff, **confidentiality agreements**, training to spot phishing, clear policies on email and portable devices, and discipline for breaches." },
        { h: "Resilience", t: "Regular **backups** kept off-site or in a separate cloud, and a tested **disaster recovery plan** for restoring systems and carrying on the business after a major failure." },
        { h: "The law on personal data", t: "Data protection law requires personal data to be collected for stated purposes, kept to what is needed, accurate, held no longer than necessary and kept secure." }
      ],
      visual: {
        kind: "compare", title: "Layers of protection",
        cols: ["Examples", "Mainly guards against"],
        rows: [
          { h: "Physical", cells: ["Locks, swipe cards, clean desks, shredding", "Theft, prying eyes, damage"] },
          { h: "Logical", cells: ["Passwords, two-step log-in, access by role", "Unauthorised users inside and out"] },
          { h: "Technical", cells: ["Encryption, firewalls, anti-malware, logs", "Hacking, interception, malware"] },
          {
            h: "People",
            cells: ["Training, vetting, confidentiality agreements", "Phishing, carelessness, dishonesty"]
          },
          { h: "Resilience", cells: ["Off-site backups, disaster recovery plan", "Fire, failure, ransomware"] }
        ]
      },
      terms: [
        { t: "Encryption", d: "Turning data into a code that can be read only by someone with the key." },
        { t: "Firewall", d: "Hardware or software that checks traffic between a private network and the internet and blocks what is not allowed." },
        { t: "Multi-factor authentication", d: "Logging in with two or more separate proofs of identity, such as a password and a code sent to a phone." },
        { t: "Phishing", d: "A false message pretending to come from a trusted sender to trick someone into giving away passwords or data." },
        { t: "Disaster recovery plan", d: "A tested plan for restoring systems and data and keeping the business running after a major failure." },
        { t: "Need-to-know", d: "Giving each person access only to the information they require for their job." }
      ],
      traps: [
        { wrong: "A backup keeps data confidential.", right: "A backup protects against loss; confidentiality needs access controls and encryption." },
        { wrong: "A firewall protects against fire.", right: "A firewall filters network traffic; fire needs physical protection and off-site backups." },
        { wrong: "Strong technology makes staff training unnecessary.", right: "Many breaches start with a person tricked by phishing; training is essential." },
        { wrong: "Senior managers should have access to everything.", right: "Access follows need-to-know, whatever a person's seniority." }
      ],
      check: {
        q: "A laptop holding salary data is stolen. Which control would stop the thief reading the data?",
        options: ["An off-site backup", "Encryption of the laptop's drive", "A firewall"],
        answer: 1,
        why: "Encryption makes the data unreadable without the key; a backup only restores lost data."
      }
    },
    a2d: {
      cap: "Seeing the data",
      tldr: "Good visuals let managers see trends, comparisons and exceptions at a glance; a poor chart hides the message or misleads.",
      icon: "chart",
      points: [
        { h: "Why visuals matter", t: "People take in a picture far faster than a table of numbers. Charts and dashboards reveal **trends**, **patterns**, **outliers** and **relationships**, so managers act sooner and with more confidence." },
        { h: "More data, more need", t: "As data grows in volume, tables become unreadable. **Data visualisation** turns large data sets into something a busy manager can understand in seconds." },
        { h: "Pick the right chart", t: "**Line** graph for a trend over time, **bar** chart to compare items, **pie** chart for the parts of a whole at one time, **scatter** graph for a relationship between two variables." },
        { h: "Dashboards", t: "A **dashboard** shows a few key indicators on one screen, often with **red, amber and green** to flag exceptions, and drill-down to the detail behind each figure." },
        { h: "Good practice", t: "A clear title and message, labelled axes with units, a consistent scale, the source stated, little clutter, colour used sparingly and with labels, and the visual suited to its **audience**." },
        { h: "How charts mislead", t: "A bar chart's axis not starting at zero exaggerates changes; uneven time intervals, 3D effects and cherry-picked periods distort. A good chart is **honest** as well as clear." },
        { h: "Limits", t: "A chart shows what the data says, not why. It is only as good as the data behind it, and a striking chart can hide a weak sample." }
      ],
      visual: {
        kind: "compare", title: "Which chart for which message",
        cols: ["Shows best", "Example"],
        rows: [
          { h: "Line graph", cells: ["Trend over time", "Monthly sales for three years"] },
          { h: "Bar chart", cells: ["Comparing separate items", "Profit by division this year"] },
          { h: "Pie chart", cells: ["Parts of one whole", "Share of costs by type"] },
          { h: "Scatter graph", cells: ["Relationship of two variables", "Advertising spend against sales"] },
          { h: "Heat map", cells: ["Intensity across two dimensions", "Sales by store and hour"] }
        ]
      },
      terms: [
        { t: "Data visualisation", d: "Presenting data as charts, graphs, maps or dashboards so patterns can be seen quickly." },
        { t: "Dashboard", d: "A single screen showing a few key measures, often with colours flagging those off target." },
        { t: "RAG reporting", d: "Showing each measure as red, amber or green according to how far it is from target." },
        { t: "Heat map", d: "A grid in which colour strength shows the size of each value, such as sales by store and hour." },
        { t: "Outlier", d: "A value far away from the rest of the data, which may be an error or a sign of something important." }
      ],
      traps: [
        { wrong: "A pie chart shows change over time.", right: "Use a line graph for trends; a pie shows parts of a whole at one time." },
        { wrong: "3D effects make a chart clearer.", right: "They distort sizes and make values harder to compare." },
        { wrong: "A good dashboard shows every measure the business has.", right: "It shows the few that matter, with detail one click away." },
        { wrong: "A chart explains why something happened.", right: "It shows the pattern; finding the cause takes analysis." }
      ],
      check: { q: "Which chart best shows how monthly revenue has moved over the last three years?", options: ["A pie chart", "A line graph", "A scatter graph"], answer: 1, why: "A line graph shows a trend over time." }
    }
  },
  questions: [
    {
      id: "a2a-01", o: "a2a", type: "match", marks: 2, diff: 1,
      stem: "For each item used by managers at Garnock Mills Ltd, identify whether it is an internal or an external source of information.",
      rows: [
        "Payroll records",
        "A trade association's industry statistics",
        "Production records of machine hours",
        "A competitor's published annual report"
      ],
      cols: ["Internal", "External"],
      answer: [0, 1, 0, 1],
      why: "Payroll and production records are the company's own. Trade association statistics and competitors' reports come from outside.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-02", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "Hesketh Ltd plans to use published national figures on wage growth to judge whether its own labour costs are under control. Which TWO limitations of this external information should it bear in mind?",
      options: [
        "The figures may not match Hesketh's mix of skills and regions",
        "The figures may be some months out of date when published",
        "External information can never be used for control",
        "The figures will cost more than Hesketh's own payroll data",
        "The figures replace the need for a labour budget"
      ],
      answer: [0, 1],
      wrong: { 2: "External benchmarks are a useful part of control; this overstates the limitation.", 3: "Official statistics are usually free or cheap; cost is not the main concern here.", 4: "A benchmark complements the budget; it does not replace it." },
      why: "Secondary data was collected for another purpose, so it may not fit Hesketh's circumstances, and published statistics lag behind events.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-03", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Odette, marketing manager of Breckon Cycles Ltd, commissions a survey of 500 of its customers to find out why repeat sales have fallen. The survey results are ________. Which words correctly complete this sentence?",
      options: ["secondary data", "transaction data", "primary data", "published statistics"],
      answer: 2,
      wrong: { 0: "Secondary data was collected by someone else for another purpose.", 1: "Transaction data is recorded as sales and purchases happen, not gathered by a survey.", 3: "The results are Breckon's own, not published by an outside body." },
      why: "Data collected by the organisation itself for the purpose in hand is primary data.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-04", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Brinkhall Ltd's costs rose 12% this year against a budget of 3%. A trade body reports that costs across the industry rose by 4%. What does the external figure add to Brinkhall's control of costs?",
      options: [
        "It shows most of the rise is Brinkhall's own",
        "It shows the budget should have allowed for a 12% rise",
        "It shows the overrun needs no investigation",
        "It replaces the need for Brinkhall's internal cost records"
      ],
      answer: 0,
      wrong: { 1: "The industry rose only 4%, so 12% was not a reasonable expectation.", 2: "Brinkhall's rise is three times the industry's, which calls for investigation.", 3: "Internal records are still needed to find where the costs rose." },
      why: "An external benchmark separates conditions affecting everyone (4%) from the firm's own performance. Most of Brinkhall's 12% rise needs explaining from within.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-05", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Internal information is usually cheaper and quicker to obtain than external information. 2: External information such as competitors' prices helps managers judge whether internal results are good. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: external comparisons give context to internal results.", 1: "Statement 1 is also right: the firm already holds its own records.", 3: "Both statements are right." },
      why: "Internal data is already in the firm's systems, so it is cheap and quick. External data puts results in context: a 5% sales rise looks weak if rivals grew 15%.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-06", o: "a2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO internal sources would most help a manager at Tamsworth Engineering Ltd control labour costs?",
      options: [
        "Timesheets and clock-card records",
        "National wage statistics",
        "Payroll records analysed by department",
        "A competitor's annual report",
        "An industry salary survey"
      ],
      answer: [0, 2],
      wrong: { 1: "National statistics are external.", 3: "A competitor's report is external.", 4: "An industry survey is external." },
      why: "Time records show hours worked and idle; payroll records show what was paid, by department. Both are the firm's own records.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-07", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Martha, production manager at Delph Glass Ltd, sees that sand usage was 8% above standard last month. She finds that a new supplier's sand is wetter and switches back to the old supplier. Which stage of the control cycle is the switch of supplier?",
      options: [
        "Setting the standard",
        "Measuring actual results",
        "Comparing actual with plan",
        "Taking corrective action"
      ],
      answer: 3,
      wrong: { 0: "The standard was set before; it is not being changed.", 1: "Measuring usage came first and showed the 8% excess.", 2: "The comparison found the variance; the switch is what follows it." },
      why: "Control measures, compares and then acts. Removing the cause of an adverse variance is corrective action.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-08", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about sources of management information true or false?",
      rows: [
        "Government statistics are usually cheap but not tailored to one firm's needs.",
        "Information found on the internet can be relied on without checking its source.",
        "The financial accounting records are an internal source of management information.",
        "External information is of no use in controlling a business."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Official statistics are cheap but general. Internet content needs checking for author, date and purpose. The accounts are internal. External benchmarks help control.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-09", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Larkfield Inns Ltd runs 30 restaurants and wants to control the quality of its service at each one. Which information would be most useful for this?",
      options: [
        "Feedback scores and complaints by site",
        "National figures on spending in restaurants",
        "The group's share price over the year",
        "Interest rates forecast by the central bank"
      ],
      answer: 0,
      wrong: { 1: "National spending figures are about the market, not Larkfield's service.", 2: "The share price reflects investors' views of the group, not service at each site.", 3: "Interest rates matter for financing, not service quality." },
      why: "Quality of service is best controlled with non-financial measures for each site, such as feedback scores and complaints, compared with targets.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-10", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an internal source of information for Ravelin Foods Ltd?",
      options: [
        "Its sales ledger of customer accounts",
        "Its production records for each line",
        "A published survey of food retailers",
        "Its staff records held by HR"
      ],
      answer: 2,
      wrong: { 0: "The sales ledger is one of Ravelin's own records.", 1: "Production records are kept by Ravelin itself.", 3: "Staff records are held by Ravelin's HR function." },
      why: "A published survey comes from outside the company, so it is an external source.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-11", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are non-financial measures, drawn from internal records, that a call centre manager could use to control performance?",
      options: [
        "Average time callers wait to be answered",
        "The overtime cost for the month",
        "Calls handled per agent per hour",
        "The market share of the company",
        "Revenue from each call"
      ],
      answer: [0, 2],
      wrong: { 1: "Overtime cost is a financial measure.", 3: "Market share needs external data on the whole market.", 4: "Revenue is a financial measure." },
      why: "Waiting times and calls per agent come from the call system's own records and are not in money, so they are internal non-financial measures.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-12", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Information collected by another body for its own purpose, such as a trade journal's survey of prices, is called ________. Which words correctly complete this sentence?",
      options: ["primary data", "secondary data", "internal data", "transaction data"],
      answer: 1,
      wrong: { 0: "Primary data is collected by the user for its own purpose.", 2: "A trade journal is outside the organisation, so the data is external.", 3: "Transaction data is recorded by the firm's own systems as events happen." },
      why: "Secondary data was gathered by someone else for a different purpose and is reused by the organisation.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-13", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Why might Hartwell Tools Ltd rely mainly on internal information, rather than external market research, to control its day-to-day operations?",
      options: [
        "Internal information is always more accurate",
        "External information cannot legally be used",
        "Internal information is quicker and cheaper to get",
        "External information is only available once a year"
      ],
      answer: 2,
      wrong: { 0: "Internal data can contain errors too; 'always' overstates it.", 1: "There is no legal bar on using external information.", 3: "Much external information is published often, some of it daily." },
      why: "Day-to-day control needs fast, detailed figures about the firm's own activities, which its own records give cheaply.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-14", o: "a2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are external sources Wendell Paints Ltd could use to monitor its competitors?",
      options: [
        "Competitors' published financial statements",
        "Its own budget",
        "Reports in the trade press",
        "Its own sales invoices",
        "Its staff timesheets"
      ],
      answer: [0, 2],
      wrong: { 1: "The budget is internal and says nothing about competitors.", 3: "Sales invoices are internal records.", 4: "Timesheets are internal records." },
      why: "Competitors' published accounts and the trade press come from outside Wendell and contain information about rivals.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-15", o: "a2a", type: "mc", marks: 2, diff: 3,
      stem: "Selwyn Coaches Ltd's management accounts show profit on budget, but its share of bookings in the region has fallen from 30% to 24%. What does this suggest about using only internal financial information for control?",
      options: [
        "It shows the drop in market share is not important",
        "It can hide a weakening position that external data shows",
        "It is better than external data for judging market position",
        "It proves the budget was set too low"
      ],
      answer: 1,
      wrong: { 0: "A falling share means rivals are winning business, which threatens future profit, so it matters.", 2: "Market position can only be judged against the market, which needs external data.", 3: "Profit on budget says nothing certain about how the budget was set." },
      why: "Internal profit figures look backwards and inwards. Market share, an external comparison, warns that rivals are winning business even while the budget is met.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-01", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "For each check built into Pellworth Ltd's order system, identify the kind of validation check it is.",
      rows: [
        "An order for more than 5,000 units is rejected",
        "An account code must be two letters followed by four digits",
        "The last digit of a customer number is worked out from the others",
        "An order cannot be saved until the delivery address is filled in"
      ],
      cols: ["Range check", "Format check", "Check digit", "Completeness check"],
      answer: [0, 1, 2, 3],
      why: "A limit on size is a range check. A pattern of letters and digits is a format check. A digit computed from the rest catches mistyped codes. Required fields test completeness.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-02", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Before keying a batch of 40 supplier invoices, a clerk at Ancrum Ltd adds up their values. The system adds up the values it records and the two totals are compared. What is this control called?",
      options: ["A hash total of the invoice numbers", "A check digit", "A range check", "A batch control total"],
      answer: 3,
      wrong: { 0: "A hash total adds figures with no meaning, such as account codes, not money values.", 1: "A check digit verifies a single code, not a batch.", 2: "A range check tests each value against limits." },
      why: "A batch control total of a meaningful amount, worked out before input and compared afterwards, shows that every item was keyed and none added or changed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-03", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are output controls over management reports?",
      options: [
        "A distribution list for each report",
        "A range check on hours entered",
        "Reviewing each report for reasonableness before it is issued",
        "A password required at log-in",
        "Authorisation of source documents"
      ],
      answer: [0, 2],
      wrong: { 1: "A range check is an input control.", 3: "Passwords are access controls.", 4: "Authorising source documents is an input control." },
      why: "Output controls govern the finished report: that it looks right before it goes out, and that only the listed people receive it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-04", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "At Coldwell Ltd one clerk enters supplier invoices, authorises payments and changes suppliers' bank details. Which control is missing?",
      options: ["A check digit", "A range check", "A distribution list for reports", "Segregation of duties"],
      answer: 3,
      wrong: { 0: "A check digit catches mistyped codes; it does not stop one person controlling a whole process.", 1: "A range check tests input values against limits.", 2: "A distribution list controls who receives reports." },
      why: "When one person records, authorises and changes payment details, errors or fraud can go unseen. Splitting these duties between people is the control.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-05", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "Which is the best control over the distribution of Fenmoor Ltd's monthly divisional profit reports?",
      options: [
        "Emailing them to every member of staff",
        "Posting them on the company's public website",
        "Printing extra copies and leaving them in the staff room",
        "Access by role: each manager sees their own division"
      ],
      answer: 3,
      wrong: { 0: "Sending to everyone breaks confidentiality and causes overload.", 1: "Internal results must not be made public.", 2: "Spare printed copies are a security risk." },
      why: "Information should be distributed on a need-to-know basis. Role-based access gives each manager what they need and nothing else.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-06", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about controls over internal information true or false?",
      rows: [
        "Validation checks prove that input data is correct.",
        "Authorising source documents reduces the risk of false transactions.",
        "Reconciling report totals with the ledger helps detect lost data.",
        "Once data has passed validation, output needs no review."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Validation shows data is reasonable, not correct, so output still needs review. Authorisation stops unapproved transactions, and reconciliations reveal items lost or added in processing.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-07", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Kenmure Ltd's purchase system rejects any invoice whose number has already been recorded for the same supplier. What does this control mainly prevent?",
      options: [
        "An invoice being paid twice",
        "A mistyped supplier code",
        "A price above the agreed limit",
        "A missing delivery address"
      ],
      answer: 0,
      wrong: { 1: "A mistyped code is caught by a check digit or existence check.", 2: "Prices above a limit are caught by a range check.", 3: "Missing fields are caught by a completeness check." },
      why: "A duplicate check stops the same invoice being recorded twice, which would lead to paying it twice.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-08", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Each department at Ludlow Packaging Ltd downloads data from the ledger and builds its own spreadsheet reports. Which TWO risks does this create?",
      options: [
        "Different versions of the same figures in circulation",
        "Formula errors that no one checks",
        "Reports that are produced more slowly than by hand",
        "The ledger data being changed by the download",
        "Departments being unable to see any figures"
      ],
      answer: [0, 1],
      wrong: { 2: "Spreadsheets are usually faster than hand methods; speed is not the risk.", 3: "Downloading copies data; it does not change the ledger.", 4: "Departments see figures; the problem is their reliability." },
      why: "Uncontrolled spreadsheets lead to many versions of the truth and to formula and copying errors going unchecked.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-09", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Control totals passed between processing stages help show that all data input has been processed. 2: Reports should be sent to as many staff as possible so that errors are spotted. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong and statement 1 is right.", 2: "Statement 2 is wrong: wide distribution harms confidentiality and causes overload.", 3: "Statement 1 is right: run-to-run totals show nothing was lost." },
      why: "Run-to-run control totals show data was not lost or added in processing. Errors are caught by review before issue, not by sending reports to everyone.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-10", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "A reviewer at Holcombe Ltd wants to see who changed a figure in the budget system and when. Which control provides this?",
      options: ["A hash total", "A check digit", "A distribution list", "An audit trail"],
      answer: 3,
      wrong: { 0: "A hash total checks a batch is complete; it does not record who made changes.", 1: "A check digit validates a code.", 2: "A distribution list records who receives reports." },
      why: "An audit trail logs each entry and change with the user and time, so changes can be traced.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-11", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an input control?",
      options: [
        "A check digit on every product code",
        "A range check on quantities",
        "A batch control total",
        "A distribution list for reports"
      ],
      answer: 3,
      wrong: { 0: "A check digit validates codes as they are input.", 1: "A range check tests values on input.", 2: "A batch control total checks the input of a batch." },
      why: "A distribution list controls who receives finished reports: an output control.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-12", o: "a2b", type: "mr", marks: 2, diff: 3,
      stem: "Gerald, management accountant at Thirlby Ltd, finds that the monthly report is late and often wrong because figures from five spreadsheets are keyed into it by hand. Which TWO changes would most improve the report's reliability?",
      options: [
        "Drawing the figures straight from the main system instead of re-keying them",
        "Reconciling the report's totals with the ledger before it is issued",
        "Giving every manager the right to edit the report",
        "Adding three more spreadsheets for extra detail",
        "Removing passwords so staff can reach the files quickly"
      ],
      answer: [0, 1],
      wrong: { 2: "More people editing increases the risk of errors and unauthorised changes.", 3: "More spreadsheets mean more re-keying and more chances of error.", 4: "Removing passwords weakens control." },
      why: "Taking data straight from the source removes keying errors, and reconciling totals before issue catches what remains.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-13", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "A check that a figure lies between set upper and lower limits is a ________. Which words correctly complete this sentence?",
      options: ["format check", "range check", "check digit", "hash total"],
      answer: 1,
      wrong: { 0: "A format check tests the pattern of characters, not their size.", 2: "A check digit tests that a code is typed correctly.", 3: "A hash total checks that a batch is complete." },
      why: "A range check rejects values outside the limits set, such as more than 80 hours a week.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-14", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "For each control at Abbotsford Ltd, identify the stage of information production it belongs to.",
      rows: [
        "A check digit on product codes",
        "Control totals compared between processing runs",
        "A list of who is to receive each report"
      ],
      cols: ["Input", "Processing", "Output"],
      answer: [0, 1, 2],
      why: "Check digits test data as it is input. Run-to-run totals check processing. A distribution list governs output.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-15", o: "a2b", type: "mc", marks: 2, diff: 3,
      stem: "Quinta Ltd's budget spreadsheet has locked formula cells, a version number on every copy and a second person who reviews it before issue. What is the main risk these controls address?",
      options: [
        "Errors and unauthorised changes to figures",
        "Hackers reaching the network from the internet",
        "Loss of the spreadsheet in a fire",
        "Managers receiving the budget too late"
      ],
      answer: 0,
      wrong: { 1: "Outside attack is addressed by firewalls and access controls.", 2: "Loss in a fire is addressed by backups.", 3: "Timing is not what locking, versioning and review deal with." },
      why: "Locked cells stop formulae being overwritten, version numbers stop old copies being used, and review catches errors: all aimed at the integrity of the figures.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-01", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "For each threat to Marbury Ltd's confidential information, identify the control that most directly deals with it.",
      rows: [
        "A laptop holding salary data is stolen from a car",
        "A member of staff who left last month can still log in",
        "A fire destroys the server room",
        "Outsiders try to reach the network from the internet"
      ],
      cols: ["Encryption", "Prompt removal of access", "Off-site backup", "Firewall"],
      answer: [0, 1, 2, 3],
      why: "Encryption makes a stolen laptop's data unreadable. Leavers' access must be removed at once. Off-site backups allow recovery after a fire. A firewall filters traffic from the internet.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-02", o: "a2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are physical controls over confidential information?",
      options: [
        "A locked server room opened by swipe card",
        "Passwords for each user",
        "Encryption of email",
        "Shredding confidential paper",
        "Anti-malware software"
      ],
      answer: [0, 3],
      wrong: { 1: "Passwords are logical access controls.", 2: "Encryption is a technical control on the data.", 4: "Anti-malware software is a technical control." },
      why: "Physical controls protect the hardware, premises and paper: locked rooms and shredding.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-03", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a logical access control?",
      options: [
        "User accounts limiting what each person can see",
        "A swipe-card door to the finance office",
        "A security guard at reception",
        "A fireproof safe holding the backup tapes and disks"
      ],
      answer: 0,
      wrong: { 1: "A swipe-card door is a physical control.", 2: "A guard is a physical control.", 3: "A safe is a physical control." },
      why: "Logical access controls work inside the system: user IDs, passwords and access rights by role.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-04", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "A clerk at Drewton Ltd receives an email that looks as if it comes from the company's bank, asking her to confirm her online banking log-in. Which control most directly reduces the risk from emails like this?",
      options: [
        "More frequent backups of the accounts records and files",
        "A locked door on the accounts office",
        "Training staff to spot and report such emails",
        "A faster internet connection"
      ],
      answer: 2,
      wrong: { 0: "Backups help recovery but do not stop log-in details being given away.", 1: "A locked door does not stop an email reaching her.", 3: "Speed of connection has nothing to do with phishing." },
      why: "This is phishing, which tricks people rather than systems. Training staff to spot and report it is the main defence, backed by multi-factor log-in.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-05", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A backup prevents unauthorised people from reading data. 2: Encryption makes stolen data unreadable without the key. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong and statement 2 is right.", 2: "Statement 1 is wrong: a backup protects against loss, not unauthorised reading.", 3: "Statement 2 is right: that is what encryption does." },
      why: "Backups protect the availability of data; they are copies that need protecting too. Encryption protects confidentiality.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-06", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Alnwick Health Ltd holds details of its directors' pay and of patients' treatment. Which principle should decide who can open these files?",
      options: ["Seniority in the company", "First come, first served", "Length of service", "Need-to-know"],
      answer: 3,
      wrong: { 0: "Seniority alone does not justify access to every file.", 1: "Access must be controlled, not open to whoever asks first.", 2: "Length of service is irrelevant to whether access is needed." },
      why: "Highly confidential information should be open only to people whose jobs require it, whatever their rank.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-07", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about information security true or false?",
      rows: [
        "A password should be changed if someone else may know it.",
        "A disaster recovery plan sets out how systems will be restored after a major failure.",
        "A firewall protects data from being lost in a fire.",
        "Confidentiality agreements remove the need for access controls."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "A known password gives no protection. Disaster recovery plans restore systems. A firewall filters network traffic. Agreements deter leaks but do not stop access, so controls are still needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-08", o: "a2c", type: "mr", marks: 2, diff: 2,
      stem: "Tessaly Ltd's HR director keeps the salary file on a shared drive that every member of staff can open. Which TWO actions would best protect it?",
      options: [
        "Limit access to the file to named HR staff",
        "Log and review who opens the file",
        "Copy the file to a memory stick and keep it in a desk",
        "Email the file to all managers each month",
        "Print copies for each department"
      ],
      answer: [0, 1],
      wrong: { 2: "A memory stick is easily lost and an unlocked desk is no protection.", 3: "Emailing it widely spreads the risk.", 4: "Printed copies are hard to control." },
      why: "Access by need-to-know stops unauthorised viewing, and reviewed access logs deter misuse and show who has seen the file.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-09", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Why does Varley Bank Ltd keep and review logs of who opens customer files?",
      options: [
        "To deter and detect unauthorised access",
        "To speed up searches of the computer system",
        "To make the data unreadable to hackers",
        "To replace the need for passwords"
      ],
      answer: 0,
      wrong: { 1: "Logging adds work; it does not make systems faster.", 2: "Making data unreadable is the job of encryption.", 3: "Logs work alongside passwords; they do not replace them." },
      why: "Staff who know access is recorded are less likely to snoop, and reviewing the logs reveals any who do.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-10", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "Cleaners at Hurworth Ltd have seen next year's confidential budget papers left on desks overnight. Which control is most directly needed?",
      options: ["A firewall", "An off-site backup of the files", "A check digit", "A clean desk policy"],
      answer: 3,
      wrong: { 0: "A firewall protects networks, not paper on desks.", 1: "A backup protects against loss, not prying eyes.", 2: "A check digit validates codes." },
      why: "A clean desk policy requires confidential papers to be locked away when unattended.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-11", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT help keep Corran Ltd's confidential plans secure?",
      options: [
        "Encrypting the files",
        "Setting access rights by role",
        "Shredding draft copies once they are no longer needed",
        "Staff emailing files to personal accounts"
      ],
      answer: 3,
      wrong: { 0: "Encryption protects files if they are stolen.", 1: "Role-based access limits who can open them.", 2: "Shredding stops paper drafts being read." },
      why: "Sending files to personal email moves them outside the company's controls, where they can be read, kept or leaked.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-12", o: "a2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are requirements of data protection law on personal data?",
      options: [
        "Collecting only the data needed for a stated purpose",
        "Keeping the data secure and accurate",
        "Selling the data to any third party that asks",
        "Keeping the data for ever in case it is useful",
        "Publishing the data so customers can check it"
      ],
      answer: [0, 1],
      wrong: { 2: "Passing data on needs a lawful basis; selling to anyone breaks the law.", 3: "Personal data should be kept no longer than needed.", 4: "Publishing personal data would breach confidentiality." },
      why: "Data protection law limits personal data to stated purposes and what is needed, and requires it to be accurate and secure.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-13", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Which control best makes sure Pentland Logistics Ltd can keep working if its main server is destroyed?",
      options: [
        "A tested disaster recovery plan with off-site backups",
        "Stronger passwords",
        "A clean desk policy",
        "Confidentiality agreements signed by all staff and contractors"
      ],
      answer: 0,
      wrong: { 1: "Passwords stop unauthorised access but do not restore a destroyed server.", 2: "A clean desk policy protects paper information.", 3: "Agreements deter leaks; they do not restore systems." },
      why: "Recovering from the loss of a server needs copies of the data held elsewhere and a plan, tested in advance, for restoring the systems.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-14", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "Turning data into a code that can be read only with the right key is called ________. Which word correctly completes this sentence?",
      options: ["validation", "backup", "authentication", "encryption"],
      answer: 3,
      wrong: { 0: "Validation checks input is reasonable.", 1: "A backup is a copy kept against loss.", 2: "Authentication proves who a user is." },
      why: "Encryption scrambles data so that only someone with the key can read it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-15", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "Selina, IT manager at Hawkhurst Ltd, adds a code sent to each user's phone to the password needed to log in from outside the office. What is the main benefit?",
      options: [
        "Users no longer need a password",
        "All data held on the network is now encrypted as well",
        "A stolen password is no longer enough to log in",
        "The network can no longer catch malware"
      ],
      answer: 2,
      wrong: { 0: "The code is added to the password, not used instead of it.", 1: "Log-in checks do not encrypt stored data.", 3: "Multi-factor log-in does not stop malware arriving by other routes." },
      why: "Multi-factor authentication needs two separate proofs, so someone with only the password, for example from phishing, cannot get in.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-01", o: "a2d", type: "match", marks: 2, diff: 1,
      stem: "For each message the board of Calloway Ltd wants to see, identify the most suitable chart.",
      rows: [
        "How monthly sales have moved over three years",
        "How this year's profit compares across five divisions",
        "What share of total cost each cost type makes up",
        "Whether advertising spend and sales move together"
      ],
      cols: ["Line graph", "Bar chart", "Pie chart", "Scatter graph"],
      answer: [0, 1, 2, 3],
      why: "Trends over time suit a line graph, comparisons of items a bar chart, parts of a whole a pie chart, and a relationship between two variables a scatter graph.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-02", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "A bar chart in Norland Ltd's board pack shows revenue of $9.6m last year and $9.9m this year. The vertical axis starts at $9.5m, so this year's bar looks four times as tall. What is wrong with the chart?",
      options: [
        "Revenue should have been shown as a pie chart instead",
        "Bars should never be used for money",
        "Two years are too few to chart at all",
        "The axis not starting at zero exaggerates the rise"
      ],
      answer: 3,
      wrong: { 0: "A pie shows parts of a whole, not a comparison of two years.", 1: "Bar charts suit money values well.", 2: "Two values can be charted; the problem is the scale." },
      why: "Bar lengths are read as sizes. Starting the axis at $9.5m makes a 3% rise look like a fourfold one: a truncated axis misleads.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-03", o: "a2d", type: "num", marks: 2, diff: 1,
      stem: "The chart shows Bellmont Ltd's sales by quarter. By what percentage did sales rise from quarter 1 to quarter 4? Give your answer to one decimal place.",
      chart: {
        kind: "bar", title: "Bellmont Ltd: sales by quarter", x: "Quarter", y: "Sales ($'000)",
        series: [{ label: "Sales", points: [["Q1", 120], ["Q2", 135], ["Q3", 150], ["Q4", 162]] }]
      },
      answer: { value: 35, dp: 1, unit: "%" },
      steps: ["Rise = 162 - 120 = $42,000.", "Percentage rise = 42 ÷ 120 x 100 = 35.0%."],
      why: "A percentage change divides the change by the starting value. Reading values off a chart is a basic skill in using visual information.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-04", o: "a2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are benefits of giving managers at Dalby Stores Ltd a dashboard of key figures?",
      options: [
        "Key measures can be taken in at a glance",
        "Measures off target stand out, for example in red",
        "The figures are guaranteed to be accurate",
        "The underlying data is no longer needed",
        "Managers no longer need to make judgements"
      ],
      answer: [0, 1],
      wrong: { 2: "A dashboard displays data; it cannot make poor data accurate.", 3: "Dashboards are built from the underlying data and drill down to it.", 4: "Dashboards inform judgement; they do not replace it." },
      why: "A dashboard brings the few key measures together on one screen and flags exceptions, so managers see quickly what needs action.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-05", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Ferris Hotels Ltd's dashboard shows each hotel's occupancy as a red, amber or green dot only. Two of its managers are colour-blind. Which change best fixes this?",
      options: [
        "Add a label or symbol showing each status",
        "Use brighter shades of red and green",
        "Remove all colour and show a table",
        "Show only the hotels that are currently in red"
      ],
      answer: 0,
      wrong: { 1: "Brighter shades of red and green are still hard to tell apart for many colour-blind people.", 2: "Removing colour loses the quick visual flag for everyone else.", 3: "Hiding the rest loses the full picture and does not solve the colour problem." },
      why: "Good visualisation never relies on colour alone: a label or symbol keeps the quick signal and makes it readable for everyone.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-06", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: A pie chart is the best way to show how a figure changes over time. 2: A scatter graph can suggest whether two variables are related. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong and statement 2 is right.", 2: "Statement 1 is wrong: change over time suits a line graph.", 3: "Statement 2 is right: a scatter graph shows how two variables move together." },
      why: "A pie shows parts of a whole at one time; a line graph shows change over time. A scatter graph plots pairs of values to show a possible relationship.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-07", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "The new dashboard at Grimsdale Ltd has 40 charts on one screen and managers say they cannot find what matters. What is the best improvement?",
      options: [
        "Add more colours so each chart stands out",
        "Print the 40 charts as a paper pack",
        "Show a few key measures, with drill-down",
        "Replace the charts with full tables of figures"
      ],
      answer: 2,
      wrong: { 0: "More colours add clutter rather than focus.", 1: "Printing keeps the overload and loses drill-down.", 3: "Full tables are even harder to take in quickly." },
      why: "A dashboard works by focus: a small number of measures that matter most, with detail one click away, avoids information overload.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-08", o: "a2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about data visualisation true or false?",
      rows: [
        "Visuals help readers see patterns and outliers faster than tables.",
        "A chart's axes should be labelled, with units.",
        "3D effects make comparisons between values more accurate.",
        "A good chart shows why a trend has happened."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Pictures reveal patterns quickly, and labelled axes make them readable. 3D effects distort sizes. A chart shows what the data says; the cause needs analysis.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-09", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "The chart shows Ingleby Ltd's monthly maintenance cost against its budget. In which month was the cost furthest above budget?",
      chart: {
        kind: "line", title: "Ingleby Ltd: maintenance cost", x: "Month (1 = January)", y: "Cost ($'000)",
        series: [
          { label: "Budget", points: [[1, 50], [2, 50], [3, 50], [4, 50], [5, 50]] },
          { label: "Actual", points: [[1, 48], [2, 53], [3, 57], [4, 51], [5, 49]] }
        ]
      },
      options: ["February", "April", "March", "May"],
      answer: 2,
      wrong: { 0: "February was $3,000 over, less than March.", 1: "April was only $1,000 over.", 3: "May was $1,000 under budget." },
      why: "March's actual of $57,000 was $7,000 above the $50,000 budget, the largest gap. The line chart makes the peak easy to see.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-10", o: "a2d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO are features of good data visualisation?",
      options: [
        "A chart type that suits the message",
        "A clear title and labelled axes",
        "As many colours as possible",
        "Decorative pictures behind the data",
        "An axis cut short to make changes look bigger"
      ],
      answer: [0, 1],
      wrong: { 2: "Too many colours add clutter; colour should be used sparingly.", 3: "Decoration distracts from the data.", 4: "A cut-short axis misleads." },
      why: "Good visuals are clear and honest: the right chart for the message, with a title and labels that tell the reader what they are seeing.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-11", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "The board of Ormskirk Ltd wants to follow the group's return on capital employed over the last five years. Which visual is most suitable?",
      options: ["A line graph", "A pie chart", "A heat map", "A scatter graph"],
      answer: 0,
      wrong: { 1: "A pie shows parts of a whole, not a trend.", 2: "A heat map shows intensity across two dimensions; one measure over five years has only one.", 3: "A scatter graph shows a relationship between two variables." },
      why: "One measure over time is a trend, which a line graph shows best.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-12", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "A chart showing how each part contributes to a whole at one point in time is usually drawn as a ________. Which words correctly complete this sentence?",
      options: ["line graph", "scatter graph", "pie chart", "histogram"],
      answer: 2,
      wrong: { 0: "A line graph shows movement over time.", 1: "A scatter graph shows a relationship between two variables.", 3: "A histogram shows how often values fall into ranges." },
      why: "A pie chart divides a whole into slices in proportion to each part.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-13", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Why does data visualisation matter more as the volume of data a business holds grows?",
      options: [
        "Large data sets no longer need checking for accuracy",
        "Managers stop needing to understand the data",
        "Charts make the data smaller to store",
        "Patterns are hard to see in large tables"
      ],
      answer: 3,
      wrong: { 0: "Large data sets need as much checking as small ones.", 1: "Visuals help understanding; they do not remove the need for it.", 2: "Charts do not change how much data is stored." },
      why: "Nobody can read millions of rows. Visuals summarise them so trends, clusters and outliers become visible.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-14", o: "a2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would make a chart of Avebury Ltd's sales misleading?",
      options: [
        "A bar chart whose axis starts well above zero",
        "Time periods of uneven length shown evenly spaced",
        "Axes labelled with their units",
        "The same scale used for every region",
        "The source of the data given beneath it"
      ],
      answer: [0, 1],
      wrong: { 2: "Labels with units help the reader.", 3: "A consistent scale makes fair comparison possible.", 4: "Stating the source helps the reader judge reliability." },
      why: "A truncated axis exaggerates differences and uneven intervals distort trends; both mislead even if the numbers are right.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-15", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Bramwell Cafés Ltd wants one visual showing sales at each of its 12 cafés for each hour of the day, with busy times standing out. Which is the most suitable?",
      options: ["A heat map", "A pie chart", "A single line graph", "A scatter graph"],
      answer: 0,
      wrong: { 1: "A pie shows one whole split into parts, not two dimensions.", 2: "One line can show one café over the day, not twelve clearly.", 3: "A scatter graph shows a relationship between two variables, not intensity across a grid." },
      why: "A heat map shows a value across two dimensions, here café and hour, with colour strength picking out the busy times.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-16", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Pemsley Foods Co's weekly margin report is built in a spreadsheet that three analysts update. Last month a formula in the margin column was overwritten with a typed figure, and the wrong report went to the board and to all 25 store managers. Store managers can also see one another's staff costs, which the company treats as confidential. Ruth, the finance director, wants controls that deal directly with these two problems. Which TWO should she choose?",
      options: [
        "Locking formula cells and having a second analyst review the report before issue",
        "A distribution list giving each store manager only their own store's figures",
        "Check digits on the product codes entered at the tills",
        "Regular off-site backups of the spreadsheet",
        "A firewall between the head office network and the internet"
      ],
      answer: [0, 1],
      wrong: { 2: "Check digits catch miskeyed codes at input; they would not stop a formula being overwritten.", 3: "Backups protect against loss of the file, not against wrong figures or wide circulation.", 4: "A firewall filters outside traffic; both problems arose inside the company." },
      why: "Locked cells and independent review are spreadsheet processing and output controls that stop and catch the overwritten formula. A need-to-know distribution list keeps each store's staff costs confidential.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-17", o: "a2b", type: "match", marks: 2, diff: 3,
      stem: "Oriel Water Co's management accountant, Tomasz, is reviewing the controls over the monthly cost report that goes to the operations board. He finds that the report's total is reconciled to the ledger each month, and that every input batch carries a control total. He wants to be sure what these controls can and cannot do. Are the following statements true or false?",
      rows: [
        "Data that passes every validation check must be correct.",
        "A hash total is the total of the money amounts in a batch.",
        "Sending the report to every manager in the company strengthens control.",
        "Once the report reconciles to the ledger, no review for reasonableness is needed."
      ],
      cols: ["True", "False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. Validation shows data is reasonable, not right; a hash total adds meaningless figures such as codes; wide circulation adds overload and confidentiality risk; a reconciled report can still carry wrong but balancing figures, so it is reviewed before issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-16", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Larchwood Legal LLP keeps its clients' confidential files on its own servers. A junior employee recently opened an email that seemed to come from a client, typed her password into a fake login page, and the attacker then used it to read several files. The partners have since found that two staff who left last year could still log in remotely. Which pair of controls would most directly have prevented these two problems?",
      options: [
        "Multi-factor log-in and prompt removal of leavers' access",
        "Off-site backups and a tested disaster recovery plan",
        "A clean desk policy and shredding of confidential paper",
        "Encrypted backups and prompt removal of leavers' access"
      ],
      answer: 0,
      wrong: { 1: "Backups and recovery plans restore lost data; they do not stop someone reading it.", 2: "These protect paper records; both breaches were through system log-ins.", 3: "Removing leavers' access is right, but encrypting backups would not stop an attacker logging in with a stolen password." },
      why: "Multi-factor authentication means a stolen password alone does not open the system, and removing leavers' access at once closes the second gap. Both are logical access controls.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-a2-01", area: "a",
      o: ["a2a", "a2b", "a2c", "a2d"],
      scenario: "Quellan Clinics Ltd runs four private physiotherapy clinics. Each clinic keys its appointments, payments and patients' treatment notes into a central system. Clinic managers receive a monthly report; the board wants a dashboard instead. Last month a clinic receptionist booked an appointment for 31 hours by mistake, and a laptop holding patient notes was left on a train. Rafael, the finance director, wants to compare missed appointments between clinics and with a national survey that found 9% of physiotherapy appointments are missed.",
      table: {
        caption: "Quellan Clinics Ltd: appointments last month",
        head: ["Clinic", "Booked", "Missed"],
        rows: [["North", "1,200", "96"], ["South", "950", "114"], ["East", "1,400", "91"], ["West", "800", "60"]]
      },
      items: [
        {
          id: "mtq-a2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What percentage of appointments booked at the South clinic were missed? Give your answer to one decimal place.",
          answer: { value: 12, dp: 1, unit: "%" },
          steps: ["Missed rate = 114 ÷ 950 x 100 = 12.0%."],
          why: "The missed rate is missed appointments divided by appointments booked. South's 12.0% is above the national 9%, so it calls for investigation.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a2-01-2", type: "mc", marks: 2, diff: 1,
          stem: "Which validation check would have stopped the 31-hour appointment being recorded?",
          options: ["A check digit", "A hash total", "A range check", "A format check"],
          answer: 2,
          wrong: { 0: "A check digit tests codes, not the size of a value.", 1: "A hash total checks a batch is complete.", 3: "31 is in a valid number format; only its size is wrong." },
          why: "A range check rejects values outside set limits, such as an appointment longer than, say, 2 hours.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a2-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO controls would most directly reduce the risk from the laptop left on the train?",
          options: [
            "Encrypting the laptop's drive",
            "Requiring a password and a phone code to log in",
            "A monthly backup of the clinic's system",
            "A distribution list for the monthly report",
            "A clean desk policy at each clinic"
          ],
          answer: [0, 1],
          wrong: { 2: "A backup restores lost data but does not stop a finder reading the notes.", 3: "A distribution list controls who receives reports, not a lost device.", 4: "A clean desk policy covers papers in the office, not laptops on trains." },
          why: "Encryption keeps the notes unreadable without the key, and multi-factor log-in stops a finder getting into the device or systems.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a2-01-4", type: "match", marks: 2, diff: 2,
          stem: "Classify each item Rafael could use.",
          rows: [
            "The clinics' appointment records",
            "The national survey of missed appointments",
            "Patients' feedback forms collected by Quellan",
            "A competitor's published price list"
          ],
          cols: ["Internal", "External"],
          answer: [0, 1, 0, 1],
          why: "Appointment records and Quellan's own feedback forms are internal. The national survey and a competitor's prices come from outside.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Which visual would best show the board how each clinic's missed-appointment rate compares with the others and with the national 9%?",
          options: [
            "A pie chart of missed appointments by clinic",
            "A bar chart of each clinic's rate, with a line at 9%",
            "A scatter graph of appointments booked against missed",
            "A table of every appointment missed"
          ],
          answer: 1,
          wrong: { 0: "A pie shows shares of the total missed, not each clinic's rate against a benchmark.", 2: "A scatter graph looks for a relationship, not a comparison with a benchmark.", 3: "A full table overloads the board and shows no comparison at a glance." },
          why: "Comparing items suits a bar chart, and a reference line at the benchmark makes clinics above 9% stand out at once.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: []
};
