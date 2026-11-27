// ACCA Performance Management (PM): the syllabus as this app teaches it, following ACCA's syllabus and study guide for
// September 2026 to June 2027 (downloaded from ACCA's site 2026-11-24, UTC; PM is an Applied Skills paper sat as a
// computer-based exam in the March, June, September and December sessions). Its changes from the year before are
// small: A3(d) (the kinds of data analytics) and E2(a), E2(d) (transfer pricing) are new, and A3(c), B5(b) and E2(b)
// are reworded. Area, subject area (part) and outcome codes (ref) are ACCA's; every outcome text is written in this
// app's own words (no ACCA text is copied: ACCA forbids reproducing its material). Several of ACCA's outcomes are
// taught as one where they belong together. ACCA's list under D3 runs (a) to (d), then (f), with no (e); the refs keep
// ACCA's numbering. Area F (employability and technology skills: working the exam software) is not taught: it has no
// subject matter of its own, like the same area in AA, FA, FR, LW and MA. No subject area is split: the longest (D1,
// with 11 outcomes, and E1, with 9) fit in 8 app outcomes or fewer.
// Ids (part id, outcome id) never change once live. An outcome outside the current syllabus keeps its id and content
// with off: true (never taught, asked or counted).
window.ACCA_PM = {
  meta: {
    paper: 'PM',
    name: 'Performance Management',
    // the exam window the content aims at
    syllabus: '2026-09/2027-06',
    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)
    counts: { questions: 1696, mtq: 35, cr: 20 },
    verified: true,
    // the parts that have a content file (acca/pm/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'b4', 'b5', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'e1', 'e2', 'e3'],
    // The exam (ACCA's study guide, section 7 "Approach to examining the syllabus", and section 9): a three-hour
    // computer-based exam for 100 marks, all questions compulsory, with 10 extra minutes before the start to read the
    // instructions; Section A has 15 objective test questions of 2 marks; Section B has 3 objective test cases, each a
    // scenario with 5 objective test questions of 2 marks (10 marks a case); Sections A and B may come from any area;
    // Section C has 2 constructed-response questions of 20 marks: one from performance measurement and control (area
    // E), the other from decision-making techniques and/or budgeting and control (areas C and D), and either may also
    // ask about management information systems and data analytics (area A) or environmental and sustainability
    // accounting (B5); pass mark 50%. The mock draws one Section C question from each entry of crAreas: one from E,
    // one from C or D ('cd').
    // The exam gives a formulae sheet (study guide, section 7; its content as on ACCA's PM mock exams): regression
    // analysis (y = a + bx, with the formulae for a, b and the correlation coefficient r), the learning curve
    // (Y = ax^b, b = log LR / log 2, Y the cumulative average time per unit for x units, a the time for the first unit,
    // LR the learning rate as a decimal) and the demand curve (P = a - bQ, b = change in price / change in quantity,
    // a = the price when Q = 0, MR = a - 2bQ). No tables (no present value, annuity or normal distribution tables);
    // a calculator is the candidate's own
    // (caseShare: 9 of the 15 Section A questions of ACCA's PM specimen open with a case of over 40 words; the mock draws the same share, acca/shared/engine.js)
    exam: { minutes: 180, passMark: 50, otq2: 15, otq1: 0, mtq: 3, mtqMarks: 10, cr: 2, crMarks: 20, crAreas: ['e', 'cd'], mtqTaskMarks: 2, caseShare: 0.6 }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'Management information systems and data analytics',
      parts: [
        { id: 'a1', code: 'A1', title: 'Management information systems', outcomes: [
          { id: 'a1a', ref: 'A1(a)', text: 'Explain what information systems do for an organisation.' },
          { id: 'a1b', ref: 'A1(b)', text: 'Weigh up what an information system costs against the benefits it brings.' },
          { id: 'a1c', ref: 'A1(c)', text: 'Explain how the internet, an intranet, wireless technology and networks are used in a business.' },
          { id: 'a1d', ref: 'A1(d)', text: 'Identify the information management accountants need, and the kinds of system that serve strategic planning, management control and operational control and decisions.' },
          { id: 'a1e', ref: 'A1(e)', text: 'Describe transaction processing, management information, executive information, enterprise resource planning and customer relationship management systems, and what sets each apart.' }
        ] },
        { id: 'a2', code: 'A2', title: 'Using and controlling information', outcomes: [
          { id: 'a2a', ref: 'A2(a)', text: 'Show how the main sources of management information can be used to control a business.' },
          { id: 'a2b', ref: 'A2(b)', text: 'Discuss the controls needed when information is produced and passed around inside an organisation.' },
          { id: 'a2c', ref: 'A2(c)', text: 'Discuss the controls and procedures that keep highly confidential internal information secure.' },
          { id: 'a2d', ref: 'A2(d)', text: 'Explain why presenting management information visually matters, and what good data visualisation does.' }
        ] },
        { id: 'a3', code: 'A3', title: 'Big data and data analytics', outcomes: [
          { id: 'a3a', ref: 'A3(a)', text: 'Describe the five Vs of big data: volume, velocity, variety, veracity and value.' },
          { id: 'a3b', ref: 'A3(b)', text: 'Explain the big data pyramid, from data to information, knowledge and wisdom, and what it is for.' },
          { id: 'a3c', ref: 'A3(c)', text: 'Explain how big data, data mining and data analytics are used and what a business gains from them.' },
          { id: 'a3d', ref: 'A3(d)', text: 'Tell descriptive, diagnostic, predictive and prescriptive analytics apart.' },
          { id: 'a3e', ref: 'A3(e)', text: 'Discuss the challenges and risks of bringing in and using big data and data analytics.' }
        ] }
      ]
    },
    {
      id: 'b', letter: 'B', title: 'Specialist cost and management accounting techniques',
      parts: [
        { id: 'b1', code: 'B1', title: 'Activity-based costing', outcomes: [
          { id: 'b1a', ref: 'B1(a)', text: 'Choose suitable cost drivers for activity-based costing.' },
          { id: 'b1b', ref: 'B1(b)', text: 'Calculate a cost per driver and a cost per unit with activity-based costing.' },
          { id: 'b1c', ref: 'B1(c)', text: 'Compare activity-based costing with absorbing overheads on units, labour hours or machine hours.' }
        ] },
        { id: 'b2', code: 'B2', title: 'Target costing', outcomes: [
          { id: 'b2a', ref: 'B2(a)', text: 'Work out a target cost for a product or a service.' },
          { id: 'b2b', ref: 'B2(b)', text: 'Explain why target costing is harder to use in service businesses.' },
          { id: 'b2c', ref: 'B2(c)', text: 'Suggest ways to close a target cost gap.' }
        ] },
        { id: 'b3', code: 'B3', title: 'Life-cycle costing', outcomes: [
          { id: 'b3a', ref: 'B3(a)', text: 'Identify the costs that arise at each stage of a product’s life cycle.' },
          { id: 'b3b', ref: 'B3(b)', text: 'Calculate a life-cycle cost or profit for a product or a service.' },
          { id: 'b3c', ref: 'B3(c)', text: 'Identify what a business gains from life-cycle costing.' }
        ] },
        { id: 'b4', code: 'B4', title: 'Throughput accounting', outcomes: [
          { id: 'b4a', ref: 'B4(a)', text: 'Explain and apply the theory of constraints.' },
          { id: 'b4b', ref: 'B4(b)', text: 'Calculate a throughput accounting ratio and explain what it shows.' },
          { id: 'b4c', ref: 'B4(c)', text: 'Suggest ways to raise a throughput accounting ratio.' },
          { id: 'b4d', ref: 'B4(d)', text: 'Use throughput accounting to rank products and plan production when a bottleneck limits output.' }
        ] },
        { id: 'b5', code: 'B5', title: 'Environmental and sustainability accounting', outcomes: [
          { id: 'b5a', ref: 'B5(a)', text: 'Discuss the problems organisations meet in managing environmental costs.' },
          { id: 'b5b', ref: 'B5(b)', text: 'Describe the techniques of environmental management accounting: life-cycle costing, input-output analysis, flow cost accounting and activity-based costing.' },
          { id: 'b5c', ref: 'B5(c)', text: 'Discuss the problems organisations meet in accounting for environmental and sustainability factors.' },
          { id: 'b5d', ref: 'B5(d)', text: 'Discuss how the management accountant helps a business develop sustainable practices.' }
        ] }
      ]
    },
    {
      id: 'c', letter: 'C', title: 'Decision-making techniques',
      parts: [
        { id: 'c1', code: 'C1', title: 'Relevant costs', outcomes: [
          { id: 'c1a', ref: 'C1(a)', text: 'Explain what makes a cost relevant to a decision.' },
          { id: 'c1b', ref: 'C1(b)', text: 'Identify and calculate the relevant costs of a decision from the data given.' },
          { id: 'c1c', ref: 'C1(c)', text: 'Explain opportunity cost and include it in a decision.' }
        ] },
        { id: 'c2', code: 'C2', title: 'Cost-volume-profit analysis', outcomes: [
          { id: 'c2a', ref: 'C2(a)', text: 'Explain what cost-volume-profit analysis is and the assumptions behind it.' },
          { id: 'c2b', ref: 'C2(b)', text: 'Calculate the break-even point and the margin of safety and explain what they mean.' },
          { id: 'c2c', ref: 'C2(c)', text: 'Calculate the contribution to sales ratio for one product or a mix, and use it.' },
          { id: 'c2d', ref: 'C2(d)', text: 'Calculate the sales volume or revenue needed for a target profit, for one product or a mix.' },
          { id: 'c2e', ref: 'C2(e)', text: 'Read break-even charts and profit-volume charts, including those for several products.' },
          { id: 'c2f', ref: 'C2(f)', text: 'Discuss the limits of cost-volume-profit analysis for planning and decisions.' }
        ] },
        { id: 'c3', code: 'C3', title: 'Limiting factors', outcomes: [
          { id: 'c3a', ref: 'C3(a)', text: 'Identify the limiting factor when resources are scarce and choose the right technique.' },
          { id: 'c3b', ref: 'C3(b)', text: 'Find the best production plan when one resource limits output, including when some items can be bought in.' },
          { id: 'c3c', ref: 'C3(c)', text: 'Set up and solve a problem with several scarce resources by linear programming, with a graph or with simultaneous equations.' },
          { id: 'c3d', ref: 'C3(d)', text: 'Calculate the shadow price of a scarce resource and explain what it means for decisions and performance management.' },
          { id: 'c3e', ref: 'C3(e)', text: 'Calculate slack and explain what it means for decisions and performance management.' }
        ] },
        { id: 'c4', code: 'C4', title: 'Pricing decisions', outcomes: [
          { id: 'c4a', ref: 'C4(a)', text: 'Explain the factors that influence the price of a product or a service.' },
          { id: 'c4b', ref: 'C4(b)', text: 'Calculate price elasticity of demand and explain what it shows.' },
          { id: 'c4c', ref: 'C4(c)', text: 'Work out and use a straight-line demand equation, and an equation for total cost, including volume discounts.' },
          { id: 'c4d', ref: 'C4(d), C4(f)', text: 'Find the price and quantity that maximise profit, where marginal cost equals marginal revenue, from a table or with algebra.' },
          { id: 'c4e', ref: 'C4(e)', text: 'Evaluate a decision to make and sell more, from the extra costs and revenues and other factors.' },
          { id: 'c4f', ref: 'C4(g)', text: 'Explain the pricing strategies: cost-plus in all its forms, skimming, penetration, complementary products, product lines, volume discounts, price discrimination and relevant cost pricing.' },
          { id: 'c4g', ref: 'C4(h)', text: 'Calculate a price with cost-plus or relevant cost pricing.' }
        ] },
        { id: 'c5', code: 'C5', title: 'Make-or-buy and short-term decisions', outcomes: [
          { id: 'c5a', ref: 'C5(a)', text: 'Explain the issues in deciding whether to make or buy, and whether to outsource.' },
          { id: 'c5b', ref: 'C5(b)', text: 'Calculate and compare the cost of making an item with the cost of buying it in.' },
          { id: 'c5c', ref: 'C5(c)', text: 'Compare doing a task in-house with outsourcing it, on cost and on other issues.' },
          { id: 'c5d', ref: 'C5(d)', text: 'Use relevant costs to decide on a shutdown, a one-off contract or processing joint products further.' }
        ] },
        { id: 'c6', code: 'C6', title: 'Risk and uncertainty in decisions', outcomes: [
          { id: 'c6a', ref: 'C6(a)', text: 'Suggest research, such as focus groups and market research, that reduces uncertainty.' },
          { id: 'c6b', ref: 'C6(b), C6(c)', text: 'Explain simulation, expected values and sensitivity analysis, and use expected values and sensitivity in decisions.' },
          { id: 'c6c', ref: 'C6(d)', text: 'Build a profit table and decide with the maximax, maximin and minimax regret rules.' },
          { id: 'c6d', ref: 'C6(e)', text: 'Read a decision tree and use one to solve a decision in several stages.' },
          { id: 'c6e', ref: 'C6(f)', text: 'Calculate the value of perfect and of imperfect information.' }
        ] }
      ]
    },
    {
      id: 'd', letter: 'D', title: 'Budgeting and control',
      parts: [
        { id: 'd1', code: 'D1', title: 'Budgetary systems and types of budget', outcomes: [
          { id: 'd1a', ref: 'D1(a), D1(c)', text: 'Explain where budgets sit in the performance hierarchy, and the information budgets use and where it comes from.' },
          { id: 'd1b', ref: 'D1(b)', text: 'Choose and explain a suitable budgeting system: top-down, bottom-up, rolling, zero-based, activity-based, incremental or feed-forward control.' },
          { id: 'd1c', ref: 'D1(d)', text: 'Explain the uses and problems of each type of budget: fixed, flexible, zero-based, activity-based, incremental, rolling, top-down, bottom-up, master and functional.' },
          { id: 'd1d', ref: 'D1(e)', text: 'Prepare flexed, incremental, rolling and activity-based budgets.' },
          { id: 'd1e', ref: 'D1(f)', text: 'Explain the beyond budgeting model and what a business gains and faces in adopting it.' },
          { id: 'd1f', ref: 'D1(g), D1(h)', text: 'Discuss how hard to make a budget target, and the gains and difficulties of letting staff take part in setting targets.' },
          { id: 'd1g', ref: 'D1(i), D1(j)', text: 'Explain why changing a budgeting system is difficult, and how budgeting can cope with an uncertain, changing environment.' },
          { id: 'd1h', ref: 'D1(k)', text: 'Discuss the ethical and sustainability questions in setting budgets.' }
        ] },
        { id: 'd2', code: 'D2', title: 'Forecasting techniques and learning curves', outcomes: [
          { id: 'd2a', ref: 'D2(a)', text: 'Split total costs into fixed and variable parts with the high-low method.' },
          { id: 'd2b', ref: 'D2(b)', text: 'Explain and use correlation, regression and time series in forecasting.' },
          { id: 'd2c', ref: 'D2(c)', text: 'Estimate a learning rate and the effect of learning.' },
          { id: 'd2d', ref: 'D2(d)', text: 'Use the learning curve in a budget, including when learning stops and work reaches a steady state.' },
          { id: 'd2e', ref: 'D2(e)', text: 'Discuss the strengths and limits of correlation, regression and time series, and the doubts about the learning curve model.' }
        ] },
        { id: 'd3', code: 'D3', title: 'Standard costing', outcomes: [
          { id: 'd3a', ref: 'D3(a)', text: 'Explain what standard costs are used for.' },
          { id: 'd3b', ref: 'D3(b)', text: 'Outline how standard costs are set and the kinds of standard that can be used.' },
          { id: 'd3c', ref: 'D3(c)', text: 'Explain and show why budgets are flexed before performance is judged.' },
          { id: 'd3d', ref: 'D3(d)', text: 'Explain controllability and apply it in a performance management system.' },
          { id: 'd3e', ref: 'D3(f)', text: 'Discuss the behavioural problems of using standard costs when the business environment changes fast.' }
        ] },
        { id: 'd4', code: 'D4', title: 'Material mix and yield variances', outcomes: [
          { id: 'd4a', ref: 'D4(a)', text: 'Calculate material mix and yield variances, and identify and explain their causes.' },
          { id: 'd4b', ref: 'D4(b)', text: 'Explain the wider effects of changing a material mix, on cost, quality and performance measurement.' },
          { id: 'd4c', ref: 'D4(c)', text: 'Explain how the material usage variance is made up of the mix and yield variances.' },
          { id: 'd4d', ref: 'D4(d)', text: 'Suggest and justify other ways of controlling production processes.' }
        ] },
        { id: 'd5', code: 'D5', title: 'Sales mix and quantity variances', outcomes: [
          { id: 'd5a', ref: 'D5(a)', text: 'Calculate sales mix and quantity variances, and identify and explain their causes.' },
          { id: 'd5b', ref: 'D5(b)', text: 'Explain how the sales volume variance is made up of the mix and quantity variances.' }
        ] },
        { id: 'd6', code: 'D6', title: 'Planning and operational variances', outcomes: [
          { id: 'd6a', ref: 'D6(a)', text: 'Calculate a revised budget.' },
          { id: 'd6b', ref: 'D6(b)', text: 'Identify which reasons can and cannot justify revising an original budget.' },
          { id: 'd6c', ref: 'D6(c)', text: 'Calculate planning and operational variances for sales (including market size and share), materials and labour (including the learning curve), and explain their causes.' },
          { id: 'd6d', ref: 'D6(d)', text: 'Discuss how budget revisions can be used to manipulate results.' }
        ] },
        { id: 'd7', code: 'D7', title: 'Using variances to judge performance', outcomes: [
          { id: 'd7a', ref: 'D7(a)', text: 'Analyse and evaluate past performance from the results of variance analysis.' },
          { id: 'd7b', ref: 'D7(b)', text: 'Use variance analysis to show how future performance can be improved.' },
          { id: 'd7c', ref: 'D7(c)', text: 'Identify the factors that influence how people behave.' },
          { id: 'd7d', ref: 'D7(d)', text: 'Discuss how variances affect staff motivation and what staff do.' },
          { id: 'd7e', ref: 'D7(e)', text: 'Describe why some variances do harm in a modern business using just-in-time and total quality management.' }
        ] }
      ]
    },
    {
      id: 'e', letter: 'E', title: 'Performance measurement and control',
      parts: [
        { id: 'e1', code: 'E1', title: 'Measuring performance in any organisation', outcomes: [
          { id: 'e1a', ref: 'E1(a)', text: 'Describe, calculate and interpret financial performance indicators of profitability, liquidity, efficiency and gearing.' },
          { id: 'e1b', ref: 'E1(b)', text: 'Describe, calculate and interpret non-financial performance indicators.' },
          { id: 'e1c', ref: 'E1(c)', text: 'Analyse past performance and suggest how financial and non-financial performance could improve.' },
          { id: 'e1d', ref: 'E1(d), E1(e)', text: 'Explain why short-termism and the manipulation of results happen and the harm they do, including putting short-term gain before long-term sustainability.' },
          { id: 'e1e', ref: 'E1(f)', text: 'Explain and use the balanced scorecard and Fitzgerald and Moon’s building block model.' },
          { id: 'e1f', ref: 'E1(g)', text: 'Discuss why targets are hard to set where results are qualitative.' },
          { id: 'e1g', ref: 'E1(h), E1(i)', text: 'Explain why performance must be judged in the light of outside factors (stakeholders, the market, competitors) and sustainability, and interpret it that way.' }
        ] },
        { id: 'e2', code: 'E2', title: 'Divisional performance and transfer pricing', outcomes: [
          { id: 'e2a', ref: 'E2(a)', text: 'Describe what a transfer pricing system sets out to achieve.' },
          { id: 'e2b', ref: 'E2(b)', text: 'Explain and show how a transfer price is set on variable, full or standard cost, and how an outside market for the item changes it.' },
          { id: 'e2c', ref: 'E2(c)', text: 'Explain how transfer prices can distort the way divisions are judged and the decisions they make.' },
          { id: 'e2d', ref: 'E2(d)', text: 'Describe what must be weighed in setting transfer prices across countries.' },
          { id: 'e2e', ref: 'E2(e)', text: 'Explain and calculate return on investment and residual income, and discuss their weaknesses.' },
          { id: 'e2f', ref: 'E2(f)', text: 'Compare the performance of divisions and recognise the problems in doing so.' }
        ] },
        { id: 'e3', code: 'E3', title: 'Not-for-profit and public sector performance', outcomes: [
          { id: 'e3a', ref: 'E3(a)', text: 'Comment on the problems of objectives that cannot be measured in numbers.' },
          { id: 'e3b', ref: 'E3(b)', text: 'Comment on the problems of having many objectives in not-for-profit and public sector bodies.' },
          { id: 'e3c', ref: 'E3(c)', text: 'Explain how the performance of not-for-profit and public sector bodies can be measured.' },
          { id: 'e3d', ref: 'E3(d)', text: 'Explain value for money as a public sector aim and how economy, efficiency and effectiveness achieve it.' }
        ] }
      ]
    }
  ]
};
// Every part's storage key: acca-pm-<part>-v1 (e.g. acca-pm-a1-v1)
window.ACCA_PM.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-pm-' + p.id + '-v1'; }));
