// ACCA AA part B4: Understanding the client. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).b4 = {
  lessons: {
    b4a: {
      cap: "Knowing the business",
      tldr: "Before judging risk, the auditor learns the entity, its industry, how it measures success and the reporting rules it applies.",
      icon: "building",
      points: [
        { h: "Why understand", t: "ISA 315 requires an understanding of the entity and its environment so the auditor can **identify and assess risks** of material misstatement and **design further procedures** that respond to them." },
        { h: "The entity itself", t: "Its **organisational structure**, **ownership and governance** (which point to related parties), and its **business model**, including how it uses **IT**." },
        { h: "Outside factors", t: "The **industry** (competition, seasons, technology), **regulation** (licences, product rules, tax) and **other external factors** such as interest rates, exchange rates and the economy." },
        { h: "How success is measured", t: "The **measures** management and others use to judge performance: targets, KPIs, budgets. Pressure to meet them can lead to **misstatement**." },
        { h: "Reporting framework", t: "The **applicable financial reporting framework** (such as IFRS), the entity's **accounting policies** and the **reasons for any changes**, and how the inherent risk factors affect each area." },
        { h: "Risk assessment procedures", t: "Three kinds: **inquiries** of management and others in the entity (including internal audit and staff outside finance), **analytical procedures**, and **observation and inspection**." },
        { h: "Sources", t: "The **prior year file** and permanent file, **board minutes**, **management accounts**, **budgets**, the client's **website** and reports, **trade press** and industry data, and a **tour** of the premises." },
        { h: "Team discussion", t: "The engagement partner and key team members **discuss** how the financial statements could be materially misstated, including by **fraud**. The understanding is **updated** throughout the audit." }
      ],
      visual: {
        kind: "forces", title: "What the auditor must understand",
        centre: { h: "The entity", t: "Structure, ownership, governance and business model" },
        around: [
          { h: "Industry and regulation", t: "Competition, laws, licences, the economy" },
          { h: "Reporting framework", t: "IFRS, accounting policies and changes" },
          { h: "Performance measures", t: "Targets and KPIs that create pressure" },
          { h: "Internal control", t: "The system the entity runs (taught in area C)" }
        ]
      },
      terms: [
        { t: "Risk assessment procedures", d: "Procedures to understand the entity and its environment and to identify and assess risks of material misstatement." },
        { t: "Applicable financial reporting framework", d: "The set of rules, such as IFRS, that management adopts to prepare the financial statements." },
        { t: "Business model", d: "How an entity makes money: what it sells, to whom, and how its operations and systems support it." },
        { t: "Permanent audit file", d: "Working papers of lasting interest kept from year to year, such as legal documents, structure and key contracts." }
      ],
      example: {
        scenario: "Lorrimer Co is a new audit client that runs care homes for older people. It needs a licence from a health regulator for each home. Its managers are paid a bonus if homes stay above 95% occupancy. It reports under IFRS and this year changed how it accounts for its property.",
        steps: [
          "Regulation: a licence is fundamental to its operations; losing one could threaten going concern, so the auditor reads inspection reports.",
          "Performance measures: an occupancy bonus gives managers a reason to overstate occupancy, and so revenue.",
          "Reporting framework: the change in accounting for property needs to be understood and checked against IFRS.",
          "Procedures: inquire of managers, inspect regulator correspondence and board minutes, compare occupancy and revenue per bed with last year, and visit a home.",
          "The team discusses where the statements could be misstated, including by fraud."
        ],
        answer: "Understanding the regulator, the bonus and the policy change points the auditor to going concern, revenue and property as risk areas."
      },
      traps: [
        { wrong: "Understanding is a first-year task only.", right: "It is needed every year and updated throughout the audit." },
        { wrong: "Only the finance team need be asked.", right: "Inquiries of staff outside finance, and of internal audit, often reveal risks." },
        { wrong: "Risk assessment gives the evidence for the opinion.", right: "It finds the risks; further procedures give the evidence." },
        { wrong: "Last year's knowledge can be used as it is.", right: "The auditor must check it is still relevant before relying on it." }
      ],
      check: {
        q: "Which is a risk assessment procedure named in ISA 315?",
        options: ["Analytical procedures", "Confirmation of receivables", "Recalculation of depreciation"],
        answer: 0,
        why: "ISA 315's risk assessment procedures are inquiries, analytical procedures, and observation and inspection."
      }
    },
    b4b: {
      cap: "Analytical procedures",
      tldr: "Analytical procedures compare figures with expectations to spot the unusual; they are required at planning and at the final review.",
      icon: "chart",
      points: [
        { h: "What they are", t: "**Analytical procedures** evaluate financial information by studying **plausible relationships** among financial and non-financial data, and **investigate** changes that do not fit or differ from what was expected." },
        { h: "Three uses", t: "**Required** at planning as risk assessment (ISA 315); **optional** as substantive procedures (ISA 520); **required** near the end as an **overall review** of whether the statements fit the auditor's understanding." },
        { h: "At planning", t: "They point to **unusual changes** or **missing changes** that suggest risks of material misstatement, so the auditor knows where to focus. They often use **draft** figures or management accounts." },
        { h: "What to compare", t: "With **prior periods**, **budgets and forecasts**, **industry** figures and **similar entities**, through **ratios** and trends, and against **non-financial data** such as units sold, staff numbers or floor space." },
        { h: "Proof in total", t: "The auditor can build an **expectation**, such as payroll = staff x average pay, or rent = units let x rent, and compare it with the ledger." },
        { h: "Following up", t: "When something does not fit, the auditor **asks management** and then **corroborates** the answer with other evidence; an explanation alone is not enough." },
        { h: "Limits", t: "They show **that** something changed, not **why**. They depend on **reliable data**, and an unexpected **lack** of change can itself be a warning sign." }
      ],
      visual: {
        kind: "flow", title: "Analytical procedures through the audit",
        steps: [
          { h: "Planning", t: "Required: spot unusual movements and so the risks" },
          { h: "Fieldwork", t: "Optional: substantive analytical procedures as evidence" },
          { h: "Overall review", t: "Required: do the statements fit what we know?" }
        ]
      },
      terms: [
        { t: "Analytical procedures", d: "Evaluating financial information by studying plausible relationships among financial and non-financial data, and investigating what does not fit." },
        { t: "Substantive analytical procedure", d: "An analytical procedure precise enough to give evidence about an assertion, used instead of or with tests of details." },
        { t: "Expectation", d: "The figure the auditor works out independently that a balance or relationship should show." },
        { t: "Corroborate", d: "To support an explanation with other evidence rather than accept it on its own." }
      ],
      example: {
        scenario: "Marlstone Co runs 12 coffee shops. Revenue rose 4% this year, but the number of shops and opening hours did not change. Wages fell 9% although pay rates rose 3%, and the number of staff is unchanged.",
        steps: [
          "Expectation for wages: same staff, 3% higher pay, so wages should have risen by about 3%.",
          "The ledger shows a 9% fall, so wages differ from the expectation by about 12%.",
          "This may mean wages are understated, for example an accrual missed or costs posted elsewhere.",
          "Ask management why, then corroborate the answer with payroll records and the nominal ledger.",
          "Plan more work on the completeness of wages and accruals."
        ],
        answer: "The planning comparison points the auditor to a risk that wages are understated, which the audit plan then targets."
      },
      traps: [
        { wrong: "Analytical procedures are optional at planning.", right: "ISA 315 requires them as risk assessment procedures." },
        { wrong: "Management's explanation settles it.", right: "The explanation must be corroborated with other evidence." },
        { wrong: "No change means no risk.", right: "A figure that stays the same when it should change is a warning sign too." },
        { wrong: "They use only financial data.", right: "Non-financial data, such as staff numbers or units sold, is often the most useful." }
      ],
      check: {
        q: "At which TWO stages are analytical procedures required?",
        options: ["Planning and the overall review", "Planning and substantive testing", "Substantive testing and the overall review"],
        answer: 0,
        why: "They are required for risk assessment at planning and for the overall review near the end; as substantive procedures they are optional."
      }
    },
    b4c: {
      cap: "Ratios and risk",
      tldr: "Margins and working capital days, compared year on year, show where balances may be misstated and where to look harder.",
      icon: "target",
      points: [
        { h: "Margins", t: "**Gross margin** = gross profit ÷ revenue x 100; **operating profit margin** = operating profit ÷ revenue x 100. An unexplained **rise** can mean overstated revenue or inventory, or understated costs." },
        { h: "Receivables collection period", t: "**Receivables collection period** (receivables days) = trade receivables ÷ credit sales x 365. A **rise** with no change in terms points to doubtful debts: **valuation** of receivables, or fictitious sales." },
        { h: "Inventory holding period", t: "**Inventory holding period** (inventory days) = inventory ÷ cost of sales x 365. A **rise** points to slow-moving or obsolete goods: inventory may be above **net realisable value**, or overstated by count errors." },
        { h: "Payables payment period", t: "**Payables payment period** (payables days) = trade payables ÷ purchases (or cost of sales) x 365. A **fall** with no change in terms may mean **unrecorded liabilities**: completeness of payables." },
        { h: "Liquidity", t: "**Current ratio** = current assets ÷ current liabilities; **quick ratio** leaves out inventory. Falling ratios and a growing overdraft point to **going concern** risk." },
        { h: "Returns, gearing and cover", t: "**ROCE** = operating profit ÷ (equity + long-term debt); **asset turnover** = revenue ÷ capital employed; **interest cover** = operating profit ÷ finance costs; **gearing** = debt ÷ equity. Low cover or a covenant near breach raise **going concern** and **classification** risks." },
        { h: "Reading a ratio", t: "Compare with last year, budget and the industry; link the movement to a **fact** in the scenario; then say which **balance** and **assertion** may be misstated." }
      ],
      visual: {
        kind: "compare", title: "What a movement may signal",
        cols: ["Movement", "Risk to look at"],
        rows: [
          { h: "Gross margin", cells: ["Rises unexpectedly", "Revenue or inventory overstated, costs understated"] },
          { h: "Receivables days", cells: ["Rise", "Irrecoverable debts: valuation of receivables"] },
          { h: "Inventory days", cells: ["Rise", "Obsolete goods: inventory above net realisable value"] },
          { h: "Payables days", cells: ["Fall", "Unrecorded liabilities: completeness of payables"] },
          { h: "Current ratio", cells: ["Falls sharply", "Going concern doubt"] }
        ]
      },
      terms: [
        { t: "Gross margin", d: "Gross profit as a percentage of revenue." },
        { t: "Receivables days", d: "How long customers take to pay, on average: trade receivables divided by credit sales, times 365." },
        { t: "Inventory days", d: "How long goods are held before sale, on average: inventory divided by cost of sales, times 365." },
        { t: "Payables days", d: "How long the entity takes to pay suppliers, on average: trade payables divided by purchases, times 365." },
        { t: "Current ratio", d: "Current assets divided by current liabilities: a measure of the ability to pay short-term debts." },
        { t: "Operating profit margin", d: "Operating profit (profit before interest and tax) as a percentage of revenue." },
        { t: "Receivables collection period", d: "ACCA's name for receivables days: trade receivables divided by credit sales, times 365." },
        { t: "Payables payment period", d: "ACCA's name for payables days: trade payables divided by purchases or cost of sales, times 365." },
        { t: "Return on capital employed", d: "Operating profit as a percentage of capital employed (equity plus long-term borrowings)." },
        { t: "Asset turnover", d: "Revenue divided by capital employed: how many dollars of sales each dollar of capital produces." }
      ],
      example: {
        scenario: "Pembury Holt Co sells garden tools on credit with 30-day terms. Revenue is $7.3m (last year $7.0m); trade receivables are $1.2m (last year $0.7m). Cost of sales is $4.38m and inventory $0.96m (last year $0.48m on cost of sales of $4.2m).",
        steps: [
          "Receivables days: $1.2m ÷ $7.3m x 365 = 60 days; last year $0.7m ÷ $7.0m x 365 = 36.5 days.",
          "Customers now take twice the 30-day terms: some debts may not be recoverable, so receivables may be overstated.",
          "Inventory days: $0.96m ÷ $4.38m x 365 = 80 days; last year $0.48m ÷ $4.2m x 365 = 41.7 days.",
          "Goods are held almost twice as long: slow-moving lines may be worth less than cost.",
          "Plan: after-date cash and an aged analysis for receivables; an aged inventory report and after-date selling prices for inventory."
        ],
        answer: "Both ratios point to valuation risks, over receivables and over inventory, which the plan targets with specific procedures."
      },
      traps: [
        { wrong: "Inventory days use revenue.", right: "Inventory is held at cost, so compare it with cost of sales." },
        { wrong: "A falling payables period is good news.", right: "With unchanged terms it may mean invoices are missing from payables." },
        { wrong: "A better margin needs no work.", right: "An unexplained improvement can signal overstated revenue or inventory." },
        { wrong: "The ratio is the answer.", right: "Link the movement to the balance and assertion at risk, then to a procedure." }
      ],
      check: {
        q: "Receivables days rise from 35 to 58 with unchanged credit terms. Which risk does this suggest?",
        options: ["Payables are understated", "Receivables may include debts that will not be paid", "Inventory is obsolete"],
        answer: 1,
        why: "Slower collection with unchanged terms suggests some debts may be irrecoverable, a risk over the valuation of receivables."
      }
    }
  },
  questions: [
    // b4a: understanding the entity and its environment
    {
      id: "b4a-01", o: "b4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are risk assessment procedures under ISA 315?",
      options: [
        "Confirmation of balances with customers",
        "Inquiries of management and others in the entity",
        "Re-performance of the client's bank reconciliation",
        "Analytical procedures",
        "Recalculation of the depreciation charge"
      ],
      answer: [1, 3],
      wrong: { 0: "Confirmations are substantive procedures giving evidence about balances.", 2: "Re-performance is used in tests of controls and substantive work, not named as a risk assessment procedure.", 4: "Recalculation is a substantive procedure." },
      why: "ISA 315 names three kinds of risk assessment procedure: inquiries of management and others, analytical procedures, and observation and inspection.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-02", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an area the auditor must understand under ISA 315?",
      options: [
        "The entity's organisational structure, ownership and governance",
        "The personal investments held by each of the entity's shareholders",
        "The applicable financial reporting framework and the entity's policies",
        "The measures used to assess the entity's financial performance"
      ],
      answer: 1,
      wrong: { 0: "Structure, ownership and governance are required, not least to identify related parties.", 2: "The reporting framework and accounting policies are required.", 3: "Performance measures are required, as pressure to meet them can lead to misstatement." },
      why: "ISA 315 covers the entity, its environment, its reporting framework and its performance measures. Shareholders' private investments are outside the entity and not needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-03", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of obtaining an understanding of the entity and its environment?",
      options: [
        "To give the directors advice on improving their business",
        "To decide the audit fee and staffing before the engagement letter is signed",
        "To obtain enough evidence to support the audit opinion on its own",
        "To identify and assess risks of material misstatement and design responses"
      ],
      answer: 3,
      wrong: { 0: "Advice may follow, but it is not the purpose under ISA 315.", 1: "The fee is agreed at acceptance and is not the purpose of the understanding.", 2: "Risk assessment alone does not give sufficient appropriate evidence for the opinion." },
      why: "The understanding is the basis for identifying and assessing risks of material misstatement and for designing further audit procedures that respond to them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-04", o: "b4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about understanding the entity true or false?",
      rows: [
        "The understanding is needed only in the first year of an audit",
        "The engagement team must discuss how the statements could be materially misstated",
        "Inquiries may be made of staff outside the finance function",
        "Information from the prior year may be used without checking it is still relevant"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The understanding is refreshed every year and through the audit. ISA 315 requires a team discussion and encourages inquiries beyond finance. Prior year knowledge may be used only after checking it is still relevant.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-05", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "During planning, Ines Mwangi, an audit senior, stands in the goods-in area of Askerby Co's warehouse and watches how deliveries are checked and recorded. Which risk assessment procedure is she performing?",
      options: ["Inspection", "Inquiry", "Observation", "Recalculation"],
      answer: 2,
      wrong: { 0: "Inspection means examining records, documents or assets, not watching a process.", 1: "Inquiry means asking people for information.", 3: "Recalculation checks the arithmetic of documents or records." },
      why: "Observation is watching a process or procedure being carried out by others, here the receipt of goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-06", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Under ISA 315, the engagement partner and other key team members must discuss ________.\nWhich words correctly complete this sentence?",
      options: [
        "the audit fee, the staff budget and the timetable",
        "the wording of the auditor's report to be issued",
        "whether the firm should accept the engagement at all this year",
        "how the financial statements could be materially misstated"
      ],
      answer: 3,
      wrong: { 0: "Budgets matter to the firm but are not the required discussion.", 1: "The report's wording is decided at the end of the audit.", 2: "Acceptance is decided before the engagement, not in the planning discussion." },
      why: "ISA 315 requires a discussion among key team members of how the entity's financial statements are open to material misstatement, including through fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-07", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "This year Venmore Co has changed its accounting policy for revenue from long-term contracts. What must the auditor understand about the change?",
      options: [
        "Only whether the change increases profit",
        "Whether the directors' bonuses for the year are affected by the change",
        "The reasons for the change and whether the new policy is appropriate",
        "Only whether last year's figures have been destroyed"
      ],
      answer: 2,
      wrong: { 0: "The direction of the effect matters, but so do the reasons and whether the policy fits the framework.", 1: "Bonuses may raise a risk, but the understanding must cover the reasons and appropriateness of the change.", 3: "Last year's records are not the point; the change must be understood and evaluated." },
      why: "ISA 315 requires an understanding of the entity's accounting policies and the reasons for any changes, and whether they are appropriate and consistent with the framework.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-08", o: "b4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are industry, regulatory or other external factors the auditor should understand?",
      options: [
        "The experience of the audit team",
        "The level of competition in the market",
        "The sample sizes the audit will use",
        "Product safety rules the entity must follow",
        "The audit firm's own fee structure"
      ],
      answer: [1, 3],
      wrong: { 0: "The team's experience concerns the audit firm, not the entity's environment.", 2: "Sample sizes are part of the auditor's response, not the entity's environment.", 4: "The firm's fees do not describe the entity's environment." },
      why: "ISA 315 requires an understanding of industry factors, such as competition, and regulatory factors, such as product rules, as they affect risks of misstatement.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-09", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Halberd Co sells only online, and every order and payment passes through its website and IT systems. Which part of its business model matters most to the auditor's understanding?",
      options: [
        "How its IT systems capture, process and record online sales",
        "The colour scheme and design of its website",
        "The number of visitors who browse but do not buy",
        "The personal views of its directors on how to market products online"
      ],
      answer: 0,
      wrong: { 1: "Design does not affect how transactions are recorded.", 2: "Browsing without buying creates no transactions.", 3: "Directors' views do not show how sales are recorded." },
      why: "Understanding the business model includes how the entity uses IT. Where all sales pass through IT, the auditor must understand how they are captured and recorded to assess the risks.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-10", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Regional managers at Silverdale Ridge Co are paid a bonus for meeting monthly sales targets. Why does this matter to the auditor's understanding?",
      options: [
        "It shows the managers are well motivated",
        "It means the auditor can place more reliance on the sales figures",
        "It shows that revenue is easy to audit",
        "Pressure to meet the targets may lead to misstated sales"
      ],
      answer: 3,
      wrong: { 0: "Motivation is not an audit matter; the pressure it creates is.", 1: "A target creates pressure, so it is a reason for more scepticism, not reliance.", 2: "Targets make revenue riskier, not easier to audit." },
      why: "ISA 315 requires an understanding of the measures used to judge performance, because pressure to meet them can lead management to misstate results.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-11", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Inquiries of the internal audit function can be risk assessment procedures.\n2. Risk assessment procedures alone give sufficient appropriate evidence for the audit opinion.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: risk assessment finds risks; further procedures provide the evidence.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct: ISA 315 expects inquiries of internal audit where it exists." },
      why: "Inquiries of internal audit are a useful risk assessment procedure. But risk assessment procedures do not by themselves give enough evidence; tests of controls and substantive procedures do.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-12", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Your firm has just been appointed auditor of Quenby Co. Which source is likely to tell you most about the problems found in past audits?",
      options: [
        "The previous auditor's working papers, with the client's permission",
        "The client's website, its annual review and its marketing brochures",
        "Articles about the industry in the trade press",
        "The client's budget for the coming year"
      ],
      answer: 0,
      wrong: { 1: "Marketing material shows how the client presents itself, not past audit issues.", 2: "Trade press covers the industry, not this client's past audits.", 3: "A budget looks forward and says nothing about past audit findings." },
      why: "The predecessor's working papers record the risks, misstatements and issues found in earlier audits, and may be reviewed with the client's permission.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-13", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Why must the auditor understand an entity's ownership and governance?",
      options: [
        "To work out the dividend each shareholder will receive",
        "To identify related parties and see how decisions are made and overseen",
        "To decide which shareholders should sit on the board",
        "To check that each director has paid personal tax on their salary on time"
      ],
      answer: 1,
      wrong: { 0: "Dividends per shareholder are not part of the risk assessment.", 2: "Board appointments are the members' matter, not the auditor's.", 3: "Directors' personal tax is outside the audit of the entity." },
      why: "Ownership and governance show who controls the entity, so who its related parties are, and whether those charged with governance oversee management effectively.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-14", o: "b4a", type: "match", marks: 2, diff: 2,
      stem: "Match each fact about Wrenfield Co with the area of understanding it belongs to.",
      rows: [
        "A shareholder agreement gives the founder's family control of the board",
        "A new law caps the prices Wrenfield may charge",
        "Wrenfield applies IFRS and changed its policy for development costs",
        "Managers are rewarded for monthly sales growth"
      ],
      cols: ["Reporting framework", "Ownership and governance", "Performance measures", "Industry and regulation"],
      answer: [1, 3, 0, 2],
      why: "Board control is ownership and governance; a price cap is a regulatory factor; IFRS and a policy change concern the reporting framework; a reward for sales growth is a performance measure.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-15", o: "b4a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following should NOT be used by the auditor to understand Thornaby Fields Co's business?",
      options: [
        "The minutes of Thornaby's board meetings during the year",
        "Working papers from the firm's audit of Thornaby's main rival",
        "Published statistics for Thornaby's industry",
        "Notes of a tour of Thornaby's main factory"
      ],
      answer: 1,
      wrong: { 0: "Board minutes are a key source of information about the client.", 2: "Industry statistics are a normal public source.", 3: "A tour of the premises helps the auditor understand operations." },
      why: "Information gained from auditing another client is confidential to that client under the IESBA Code and may not be used for Thornaby's audit.",
      rev: ['solve', 'fact']
    },

    // b4b: analytical procedures
    {
      id: "b4b-01", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes analytical procedures?",
      options: [
        "Checking the arithmetic of documents and records",
        "Asking management to explain the movement on each balance in the accounts",
        "Studying plausible relationships among financial and non-financial data",
        "Confirming balances directly with third parties"
      ],
      answer: 2,
      wrong: { 0: "That is recalculation.", 1: "That is inquiry; analytical procedures study relationships in the data.", 3: "That is external confirmation." },
      why: "ISA 520 describes analytical procedures as evaluating financial information through plausible relationships among financial and non-financial data, and investigating what does not fit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-02", o: "b4b", type: "match", marks: 2, diff: 1,
      stem: "Are analytical procedures required or optional at each of these stages of the audit?",
      rows: [
        "Risk assessment at the planning stage",
        "As substantive procedures during fieldwork",
        "The overall review near the end of the audit"
      ],
      cols: ["Required", "Optional"],
      answer: [0, 1, 0],
      why: "ISA 315 requires analytical procedures for risk assessment, and ISA 520 requires them in the overall review. As substantive procedures they are a choice, used where suitable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-03", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "What is the main reason for performing analytical procedures at the planning stage?",
      options: [
        "To spot unusual movements that point to risks of material misstatement",
        "To give the evidence needed for the audit opinion on each balance",
        "To check that the financial statements are free from all error",
        "To replace the need for any tests of controls during the audit"
      ],
      answer: 0,
      wrong: { 1: "Planning procedures use rough data and find risks; they do not give the evidence for the opinion.", 2: "No procedure shows statements free from all error.", 3: "Analytical procedures do not replace tests of controls where the auditor plans to rely on controls." },
      why: "At planning, analytical procedures help identify unusual changes, or a lack of expected change, that point to areas where the statements may be misstated.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-04", o: "b4b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are analytical procedures?",
      options: [
        "Sending confirmation letters to a sample of customers",
        "Comparing this year's gross margin with last year's",
        "Inspecting a purchase invoice for approval",
        "Predicting payroll from staff numbers and pay rates and comparing it with the ledger",
        "Counting a sample of inventory items at the year end"
      ],
      answer: [1, 3],
      wrong: { 0: "This is external confirmation.", 2: "This is inspection, often as a test of controls.", 4: "This is a test count, a form of inspection." },
      why: "Comparing a ratio with the prior year and building an expectation of payroll from staff and pay data both study relationships in the data, so both are analytical procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-05", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following uses non-financial information in an analytical procedure for a chain of shops?",
      options: [
        "Gross margin compared with the budget",
        "Revenue per square metre of shop floor",
        "Current ratio compared with last year",
        "Operating costs as a percentage of revenue"
      ],
      answer: 1,
      wrong: { 0: "Both gross margin and the budget are financial data.", 2: "The current ratio uses only financial figures.", 3: "Costs and revenue are both financial data." },
      why: "Floor space is non-financial data. Relating revenue to it lets the auditor build an expectation and compare shops or years.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-06", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Gross margins across Cartwell Co's industry fell by about 5 percentage points this year, but Cartwell's margin is unchanged. What should the auditor conclude at planning?",
      options: [
        "Cartwell is clearly better managed than the rest of its industry",
        "There is no risk, as the margin has not changed",
        "Revenue or closing inventory may be overstated, so investigate",
        "The industry figures must be wrong and can be ignored"
      ],
      answer: 2,
      wrong: { 0: "Better management is possible, but the auditor cannot assume it without evidence.", 1: "A lack of expected change is itself a warning sign.", 3: "The auditor cannot dismiss independent data that does not fit the client's figures." },
      why: "Where an expected change does not appear, the figures may be misstated, for example by overstated revenue or inventory. The auditor investigates and corroborates.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-07", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "An analytical procedure shows that Dellow Co's repairs expense has doubled. What should the auditor do?",
      options: [
        "Accept management's explanation, as management knows the business",
        "Ask management and corroborate the explanation with other evidence",
        "Ignore the change unless it is more than twice materiality",
        "Report the change to the shareholders straight away"
      ],
      answer: 1,
      wrong: { 0: "An explanation alone is not sufficient evidence.", 2: "A change can point to a material misstatement well below twice materiality.", 3: "There is no reason to report an unexplained change to shareholders." },
      why: "ISA 520 requires the auditor to investigate fluctuations that do not fit, by inquiring of management and getting evidence that supports the answer, such as invoices showing capital items charged to repairs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-08", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements:\n1. Analytical procedures at the planning stage often use draft figures or management accounts.\n2. Analytical procedures can use non-financial information.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: units sold or staff numbers are often used.", 1: "Statement 1 is also correct: final figures are not available at planning.", 3: "Both statements are correct." },
      why: "At planning the final figures do not yet exist, so draft or management figures are used. Relationships with non-financial data are a valuable part of analytical procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-09", o: "b4b", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following make data more reliable for a substantive analytical procedure?",
      options: [
        "The data comes from a source independent of the client",
        "The data was produced quickly by the sales team",
        "The data is a single total for the whole company",
        "Controls over the preparation of the data have been tested",
        "The data is management's own expectation of the result"
      ],
      answer: [0, 3],
      wrong: { 1: "Speed of production says nothing about reliability, and data from those under pressure is less reliable.", 2: "Totals for the whole company are less precise than data broken down by month or location.", 4: "Management's own expectation is not independent evidence." },
      why: "ISA 520 asks the auditor to consider the reliability of the data, including its source and the controls over its preparation. Independent sources and tested controls increase reliability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-10", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Ferrimont Co started trading eight months ago and this is its first audit. Which analytical procedure is LEAST useful at planning?",
      options: [
        "Comparing the results with the start-up budget",
        "Comparing margins with similar businesses in the industry",
        "Comparing this year's figures with the prior year",
        "Comparing monthly revenue with monthly units sold"
      ],
      answer: 2,
      wrong: { 0: "A budget gives an expectation even for a new business.", 1: "Industry data gives a benchmark where there is no history.", 3: "Monthly figures and units sold can be compared within the period." },
      why: "A business with no prior year has no comparatives, so a year-on-year comparison is not possible. Budgets, industry data and non-financial relationships still work.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-11", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "What is the purpose of the analytical procedures performed near the end of the audit?",
      options: [
        "To identify the risks to be used in planning next year's audit of the client",
        "To set materiality for the financial statements as a whole",
        "To decide whether to accept the engagement again next year",
        "To conclude whether the statements fit the auditor's understanding"
      ],
      answer: 3,
      wrong: { 0: "Planning next year's audit is a separate process.", 1: "Materiality is set at planning and revised as needed, not by the overall review.", 2: "Continuance is decided separately under the firm's quality management." },
      why: "ISA 520 requires analytical procedures near the end to help the auditor form an overall conclusion on whether the statements are consistent with its understanding.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-12", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Why is comparing a client's ratios with industry averages useful at planning?",
      options: [
        "It shows where the client differs from similar businesses and may need attention",
        "It proves that the client's figures are correct when they match the industry",
        "It replaces the need to compare with the prior year's figures",
        "It shows the auditor which accounting policies the client should use"
      ],
      answer: 0,
      wrong: { 1: "Matching the industry does not prove figures are right.", 2: "Industry and prior year comparisons are used together.", 3: "Industry averages do not set accounting policies." },
      why: "Industry data gives an outside benchmark. A client that differs sharply from its peers, without a clear reason, may have misstated figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-13", o: "b4b", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about analytical procedures true or false?",
      rows: [
        "They can be the only response to a significant risk",
        "A trend can be checked against non-financial data such as units sold",
        "A figure that stays the same can itself be a warning sign",
        "Planning analytical procedures need the same precision as substantive ones"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Where the response to a significant risk is substantive only, it must include tests of details. Non-financial data and unexpected stability are both useful signals. Planning procedures can be broad; substantive ones must be precise.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-14", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Grisedale Co has 120 staff all year, each paid an average of $30,000. The payroll ledger shows wages of $4.1m. What should the auditor conclude?",
      options: [
        "Wages are as expected, as the payroll total is always close to the ledger",
        "The expected cost is $360,000, so wages are greatly overstated",
        "The expected cost is $4.1m, so no further work is needed",
        "The expected cost is $3.6m, so the $0.5m difference must be investigated"
      ],
      answer: 3,
      wrong: { 0: "The ledger cannot be its own expectation.", 1: "This drops a zero: 120 x $30,000 = $3,600,000.", 2: "120 x $30,000 is $3.6m, not $4.1m." },
      why: "An expectation of 120 x $30,000 = $3.6m differs from the ledger by $0.5m, so the auditor asks why, for example overtime or bonuses, and corroborates the answer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-15", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a limitation of analytical procedures?",
      options: [
        "They cannot be used on non-financial data",
        "They are not allowed by the ISAs at the planning stage",
        "They show that something has changed, but not why",
        "They can be performed only by the audit partner"
      ],
      answer: 2,
      wrong: { 0: "Non-financial data is often used.", 1: "ISA 315 requires them at planning.", 3: "Any suitably skilled team member may perform them." },
      why: "An analytical procedure flags a relationship that does not fit; the cause must then be found and supported with other evidence.",
      rev: ['solve', 'fact']
    },

    // b4c: ratios and risk
    {
      id: "b4c-01", o: "b4c", type: "num", marks: 2, diff: 1,
      stem: "Tollesby Co's trade receivables are $1,460,000 and its revenue, all on credit, is $10,950,000. What are its receivables days? Use a 365-day year and give your answer to the nearest day.",
      answer: { value: 49, dp: 0, unit: "days" },
      steps: ["Receivables days = trade receivables ÷ credit sales x 365.", "$1,460,000 ÷ $10,950,000 x 365 = 48.7, so 49 days."],
      why: "Receivables days compare the year-end balance with credit sales to show how long customers take to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-02", o: "b4c", type: "num", marks: 2, diff: 1,
      stem: "Arnsbeck Co's revenue is $8,000,000 and its cost of sales $5,600,000. What is its gross margin? Give your answer as a percentage to one decimal place.",
      answer: { value: 30, dp: 1, unit: "%" },
      steps: ["Gross profit = $8,000,000 − $5,600,000 = $2,400,000.", "Gross margin = $2,400,000 ÷ $8,000,000 x 100 = 30.0%."],
      why: "Gross margin is gross profit as a percentage of revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-03", o: "b4c", type: "num", marks: 2, diff: 1,
      stem: "Clovenford Co's closing inventory is $900,000 and its cost of sales $6,570,000. What are its inventory days? Use a 365-day year and give your answer to the nearest day.",
      answer: { value: 50, dp: 0, unit: "days" },
      steps: ["Inventory days = inventory ÷ cost of sales x 365.", "$900,000 ÷ $6,570,000 x 365 = 50.0, so 50 days."],
      why: "Inventory is held at cost, so it is compared with cost of sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-04", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Receivables days at Dunholt Co have risen from 38 to 61, although its credit terms are unchanged. Which risk does this most suggest?",
      options: [
        "Trade payables may be understated through missing invoices",
        "Receivables may include debts that will not be paid (valuation)",
        "Inventory may be overstated, as goods are held for longer than before",
        "Revenue may be understated, as sales were recorded late"
      ],
      answer: 1,
      wrong: { 0: "Receivables days say nothing about payables.", 2: "Inventory is tested by inventory days, not receivables days.", 3: "Late recording would usually lower receivables, not raise the collection period." },
      why: "With unchanged terms, slower collection suggests some debts may be irrecoverable, so receivables may be overstated (valuation). Fictitious sales are another possibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-05", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Inventory days at Hembury Co have risen from 45 to 80 days, while sales volumes fell. Which risk does this suggest?",
      options: [
        "Receivables may be overstated, as customers now pay more slowly than before",
        "Payables may be overstated, as suppliers are paid early",
        "Some inventory may be obsolete and valued above net realisable value",
        "Revenue may be overstated through early recognition of sales"
      ],
      answer: 2,
      wrong: { 0: "Customer payment is shown by receivables days.", 1: "Paying suppliers is shown by payables days.", 3: "Slower inventory turnover with falling volumes does not suggest early revenue." },
      why: "Goods held much longer while sales fall suggests slow-moving or obsolete lines, which IAS 2 requires to be written down to net realisable value.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-06", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Gross margin at Elsworthy Co rose from 24% to 31%, though its market was flat and its selling prices and suppliers did not change. Which risk does this suggest?",
      options: [
        "Revenue or closing inventory may be overstated, or cost of sales understated",
        "Revenue may be understated because of discounts given to customers",
        "Closing inventory may be understated because of a count error",
        "Cost of sales may be overstated because of duplicated invoices"
      ],
      answer: 0,
      wrong: { 1: "Understated revenue would lower the margin, not raise it.", 2: "Understated closing inventory raises cost of sales and lowers the margin.", 3: "Overstated cost of sales would lower the margin." },
      why: "With prices and costs unchanged, a higher margin is unexpected. It could come from overstated sales or closing inventory, or costs left out of cost of sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-07", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Payables days at Fennick Co have fallen from 55 to 32, with no change in supplier terms or in how quickly it pays. Which risk does this suggest?",
      options: [
        "Trade payables may be overstated through invoices recorded twice",
        "Receivables may be overstated through fictitious sales",
        "Cash may be overstated through window dressing",
        "Trade payables may be understated through unrecorded invoices"
      ],
      answer: 3,
      wrong: { 0: "Double-counted invoices would raise payables days, not lower them.", 1: "Receivables are not measured by payables days.", 2: "Nothing in the ratio points to cash." },
      why: "If Fennick pays as before, a lower payables balance suggests purchase invoices are missing at the year end, a completeness risk over payables.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-08", o: "b4c", type: "num", marks: 2, diff: 1,
      stem: "Gowerby Co's trade payables are $730,000 and its purchases for the year are $5,840,000. What are its payables days? Use a 365-day year and give your answer to the nearest day.",
      answer: { value: 46, dp: 0, unit: "days" },
      steps: ["Payables days = trade payables ÷ purchases x 365.", "$730,000 ÷ $5,840,000 x 365 = 45.6, so 46 days."],
      why: "Payables days compare the year-end balance with purchases to show how long the entity takes to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-09", o: "b4c", type: "num", marks: 2, diff: 1,
      stem: "Harrowgate Mill Co has current assets of $3,300,000 and current liabilities of $2,200,000. What is its current ratio? Give your answer to two decimal places.",
      answer: { value: 1.5, dp: 2, unit: ": 1" },
      steps: ["Current ratio = current assets ÷ current liabilities.", "$3,300,000 ÷ $2,200,000 = 1.50."],
      why: "The current ratio measures the ability to meet short-term debts from current assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-10", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Iverley Co's current ratio has fallen from 1.6 to 0.8, and its overdraft has doubled to near its limit. Which risk should the auditor plan for?",
      options: [
        "That inventory is overstated because of a count error",
        "That the overdraft has been shown wrongly as a non-current liability",
        "That revenue is understated because of late invoicing",
        "That the company may not be able to continue as a going concern"
      ],
      answer: 3,
      wrong: { 0: "Nothing in the ratios points to a count error.", 1: "An overdraft repayable on demand is current; misclassification is not suggested here.", 2: "The liquidity ratios do not suggest understated revenue." },
      why: "Sharply weaker liquidity and an overdraft at its limit may cast doubt on the ability to pay debts as they fall due. ISA 570 requires the auditor to consider going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-11", o: "b4c", type: "match", marks: 2, diff: 2,
      stem: "Match each ratio movement at Jessamy Co with the area of audit risk it most suggests.",
      rows: [
        "Receivables days rise sharply",
        "Inventory days rise sharply",
        "Payables days fall sharply",
        "Interest cover falls below one"
      ],
      cols: ["Completeness of payables", "Going concern", "Valuation of receivables", "Valuation of inventory"],
      answer: [2, 3, 0, 1],
      why: "Slower collection points to bad debts; slower turnover to obsolete inventory; a lower payables period to missing liabilities; profit that does not cover interest to going concern doubt.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-12", o: "b4c", type: "mc", marks: 2, diff: 3,
      stem: "Kenwyn Co's revenue rose by 20%, but its trade receivables rose by 60% with unchanged credit terms. Which explanation should the auditor most consider?",
      options: [
        "Customers are paying their invoices faster than in the past",
        "Inventory has been written down too far",
        "Fictitious or early sales, or poorer collection of debts",
        "Payables have been paid too slowly"
      ],
      answer: 2,
      wrong: { 0: "Faster payment would make receivables grow more slowly than revenue.", 1: "An inventory write-down does not affect receivables.", 3: "Paying suppliers late does not explain higher receivables." },
      why: "Receivables growing three times as fast as revenue may mean sales recorded that did not happen or belong to next year, or debts that are not being collected.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-13", o: "b4c", type: "mr", marks: 2, diff: 3,
      stem: "Lanchester Co's gross margin fell from 35% to 29%. Which TWO of the following would explain the fall without any misstatement?",
      options: [
        "Material costs rose and were not passed on to customers",
        "Some sales were recorded twice",
        "Purchase invoices at the year end were not recorded",
        "Sales shifted towards lower-margin products",
        "Closing inventory was overstated by a count error"
      ],
      answer: [0, 3],
      wrong: { 1: "Double-counted sales would be a misstatement, and would raise the margin.", 2: "Unrecorded purchases are a misstatement and would raise the margin.", 4: "Overstated closing inventory is a misstatement and lowers cost of sales, raising the margin." },
      why: "Higher input costs not recovered in prices, and a change of sales mix towards cheaper lines, both genuinely lower the margin.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-14", o: "b4c", type: "mc", marks: 2, diff: 3,
      stem: "Marcliffe Co's revenue is $9,125,000, of which $1,825,000 is cash sales. Trade receivables are $1,200,000. What are its receivables days, using a 365-day year?",
      options: ["48 days", "60 days", "240 days", "2 days"],
      answer: 1,
      wrong: { 0: "This divides by total revenue; cash sales create no receivables and must be left out.", 2: "This divides by cash sales instead of credit sales.", 3: "This multiplies by 12 instead of 365, giving months, not days." },
      why: "Credit sales = $9,125,000 − $1,825,000 = $7,300,000. Receivables days = $1,200,000 ÷ $7,300,000 x 365 = 60 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-15", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Norbridge Co bought a great deal of new machinery this year, yet its depreciation charge fell by 30%. Which risk does this suggest?",
      options: [
        "Revenue may be overstated through sales of old machinery",
        "Payables may be understated, as the machines are unpaid",
        "Depreciation may be understated and machinery overstated",
        "Depreciation may be overstated and machinery understated"
      ],
      answer: 2,
      wrong: { 0: "Machinery disposals produce gains or losses, not revenue, and nothing suggests sales.", 1: "Nothing suggests the machines are unpaid.", 3: "A charge that falls while assets grow points to understatement, not overstatement." },
      why: "More assets should mean more depreciation. A fall suggests changed useful lives, new assets left out, or errors, so depreciation may be understated and the carrying amount overstated.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-16",
      o: "b4c",
      type: "num",
      marks: 2,
      diff: 1,
      stem: "Kestlemoor Co's revenue is $12,400,000, cost of sales $8,060,000 and operating expenses $3,286,000. What is its operating profit margin? Give your answer as a percentage to one decimal place.",
      answer: { value: 8.5, dp: 1, unit: "%" },
      steps: [
        "Operating profit = $12,400,000 − $8,060,000 − $3,286,000 = $1,054,000.",
        "Operating profit margin = $1,054,000 ÷ $12,400,000 x 100 = 8.5%.",
        "Check: 8.5% x $12,400,000 = $1,054,000."
      ],
      why: "Operating profit margin is operating profit (after operating expenses, before interest and tax) as a percentage of revenue; using gross profit would give the gross margin instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-17",
      o: "b4c",
      type: "num",
      marks: 2,
      diff: 1,
      stem: "Wyndle Co's revenue, all on credit, is $14,600,000 and its trade receivables at the year end are $2,190,000. What is its receivables collection period? Use a 365-day year and give your answer to the nearest day.",
      answer: { value: 55, dp: 0, unit: "days" },
      steps: [
        "Receivables collection period = trade receivables ÷ credit sales x 365.",
        "$2,190,000 ÷ $14,600,000 = 0.15; 0.15 x 365 = 54.75, so 55 days."
      ],
      why: "The receivables collection period (receivables days) shows how long customers take to pay on average.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-18",
      o: "b4c",
      type: "num",
      marks: 2,
      diff: 2,
      stem: "Ospring Co's trade payables at the year end are $867,000 and its cost of sales is $6,120,000. Purchases are not given. What is its payables payment period, based on cost of sales? Use a 365-day year and give your answer to the nearest day.",
      answer: { value: 52, dp: 0, unit: "days" },
      steps: [
        "Payables payment period = trade payables ÷ cost of sales x 365 (cost of sales stands in for purchases).",
        "$867,000 ÷ $6,120,000 = 0.14167; 0.14167 x 365 = 51.7, so 52 days."
      ],
      why: "The payables payment period shows how long the entity takes to pay suppliers; when purchases are not known, cost of sales is used.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-19",
      o: "b4c",
      type: "num",
      marks: 2,
      diff: 2,
      stem: "Branwell Co's operating profit is $1,380,000. Its equity is $6,400,000 and it has a long-term bank loan of $2,800,000. What is its return on capital employed (ROCE)? Give your answer as a percentage to one decimal place.",
      answer: { value: 15, dp: 1, unit: "%" },
      steps: [
        "Capital employed = equity + long-term debt = $6,400,000 + $2,800,000 = $9,200,000.",
        "ROCE = $1,380,000 ÷ $9,200,000 x 100 = 15.0%."
      ],
      why: "ROCE compares operating profit with all long-term capital, equity plus long-term borrowings; leaving out the loan would overstate it at 21.6%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4c-20",
      o: "b4c",
      type: "num",
      marks: 2,
      diff: 2,
      stem: "Tarnbeck Co's revenue is $13,800,000. Its equity is $5,900,000 and its long-term borrowings are $3,300,000. What is its asset turnover, based on capital employed? Give your answer to two decimal places.",
      answer: { value: 1.5, dp: 2, unit: "times" },
      steps: [
        "Capital employed = $5,900,000 + $3,300,000 = $9,200,000.",
        "Asset turnover = $13,800,000 ÷ $9,200,000 = 1.50 times."
      ],
      why: "Asset turnover is revenue divided by capital employed: how many dollars of sales each dollar of long-term capital produces.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b4-01", area: "b", o: ["b4a", "b4b", "b4c"],
      scenario: "Ravensholm Co distributes kitchenware to independent shops on 30-day credit terms. Your firm is planning the audit for the year ended 31 October 20X6. The managing director tells you that sales grew after a new range of cookware was launched in May, and that a large order of the range is still in the warehouse because a major customer cancelled. The credit controller left in June and has not been replaced. The audit senior has extracted these figures from the draft statements.",
      table: {
        caption: "Ravensholm Co: draft figures, years ended 31 October ($'000)",
        head: ["Item", "20X6", "20X5"],
        rows: [
          ["Revenue", "14,600", "12,000"],
          ["Cost of sales", "(9,490)", "(8,160)"],
          ["Inventory", "2,080", "1,120"],
          ["Trade receivables", "2,000", "990"],
          ["Trade payables", "1,040", "1,120"]
        ]
      },
      items: [
        {
          id: "mtq-b4-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Ravensholm's gross margin for 20X6? Give your answer as a percentage to one decimal place.",
          answer: { value: 35, dp: 1, unit: "%" },
          steps: ["Gross profit = 14,600 − 9,490 = 5,110.", "Gross margin = 5,110 ÷ 14,600 x 100 = 35.0%."],
          why: "Gross margin is gross profit over revenue; it rose from 32.0% in 20X5.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-2", type: "num", marks: 2, diff: 1,
          stem: "What are Ravensholm's inventory days for 20X6? Use a 365-day year and give your answer to the nearest day.",
          answer: { value: 80, dp: 0, unit: "days" },
          steps: ["Inventory days = inventory ÷ cost of sales x 365.", "2,080 ÷ 9,490 x 365 = 80.0, so 80 days."],
          why: "Inventory days rose from about 50 in 20X5 to 80, pointing to slow-moving goods.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Receivables days rose from 30 to 50. Taking account of the facts given, which is the most likely audit risk?",
          options: [
            "Receivables may be overstated, as overdue debts are no longer chased",
            "Payables may be overstated, as suppliers are paid more slowly",
            "Revenue may be understated, as the new cookware range sold poorly after May",
            "Inventory may be understated, as goods were sent to customers"
          ],
          answer: 0,
          wrong: { 1: "Payables days fell, and the ratio concerns receivables.", 2: "Revenue grew, and slow collection does not suggest understated sales.", 3: "Slower collection does not point to understated inventory." },
          why: "With 30-day terms, 50 days means customers pay late; with no credit controller since June, overdue debts may not be chased and some may be irrecoverable.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures would best follow up the risk over inventory at the planning stage?",
          options: [
            "Ask management about the cancelled order and plans to sell the goods",
            "Send confirmation letters to a sample of suppliers",
            "Review an aged inventory report for the new cookware range",
            "Recalculate the depreciation on warehouse equipment",
            "Inspect the share register for changes in ownership"
          ],
          answer: [0, 2],
          wrong: { 1: "Supplier confirmations test payables, not the value of inventory.", 3: "Depreciation of equipment does not address the value of goods held.", 4: "Ownership changes are not linked to the inventory risk." },
          why: "The cancelled order and the rise in inventory days suggest the new range may be worth less than cost. Inquiry and an aged report show how much is at risk and plan the work on net realisable value.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the planning work at Ravensholm true or false?",
          rows: [
            "The rise in gross margin needs no work, as it is good news",
            "Payables days of about 40, down from about 50, may point to unrecorded liabilities",
            "Analytical procedures at this stage are required by ISA 315",
            "The managing director's explanation for the sales growth is enough evidence"
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 1],
          why: "An unexpected margin rise may mean overstated revenue or inventory, and a falling payables period may mean missing invoices. Planning analytical procedures are required, and explanations must be corroborated.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
