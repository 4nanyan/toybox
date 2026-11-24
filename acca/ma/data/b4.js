// ACCA MA part B4: Spreadsheets. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).b4 = {
  lessons: {
    b4a: {
      cap: "Spreadsheets",
      tldr: "A spreadsheet links inputs to outputs by formulas, so budgets, forecasts and what-if tests update at once, but its errors are easy to miss.",
      icon: "layers",
      points: [
        { h: "Cells and formulas", t: "A grid of **columns** (letters) and **rows** (numbers); each **cell** has an address such as C4. A cell holds a label, a number or a **formula**, which starts with = and recalculates when its inputs change." },
        { h: "Functions", t: "Built-in functions save typing: **=SUM(B2:B9)** adds a range, **=AVERAGE()** gives the mean, **=MAX()** and **=MIN()** the extremes, and **=IF(test, if true, if false)** picks between two results." },
        { h: "Relative and absolute", t: "A **relative** reference (B2) shifts when the formula is copied. An **absolute** one ($B$2) stays fixed. **Mixed** ones fix only the column ($B2) or only the row (B$2)." },
        { h: "Good model layout", t: "Keep **inputs** (prices, rates, volumes) in one labelled area and refer to them; never type numbers into formulas (**hard-coding**). Then one change to an input updates the whole model." },
        { h: "Analysing data", t: "**Sort** and **filter** lists, **pivot tables** to summarise by category, **charts** for trends, **conditional formatting** to highlight exceptions, and tools for **regression**, correlation and statistics." },
        { h: "What-if and goal seek", t: "**What-if (sensitivity) analysis** changes an input to see the effect on results. **Goal seek** works backwards: it finds the input that gives a target result, such as the volume for a set profit." },
        { h: "Uses in management accounting", t: "**Budgets** and cash forecasts, **costing** and cost cards, **variance** reports, **forecasting** with trends and regression, break-even and **decision** models, and performance reports and dashboards." },
        { h: "Risks and controls", t: "Formula and input **errors** are easy to miss, there is little **audit trail**, and files can be changed, lost or confused between **versions**. Controls: locked cells, passwords, back-ups, testing, review and version control." }
      ],
      visual: {
        kind: "compare", title: "What happens when a formula is copied",
        cols: ["Written as", "Copied one row down", "Copied one column right"],
        rows: [
          { h: "Relative", cells: ["=B2", "=B3", "=C2"] },
          { h: "Absolute", cells: ["=$B$2", "=$B$2", "=$B$2"] },
          { h: "Column fixed", cells: ["=$B2", "=$B3", "=$B2"] },
          { h: "Row fixed", cells: ["=B$2", "=B$2", "=C$2"] }
        ]
      },
      terms: [
        { t: "Cell reference", d: "The address of a cell, given by its column letter and row number, such as D7." },
        { t: "Absolute reference", d: "A reference with $ signs, such as $B$1, that does not change when the formula is copied." },
        { t: "Hard-coding", d: "Typing a number straight into a formula instead of referring to an input cell." },
        { t: "What-if analysis", d: "Changing one or more inputs in a model to see how the results change." },
        { t: "Goal seek", d: "A tool that finds the input value needed to reach a chosen result." },
        { t: "Pivot table", d: "A table that summarises a large data set by the categories the user chooses." },
        { t: "Conditional formatting", d: "Formatting, such as red text, applied automatically to cells that meet a set condition." }
      ],
      example: {
        scenario: "Linden Crafts builds a sales budget. Cell B1 holds the monthly growth rate, 5%. Cell B3 holds January sales of $40,000, and C3 to E3 are February to April.",
        steps: [
          "In C3 enter =B3*(1+$B$1): the growth rate is absolute, the previous month relative.",
          "February (C3) = 40,000 x 1.05 = $42,000.",
          "Copy C3 into D3 and E3: they become =C3*(1+$B$1) and =D3*(1+$B$1).",
          "March (D3) = 42,000 x 1.05 = $44,100.",
          "April (E3) = 44,100 x 1.05 = $46,305.",
          "What-if: change B1 to 4% and every month recalculates at once."
        ],
        answer: "April sales are budgeted at $46,305. Because the rate sits in one absolute input cell, a single change to B1 updates the whole budget."
      },
      traps: [
        { wrong: "A spreadsheet checks that its formulas are right.", right: "It calculates exactly what it is told; a wrong formula gives a wrong answer with no warning." },
        { wrong: "$B$1 moves when the formula is copied.", right: "The $ signs fix it; only references without a $ shift." },
        { wrong: "Typing the rate into each formula is fine.", right: "Hard-coded numbers must all be found and changed by hand; keep inputs in their own cells." },
        { wrong: "Goal seek and what-if analysis are the same.", right: "What-if changes an input to see the result; goal seek finds the input that gives a target result." },
        { wrong: "Spreadsheets suit any volume of shared data.", right: "Very large data sets that many users update at once belong in a database." }
      ],
      check: {
        q: "Which formula adds the values in cells A1 to A5?",
        options: ["=SUM(A1:A5)", "=AVERAGE(A1:A5)", "=MAX(A1:A5)"],
        answer: 0,
        why: "SUM adds every value in the range. AVERAGE gives their mean and MAX the largest value."
      }
    }
  },
  questions: [
    {
      id: "b4a-01", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "In Calder Tools' sales spreadsheet, cell B2 holds the units sold of a product and C2 its selling price. Which entry in D2 shows the product's revenue?",
      table: { caption: "Calder Tools: sales sheet", head: ["Row", "A", "B", "C", "D"], rows: [["1", "Product", "Units", "Price ($)", "Revenue ($)"], ["2", "Clamp", 200, 15, ""]] },
      options: ["=SUM(B2:C2)", "B2*C2", "=B2+C2", "=B2*C2"],
      answer: 3,
      wrong: { 0: "SUM adds units and price together; revenue is units multiplied by price.", 1: "Without the = sign the entry is treated as text, not a formula.", 2: "This adds units and price; revenue needs them multiplied." },
      why: "Revenue = units x price, and a formula must start with =, so D2 holds =B2*C2, giving 200 x $15 = $3,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-02", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Cell B1 of Ostler Ltd's price list holds the sales tax rate. Cell D3 holds the formula =C3*$B$1 to work out the tax on the item in row 3. The formula is copied into D4. What formula does D4 now contain?",
      options: ["=C3*$B$1", "=C4*$B$2", "=C4*$B$1", "=D4*$B$1"],
      answer: 2,
      wrong: { 0: "The relative reference C3 shifts down a row when copied down, so it becomes C4.", 1: "$B$1 is absolute, so it does not change to $B$2.", 3: "Copying down the same column moves the row, not the column, so C stays C." },
      why: "Copied one row down, the relative reference C3 becomes C4, while the absolute reference $B$1 stays fixed, giving =C4*$B$1.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-03", o: "b4a", type: "num", marks: 2, diff: 1,
      stem: "Cell B6 of Harbury Ltd's spreadsheet contains the formula =AVERAGE(B2:B5). What value does B6 show? Give your answer to the nearest $.",
      table: { caption: "Harbury Ltd: quarterly repair costs", head: ["Row", "A", "B"], rows: [["1", "Quarter", "Repairs ($)"], ["2", "Q1", 1200], ["3", "Q2", 1500], ["4", "Q3", 900], ["5", "Q4", 1400]] },
      answer: { value: 1250, dp: 0, unit: "$" },
      steps: [
        "AVERAGE gives the mean of the range B2:B5.",
        "Sum = 1,200 + 1,500 + 900 + 1,400 = 5,000.",
        "Mean = 5,000 ÷ 4 = $1,250."
      ],
      why: "AVERAGE adds the values in the range and divides by how many there are: $5,000 ÷ 4 = $1,250.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-04", o: "b4a", type: "match", marks: 2, diff: 3,
      stem: "Westcombe Ltd's variance report holds each cost's budget in column B and actual in column C. Column D contains =IF(C2>B2,\"Adverse\",\"Favourable\"), copied down. For each of these costs, which word does the formula display in column D (whatever the true direction of the variance)?",
      rows: [
        "Budget $5,000, actual $5,400",
        "Budget $3,000, actual $2,800",
        "Budget $1,000, actual $1,000"
      ],
      cols: ["Adverse", "Favourable"],
      answer: [0, 1, 1],
      why: "IF returns the first result when the test is true. Actual above budget gives Adverse. Actual below budget fails the test, giving Favourable. Actual equal to budget also fails the test (1,000 > 1,000 is false), so the formula displays Favourable even though the variance is nil: a weakness of a two-way IF.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-05", o: "b4a", type: "match", marks: 2, diff: 2,
      stem: "Nadia, a management accountant at Fernley Ltd, has four tasks. Match each to the spreadsheet tool that does it.",
      rows: [
        "List customers from the highest balance to the lowest",
        "Find the sales volume that gives a profit of exactly $50,000",
        "Show the monthly sales trend as a picture",
        "Show only the invoices over $10,000"
      ],
      cols: ["Goal seek", "Filter", "Chart", "Sort"],
      answer: [3, 0, 2, 1],
      why: "Goal seek finds the input that gives a target result. A filter hides rows that do not meet a condition. A line chart shows a trend. Sorting puts a list in order.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-06", o: "b4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of using a spreadsheet to prepare a budget?",
      options: [
        "Formulas are checked automatically for logical errors",
        "A change to one input updates every linked figure at once",
        "Data typed in is always accurate",
        "Many what-if scenarios can be tested quickly",
        "A full audit trail of every change is kept automatically"
      ],
      answer: [1, 3],
      wrong: { 0: "A spreadsheet calculates what it is told; it does not check whether a formula's logic is right.", 2: "Input errors are a common spreadsheet risk; the software cannot know a figure is wrong.", 4: "Spreadsheets keep little or no audit trail, which is one of their weaknesses." },
      why: "Because figures are linked by formulas, changing an input recalculates the whole budget at once, so managers can try many what-if scenarios quickly.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-07", o: "b4a", type: "mr", marks: 2, diff: 2,
      stem: "Kirkby Ltd's forecasting spreadsheet is used by several staff. Which TWO of the following would reduce the risk of errors in it?",
      options: [
        "Typing figures directly into formulas",
        "Saving each new version under the same file name",
        "Locking the cells that hold formulas",
        "Letting any member of staff edit the master file",
        "Keeping all inputs in one separate, labelled area"
      ],
      answer: [2, 4],
      wrong: { 0: "Hard-coded figures are hidden inside formulas and easily missed when they need to change.", 1: "Overwriting the same file name makes versions impossible to tell apart and loses earlier copies.", 3: "Open access raises the risk of unauthorised or accidental changes." },
      why: "Locked formula cells cannot be overwritten by mistake, and a separate input area means each assumption is entered once, in a visible place, and used everywhere by reference.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-08", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a common risk of using spreadsheets for management information?",
      options: ["Errors in formulas that the results do not reveal", "Recalculating every total by hand after a change", "Unauthorised changes to the file", "Loss of data when there are no back-ups"],
      answer: 1,
      wrong: { 0: "This is a real risk: a wrong formula still gives a plausible-looking number.", 2: "This is a real risk where files are not protected by passwords or locked cells.", 3: "This is a real risk: a damaged or deleted file without a back-up loses the work." },
      why: "Spreadsheets recalculate automatically when an input changes, so recalculating by hand is not needed. Hidden formula errors, unauthorised changes and data loss are the real risks.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-09", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Omar's cost budget at Dunford Ltd has 20 formulas such as =B4*1.03, each adding 3% inflation. The forecast inflation rate has now changed to 4%. What is the main weakness of the way the budget was built?",
      options: ["Each formula must be found and changed by hand, and one may be missed", "Spreadsheets cannot multiply by a percentage", "The formulas should use relative references only", "Formulas cannot be copied once they contain numbers"],
      answer: 0,
      wrong: { 1: "Multiplying by 1.03 works; the problem is where the rate is kept.", 2: "The problem is the hard-coded rate, not the type of reference; the fix is an absolute reference to one input cell.", 3: "Formulas with numbers in them can be copied; that is how the 20 copies arose." },
      why: "Hard-coding the rate means 20 separate edits, with a real risk of missing one. Putting the rate in one input cell, referred to absolutely, needs one change only.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-10", o: "b4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about spreadsheets true or false?",
      rows: [
        "A pivot table summarises a large data set by categories",
        "The reference $A$1 changes when the formula is copied",
        "A chart can be drawn directly from data in cells",
        "A spreadsheet confirms that each formula is logically correct"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Pivot tables and charts are standard spreadsheet tools for summarising and showing data. $ signs make $A$1 absolute, so it does not change when copied. A spreadsheet calculates what it is told and cannot judge whether the logic is right.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-11", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "For which of the following tasks at Holt Insurance would a spreadsheet be LEAST suitable?",
      options: ["Preparing next year's departmental budgets", "Holding millions of policy records that hundreds of staff update at the same time", "Producing a monthly variance report", "Forecasting cash flows under three scenarios"],
      answer: 1,
      wrong: { 0: "Budgets are a classic spreadsheet use: linked figures and quick changes.", 2: "Variance reports compare budget with actual figures, which spreadsheets do well.", 3: "Scenario forecasting is what-if analysis, a key strength of spreadsheets." },
      why: "Very large data sets that many users update at once need a database, with controls over access and changes. Budgets, variance reports and scenario forecasts suit spreadsheets.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-12", o: "b4a", type: "num", marks: 2, diff: 2,
      stem: "In Pryor Ltd's sales budget, cell B1 holds a monthly growth rate of 10% and B3 holds January sales. C3 contains =B3*(1+$B$1), and this formula is copied into D3 and E3. What value does E3 (April) show? Give your answer to the nearest $.",
      table: { caption: "Pryor Ltd: sales budget", head: ["Row", "A", "B", "C", "D", "E"], rows: [["1", "Growth rate", "10%", "", "", ""], ["2", "", "January", "February", "March", "April"], ["3", "Sales ($)", 20000, "=B3*(1+$B$1)", "", ""]] },
      answer: { value: 26620, dp: 0, unit: "$" },
      steps: [
        "Copied right, B3 becomes C3 and then D3; $B$1 stays fixed.",
        "February (C3) = 20,000 x 1.10 = 22,000.",
        "March (D3) = 22,000 x 1.10 = 24,200.",
        "April (E3) = 24,200 x 1.10 = $26,620."
      ],
      why: "Each month applies 10% growth to the month before, because the relative reference moves along the row while the absolute growth rate stays in B1: 20,000 x 1.1³ = $26,620.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-13", o: "b4a", type: "mc", marks: 2, diff: 3,
      stem: "Cell C5 of a costing sheet contains the formula =$B5*C$2. It is copied into cell D6. What formula does D6 contain?",
      options: ["=$B5*D$2", "=$C6*D$2", "=$B6*C$2", "=$B6*D$2"],
      answer: 3,
      wrong: { 0: "The row of $B5 is not fixed, so moving down one row makes it $B6.", 1: "The $ before B fixes the column, so it stays B.", 2: "The column of C$2 is not fixed, so moving one column right makes it D$2." },
      why: "The move is one column right and one row down. $B5 fixes the column, so only its row moves (to $B6); C$2 fixes the row, so only its column moves (to D$2).",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-14", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) Spreadsheets can calculate regression lines and correlation coefficients for forecasting. (2) A spreadsheet's output is reliable as long as its built-in arithmetic is correct. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false, and statement 1 is true.", 2: "Statement 2 is false: correct arithmetic on wrong inputs or wrong formulas still gives wrong output.", 3: "Statement 1 is true: spreadsheets have functions and tools for regression and correlation." },
      why: "Spreadsheets offer statistical functions for regression and correlation. But output is only as good as the inputs and the logic of the formulas: garbage in, garbage out.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-15", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "Selma changes the selling price in her profit model from $20 to $18 to see what happens to profit, then tries $22. Which word correctly completes this sentence? She is using the spreadsheet for ________ analysis.",
      options: ["time series", "what-if", "variance", "cluster"],
      answer: 1,
      wrong: { 0: "Time series analysis studies a figure's pattern over time, such as trend and seasonal variation.", 2: "Variance analysis compares actual results with a budget or standard.", 3: "Cluster is a sampling method, not a use of a spreadsheet model." },
      why: "Changing an input to see the effect on the results is what-if (sensitivity) analysis, one of the main uses of spreadsheet models in planning.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-16", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "The managers of Ellery Ltd want every cost variance over $5,000 in their monthly report to appear in red automatically. Which spreadsheet feature does this?",
      options: ["Goal seek", "Pivot table", "Conditional formatting", "Absolute referencing"],
      answer: 2,
      wrong: { 0: "Goal seek finds the input that reaches a target result; it does not format cells.", 1: "A pivot table summarises data by category; it does not highlight single values.", 3: "Absolute referencing fixes a cell reference when a formula is copied." },
      why: "Conditional formatting applies a format, such as red text, to any cell that meets a set condition, so exceptions stand out without manual checking.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-17", o: "b4a", type: "match", marks: 2, diff: 2,
      stem: "Callum, a new trainee at Pinfold Ltd, has written these notes about spreadsheets. Is each of his notes true or false?",
      rows: ["The reference $B$1 changes when its formula is copied to another cell","Copying =B2*C2 from D2 into D3 gives =B2*C2","A cell holding a formula shows the formula, not its result, on screen"],
      cols: ["True","False"],
      answer: [1,1,1],
      why: "All three are false. $B$1 is absolute and stays fixed; a relative formula copied one row down becomes =B3*C3; a cell shows the result, with the formula in the formula bar.",
      rev: ['solve', 'fact']
    }
  ]
};
