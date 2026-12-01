// ACCA Management Accounting (MA): the syllabus as this app teaches it, following ACCA's syllabus and study guide for
// September 2025 to August 2026, which ACCA's table of syllabus changes keeps unchanged for 2026/27 (checked
// 2026-11-21, UTC; Applied Knowledge exams are on demand, with a syllabus year of September to August). Area, subject
// area (part) and outcome codes (ref) are ACCA's; every outcome text is written in this app's own words (no ACCA
// text is copied: ACCA forbids reproducing its material). Several of ACCA's outcomes are taught as one where they
// belong together. Subject area C1 is long (24 outcomes), so it is three parts, along its own headings: C1(a)
// materials, C1(b) labour and C1(c) overheads.
// Ids (part id, outcome id) never change once live. An outcome outside the current syllabus keeps its id and content
// with off: true (never taught, asked or counted).
window.ACCA_MA = {
  meta: {
    paper: 'MA',
    // the same exam on ACCA's FIA route (FIA's name for it)
    fia: 'FMA',
    name: 'Management Accounting',
    // the exam window the content aims at
    syllabus: '2026-09/2027-08',
    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)
    counts: { questions: 1932, mtq: 35, cr: 0 },
    verified: true,
    // the parts that have a content file (acca/ma/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'c1a', 'c1b', 'c1c', 'c2', 'c3', 'c4', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'e1', 'e2', 'e3', 'f1', 'f2', 'f3', 'f4'],
    // The exam (ACCA's study guide, "Approach to examining the syllabus"): 120 minutes, 35 objective test questions
    // of 2 marks, 3 multi-task questions of 10 marks, one each on budgeting (D), standard costing (E) and performance
    // measurement (F); pass mark 50%. The exam gives a formulae sheet and present value, annuity and normal
    // distribution tables (acca/shared/formulae.js); a calculator is the candidate's own
    // (caseShare: 12 of the 35 Section A questions of ACCA's 2025 MA specimen open with a case of over 40 words; the mock draws the same share, acca/shared/engine.js)
    exam: { minutes: 120, passMark: 50, otq2: 35, otq1: 0, mtq: 3, mtqMarks: 10, mtqAreas: ['d', 'e', 'f'], caseShare: 0.34 }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'The nature, source and purpose of management information',
      parts: [
        { id: 'a1', code: 'A1', title: 'Accounting for management', outcomes: [
          { id: 'a1a', ref: 'A1(a), A1(b)', text: 'Explain what cost and management accounting do in an organisation, and how they differ from financial accounting.' },
          { id: 'a1b', ref: 'A1(c), A1(d)', text: 'Describe planning, decision-making and control, and tell strategic, tactical and operational planning apart.' },
          { id: 'a1c', ref: 'A1(e), A1(f)', text: 'Tell data from information, and list the qualities that make information useful.' },
          { id: 'a1d', ref: 'A1(g)', text: 'Explain the limits of management information as a guide to decisions.' }
        ] },
        { id: 'a2', code: 'A2', title: 'Sources of data', outcomes: [
          { id: 'a2a', ref: 'A2(a)', text: 'Describe the three main sources of data: machines and sensors, transactions, and people and social media.' },
          { id: 'a2b', ref: 'A2(b), A2(c)', text: 'Classify information as internal or external and primary or secondary, and explain the uses and limits of published and online data.' },
          { id: 'a2c', ref: 'A2(d)', text: 'Identify the costs of capturing data for management accounting.' }
        ] },
        { id: 'a3', code: 'A3', title: 'Cost classification', outcomes: [
          { id: 'a3a', ref: 'A3(a), A3(b), A3(c), A3(d)', text: 'Separate production costs (materials, labour, overheads) from non-production costs (administration, selling, distribution, finance), and explain why it matters when valuing inventory.' },
          { id: 'a3b', ref: 'A3(e)', text: 'Classify costs by function, as direct or indirect, and as fixed, variable, stepped fixed or semi-variable.' },
          { id: 'a3c', ref: 'A3(g)', text: 'Read graphs of how costs behave as activity changes.' },
          { id: 'a3d', ref: 'A3(f), A3(h)', text: 'Use codes to classify transactions, and explain cost objects, cost units and cost centres.' },
          { id: 'a3e', ref: 'A3(i), A3(j)', text: 'Tell cost, revenue, profit and investment centres apart, and what each manager needs to know.' }
        ] },
        { id: 'a4', code: 'A4', title: 'Presenting information', outcomes: [
          { id: 'a4a', ref: 'A4(a)', text: 'Prepare written reports of management information in a form that suits their purpose.' },
          { id: 'a4b', ref: 'A4(b), A4(c)', text: 'Present data in tables, bar charts, line graphs, pie charts and scatter graphs, and read what they show.' }
        ] }
      ]
    },
    {
      id: 'b', letter: 'B', title: 'Data analysis and statistical techniques',
      parts: [
        { id: 'b1', code: 'B1', title: 'Sampling methods', outcomes: [
          { id: 'b1a', ref: 'B1(a), B1(b)', text: 'Explain random, systematic, stratified, multistage, cluster and quota sampling, and choose one for a situation.' }
        ] },
        { id: 'b2', code: 'B2', title: 'Analytical techniques in budgeting and forecasting', outcomes: [
          { id: 'b2a', ref: 'B2(a)', text: 'Explain linear functions and their equation, y = a + bx.' },
          { id: 'b2b', ref: 'B2(b), B2(c)', text: 'Separate the fixed and variable parts of a cost with the high-low method, including stepped fixed costs and a change in the variable cost per unit, and weigh the method up.' },
          { id: 'b2c', ref: 'B2(d), B2(e)(i), B2(e)(ii)', text: 'Draw scatter diagrams and lines of best fit, and calculate and interpret the correlation coefficient and the coefficient of determination.' },
          { id: 'b2d', ref: 'B2(e)(iii), B2(f), B2(h)', text: 'Find a linear function by regression, forecast costs and revenues with it, and weigh the method up.' },
          { id: 'b2e', ref: 'B2(g)', text: 'Adjust past and forecast figures for changes in prices.' },
          { id: 'b2f', ref: 'B2(i), B2(m)', text: 'Explain the parts of a time series (trend, seasonal, cyclical and random), and weigh time series analysis up.' },
          { id: 'b2g', ref: 'B2(j), B2(k), B2(l)', text: 'Calculate moving averages and the trend, and forecast with additive and multiplicative seasonal variations.' },
          { id: 'b2h', ref: 'B2(n), B2(o)', text: 'Explain index numbers, and calculate simple and weighted indices, including Laspeyre and Paasche indices.' },
          { id: 'b2i', ref: 'B2(p)', text: 'Describe the product life cycle and why it matters in forecasting.' }
        ] },
        { id: 'b3', code: 'B3', title: 'Summarising and analysing data', outcomes: [
          { id: 'b3a', ref: 'B3(a), B3(b), B3(c)', text: 'Describe big data (its five characteristics and three types) and how organisations use big data and data analytics.' },
          { id: 'b3b', ref: 'B3(d), B3(e)', text: 'Classify data as categorical (nominal or ordinal) or numerical (discrete or continuous), and tell descriptive from inferential analysis.' },
          { id: 'b3c', ref: 'B3(f)', text: 'Calculate the mean, mode and median of ungrouped data and the mean of grouped data.' },
          { id: 'b3d', ref: 'B3(g)', text: 'Calculate the variance, standard deviation and coefficient of variation of grouped and ungrouped data.' },
          { id: 'b3e', ref: 'B3(h)', text: 'Calculate expected values and use them in decisions.' },
          { id: 'b3f', ref: 'B3(i), B3(j)', text: 'Explain the normal distribution and read its graphs and tables.' }
        ] },
        { id: 'b4', code: 'B4', title: 'Spreadsheets', outcomes: [
          { id: 'b4a', ref: 'B4(a), B4(b)', text: 'Explain what spreadsheets do and how they are used in data analysis and in cost and management accounting.' }
        ] }
      ]
    },
    {
      id: 'c', letter: 'C', title: 'Cost accounting techniques',
      parts: [
        { id: 'c1a', code: 'C1(a)', title: 'Accounting for materials', outcomes: [
          { id: 'c1a1', ref: 'C1(a)(i), C1(a)(ii)', text: 'Describe the systems for ordering, receiving and issuing materials, and the controls that keep physical and book inventory in line.' },
          { id: 'c1a2', ref: 'C1(a)(iii)', text: 'Interpret the entries and balances in the material inventory account.' },
          { id: 'c1a3', ref: 'C1(a)(iv)', text: 'Identify and calculate the costs of ordering and holding inventory, including buffer inventory.' },
          { id: 'c1a4', ref: 'C1(a)(v), C1(a)(vi)', text: 'Calculate the economic order quantity, with and without quantity discounts.' },
          { id: 'c1a5', ref: 'C1(a)(vii)', text: 'Calculate the economic batch quantity when inventory is made and used at the same time.' },
          { id: 'c1a6', ref: 'C1(a)(viii)', text: 'Set the reorder level and the other inventory control levels when demand in the lead time is constant.' },
          { id: 'c1a7', ref: 'C1(a)(ix)', text: 'Value material issues and closing inventory by FIFO, LIFO and the average cost.' },
          { id: 'c1a8', ref: 'C1(a)(x)', text: 'Explain just-in-time inventory management.' }
        ] },
        { id: 'c1b', code: 'C1(b)', title: 'Accounting for labour', outcomes: [
          { id: 'c1b1', ref: 'C1(b)(i), C1(b)(ii)', text: 'Calculate direct and indirect labour costs, and describe how time worked is recorded.' },
          { id: 'c1b2', ref: 'C1(b)(iii), C1(b)(vii)', text: 'Record labour costs in the journal and ledger, and interpret the labour account.' },
          { id: 'c1b3', ref: 'C1(b)(iv)', text: 'Describe time-based, piecework and incentive pay schemes.' },
          { id: 'c1b4', ref: 'C1(b)(v)', text: 'Calculate labour turnover and explain its costs and causes.' },
          { id: 'c1b5', ref: 'C1(b)(vi)', text: 'Calculate the labour efficiency, capacity and production volume ratios.' }
        ] },
        { id: 'c1c', code: 'C1(c)', title: 'Accounting for overheads', outcomes: [
          { id: 'c1c1', ref: 'C1(c)(i), C1(c)(ii)', text: 'Explain how direct and indirect expenses are treated, and the steps to a production overhead absorption rate.' },
          { id: 'c1c2', ref: 'C1(c)(iii)', text: 'Allocate and apportion production overheads to cost centres on a fair basis.' },
          { id: 'c1c3', ref: 'C1(c)(iv)', text: 'Reapportion service cost centre costs to production cost centres, including the reciprocal method.' },
          { id: 'c1c4', ref: 'C1(c)(v)', text: 'Choose and apply a basis for an overhead absorption rate.' },
          { id: 'c1c5', ref: 'C1(c)(vi)', text: 'Record production overheads incurred and absorbed in the journal and ledger.' },
          { id: 'c1c6', ref: 'C1(c)(vii)', text: 'Calculate and explain under- and over-absorbed overheads.' }
        ] },
        { id: 'c2', code: 'C2', title: 'Absorption and marginal costing', outcomes: [
          { id: 'c2a', ref: 'C2(a)', text: 'Explain contribution and use it.' },
          { id: 'c2b', ref: 'C2(b), C2(c)', text: 'Calculate profit under absorption and marginal costing, and show how each values inventory.' },
          { id: 'c2c', ref: 'C2(d)', text: 'Reconcile the profits under absorption and marginal costing.' },
          { id: 'c2d', ref: 'C2(e)', text: 'Weigh up absorption and marginal costing.' }
        ] },
        { id: 'c3', code: 'C3', title: 'Cost accounting methods', outcomes: [
          { id: 'c3a', ref: 'C3(a)(i), C3(a)(ii)', text: 'Describe job and batch costing and where each fits.' },
          { id: 'c3b', ref: 'C3(a)(iii), C3(a)(iv)', text: 'Prepare job and batch cost records, and work out the cost of a job or batch.' },
          { id: 'c3c', ref: 'C3(b)(i), C3(b)(ii)', text: 'Describe process costing and where it fits.' },
          { id: 'c3d', ref: 'C3(b)(iii)', text: 'Explain normal loss, abnormal loss and abnormal gain, and account for them in a process.' },
          { id: 'c3e', ref: 'C3(b)(iv), C3(b)(v)', text: 'Tell joint products from by-products, and value them at the point of separation.' },
          { id: 'c3f', ref: 'C3(b)(vi)', text: 'Decide whether further processing is worth it.' },
          { id: 'c3g', ref: 'C3(c)(i), C3(c)(ii)', text: 'Describe service organisations and where service costing fits.' },
          { id: 'c3h', ref: 'C3(c)(iii), C3(c)(iv)', text: 'Choose unit cost measures for a service, and analyse the costs of a simple service.' }
        ] },
        { id: 'c4', code: 'C4', title: 'Alternative cost accounting principles', outcomes: [
          { id: 'c4a', ref: 'C4(a), C4(b)', text: 'Explain activity-based costing, target costing and life-cycle costing, and how they differ from traditional costing (no calculations).' }
        ] }
      ]
    },
    {
      id: 'd', letter: 'D', title: 'Budgeting',
      parts: [
        { id: 'd1', code: 'D1', title: 'Nature and purpose of budgeting', outcomes: [
          { id: 'd1a', ref: 'D1(a), D1(b)', text: 'Explain why organisations budget, and the planning and control cycle.' },
          { id: 'd1b', ref: 'D1(c), D1(d)', text: 'Describe the procedures and stages of budgeting, including the part forecasts play.' }
        ] },
        { id: 'd2', code: 'D2', title: 'Budget preparation', outcomes: [
          { id: 'd2a', ref: 'D2(a)', text: 'Explain the principal budget factor and why a budget starts from it.' },
          { id: 'd2b', ref: 'D2(b), D2(c)', text: 'Prepare sales and functional budgets: production, materials usage and purchases, labour and overheads.' },
          { id: 'd2c', ref: 'D2(d)', text: 'Prepare cash budgets.' },
          { id: 'd2d', ref: 'D2(e)', text: 'Prepare a master budget: a budgeted statement of profit or loss and statement of financial position.' },
          { id: 'd2e', ref: 'D2(f)', text: 'Explain and use what-if analysis and scenario planning.' },
          { id: 'd2f', ref: 'D2(g), D2(h)', text: 'Describe how the economy and sustainability affect the costs and revenues in a budget.' }
        ] },
        { id: 'd3', code: 'D3', title: 'Flexible budgets', outcomes: [
          { id: 'd3a', ref: 'D3(a), D3(b), D3(c)', text: 'Explain fixed and flexible budgets in control, and when each fits.' },
          { id: 'd3b', ref: 'D3(d)', text: 'Flex a budget to a given level of activity.' }
        ] },
        { id: 'd4', code: 'D4', title: 'Asset budgeting and investment appraisal', outcomes: [
          { id: 'd4a', ref: 'D4(a), D4(b), D4(c)', text: 'Explain investment planning, tell asset items from expense items, and describe how an asset expenditure budget is prepared.' },
          { id: 'd4b', ref: 'D4(d)', text: 'Calculate simple and compound interest, and convert between nominal and effective rates.' },
          { id: 'd4c', ref: 'D4(e), D4(i)', text: 'Compound and discount sums, and value annuities and perpetuities.' },
          { id: 'd4d', ref: 'D4(f), D4(g)', text: 'Explain why investment appraisal uses cash flows, not profit, and identify the relevant cash flows of a project.' },
          { id: 'd4e', ref: 'D4(h), D4(j), D4(k)', text: 'Calculate and interpret the net present value of a project.' },
          { id: 'd4f', ref: 'D4(h), D4(j), D4(k)', text: 'Calculate and interpret the internal rate of return of a project.' },
          { id: 'd4g', ref: 'D4(j), D4(k)', text: 'Calculate and interpret the payback period, simple and discounted.' }
        ] },
        { id: 'd5', code: 'D5', title: 'Budgetary control and reporting', outcomes: [
          { id: 'd5a', ref: 'D5(a)', text: 'Calculate simple variances against the fixed budget and the flexed budget.' },
          { id: 'd5b', ref: 'D5(b), D5(c)', text: 'Judge which variances matter, and what action would remove them.' },
          { id: 'd5c', ref: 'D5(d), D5(e)', text: 'Explain responsibility accounting, and controllable and uncontrollable costs.' },
          { id: 'd5d', ref: 'D5(f)', text: 'Prepare control reports for managers, with the action they should take.' }
        ] },
        { id: 'd6', code: 'D6', title: 'Behavioural aspects of budgeting', outcomes: [
          { id: 'd6a', ref: 'D6(a), D6(b), D6(c)', text: 'Explain how budgets and targets affect motivation.' },
          { id: 'd6b', ref: 'D6(d)', text: 'Discuss incentive schemes for managers.' },
          { id: 'd6c', ref: 'D6(e), D6(f)', text: 'Compare participative (bottom-up) and imposed (top-down) budgeting.' }
        ] }
      ]
    },
    {
      id: 'e', letter: 'E', title: 'Standard costing',
      parts: [
        { id: 'e1', code: 'E1', title: 'Standard costing system', outcomes: [
          { id: 'e1a', ref: 'E1(a), E1(b)', text: 'Explain the purpose and principles of standard costing, and how a standard cost differs from a marginal or absorption cost.' },
          { id: 'e1b', ref: 'E1(c)', text: 'Set the standard cost of a unit under absorption and marginal costing.' }
        ] },
        { id: 'e2', code: 'E2', title: 'Variance calculations and analysis', outcomes: [
          { id: 'e2a', ref: 'E2(a)', text: 'Calculate the sales price and sales volume variances.' },
          { id: 'e2b', ref: 'E2(b)', text: 'Calculate the materials total, price and usage variances.' },
          { id: 'e2c', ref: 'E2(c)', text: 'Calculate the labour total, rate and efficiency variances.' },
          { id: 'e2d', ref: 'E2(d)', text: 'Calculate the variable overhead total, expenditure and efficiency variances.' },
          { id: 'e2e', ref: 'E2(e)', text: 'Calculate the fixed overhead total and expenditure variances, and the volume, capacity and efficiency variances where they apply.' },
          { id: 'e2f', ref: 'E2(f), E2(h)', text: 'Interpret variances, and explain how one variance can lead to another.' },
          { id: 'e2g', ref: 'E2(g)', text: 'Decide when a variance is worth investigating, its likely causes and the action to take.' },
          { id: 'e2h', ref: 'E2(i)', text: 'Work back to actual or standard figures from given variances.' }
        ] },
        { id: 'e3', code: 'E3', title: 'Reconciling budgeted and actual profit', outcomes: [
          { id: 'e3a', ref: 'E3(a)', text: 'Reconcile budgeted and actual profit under standard absorption costing.' },
          { id: 'e3b', ref: 'E3(b)', text: 'Reconcile budgeted and actual profit or contribution under standard marginal costing.' }
        ] }
      ]
    },
    {
      id: 'f', letter: 'F', title: 'Performance measurement',
      parts: [
        { id: 'f1', code: 'F1', title: 'Performance measurement: overview', outcomes: [
          { id: 'f1a', ref: 'F1(a), F1(b)', text: 'Explain the part mission statements and strategic, tactical and operational objectives play in measuring performance.' },
          { id: 'f1b', ref: 'F1(c), F1(d), F1(e)', text: 'Explain how economic and market conditions, government regulation and sustainability affect performance measurement.' }
        ] },
        { id: 'f2', code: 'F2', title: 'Performance measurement: application', outcomes: [
          { id: 'f2a', ref: 'F2(a)', text: 'Calculate and discuss measures of profitability and liquidity.' },
          { id: 'f2b', ref: 'F2(a)', text: 'Calculate and discuss measures of efficiency and gearing, and non-financial measures.' },
          { id: 'f2c', ref: 'F2(b)(i), F2(b)(ii)', text: 'Describe the balanced scorecard, its four perspectives and their measures, and weigh it up.' },
          { id: 'f2d', ref: 'F2(b)(iii), F2(b)(iv)', text: 'Explain critical success factors and key performance indicators, and set them for a situation.' },
          { id: 'f2e', ref: 'F2(c)(i), F2(c)(ii), F2(c)(iii)', text: 'Explain economy, efficiency and effectiveness, and set measures of each for a situation.' },
          { id: 'f2f', ref: 'F2(c)(iv), F2(c)(v)', text: 'Calculate and explain the efficiency, capacity and activity ratios.' },
          { id: 'f2g', ref: 'F2(d)(i), F2(d)(ii)', text: 'Measure how well resources are used in service and manufacturing businesses.' },
          { id: 'f2h', ref: 'F2(e)(i), F2(e)(ii)', text: 'Calculate return on investment and residual income, and weigh them up.' },
          { id: 'f2i', ref: 'F2(f)(i), F2(f)(ii), F2(f)(iii)', text: 'Describe performance and quality measures in service and manufacturing businesses, and total quality management.' }
        ] },
        { id: 'f3', code: 'F3', title: 'Cost reduction and value enhancement', outcomes: [
          { id: 'f3a', ref: 'F3(a), F3(b)', text: 'Compare cost control with cost reduction, and judge methods of reducing costs.' },
          { id: 'f3b', ref: 'F3(c)', text: 'Describe and judge value analysis.' }
        ] },
        { id: 'f4', code: 'F4', title: 'Monitoring performance and reporting', outcomes: [
          { id: 'f4a', ref: 'F4(a), F4(b)', text: 'Explain why non-financial measures matter, and how short-term and long-term performance relate.' },
          { id: 'f4b', ref: 'F4(c), F4(d)', text: 'Measure performance in service businesses, not-for-profit organisations and the public sector.' },
          { id: 'f4c', ref: 'F4(e)', text: 'Assess the performance of managers, and the practical problems in doing so.' },
          { id: 'f4d', ref: 'F4(f)', text: 'Explain the role of benchmarking in measuring performance.' },
          { id: 'f4e', ref: 'F4(g)', text: 'Write reports that show managers where to look and what to improve.' }
        ] }
      ]
    }
  ]
};
// Every part's storage key: acca-ma-<part>-v1 (e.g. acca-ma-a1-v1)
window.ACCA_MA.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-ma-' + p.id + '-v1'; }));
