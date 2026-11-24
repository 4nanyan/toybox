// ACCA MA part A4: Presenting information. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).a4 = {
  lessons: {
    a4a: {
      cap: "Writing reports",
      tldr: "A management report is written for its reader and purpose: clear sections, the key points first, and detail in appendices.",
      icon: "book",
      points: [
        { h: "Reader and purpose first", t: "Before writing, ask **who** will read the report, **what decision** it supports and **what they already know**. A board wants a short summary; a supervisor wants detailed, frequent figures." },
        { h: "The usual sections", t: "**Title block** (to, from, date, subject), **introduction** or terms of reference, **executive summary**, **findings**, **conclusions**, **recommendations**, **appendices**." },
        { h: "Terms of reference", t: "The **introduction** says who asked for the report, why, what it covers and by when. It sets the scope, so the reader knows what is and is not included." },
        { h: "Executive summary", t: "A short summary at the front for busy readers: the **main findings and recommendations in brief**. It adds nothing new that the body does not cover." },
        { h: "Findings to actions", t: "**Findings** give the facts and analysis. **Conclusions** follow only from those findings. **Recommendations** say what to do, each one following from a conclusion." },
        { h: "Body and appendices", t: "The main body keeps only the figures the reader needs. **Detailed workings**, full data and long tables go in **appendices**, referred to from the text." },
        { h: "Clear style", t: "Numbered headings, **one point per paragraph**, short sentences, plain words, jargon explained, figures **rounded** to the detail needed, and tables or charts where they help." },
        { h: "Fit the format to the need", t: "A short note or email for a simple message; a formal report for an investigation. **Exception reporting** shows only items outside set limits, so managers act where it matters." }
      ],
      visual: {
        kind: "flow", title: "The sections of a formal report",
        steps: [
          { h: "Introduction", t: "Who asked, why, scope and deadline (terms of reference)" },
          { h: "Executive summary", t: "Main findings and recommendations in brief" },
          { h: "Findings", t: "Facts and analysis, with key figures" },
          { h: "Conclusions", t: "What the findings mean, nothing new" },
          { h: "Recommendations", t: "Actions, each following from a conclusion" },
          { h: "Appendices", t: "Detailed workings and full data" }
        ]
      },
      terms: [
        { t: "Terms of reference", d: "The statement of who asked for a report, its purpose, its scope and its deadline." },
        { t: "Executive summary", d: "A brief summary at the start of a report giving its main findings and recommendations." },
        { t: "Findings", d: "The facts and analysis that the report's investigation produced." },
        { t: "Conclusions", d: "What the findings mean, drawn only from what the findings show." },
        { t: "Recommendations", d: "The actions the writer proposes, each based on a conclusion." },
        { t: "Appendix", d: "A section at the end holding detailed workings or data that would clutter the main body." },
        { t: "Exception reporting", d: "Reporting only the items that fall outside set limits, so managers can focus on them." }
      ],
      example: {
        scenario: "Kestrel Couriers' operations director asks Lena for a report on van fuel costs. Fuel cost $50,000 last year and $56,000 this year; the number of deliveries did not change.",
        steps: [
          "Introduction: the operations director asked for a review of van fuel costs for the last two years.",
          "Change in cost: $56,000 - $50,000 = $6,000.",
          "Percentage change: $6,000 / $50,000 x 100 = 12%.",
          "Finding: fuel cost rose by $6,000 (12%) with no change in deliveries.",
          "Conclusion: each delivery now uses more fuel or costs more to fuel.",
          "Recommendation: check route planning and fuel prices; month-by-month figures go in an appendix."
        ],
        answer: "The finding states the rise in $ and % in one plain sentence; the conclusion and recommendation follow from it, and the detail sits in an appendix."
      },
      traps: [
        { wrong: "Put every calculation in the main body.", right: "Keep key figures in the body; detailed workings go in appendices." },
        { wrong: "Conclusions can add new facts.", right: "Conclusions are drawn only from the findings already set out." },
        { wrong: "A longer report is more useful.", right: "A report is useful when it gives its reader what they need, clearly and in time." },
        { wrong: "One report style suits every reader.", right: "Detail, frequency and language depend on the reader and the decision." },
        { wrong: "The executive summary is the introduction.", right: "The introduction sets the scope; the executive summary gives the main findings and recommendations in brief." }
      ],
      check: {
        q: "Which section of a report says what the reader should do next?",
        options: ["Findings", "Recommendations", "Introduction"],
        answer: 1,
        why: "Recommendations set out the proposed actions. Findings give the facts, and the introduction sets the scope."
      }
    },
    a4b: {
      cap: "Tables and charts",
      tldr: "Tables give exact figures, bars compare, pies show shares, lines show trends and scatter graphs show links.",
      icon: "chart",
      points: [
        { h: "Tables", t: "Rows and columns for **exact figures**. A good table has a **title**, clear row and column headings with **units**, **totals** where useful, a sensible order and figures rounded to the detail needed." },
        { h: "Simple and multiple bars", t: "A **simple bar chart** compares one figure across items or periods. A **multiple (compound) bar chart** puts bars for several items **side by side** in each period." },
        { h: "Component bars", t: "A **component (stacked) bar chart** shows each total and its parts. A **percentage component** bar chart makes every bar 100%, to compare the **mix** when totals differ." },
        { h: "Pie charts", t: "A pie shows the **shares of one total**. Each slice's angle = share of total x **360°**. Hard to read with many small slices and poor for comparing periods." },
        { h: "Line graphs", t: "Show a **trend over time**, with time on the horizontal (x) axis. Several lines on one graph compare series, such as budget and actual." },
        { h: "Scatter graphs", t: "Plot pairs of values to show whether two variables are **related**. The **independent** variable (such as output) goes on the x-axis, the **dependent** one (such as cost) on the y-axis." },
        { h: "Read with care", t: "Check the **title, units and scale**. A vertical axis that does not start at zero makes changes look larger. Look for the trend, the highest and lowest points and anything **unusual**." }
      ],
      visual: {
        kind: "compare", title: "Which table or chart to use",
        cols: ["Best for", "Watch out"],
        rows: [
          { h: "Table", cells: ["Exact figures to look up", "Title, units, totals"] },
          { h: "Bar charts", cells: ["Comparing items or periods", "Simple, multiple or component"] },
          { h: "Pie chart", cells: ["Shares of one total", "Angle = share x 360°"] },
          { h: "Line graph", cells: ["A trend over time", "Check where the axis starts"] },
          { h: "Scatter graph", cells: ["A link between two variables", "Independent variable on x-axis"] }
        ]
      },
      terms: [
        { t: "Simple bar chart", d: "One bar per item or period, its length showing the value." },
        { t: "Multiple bar chart", d: "Bars for several items placed side by side in each group, to compare them." },
        { t: "Component bar chart", d: "Each bar is split into its parts, showing both the total and how it is made up." },
        { t: "Percentage component bar chart", d: "A component bar chart in which every bar totals 100%, showing the mix only." },
        { t: "Pie chart", d: "A circle divided into slices whose angles show each part's share of one total." },
        { t: "Line graph", d: "Points joined by lines, usually against time, to show a trend." },
        { t: "Scatter graph", d: "Plotted pairs of values that show whether, and how closely, two variables are related." }
      ],
      example: {
        scenario: "Oakfield Joinery's costs last year were materials $54,000, labour $36,000 and overheads $30,000. Draw them as a pie chart.",
        steps: [
          "Total cost = $54,000 + $36,000 + $30,000 = $120,000.",
          "Materials: $54,000 / $120,000 x 360° = 162°.",
          "Labour: $36,000 / $120,000 x 360° = 108°.",
          "Overheads: $30,000 / $120,000 x 360° = 90°.",
          "Check: 162° + 108° + 90° = 360°."
        ],
        answer: "Slices of 162°, 108° and 90° show that materials make up 45% of total cost."
      },
      traps: [
        { wrong: "A pie chart shows a trend.", right: "A pie shows shares of one total; use a line graph for a trend." },
        { wrong: "Put cost on the x-axis of a scatter graph.", right: "The independent variable (such as output) goes on the x-axis." },
        { wrong: "Every bar in a percentage component chart differs in height.", right: "Every bar is 100%; only the split changes." },
        { wrong: "A steep line always means a big change.", right: "Check the scale: an axis not starting at zero exaggerates changes." },
        { wrong: "A slice's angle is its share x 100.", right: "The angle is the share x 360°." }
      ],
      check: {
        q: "How many degrees does a complete pie chart cover?",
        options: ["100°", "180°", "360°"],
        answer: 2,
        why: "A full circle is 360°, so each slice's angle is its share of the total multiplied by 360°."
      }
    }
  },
  questions: [
    // a4a: written reports
    {
      id: "a4a-01", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Jonas is writing a report for the operations director on overtime costs. He has three pages of month-by-month calculations behind his figures. Where in the report should these calculations go?",
      options: ["In the introduction", "In the executive summary", "In an appendix", "In the recommendations"],
      answer: 2,
      wrong: { 0: "The introduction sets out who asked for the report, why and its scope.", 1: "The executive summary gives the main points in brief, not detail.", 3: "Recommendations set out actions, not workings." },
      why: "Detailed workings would clutter the main body, so they go in an appendix, with the text referring to them. The body keeps only the figures the reader needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-02", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Fenwick Foods' finance director asked for a report on staff canteen costs. Match each item to the section of the report where it belongs.",
      rows: [
        "Move to a pre-order system for lunches",
        "The finance director asked for a review of canteen costs by 31 March",
        "Weekly food waste figures for the last six months",
        "Food waste rose from 8% to 14% of purchases"
      ],
      cols: ["Introduction", "Findings", "Recommendations", "Appendix"],
      answer: [2, 0, 3, 1],
      why: "Who asked, for what and by when is the terms of reference, in the introduction. A key fact from the investigation is a finding. A proposed action is a recommendation. Full weekly data is detail for an appendix.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-03", o: "a4a", type: "mr", marks: 2, diff: 2,
      stem: "Sasha is preparing a report on a proposed new warehouse for the board of Brightwell Ltd. Which TWO of the following would make the report better suited to its readers?",
      options: [
        "Listing every supplier quote in the main body",
        "A one-page executive summary at the front",
        "Using technical terms without explaining them",
        "Moving detailed workings to appendices",
        "Writing the findings as one long paragraph"
      ],
      answer: [1, 3],
      wrong: { 0: "Full listings clutter the main body; they belong in an appendix.", 2: "Unexplained jargon makes the report harder for its readers to use.", 4: "One point per paragraph, under headings, is easier to follow." },
      why: "Directors are busy and need the key points quickly: an executive summary gives them, and appendices keep detail out of the main body while leaving it available.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-04", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Priya supervises a bottling line. Each morning she must decide which machines to adjust, based on any machine whose scrap rate went above 3% the day before. Which report would best meet her need?",
      options: [
        "A monthly report of scrap on every machine",
        "A quarterly board paper on scrap trends",
        "A daily list of machines above 3% scrap",
        "An annual summary of total scrap cost"
      ],
      answer: 2,
      wrong: { 0: "Monthly is too late for a daily decision, and lists machines that need no action.", 1: "A quarterly, summarised board paper suits strategic, not daily operational, decisions.", 3: "An annual total is far too late and too summarised for daily action." },
      why: "Operational decisions need timely, detailed, relevant information. A daily exception report showing only machines over the limit lets Priya act at once where it matters.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-05", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Tomas is writing a report on product profitability for sales managers with no accounting training. Would each of the following help them use the report?",
      rows: [
        "Explaining the term contribution the first time it is used",
        "Showing every figure to the nearest cent",
        "Rounding figures to the nearest $000 where detail is not needed",
        "Using numbered headings and short paragraphs"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "A report is written for its readers: explain terms they may not know, round figures to the detail they need, and use headings and short paragraphs. Figures to the cent add clutter without helping a decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-06", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of the terms of reference in the introduction to a management report?",
      options: [
        "To set out the actions the reader should take",
        "To state who asked for the report, why and its scope",
        "To give the detailed calculations behind the figures",
        "To summarise the whole report on a single page"
      ],
      answer: 1,
      wrong: { 0: "Actions are the recommendations.", 2: "Detailed calculations go in appendices.", 3: "That is the executive summary." },
      why: "Terms of reference set the scope of the work: who asked for it, its purpose, what it covers and by when, so the reader knows what is and is not included.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-07", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the sections of a management report:\n1. The conclusions may bring in new facts that the findings did not cover.\n2. Each recommendation should follow from one of the conclusions.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: conclusions are drawn only from facts already in the findings.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: recommendations should be supported by the conclusions." },
      why: "A report builds a chain: findings give the facts, conclusions are drawn only from those findings, and each recommendation follows from a conclusion. New facts in the conclusions would be unsupported.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-08", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Halden Retail's buyer received an inventory report two weeks after she had placed the season's orders. Its figures were correct, complete and clearly set out. Which quality of good information did the report lack?",
      options: ["Timeliness", "Accuracy", "Completeness", "Ease of use"],
      answer: 0,
      wrong: { 1: "The figures were correct, so accuracy was not the problem.", 2: "The report was complete.", 3: "It was clearly set out, so it was easy to use." },
      why: "Information must reach its user in time for the decision it supports. A correct report that arrives after the orders are placed has lost its value: it was not timely.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-09", o: "a4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following belong in the executive summary of a management report?",
      options: [
        "The main findings in brief",
        "The full workings of each figure",
        "A list of every data source used",
        "The main recommendations in brief",
        "A finding not covered in the main body"
      ],
      answer: [0, 3],
      wrong: { 1: "Full workings are detail for appendices.", 2: "A list of sources belongs in an appendix or the introduction, not the summary.", 4: "A summary only summarises: it adds nothing the body does not cover." },
      why: "An executive summary lets a busy reader grasp the report quickly, so it gives the main findings and recommendations briefly and adds nothing new.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-10", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Ade, a stores manager, needs to tell the three supervisors in his department that the year-end inventory count will start at 7am on Saturday. Which format is most suitable?",
      options: [
        "A formal report with appendices",
        "A board paper with an executive summary",
        "A spreadsheet of inventory values",
        "A short email or memo"
      ],
      answer: 3,
      wrong: { 0: "A formal report is for an investigation; it is far too heavy for one simple message.", 1: "A board paper is for directors and decisions, not a staff notice.", 2: "Inventory values do not tell the supervisors when the count starts." },
      why: "The format should fit the purpose: a short internal message to a few colleagues needs only a brief email or memo, not a formal report.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-11", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about writing management reports true or false?",
      rows: [
        "The longer a report is, the more useful it is",
        "Each paragraph should deal with one main point",
        "Headings help readers find what they need",
        "The main body should show more detail than the reader needs"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "A report is useful when it gives its reader what they need clearly and briefly. One point per paragraph and clear headings help; extra length and unnecessary detail hide the key points and belong, if anywhere, in appendices.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-12", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT normally a section of an internal management report?",
      options: ["Terms of reference", "Appendices", "External auditor's opinion", "Recommendations"],
      answer: 2,
      wrong: { 0: "Terms of reference open the report, in the introduction.", 1: "Appendices hold detailed workings at the end.", 3: "Recommendations set out the proposed actions." },
      why: "A management report is an internal document. An external auditor's opinion belongs to published financial statements, not to a report prepared for managers.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-13", o: "a4a", type: "mc", marks: 2, diff: 3,
      stem: "Marta is writing the findings section of a report on branch sales for Delmore Stores. Which sentence correctly states a finding from the table?",
      table: {
        caption: "Sales by branch ($000)",
        head: ["Branch", "2024", "2025"],
        rows: [["North", 240, 264], ["South", 300, 285], ["East", 180, 216], ["West", 220, 231]]
      },
      options: [
        "North had the largest rise in sales in dollars",
        "East's sales grew fastest, by 20%",
        "South's sales fell by 15%",
        "Total sales rose by 10%"
      ],
      answer: 1,
      wrong: { 0: "North rose by $24,000 but East rose by $36,000.", 2: "South fell by $15,000, which is 15 / 300 = 5%: the $000 figure was read as a percentage.", 3: "Total sales rose from $940,000 to $996,000, which is about 6%; 10% is North's growth only." },
      why: "East: (216 - 180) / 180 = 20%, the highest growth (North 10%, West 5%, South -5%). A finding must state the figures accurately.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-14", o: "a4a", type: "num", marks: 2, diff: 2,
      stem: "Ellis is writing a report on Corran Ltd's cleaning costs, which were $80,000 last year and $93,100 this year. His finding states the rise as a percentage of last year's cost. What is that percentage, to one decimal place?",
      answer: { value: 16.4, dp: 1, unit: "%" },
      steps: [
        "Increase = $93,100 - $80,000 = $13,100.",
        "Percentage = $13,100 / $80,000 x 100 = 16.375%.",
        "To one decimal place: 16.4%."
      ],
      why: "A percentage change is measured against the starting figure: (new - old) / old x 100. Dividing by this year's cost would give 14.1%, which is wrong.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-15", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Hana's monthly cost report to managers lists only those costs that differ from budget by more than 10%, so that they can focus on the items needing action. This approach is called:",
      options: ["Responsibility accounting", "Exception reporting", "Zero-based budgeting", "Flexible budgeting"],
      answer: 1,
      wrong: { 0: "Responsibility accounting reports costs by the manager responsible, not only items outside limits.", 2: "Zero-based budgeting builds each budget from nothing; it is not a way of reporting.", 3: "A flexible budget adjusts for activity; it does not select which items to report." },
      why: "Exception reporting shows only items outside set limits, so managers spend their time on what needs attention.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-16", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Which sentence is best suited to a report for shop managers with no accounting training?",
      options: [
        "Labour costs were much higher than they should have been in May.",
        "There was a $9,000 adverse rate variance and a $3,000 adverse efficiency variance.",
        "Labour cost was $12,000 (15%) over budget in May, mainly because of overtime.",
        "Labour cost per hour worked exceeded the standard rate on the cost card."
      ],
      answer: 2,
      wrong: { 0: "It is vague: it gives no figure and no cause for the reader to act on.", 1: "It is accurate but uses variance terms these readers may not understand.", 3: "It relies on costing terms and gives no amount or cause." },
      why: "Good report writing gives the key figure, its size relative to plan and its main cause, in plain words the reader understands.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-17", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "In which order do these sections of a formal report normally appear?",
      options: [
        "Findings, introduction, recommendations, conclusions",
        "Introduction, conclusions, findings, recommendations",
        "Introduction, findings, recommendations, conclusions",
        "Introduction, findings, conclusions, recommendations"
      ],
      answer: 3,
      wrong: { 0: "The introduction comes first, to set the scope.", 1: "Conclusions are drawn from the findings, so findings come first.", 2: "Recommendations follow from the conclusions, so conclusions come before them." },
      why: "The introduction sets the scope, the findings give the facts, the conclusions draw meaning from them, and the recommendations follow from the conclusions.",
      rev: ['solve', 'fact']
    },

    // a4b: tables, charts and graphs
    {
      id: "a4b-01", o: "a4b", type: "num", marks: 2, diff: 1,
      stem: "Rowan Ltd's costs last year totalled $120,000, of which materials were $45,000. The costs are to be shown in a pie chart. What angle should the materials slice have, in degrees, to the nearest whole number?",
      answer: { value: 135, dp: 0, unit: "°" },
      steps: [
        "Share of total = $45,000 / $120,000 = 0.375.",
        "Angle = 0.375 x 360° = 135°."
      ],
      why: "In a pie chart each slice's angle is its share of the total multiplied by 360°.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-02", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Bianca wants to show how the mix of Lowther Ltd's sales between its three products changed over four years. Total sales doubled over the period, but the board is interested only in each product's share. Which chart is most suitable?",
      options: [
        "A simple bar chart of total sales",
        "A percentage component bar chart",
        "A scatter graph of sales against years",
        "A line graph of total sales"
      ],
      answer: 1,
      wrong: { 0: "A simple bar of totals shows nothing about the split between products.", 2: "A scatter graph tests a relationship between two variables, not shares of a total.", 3: "A line of total sales shows the trend in the total, not the mix." },
      why: "A percentage component bar chart makes every bar 100%, so the shares can be compared across years even though the totals differ.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-03", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Match each need to the chart that best meets it.",
      rows: [
        "Whether machine hours explain the monthly power cost",
        "The monthly cost of rent over the last two years",
        "Sales of three products side by side in each of four quarters",
        "Each region's share of this year's total sales"
      ],
      cols: ["Line graph", "Pie chart", "Scatter graph", "Multiple bar chart"],
      answer: [2, 0, 3, 1],
      why: "A scatter graph shows whether two variables are related; a line graph shows a trend over time; a multiple bar chart compares items side by side in each period; a pie chart shows shares of one total.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-04", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "The graph shows Penhallow Ltd's monthly sales for the first half of the year. In which month did sales rise most compared with the month before?",
      chart: {
        kind: "line", title: "Monthly sales", x: "Month (1 = January)", y: "Sales ($000)",
        series: [{ label: "Sales", points: [[1, 42], [2, 45], [3, 44], [4, 51], [5, 55], [6, 53]] }]
      },
      options: ["April", "February", "June", "May"],
      answer: 0,
      wrong: { 1: "February rose by only $3,000.", 2: "June fell by $2,000.", 3: "May had the highest sales, but rose by only $4,000." },
      why: "Changes from the month before: February +3, March -1, April +7, May +4, June -2 ($000). The largest rise is April's. The highest point is not the same as the largest rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-05", o: "a4b", type: "num", marks: 2, diff: 2,
      stem: "The bar chart shows Torvane Ltd's annual revenue. By what percentage did revenue fall from 2024 to 2025, to one decimal place?",
      chart: {
        kind: "bar", title: "Annual revenue", x: "Year", y: "Revenue ($000)",
        series: [{ label: "Revenue", points: [["2023", 400], ["2024", 460], ["2025", 437]] }]
      },
      answer: { value: 5, dp: 1, unit: "%" },
      steps: [
        "Fall = $460,000 - $437,000 = $23,000.",
        "Percentage = $23,000 / $460,000 x 100 = 5.0%."
      ],
      why: "A percentage change is measured against the earlier year: (460 - 437) / 460 = 5.0%. Dividing by 437 would give 5.3%.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-06", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "A ________ shows the total for each period and, within each bar, how that total is made up.\nWhich words correctly complete this sentence?",
      options: ["multiple bar chart", "component bar chart", "simple bar chart", "scatter graph"],
      answer: 1,
      wrong: { 0: "A multiple bar chart puts the parts side by side, so the total is not shown as one bar.", 2: "A simple bar chart shows one figure per bar, with no split.", 3: "A scatter graph shows the relationship between two variables." },
      why: "A component (stacked) bar chart splits each bar into its parts, so it shows both the total and its make-up.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-07", o: "a4b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of a well-presented table of management information?",
      options: [
        "Figures shown to as many decimal places as possible",
        "A title saying what the table shows",
        "Rows placed in no particular order",
        "Units stated in the column headings",
        "Totals left out to save space"
      ],
      answer: [1, 3],
      wrong: { 0: "Figures should be rounded to the detail the reader needs.", 2: "A sensible order (by size, time or category) helps the reader.", 4: "Totals are usually useful and should be shown where they help." },
      why: "A good table has a clear title, headings with units, a sensible order, totals where useful and figures rounded to the detail the reader needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-08", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Ravi records the distance driven and the delivery cost for 30 trips and plots them on a scatter graph to see whether cost depends on distance. How should he set out the axes?",
      options: [
        "Cost on the x-axis, since it is the larger number",
        "Distance on the x-axis, as the independent variable",
        "Either way round, since the points look the same",
        "Trip number on the x-axis and cost on the y-axis"
      ],
      answer: 1,
      wrong: { 0: "The size of the figures does not decide the axis; cost is the dependent variable.", 2: "By convention the independent variable goes on the x-axis; swapping them changes the picture.", 3: "That would be a graph of cost against trip, not a test of the link with distance." },
      why: "On a scatter graph the independent variable (here distance, which may explain cost) goes on the horizontal x-axis, and the dependent variable (cost) on the vertical y-axis.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-09", o: "a4b", type: "num", marks: 2, diff: 2,
      stem: "The multiple bar chart shows Sallow Ltd's quarterly sales of products X and Y. By how much did their combined sales in Q4 exceed their combined sales in Q1, in $000?",
      chart: {
        kind: "bar", title: "Quarterly sales by product", x: "Quarter", y: "Sales ($000)",
        series: [
          { label: "Product X", points: [["Q1", 30], ["Q2", 34], ["Q3", 38], ["Q4", 41]] },
          { label: "Product Y", points: [["Q1", 25], ["Q2", 22], ["Q3", 27], ["Q4", 29]] }
        ]
      },
      answer: { value: 15, dp: 0, unit: "$000" },
      steps: [
        "Q1 combined = 30 + 25 = 55.",
        "Q4 combined = 41 + 29 = 70.",
        "Difference = 70 - 55 = 15 ($000)."
      ],
      why: "Read each bar for the quarter, add the two products to get the combined figure, then compare: 70 - 55 = $15,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-10", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "Greyfield Ltd will draw a percentage component bar chart of its unit costs. To the nearest whole percent, what share of the 2025 bar will labour take?",
      table: {
        caption: "Cost per unit ($)",
        head: ["Cost", "2024", "2025"],
        rows: [["Materials", 22, 24], ["Labour", 17, 18], ["Overheads", 12, 13]]
      },
      options: ["35%", "18%", "75%", "33%"],
      answer: 3,
      wrong: { 0: "This divides by the 2024 total ($51) instead of the 2025 total.", 1: "This reads the $18 labour cost as a percentage.", 2: "This divides labour by materials ($18 / $24) instead of by the total." },
      why: "2025 total = 24 + 18 + 13 = $55. Labour share = 18 / 55 = 32.7%, so 33% of the bar.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-11", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about pie charts true or false?",
      rows: [
        "A slice's angle is its share of the total multiplied by 360°",
        "A pie chart is the best way to show a trend over many months",
        "Many small slices make a pie chart hard to read",
        "A pie chart shows the parts of a single total"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "A pie shows how one total divides into parts, each angle being its share x 360°. Many small slices are hard to compare, and a trend over time is shown with a line graph, not a pie.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-12", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Leon presents a line graph of monthly revenue, which ranged between $95,000 and $102,000. The vertical axis starts at $90,000 instead of zero. What is the most likely effect on readers?",
      options: [
        "The changes will look larger than they are",
        "The changes will look smaller than they are",
        "The trend will appear to run the other way",
        "The graph will show revenue as a share of total"
      ],
      answer: 0,
      wrong: { 1: "Cutting off the bottom of the axis stretches the changes, so they look larger, not smaller.", 2: "A rise still shows as a rise; only its size is exaggerated.", 3: "A line graph shows values over time, not shares of a total." },
      why: "A truncated vertical axis spreads a small range across the whole graph, so modest movements look dramatic. Readers should always check where the axis starts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-13", o: "a4b", type: "num", marks: 2, diff: 2,
      stem: "A pie chart shows Ashby Ltd's sales by region, which totalled $250,000. The slice for the Western region has an angle of 72°. What were the Western region's sales, to the nearest $?",
      answer: { value: 50000, dp: 0, unit: "$" },
      steps: [
        "Share of total = 72° / 360° = 0.2.",
        "Western sales = 0.2 x $250,000 = $50,000."
      ],
      why: "A slice's angle divided by 360° gives its share of the total; multiply the share by the total to find its value.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-14", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about bar charts:\n1. In a multiple bar chart, the bars for each item stand side by side within each group.\n2. A simple bar chart shows how each bar's total is made up of its parts.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 describes a component bar chart, not a simple one; statement 1 is true.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: that is what a multiple bar chart does." },
      why: "A multiple bar chart places bars side by side for comparison. A simple bar chart shows one figure per bar; splitting a bar into parts is a component bar chart.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-15", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "The scatter graph shows Quarry Lane Ltd's monthly output and total production cost. Which statement does the graph support?",
      chart: {
        kind: "scatter", title: "Output and production cost", x: "Output (000 units)", y: "Cost ($000)",
        series: [{ label: "Months", points: [[10, 52], [12, 57], [15, 64], [18, 71], [20, 90], [22, 80], [25, 87]] }]
      },
      options: [
        "Cost falls as output rises",
        "There is no link between output and cost",
        "Cost rises with output; 20,000 units is an outlier",
        "Cost rises in exact proportion to output"
      ],
      answer: 2,
      wrong: { 0: "The points rise from left to right, so cost rises with output.", 1: "The points follow a clear upward pattern, so there is a link.", 3: "Doubling output from 10,000 to 20,000 units does not double cost (52 to about 75), so cost has a fixed part." },
      why: "The points rise steadily from left to right, a positive relationship. At 20,000 units the cost ($90,000) sits well above the pattern of its neighbours (about $75,000), so that month is unusual and worth investigating.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-16", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "The graph shows Fairhaven Ltd's budgeted and actual monthly costs. In which month was actual cost furthest from budget?",
      chart: {
        kind: "line", title: "Budget and actual cost", x: "Month", y: "Cost ($000)",
        series: [
          { label: "Budget", points: [[1, 50], [2, 50], [3, 55], [4, 55], [5, 60], [6, 60]] },
          { label: "Actual", points: [[1, 48], [2, 53], [3, 56], [4, 51], [5, 63], [6, 59]] }
        ]
      },
      options: ["Month 2", "Month 5", "Month 6", "Month 4"],
      answer: 3,
      wrong: { 0: "Month 2 is $3,000 over budget, less than month 4's gap.", 1: "Month 5 has the highest actual cost, but is only $3,000 over budget.", 2: "Month 6 is only $1,000 under budget." },
      why: "Gaps (actual - budget, $000): -2, +3, +1, -4, +3, -1. Month 4 is $4,000 under budget, the largest gap either way. The highest point on a line is not the largest gap.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-17", o: "a4b", type: "num", marks: 2, diff: 1,
      stem: "Larkspur Foods' sales director wants a pie chart of last year's revenue by region for the annual review. Revenue was $252,000 in the North, $378,000 in the South, $162,000 in the East and $108,000 in the West, and the chart will have one slice for each region. What angle should the South region's slice have? Give your answer to the nearest whole degree.",
      answer: {"value":151,"dp":0,"unit":"°"},
      steps: [
        "Total revenue = $252,000 + $378,000 + $162,000 + $108,000 = $900,000.",
        "South's share = $378,000 / $900,000 = 0.42.",
        "Angle = 0.42 x 360° = 151.2°, so 151° to the nearest degree."
      ],
      why: "A slice's angle is its share of the total multiplied by the 360° of the full circle.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-18", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Brackley Ltd's annual report shows its total costs of $480,000 as a pie chart. The labour slice has an angle of 81°. What were Brackley's labour costs?",
      options: ["$108,000","$388,800","$216,000","$372,000"],
      answer: 0,
      wrong: {"1":"This treats the 81° as if it were 81% of the total.","2":"This divides by 180°, as if the whole pie were a half circle.","3":"This is the rest of the pie: total costs less the labour slice."},
      why: "Value = angle / 360° x total = 81 / 360 x $480,000 = $108,000. The full circle of 360° stands for the whole total.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-19", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Ferndale Council spent $2.4 million on its services last year, of which $0.4 million was paid for by government grants. Its finance officer, Ruth, is drawing a pie chart of total spending by service for the council's website. Parks cost $360,000. What angle should the parks slice have?",
      options: ["64.8°","15.0°","27.0°","54.0°"],
      answer: 3,
      wrong: {"0":"This divides by the $2.0 million net of grants, but the chart shows total spending.","1":"15% is the share of spending; it must be multiplied by 360°, not shown as degrees.","2":"This multiplies the 15% share by 180° instead of the full 360°."},
      why: "Parks' share of total spending = $360,000 / $2,400,000 = 15%; 15% x 360° = 54°. The grants do not change the total being drawn.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-20", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Sunniva has noted these points while drawing pie charts for Harbro Ltd's board pack. Is each point true or false?",
      rows: ["A slice with an angle of 90° shows 90% of the total","A pie chart is the clearest way to show how one cost changed over twelve months","Two pie charts drawn the same size show which year's total was larger","A slice's angle is its value divided by the total, multiplied by 100"],
      cols: ["True","False"],
      answer: [1,1,1,1],
      why: "All four are false. 90° is a quarter (25%) of the circle; a trend needs a line graph; same-sized pies hide the size of each total; the angle is share x 360°, not x 100.",
      rev: ['solve', 'fact']
    }
  ]
};
