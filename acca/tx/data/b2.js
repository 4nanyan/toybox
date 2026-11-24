// ACCA TX-UK part B2: Employment income and benefits. Original content (see acca/tools/FORMAT.md). Tax year 2025/26,
// Finance Act 2025; rates from acca/tx/data/rates.js.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).b2 = {
  lessons: {
    b2a: {
      cap: "Employed or not",
      tldr: "An employee works under a contract of service; the self-employed under a contract for services. Control, risk and obligations decide which.",
      icon: "people",
      points: [
        { h: "Two kinds of contract", t: "An **employee** works under a **contract of service** and is taxed on employment income through PAYE. A **self-employed** person works under a **contract for services** and is taxed on trading profits." },
        { h: "Control", t: "If the engager decides **what, how, when and where** the work is done, that points to employment. Choosing one's own methods and hours points to self-employment." },
        { h: "Obligations", t: "**Mutuality of obligation**: the engager must offer work and the worker must do it. This points to employment; freedom to refuse jobs points to self-employment." },
        { h: "Risk and reward", t: "Investing one's own money, putting right poor work at one's own cost, and being able to profit from managing the work well all point to **self-employment**." },
        { h: "Equipment and helpers", t: "Providing one's own major equipment, and the right to send a **substitute** or hire helpers, point to self-employment. Personal service with the engager's tools points to employment." },
        { h: "Other signs", t: "Holiday and sick pay, a pension, being part of the organisation and working for one engager for a long time point to employment. Many clients point to self-employment." },
        { h: "No single test", t: "The overall picture decides, not the label in the contract. Why it matters: the self-employed deduct expenses more easily and pay class 4 NIC instead of class 1." }
      ],
      visual: {
        kind: "compare", title: "Employment or self-employment",
        cols: ["Points to employment", "Points to self-employment"],
        rows: [
          { h: "Control", cells: ["Engager directs how and when", "Worker chooses methods and hours"] },
          { h: "Obligation", cells: ["Must offer and accept work", "Free to refuse jobs"] },
          { h: "Financial risk", cells: ["None: paid for time", "Own money at risk"] },
          { h: "Equipment", cells: ["Engager's tools", "Own major equipment"] },
          { h: "Substitution", cells: ["Must do the work personally", "May send a substitute"] },
          { h: "Benefits", cells: ["Holiday and sick pay", "None"] }
        ]
      },
      terms: [
        { t: "Contract of service", d: "The contract of an employee, whose earnings are employment income." },
        { t: "Contract for services", d: "The contract of a self-employed person, who is paid for a result and taxed on trading profits." },
        { t: "Mutuality of obligation", d: "The duty of the engager to offer work and of the worker to accept it, a sign of employment." },
        { t: "Substitution", d: "The right to send someone else to do the work, a sign of self-employment." }
      ],
      example: {
        scenario: "Gideon Pask designs packaging for Fernhollow Ltd. He works at Fernhollow's office three days a week on hours it sets, uses its computers, is paid a fixed monthly sum, must do the work himself and has no other clients.",
        steps: [
          "Control: Fernhollow sets his hours and place of work, pointing to employment.",
          "Risk: he is paid a fixed sum and risks none of his own money, pointing to employment.",
          "Equipment and substitution: he uses Fernhollow's computers and cannot send anyone else, pointing to employment.",
          "Clients: he works only for Fernhollow, pointing to employment."
        ],
        answer: "Taken together, Gideon is an employee: his pay is employment income taxed through PAYE, with class 1 NIC."
      },
      traps: [
        { wrong: "A contract that says 'self-employed' settles it.", right: "The facts of the working relationship decide, whatever the contract calls it." },
        { wrong: "One factor decides the case.", right: "No single factor decides: the factors are weighed together." },
        { wrong: "Part-time workers are self-employed.", right: "A part-time worker can be an employee; hours do not decide status." }
      ],
      check: {
        q: "Which factor points most clearly to self-employment?",
        options: ["Paid holiday", "The right to send a substitute", "Working set hours"],
        answer: 1,
        why: "Being free to send someone else to do the work shows there is no duty of personal service, a sign of self-employment."
      }
    },
    b2b: {
      cap: "When pay is taxed",
      tldr: "Employment income is taxed in the tax year it is received: the earlier of payment and entitlement, with extra rules for directors.",
      icon: "coins",
      points: [
        { h: "What is employment income", t: "Salary, wages, bonuses, commission, fees, tips and **taxable benefits**, less allowable deductions. All are taxed as **employment income** for the tax year (6 April to 5 April)." },
        { h: "The receipts basis", t: "Cash earnings are taxed in the tax year they are **received**: the **earlier** of the date of payment and the date the employee becomes **entitled** to payment." },
        { h: "Not when earned", t: "A bonus for a year that ends in one tax year but is paid in the next is taxed in the **later** year, when received, not in the year it was earned." },
        { h: "Directors: two more dates", t: "For a director, receipt is the earliest of payment, entitlement, the date it is **credited** in the company's records, and a date set by when the amount is **determined**." },
        { h: "Directors: determination", t: "If the amount for a period is determined **before** that period ends, it is received at the **end of the period**. If determined **after** it ends, it is received on the date it is determined." },
        { h: "Benefits", t: "Benefits are taxed in the tax year they are **provided**, by their cash equivalent (taxable value)." }
      ],
      visual: {
        kind: "flow", title: "Finding the tax year of a director's bonus",
        steps: [
          { h: "List the dates", t: "Paid, entitled, credited, and determined" },
          { h: "Determined before period end?", t: "Then use the last day of the period" },
          { h: "Determined after period end?", t: "Then use the date of determination" },
          { h: "Take the earliest", t: "The earliest date is the date of receipt" },
          { h: "Find the tax year", t: "6 April to 5 April that holds that date" }
        ]
      },
      terms: [
        { t: "Employment income", d: "Earnings from an employment (cash pay and taxable benefits) less allowable deductions." },
        { t: "Receipts basis", d: "The rule that employment income is taxed in the tax year in which it is received." },
        { t: "Tax year", d: "The year from 6 April to the following 5 April; 2025/26 runs from 6 April 2025 to 5 April 2026." }
      ],
      example: {
        scenario: "Imogen Tarrow is a director of Calderbright Ltd, whose year ends on 31 December. Her bonus for the year ended 31 December 2025 was determined at a board meeting on 10 March 2026, credited to her account on 20 March 2026 and paid on 30 April 2026.",
        steps: [
          "Paid: 30 April 2026. Credited: 20 March 2026.",
          "Determined on 10 March 2026, after the period ended on 31 December 2025, so this rule gives 10 March 2026.",
          "She became entitled to it when it was determined, 10 March 2026.",
          "The earliest date is 10 March 2026, which falls in 2025/26."
        ],
        answer: "The bonus is employment income of 2025/26, even though it was paid in 2026/27."
      },
      traps: [
        { wrong: "A bonus is taxed in the year it was earned.", right: "It is taxed in the tax year it is received under the receipts basis." },
        { wrong: "Use the latest of the dates.", right: "Receipt is the earliest of the relevant dates." },
        { wrong: "The director's rules apply to every employee.", right: "Only directors have the crediting and determination rules; for others it is payment or entitlement." }
      ],
      check: {
        q: "An employee's bonus is paid on 30 April 2026, the date she became entitled to it. In which tax year is it taxed?",
        options: ["2024/25", "2025/26", "2026/27"],
        answer: 2,
        why: "30 April 2026 falls in the tax year 6 April 2026 to 5 April 2027, which is 2026/27."
      }
    },
    b2c: {
      cap: "Employee expenses",
      tldr: "Employees deduct only costs wholly, exclusively and necessarily for the duties, business travel and any shortfall on approved mileage.",
      icon: "money",
      points: [
        { h: "The strict test", t: "An employee may deduct an expense only if it is incurred **wholly, exclusively and necessarily** in the performance of the duties. Costs that just help the employee do the job, or prepare for it, fail." },
        { h: "Business travel", t: "Travel **in the course of the duties**, and travel to a **temporary workplace**, is deductible, with the cost of meals and hotels on the trip." },
        { h: "Commuting is not", t: "Ordinary **commuting** between home and a permanent workplace is never deductible. A workplace is not temporary if the employee is expected to work there for more than **24 months**." },
        { h: "Other deductions", t: "Subscriptions to **professional bodies** approved by HMRC and relevant to the job, occupational pension contributions and payroll giving to charity are deductible." },
        { h: "Approved mileage allowances", t: "For business miles in their own car, employees may be paid **45p a mile** for the first 10,000 miles and **25p** a mile above that, tax-free (the approved amount)." },
        { h: "Paid more or less", t: "If the employer pays **more** than the approved amount, the excess is taxable employment income. If it pays **less**, the employee may **deduct the shortfall** (mileage allowance relief)." }
      ],
      visual: {
        kind: "flow", title: "Mileage allowance against the approved amount",
        steps: [
          { h: "Business miles only", t: "Leave out commuting miles" },
          { h: "Approved amount", t: "45p for the first 10,000 miles, 25p after" },
          { h: "Compare with pay", t: "Allowance paid by the employer" },
          { h: "Excess is taxed", t: "Paid more: add the excess to income" },
          { h: "Shortfall is relieved", t: "Paid less: deduct the shortfall" }
        ]
      },
      terms: [
        { t: "Wholly, exclusively and necessarily", d: "The test an employee's expense must pass to be deducted: spent only for, and needed by, the duties." },
        { t: "Temporary workplace", d: "A place an employee works at for a limited time or purpose; travel to it is deductible." },
        { t: "Approved mileage allowance payments", d: "Tax-free payments for business miles in an employee's own car: 45p a mile up to 10,000 miles, 25p after." },
        { t: "Mileage allowance relief", d: "A deduction for the amount by which an employer's mileage payments fall short of the approved amount." }
      ],
      example: {
        scenario: "Joachim Reede drives 13,000 business miles in his own car in 2025/26. His employer pays him 30p a mile.",
        steps: [
          "Approved amount: 10,000 x 45p = £4,500, plus 3,000 x 25p = £750; total £5,250.",
          "Paid: 13,000 x 30p = £3,900.",
          "Shortfall: £5,250 - £3,900 = £1,350."
        ],
        answer: "Joachim can deduct £1,350 from his employment income as mileage allowance relief."
      },
      traps: [
        { wrong: "Home to the usual office is business travel.", right: "That is ordinary commuting, which is never deductible." },
        { wrong: "All the miles get 45p.", right: "45p applies to the first 10,000 business miles in the tax year; 25p to the rest." },
        { wrong: "An allowance below the approved rate is taxable.", right: "It is tax-free, and the shortfall can be deducted." }
      ],
      check: {
        q: "An employee is paid exactly 45p a mile for 6,000 business miles. What is taxable?",
        options: ["Nothing", "£2,700", "£1,500"],
        answer: 0,
        why: "6,000 x 45p = £2,700, which equals the approved amount, so nothing is taxable and there is no shortfall to deduct."
      }
    },
    b2d: {
      cap: "PAYE and P11D",
      tldr: "Employers deduct tax and NIC under PAYE in real time, report benefits on P11D unless they payroll them, and pay penalties for late RTI.",
      icon: "book",
      points: [
        { h: "What PAYE does", t: "Under **Pay As You Earn**, the employer deducts income tax and employee class 1 NIC from each payment of cash pay and pays them to HMRC, so most employees owe nothing more." },
        { h: "Tax codes", t: "A **tax code** spreads the employee's allowances over the year: 1257L means £12,570 of tax-free pay. Taxable benefits **reduce** the code, so tax on them is collected through pay." },
        { h: "Real time information", t: "The employer sends a **Full Payment Submission (FPS)** on or before each payday. Tax and NIC for a tax month (ending on the 5th) are paid by the **22nd** if paid electronically." },
        { h: "Year-end forms", t: "**P60** (pay and tax for the year) to each employee by **31 May**. **P11D** (each employee's benefits) and **P11D(b)** (class 1A NIC) by **6 July** after the tax year. **P45** when an employee leaves." },
        { h: "Payrolling benefits", t: "An employer that registers **before the tax year starts** may **payroll** benefits: their value is added to taxable pay each payday, and no P11D is needed for them. Class 1A NIC is still reported on P11D(b)." },
        { h: "Late RTI penalties", t: "A late FPS draws a **monthly** penalty set by the number of employees: **1-9: £100; 10-49: £200; 50-249: £300; 250 or more: £400**. One penalty a month at most." },
        { h: "First failure free", t: "The **first** month with a late filing in each tax year draws **no** penalty; later months do." }
      ],
      visual: {
        kind: "compare", title: "Monthly penalty for late RTI filing",
        cols: ["Employees", "Penalty a month"],
        rows: [
          { h: "Small", cells: ["1 to 9", "£100"] },
          { h: "Medium", cells: ["10 to 49", "£200"] },
          { h: "Larger", cells: ["50 to 249", "£300"] },
          { h: "Largest", cells: ["250 or more", "£400"] }
        ]
      },
      terms: [
        { t: "PAYE", d: "Pay As You Earn: the system under which employers deduct income tax and NIC from pay and pay them to HMRC." },
        { t: "Full Payment Submission", d: "The real time report of pay and deductions an employer sends to HMRC on or before each payday." },
        { t: "Form P11D", d: "The annual return of the benefits and expenses provided to an employee, due by 6 July after the tax year." },
        { t: "Payrolling benefits", d: "Taxing benefits through PAYE each payday instead of reporting them on form P11D." },
        { t: "Tax code", d: "A code that tells the employer how much tax-free pay to allow; 1257L means £12,570." }
      ],
      example: {
        scenario: "Ludo Farrant's personal allowance is £12,570. He has a company car with a taxable benefit of £4,860 for 2025/26 that is not payrolled.",
        steps: [
          "Tax-free amount = £12,570 - £4,860 = £7,710.",
          "Drop the last digit: 771.",
          "Add the letter for a basic personal allowance: L."
        ],
        answer: "Ludo's tax code is 771L, so tax on the car benefit is collected through his pay during the year."
      },
      traps: [
        { wrong: "P11D is due by 31 May.", right: "P60 is due by 31 May; P11D and P11D(b) by 6 July." },
        { wrong: "The RTI penalty is charged for each late return.", right: "It is at most one penalty a month, and the first month in a tax year is free." },
        { wrong: "Payrolled benefits must still go on P11D.", right: "Payrolled benefits do not go on P11D; class 1A NIC still goes on P11D(b)." }
      ],
      check: {
        q: "By when must an employer give employees their P60 for 2025/26?",
        options: ["31 May 2026", "6 July 2026", "31 January 2027"],
        answer: 0,
        why: "Form P60 must be given to each employee by 31 May following the end of the tax year."
      }
    },
    b2e: {
      cap: "Benefits in kind",
      tldr: "Benefits are taxed at cash equivalents: cars by CO2 percentage, homes by annual value and cost, loans at 3.75%, assets at 20% a year.",
      icon: "money",
      points: [
        { h: "Car benefit", t: "**List price x CO2 percentage**, time-apportioned if available for part of the year (or unavailable for 30 days or more), less payments for private use. Capital contributions cut the list price by up to **£5,000**." },
        { h: "Finding the percentage", t: "55 g/km is **17%**; add **1% for each full 5 g/km** above, rounding the CO2 figure down to a multiple of 5, to at most **37%**. Diesel cars not meeting RDE2 add **4%**. Zero emission: **3%**." },
        { h: "Fuel benefit", t: "**£28,200 x the car's percentage**, if any private fuel is paid for. It is nil only if the employee repays **all** private fuel; a part repayment does not reduce it. Time-apportion only if withdrawn for good." },
        { h: "Vans", t: "A van with private use: **£4,020** a year, plus **£769** if private fuel is provided. Zero emission vans: nil. Home-to-work travel and insignificant private use give no benefit." },
        { h: "Living accommodation", t: "**Annual value** (or rent paid by the employer, if higher). If the employer owns it and cost plus improvements before the tax year exceed **£75,000**, add **(cost - £75,000) x 3.75%**. Job-related accommodation is exempt." },
        { h: "Beneficial loans", t: "Interest at the official rate, **3.75%**, less interest paid. Average method: mean of the balances at the start and end of the year. Exempt if all such loans total **£10,000 or less** throughout the year." },
        { h: "Assets", t: "Use of an asset: **20% of its market value** when first provided, each year. Gift after use: the **higher** of market value at the gift and original value less benefits already taxed, less any price paid." },
        { h: "Exempt benefits", t: "Workplace parking, one mobile phone, employer pension contributions, staff parties up to **£150** a head a year, trivial benefits up to **£50**, in-house sports facilities, removal costs up to £8,000." }
      ],
      visual: {
        kind: "compare", title: "The main benefits and their cash equivalent",
        cols: ["Benefit", "Cash equivalent"],
        rows: [
          { h: "Company car", cells: ["Car", "List price x CO2 percentage"] },
          { h: "Private fuel", cells: ["Car fuel", "£28,200 x the car's percentage"] },
          { h: "Van", cells: ["Van and fuel", "£4,020 plus £769 for fuel"] },
          { h: "Home", cells: ["Accommodation", "Annual value, plus 3.75% of cost over £75,000"] },
          { h: "Cheap loan", cells: ["Loan", "3.75% less interest paid"] },
          { h: "Use of asset", cells: ["Asset", "20% of market value a year"] }
        ]
      },
      terms: [
        { t: "Cash equivalent", d: "The taxable value of a benefit, added to employment income." },
        { t: "List price", d: "The price of a car when new, with its accessories, used to value the car benefit." },
        { t: "Official rate of interest", d: "The rate used to tax beneficial loans and accommodation costing over £75,000; 3.75% in the exam." },
        { t: "Annual value", d: "The rateable value of a property, the basic measure of the accommodation benefit." },
        { t: "Job-related accommodation", d: "Accommodation needed for the job, customary for it, or provided for security, which is not taxed." },
        { t: "Pool car", d: "A car shared by employees, used privately only incidentally and not kept at an employee's home, which is not taxed." }
      ],
      example: {
        scenario: "Marisol Quint has had a company car since 6 July 2025: petrol, list price £30,000, CO2 132 g/km. All her fuel is paid for. She pays £50 a month for private use of the car.",
        steps: [
          "CO2 132 rounds down to 130: 17% + (130 - 55) ÷ 5 = 17% + 15% = 32%.",
          "Car benefit for a full year: £30,000 x 32% = £9,600. Available 9 months (July to March): £9,600 x 9/12 = £7,200.",
          "Less her payments: 9 x £50 = £450, so car benefit = £6,750.",
          "Fuel benefit: £28,200 x 32% x 9/12 = £6,768. Her payments are for the car, so they do not reduce it."
        ],
        answer: "Marisol's taxable benefits for 2025/26 are £6,750 + £6,768 = £13,518."
      },
      traps: [
        { wrong: "Round the CO2 figure to the nearest 5.", right: "Round down to the next multiple of 5 below." },
        { wrong: "Paying for some private fuel cuts the fuel benefit.", right: "Only repaying all private fuel removes it; a part payment has no effect." },
        { wrong: "A loan of £12,000 is taxed only on £2,000.", right: "Once loans exceed £10,000, the whole loan is taxed." },
        { wrong: "Improvements made during the tax year count.", right: "Only improvements made before the start of the tax year are added to cost." },
        { wrong: "A staff party costing £160 a head is taxed on £10.", right: "Over £150 a head, the whole cost is taxable." }
      ],
      check: {
        q: "A petrol car has CO2 emissions of 98 g/km. What is its percentage for 2025/26?",
        options: ["25%", "26%", "34%"],
        answer: 0,
        why: "98 rounds down to 95: 17% + (95 - 55) ÷ 5 = 17% + 8% = 25%."
      }
    }
  },
  questions: [
    // b2a: employment or self-employment
    {
      id: "b2a-01", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "An employee works under a contract ________, while a self-employed person works under a contract ________. Which words correctly complete this sentence?",
      options: [
        "for services; of service",
        "of service; for services",
        "of employment; of trade",
        "for payment; for profit"
      ],
      answer: 1,
      wrong: { 0: "These are the right terms the wrong way round.", 2: "These are not the terms the law uses to tell the two apart.", 3: "Both kinds of worker are paid; the terms are of service and for services." },
      why: "An employee has a contract of service and is taxed on employment income; a self-employed person has a contract for services and is taxed on trading profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-02", o: "b2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following point towards a worker being self-employed?",
      options: [
        "The worker may send a substitute to do the work",
        "The worker is paid for holidays",
        "The worker must put right faulty work at their own cost",
        "The engager sets the worker's hours",
        "The worker uses tools the engager provides"
      ],
      answer: [0, 2],
      wrong: { 1: "Holiday pay is a typical employee right.", 3: "Control of hours by the engager points to employment.", 4: "Using the engager's equipment points to employment." },
      why: "A right of substitution shows no duty of personal service, and bearing the cost of putting work right is a financial risk: both are signs of self-employment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-03", o: "b2a", type: "match", marks: 2, diff: 1,
      stem: "Does each of the following facts point towards employment or towards self-employment?",
      rows: [
        "The worker is told how, when and where to do the work",
        "The worker provides their own expensive equipment",
        "The worker is entitled to sick pay",
        "The worker has many different clients"
      ],
      cols: ["Employment", "Self-employment"],
      answer: [0, 1, 0, 1],
      why: "Control and employee rights such as sick pay point to employment; investing in one's own equipment and working for many clients point to running a business.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-04", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Halvard Brisk is a plumber. He quotes a fixed price for each job, owns his van and tools, hires a helper when busy and works for many households. How is his income from plumbing taxed?",
      options: [
        "As employment income, through PAYE",
        "As employment income of each household",
        "As trading income, because he is self-employed",
        "As trading income only for jobs over a set price"
      ],
      answer: 2,
      wrong: { 0: "Nobody controls his work or pays him a wage; he runs his own business.", 1: "Households buy a result from him; they do not employ him.", 3: "All his plumbing income is from his trade, whatever the size of each job." },
      why: "Fixed prices (risk and the chance of profit), his own equipment, hired helpers and many customers all point to self-employment, so he is taxed on trading profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-05", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A worker who can increase profit by managing the work well points towards self-employment. (2) Working for one engager for several years proves that a worker is an employee. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a long engagement points to employment but proves nothing on its own.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the chance to profit from sound management is a sign of a business." },
      why: "Status is decided by weighing all the factors. The chance of profit from good management is one sign of self-employment; no single factor, such as length of engagement, is decisive.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-06", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT point towards a worker being an employee?",
      options: [
        "The engager must offer work and the worker must accept it",
        "The worker is paid by the hour for time worked",
        "The worker bears a loss if a job overruns its fixed price",
        "The worker is treated as part of the engager's staff"
      ],
      answer: 2,
      wrong: { 0: "Mutual obligation to offer and accept work points to employment.", 1: "Pay for time worked, with no risk, points to employment.", 3: "Being part of the organisation points to employment." },
      why: "Bearing the loss on an overrunning fixed-price job is financial risk, a sign of self-employment, not employment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-07", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Oriel Hambly signs a contract with Mistral Fold Ltd that calls her a 'self-employed consultant'. She works full-time at its office on hours it sets, under a manager, with paid holiday, and cannot send anyone in her place. How is she likely to be taxed?",
      options: [
        "As self-employed, because the contract says so",
        "As self-employed, because she is a consultant",
        "As an employee only if she works over 40 hours a week",
        "As an employee, because the facts point to employment"
      ],
      answer: 3,
      wrong: { 0: "The label in a contract does not decide status; the facts of the relationship do.", 1: "A job title does not decide status.", 2: "There is no hours test; a part-time worker can also be an employee." },
      why: "Control by a manager, set hours, paid holiday and personal service all point to employment. HMRC and the courts look at how the work is really done, not the label.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-08", o: "b2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following point towards a worker being an employee?",
      options: [
        "The worker is part of the engager's organisation",
        "The worker invests their own money in the work",
        "The worker can hire helpers at their own expense",
        "The worker receives a pension from the engager",
        "The worker can refuse any job offered"
      ],
      answer: [0, 3],
      wrong: { 1: "Investing one's own money is financial risk, a sign of self-employment.", 2: "Hiring and paying helpers points to running a business.", 4: "Freedom to refuse work shows no mutual obligation, a sign of self-employment." },
      why: "Being integrated into the organisation and receiving employee benefits such as a pension are typical of a contract of service.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-09", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "In deciding employment status, what does 'mutuality of obligation' mean?",
      options: [
        "The engager must offer work and the worker must accept it",
        "Both parties must sign a written contract",
        "The worker and the engager share any losses",
        "Either party may end the contract at any time without notice"
      ],
      answer: 0,
      wrong: { 1: "Status does not depend on a written contract.", 2: "Sharing losses would describe a partnership, not this test.", 3: "Notice terms are a separate matter from mutual obligation." },
      why: "Mutuality of obligation is a duty on the engager to provide work and on the worker to do it, which points to employment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-10", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about employment status true or false?",
      rows: [
        "A worker with only one client cannot be self-employed.",
        "Providing one's own major equipment points to self-employment.",
        "A self-employed person pays class 4 NIC on profits.",
        "An employee's pay is taxed through PAYE."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "One client points to employment but does not rule out self-employment. Own equipment is a business sign. The self-employed pay class 4 NIC on profits; employees have tax and NIC deducted under PAYE.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-11", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Nestor Gale works as a driver. Which of the following, on its own, would point most strongly to him being self-employed?",
      options: [
        "He is paid weekly",
        "He works only on weekdays",
        "He drives a lorry his engager owns and insures",
        "He owns the lorry and pays its running costs"
      ],
      answer: 3,
      wrong: { 0: "How often a worker is paid does not show who bears the risk.", 1: "Working days say nothing about status.", 2: "Using the engager's vehicle points to employment." },
      why: "Owning and running the lorry means he provides major equipment and bears financial risk, both signs of self-employment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-12", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Why does it matter for tax whether a worker is employed or self-employed?",
      options: [
        "Only the self-employed pay income tax",
        "Expenses are deductible under different tests, and the NIC differs",
        "Employees are taxed at lower rates of income tax",
        "Only employees may claim the personal allowance"
      ],
      answer: 1,
      wrong: { 0: "Both pay income tax: on employment income or on trading profits.", 2: "The same income tax rates apply to both.", 3: "Both are entitled to the personal allowance." },
      why: "Employees deduct only costs that are wholly, exclusively and necessarily for the duties and pay class 1 NIC; the self-employed deduct costs wholly and exclusively for the trade and pay class 4 NIC.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-13", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Priya Selwick translates documents. She is paid per document, uses her own computer, works when she chooses, takes work from five agencies and may refuse any job. One agency, Saltmarsh Kite Ltd, sends her most of her work. What is her status with Saltmarsh Kite?",
      options: [
        "Self-employed, as the factors overall point to a business",
        "Employed, because Saltmarsh Kite sends most of her work",
        "Employed, because she is paid by the piece",
        "Self-employed only for agencies other than Saltmarsh Kite"
      ],
      answer: 0,
      wrong: { 1: "Having one main customer is only one factor and is outweighed here.", 2: "Payment by result, not by time, points to self-employment.", 3: "Her way of working is the same for every agency, so her status is the same." },
      why: "Her own equipment, choice of hours, several clients, freedom to refuse work and payment by result all point to self-employment, even though one agency is her main customer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-14", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Ilsa Brand is found to be an employee of Kestrel Vane Ltd. Which NIC is due on her pay?",
      options: [
        "Class 4 NIC paid by Ilsa only",
        "Class 1A NIC paid by Kestrel Vane only",
        "No NIC, as she works part-time",
        "Class 1 NIC paid by Ilsa and by Kestrel Vane"
      ],
      answer: 3,
      wrong: { 0: "Class 4 is paid by the self-employed on trading profits.", 1: "Class 1A is the employer's NIC on taxable benefits, not on cash pay.", 2: "Part-time pay is still subject to class 1 NIC above the thresholds." },
      why: "Cash earnings of an employee bear class 1 NIC: primary (employee) contributions deducted from pay and secondary contributions paid by the employer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-15", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a sign that a worker carries financial risk, pointing to self-employment?",
      options: [
        "The worker is paid a fixed salary",
        "The worker must fix faulty work in their own time without pay",
        "The worker's expenses are all refunded by the engager each month",
        "The worker is paid overtime for extra hours"
      ],
      answer: 1,
      wrong: { 0: "A fixed salary means no risk to the worker.", 2: "Refunded expenses leave the worker with no cost at risk.", 3: "Overtime pay rewards time, not good management or risk." },
      why: "Having to put work right at one's own cost means the worker can lose money on a job, a financial risk typical of a business.",
      rev: ['solve', 'fact']
    },
    // b2b: when employment income is taxed
    {
      id: "b2b-01", o: "b2b", type: "num", marks: 2, diff: 2,
      stem: "Rosalind Mear is an employee (not a director) of Lumen Arch Ltd. Her salary was £42,000 a year until 31 December 2025 and £45,000 a year from 1 January 2026. She was paid, and became entitled to, a bonus of £3,000 for the year ended 31 December 2024 on 30 April 2025, and a bonus of £4,200 for the year ended 31 December 2025 on 30 April 2026. What is her employment income for 2025/26? Give your answer to the nearest £.",
      answer: { value: 45750, dp: 0, unit: "£" },
      steps: [
        "Salary: 6 April to 31 December 2025, 9 months x £42,000 ÷ 12 = £31,500.",
        "Salary: 1 January to 5 April 2026, 3 months x £45,000 ÷ 12 = £11,250.",
        "Bonus received on 30 April 2025 (2025/26): £3,000. The bonus received on 30 April 2026 falls in 2026/27.",
        "Total = £31,500 + £11,250 + £3,000 = £45,750."
      ],
      why: "Under the receipts basis each bonus is taxed in the tax year it is received, not the year it relates to; salary is taxed as it is earned month by month.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-02", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "For an employee who is not a director, when is a cash bonus treated as received for income tax?",
      options: [
        "When the work it rewards was done",
        "At the end of the employer's accounting period",
        "At the earlier of payment and entitlement to payment",
        "At the later of payment and entitlement to payment"
      ],
      answer: 2,
      wrong: { 0: "Employment income follows the receipts basis, not the date it was earned.", 1: "The end of the period matters only for a director's pay determined before the period ends.", 3: "It is the earlier of the two dates, not the later." },
      why: "The receipts basis treats earnings as received at the earlier of the time of payment and the time the employee becomes entitled to payment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-03", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Stellan Brode is a director of Pennyroyal Ltd, whose accounting year ends on 31 March. His bonus for the year ended 31 March 2026 was determined by the board on 20 March 2026, credited to his account on 15 April 2026 and, under his contract, became payable and was paid on 31 May 2026. When is it treated as received?",
      options: [
        "20 March 2026",
        "31 March 2026",
        "15 April 2026",
        "31 May 2026"
      ],
      answer: 1,
      wrong: { 0: "Determination before the period ends gives the end of the period, not the date of the meeting; the dates before that are not receipt.", 2: "The crediting date is later than 31 March 2026, so it is not the earliest.", 3: "Payment is the latest of the dates." },
      why: "For a director, an amount determined before the end of the period it relates to is received at the end of that period, 31 March 2026, the earliest relevant date. It is taxed in 2025/26.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-04", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Thea Wickens is a director of Quellbright Ltd (year end 31 December). Her bonus for the year ended 31 December 2025 was determined on 12 May 2026, credited to her account on 20 May 2026, and became payable and was paid on 30 June 2026. In which tax year is it taxed?",
      options: ["2024/25", "2025/26", "2026/27", "2027/28"],
      answer: 2,
      wrong: { 0: "2024/25 ended on 5 April 2025, before any of the dates.", 1: "The bonus was earned in 2025 but employment income is taxed when received.", 3: "All the dates fall before 5 April 2027." },
      why: "Determined after the period ended, so the determination date applies: 12 May 2026, the earliest of the dates, in 2026/27.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-05", o: "b2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are taxed as employment income?",
      options: [
        "Tips received by a waiter from customers",
        "Interest on an employee's own savings account",
        "A dividend on shares the employee owns in the employer",
        "Commission paid on sales the employee made",
        "Rent from letting the employee's own flat"
      ],
      answer: [0, 3],
      wrong: { 1: "Interest is savings income, not earnings from the job.", 2: "A dividend is income from owning shares, taxed as dividend income.", 4: "Rent is property income." },
      why: "Employment income covers all earnings from the job, including tips and commission, as well as salary and benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-06", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Ulric Doyle, an employee, earns commission of £2,400 on sales made in March 2026. Under his contract he becomes entitled to it on 30 April 2026, when it is paid. Which is correct?",
      options: [
        "It is employment income of 2025/26, when the sales were made",
        "It is employment income of 2026/27, when it is received",
        "It is split between 2025/26 and 2026/27",
        "It is trading income, as it depends on sales"
      ],
      answer: 1,
      wrong: { 0: "Earning it in March does not make it received then; he had no entitlement until 30 April.", 2: "Earnings are not time-apportioned; they are taxed when received.", 3: "Commission from a job is employment income, not trading income." },
      why: "Under the receipts basis, the earlier of payment and entitlement is 30 April 2026, which falls in 2026/27.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-07", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Verity Sandal, a director, has a bonus credited to her current account with the company on 2 April 2026, which she is entitled to draw, and draws, on 10 June 2026. The amount was determined on 25 March 2026, after the period it relates to had ended. In which tax year is it taxed?",
      options: [
        "2026/27, when she drew it",
        "2026/27, when it was credited",
        "2024/25, when the period it relates to ended",
        "2025/26, when it was determined"
      ],
      answer: 3,
      wrong: { 0: "Payment is not the earliest date here.", 1: "2 April 2026 falls in 2025/26 anyway, and the determination date is earlier.", 2: "The end of the period is used only if the amount is determined before the period ends." },
      why: "Determined after the period ended, so it is received no later than 25 March 2026, the earliest of the dates. That falls in 2025/26.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-08", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Wilf Orme earns a salary of £36,000 a year. He receives a bonus of £2,500 on 1 June 2025, relating to the year ended 31 March 2025, and a company car with a taxable benefit of £3,100 for 2025/26. What is his employment income for 2025/26?",
      options: ["£36,000", "£38,500", "£39,100", "£41,600"],
      answer: 3,
      wrong: { 0: "This leaves out both the bonus and the car benefit.", 1: "This leaves out the car benefit, which is also employment income.", 2: "This leaves out the bonus, received in 2025/26." },
      why: "Employment income = salary £36,000 + bonus received in 2025/26 £2,500 + car benefit £3,100 = £41,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-09", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Xanthe Coyle is an employee, not a director. For each bonus, in which tax year is it taxed? Each was paid on the date she became entitled to it.",
      rows: [
        "Paid 2 April 2026, for the year ended 31 December 2025",
        "Paid 8 April 2026, for the year ended 31 December 2025",
        "Paid 1 May 2025, for the year ended 31 December 2024"
      ],
      cols: ["2024/25", "2025/26", "2026/27"],
      answer: [1, 2, 1],
      why: "Each bonus falls in the tax year that holds its date of receipt: 2 April 2026 and 1 May 2025 are in 2025/26; 8 April 2026 is in 2026/27. The year the bonus relates to does not matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-10", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A benefit is taxed in the tax year in which it is provided. (2) A director's bonus is never taxed before it is paid. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: crediting or determination can make a director's bonus received before it is paid.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: benefits are taxed in the year they are enjoyed." },
      why: "Benefits are taxed for the tax year in which they are provided. For a director, receipt can come earlier than payment through crediting to the account or the determination rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-11", o: "b2b", type: "num", marks: 2, diff: 2,
      stem: "Yorick Penn, an employee, was paid a salary of £3,000 a month throughout 2025/26. He received a bonus of £4,000 on 30 June 2025 (for the year ended 31 March 2025) and became entitled to be paid a bonus of £5,000 for the year ended 31 December 2025 on 1 March 2026, but it was not paid until 15 April 2026. What is his employment income for 2025/26? Give your answer to the nearest £.",
      answer: { value: 45000, dp: 0, unit: "£" },
      steps: [
        "Salary: 12 x £3,000 = £36,000.",
        "Bonus received 30 June 2025: £4,000.",
        "Bonus: he became entitled on 1 March 2026, earlier than payment, so it is received in 2025/26: £5,000.",
        "Total = £36,000 + £4,000 + £5,000 = £45,000."
      ],
      why: "Receipt is the earlier of payment and entitlement. Entitlement on 1 March 2026 brings the second bonus into 2025/26, although it was paid in 2026/27.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-12", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT taxed as employment income of an employee?",
      options: [
        "A bonus paid by the employer",
        "The taxable value of a company car",
        "Profits from a market stall the employee runs at weekends",
        "Fees paid to the employee for work done in the job"
      ],
      answer: 2,
      wrong: { 0: "A bonus is earnings from the employment.", 1: "Taxable benefits form part of employment income.", 3: "Fees for the work of the job are earnings." },
      why: "Profits of a separate business run by the employee are trading income, taxed under the rules for the self-employed, not as earnings of the employment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-13", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Zelda Hume is a director of Quillon Ltd, whose year ends on 30 September. Her bonus for the year ended 30 September 2025 was determined on 15 August 2025, credited to her account on 1 November 2025, and became payable and was paid on 1 December 2025. When is it treated as received?",
      options: [
        "15 August 2025",
        "1 November 2025",
        "1 December 2025",
        "30 September 2025"
      ],
      answer: 3,
      wrong: { 0: "Determination before the period ends gives the end of the period, not the meeting date.", 1: "Crediting came after 30 September 2025, so it is not the earliest.", 2: "Payment is the latest of the dates." },
      why: "The amount was determined before the period ended, so it is received at the end of the period, 30 September 2025, the earliest relevant date (in 2025/26).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-14", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Lior Ashdown, an employee who is not a director, asks his employer for an advance of £1,500 of his April 2026 salary. It is paid to him on 27 March 2026; under his contract he becomes entitled to April's salary on 30 April 2026. In which tax year is the £1,500 taxed?",
      options: ["2024/25", "2025/26", "2026/27", "Split between 2025/26 and 2026/27"],
      answer: 1,
      wrong: { 0: "2024/25 ended on 5 April 2025, before the advance was paid.", 2: "The work is done and entitlement arises in 2026/27, but the money was paid earlier, in 2025/26.", 3: "Earnings are not apportioned between tax years; they are taxed when received." },
      why: "Under the receipts basis, earnings are received at the earlier of payment and entitlement. Payment on 27 March 2026 comes first, so the advance is taxed in 2025/26.",
      rev: ['solve', 'fact']
    },
    // b2c: employee expenses and mileage allowances
    {
      id: "b2c-01", o: "b2c", type: "num", marks: 2, diff: 1,
      stem: "Anouk Pryor drives 14,000 business miles in her own car in 2025/26. Her employer pays her 35p a mile. How much can she deduct from her employment income as mileage allowance relief? Give your answer to the nearest £.",
      answer: { value: 600, dp: 0, unit: "£" },
      steps: [
        "Approved amount: 10,000 x 45p = £4,500, plus 4,000 x 25p = £1,000; total £5,500.",
        "Paid: 14,000 x 35p = £4,900.",
        "Shortfall = £5,500 - £4,900 = £600."
      ],
      why: "When the employer pays less than the approved amount, the employee may deduct the shortfall from employment income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-02", o: "b2c", type: "mc", marks: 2, diff: 1,
      stem: "Barnaby Selk drives 8,000 business miles in his own car in 2025/26 and his employer pays him 50p a mile. What is the effect on his employment income?",
      options: [
        "£400 is added as taxable income",
        "£4,000 is added as taxable income",
        "£400 is deducted",
        "Nothing, as mileage payments are exempt"
      ],
      answer: 0,
      wrong: { 1: "Only the excess over the approved amount is taxable, not the whole payment.", 2: "A deduction arises only when the employer pays less than the approved amount.", 3: "Payments are exempt only up to the approved amount." },
      why: "Approved amount = 8,000 x 45p = £3,600. Paid 8,000 x 50p = £4,000. The excess of £400 is taxable employment income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-03", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Celia Montrose drives 2,000 miles commuting and 9,000 business miles in her own car in 2025/26. Her employer pays 45p a mile for all 11,000 miles. What amount is taxable?",
      options: ["£4,950", "£200", "£900", "Nil"],
      answer: 2,
      wrong: { 0: "This treats the whole payment as taxable.", 1: "This treats all 11,000 miles as business miles, with 25p for the 1,000 above 10,000.", 3: "Commuting miles are not business miles, so paying for them is not covered." },
      why: "Only business miles qualify: approved amount = 9,000 x 45p = £4,050. Paid 11,000 x 45p = £4,950. Taxable excess = £900.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-04", o: "b2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following can an employee deduct from employment income?",
      options: [
        "A subscription to an HMRC-approved professional body relevant to the job",
        "The cost of travelling from home to the permanent office",
        "Suits bought to wear at work",
        "Hotel costs on a business trip to a client",
        "Evening classes taken to qualify for a better job"
      ],
      answer: [0, 3],
      wrong: { 1: "Ordinary commuting is never deductible.", 2: "Ordinary clothing gives warmth and decency as well, so it is not exclusively for the duties.", 4: "Training to get a better job is not incurred in performing the current duties." },
      why: "Approved professional subscriptions are specifically deductible, and the costs of business travel, including hotels, are deductible.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-05", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Edwin Tarr normally works at his employer's office. For 18 months he is sent to work full-time at a client's site, after which he will return to the office. Can he deduct the cost of travelling from home to the client's site?",
      options: [
        "No, because he travels from home",
        "Yes, because the site is a temporary workplace",
        "No, because he works there full-time",
        "Yes, but only the miles beyond his usual commute"
      ],
      answer: 1,
      wrong: { 0: "Travel from home to a temporary workplace is business travel.", 2: "Full-time work there is allowed as long as it is not expected to last more than 24 months.", 3: "The whole journey to a temporary workplace qualifies under the rules taught here." },
      why: "A workplace attended for a limited period is temporary unless the work there is expected to last more than 24 months. 18 months is within the limit, so the travel is deductible.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-06", o: "b2c", type: "num", marks: 2, diff: 2,
      stem: "Freya Holm drives 12,500 business miles in her own car in 2025/26. Her employer pays her 40p a mile. What is her mileage allowance relief? Give your answer to the nearest £.",
      answer: { value: 125, dp: 0, unit: "£" },
      steps: [
        "Approved amount: 10,000 x 45p = £4,500, plus 2,500 x 25p = £625; total £5,125.",
        "Paid: 12,500 x 40p = £5,000.",
        "Shortfall = £5,125 - £5,000 = £125."
      ],
      why: "Mileage allowance relief is the approved amount less the amount the employer pays, when the employer pays less.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-07", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "To be deductible, an employee's expense (other than travel) must be incurred wholly, exclusively and ________ in the performance of the duties. Which word correctly completes this sentence?",
      options: ["reasonably", "necessarily", "regularly", "personally"],
      answer: 1,
      wrong: { 0: "The test is stricter than reasonableness.", 2: "How often the cost arises does not matter.", 3: "The cost must be needed by the duties, not simply paid by the employee." },
      why: "The employee test is wholly, exclusively and necessarily in the performance of the duties, stricter than the test for the self-employed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-08", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Gareth Lune's employer pays him no mileage allowance. He drives 16,000 business miles in his own car in 2025/26. What can he deduct?",
      options: ["£7,200", "£4,000", "£6,000", "Nil"],
      answer: 2,
      wrong: { 0: "This charges all 16,000 miles at 45p; only the first 10,000 get 45p.", 1: "This charges all the miles at 25p.", 3: "He can claim relief for the whole approved amount when nothing is paid." },
      why: "Approved amount = 10,000 x 45p + 6,000 x 25p = £4,500 + £1,500 = £6,000. Nothing is paid, so the whole £6,000 is deductible.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-09", o: "b2c", type: "match", marks: 2, diff: 2,
      stem: "Hester Vail is an employee. Is each of the following deducted in computing her taxable employment income?",
      rows: [
        "Train fares from her office to a meeting at a supplier",
        "Her annual subscription to a gym near the office",
        "Her own contributions to her employer's occupational pension scheme",
        "The cost of her daily bus to the office"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Travel in the course of the duties and occupational pension contributions are deductible. A gym is personal, and commuting to the permanent workplace is never deductible.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-10", o: "b2c", type: "mc", marks: 2, diff: 3,
      stem: "Idris Cope is sent to a new office of his employer for what is expected to be three years, after which he will return to his old office. Can he deduct the cost of travel from home to the new office?",
      options: [
        "Yes, because he will return to his old office",
        "Yes, for the first 24 months only",
        "No, because a posting expected to last over 24 months is not temporary",
        "No, because travel to any office of his employer is always ordinary commuting"
      ],
      answer: 2,
      wrong: { 0: "Returning later does not help: the expected length of the posting decides.", 1: "If the posting is expected from the start to exceed 24 months, no part of it qualifies.", 3: "Travel to another office can be business travel if the posting is temporary." },
      why: "A workplace is not temporary if the employee is expected to work there for more than 24 months. The new office is treated as his permanent workplace, so the journey is commuting.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-11", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Jolene Marsh drives 10,800 business miles in her own car in 2025/26 and is paid 40p a mile by her employer. Which is correct?",
      options: [
        "£380 is taxable",
        "£500 may be deducted",
        "£540 may be deducted",
        "£380 may be deducted"
      ],
      answer: 3,
      wrong: { 0: "She is paid less than the approved amount, so there is a deduction, not a charge.", 1: "This looks only at the first 10,000 miles; on the other 800 she is paid 40p against an approved 25p, which cuts the shortfall by £120.", 2: "This charges all 10,800 miles at 45p; above 10,000 miles the approved rate is 25p." },
      why: "Approved amount = 10,000 x 45p + 800 x 25p = £4,500 + £200 = £4,700. Paid 10,800 x 40p = £4,320. The shortfall of £380 is deductible as mileage allowance relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-12", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Mileage payments up to the approved amount are tax-free. (2) Approved mileage rates apply to an employee's travel between home and their permanent workplace. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the approved rates cover business miles, and commuting is not business travel.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: payments up to the approved amount are not taxed." },
      why: "Payments for business miles up to 45p (first 10,000) and 25p (after) are tax-free. Commuting miles are not business miles.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-13", o: "b2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT deductible from an employee's employment income?",
      options: [
        "A donation to charity under a payroll giving scheme",
        "Meals bought while working away on a business trip",
        "A newspaper subscription to keep up with current affairs",
        "A subscription to an HMRC-approved body relevant to the job"
      ],
      answer: 2,
      wrong: { 0: "Payroll giving donations are deductible.", 1: "Subsistence on business travel is part of the deductible travel cost.", 3: "Approved professional subscriptions are deductible." },
      why: "General reading to keep informed helps the employee but is not incurred wholly, exclusively and necessarily in performing the duties.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-14", o: "b2c", type: "num", marks: 2, diff: 3,
      stem: "Kasimir Dunne drives 11,000 miles in his own car in 2025/26, of which 1,500 are commuting and the rest business miles. His employer pays him 50p a mile for the business miles only. What amount is taxable? Give your answer to the nearest £.",
      answer: { value: 475, dp: 0, unit: "£" },
      steps: [
        "Business miles = 11,000 - 1,500 = 9,500.",
        "Paid: 9,500 x 50p = £4,750.",
        "Approved amount: 9,500 x 45p = £4,275 (all within the first 10,000 business miles).",
        "Taxable excess = £4,750 - £4,275 = £475."
      ],
      why: "The approved amount is based on business miles only. Paying 50p a mile is 5p above the approved rate on each of 9,500 miles: £475 is taxable.",
      rev: ['solve', 'fact']
    },
    // b2d: PAYE, payrolling, P11D and RTI penalties
    {
      id: "b2d-01", o: "b2d", type: "mc", marks: 2, diff: 1,
      stem: "By what date must an employer file form P11D for the benefits it provided to employees in 2025/26?",
      options: ["31 May 2026", "6 July 2026", "22 July 2026", "31 January 2027"],
      answer: 1,
      wrong: { 0: "31 May is the deadline for giving employees their P60.", 2: "22 July is the date for paying class 1A NIC electronically.", 3: "31 January is the online filing date for self-assessment returns." },
      why: "Forms P11D and P11D(b) for a tax year are due by 6 July after it ends.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-02", o: "b2d", type: "mc", marks: 2, diff: 1,
      stem: "Under real time information, when must an employer send HMRC a Full Payment Submission?",
      options: [
        "Within 14 days after each payday",
        "By the 22nd of the month after each payday",
        "On or before each payday",
        "Once a year, by 31 May"
      ],
      answer: 2,
      wrong: { 0: "There is no 14-day period after payday for the FPS.", 1: "The 22nd is the date for paying the tax electronically, not for reporting pay.", 3: "Annual reporting was replaced by real time reporting." },
      why: "An FPS reporting pay and deductions is due on or before the date each employee is paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-03", o: "b2d", type: "num", marks: 2, diff: 2,
      stem: "Lena Strand's personal allowance for 2025/26 is £12,570. Her employer provides a car with a taxable benefit of £5,940 and medical insurance with a taxable benefit of £860; neither is payrolled. What is the number in her tax code (ignore the letter)?",
      answer: { value: 577, dp: 0, unit: "" },
      steps: [
        "Tax-free amount = £12,570 - £5,940 - £860 = £5,770.",
        "The code drops the last digit: 577."
      ],
      why: "Benefits not payrolled are collected through PAYE by reducing the tax code: allowances less benefits, with the last digit removed (577L).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-04", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Tidewell Ltd has 30 employees. In 2025/26 it files its Full Payment Submission late in three different months, once in each month, and has no other late filings. What is its total penalty for late filing for 2025/26?",
      options: ["£600", "£400", "£200", "£300"],
      answer: 1,
      wrong: { 0: "This charges all three months; the first month with a failure in a tax year is free.", 2: "This charges only one month; two months are penalised.", 3: "£300 a month applies to 50 to 249 employees." },
      why: "With 10 to 49 employees the penalty is £200 a month. The first month with a late filing in the tax year is free, so two months are penalised: 2 x £200 = £400.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-05", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Halberd Ltd pays its staff under PAYE and pays HMRC electronically. By what date must it pay the income tax and NIC deducted from pay in the tax month 6 January to 5 February 2026?",
      options: ["5 February 2026", "19 February 2026", "28 February 2026", "22 February 2026"],
      answer: 3,
      wrong: { 0: "This is the last day of the tax month, not the payment date.", 1: "The 19th is the date for payment by cheque.", 2: "There is no month-end payment date under PAYE." },
      why: "PAYE deducted in a tax month (ending on the 5th) is due by the 22nd of that month if paid electronically.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-06", o: "b2d", type: "mr", marks: 2, diff: 2,
      stem: "Verdigrove Ltd registered to payroll its employees' car benefits from 2025/26. Which TWO of the following are correct?",
      options: [
        "The value of each car benefit is added to taxable pay each payday",
        "The car benefits must still be reported on form P11D",
        "It had to register before 6 April 2025",
        "Class 1A NIC is no longer due on the car benefits",
        "Employees must claim the tax on their cars through self-assessment"
      ],
      answer: [0, 2],
      wrong: { 1: "Payrolled benefits are not reported on P11D.", 3: "Class 1A NIC is still due and is reported on P11D(b).", 4: "Payrolling collects the tax through PAYE, so no separate claim is needed." },
      why: "Payrolling taxes benefits through PAYE in real time, so no P11D is needed for them; an employer must register before the start of the tax year in which it payrolls.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-07", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) An employee who leaves part-way through the tax year should receive form P45. (2) An employer must give each employee form P60 by 6 July after the tax year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the P60 deadline is 31 May; 6 July is the P11D deadline.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a leaver receives a P45." },
      why: "A P45 shows a leaver's pay and tax to date. P60, the year-end summary, is due by 31 May.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-08", o: "b2d", type: "match", marks: 2, diff: 2,
      stem: "Match each form to what it reports.",
      rows: ["P11D", "P60", "P45", "P11D(b)"],
      cols: ["Benefits of one employee", "Year-end pay and tax", "Pay and tax to the date of leaving", "Class 1A NIC due"],
      answer: [0, 1, 2, 3],
      why: "P11D lists an employee's benefits; P60 summarises the year's pay and tax; P45 is given to a leaver; P11D(b) is the employer's return of class 1A NIC on benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-09", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Rookhaven Ltd has 260 employees. In 2025/26 it files late in May, twice in August and once in November. What is its total penalty?",
      options: ["£1,600", "£800", "£1,200", "£900"],
      answer: 1,
      wrong: { 0: "This charges each of the four late filings; at most one penalty arises a month, and the first month is free.", 2: "This charges all three months, ignoring that the first month with a failure is free.", 3: "This uses £300 a month, the rate for 50 to 249 employees, and charges all three months." },
      why: "250 or more employees: £400 a month. Three months had late filings (May, August, November); May, the first, is free. Two months x £400 = £800.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-10", o: "b2d", type: "mc", marks: 2, diff: 1,
      stem: "What does the tax code 1257L tell an employer?",
      options: [
        "To deduct tax at 12.57% of pay",
        "To allow £1,257 of tax-free pay for the year",
        "To allow £12,570 of tax-free pay for the year",
        "To deduct £1,257 of tax each month"
      ],
      answer: 2,
      wrong: { 0: "A code is not a rate of tax.", 1: "The code drops the last digit, so 1257 stands for £12,570.", 3: "A code gives tax-free pay, not an amount of tax." },
      why: "The number is the tax-free amount with its last digit removed, so 1257L gives £12,570 a year, the personal allowance, spread over the paydays.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-11", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Mossgrove Ltd has 8 employees. In 2025/26 its only late Full Payment Submission is in October. What penalty is due for late filing?",
      options: ["Nil", "£100", "£200", "£400"],
      answer: 0,
      wrong: { 1: "£100 is the monthly rate for 1 to 9 employees, but the first failure in a tax year is free.", 2: "£200 is the rate for 10 to 49 employees.", 3: "£400 is the rate for 250 or more employees." },
      why: "The first month in a tax year with a late filing draws no penalty, so a single late month costs nothing.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-12", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Why is a taxable benefit that is not payrolled usually deducted in working out an employee's tax code?",
      options: [
        "So that tax on the benefit is collected through PAYE during the year",
        "So that the employer pays the tax on the benefit",
        "So that the benefit becomes exempt",
        "So that the employee pays the class 1A NIC that is due on it"
      ],
      answer: 0,
      wrong: { 1: "The tax is still the employee's; the code collects it from their pay.", 2: "Adjusting the code does not change whether the benefit is taxable.", 3: "Class 1A NIC is paid by the employer, not the employee." },
      why: "Reducing the code lowers tax-free pay, so the extra tax on the benefit is collected from cash pay through the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-13", o: "b2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT done by an employer under PAYE?",
      options: [
        "Deducting income tax from employees' pay",
        "Deducting employee class 1 NIC from pay",
        "Paying the deductions to HMRC",
        "Filing employees' self-assessment tax returns"
      ],
      answer: 3,
      wrong: { 0: "Deducting income tax is the core of PAYE.", 1: "Employee NIC is deducted with the tax.", 2: "The employer pays what it deducts to HMRC each month." },
      why: "An employee who must file a self-assessment return does so personally; the employer's role is to deduct tax and NIC, pay them over and report under RTI.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-14", o: "b2d", type: "mc", marks: 2, diff: 3,
      stem: "Saffronby Ltd has 60 employees. In 2025/26 it files late in June and in September. In 2024/25 it had also filed late once. What is its penalty for 2025/26?",
      options: ["£600", "£300", "£400", "£200"],
      answer: 1,
      wrong: { 0: "This charges both months; the first month with a failure in each tax year is free.", 2: "£400 a month applies to 250 or more employees.", 3: "£200 a month applies to 10 to 49 employees." },
      why: "50 to 249 employees: £300 a month. The free first failure applies in each tax year, so June 2025 is free whatever happened in 2024/25; September costs £300.",
      rev: ['solve', 'fact']
    },
    // b2e: benefits
    {
      id: "b2e-01", o: "b2e", type: "num", marks: 2, diff: 1,
      stem: "Magnus Fell has a petrol company car available all year in 2025/26. Its list price was £28,400 and its CO2 emissions are 117 g/km. He pays nothing for it. What is his car benefit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 8236, dp: 0, unit: "£" },
      steps: [
        "117 g/km rounds down to 115 g/km.",
        "Percentage = 17% + (115 - 55) ÷ 5 = 17% + 12% = 29%.",
        "Car benefit = £28,400 x 29% = £8,236."
      ],
      why: "The car benefit is list price x the CO2 percentage: 17% at 55 g/km plus 1% for each full 5 g/km above.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-02", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Nell Barrow is provided with a diesel company car from 6 August 2025. The car does not meet the RDE2 standard; its list price was £31,000 and its CO2 emissions are 102 g/km. What is her car benefit for 2025/26?",
      options: ["£5,373", "£6,200", "£9,300", "£6,975"],
      answer: 1,
      wrong: { 0: "This leaves out the 4% diesel supplement (26% instead of 30%).", 2: "This charges a full year, though the car was available for only 8 months.", 3: "This apportions over 9 months; 6 August to 5 April is 8 months." },
      why: "102 rounds down to 100: 17% + 9% = 26%, plus 4% for a diesel not meeting RDE2 = 30%. £31,000 x 30% x 8/12 = £6,200.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-03", o: "b2e", type: "num", marks: 2, diff: 2,
      stem: "Osric Wynn has a petrol company car all year in 2025/26: list price £22,500, CO2 63 g/km. His employer pays for all his fuel, including private fuel. Osric pays his employer £40 a month for private use of the car and £600 in the year towards his private fuel. What are his total car and fuel benefits for 2025/26? Give your answer to the nearest £.",
      answer: { value: 8646, dp: 0, unit: "£" },
      steps: [
        "63 g/km rounds down to 60: 17% + 1% = 18%.",
        "Car benefit = £22,500 x 18% = £4,050, less 12 x £40 = £480: £3,570.",
        "Fuel benefit = £28,200 x 18% = £5,076. The £600 is only part of his private fuel, so it does not reduce the fuel benefit.",
        "Total = £3,570 + £5,076 = £8,646."
      ],
      why: "Payments for private use of the car reduce the car benefit; the fuel benefit is removed only if all private fuel is repaid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-04", o: "b2e", type: "mc", marks: 2, diff: 1,
      stem: "Pippa Lorne has a hybrid company car all year in 2025/26, with CO2 emissions of 38 g/km and an electric range of 45 miles. Its list price was £38,000. What is her car benefit?",
      options: ["£1,140", "£6,080", "£5,700", "£3,420"],
      answer: 3,
      wrong: { 0: "3% is for cars with zero emissions or an electric range of 130 miles or more.", 1: "16% is for cars of 51 to 54 g/km.", 2: "15% is for hybrids with an electric range under 30 miles." },
      why: "For a hybrid of 1 to 50 g/km the electric range sets the percentage: 40 to 69 miles is 9%. £38,000 x 9% = £3,420.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-05", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Ruben Hale's employer provides a van, which he may use privately, and pays for all his fuel, including private fuel. The van is not zero emission and is available all year. What are his van benefits for 2025/26?",
      options: ["£4,020", "£769", "£4,789", "Nil, as a van is a business vehicle"],
      answer: 2,
      wrong: { 0: "This leaves out the van fuel benefit for private fuel.", 1: "This is the van fuel benefit only.", 3: "A van with more than insignificant private use is taxed." },
      why: "A van available for private use is taxed at £4,020, and private fuel adds £769: £4,789.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-06", o: "b2e", type: "num", marks: 2, diff: 2,
      stem: "Sabine Clere lives in a house owned by her employer, which bought it in 2019 for £255,000 and spent £16,000 extending it in 2023. She moved in in 2020. The annual value is £7,200 and she pays her employer rent of £250 a month. The house is not job-related. What is her accommodation benefit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 11550, dp: 0, unit: "£" },
      steps: [
        "Basic benefit: annual value £7,200.",
        "Cost plus improvements before the tax year = £255,000 + £16,000 = £271,000.",
        "Additional benefit = (£271,000 - £75,000) x 3.75% = £196,000 x 3.75% = £7,350.",
        "Less rent paid: 12 x £250 = £3,000. Benefit = £7,200 + £7,350 - £3,000 = £11,550."
      ],
      why: "When the employer owns accommodation costing more than £75,000, the excess is charged at the official rate of 3.75%, on top of the annual value; rent the employee pays reduces the benefit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-07", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Tobias Marr's employer rents a flat for him at £1,100 a month and lets him live in it all of 2025/26 free of charge. The flat's annual value is £6,500. It is not job-related. What is his accommodation benefit?",
      options: ["£13,200", "£6,500", "£19,700", "Nil, as the employer does not own the flat"],
      answer: 0,
      wrong: { 1: "When the employer pays rent higher than the annual value, the rent is used.", 2: "The benefit is the higher of the two, not both added together.", 3: "Rented accommodation is still a benefit; only the additional cost-based charge needs the employer to own it." },
      why: "The basic benefit is the higher of the annual value (£6,500) and the rent paid by the employer (12 x £1,100 = £13,200). No additional benefit arises, as the employer does not own the flat.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-08", o: "b2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following employees are given job-related accommodation, which is not taxed?",
      options: [
        "A caretaker who must live on the site to look after the building",
        "A sales manager given a flat near the head office",
        "A finance director given a house as part of her pay package",
        "A diplomat housed in a guarded residence because of threats to his safety",
        "An employee given a flat because he lives far away"
      ],
      answer: [0, 3],
      wrong: { 1: "Being near the office is convenient but not necessary for the duties.", 2: "A house as part of a pay package is a reward, not needed for the job.", 4: "Distance from home does not make accommodation job-related." },
      why: "Accommodation is job-related if needed for the proper performance of the duties (the caretaker), customary and better for the job, or provided because of a special threat to security (the diplomat).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-09", o: "b2e", type: "num", marks: 2, diff: 2,
      stem: "Una Breck lives all year in a furnished house owned by her employer, which it bought for £70,000. The annual value is £5,400. The furniture was worth £12,000 when first provided, and the employer paid £1,800 for her heating and electricity in 2025/26. The house is not job-related. What are her total accommodation-related benefits for 2025/26? Give your answer to the nearest £.",
      answer: { value: 9600, dp: 0, unit: "£" },
      steps: [
        "Annual value: £5,400. Cost does not exceed £75,000, so there is no additional benefit.",
        "Furniture: 20% x £12,000 = £2,400.",
        "Heating and electricity paid by the employer: £1,800.",
        "Total = £5,400 + £2,400 + £1,800 = £9,600."
      ],
      why: "Furniture is an asset made available, taxed at 20% of its market value; bills the employer pays are taxed at their cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-10", o: "b2e", type: "num", marks: 2, diff: 1,
      stem: "Vance Ruddle's employer lent him £36,000 on 6 April 2025 at 1.5% interest a year, which he pays. Nothing was repaid in 2025/26. What is his taxable loan benefit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 810, dp: 0, unit: "£" },
      steps: [
        "Interest at the official rate: £36,000 x 3.75% = £1,350.",
        "Interest paid: £36,000 x 1.5% = £540.",
        "Benefit = £1,350 - £540 = £810."
      ],
      why: "A beneficial loan is taxed on interest at the official rate of 3.75% less the interest actually paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-11", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Willa Strode had an interest-free loan of £50,000 from her employer on 6 April 2025. She repaid £20,000 on 6 October 2025. Using the average method, what is her loan benefit for 2025/26?",
      options: ["£1,875", "£1,125", "£1,500", "Nil, as half the loan was repaid"],
      answer: 2,
      wrong: { 0: "This uses the opening balance for the whole year.", 1: "This uses the closing balance for the whole year.", 3: "A loan over £10,000 is taxed whatever is repaid during the year." },
      why: "Average balance = (£50,000 + £30,000) ÷ 2 = £40,000. Benefit = £40,000 x 3.75% = £1,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-12", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Aldous Penrice has an interest-free loan of £12,000 from his employer throughout 2025/26. He has no other loans from his employer. What is his loan benefit?",
      options: ["£75", "Nil", "£375", "£450"],
      answer: 3,
      wrong: { 0: "This taxes only the £2,000 above £10,000; once the limit is passed the whole loan is taxed.", 1: "The exemption applies only if loans total £10,000 or less throughout the year.", 2: "This taxes £10,000; the whole £12,000 is taxed." },
      why: "Loans exceeding £10,000 are taxed in full: £12,000 x 3.75% = £450.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-13", o: "b2e", type: "num", marks: 2, diff: 2,
      stem: "From 6 July 2025, Bettina Crale's employer let her use a home cinema system that it bought new for £4,500. What is her benefit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 675, dp: 0, unit: "£" },
      steps: [
        "Annual benefit = 20% x £4,500 = £900.",
        "Available for 9 months (July to March): £900 x 9/12 = £675."
      ],
      why: "The use of an asset is taxed at 20% of its market value when first provided, time-apportioned for part of the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-14", o: "b2e", type: "num", marks: 2, diff: 3,
      stem: "On 6 April 2023 Cyril Ashby's employer bought a sound system for £3,000 and let him use it. On 6 April 2025 it gave him the system, then worth £900, and he paid £200 for it. What is his benefit on the transfer, taxed in 2025/26? Give your answer to the nearest £.",
      answer: { value: 1600, dp: 0, unit: "£" },
      steps: [
        "Benefits already taxed for use: 2 years x 20% x £3,000 = £1,200.",
        "Original value less benefits taxed: £3,000 - £1,200 = £1,800.",
        "Higher of £1,800 and market value at transfer £900 = £1,800.",
        "Less price paid: £1,800 - £200 = £1,600."
      ],
      why: "When a used asset is given to an employee, the benefit is the higher of its market value at the transfer and its original value less the benefits already taxed, less any price paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-15", o: "b2e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following benefits are exempt from income tax?",
      options: [
        "A parking space at or near the workplace",
        "Private medical insurance",
        "A gift voucher worth £100",
        "One mobile phone",
        "A staff party costing £200 a head, the only one in the year"
      ],
      answer: [0, 3],
      wrong: { 1: "Medical insurance is taxed at its cost to the employer.", 2: "Vouchers are taxable, and £100 is above the trivial benefit limit.", 4: "Over £150 a head, the whole cost of the party is taxable." },
      why: "Workplace parking and the provision of one mobile phone are exempt benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-16", o: "b2e", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following benefits taxable or exempt for 2025/26?",
      rows: [
        "An annual staff party costing £120 a head",
        "Membership of a private gym open to the public",
        "A £40 bottle of wine on the employee's birthday, not as a reward for work",
        "Employer contributions to a registered pension scheme"
      ],
      cols: ["Taxable", "Exempt"],
      answer: [1, 0, 1, 1],
      why: "Staff parties up to £150 a head, trivial benefits (not cash, up to £50, not a reward for work) and employer pension contributions are exempt. Membership of an outside gym is taxable at its cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-17", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Dorcas Feld's petrol company car had a list price of £30,000; she paid £6,000 towards its purchase. Its CO2 emissions are 85 g/km and it is available all year. What is her car benefit for 2025/26?",
      options: ["£5,520", "£6,900", "£5,750", "£6,000"],
      answer: 2,
      wrong: { 0: "This deducts the full £6,000; capital contributions are capped at £5,000.", 1: "This ignores her capital contribution.", 3: "This rounds 85 g/km up to 90 g/km (24%); 85 is already a multiple of 5." },
      why: "85 g/km: 17% + 6% = 23%. List price less capital contribution (capped at £5,000) = £25,000. £25,000 x 23% = £5,750.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-18", o: "b2e", type: "mc", marks: 2, diff: 3,
      stem: "Emrys Wadley has a company car with a CO2 percentage of 25% all year in 2025/26. His employer paid for all his private fuel until 5 October 2025, when it stopped for good; from then on Emrys paid for all his own private fuel. What is his fuel benefit for 2025/26?",
      options: ["£7,050", "£3,525", "Nil", "£4,113"],
      answer: 1,
      wrong: { 0: "This charges a full year, but free fuel stopped for good after 6 months.", 2: "Free private fuel was provided for half the year, so a benefit arises for that period.", 3: "This apportions over 7 months; 6 April to 5 October is 6 months." },
      why: "Fuel withdrawn permanently during the year is time-apportioned: £28,200 x 25% x 6/12 = £3,525.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-19", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) If an employee repays part of the cost of private fuel, the fuel benefit is reduced by the amount repaid. (2) The fuel benefit uses the same percentage as the car benefit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a part repayment has no effect; only repaying all private fuel removes the benefit.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the fuel benefit is £28,200 x the car's percentage." },
      why: "The fuel benefit is £28,200 x the car benefit percentage. It is all or nothing: nil only if the employee repays all private fuel.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-20", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following makes a company car a pool car, so that no benefit arises?",
      options: [
        "It is used by several employees, private use is only incidental, and it is not normally kept at an employee's home overnight",
        "It is used mainly for business by one employee",
        "It has zero CO2 emissions and is used by one employee mainly for business journeys",
        "The employee pays for all private fuel used in the car"
      ],
      answer: 0,
      wrong: { 1: "A car used by one employee, even mainly for business, is taxed as that employee's car.", 2: "A zero emission car is taxed at 3% of list price, not exempt.", 3: "Paying for all private fuel removes the fuel benefit, not the car benefit." },
      why: "A pool car is shared by employees, any private use is merely incidental to business use, and it is not normally kept overnight at an employee's home. Its use is exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-21", o: "b2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following benefits is NOT exempt from income tax?",
      options: [
        "Removal expenses of £6,000 when an employee moves for the job",
        "Use of a sports hall run by the employer for its staff",
        "A cash payment of £40 at Christmas",
        "Eye tests for employees who use screens"
      ],
      answer: 2,
      wrong: { 0: "Qualifying removal expenses up to £8,000 are exempt.", 1: "In-house sports facilities for staff are exempt.", 3: "Eye tests for screen users are exempt." },
      why: "A trivial benefit can be exempt only if it is not cash or a cash voucher. A cash payment is earnings, taxed in full.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-15", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Ilse Marchetti is employed by Danforth Ltd on a salary of £46,000 for 2025/26. She pays 6% of her salary into Danforth Ltd's occupational pension scheme, and Danforth Ltd pays a further 9%. She pays her own HMRC-approved professional subscription of £320, needed for her job, and a gym membership of £600, which she uses to stay fit for work. What is her taxable employment income for 2025/26?",
      options: ["£38,780", "£42,320", "£42,920", "£45,680"],
      answer: 2,
      wrong: {
        "0": "This also deducts the employer's 9% contribution (£4,140), which is an exempt benefit, not a deduction from her pay.",
        "1": "This also deducts the gym membership, which is not incurred wholly, exclusively and necessarily in her duties.",
        "3": "This leaves out her own pension contribution of £2,760, which is deducted from employment income."
      },
      why: "£46,000 - her own 6% contribution £2,760 - professional subscription £320 = £42,920. The employer's contribution is neither taxed nor deducted; the gym fails the strict test.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-16", o: "b2c", type: "mr", marks: 2, diff: 2,
      stem: "Hamish Rennie is a surveyor employed by Gallant Ltd at its permanent office in Leeds. In 2025/26 he paid into Gallant Ltd's occupational pension scheme, to which the company also contributed, paid his subscription to an HMRC-approved professional body relevant to his job, drove each day from home to the Leeds office, and paid for a course to prepare for a new role. Which TWO of these reduce his taxable employment income?",
      options: ["His own contributions to the occupational pension scheme", "Gallant Ltd's contributions to the same scheme", "His professional subscription", "His daily travel from home to the Leeds office", "The course fees to prepare for a new role"],
      answer: [0, 2],
      wrong: {
        "1": "Employer contributions are an exempt benefit: not taxed on him, and not a deduction either.",
        "3": "Travel between home and a permanent workplace is ordinary commuting, never deductible.",
        "4": "Costs of preparing for duties are not incurred in performing them."
      },
      why: "An employee's own occupational pension contributions and an approved professional subscription relevant to the job are deductible from employment income.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b2-01", area: "b", o: ["b2b", "b2c", "b2d", "b2e"],
      scenario: "Kit Morland is employed by Corviston Ltd, which has 45 employees. For 2025/26 Kit's salary is £58,000. Corviston provides the benefits below, none of which is payrolled. Kit also uses her own car for business visits to customers, driving 11,000 business miles in 2025/26, for which Corviston pays her 30p a mile.",
      table: {
        caption: "Kit Morland: benefits for 2025/26",
        head: ["Benefit", "Details"],
        rows: [
          ["Company car", "Petrol, list price £26,000, CO2 144 g/km, from 6 June 2025; no fuel provided"],
          ["Loan", "£18,000 at 1% interest, made on 6 April 2025, none repaid"],
          ["Television", "New, cost £1,500, provided for her use from 6 April 2025"],
          ["Other", "Workplace parking and one mobile phone"]
        ]
      },
      items: [
        {
          id: "mtq-b2-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is Kit's car benefit for 2025/26? Give your answer to the nearest £, rounding (not truncating) any pence.",
          answer: { value: 7367, dp: 0, unit: "£" },
          steps: [
            "144 g/km rounds down to 140: 17% + (140 - 55) ÷ 5 = 17% + 17% = 34%.",
            "Full year: £26,000 x 34% = £8,840.",
            "Available 10 months (June to March): £8,840 x 10/12 = £7,366.67, so £7,367."
          ],
          why: "Car benefit = list price x CO2 percentage, time-apportioned for the 10 months the car was available.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Kit's taxable benefit for the loan for 2025/26?",
          options: ["£675", "£495", "£180", "Nil"],
          answer: 1,
          wrong: { 0: "This ignores the 1% interest she pays.", 2: "This is the interest she pays, not the benefit.", 3: "The loan is over £10,000, so it is not exempt." },
          why: "Benefit = £18,000 x (3.75% - 1%) = £18,000 x 2.75% = £495.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the effect of Kit's mileage allowance on her employment income for 2025/26?",
          options: [
            "£3,300 is taxable",
            "£1,750 may be deducted",
            "£1,650 may be deducted",
            "£1,450 may be deducted"
          ],
          answer: 3,
          wrong: { 0: "Payments below the approved amount are tax-free.", 1: "This compares the approved amount with pay for only the first 10,000 miles; she was paid 30p on all 11,000.", 2: "This charges all 11,000 miles at 45p; only the first 10,000 get 45p." },
          why: "Approved amount = 10,000 x 45p + 1,000 x 25p = £4,750. Paid 11,000 x 30p = £3,300. Shortfall deductible = £1,450.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Kit's benefits true or false?",
          rows: [
            "Her benefit for the television for 2025/26 is £300.",
            "Her workplace parking and mobile phone are taxable.",
            "Corviston must report her benefits on form P11D by 6 July 2026.",
            "Corviston pays class 1A NIC on her taxable benefits."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "Use of an asset: 20% x £1,500 = £300. Workplace parking and one mobile phone are exempt. Benefits not payrolled go on P11D by 6 July after the tax year, and the employer pays class 1A NIC on taxable benefits.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "In 2025/26 Corviston files its Full Payment Submission late in four separate months. What is its total penalty for late filing for 2025/26?",
          options: ["£800", "£300", "£600", "£900"],
          answer: 2,
          wrong: { 0: "This charges all four months; the first month in the tax year is free.", 1: "This uses £100 a month, the rate for 1 to 9 employees.", 3: "This uses £300 a month, the rate for 50 to 249 employees." },
          why: "With 45 employees the penalty is £200 a month. The first month with a late filing is free, so three months are penalised: 3 x £200 = £600.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-b2-01", area: "b", o: ["b2b", "b2c", "b2e"],
      scenario: "Odessa Varley is employed as operations director of Brindlecombe Ltd, whose accounting year ends on 31 December. She has no other employment. Her salary for 2025/26 is £64,000. Her bonus of £5,000 for the year ended 31 December 2024 was determined, credited to her and paid on 30 April 2025, and she will receive a bonus of £6,500 for the year ended 31 December 2025 on 30 April 2026; the board determined that bonus on 20 April 2026. Brindlecombe provides the benefits set out in the table below. It also pays all the running costs of the car, including insurance and servicing, and made the loan to help Odessa refit her kitchen; she pays no interest on it. Odessa pays £75 a month for her private use of the car. Brindlecombe also gives her a workplace parking space and one mobile phone, and holds an annual staff party costing £130 a head, which she attends. She pays an annual subscription of £320 to an HMRC-approved professional body relevant to her job; Brindlecombe does not refund it. Odessa's other income for 2025/26 is bank interest of £1,800 and dividends of £2,600. She makes no pension contributions or gift aid donations. Odessa is thinking of asking Brindlecombe to change her car arrangements from 2026/27, as she feels her taxable benefits are high, and she has asked why the improvement made to her house in January 2026 has not been taken into account. The accommodation is not job-related: Odessa's duties do not require her to live in it, and it is not provided for security.",
      table: {
        caption: "Odessa Varley: benefits provided by Brindlecombe Ltd in 2025/26",
        head: ["Benefit", "Details"],
        rows: [
          ["Company car", "Petrol, list price £34,800, CO2 128 g/km, provided from 6 June 2025"],
          ["Fuel", "All fuel, including private fuel, paid by Brindlecombe from 6 June 2025"],
          ["House: cost", "Bought by Brindlecombe in March 2021 for £180,000; Odessa moved in on 6 September 2022"],
          ["House: improvements", "£21,000 in May 2023; £9,000 in January 2026"],
          ["House: annual value", "£4,100; Odessa pays no rent"],
          ["Loan", "£24,000 interest-free, made on 6 October 2025; nothing repaid by 5 April 2026"]
        ]
      },
      items: [
        {
          id: "cr-b2-01-1", type: "fill", marks: 7, diff: 2, unit: "£",
          stem: "Complete Odessa's employment income for 2025/26. Enter 0 for an item that is not taxable, and enter the deduction as a positive figure. Show each figure to the nearest £, rounding (not truncating) any pence.",
          lines: [
            { t: "Salary", v: 64000 },
            { t: "Bonus", gap: { value: 5000, dp: 0 } },
            { t: "Car benefit (after Odessa's payments)", gap: { value: 8240, dp: 0 } },
            { t: "Fuel benefit", gap: { value: 7285, dp: 0 } },
            { t: "Living accommodation (annual value and additional benefit)", gap: { value: 8825, dp: 0 } },
            { t: "Beneficial loan", gap: { value: 450, dp: 0 } },
            { t: "Workplace parking, mobile phone and staff party", gap: { value: 0, dp: 0 } },
            { t: "Less: professional subscription", gap: { value: 320, dp: 0 } },
            { t: "Employment income", gap: { value: 93480, dp: 0 }, total: true }
          ],
          steps: [
            "Bonus: the 2024 bonus was received on 30 April 2025 (2025/26): £5,000. The 2025 bonus was determined on 20 April 2026, after its period ended, and paid on 30 April 2026, so it is received in 2026/27.",
            "Car: 128 g/km rounds down to 125: 17% + 14% = 31%. £34,800 x 31% x 10/12 (June to March) = £8,990, less 10 x £75 = £750: £8,240.",
            "Fuel: £28,200 x 31% x 10/12 = £7,285.",
            "House: annual value £4,100. Cost plus improvements before 6 April 2025 = £180,000 + £21,000 = £201,000; (£201,000 - £75,000) x 3.75% = £4,725. The January 2026 improvement is ignored this year. Total £8,825.",
            "Loan: £24,000 x 3.75% x 6/12 (October to March) = £450.",
            "Parking, one mobile phone and a staff party of £150 a head or less are exempt: 0.",
            "Subscription to an HMRC-approved body: deduct £320.",
            "Employment income = £64,000 + £5,000 + £8,240 + £7,285 + £8,825 + £450 - £320 = £93,480."
          ],
          why: "Benefits are valued at their cash equivalents and time-apportioned for the months provided; bonuses follow the receipts basis; approved subscriptions are deducted.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b2-01-2", type: "fill", marks: 5, diff: 2, unit: "£",
          stem: "For this task only, assume that Odessa's employment income for 2025/26 is £88,000 (a figure chosen for this task, not your answer to task 1). Complete her income tax liability for 2025/26. Round each figure to the nearest £: do not truncate, so 50p or more rounds up.",
          lines: [
            { t: "Employment income", v: 88000 },
            { t: "Bank interest", v: 1800 },
            { t: "Dividends", v: 2600 },
            { t: "Total income", gap: { value: 92400, dp: 0 }, total: true },
            { t: "Less: personal allowance", gap: { value: 12570, dp: 0 } },
            { t: "Taxable income", gap: { value: 79830, dp: 0 }, total: true },
            { t: "Tax on non-savings income (basic and higher rate)", gap: { value: 22632, dp: 0 } },
            { t: "Tax on savings income", gap: { value: 520, dp: 0 } },
            { t: "Tax on dividend income", gap: { value: 709, dp: 0 } },
            { t: "Income tax liability", gap: { value: 23861, dp: 0 }, total: true }
          ],
          steps: [
            "Total income = £88,000 + £1,800 + £2,600 = £92,400. Adjusted net income is under £100,000, so the full personal allowance of £12,570 is given.",
            "Taxable income = £92,400 - £12,570 = £79,830, of which non-savings £75,430, savings £1,800 and dividends £2,600.",
            "Non-savings: £37,700 x 20% = £7,540; £37,730 x 40% = £15,092; total £22,632.",
            "Savings: she is a higher rate taxpayer, so £500 at 0% and £1,300 x 40% = £520 (no starting rate, as non-savings income exceeds £5,000).",
            "Dividends: £500 at 0% and £2,100 x 33.75% = £708.75, so £709.",
            "Liability = £22,632 + £520 + £709 = £23,861."
          ],
          why: "Income is taxed in the order non-savings, savings, dividends; a higher rate taxpayer has a £500 savings nil rate band and everyone has a £500 dividend nil rate band.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b2-01-3", type: "write", marks: 3, diff: 2,
          stem: "Explain to Odessa why the improvement made to the house in January 2026 does not affect her 2025/26 accommodation benefit, and describe two changes to her car arrangements that would reduce her taxable benefits in future years.",
          guide: [
            { p: "Only improvements made before the start of the tax year are added to cost for the additional benefit; the £9,000 spent in January 2026 falls within 2025/26, so it is ignored for 2025/26.", m: 1 },
            { p: "It will count from 2026/27, raising the additional benefit by £9,000 x 3.75% = £337.50 a year.", m: 1 },
            { p: "If Odessa paid for all her private fuel, or Brindlecombe stopped providing private fuel, the fuel benefit (£7,285 for 2025/26, about £8,742 for a full year) would be nil; paying for only part of it saves nothing.", m: 1 },
            { p: "A car with lower CO2 emissions would cut the percentage: a zero emission car is taxed at 3% instead of 31%, and electricity is not taxed as fuel.", m: 1 },
            { p: "Increasing her payments for private use reduces the car benefit pound for pound.", m: 1 },
            { p: "A capital contribution towards the car's cost reduces the list price used, by up to £5,000.", m: 1 },
            { p: "A car with a lower list price would reduce the benefit in proportion.", m: 1 }
          ],
          model: "The additional accommodation benefit is based on the cost of the house plus improvements made before the start of the tax year in question. The £9,000 improvement was made in January 2026, during 2025/26, so it is not included for 2025/26; it will be added from 2026/27, when it will increase the additional benefit by £9,000 x 3.75% = £337.50 a year. To reduce her car benefits, Odessa could first stop free private fuel: if she pays for all her private fuel, or Brindlecombe stops providing it, the fuel benefit, £8,742 for a full year at 31%, falls to nil; paying for only some of it would make no difference. Second, she could choose a car with lower CO2 emissions: a zero emission car is taxed at only 3% of its list price, and no fuel benefit arises on electricity. She could also increase her payments for private use, which reduce the car benefit pound for pound.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
