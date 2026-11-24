// ACCA FM part A3: Stakeholders and their objectives (stakeholders, agency theory, measuring the achievement of
// corporate objectives, reward schemes and regulation). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).a3 = {
  lessons: {
    a3a: {
      cap: "Stakeholders",
      tldr: "Many groups have a stake in a company and want different things; their aims often clash with shareholders' and with each other's.",
      icon: "stakeholders",
      points: [
        { h: "Who they are", t: "**Internal**: directors, managers, employees. **Connected**: shareholders, customers, suppliers, lenders. **External**: government, local communities, pressure groups." },
        { h: "Shareholders and directors", t: "**Shareholders** want wealth: dividends and a rising share price. **Directors** want pay, status and job security, which need not be the same thing." },
        { h: "Employees, customers, suppliers", t: "**Employees**: fair pay, good conditions, secure jobs. **Customers**: good products at fair prices. **Suppliers**: prompt payment and continued orders." },
        { h: "Lenders and government", t: "**Lenders**: interest and capital paid on time, and low risk. **Government**: taxes paid, jobs, and laws obeyed. **Communities**: jobs and a clean environment." },
        { h: "Where they clash", t: "Cutting costs can cost jobs; higher prices help shareholders, not customers; risky projects or big dividends help shareholders but weaken lenders' security." },
        { h: "Lenders versus shareholders", t: "Lenders get a **fixed return**, so they bear the downside of risky projects without the upside. Shareholders keep any upside, so they may favour more risk." },
        { h: "How firms respond", t: "Shareholder wealth stays the primary objective; other groups' needs are treated as **constraints** to meet, and many, such as loyal staff and customers, support long-term value." }
      ],
      visual: {
        kind: "compare", title: "What each stakeholder wants",
        cols: ["Main objective", "Possible clash with"],
        rows: [
          { h: "Shareholders", cells: ["Dividends and share price growth", "Employees, customers, lenders"] },
          { h: "Directors", cells: ["Pay, status, job security", "Shareholders (the agency problem)"] },
          { h: "Employees", cells: ["Pay, conditions, job security", "Shareholders seeking lower costs"] },
          { h: "Lenders", cells: ["Interest and capital repaid, low risk", "Shareholders seeking riskier projects"] },
          { h: "Customers", cells: ["Quality at a fair price", "Shareholders seeking higher margins"] },
          { h: "Government and community", cells: ["Taxes, jobs, environment", "Shareholders seeking lower costs"] }
        ]
      },
      terms: [
        { t: "Stakeholder", d: "A person or group that affects or is affected by an organisation and so has an interest in what it does." },
        { t: "Connected stakeholders", d: "Groups with a commercial or contractual link to the company: shareholders, customers, suppliers and lenders." },
        { t: "Stakeholder conflict", d: "A situation where meeting one group's objective makes it harder to meet another group's." }
      ],
      example: {
        scenario: "Ennick Co plans to close a factory and move production abroad, cutting costs by $8m a year. It will fund the move with a new loan.",
        steps: [
          "Shareholders: likely to gain from higher future cash flows.",
          "Employees at the factory: lose their jobs; strong conflict.",
          "Local community and government: lose jobs and local taxes; conflict.",
          "Existing lenders: more debt means more risk to their security; they may object or demand covenants.",
          "Customers: may gain if lower costs lead to lower prices."
        ],
        answer: "One decision helps some stakeholders and harms others; the board must weigh the gain to shareholders against obligations to the rest."
      },
      traps: [
        { wrong: "Stakeholders all want the same thing.", right: "Their objectives often conflict, so the board must balance them." },
        { wrong: "Lenders gain when a company takes on more risk.", right: "Their return is fixed, so extra risk only threatens their security." },
        { wrong: "Employees and shareholders always conflict.", right: "Often they gain together, for example from a successful new product." },
        { wrong: "Shareholder wealth means ignoring everyone else.", right: "Other groups' needs act as constraints and often support value." }
      ],
      check: {
        q: "Which stakeholder group is most concerned that interest and capital are paid on time?",
        options: ["Customers", "Lenders", "Employees"],
        answer: 1,
        why: "Lenders' return is the interest and repayment of their loan, so they care most about being paid on time and about risk."
      }
    },
    a3b: {
      cap: "Agency theory",
      tldr: "Directors act as agents for shareholders but may pursue their own aims; monitoring, incentives and governance bring them back in line.",
      icon: "handshake",
      points: [
        { h: "Principal and agent", t: "Shareholders (**principals**) appoint directors (**agents**) to run the company for them. Ownership is **separate** from control." },
        { h: "The agency problem", t: "Directors may pursue their own goals: high pay and perks, **empire building**, job security, avoiding risk. Shareholders cannot see everything they do (**information asymmetry**)." },
        { h: "Risk and time", t: "Directors cannot diversify their jobs, so they may reject risky projects that diversified shareholders would accept. Short-term bonuses can push them to favour quick results." },
        { h: "Agency costs", t: "**Monitoring costs** (audits, extra reports, non-executive directors), the cost of **incentive schemes** that tie pay to results, and the **residual loss**: value still lost despite them." },
        { h: "Goal congruence", t: "The aim is **goal congruence**: directors' own goals line up with shareholders'. Tools: share-based pay, long-term targets, governance rules, shareholder voting and activism." },
        { h: "Market discipline", t: "A badly run company's share price falls, making it a **takeover** target; directors usually lose their jobs after a takeover, so the threat keeps them in line." },
        { h: "Other agency links", t: "Shareholders and **lenders**: directors acting for shareholders may take risks that harm lenders, so lenders set **covenants** in loan agreements." }
      ],
      visual: {
        kind: "flow", title: "The agency relationship",
        steps: [
          { h: "Shareholders appoint", t: "Principals hand control to directors" },
          { h: "Directors act", t: "Agents run the company, knowing more than owners" },
          { h: "Goals diverge", t: "Pay, perks, empire building, risk avoidance" },
          { h: "Agency costs", t: "Monitoring, incentives and residual loss" },
          { h: "Realign", t: "Incentives, governance, takeover threat" }
        ]
      },
      terms: [
        { t: "Agency theory", d: "The study of what happens when principals hand control to agents whose own goals may differ from theirs." },
        { t: "Agency problem", d: "The risk that agents, such as directors, act in their own interests rather than those of their principals." },
        { t: "Agency costs", d: "The costs of the agency problem: monitoring the agents, incentive schemes, and the value still lost (residual loss)." },
        { t: "Goal congruence", d: "When the goals managers pursue for themselves line up with the goals of the owners." },
        { t: "Information asymmetry", d: "When one party knows more than the other, as directors know more about the company than shareholders." },
        { t: "Covenant", d: "A condition in a loan agreement that limits what the borrower may do, such as a maximum gearing ratio." }
      ],
      example: {
        scenario: "The directors of Hallisk Co, each paid a fixed salary, reject a project with an NPV of $5m because there is a 20% chance it fails and harms their reputations. Shareholders hold diversified portfolios.",
        steps: [
          "Shareholders gain the $5m expected NPV and can spread the risk across their other holdings.",
          "The directors cannot diversify their jobs, so a failure costs them personally.",
          "Their fixed pay gives them nothing from success, so rejecting the project is in their own interest.",
          "Result: a residual loss to shareholders of up to $5m of value.",
          "A fix: part of the directors' pay in shares or options vesting over several years."
        ],
        answer: "The directors' and shareholders' goals diverge; share-based pay over a long period would move the directors towards accepting the project."
      },
      traps: [
        { wrong: "Agency problems exist only in small companies.", right: "They are greatest where ownership is widely spread and separate from control, as in large listed companies." },
        { wrong: "Agency costs are the directors' salaries.", right: "They are the costs of goals diverging: monitoring, incentives and residual loss." },
        { wrong: "Directors always take too much risk.", right: "Undiversified directors on fixed pay may take too little." },
        { wrong: "Agency is only about shareholders and directors.", right: "It also arises between shareholders and lenders." }
      ],
      check: {
        q: "In agency theory, who are the principals of a listed company?",
        options: ["The directors", "The shareholders", "The employees"],
        answer: 1,
        why: "Shareholders own the company and appoint directors as their agents to run it."
      }
    },
    a3c: {
      cap: "Measuring objectives",
      tldr: "ROCE, ROE, EPS and DPS come from the accounts; total shareholder return adds the dividend to the change in share price.",
      icon: "chart",
      points: [
        { h: "Return on capital employed", t: "**ROCE = profit before interest and tax ÷ capital employed x 100.** Capital employed = equity + non-current liabilities (or total assets - current liabilities). It shows the return on all long-term finance." },
        { h: "Return on equity", t: "**ROE = profit after tax ÷ shareholders' equity x 100** (deduct any preference dividends first). It shows the return earned for the ordinary shareholders on their book stake." },
        { h: "Earnings per share", t: "**EPS = profit after tax (less preference dividends) ÷ number of ordinary shares.** Count shares, not share capital in $: $20m of $0.50 shares is 40m shares." },
        { h: "Dividend per share", t: "**DPS = total ordinary dividends ÷ number of ordinary shares.** Dividend yield = DPS ÷ share price x 100." },
        { h: "Total shareholder return", t: "**TSR = (closing price - opening price + dividend) ÷ opening price x 100.** It is the dividend yield plus the capital gain, both on the opening price." },
        { h: "Which shows wealth", t: "TSR measures what shareholders actually gained, so it is the best single check on **shareholder wealth**. ROCE, ROE and EPS are accounting measures and ignore risk." },
        { h: "Reading the results", t: "Compare with previous years, targets and similar companies. EPS can rise while TSR is negative, and ROE can rise just because more debt is used, so read it with gearing." }
      ],
      visual: {
        kind: "compare", title: "Five measures of performance",
        cols: ["Formula", "Shows"],
        rows: [
          { h: "ROCE", cells: ["PBIT ÷ (equity + non-current liabilities)", "Return on all long-term finance"] },
          { h: "ROE", cells: ["Profit after tax ÷ equity", "Return on the shareholders' book stake"] },
          { h: "EPS", cells: ["Earnings ÷ ordinary shares", "Profit earned per share"] },
          { h: "DPS", cells: ["Ordinary dividends ÷ ordinary shares", "Cash paid out per share"] },
          { h: "TSR", cells: ["(P1 - P0 + D) ÷ P0", "Shareholders' actual return in the year"] }
        ]
      },
      terms: [
        { t: "Return on capital employed", d: "Profit before interest and tax as a percentage of equity plus non-current liabilities." },
        { t: "Return on equity", d: "Profit after tax as a percentage of shareholders' equity." },
        { t: "Dividend per share", d: "Total ordinary dividends for the period divided by the number of ordinary shares." },
        { t: "Total shareholder return", d: "The dividend received plus the change in share price over a period, as a percentage of the price at the start." },
        { t: "Dividend yield", d: "Dividend per share as a percentage of the share price." }
      ],
      example: {
        scenario: "Caldervick Co: profit before interest and tax $13.2m, interest $1.2m, tax $2.4m. Equity $64m, long-term loans $24m. 48m ordinary shares; dividends paid $3.6m. Share price $2.40 at the start of the year and $2.58 at the end.",
        steps: [
          "ROCE = $13.2m ÷ ($64m + $24m) x 100 = 15.0%.",
          "Profit after tax = $13.2m - $1.2m - $2.4m = $9.6m; ROE = $9.6m ÷ $64m x 100 = 15.0%.",
          "EPS = $9.6m ÷ 48m = 20.0 cents; DPS = $3.6m ÷ 48m = 7.5 cents.",
          "TSR = ($2.58 - $2.40 + $0.075) ÷ $2.40 x 100 = $0.255 ÷ $2.40 x 100 = 10.6%."
        ],
        answer: "Caldervick earned 15% on its long-term capital and gave its shareholders a total return of 10.6% for the year."
      },
      traps: [
        { wrong: "ROCE uses profit after interest.", right: "Use profit before interest and tax, because capital employed includes debt." },
        { wrong: "Divide earnings by share capital in $.", right: "Divide by the number of shares: share capital ÷ nominal value per share." },
        { wrong: "TSR is based on the closing price.", right: "Divide by the opening price, the amount the shareholder had invested." },
        { wrong: "TSR is the change in share price.", right: "Add the dividend received." }
      ],
      check: {
        q: "A share was $4.00 at the start of the year and $4.20 at the end, and paid a dividend of $0.20. What is the total shareholder return?",
        options: ["5%", "10%", "9.5%"],
        answer: 1,
        why: "TSR = ($4.20 - $4.00 + $0.20) ÷ $4.00 = $0.40 ÷ $4.00 = 10%."
      }
    },
    a3d: {
      cap: "Rewards and rules",
      tldr: "Share options and performance pay tie directors to shareholders' interests; governance codes and listing rules add independent checks.",
      icon: "shield",
      points: [
        { h: "Share options", t: "The right to buy shares later at a fixed **exercise price**. Directors gain only if the share price rises, so their interests move towards shareholders'." },
        { h: "Limits of options", t: "Gains can come from a **general market rise**; options **under water** (price below exercise price) motivate no one; they **dilute** existing holdings; and limited downside may encourage too much risk." },
        { h: "Performance-related pay", t: "Bonuses on annual profit or EPS can push **short-termism** and flattering accounting choices. Long-term plans (for example TSR against rivals over three years) align better." },
        { h: "Governance codes", t: "Codes recommend splitting the **chair and chief executive** roles, **independent non-executive directors**, audit, remuneration and nomination **committees**, and regular re-election of directors." },
        { h: "Comply or explain", t: "Many codes are **principles-based**: a listed company must follow the code or explain to shareholders why it has not." },
        { h: "Listing rules", t: "A stock exchange's rules require prompt announcement of **price-sensitive information**, regular reports, and shareholder approval of major transactions, protecting outside investors." }
      ],
      visual: {
        kind: "compare", title: "Tools that align directors with shareholders",
        cols: ["How it helps", "Weakness"],
        rows: [
          { h: "Share options", cells: ["Pay rises with the share price", "Market-wide rises, dilution, under water"] },
          { h: "Annual profit bonus", cells: ["Rewards visible results", "Short-termism and accounting choices"] },
          { h: "Long-term incentive plan", cells: ["Rewards results over several years", "Complex; targets can be set too low"] },
          { h: "Independent non-executives", cells: ["Monitor executives, sit on committees", "Rely on information executives give"] },
          { h: "Listing rules", cells: ["Timely disclosure to all investors", "Apply only to listed companies"] }
        ]
      },
      terms: [
        { t: "Share option", d: "A right to buy a number of shares at a fixed price during a set future period." },
        { t: "Exercise price", d: "The fixed price at which the holder of a share option may buy the shares." },
        { t: "Non-executive director", d: "A board member who is not a manager of the company and can judge the executives independently." },
        { t: "Remuneration committee", d: "A board committee of independent non-executive directors that sets the pay of executive directors." },
        { t: "Comply or explain", d: "An approach where companies either follow a governance code or explain publicly why they have not." },
        { t: "Listing rules", d: "Rules a stock exchange sets for companies whose shares it lists, such as prompt disclosure of price-sensitive news." }
      ],
      example: {
        scenario: "Thorniwick Co grants its chief executive options over 300,000 shares at an exercise price of $3.00, exercisable in three years. The share price today is $3.00.",
        steps: [
          "If the price is $3.80 in three years, the gain on exercise = 300,000 x ($3.80 - $3.00) = $240,000.",
          "If the price is $2.60, the options are under water: worth nothing on exercise, and no longer an incentive.",
          "If the whole market rises by 25%, the price could reach $3.75 with no extra effort by the chief executive.",
          "A fix: options that vest only if TSR beats a group of rivals."
        ],
        answer: "Options tie pay to the share price but can reward luck and lose their pull when under water; relative targets help."
      },
      traps: [
        { wrong: "Share options cost shareholders nothing.", right: "Issuing new shares on exercise dilutes existing holdings." },
        { wrong: "Profit bonuses always align directors with shareholders.", right: "They can encourage short-term cuts and flattering accounting." },
        { wrong: "Governance codes are law everywhere.", right: "Many apply on a comply-or-explain basis through listing rules." },
        { wrong: "Executives should set their own pay.", right: "A remuneration committee of independent non-executives should." }
      ],
      check: {
        q: "Who should set the pay of executive directors under most governance codes?",
        options: ["The chief executive", "A remuneration committee of independent non-executive directors", "The finance director"],
        answer: 1,
        why: "Independent non-executives on a remuneration committee avoid executives deciding their own reward."
      }
    }
  },
  questions: [
    // a3a: stakeholders, their objectives and conflicts
    {
      id: "a3a-01", o: "a3a", type: "match", marks: 2, diff: 1,
      stem: "Match each stakeholder group of Ashlund Co to the objective it is most likely to hold.",
      rows: ["Lenders", "Employees", "Customers", "Suppliers"],
      cols: ["Good products at fair prices", "Prompt payment for goods supplied", "Interest and capital repaid on time", "Secure jobs and fair pay"],
      answer: [2, 3, 0, 1],
      why: "Lenders want their loans serviced and repaid, employees want security and fair pay, customers want value, and suppliers want to be paid promptly.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-02", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Pomvelle Co plans to pay a special dividend of $25m, funded by new borrowing. Which stakeholder group is most likely to object?",
      options: ["Its shareholders", "Its customers", "Its existing lenders", "Its suppliers of raw materials"],
      answer: 2,
      wrong: { 0: "Shareholders receive the dividend.", 1: "Customers are not directly affected by the payout.", 3: "Suppliers are affected only if the company later struggles to pay." },
      why: "Cash leaves the company and more debt ranks alongside existing loans, so the lenders' security is weaker while their return stays fixed. They may resist, or enforce covenants.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-03", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Hexley Co plans to close its home factory and move production abroad to cut costs. Which TWO groups' objectives conflict most with its shareholders' over this decision?",
      options: [
        "Employees at the factory",
        "The local community around the factory",
        "The company's institutional shareholders",
        "Customers who will pay lower prices"
      ],
      answer: [0, 1],
      wrong: { 2: "Institutional shareholders are shareholders; lower costs serve their interests.", 3: "Customers gain from lower prices, so their interests run with the plan." },
      why: "The workers lose jobs and the community loses jobs and local spending, while shareholders gain from lower costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-04", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a connected stakeholder of a company?",
      options: ["Its employees", "A local pressure group", "Its customers", "The national government"],
      answer: 2,
      wrong: { 0: "Employees work inside the company: internal stakeholders.", 1: "A pressure group has no commercial link: an external stakeholder.", 3: "Government is an external stakeholder." },
      why: "Connected stakeholders have a commercial or contractual link with the company: shareholders, customers, suppliers and lenders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-05", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Why might the lenders of a company object to it taking on a very risky project that its shareholders support?",
      options: [
        "Lenders receive a share of profits, which risky projects reduce",
        "Lenders are paid after shareholders if the company fails",
        "Lenders' interest rate falls when the company takes more risk",
        "Their return is fixed, so they bear losses but share no gains"
      ],
      answer: 3,
      wrong: { 0: "Lenders receive fixed interest, not a share of profits.", 1: "Lenders are paid before shareholders on a winding up.", 2: "More risk would, if anything, raise the rate lenders demand on new loans." },
      why: "If the project succeeds, shareholders keep the gain; if it fails, lenders may not be repaid. So a risky project can transfer value from lenders to shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-06", o: "a3a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about stakeholders true or false?",
      rows: [
        "Suppliers want prompt payment and continued orders.",
        "Government wants companies to pay their taxes and obey the law.",
        "Lenders share in the profits of a successful project.",
        "Directors' objectives are always the same as shareholders'."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Suppliers and government hold those objectives. Lenders receive fixed interest whatever the profit, and directors' goals can differ from shareholders': the agency problem.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-07", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Crennel Co's directors propose cutting prices by 10% to win market share, accepting lower profits for the next two years. During those two years, which stakeholder group gains most directly from the proposal?",
      options: ["Shareholders'", "Lenders'", "Government's", "Customers'"],
      answer: 3,
      wrong: { 0: "Shareholders bear lower profits during the two years, though they may gain later.", 1: "Lower profit gives lenders less cover for their interest.", 2: "Lower profit means less tax for the government." },
      why: "Customers gain at once from lower prices. Shareholders gain only if the extra market share brings higher cash flows later.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-08", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: Customers and shareholders may disagree over the prices a company charges. 2: Employees' and shareholders' objectives always conflict. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: both groups gain when the company does well.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: higher prices help shareholders at customers' expense." },
      why: "Price is a classic conflict between customers and shareholders. Employees and shareholders often gain together from success, so 'always' is wrong.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-09", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "In financial management, how does a company that aims to maximise shareholder wealth usually treat the objectives of its other stakeholders?",
      options: [
        "As constraints it must meet while pursuing shareholder wealth",
        "As equal objectives, each to be maximised alongside shareholder wealth",
        "As irrelevant unless the law requires them",
        "As more important than shareholder wealth"
      ],
      answer: 0,
      wrong: { 1: "A company cannot maximise several conflicting objectives at once.", 2: "Ignoring stakeholders harms long-term value, and many needs go beyond the law.", 3: "Shareholder wealth remains the primary objective." },
      why: "The primary objective is shareholder wealth, pursued within limits: paying staff fairly, treating customers well, meeting lenders' terms. Meeting these needs often supports value too.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-10", o: "a3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO objectives are most likely to be held by a company's trade suppliers?",
      options: [
        "Prompt payment of their invoices",
        "A high dividend each year",
        "Continued orders in future",
        "Low prices for the company's products",
        "A rising share price"
      ],
      answer: [0, 2],
      wrong: { 1: "Dividends go to shareholders.", 3: "Low product prices interest customers.", 4: "Share price growth interests shareholders." },
      why: "Suppliers want to be paid on time and to keep the business; they have no share in dividends or the share price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-11", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Grenholt Co plans to build a chemical plant beside a river close to a small town. Which stakeholder group is most likely to object to the plan on environmental grounds?",
      options: ["Its trade suppliers", "Its lenders", "Its customers", "The local community"],
      answer: 3,
      wrong: { 0: "Suppliers stand to gain new orders from the plant.", 1: "Lenders care about being repaid; pollution matters to them only if it threatens the company's ability to pay.", 2: "Customers are mainly concerned with products and prices." },
      why: "Local communities want jobs and a clean environment. They bear the risk of pollution from a plant on their doorstep, while the profits go to the shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-12", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT usually an objective of a company's lenders?",
      options: [
        "Interest paid on the due dates",
        "Capital repaid at maturity",
        "Growth in the share price",
        "Low risk of the company defaulting"
      ],
      answer: 2,
      wrong: { 0: "Interest is the lenders' return.", 1: "Repayment of capital is what lenders are owed.", 3: "Lenders want the company to stay able to pay." },
      why: "Lenders receive a fixed return and their capital back; share price growth benefits shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-13", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Staff at Norrabin Co are unhappy that their pay has been frozen while dividends have risen. Which measure would best reduce the conflict between employees and shareholders?",
      options: [
        "Raising the dividend again next year",
        "A profit-sharing scheme for employees",
        "Cutting the number of employees",
        "Publishing more detail on directors' pay"
      ],
      answer: 1,
      wrong: { 0: "A larger dividend widens the gap the staff object to.", 2: "Job cuts would deepen the conflict.", 3: "Disclosure of directors' pay does not change what employees receive." },
      why: "Profit sharing gives employees a stake in the results that drive shareholder returns, so both groups gain when the company does well.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-14", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Tollaver Co reject a project with a high positive NPV but a real chance of failure, because failure could cost them their jobs. Which conflict does this illustrate?",
      options: [
        "Shareholders and lenders",
        "Employees and customers",
        "Government and the community",
        "Directors and shareholders"
      ],
      answer: 3,
      wrong: { 0: "Lenders are not involved in the decision described.", 1: "Neither group's interests are described.", 2: "Neither group's interests are described." },
      why: "Shareholders would gain from the project's NPV and can diversify the risk; the directors put their own job security first. This is the agency problem between directors and shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-15", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "Vellan Co's loan agreement limits its gearing to 50%. Its directors propose a share buyback funded by new debt that would take gearing to 48%. Which statement is most accurate?",
      options: [
        "Lenders have no interest, because the covenant is not breached",
        "Shareholders lose, because a buyback always reduces their wealth",
        "Lenders' security is weakened, though the covenant still holds",
        "Employees gain directly from the higher gearing"
      ],
      answer: 2,
      wrong: { 0: "Lenders' interest is in risk, which rises as gearing approaches the limit.", 1: "A buyback need not reduce wealth; it returns cash to shareholders.", 3: "Higher gearing gives employees no direct gain and can raise risk to jobs." },
      why: "Replacing equity with debt leaves less equity cushion behind the lenders and moves the company close to its covenant, so their risk rises while their return stays fixed.",
      rev: ['solve', 'fact']
    },
    // a3b: agency theory
    {
      id: "a3b-01", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "In agency theory, the shareholders of a company are the ________ and its directors are the agents. Which word correctly completes this sentence?",
      options: ["stewards", "principals", "custodians", "trustees"],
      answer: 1,
      wrong: { 0: "Stewardship describes the directors' duty, not the owners' role.", 2: "Custodians hold assets safely for others; shareholders own the company.", 3: "Trustees hold property for others; shareholders own the company." },
      why: "Principals appoint agents to act on their behalf: shareholders appoint directors to run the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-02", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are agency costs borne by the shareholders of a listed company?",
      options: [
        "The cost of extra reporting to monitor the directors",
        "Interest paid on a bank loan",
        "The value lost when directors pursue their own goals",
        "The cost of raw materials",
        "Corporation tax on profits"
      ],
      answer: [0, 2],
      wrong: { 1: "Interest is the cost of debt finance, not of the agency problem.", 3: "Materials are an operating cost.", 4: "Tax is due whoever runs the company." },
      why: "Agency costs arise because the agents' goals may differ from the principals': the costs of monitoring the directors and the residual loss of value that remains.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-03", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "What is the basic cause of the agency problem in a large listed company?",
      options: [
        "The separation of ownership from control",
        "The use of debt finance",
        "The payment of dividends",
        "The need to publish financial statements"
      ],
      answer: 0,
      wrong: { 1: "Debt can create a second agency link, but it is not the basic cause.", 2: "Dividends are a way of returning cash, not the cause.", 3: "Publishing accounts helps to monitor directors; it does not cause the problem." },
      why: "Shareholders own the company but directors control it, and the directors' goals may differ from the owners'.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-04", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Match each item at Sorrelby Co to the type of agency cost it is.",
      rows: [
        "Fees paid to non-executive directors who oversee the executives",
        "The fee for an independent review of the directors' expense claims",
        "Value lost when directors pick a safe project over a better, riskier one",
        "Value lost on projects the directors back mainly to raise their own profile"
      ],
      cols: ["Monitoring cost", "Residual loss"],
      answer: [0, 0, 1, 1],
      why: "Monitoring costs pay for watching the agents; residual loss is the value still lost because directors' goals differ from shareholders', despite the monitoring.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-05", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Over five years the directors of Merrovane Co have bought eight businesses. Each purchase made the group larger and raised the directors' pay, but the share price is now lower than before the first purchase. What does this most likely show?",
      options: [
        "Goal congruence between directors and shareholders",
        "Empire building by the directors",
        "A conflict between lenders and shareholders",
        "Successful diversification of risk"
      ],
      answer: 1,
      wrong: { 0: "A falling share price shows the directors' goals and shareholders' have parted.", 2: "No dispute with lenders is described.", 3: "Shareholders can diversify themselves; the falling price shows value was lost." },
      why: "Empire building is growth pursued for managers' status and pay rather than value. It is a classic agency problem.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-06", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would best align the interests of Garvenna Co's directors with those of its shareholders?",
      options: [
        "A higher fixed salary for each director",
        "A bonus based on the revenue reported for this year alone",
        "Paying directors partly in shares held for several years",
        "Longer service contracts for the directors"
      ],
      answer: 2,
      wrong: { 0: "A fixed salary does not depend on results.", 1: "Revenue can rise while value falls, and one year encourages short-termism.", 3: "Longer contracts protect directors and weaken discipline." },
      why: "Shares held over several years make directors owners themselves, so they gain or lose with shareholders over the long term.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-07", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Agency problems arise partly because directors know more about the company than its shareholders do. 2: Agency problems can also arise between a company's shareholders and its lenders. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: directors acting for shareholders may take risks that harm lenders.", 1: "Statement 1 is also correct: information asymmetry is a cause.", 3: "Both are features of agency theory." },
      why: "Information asymmetry makes it hard to monitor directors. Lenders hand funds to a company run for shareholders, which may take risks at lenders' expense: another agency link.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-08", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "A bank lending to Felsmark Co fears that the directors, acting for shareholders, may pay out large dividends or borrow heavily elsewhere. What is the bank's most likely response?",
      options: [
        "Restrictive covenants in the loan agreement",
        "A seat on the remuneration committee",
        "Share options for the bank's own lending managers",
        "A lower interest rate on the loan"
      ],
      answer: 0,
      wrong: { 1: "Lenders do not sit on board committees.", 2: "Options would align the bank's staff, not Felsmark's directors.", 3: "A riskier borrower would pay more, not less." },
      why: "Covenants limit what the borrower can do, for example capping dividends or gearing, and so reduce the agency problem between shareholders and lenders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-09", o: "a3b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about agency theory true or false?",
      rows: [
        "Agency costs include the costs of monitoring the directors.",
        "Agency problems are greatest where a single owner also manages the company.",
        "Agency problems disappear once directors receive high salaries.",
        "The threat of takeover can reduce agency problems."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Monitoring is an agency cost. Agency problems are greatest where ownership is widely spread and separate from control; an owner-manager has no agent to watch. A high fixed salary does not tie pay to results. A falling share price invites takeover, which usually costs directors their jobs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-10", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Why may the directors of a company reject a risky project with a positive NPV that its shareholders would accept?",
      options: [
        "Directors always have better information about risk",
        "Shareholders cannot diversify, so they welcome risk",
        "Directors are paid by results, so they welcome any chance of taking risk",
        "Directors cannot diversify their jobs, so they may be more risk-averse"
      ],
      answer: 3,
      wrong: { 0: "Better information would not explain rejecting a project with a positive NPV.", 1: "Shareholders can hold diversified portfolios; that is why they accept the risk.", 2: "Results-based pay would encourage risk-taking, not explain avoiding it." },
      why: "A director's income and reputation depend on one company, while shareholders spread their wealth across many. So directors may avoid risks that are worthwhile for shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-11", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO actions by the directors of Lisvarne Co are examples of the agency problem?",
      options: [
        "Buying company jets mainly for their own travel",
        "Paying interest on the company's loans when due",
        "Rejecting a takeover bid at a large premium to protect their jobs",
        "Investing in a project with a positive NPV",
        "Publishing audited financial statements"
      ],
      answer: [0, 2],
      wrong: { 1: "Meeting contractual obligations serves the company.", 3: "Positive-NPV investment serves shareholders.", 4: "Publishing accounts is required and helps monitoring." },
      why: "Perks for the directors' own benefit and blocking a takeover that would pay shareholders a premium both put directors' interests ahead of shareholders'.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-12", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "How does an active market for takeovers help to reduce the agency problem?",
      options: [
        "Its low share price invites a bid, and directors may lose their jobs",
        "Takeovers always raise the pay of the target company's own directors",
        "Takeovers make shareholders responsible for running the company",
        "Takeovers remove the need for directors"
      ],
      answer: 0,
      wrong: { 1: "Directors of a taken-over company usually lose their posts.", 2: "Shareholders still delegate control to directors.", 3: "Every company still needs directors." },
      why: "When directors destroy value, the share price falls and a bidder can buy the company cheaply and replace them. The threat encourages directors to act for shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-13", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Directors of Berrivane Co, whose bonuses depend on this year's profit, have postponed essential maintenance and cut training. Which theory best explains their behaviour?",
      options: ["Pecking order theory", "Agency theory", "The efficient market hypothesis", "Modigliani and Miller's theory"],
      answer: 1,
      wrong: { 0: "Pecking order theory is about the order in which companies use sources of finance.", 2: "The efficient market hypothesis is about how prices reflect information.", 3: "Modigliani and Miller's theory is about gearing and the cost of capital." },
      why: "The directors are serving their own interest (this year's bonus) at the expense of long-term value: an agency problem created by a badly designed reward.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-14", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a way of reducing the agency problem between shareholders and directors?",
      options: [
        "Appointing independent non-executive directors",
        "Paying directors partly in shares held long term",
        "Shareholders voting each year on directors' re-election",
        "Paying directors a fixed salary unrelated to results"
      ],
      answer: 3,
      wrong: { 0: "Independent non-executives monitor the executives.", 1: "Share-based pay aligns directors with owners.", 2: "Re-election votes let shareholders remove poor directors." },
      why: "A fixed salary gives directors no stake in the results shareholders care about, so it does nothing to align their goals.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-15", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "When directors' own goals coincide with the goals of the shareholders, there is ________. Which words correctly complete this sentence?",
      options: ["information asymmetry", "residual loss", "empire building", "goal congruence"],
      answer: 3,
      wrong: { 0: "Information asymmetry is one party knowing more than the other.", 1: "Residual loss is value lost because goals differ.", 2: "Empire building is growth for the directors' own benefit." },
      why: "Goal congruence is the state that reward schemes and governance aim for: directors pursuing their own interests also serve shareholders.",
      rev: ['solve', 'fact']
    },
    // a3c: measuring the achievement of corporate objectives
    {
      id: "a3c-01", o: "a3c", type: "num", marks: 2, diff: 1,
      stem: "Drucella Co has profit before interest and tax of $6.5m. Its equity is $30m and its long-term loans are $12m. What is its return on capital employed? Give your answer as a percentage to one decimal place.",
      answer: { value: 15.5, dp: 1, unit: "%" },
      steps: [
        "Capital employed = $30m + $12m = $42m.",
        "ROCE = $6.5m ÷ $42m x 100 = 15.5%."
      ],
      why: "ROCE compares profit before interest and tax with all long-term finance, equity and debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-02", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Elvasty Co has the figures below. What is its return on equity?",
      table: { caption: "Elvasty Co, year just ended", head: ["Item", "$m"], rows: [["Profit before interest and tax", "6.0"], ["Profit after tax", "4.6"], ["Shareholders' equity", "28.0"], ["Long-term loans", "10.0"]] },
      options: ["12.1%", "16.4%", "21.4%", "15.8%"],
      answer: 1,
      wrong: { 0: "This divides profit after tax by equity plus loans.", 2: "This uses profit before interest and tax instead of profit after tax.", 3: "This is ROCE: profit before interest and tax over equity plus loans." },
      why: "ROE = profit after tax ÷ shareholders' equity = $4.6m ÷ $28.0m = 16.4%. It measures the return to ordinary shareholders on their book stake.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-03", o: "a3c", type: "num", marks: 2, diff: 2,
      stem: "Farnolt Co's profit after tax is $9.75m. It pays preference dividends of $0.6m and has 36m ordinary shares in issue. What is its earnings per share? Give your answer in cents to one decimal place.",
      answer: { value: 25.4, dp: 1, unit: "cents" },
      steps: [
        "Earnings for ordinary shareholders = $9.75m - $0.6m = $9.15m.",
        "EPS = $9.15m ÷ 36m = 25.4 cents."
      ],
      why: "Preference dividends are paid before ordinary shareholders, so they are deducted from profit after tax before dividing by the number of ordinary shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-04", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Garstelle Co made a profit before tax of $14.0m and paid tax of $3.5m. Its ordinary share capital is $20m, in shares of $0.50 each. There are no preference shares. What is its earnings per share?",
      options: ["52.50 cents", "35.00 cents", "26.25 cents", "70.00 cents"],
      answer: 2,
      wrong: { 0: "This divides by $20m of share capital as if it were the number of shares.", 1: "This uses profit before tax instead of profit after tax.", 3: "This uses profit before tax and divides by $20m instead of 40m shares." },
      why: "Number of shares = $20m ÷ $0.50 = 40m. Profit after tax = $14.0m - $3.5m = $10.5m. EPS = $10.5m ÷ 40m = 26.25 cents.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-05", o: "a3c", type: "num", marks: 2, diff: 2,
      stem: "Hamrell Co pays out 40% of its earnings as ordinary dividends. This year its earnings are $7.8m and it has 24m ordinary shares. What is its dividend per share? Give your answer in cents to one decimal place.",
      answer: { value: 13, dp: 1, unit: "cents" },
      steps: [
        "Total dividend = $7.8m x 40% = $3.12m.",
        "DPS = $3.12m ÷ 24m = 13.0 cents."
      ],
      why: "DPS is the total ordinary dividend divided by the number of ordinary shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-06", o: "a3c", type: "num", marks: 2, diff: 1,
      stem: "A share in Ivrington Co cost $5.20 at the start of the year. During the year it paid a dividend of $0.21, and at the end of the year the share price was $5.46. What was the total shareholder return for the year? Give your answer as a percentage to one decimal place.",
      answer: { value: 9, dp: 1, unit: "%" },
      steps: [
        "Capital gain = $5.46 - $5.20 = $0.26.",
        "Total return = $0.26 + $0.21 = $0.47.",
        "TSR = $0.47 ÷ $5.20 x 100 = 9.0%."
      ],
      why: "TSR adds the dividend to the change in share price and expresses the total as a percentage of the opening price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-07", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Jessavane Co's share price fell from $2.50 to $2.35 over the year, and it paid a dividend of $0.20 a share. What was the total shareholder return?",
      options: ["-6.0%", "14.0%", "2.1%", "2.0%"],
      answer: 3,
      wrong: { 0: "This ignores the dividend.", 1: "This adds the fall in price to the dividend instead of subtracting it.", 2: "This divides by the closing price instead of the opening price." },
      why: "TSR = ($2.35 - $2.50 + $0.20) ÷ $2.50 = $0.05 ÷ $2.50 = 2.0%. The dividend more than made up for the fall in price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-08", o: "a3c", type: "mc", marks: 2, diff: 3,
      stem: "Over the last year Kelvaro Co's EPS rose by 10%. Its share price fell from $4.00 to $3.52 and it paid a dividend of $0.20 a share. Which is the best conclusion about the objective of maximising shareholder wealth?",
      options: [
        "It was met, because EPS grew by 10%",
        "It was not met: total shareholder return was negative",
        "It was met, because a dividend was paid",
        "It cannot be judged without the return on capital employed"
      ],
      answer: 1,
      wrong: { 0: "EPS ignores risk and market value; it can rise while wealth falls.", 2: "The dividend did not make up for the fall in price.", 3: "ROCE is an accounting measure; TSR already shows shareholders' return." },
      why: "TSR = ($3.52 - $4.00 + $0.20) ÷ $4.00 = -7.0%. Shareholders lost wealth, whatever happened to EPS.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-09", o: "a3c", type: "match", marks: 2, diff: 1,
      stem: "Is each measure based only on figures from the accounts, or does it also use the share price?",
      rows: ["Return on capital employed", "Earnings per share", "Dividend yield", "Total shareholder return"],
      cols: ["Accounting figures only", "Uses the share price"],
      answer: [0, 0, 1, 1],
      why: "ROCE and EPS come from the accounts alone. Dividend yield and total shareholder return both use the market price of the share, so they reflect what investors think it is worth.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-10", o: "a3c", type: "num", marks: 2, diff: 2,
      stem: "Lanvrey Co has total assets of $85m and current liabilities of $17m. Its profit before interest and tax is $10.9m. What is its return on capital employed? Give your answer as a percentage to one decimal place.",
      answer: { value: 16, dp: 1, unit: "%" },
      steps: [
        "Capital employed = total assets - current liabilities = $85m - $17m = $68m.",
        "ROCE = $10.9m ÷ $68m x 100 = 16.0%."
      ],
      why: "Total assets less current liabilities equals equity plus non-current liabilities, so it is the same capital employed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-11", o: "a3c", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about these performance measures true or false?",
      rows: [
        "Return on equity is based on profit after tax.",
        "Return on capital employed uses profit after interest.",
        "Total shareholder return includes dividends and the change in share price.",
        "A rise in EPS always brings a rise in dividend per share."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "ROE uses profit after tax; ROCE uses profit before interest and tax; TSR adds the dividend to the price change; the dividend is a separate decision and need not move with EPS.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-12", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Which measure best shows how well managers used all the long-term funds invested in a business, however those funds were raised?",
      options: ["Return on equity", "Earnings per share", "Return on capital employed", "Dividend per share"],
      answer: 2,
      wrong: { 0: "ROE looks only at the shareholders' funds.", 1: "EPS is earnings per share, after interest on debt.", 3: "DPS shows the payout, a decision separate from performance." },
      why: "ROCE compares profit before interest and tax with equity plus debt, so it measures the return on all long-term capital regardless of the financing mix.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-13", o: "a3c", type: "num", marks: 2, diff: 3,
      stem: "Over the year, Merrisca Co's total shareholder return was 11% and its dividend yield, based on the opening share price, was 4%. The opening share price was $6.00. What was the closing share price? Give your answer in $ to two decimal places.",
      answer: { value: 6.42, dp: 2, unit: "$" },
      steps: [
        "TSR = dividend yield + capital gain, both on the opening price.",
        "Capital gain = 11% - 4% = 7%.",
        "Closing price = $6.00 x 1.07 = $6.42."
      ],
      why: "TSR splits into the dividend yield and the capital gain, each measured on the opening price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-14", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Nanterby Co has the figures below. What is its return on capital employed?",
      table: { caption: "Nanterby Co", head: ["Item", "$m"], rows: [["Equity", "45.0"], ["Long-term loan", "15.0"], ["Current liabilities", "8.0"], ["Profit before interest and tax", "9.0"], ["Interest", "1.2"]] },
      options: ["13.0%", "20.0%", "15.0%", "13.2%"],
      answer: 2,
      wrong: { 0: "This uses profit after interest ($7.8m).", 1: "This divides by equity only.", 3: "This includes current liabilities in capital employed." },
      why: "ROCE = PBIT ÷ (equity + long-term loan) = $9.0m ÷ $60.0m = 15.0%. Current liabilities are not long-term capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-15", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Orrevan Co's board wants one measure that shows whether it has met its objective of maximising shareholder wealth over the past year. Which is the most suitable?",
      options: ["Return on capital employed", "Earnings per share", "Dividend per share", "Total shareholder return"],
      answer: 3,
      wrong: { 0: "ROCE is an accounting return on all capital and ignores market value.", 1: "EPS can rise while the share price falls.", 2: "DPS shows only the cash paid out, not the change in share value." },
      why: "TSR combines the dividend and the change in share price: exactly what shareholders gained over the year.",
      rev: ['solve', 'fact']
    },
    // a3d: reward schemes and regulation
    {
      id: "a3d-01", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a weakness of share options as a way of rewarding directors?",
      options: [
        "Directors gain nothing if the share price rises",
        "Directors may gain from a market-wide rise they did not cause",
        "They tie directors' rewards to the company's share price",
        "They encourage directors to think about shareholder value"
      ],
      answer: 1,
      wrong: { 0: "Directors gain precisely when the share price rises.", 2: "Linking reward to the share price is the purpose of options, not a weakness.", 3: "That is the benefit options are meant to bring." },
      why: "Options reward any rise in the share price, including one caused by a rising market or falling interest rates rather than by the directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-02", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "The directors of Ormisk Co receive bonuses based on each year's reported profit. Which TWO behaviours might this encourage that harm shareholders?",
      options: [
        "Cutting research spending to raise this year's profit",
        "Choosing accounting policies that flatter profit",
        "Investing in projects with positive NPVs",
        "Controlling costs that add no value",
        "Disclosing price-sensitive news promptly"
      ],
      answer: [0, 1],
      wrong: { 2: "Positive-NPV investment helps shareholders.", 3: "Cutting wasteful costs helps shareholders.", 4: "Prompt disclosure is required and helps investors." },
      why: "Annual profit bonuses reward short-term results and reported figures, so they can encourage cuts that harm future cash flows and accounting choices that flatter profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-03", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Under most corporate governance codes, who should decide the pay of a listed company's executive directors?",
      options: [
        "The chief executive",
        "The finance director",
        "The executive directors as a group",
        "A remuneration committee of independent non-executive directors"
      ],
      answer: 3,
      wrong: { 0: "The chief executive's own pay would be at stake.", 1: "An executive should not set executives' pay.", 2: "Executives setting their own pay is what codes seek to prevent." },
      why: "Independent non-executives have no stake in executive pay, so a remuneration committee made up of them can set reward in shareholders' interests.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-04", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "Match each governance measure to the purpose it mainly serves.",
      rows: [
        "Splitting the roles of chair and chief executive",
        "An audit committee of independent non-executives",
        "A remuneration committee",
        "A nomination committee"
      ],
      cols: ["Oversee financial reporting and the auditors", "Set executive directors' pay", "Run the process of appointing directors", "Prevent too much power resting with one person"],
      answer: [3, 0, 1, 2],
      why: "A separate chair stops one person dominating the board; the audit committee oversees reporting and audit; the remuneration committee sets executive pay; the nomination committee leads board appointments.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-05", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: Stock exchange listing rules usually require shareholders to approve a listed company's major transactions. 2: Listing rules bind every company, whether or not its shares are listed. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: listing rules bind only the companies whose shares the exchange lists.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: approval of major transactions protects outside investors." },
      why: "Listing rules are the conditions a stock exchange sets for the companies it lists, such as prompt disclosure and shareholder approval of major transactions. Unlisted companies are not bound by them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-06", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a typical requirement of stock exchange listing rules?",
      options: [
        "Price-sensitive information must be announced to the market promptly",
        "Directors must hold at least half the company's shares",
        "Dividends must be paid every quarter",
        "Companies must not borrow more than their equity"
      ],
      answer: 0,
      wrong: { 1: "No such holding is required; most listed companies are widely held.", 2: "The dividend decision is the board's.", 3: "Gearing is not set by listing rules." },
      why: "Prompt, equal disclosure of price-sensitive news protects outside investors from directors' information advantage, reducing the agency problem.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-07", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Ruth, chief executive of Pendrick Co, holds options to buy 150,000 shares at $3.50 each in two years' time. The share price has fallen to $2.70. What is the main problem this creates for the reward scheme?",
      options: [
        "The options now dilute the holdings of the existing shareholders",
        "The options are under water and may no longer motivate Ruth",
        "The options must be exercised at once",
        "Ruth will gain more because the price has fallen"
      ],
      answer: 1,
      wrong: { 0: "Dilution happens only if options are exercised, which is unlikely below the exercise price.", 2: "The options are not exercisable for two years.", 3: "She gains only if the price rises above $3.50." },
      why: "With the price well below the exercise price the options are worthless on exercise, so Ruth may see little chance of a reward and the incentive is lost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-08", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Simone, a director of Quarlinde Co, holds options over 200,000 shares with an exercise price of $4.00. She exercises them when the share price is $5.20. What is her gain on exercise, before tax?",
      options: ["$240,000", "$1,040,000", "$800,000", "$1,840,000"],
      answer: 0,
      wrong: { 1: "This is the value of the shares at $5.20, ignoring the $4.00 she must pay.", 2: "This is what she pays to exercise, not her gain.", 3: "This adds what she pays to the value of the shares." },
      why: "Gain = number of options x (share price - exercise price) = 200,000 x ($5.20 - $4.00) = $240,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-09", o: "a3d", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about directors' reward and regulation true or false?",
      rows: [
        "Share options can dilute existing shareholdings when exercised.",
        "Bonuses based on annual profit always remove short-termism.",
        "Independent non-executive directors help to monitor executives.",
        "Listing rules aim to protect investors in listed companies."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "New shares issued on exercise dilute holdings; annual bonuses can encourage short-termism; independent non-executives monitor; listing rules protect investors.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-10", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Which performance measure for a directors' bonus scheme is most likely to align their interests with long-term shareholder wealth?",
      options: [
        "Revenue growth in the current year",
        "Earnings per share in the current year",
        "Total shareholder return against rivals over three years",
        "The number of businesses acquired"
      ],
      answer: 2,
      wrong: { 0: "Revenue can grow while value falls.", 1: "A one-year EPS target encourages short-termism and ignores risk.", 3: "Acquisitions count can reward empire building." },
      why: "TSR measures shareholders' actual return, comparing with rivals removes market-wide luck, and three years discourages short-term moves.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-11", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO features recommended by corporate governance codes help to reduce the agency problem?",
      options: [
        "Independent non-executive directors on the board",
        "The chief executive also acting as chair",
        "Regular re-election of directors by shareholders",
        "Executive directors setting their own pay",
        "Directors' service contracts of ten years"
      ],
      answer: [0, 2],
      wrong: { 1: "Combining the roles concentrates power; codes recommend splitting them.", 3: "Codes give pay to an independent remuneration committee.", 4: "Long contracts protect directors and make removal costly." },
      why: "Independent non-executives monitor the executives, and regular re-election lets shareholders remove directors who do not serve them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-12", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Why do corporate governance codes stress that non-executive directors should be independent?",
      options: [
        "So that they can run the company day to day",
        "So that their judgement of the executives is not compromised",
        "So that they can set their own pay",
        "So that they can replace the external auditors in reviewing the accounts"
      ],
      answer: 1,
      wrong: { 0: "Executives run the company; non-executives oversee them.", 2: "Their own pay is set by the board, often within limits shareholders approve.", 3: "External auditors are separate and still needed." },
      why: "Non-executives monitor the executives on shareholders' behalf, which works only if they have no ties that compromise their judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-13", o: "a3d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a likely effect of awarding share options to directors?",
      options: [
        "Directors' interests move closer to shareholders'",
        "Existing holdings may be diluted when the options are exercised",
        "Directors may favour riskier projects",
        "Directors' pay stops depending on the share price"
      ],
      answer: 3,
      wrong: { 0: "This is the intended effect.", 1: "New shares issued on exercise dilute existing holders.", 2: "Options gain from upside but share no downside below the exercise price, so they can encourage risk." },
      why: "Options make directors' reward depend more, not less, on the share price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-14", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Totterhaven Co is replacing its annual profit bonus with a long-term incentive plan that awards shares only if targets are met over three years. What is the main advantage?",
      options: [
        "It reduces the incentive for short-term decisions",
        "It guarantees directors a fixed reward",
        "It removes the need for a remuneration committee",
        "It means directors' pay no longer depends on results"
      ],
      answer: 0,
      wrong: { 1: "The award depends on meeting the targets.", 2: "A remuneration committee still designs and oversees the plan.", 3: "Pay depends on results over three years." },
      why: "Measuring over several years and paying in shares rewards lasting value rather than this year's figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-15", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Under a ________ approach, a listed company must either follow its corporate governance code or explain to shareholders why it has not. Which words correctly complete this sentence?",
      options: ["rules-based", "comply or explain", "mandatory", "self-regulatory"],
      answer: 1,
      wrong: { 0: "A rules-based approach requires compliance, with no option to explain.", 2: "Mandatory rules leave no room to explain departures.", 3: "Self-regulation describes who sets rules, not this choice." },
      why: "Comply or explain lets companies depart from a code where good reasons exist, provided they tell shareholders, who then judge the explanation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-16", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "The chief executive of Marrowgate Co owns 0.5% of its shares, and her salary and bonus rise with the size of the group. She proposes buying a larger competitor, which would double the group's revenue. Analysts estimate that the price offered is well above the competitor's value, so the deal has a negative NPV for Marrowgate's shareholders. What does agency theory say this situation shows?",
      options: [
        "Shareholders and lenders disagree about the level of risk",
        "Managers may pursue their own goals at shareholders' expense",
        "Goal congruence has been achieved between managers and owners",
        "The company has a duty of care to its employees"
      ],
      answer: 1,
      wrong: { 0: "The conflict here is between shareholders (principals) and managers (agents), not shareholders and lenders.", 2: "Goal congruence would mean the chief executive gains only when shareholders do; here she gains while they lose.", 3: "Employees are not the issue; the deal transfers value from shareholders to the manager's interests." },
      why: "In agency theory, managers act as agents for shareholders but may follow their own aims, such as size and pay, when these differ from shareholder wealth. Rewards linked to value, and monitoring, reduce this agency problem.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-16", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Extracts from the latest financial statements of Vandrel Co show: profit before tax $6.0m, tax $1.5m, profit after tax $4.5m, and ordinary dividends paid $1.8m. In the statement of financial position, ordinary share capital (shares of $0.50 nominal value) is $7.5m and the share premium is $3.0m. There are no preference shares. What is Vandrel Co's earnings per share?",
      options: ["30.0 cents", "60.0 cents", "40.0 cents", "18.0 cents"],
      answer: 0,
      wrong: { 1: "This treats the $7.5m nominal value as 7.5m shares; shares in issue = $7.5m ÷ $0.50 = 15m.", 2: "This uses profit before tax; EPS uses profit after tax.", 3: "This uses retained profit after dividends ($2.7m); EPS uses all profit for the year attributable to ordinary shareholders." },
      why: "Shares in issue = share capital ÷ nominal value = $7.5m ÷ $0.50 = 15m. EPS = profit after tax ÷ shares = $4.5m ÷ 15m = $0.30, or 30.0 cents. The share premium does not change the number of shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-16", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Lindqvist Co has granted its directors share options with an exercise price of $4.00, which can be exercised in three years' time if the directors are still employed. The share price today is $3.60. Consider these statements. 1: The options give the directors a gain only if the share price is above $4.00 when they can be exercised. 2: The options will keep the directors' interests in line with shareholders' whatever happens to the share price. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: if the price falls far below $4.00 the options may become worthless and lose their effect, and directors may also take extra risk.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: an option to buy at $4.00 is worth using only if the market price is higher." },
      why: "Share options reward directors for raising the share price, linking them to shareholders. The link is not complete: options far out of the money motivate little, the general market can move the price, and options reward gains but do not penalise losses.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a3-01", area: "a", o: ["a3a", "a3b", "a3c", "a3d"],
      scenario: "Brimstell Co is a listed company. Its executive directors receive annual bonuses based on growth in earnings per share, set by the chief executive. The directors now propose a share buyback funded by a new bank loan; they point out that it would lift EPS. The company's existing lenders have asked to discuss the proposal. Figures for the year just ended are below; tax is 25% of profit before tax.",
      table: { caption: "Brimstell Co, year just ended", head: ["Item", "Amount"], rows: [["Profit before interest and tax", "$18.6m"], ["Interest", "$3.0m"], ["Profit after tax", "$11.7m"], ["Shareholders' equity", "$80.0m"], ["Long-term loans", "$40.0m"], ["Ordinary shares in issue", "60m"], ["Ordinary dividends paid", "$5.4m"], ["Share price at start of year", "$3.20"], ["Share price at end of year", "$3.40"]] },
      items: [
        {
          id: "mtq-a3-01-1", type: "num", marks: 2, diff: 1,
          stem: "What was Brimstell's return on capital employed? Give your answer as a percentage to one decimal place.",
          answer: { value: 15.5, dp: 1, unit: "%" },
          steps: [
            "Capital employed = $80.0m + $40.0m = $120.0m.",
            "ROCE = $18.6m ÷ $120.0m x 100 = 15.5%."
          ],
          why: "ROCE uses profit before interest and tax over equity plus long-term loans.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-2", type: "num", marks: 2, diff: 2,
          stem: "What was Brimstell's total shareholder return for the year? Give your answer as a percentage to one decimal place.",
          answer: { value: 9.1, dp: 1, unit: "%" },
          steps: [
            "DPS = $5.4m ÷ 60m = $0.09.",
            "Total return per share = ($3.40 - $3.20) + $0.09 = $0.29.",
            "TSR = $0.29 ÷ $3.20 x 100 = 9.1%."
          ],
          why: "TSR adds the dividend per share to the change in share price, over the opening price.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What was Brimstell's return on equity?",
          options: ["19.5%", "14.6%", "23.3%", "13.0%"],
          answer: 1,
          wrong: { 0: "This uses profit before tax ($15.6m) instead of profit after tax.", 2: "This uses profit before interest and tax.", 3: "This divides profit before tax by equity plus loans." },
          why: "ROE = profit after tax ÷ equity = $11.7m ÷ $80.0m = 14.6%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-4", type: "mc", marks: 2, diff: 3,
          stem: "What is the main concern shareholders should have about the buyback proposal?",
          options: [
            "It would raise directors' bonuses without necessarily adding value",
            "It would reduce the number of shares and so lower EPS",
            "It would leave the company's gearing unchanged",
            "It would breach the listing rules on dividends"
          ],
          answer: 0,
          wrong: { 1: "Fewer shares raise EPS, which is why the directors favour it.", 2: "Replacing equity with debt raises gearing.", 3: "A buyback is not a dividend, and listing rules do not forbid one." },
          why: "With bonuses tied to EPS, the directors gain from a move that lifts EPS mechanically while adding financial risk. This is an agency problem, made worse because the chief executive sets the bonus.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Brimstell true or false?",
          rows: [
            "The lenders may object because a debt-funded buyback weakens their security.",
            "Under governance codes, the bonus scheme should be set by a remuneration committee of independent non-executives.",
            "A bonus based on total shareholder return against rivals would align directors better with shareholders.",
            "Brimstell's total shareholder return is measured by the change in its share price alone."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 0, 1],
          why: "More debt and less equity weaken lenders' cover; codes give executive pay to an independent committee; relative TSR measures shareholders' own return and removes market-wide luck. TSR adds the dividend to the change in share price.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
