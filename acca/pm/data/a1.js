// ACCA PM part A1: Management information systems. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).a1 = {
  lessons: {
    a1a: {
      cap: "What systems do",
      tldr: "An information system captures, processes, stores and sends out information so managers can plan, control and decide well.",
      icon: "cpu",
      points: [
        { h: "Five activities", t: "Every information system **captures** data, **processes** it (sorts, calculates, summarises), **stores** it, lets users **retrieve** it and **distributes** the results to the people who need them." },
        { h: "Three management uses", t: "The output serves **planning** (setting objectives and budgets), **control** (comparing actual with plan and acting on the gaps) and **decision making** (choosing between options)." },
        { h: "Feedback and feed-forward", t: "**Feedback** control compares what has happened with the plan and corrects it. **Feed-forward** control compares a forecast with the plan and acts before the problem arises." },
        { h: "Not only computers", t: "An information system is people, procedures, data and technology working together. Much of it is computerised, but meetings, phone calls and paper reports are part of it too." },
        { h: "Qualities of good information", t: "Good information is **accurate**, **complete** enough, **cost-effective**, aimed at its **user**, **relevant**, from a **reliable** source, **timely** and **easy to use**. A memory aid: ACCURATE." },
        { h: "More is not better", t: "Too much detail causes **information overload**: the important figure is buried. Reports should summarise, highlight exceptions and go to the person able to act." },
        { h: "Where value comes from", t: "Information has value only if it leads to a **better decision or action**. A report that changes nothing is a cost with no benefit." }
      ],
      visual: {
        kind: "flow",
        title: "What an information system does",
        steps: [
          { h: "Capture", t: "Orders, scans, timesheets, outside data" },
          { h: "Process", t: "Sort, calculate, summarise, compare with plan" },
          { h: "Store", t: "Databases, files, archives kept secure" },
          { h: "Distribute", t: "Reports and dashboards to those who act" },
          { h: "Use", t: "Plan, control and decide" }
        ]
      },
      terms: [
        { t: "Information system", d: "People, procedures, data and technology that collect, process, store and distribute information for an organisation." },
        { t: "Feedback control", d: "Comparing actual results with the plan and taking action to correct differences." },
        { t: "Feed-forward control", d: "Comparing forecast results with the plan and acting before differences happen." },
        { t: "Information overload", d: "Receiving so much information that the important parts are missed or decisions are delayed." },
        { t: "Exception report", d: "A report that shows only the items falling outside an expected range, so managers see what needs action." }
      ],
      traps: [
        { wrong: "The more information managers get, the better they decide.", right: "Too much detail hides what matters; summaries and exceptions help more." },
        { wrong: "An information system means the computer.", right: "It is people, procedures and data as well as hardware and software." },
        { wrong: "Control only looks backwards.", right: "Feed-forward control acts on forecasts before results arrive." },
        { wrong: "Information must be perfectly accurate to be useful.", right: "It must be accurate enough for the decision; perfect accuracy may cost too much or arrive too late." }
      ],
      check: {
        q: "A forecast shows cash running out in March, so the treasurer arranges an overdraft in January. What kind of control is this?",
        options: ["Feedback control", "Feed-forward control", "Output control"],
        answer: 1,
        why: "The action is taken on a forecast, before the shortfall happens: that is feed-forward control."
      }
    },
    a1b: {
      cap: "Costs and benefits",
      tldr: "A new system is worth having only if its benefits, tangible and intangible, exceed all its costs over its life.",
      icon: "scale",
      points: [
        { h: "Initial costs", t: "Hardware, software, installation, **data conversion** from the old system, **testing**, **training**, consultants and any **parallel running** while old and new systems run side by side." },
        { h: "Running costs", t: "Licence and cloud fees, **maintenance** and support contracts, extra IT staff, upgrades, security, insurance and consumables. They last for the **whole life** of the system." },
        { h: "Tangible benefits", t: "Benefits that can be measured in money: fewer staff or less overtime, lower inventory holding, fewer errors to correct, lower postage and printing, faster collection of cash." },
        { h: "Intangible benefits", t: "Benefits hard to put a figure on: **better decisions**, happier customers, better staff morale, a stronger competitive position. Estimate them where possible rather than leave them out." },
        { h: "Costs of information", t: "**Direct data capture** (bar codes, scanners, timesheets filled in), **processing** (keying data in, payroll processing) and **indirect** costs: information overload, poorer decisions, staff stress and managers' time." },
        { h: "Relevant costs only", t: "Judge the decision on **future, incremental cash flows**. Money already spent, such as a finished feasibility study, is **sunk** and is left out." },
        { h: "Appraising the project", t: "Compare costs and benefits by **payback** (how fast the outlay is recovered) and **net present value** (discounted net benefits). Benefits usually come later and are less certain than costs." },
        { h: "Value of information", t: "Information is worth the extra profit the better decision brings: **profit with it less profit without it**. Pay no more than that for it." }
      ],
      visual: {
        kind: "compare",
        title: "Costs and benefits of a new system",
        cols: ["Tangible (in money)", "Intangible (hard to value)"],
        rows: [
          {
            h: "Costs",
            cells: ["Hardware, licences, training, conversion, maintenance", "Disruption, staff stress, management time"]
          },
          {
            h: "Benefits",
            cells: ["Staff savings, less inventory, fewer errors", "Better decisions, customer goodwill, morale"]
          }
        ]
      },
      terms: [
        { t: "Cost-benefit analysis", d: "Comparing all the costs of a project with all its benefits to see whether it is worth doing." },
        { t: "Intangible benefit", d: "A benefit that is real but hard to measure in money, such as better decisions or customer goodwill." },
        { t: "Parallel running", d: "Running the old and new systems side by side for a time so the new one can be checked before the old one stops." },
        { t: "Sunk cost", d: "A cost already paid or committed, which a decision cannot change and so is ignored." },
        { t: "Value of information", d: "The extra profit that a better decision brings because the information is available." }
      ],
      example: {
        scenario: "Corrin Ltd is considering a new stock system. It costs $160,000 now, plus $20,000 of training now. A feasibility study costing $8,000 has already been paid for. The system will save $70,000 a year in holding costs and clerical time, and the annual support contract costs $10,000. Life: 4 years. Discount factors at 10%: year 1 0.909, year 2 0.826, year 3 0.751, year 4 0.683.",
        steps: [
          "Relevant outlay now = $160,000 + $20,000 = $180,000; the $8,000 study is sunk and left out.",
          "Net annual benefit = $70,000 - $10,000 = $60,000.",
          "Payback = $180,000 ÷ $60,000 = 3 years.",
          "Sum of the factors = 0.909 + 0.826 + 0.751 + 0.683 = 3.169.",
          "Present value of benefits = $60,000 x 3.169 = $190,140.",
          "NPV = $190,140 - $180,000 = $10,140."
        ],
        answer: "The system pays back in 3 years and has a positive NPV of $10,140 before any intangible benefits, so on these figures it is worth buying."
      },
      traps: [
        { wrong: "Leave out benefits that cannot be measured exactly.", right: "Estimate them, or at least list them beside the figures; leaving them out undervalues the system." },
        { wrong: "Include the feasibility study already paid for.", right: "It is sunk: it is the same whatever is decided." },
        { wrong: "Costs stop when the system goes live.", right: "Running costs continue for the system's whole life." },
        { wrong: "Keying timesheets into the payroll system is a direct data capture cost.", right: "Capture is collecting the data at source (filling in the timesheet, scanning a bar code); keying it in and processing it are processing costs." },
        { wrong: "The value of information is what it costs to produce.", right: "Its value is the extra profit from the better decision; cost is what it must not exceed." }
      ],
      check: {
        q: "Which of these is an intangible benefit of a new reporting system?",
        options: ["Two fewer clerks needed", "Managers making better-informed decisions", "Lower printing costs"],
        answer: 1,
        why: "Better decisions are real but hard to value in money; the other two can be measured directly."
      }
    },
    a1c: {
      cap: "Networks at work",
      tldr: "Networks, intranets, extranets and wireless links share information fast with staff and partners, but bring security risks.",
      icon: "globe",
      points: [
        { h: "Networks", t: "A **local area network** links computers on one site; a **wide area network** links sites far apart. Networks let users share data, files, printers and software, and keep one up-to-date copy of the data." },
        { h: "The internet", t: "A worldwide public network. Businesses use it for **e-commerce**, email, video calls, **cloud computing** (renting software and storage), research on markets and competitors, and reaching customers anywhere." },
        { h: "Intranet", t: "A private network that works like the internet but is open only to **the organisation's own staff**: policies, manuals, forms, staff news, shared reports and dashboards." },
        { h: "Extranet", t: "Part of an intranet opened to chosen **outsiders** such as suppliers or key customers, who log in to see stock levels, place orders or track deliveries." },
        { h: "Wireless technology", t: "Wi-Fi, mobile data and tags let staff work **away from a desk**: sales staff check stock at a client, engineers update jobs on site, scanners and RFID tags track goods as they move." },
        { h: "Benefits", t: "Faster, cheaper communication, **real-time** information, less paper, remote and flexible working, closer links with suppliers and customers, and one shared version of the data." },
        { h: "Risks", t: "Hacking, viruses and other malware, data theft, loss of service if the network fails, lost or stolen devices, and dependence on outside providers. Firewalls, passwords and encryption reduce them." }
      ],
      visual: {
        kind: "compare", title: "Who can use which network",
        cols: ["Open to", "Typical business use"],
        rows: [
          { h: "Internet", cells: ["Anyone, worldwide", "E-commerce, email, cloud services, research"] },
          {
            h: "Intranet",
            cells: ["The organisation's own staff only", "Policies, manuals, internal reports, dashboards"]
          },
          { h: "Extranet", cells: ["Chosen suppliers and customers", "Orders, stock levels, delivery tracking"] },
          { h: "Wireless", cells: ["Authorised users on the move", "Field sales, site engineers, stock scanning"] }
        ]
      },
      terms: [
        { t: "Local area network (LAN)", d: "A network linking computers and devices on one site, such as an office or factory." },
        { t: "Wide area network (WAN)", d: "A network linking computers at sites far apart, often in different towns or countries." },
        { t: "Intranet", d: "A private network using internet technology that only the organisation's own staff can use." },
        { t: "Extranet", d: "Part of an organisation's private network that chosen outsiders, such as suppliers or customers, can log in to." },
        { t: "Cloud computing", d: "Using software, storage and computing power provided over the internet by an outside provider, paid for as used." }
      ],
      traps: [
        { wrong: "An intranet is open to customers.", right: "An intranet is for staff only; giving outsiders access makes it an extranet." },
        { wrong: "Wireless access removes the need for security.", right: "Wireless links and portable devices raise security risks: they need encryption and passwords." },
        { wrong: "Cloud computing means the data is no longer the firm's responsibility.", right: "The firm still answers for its data, so it must check the provider's security and reliability." },
        { wrong: "A network only saves money on hardware.", right: "Its main gain is shared, up-to-date information, available quickly wherever it is needed." }
      ],
      check: { q: "A supplier logs in to a manufacturer's system to see when its next order is due. What is it using?", options: ["An intranet", "An extranet", "A local area network"], answer: 1, why: "Access to part of a private network given to chosen outsiders is an extranet." }
    },
    a1d: {
      cap: "Information by level",
      tldr: "Strategic, management control and operational decisions need information that differs in source, detail, time span and certainty.",
      icon: "layers",
      points: [
        { h: "What accountants need", t: "Management accountants need information to **plan**, to **control** against plan and to **make decisions**: costs, revenues, volumes, budgets, forecasts, and outside data on markets, competitors and the economy." },
        { h: "Anthony's three levels", t: "Robert Anthony split management work into **strategic planning** (the board), **management control** (middle managers) and **operational control** (supervisors). Each level needs different information." },
        { h: "Strategic information", t: "Long term, **summarised**, much of it **external** (markets, competitors, technology), forward-looking and uncertain, needed **infrequently** for unstructured, one-off decisions, such as entering a new market." },
        { h: "Management control", t: "Medium term, mainly **internal**, summarised by department or product, comparing actual with **budget**, produced **regularly** (often monthly) to see that resources are used efficiently and effectively." },
        { h: "Operational information", t: "Short term, **detailed**, internal, often **real-time** or daily, factual and precise, for routine structured tasks: today's production schedule, orders to pick, staff rotas." },
        { h: "Structured and unstructured", t: "Operational decisions are **structured**: rules can be written for them and systems can automate them. Strategic decisions are **unstructured**: they need judgement." },
        { h: "Matching the system", t: "Transaction processing systems serve operational control, management information systems serve management control, and executive information systems serve strategic planning." }
      ],
      visual: {
        kind: "compare",
        title: "Information at the three levels",
        cols: ["Strategic", "Management control", "Operational"],
        rows: [
          { h: "Time span", cells: ["Years ahead", "Months, the budget year", "Days, hours, now"] },
          { h: "Detail", cells: ["Highly summarised", "Summarised by unit", "Very detailed"] },
          { h: "Source", cells: ["Largely external", "Mainly internal", "Internal"] },
          { h: "Frequency", cells: ["Occasional, as needed", "Regular, often monthly", "Constant, real-time"] },
          { h: "Certainty", cells: ["Uncertain, forecasts", "Fairly certain", "Precise, factual"] },
          {
            h: "Example",
            cells: ["Market growth over five years", "Monthly cost variances", "Today's orders to dispatch"]
          }
        ]
      },
      terms: [
        { t: "Strategic planning", d: "Setting an organisation's long-term objectives and how resources will be used to reach them." },
        { t: "Management control", d: "Making sure resources are obtained and used efficiently and effectively to meet the organisation's objectives." },
        { t: "Operational control", d: "Making sure specific day-to-day tasks are carried out effectively and efficiently." },
        { t: "Structured decision", d: "A routine decision whose rules can be set out in advance, so it can often be automated." },
        { t: "Unstructured decision", d: "A one-off decision with no set rules, which depends on judgement." }
      ],
      traps: [
        { wrong: "Strategic information is mainly internal and detailed.", right: "It is largely external and highly summarised." },
        { wrong: "Operational information is produced monthly.", right: "Operational information is needed daily or in real time." },
        { wrong: "Management control is about one-off board decisions.", right: "Those are strategic; management control watches resource use against budget, regularly." },
        { wrong: "Every level needs the same report in more or less detail.", right: "The levels differ in source, time span and certainty, not only in detail." }
      ],
      check: {
        q: "Which information is most typical of operational control?",
        options: [
          "A five-year forecast of market share",
          "The list of orders to dispatch today",
          "A quarterly divisional profit report"
        ],
        answer: 1,
        why: "Operational control uses detailed, short-term, internal information such as today's orders."
      }
    },
    a1e: {
      cap: "Kinds of system",
      tldr: "TPS record transactions, MIS summarise them for managers, EIS serve executives, ERP joins every function, CRM manages customers.",
      icon: "layers",
      points: [
        { h: "Transaction processing system", t: "A **TPS** records the routine, high-volume transactions of the business: sales, purchases, payroll, stock movements. It is the **foundation** that feeds the other systems, and serves operational staff." },
        { h: "Management information system", t: "An **MIS** turns TPS data into regular, **summarised** and structured reports for middle managers: actual against budget, exception reports, trends. It is mostly internal and backward-looking." },
        { h: "Executive information system", t: "An **EIS** gives senior executives a **dashboard** of key figures, internal and **external**, with **drill-down** from a summary to the detail beneath. Easy to use, it supports strategic, unstructured decisions." },
        { h: "Enterprise resource planning", t: "An **ERP** system joins finance, purchasing, production, inventory, sales and HR in **one system with one database**, so an order updates stock, production plans and the accounts at once." },
        { h: "Customer relationship management", t: "A **CRM** system holds everything about each customer: contacts, purchases, queries and complaints. It supports targeted marketing, sales follow-up, service and keeping customers." },
        { h: "ERP strengths and weaknesses", t: "ERP removes re-keying and gives one version of the truth across functions. It is costly, slow to install, hard to change and makes the firm dependent on one supplier." },
        { h: "Telling them apart", t: "Ask **who uses it** and **what it does**: records events (TPS), reports to managers (MIS), summarises for the board with outside data (EIS), integrates the whole business (ERP), manages customers (CRM)." }
      ],
      visual: {
        kind: "compare", title: "Five kinds of system",
        cols: ["Main users", "What it does"],
        rows: [
          { h: "TPS", cells: ["Operational staff", "Records routine transactions in volume"] },
          { h: "MIS", cells: ["Middle managers", "Regular summary and exception reports"] },
          { h: "EIS", cells: ["Senior executives", "Dashboards, drill-down, external data"] },
          { h: "ERP", cells: ["Every function", "One integrated system and database"] },
          { h: "CRM", cells: ["Sales, marketing, service", "Full record of each customer"] }
        ]
      },
      terms: [
        { t: "Transaction processing system (TPS)", d: "A system that records the routine, day-to-day transactions of a business, such as sales, purchases and payroll." },
        { t: "Management information system (MIS)", d: "A system that turns transaction data into regular summarised reports for managers' planning and control." },
        { t: "Executive information system (EIS)", d: "A system giving senior managers easy access to summarised internal and external information, with drill-down to detail." },
        { t: "Enterprise resource planning (ERP) system", d: "A single system with one database that links all the main functions of a business." },
        { t: "Customer relationship management (CRM) system", d: "A system that records every contact with each customer to support sales, marketing and service." },
        { t: "Drill-down", d: "Moving from a summary figure to the more detailed figures that make it up." }
      ],
      traps: [
        { wrong: "An EIS records the transactions it reports on.", right: "Transactions are recorded by the TPS; the EIS summarises them with outside data." },
        { wrong: "ERP is a reporting tool for executives.", right: "ERP integrates the operating functions around one database; reporting is only part of it." },
        { wrong: "A CRM system is only a list of customer addresses.", right: "It records every contact, purchase and query, to win and keep customers." },
        { wrong: "MIS reports are mainly external and forward-looking.", right: "MIS reports are mainly internal and summarise what has happened." }
      ],
      check: {
        q: "Which system gives a managing director a dashboard with drill-down to the detail?",
        options: [
          "A transaction processing system",
          "An executive information system",
          "A customer relationship management system"
        ],
        answer: 1,
        why: "An EIS gives senior executives summarised internal and external figures with drill-down."
      }
    }
  },
  questions: [
    {
      id: "a1a-01", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Dunmere Ltd's warehouse system reads the barcodes scanned at each loading bay and turns them into a report of stock movements by product for the day. Which activity of an information system turns the scans into the report?",
      options: ["Capture", "Storage", "Distribution", "Processing"],
      answer: 3,
      wrong: { 0: "Capture is reading the barcodes in; turning them into a report comes after.", 1: "Storage keeps the data; it does not sort or summarise it.", 2: "Distribution sends the finished report to users; it does not produce it." },
      why: "Processing sorts, calculates and summarises captured data into information. Here the scans are summarised by product into a daily report.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-02", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Priya, a regional manager at Velloway Ltd, receives the weekly sales report ten days after each week ends. It runs to 60 pages, listing every invoice line, and the figures in it are correct. Which TWO qualities of good information does the report most clearly lack?",
      options: ["Accuracy", "Timeliness", "Completeness", "Ease of use", "A reliable source"],
      answer: [1, 3],
      wrong: { 0: "The figures are correct, so accuracy is not the problem.", 2: "Listing every invoice line is more than complete; the problem is the opposite.", 4: "The report comes from the company's own sales records, a reliable source." },
      why: "It arrives too late to act on (timeliness), and 60 pages of invoice lines bury the key figures (not easy to use, and it risks information overload).",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-03", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "For each use of information at Kestow Ltd, identify which management activity it chiefly supports.",
      rows: [
        "Setting next year's sales and production targets",
        "Comparing this month's material costs with budget",
        "Choosing between two suppliers for a new component",
        "Investigating why overtime exceeded its budget"
      ],
      cols: ["Planning", "Control", "Decision making"],
      answer: [0, 1, 2, 1],
      why: "Targets for the year are planning. Comparing actual with budget and investigating the gap are control. Choosing between suppliers is a decision between options.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-04", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: An information system need not be wholly computerised. 2: An information system's only purpose is to record transactions for the financial statements. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: information systems also serve planning, control and decisions, and statement 1 is right.", 2: "Statement 2 is wrong: recording transactions is only one of its purposes.", 3: "Statement 1 is right: people, procedures and paper reports are part of the system." },
      why: "An information system is people, procedures, data and technology, so it need not be all computer. Its purpose goes well beyond recording: it supports planning, control and decision making.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-05", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an example of feed-forward control?",
      options: [
        "Reporting last month's adverse labour efficiency variance",
        "Hiring staff now as forecast orders exceed capacity",
        "Reconciling the bank statement with the cash book at the month end",
        "Comparing actual sales for the quarter with the budget"
      ],
      answer: 1,
      wrong: { 0: "Reporting a past variance is feedback control: it looks at what has happened.", 2: "A reconciliation checks records after the event; it is not acting on a forecast.", 3: "Comparing actual with budget is feedback control." },
      why: "Feed-forward control compares a forecast with the plan and acts before the problem occurs, as here with staffing ahead of the expected shortfall.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-06", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT normally a function of an organisation's information system?",
      options: [
        "Capturing data from transactions and outside sources",
        "Storing data so that it can be retrieved later",
        "Distributing reports to the managers who need them",
        "Taking strategic decisions on behalf of the board"
      ],
      answer: 3,
      wrong: { 0: "Capturing data is one of the core activities of any information system.", 1: "Storage and retrieval are core activities.", 2: "Distribution of information to users is a core activity." },
      why: "An information system supports decisions with information; strategic decisions are unstructured and rest on the board's judgement, so the system does not take them itself.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-07", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "The production manager at Hallam Forge Ltd receives a monthly pack showing the company's share price, competitors' press releases and head-office salary totals. Which quality of good information is the pack chiefly missing for him?",
      options: ["Timeliness", "Accuracy", "Reliability of source", "Relevance"],
      answer: 3,
      wrong: { 0: "Nothing suggests it arrives late; the problem is its content.", 1: "Nothing suggests the figures are wrong.", 2: "Share prices and press releases come from public sources; the issue is that they do not help him." },
      why: "Information should be relevant to the user's decisions. A production manager needs output, cost, quality and capacity figures, not share prices or head-office salaries.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-08", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Lorne Outfitters Ltd has given its store managers same-day sales figures by product line, in place of a monthly report. Which TWO benefits are most likely to follow?",
      options: [
        "Lower purchase prices from suppliers",
        "Faster action on lines that are selling slowly",
        "No further need for a sales budget",
        "Better-informed reorder decisions on fast-selling lines",
        "A guaranteed rise in total sales"
      ],
      answer: [1, 3],
      wrong: { 0: "Purchase prices depend on negotiation with suppliers, not on how fast sales are reported.", 2: "A budget is still needed to plan and to judge results against.", 4: "Better information helps decisions but guarantees no particular result." },
      why: "Timely information lets managers act sooner: marking down or moving slow lines, and reordering fast sellers before they run out.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-09", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about management information true or false?",
      rows: [
        "Giving managers more information always leads to better decisions.",
        "Information should go to the person who is able to act on it.",
        "Information is valuable when it leads to a better decision or action.",
        "Information must be completely accurate before it is of any use."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "More information can cause overload. Information should reach whoever can act, and its value lies in the better decisions it brings. It need be only accurate enough for its purpose.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-10", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an output of a credit control system rather than an input to it?",
      options: [
        "A customer's payment received by bank transfer",
        "A sales invoice posted to the customer's account",
        "A report of debts over 60 days old",
        "A change of address notified by a customer"
      ],
      answer: 2,
      wrong: { 0: "A payment received is data captured by the system: an input.", 1: "Posting an invoice records a transaction: an input.", 3: "A change of standing data is entered into the system: an input." },
      why: "The overdue-debts report is produced by processing the stored data: an output, and an exception report that directs attention to the accounts needing action.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-11", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Giving every manager in a company unrestricted access to all of its data, in full detail, at all times is most likely to cause ________. Which words correctly complete this sentence?",
      options: ["better control", "information overload", "lower system costs", "faster decisions"],
      answer: 1,
      wrong: { 0: "Control needs the right information picked out, not everything at once.", 2: "Wider access and more detail tend to raise system and security costs.", 3: "Sifting through everything slows decisions down." },
      why: "Too much information hides what matters and delays decisions: information overload. Managers need summaries and exceptions relevant to their area.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-12", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Dorian supervises the packing line at Faircloth Foods Ltd. Each month he receives a list of every clocking-in record for the whole factory, three weeks after the month ends. Which TWO changes would most improve this as information for controlling overtime on his line?",
      options: [
        "Show only his line's overtime, with any excess over budget highlighted",
        "Add the head-office payroll to the list",
        "Send it to every employee in the factory",
        "Produce it weekly, within a day or two of each week's end",
        "Print it on paper instead of sending it by email"
      ],
      answer: [0, 3],
      wrong: { 1: "Head-office payroll is not relevant to his line and adds overload.", 2: "Information should go to those who can act on it; wide distribution adds cost and confidentiality risk.", 4: "The medium is not the problem; content and timing are." },
      why: "Relevant, summarised information with exceptions highlighted, delivered in time to act, is what makes control work.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-13", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Running a spreadsheet model to see what a 5% price cut would do to next year's profit is chiefly an example of an information system supporting ________. Which words correctly complete this sentence?",
      options: ["control", "data capture", "decision making", "data storage"],
      answer: 2,
      wrong: { 0: "Control compares actual results with plan; nothing has happened yet here.", 1: "No new data is being captured; existing data is being modelled.", 3: "Storage keeps data; testing an option is using it." },
      why: "Modelling the effect of an option before choosing it supports decision making.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-14", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Feedback control can correct a problem only after it has happened. 2: Feed-forward control depends on reliable forecasts. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: feed-forward control acts on forecasts, so poor forecasts lead to the wrong action.", 1: "Statement 1 is also right: feedback compares actual results, so the problem has already occurred.", 3: "Both statements describe the two kinds of control correctly." },
      why: "Feedback control works on actual results, after the event. Feed-forward control works on forecasts, so it is only as good as they are.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-01", o: "a1b", type: "num", marks: 2, diff: 1,
      stem: "Marlow Tiles Ltd can buy a new production planning system for $210,000. It will save $75,000 a year in labour and wastage, and its support contract costs $15,000 a year. What is the payback period? Give your answer in years to one decimal place.",
      table: {
        caption: "Marlow Tiles Ltd: planning system",
        head: ["Item", "$"],
        rows: [["Cost now", "210,000"], ["Annual savings", "75,000"], ["Annual support contract", "15,000"]]
      },
      answer: { value: 3.5, dp: 1, unit: "years" },
      steps: ["Net annual benefit = $75,000 - $15,000 = $60,000.", "Payback = $210,000 ÷ $60,000 = 3.5 years."],
      why: "Payback divides the outlay by the net annual cash benefit. The support contract is a running cost, so it reduces each year's benefit.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-02", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Sedgefield Ltd is appraising a document management system over four years, ignoring the time value of money. What is the total net benefit over the four years?",
      table: {
        caption: "Sedgefield Ltd: document management system",
        head: ["Item", "$"],
        rows: [
          ["Software and hardware, now", "90,000"],
          ["Staff training, now", "10,000"],
          ["Annual saving in staff time and storage", "45,000"],
          ["Annual licence fee", "8,000"]
        ]
      },
      options: ["$80,000", "$58,000", "$48,000", "$16,000"],
      answer: 2,
      wrong: { 0: "This leaves out the annual licence fee: 4 x $45,000 - $100,000.", 1: "This leaves out the training cost: 4 x $37,000 - $90,000.", 3: "This deducts the licence fee twice: 4 x $37,000 - 4 x $8,000 - $100,000." },
      why: "Net benefit = 4 x ($45,000 - $8,000) - ($90,000 + $10,000) = $148,000 - $100,000 = $48,000. Training is part of the initial cost; the licence is a running cost each year.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-03", o: "a1b", type: "num", marks: 2, diff: 2,
      stem: "Tallis Freight Ltd is considering a route-planning system costing $150,000 now. It will give net benefits of $65,000 a year for three years, received at each year end. The discount factors at 10% are 0.909, 0.826 and 0.751 for years 1 to 3. What is the net present value of the system? Give your answer to the nearest $.",
      answer: { value: 11590, dp: 0, unit: "$" },
      steps: [
        "Sum of the factors = 0.909 + 0.826 + 0.751 = 2.486.",
        "Present value of benefits = $65,000 x 2.486 = $161,590.",
        "NPV = $161,590 - $150,000 = $11,590."
      ],
      why: "NPV is the present value of the net benefits less the outlay. A positive NPV means the system earns more than the 10% cost of capital, before intangible benefits.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-04", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Without a new demand forecasting system, Pennick Ltd expects annual profit of $400,000. With the forecasts the system gives, its better production decisions are expected to raise annual profit to $460,000. The system would cost $45,000 a year. What is the most Pennick should be willing to pay each year for the information the system provides?",
      options: ["$15,000", "$45,000", "$60,000", "$105,000"],
      answer: 2,
      wrong: { 0: "This is the net gain after paying for the system, not the value of the information.", 1: "This is the cost of the system; information is worth what it adds to profit, not what it costs.", 3: "This adds the cost to the extra profit instead of comparing them." },
      why: "The value of information is the profit with it less the profit without it: $460,000 - $400,000 = $60,000. Paying $45,000 for it leaves a net gain of $15,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-05", o: "a1b", type: "num", marks: 2, diff: 1,
      stem: "A new invoicing system at Brackley Ltd would remove the need for three clerks, each costing $28,000 a year. It needs a maintenance contract of $12,000 a year and cloud fees of $6,000 a year. What is the annual net saving? Give your answer to the nearest $.",
      answer: { value: 66000, dp: 0, unit: "$" },
      steps: [
        "Staff saving = 3 x $28,000 = $84,000.",
        "Running costs = $12,000 + $6,000 = $18,000.",
        "Annual net saving = $84,000 - $18,000 = $66,000."
      ],
      why: "A tangible benefit (staff costs saved) less the running costs that last for the system's life gives the annual net saving.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-06", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Classify each item arising from Wendover Ltd's new stock system.",
      rows: [
        "The annual software licence fee",
        "Greater customer goodwill from more reliable service",
        "Two fewer stores clerks needed",
        "Staff stress and resistance during the changeover"
      ],
      cols: ["Tangible cost", "Intangible cost", "Tangible benefit", "Intangible benefit"],
      answer: [0, 3, 2, 1],
      why: "A licence fee is a cost measured in money. Goodwill is a real but hard-to-value benefit. Staff savings can be measured in money. Staff stress and resistance are costs that are hard to value.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-07", o: "a1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are intangible benefits of a new management reporting system?",
      options: [
        "Lower postage and printing costs",
        "Managers taking better-informed decisions",
        "Less overtime paid in the accounts team",
        "Greater customer satisfaction from quicker answers to queries",
        "Cash from selling the old servers"
      ],
      answer: [1, 3],
      wrong: { 0: "Postage and printing savings can be measured in money: tangible.", 2: "Overtime saved is a measurable cash saving: tangible.", 4: "Sale proceeds are a measurable cash inflow: tangible." },
      why: "Better decisions and customer satisfaction are real benefits but are hard to put a money value on, so they are intangible.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-08", o: "a1b", type: "num", marks: 2, diff: 3,
      stem: "Harcourt Ltd will buy a new system only if it pays back within four years. The system costs $240,000 now, and its running costs will be $20,000 a year. What is the minimum gross annual saving the system must make for Harcourt to buy it? Give your answer to the nearest $.",
      answer: { value: 80000, dp: 0, unit: "$" },
      steps: [
        "To pay back in four years, net annual benefit = $240,000 ÷ 4 = $60,000.",
        "Gross saving needed = $60,000 + $20,000 running costs = $80,000."
      ],
      why: "Payback uses net annual benefits, so the gross saving must cover the running costs as well as recover a quarter of the outlay each year.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-09", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Alder Pumps Ltd is deciding whether to go ahead with a new production system. Which of the following should NOT be included in the cost-benefit analysis for that decision?",
      options: [
        "Converting data from the old system to the new one",
        "Training staff to use the new system",
        "The feasibility study completed and paid for last month",
        "Running the old and new systems in parallel for two months"
      ],
      answer: 2,
      wrong: { 0: "Data conversion is a future cost that arises only if the system goes ahead.", 1: "Training is a future, incremental cost of going ahead.", 3: "Parallel running is a future cost of the changeover." },
      why: "Only future, incremental cash flows are relevant. The feasibility study is already paid for: a sunk cost that is the same whatever is decided.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-10", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Intangible benefits should be left out of a cost-benefit analysis because they cannot be measured exactly. 2: Information should not cost more to produce than the value of the decisions it improves. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: leaving intangibles out undervalues a system, and statement 2 is right.", 2: "Statement 1 is wrong: intangibles should be estimated or at least listed.", 3: "Statement 2 is right: information is worth only the improvement it brings." },
      why: "Intangible benefits should be estimated where possible, or set out beside the figures. The cost of information must not exceed its value, the extra profit from better decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-11", o: "a1b", type: "num", marks: 2, diff: 2,
      stem: "Producing Fenwick Ltd's monthly product profitability report takes an analyst two days a month at $400 a day, and the reporting software costs $1,800 a year. What is the annual cost of the report? Give your answer to the nearest $.",
      answer: { value: 11400, dp: 0, unit: "$" },
      steps: [
        "Analyst time = 2 days x 12 months x $400 = $9,600.",
        "Software = $1,800.",
        "Annual cost = $9,600 + $1,800 = $11,400."
      ],
      why: "The cost of information includes staff time as well as the systems used; it is the figure the report's value must exceed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-12", o: "a1b", type: "mc", marks: 2, diff: 3,
      stem: "Ravensby Ltd's new online ordering system costs $130,000 now. Its net benefits are expected to grow as customers adopt it, arising evenly through each year. What is the payback period, to one decimal place?",
      table: {
        caption: "Ravensby Ltd: net benefits",
        head: ["Year", "$"],
        rows: [["1", "30,000"], ["2", "50,000"], ["3", "70,000"], ["4", "70,000"]]
      },
      options: ["2.4 years", "2.7 years", "3.0 years", "4.3 years"],
      answer: 1,
      wrong: { 0: "This divides the outlay by the average benefit of $55,000, ignoring the timing of the benefits.", 2: "This counts whole years only; the outlay is recovered part-way through year 3.", 3: "This divides the outlay by year 1's benefit as if it lasted every year." },
      why: "After two years $80,000 is recovered, leaving $50,000. Year 3 brings $70,000 evenly, so payback = 2 + 50/70 = 2.71, or 2.7 years.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-13", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about appraising a new information system true or false?",
      rows: [
        "The costs of a new system are usually easier to estimate than its benefits.",
        "Running costs end once the system has been installed and tested.",
        "An intangible benefit can be valued by estimating its effect on future cash flows.",
        "Benefits often arrive later than costs and are less certain."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Costs are largely quoted by suppliers, while benefits depend on how the system is used. Running costs continue for the system's life. Intangibles can be estimated, such as repeat sales from happier customers. Benefits come later and are less sure.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-14", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Brightholme Ltd's new customer system should give faster answers to customer queries. Which is the best way to include this benefit in the system's appraisal?",
      options: [
        "Leave it out, as only cash benefits count",
        "Estimate the repeat sales kept by losing fewer customers",
        "Count it as a cost, as faster answers need more staff",
        "Value it at the cost of the system's hardware"
      ],
      answer: 1,
      wrong: { 0: "Leaving it out undervalues the system; intangibles should be estimated where possible.", 2: "Faster answers come from the system, not from more staff; there is no reason to treat it as a cost.", 3: "The cost of hardware has no link with what the benefit is worth." },
      why: "An intangible benefit is best valued through its likely effect on cash flows, here the contribution from customers who would otherwise leave.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-15", o: "a1b", type: "num", marks: 2, diff: 2,
      stem: "A daily stock report would let Kilnsey Ltd cut its safety inventory by $250,000. Inventory costs 12% a year of its value to hold. The report would cost $18,000 a year to produce. What is the annual net benefit of the report? Give your answer to the nearest $.",
      answer: { value: 12000, dp: 0, unit: "$" },
      steps: [
        "Holding cost saved = 12% x $250,000 = $30,000 a year.",
        "Net benefit = $30,000 - $18,000 = $12,000 a year."
      ],
      why: "The benefit is the annual holding cost saved, not the $250,000 of inventory released; the report's annual cost is set against it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-01", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Halstow Builders Ltd lets its main timber supplier log in to see Halstow's stock of timber and the dates of its next orders. Which of the following is the supplier using?",
      options: ["An intranet", "A local area network", "A wide area network", "An extranet"],
      answer: 3,
      wrong: { 0: "An intranet is for the organisation's own staff only.", 1: "A LAN is a network on one site; the question is who is allowed in.", 2: "A WAN links distant sites; it does not describe outsiders' controlled access." },
      why: "An extranet opens part of an organisation's private network to chosen outsiders such as suppliers or customers.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-02", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "For each use at Corbel Insurance Ltd, identify the technology chiefly involved.",
      rows: [
        "Staff read the latest expenses policy and download claim forms",
        "Loss adjusters update claims on tablets at customers' homes",
        "Customers buy policies through the company's website",
        "Brokers log in to check the status of the claims they placed"
      ],
      cols: ["Internet", "Intranet", "Extranet", "Wireless technology"],
      answer: [1, 3, 0, 2],
      why: "Internal policies and forms for staff sit on the intranet. Working on tablets away from the office uses wireless links. Selling to the public uses the internet. Controlled access for brokers is an extranet.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-03", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Ottery Dairies Ltd is linking its three depots with a wide area network so that all staff work from one shared database. Which TWO benefits is this most likely to bring?",
      options: [
        "Every depot sees the same, up-to-date customer and stock data",
        "Hacking and viruses can no longer reach the depots",
        "Data no longer has to be keyed again when it moves between depots",
        "Staff no longer need passwords",
        "The network can never fail"
      ],
      answer: [0, 2],
      wrong: { 1: "Linking sites widens exposure to attack; it does not remove it.", 3: "Shared access makes passwords more important, not less.", 4: "Any network can fail; reliance on it is one of its risks." },
      why: "A network gives one shared version of the data and removes re-keying between sites; it brings security and reliance risks of its own.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-04", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes an intranet?",
      options: [
        "A public network linking computers around the world",
        "A private network for the organisation's own staff",
        "A private network that chosen suppliers and customers can log in to",
        "A set of computers linked by cables on a single site"
      ],
      answer: 1,
      wrong: { 0: "That is the internet.", 2: "Opening the network to chosen outsiders makes it an extranet.", 3: "That is a local area network; an intranet is defined by what it holds and who may use it." },
      why: "An intranet works like the internet but is private: only the organisation's own staff can reach it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-05", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Imogen, the finance director of Pelham Gardens Ltd, wants to move the accounting software to cloud computing. Which of the following is a risk of doing so, rather than a benefit?",
      options: [
        "Paying for the software as it is used, not buying it outright",
        "Staff reaching the system from home or any office",
        "Updates being installed by the provider without effort in-house",
        "Dependence on the provider's security and its continued service"
      ],
      answer: 3,
      wrong: { 0: "Paying as used turns a large outlay into a running cost: usually a benefit.", 1: "Access from anywhere supports flexible working: a benefit.", 2: "The provider taking care of updates saves in-house effort: a benefit." },
      why: "With cloud computing the data sits with an outside provider: a breach or a failure of its service hits Pelham, which still answers for its data.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-06", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: An extranet gives outsiders access only to the parts of a network the organisation chooses. 2: Using wireless technology reduces the need for data security. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong and statement 1 is right.", 2: "Statement 2 is wrong: wireless links and portable devices increase security risks.", 3: "Statement 1 is right: an extranet opens chosen parts only." },
      why: "An extranet controls which parts outsiders can see. Wireless links can be intercepted and devices lost, so they need more security, such as encryption.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-07", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Thornleigh Pharmacy Ltd fits its delivery vans with handheld devices on a mobile data network. Drivers record each delivery and the customer's signature as it happens. Which TWO benefits does this bring?",
      options: [
        "Head office knows within minutes which deliveries are complete",
        "Customer disputes about deliveries can be checked against signed records",
        "The devices cannot be lost or stolen",
        "Drivers no longer need training",
        "The vans' fuel costs fall"
      ],
      answer: [0, 1],
      wrong: { 2: "Portable devices are easily lost or stolen; that is a risk to manage.", 3: "Drivers must be trained to use the devices.", 4: "Recording deliveries does not by itself change the routes driven." },
      why: "Wireless technology gives real-time information from the field and a reliable record captured at the point of delivery.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-08", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about networks and the internet true or false?",
      rows: [
        "A local area network can let staff on one site share files and printers.",
        "An intranet can be used to publish internal reports and dashboards to managers.",
        "Customers usually reach an online shop through the company's intranet.",
        "A firewall helps stop unauthorised access from the internet."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "LANs share resources on one site and intranets publish internal material. Customers use the public internet, not the staff-only intranet. A firewall filters traffic between a private network and the internet.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-09", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Nadia runs the sales team of Larchmont Ltd, whose sales staff visit customers all day. She wants them to check live stock levels and confirm orders while still with the customer. Which technology most directly meets this need?",
      options: [
        "Wireless access to the order system from tablets",
        "An intranet page of monthly sales results",
        "A local area network in the head office",
        "An extranet for the company's suppliers"
      ],
      answer: 0,
      wrong: { 1: "Monthly results do not give live stock levels away from the office.", 2: "A head-office LAN does not reach staff at customers' premises.", 3: "Suppliers' access does not help the sales staff." },
      why: "Wireless technology lets staff on the move reach live systems, so orders can be checked against stock and confirmed on the spot.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-10", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely use of a company's intranet?",
      options: [
        "Publishing the staff handbook and health and safety rules",
        "Letting the public order products and pay by card",
        "Sharing the monthly management accounts with budget holders",
        "Holding standard forms for expenses and holiday requests"
      ],
      answer: 1,
      wrong: { 0: "Staff handbooks and policies are typical intranet content.", 2: "Internal reports for managers are typical intranet content.", 3: "Internal forms are typical intranet content." },
      why: "An intranet is closed to outsiders. Selling to the public is done over the internet, through the company's website.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-11", o: "a1c", type: "mr", marks: 2, diff: 3,
      stem: "Westrow Engineering Ltd plans to let its staff work from home over the internet. Which TWO controls most directly reduce the extra risks this brings?",
      options: [
        "Encrypting data sent between home computers and the office systems",
        "Printing all reports at head office",
        "Requiring a password and a code sent to a phone to log in",
        "Holding a weekly team meeting",
        "Buying faster computers for head office"
      ],
      answer: [0, 2],
      wrong: { 1: "Printing at head office does nothing to protect remote connections.", 3: "Meetings help teamwork but do not secure the network.", 4: "Faster computers do not reduce security risk." },
      why: "Remote access exposes data in transit and to unauthorised log-in. Encryption protects data sent over the internet, and two-step log-in makes stolen passwords far less useful.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-12", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Staff at Garside Ltd's two factories, 300 km apart, work on the same production database. The factories are most likely linked by a ________. Which words correctly complete this sentence?",
      options: ["local area network", "standalone computer", "extranet", "wide area network"],
      answer: 3,
      wrong: { 0: "A local area network covers one site.", 1: "A standalone computer is not linked to anything.", 2: "An extranet is about giving outsiders access, not linking the firm's own sites." },
      why: "A wide area network links sites that are far apart so they can share one database.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-13", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about Fairlie Books Ltd, which sells online. 1: Its website lets it reach customers in markets where it has no shops. 2: Its website makes reviews of its service visible to many potential customers at once. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: online reviews spread quickly to many readers.", 1: "Statement 1 is also right: the internet reaches customers anywhere.", 3: "Both statements are right." },
      why: "The internet widens a firm's market beyond its physical outlets, and it also makes praise and complaints public at once, so reputation needs more care, not less.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-14", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are risks, rather than benefits, of running a business's systems over networks and the internet?",
      options: [
        "Malware spreading from one computer to the others",
        "Staff sharing one up-to-date set of data",
        "Orders taken at any hour of the day",
        "Loss of service when the network or provider fails",
        "Cheaper communication with customers"
      ],
      answer: [0, 3],
      wrong: { 1: "One shared set of data is a key benefit of networks.", 2: "Taking orders round the clock is a benefit of trading online.", 4: "Email and online contact are cheaper than post and phone: a benefit." },
      why: "Connected systems let malware spread and make the business depend on the network and its providers staying available.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-01", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "For each piece of information at Brantwood Hotels Ltd, identify the level of management it chiefly serves.",
      rows: [
        "Forecast tourism growth in the region over the next ten years",
        "Tonight's room bookings and the cleaning rota",
        "Each hotel's monthly costs compared with budget",
        "Competitors' plans to open hotels in nearby towns"
      ],
      cols: ["Strategic planning", "Management control", "Operational control"],
      answer: [0, 2, 1, 0],
      why: "Long-term, external information about markets and competitors is strategic. Monthly comparisons with budget are management control. Tonight's bookings and rotas are operational.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-02", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is most typical of the information needed for strategic planning?",
      options: [
        "Summarised, largely external and forward-looking",
        "Detailed, internal and produced every day",
        "Detailed, external and produced every hour",
        "Summarised, internal and comparing actual with budget"
      ],
      answer: 0,
      wrong: { 1: "Detailed, internal, daily information serves operational control.", 2: "Strategic information is summarised and needed occasionally, not hourly.", 3: "Internal comparisons with budget serve management control." },
      why: "Strategic decisions look years ahead at markets, competitors and the economy, so they need summarised, largely external and uncertain, forward-looking information.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-03", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Strategic decisions rely mainly on information from inside the organisation. 2: Operational decisions are usually structured and can often be automated. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong and statement 2 is right.", 2: "Statement 1 is wrong: strategic information is largely external.", 3: "Statement 2 is right: routine operational decisions follow set rules." },
      why: "Routine operational decisions follow rules that can be programmed, such as reordering at a set level. Strategic decisions need much external information on markets and competitors.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-04", o: "a1d", type: "mr", marks: 2, diff: 2,
      stem: "Callum is a shift supervisor at Rothbury Plastics Ltd. Which TWO pieces of information does he most need to control his shift?",
      options: [
        "The number of good units produced each hour against target",
        "The company's five-year capital expenditure plan",
        "Machine breakdowns on the line during the shift",
        "Industry forecasts of plastic demand",
        "The group's share price"
      ],
      answer: [0, 2],
      wrong: { 1: "The five-year capital plan is strategic, for the board.", 3: "Industry demand forecasts serve strategic planning.", 4: "The share price is of no use for controlling a shift." },
      why: "Operational control needs detailed, real-time, internal information about the task in hand: output against target and breakdowns as they happen.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-05", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "According to Anthony, ensuring that resources are obtained and used efficiently and effectively to achieve the organisation's objectives is ________. Which words correctly complete this sentence?",
      options: ["strategic planning", "feed-forward control", "operational control", "management control"],
      answer: 3,
      wrong: { 0: "Strategic planning sets the objectives and long-term direction.", 1: "Feed-forward control is a way of controlling, not one of Anthony's levels.", 2: "Operational control makes sure specific tasks are done." },
      why: "Anthony's middle level, management control, is about using resources efficiently and effectively to meet the objectives set at the strategic level.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-06", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about information for management control true or false?",
      rows: [
        "It is usually produced at regular intervals, such as monthly.",
        "It is mainly drawn from external sources.",
        "It often compares actual results with budget.",
        "It is needed mainly for one-off, unstructured decisions."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Management control information is regular, mainly internal and compares actual with budget to keep resource use on track. One-off unstructured decisions are strategic.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-07", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "The board of Silverdale Leisure Ltd is deciding whether to open gyms in a new country. Which information source will matter most to this decision?",
      options: [
        "The current month's membership income by gym",
        "Market research in the new country",
        "This week's staff rotas for each gym",
        "The variance report for last quarter's cleaning costs"
      ],
      answer: 1,
      wrong: { 0: "Current income by gym is internal control information about existing operations.", 2: "Staff rotas are operational information.", 3: "Cost variances are management control information." },
      why: "Entering a new market is a strategic, unstructured decision. It needs external, forward-looking information about demand, competitors and conditions in that market.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-08", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following decisions at Haverhill Stores Ltd is the most structured?",
      options: [
        "Whether to sell the company's credit card business",
        "Whether to reorder a product when its stock falls below a set level",
        "Which new country to expand into",
        "How to respond to a rival's surprise price war"
      ],
      answer: 1,
      wrong: { 0: "Selling a business is a one-off strategic decision needing judgement.", 2: "Choosing a country is unstructured and strategic.", 3: "A surprise price war is new and needs judgement, so it is unstructured." },
      why: "A structured decision follows set rules. Reordering when stock falls to a set level can be written as a rule and automated.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-09", o: "a1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are characteristics of information used for operational control?",
      options: [
        "Detailed",
        "Mainly external",
        "Needed frequently, often in real time",
        "Highly uncertain",
        "Covering several years ahead"
      ],
      answer: [0, 2],
      wrong: { 1: "Operational information is mainly internal.", 3: "It is factual and precise, about what is happening now.", 4: "It covers the very short term: today or this week." },
      why: "Operational control deals with day-to-day tasks, so it needs detailed, internal, precise information produced constantly or daily.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-10", o: "a1d", type: "mc", marks: 2, diff: 3,
      stem: "Oriel, the management accountant at Quarrington Ltd, sends the same 40-page report of every transaction to the board, divisional managers and supervisors each month. What is the main weakness of this approach?",
      options: [
        "The report is likely to contain errors",
        "Each level needs different information",
        "Supervisors should not see any financial information",
        "The board should receive the report weekly instead"
      ],
      answer: 1,
      wrong: { 0: "Nothing suggests errors; the problem is fit to the users.", 2: "Supervisors need operational information, which can include costs; the issue is fit.", 3: "The board needs summarised strategic information, not more frequent detail." },
      why: "The board needs summarised, largely external information; managers need regular comparisons with budget; supervisors need detailed daily figures. One detailed monthly pack suits none of them.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-11", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an example of a management control decision?",
      options: [
        "Moving budget from a department that is underspending to one that is short of staff",
        "Deciding whether to merge with a competitor",
        "Assigning today's deliveries to drivers",
        "Choosing the company's mission and long-term goals"
      ],
      answer: 0,
      wrong: { 1: "A merger is a strategic decision.", 2: "Assigning today's deliveries is operational control.", 3: "Mission and long-term goals are strategic planning." },
      why: "Management control is about allocating and using resources efficiently within the plan, such as moving budget between departments.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-12", o: "a1d", type: "match", marks: 2, diff: 3,
      stem: "For each feature, identify the level of decision at which it is most typical.",
      rows: [
        "Precise, factual information about the present",
        "Information that is uncertain and largely about the future",
        "Regular summaries by department, often monthly"
      ],
      cols: ["Strategic", "Management control", "Operational"],
      answer: [2, 0, 1],
      why: "Operational information is precise and current. Strategic information looks years ahead and is uncertain. Management control relies on regular departmental summaries.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-13", o: "a1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are external sources of information a management accountant might use for strategic planning?",
      options: [
        "Government statistics on population and incomes",
        "The payroll records",
        "Trade association reports on the industry",
        "The fixed asset register",
        "Production records of machine hours"
      ],
      answer: [0, 2],
      wrong: { 1: "Payroll records are an internal source.", 3: "The fixed asset register is an internal record.", 4: "Production records are internal." },
      why: "Strategic planning relies heavily on information from outside the organisation, such as official statistics and industry reports.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-14", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "Information for operational control is most likely to be produced ________. Which word correctly completes this sentence?",
      options: ["annually", "quarterly", "monthly", "daily"],
      answer: 3,
      wrong: { 0: "Annual information is far too late for day-to-day tasks.", 1: "Quarterly figures suit strategic and management review.", 2: "Monthly reporting is typical of management control." },
      why: "Operational control is about today's tasks, so information is needed daily or in real time.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-01", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "For each description of a system at Hebden Foods Ltd, identify the kind of system it is.",
      rows: [
        "Records every till sale and stock delivery as it happens",
        "Gives the chief executive a dashboard with market data and drill-down",
        "Produces monthly reports of each store's costs against budget",
        "Links finance, purchasing, warehousing and HR around one database"
      ],
      cols: ["TPS", "MIS", "EIS", "ERP"],
      answer: [0, 2, 1, 3],
      why: "Recording routine transactions is a TPS. A summarised dashboard with external data and drill-down is an EIS. Regular summary reports against budget are an MIS. One integrated system across functions is ERP.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-02", o: "a1e", type: "mc", marks: 2, diff: 1,
      stem: "Which kind of system provides the data on which most of an organisation's other information systems depend?",
      options: [
        "Executive information system",
        "Management information system",
        "Transaction processing system",
        "Customer relationship management system"
      ],
      answer: 2,
      wrong: { 0: "An EIS summarises data drawn from other systems.", 1: "An MIS turns transaction data into reports; it relies on the TPS.", 3: "A CRM system draws heavily on sales transaction data." },
      why: "The TPS records the business's routine transactions; MIS and EIS reports are built from that data.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-03", o: "a1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of an executive information system?",
      options: [
        "Drill-down from summary figures to the detail beneath",
        "Recording of individual sales invoices",
        "A mix of internal and external information",
        "Detailed reports for shop-floor supervisors",
        "Controlling the movement of goods in the warehouse"
      ],
      answer: [0, 2],
      wrong: { 1: "Recording invoices is done by the transaction processing system.", 3: "Supervisors' detailed reports are operational, not executive.", 4: "Controlling goods movements is an operational task." },
      why: "An EIS gives senior managers summarised internal and external information in an easy format, with drill-down to the detail when needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-04", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Ashgrove Furniture Ltd has separate systems for sales, production, purchasing and accounts, and staff key each order into all four. Which system would best remove this re-keying?",
      options: [
        "An executive information system",
        "A customer relationship management system",
        "A wider set of exception reports",
        "An enterprise resource planning system"
      ],
      answer: 3,
      wrong: { 0: "An EIS summarises information for executives; it does not join the operating systems.", 1: "CRM manages customer relationships; it does not integrate production and purchasing.", 2: "More reports do not stop the order being keyed four times." },
      why: "ERP joins the functions in one system with one database, so an order entered once updates sales, production plans, purchasing and the accounts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-05", o: "a1e", type: "mc", marks: 2, diff: 1,
      stem: "Which system would a call-centre agent at Penrose Telecom Ltd use to see a caller's past purchases, earlier complaints and the offers already made to them?",
      options: [
        "Customer relationship management system",
        "Executive information system",
        "Management information system",
        "Enterprise resource planning system"
      ],
      answer: 0,
      wrong: { 1: "An EIS gives executives summaries, not one customer's history.", 2: "An MIS produces summary reports for managers, not single-customer records for service.", 3: "ERP integrates operating functions; the customer history for service is CRM's job." },
      why: "A CRM system holds every contact with each customer: purchases, complaints and offers, so staff can serve and keep them.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-06", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about management information systems (MIS) true or false?",
      rows: [
        "An MIS mainly produces regular, structured reports for middle managers.",
        "An MIS draws most of its data from transaction processing systems.",
        "An MIS is mainly used for unstructured strategic decisions.",
        "Exception reports are a typical output of an MIS."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "An MIS turns transaction data into regular summary and exception reports for management control. Unstructured strategic decisions are served by an EIS.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-07", o: "a1e", type: "mr", marks: 2, diff: 3,
      stem: "Selby Cartons Ltd is considering an ERP system. Which TWO of the following are disadvantages it should weigh?",
      options: [
        "High cost and a long, disruptive installation",
        "Data being entered once and shared by every function",
        "Dependence on one software supplier, making later change hard",
        "A single version of the figures across departments",
        "Faster month-end reporting"
      ],
      answer: [0, 2],
      wrong: { 1: "Entering data once is a main advantage of ERP.", 3: "One version of the truth is an advantage.", 4: "Faster reporting is an advantage of integrated data." },
      why: "ERP brings integration but is costly, slow to install, hard to change and ties the firm to one supplier.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-08", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A transaction processing system mainly serves operational staff. 2: An executive information system records the organisation's transactions in detail. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong and statement 1 is right.", 2: "Statement 2 is wrong: an EIS summarises; the TPS records.", 3: "Statement 1 is right: a TPS serves day-to-day operations." },
      why: "A TPS records routine transactions for operational staff. An EIS summarises data from other systems, with external information, for executives.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-09", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Felicity, marketing director of Ambleton Wines Ltd, wants to send offers only to customers who have bought red wine twice in the last year but nothing in the last three months. Which system is designed for this?",
      options: [
        "Transaction processing system",
        "Executive information system",
        "Enterprise resource planning system",
        "Customer relationship management system"
      ],
      answer: 3,
      wrong: { 0: "The TPS records each sale but is not built for targeting customers.", 1: "An EIS gives summaries for strategic decisions, not targeted campaigns.", 2: "ERP joins operating functions; targeting customers is CRM's purpose." },
      why: "A CRM system analyses each customer's history so marketing can be targeted, here at lapsing customers with a known taste.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-10", o: "a1e", type: "mc", marks: 2, diff: 1,
      stem: "The ability of a system to move from a group's total profit to each division's profit and then to each product's profit is called ________. Which word correctly completes this sentence?",
      options: ["drill-down", "batch processing", "data mining", "integration"],
      answer: 0,
      wrong: { 1: "Batch processing handles transactions in groups; it is not moving through levels of detail.", 2: "Data mining searches data for patterns; it is not moving from total to detail.", 3: "Integration joins systems; it is not a way of viewing figures." },
      why: "Drill-down, a feature of executive information systems, lets the user go from a summary to the more detailed figures that make it up.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-11", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely to be an output of a management information system?",
      options: [
        "A monthly report of each department's spending against budget",
        "A list of customers whose balances are over their credit limit",
        "A quarterly analysis of sales by region and product",
        "A single customer's sales receipt printed at the till"
      ],
      answer: 3,
      wrong: { 0: "Budget against actual reports are typical MIS output.", 1: "Exception reports are typical MIS output.", 2: "Summary analyses of sales are typical MIS output." },
      why: "A till receipt records a single transaction: it is produced by the transaction processing system, not the MIS, which summarises transactions for managers.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-12", o: "a1e", type: "mr", marks: 2, diff: 2,
      stem: "Marsden Holidays Ltd has just installed a CRM system. Which TWO uses of it are most likely to increase customer retention?",
      options: [
        "Contacting customers whose holiday complaints are still unresolved",
        "Recording supplier invoices for hotel rooms",
        "Reminding past customers of offers matched to holidays they took before",
        "Producing the monthly payroll",
        "Reconciling the bank account"
      ],
      answer: [0, 2],
      wrong: { 1: "Supplier invoices are purchase transactions, not customer relationships.", 3: "Payroll has nothing to do with customers.", 4: "Bank reconciliation is an accounting control, not a customer process." },
      why: "CRM keeps customers by following up problems and making offers based on their history.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-13", o: "a1e", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: An ERP system keeps a separate database for each business function. 2: Installing an ERP system removes the need to record transactions. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: ERP's point is one shared database for all functions.", 1: "Statement 2 is wrong: ERP still records transactions, within one integrated system.", 2: "Both statements are wrong." },
      why: "ERP joins the functions around one database, and it still has to record every transaction: it simply does so once, in one place, for every function to use.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-14", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "For each user at Wexcombe Ltd, identify the system that chiefly serves them.",
      rows: [
        "A warehouse clerk booking in goods received",
        "A sales manager phoning customers who have not reordered",
        "The board reviewing market share and group profit trends",
        "A department head checking monthly spending against budget"
      ],
      cols: ["TPS", "MIS", "EIS", "CRM"],
      answer: [0, 3, 2, 1],
      why: "Booking in goods records a transaction (TPS). Following up customers uses CRM. The board's summary with external market data is an EIS. Regular budget reports come from the MIS.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-15", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Why might an executive information system be more useful to a managing director than the standard monthly MIS reports?",
      options: [
        "It records transactions more accurately",
        "It summarises inside and outside data, with drill-down",
        "It removes the need for the transaction processing system",
        "It produces more detailed reports on every cost line"
      ],
      answer: 1,
      wrong: { 0: "Recording accuracy depends on the TPS, not the EIS.", 2: "An EIS depends on the TPS for its internal data.", 3: "More detail would overload a managing director; an EIS summarises." },
      why: "Strategic decisions need summarised internal and external information, easy to reach, with the option to look into detail: what an EIS provides.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-16", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Garnet Freight Co is reviewing what its management information costs. At its depots, hand-held scanners read the bar code on every parcel, and drivers fill in a daily log sheet of hours worked and miles driven. At head office, clerks key the log sheets into the fleet system, and the payroll team processes the drivers' overtime claims each month. The finance director wants these costs sorted by type. Which TWO are direct data capture costs?",
      options: [
        "Scanners reading the bar code on each parcel",
        "Drivers filling in their daily log sheets",
        "Clerks keying the log sheets into the fleet system",
        "The payroll team processing overtime claims"
      ],
      answer: [0, 1],
      wrong: { 2: "Keying data into a system after it has been collected is a processing cost.", 3: "Working on data already collected, here payroll's handling of claims, is a processing cost." },
      why: "Direct data capture collects data at source for a set purpose, with no separate entry step: scanning bar codes and filling in log sheets. Keying data in and processing it are processing costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-17", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Halden Insurance Co's new reporting system sends each of its 40 managers a 90-page report every morning. The system itself was cheap to run, but managers say they spend an hour a day looking for the few figures that matter, several now ignore the report altogether, and two pricing decisions last quarter used out-of-date figures that were buried on page 70. Which type of cost of information do these problems represent?",
      options: ["Direct data capture costs", "Processing costs", "Indirect costs", "Initial costs of the system"],
      answer: 2,
      wrong: { 0: "Capture costs arise in collecting data at source, such as scanning or timesheets.", 1: "Processing costs are those of keying in and working on the data, not of using too much of it.", 3: "Initial costs, such as hardware and training, arise before the system goes live." },
      why: "Indirect costs of information include information overload: managers' wasted time, lower motivation to use reports and poorer decisions made because the right figures were missed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-15", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "The board of Brenmoor Hotels Co is deciding whether to open hotels in two new cities over the next five years. It is reading forecasts of tourism growth, reports on rival chains' expansion plans and an economic outlook for each city, all summarised into a short paper. Meanwhile, regional managers review monthly occupancy against budget, and reception staff check tonight's bookings. Which describes the board's decision and the information it needs?",
      options: [
        "Operational control, using detailed, internal, real-time data",
        "Management control, using internal budget and variance reports",
        "Strategic planning, using detailed, internal, historical data",
        "Strategic planning, using external, summarised, future data"
      ],
      answer: 3,
      wrong: { 0: "Operational control is the reception staff's check of tonight's bookings.", 1: "Management control is the regional managers' monthly review against budget.", 2: "The level is right, but strategic information is mainly external, summarised and about the future." },
      why: "A five-year decision on entering new markets is strategic planning (Anthony). It needs information that is largely external, summarised, forward-looking and uncertain.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-a1-01", area: "a",
      o: ["a1b", "a1d", "a1e"],
      scenario: "Kirkbride Supplies Ltd distributes catering equipment from four depots. Each depot has its own stock system, the accounts are kept on a separate package and the sales team keeps customer notes in spreadsheets, so an order is keyed three times. The board receives a 90-page monthly pack of every transaction. Yusuf, the finance director, proposes an integrated system with one database for sales, stock, purchasing and accounts, plus a dashboard for the board showing key figures, competitors' prices and market data, with drill-down. The costs and savings are below; a feasibility study costing $12,000 has already been paid. The system would last five years.",
      table: {
        caption: "Kirkbride Supplies Ltd: proposed system",
        head: ["Item", "$"],
        rows: [
          ["Software and hardware, now", "220,000"],
          ["Data conversion and training, now", "30,000"],
          ["Annual saving in clerical staff", "95,000"],
          ["Annual saving in inventory holding costs", "25,000"],
          ["Annual licence and support", "40,000"]
        ]
      },
      items: [
        {
          id: "mtq-a1-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Which pair of systems is Yusuf proposing, in the order he describes them?",
          options: [
            "ERP system, then executive information system",
            "Transaction processing system, then CRM system",
            "Management information system, then ERP system",
            "CRM system, then management information system"
          ],
          answer: 0,
          wrong: { 1: "One database across all functions is more than transaction processing, and a board dashboard is not CRM.", 2: "An MIS produces regular reports; one database across functions is ERP, and the board dashboard is an EIS.", 3: "Neither part is mainly about customers, and a dashboard with drill-down and market data is an EIS." },
          why: "One system with one database for every function is ERP. A board dashboard of summarised internal and external figures with drill-down is an executive information system.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the payback period of the proposed system? Give your answer in years to one decimal place.",
          answer: { value: 3.1, dp: 1, unit: "years" },
          steps: [
            "Relevant outlay = $220,000 + $30,000 = $250,000; the $12,000 study is sunk.",
            "Net annual benefit = $95,000 + $25,000 - $40,000 = $80,000.",
            "Payback = $250,000 ÷ $80,000 = 3.125, or 3.1 years."
          ],
          why: "Payback uses the relevant outlay (the sunk feasibility study left out) divided by the net annual benefit after running costs.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Ignoring the time value of money, what is the net benefit of the system over its five-year life?",
          options: ["$150,000", "$138,000", "$350,000", "$180,000"],
          answer: 0,
          wrong: { 1: "This deducts the sunk feasibility study as well.", 2: "This leaves out the annual licence and support cost.", 3: "This leaves out the data conversion and training cost." },
          why: "Net benefit = 5 x $80,000 - $250,000 = $400,000 - $250,000 = $150,000. The feasibility study is sunk and left out.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following are intangible benefits of Yusuf's proposal?",
          options: [
            "The saving in clerical staff",
            "Better-informed strategic decisions by the board",
            "The saving in inventory holding costs",
            "One agreed version of the figures across depots and departments",
            "The cash released from lower licence costs on old packages"
          ],
          answer: [1, 3],
          wrong: { 0: "Staff savings are measured in the figures: tangible.", 2: "Holding cost savings are measured in money: tangible.", 4: "Licence costs saved are cash amounts: tangible." },
          why: "Better decisions and a single agreed version of the figures are real gains but hard to value in money.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Kirkbride's information true or false?",
          rows: [
            "The 90-page monthly pack is well suited to the board's strategic needs.",
            "Competitors' prices and market data are external information.",
            "Depot managers need more detailed and frequent stock information than the board.",
            "The board's dashboard should show every order in full."
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 1],
          why: "The board needs summarised, largely external information; 90 pages of transactions overload it. Competitor and market data come from outside. Operational managers need detailed, frequent data. A dashboard summarises, with drill-down for detail.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: []
};
