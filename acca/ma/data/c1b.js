// ACCA MA part C1(b): Accounting for labour. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).c1b = {
  lessons: {
    c1b1: {
      cap: "Labour costs",
      tldr: "Direct labour is pay for productive hours on cost units; idle time, general overtime premium and support staff pay are indirect.",
      icon: "people",
      points: [
        { h: "Direct labour", t: "Pay of workers who make or change the product, for the hours they spend on it, at their **basic rate**. It can be traced to cost units, so it is charged to the jobs or products." },
        { h: "Indirect labour", t: "Pay of staff who support production (supervisors, storekeepers, cleaners, maintenance) and the parts of direct workers' pay not spent on output: **idle time**, sick pay, holiday pay and training time." },
        { h: "Overtime premium", t: "Overtime hours of direct workers are direct at the **basic rate**. The **premium** (the extra over basic) is **indirect** and goes to production overhead, because which job happens to fall into overtime is chance." },
        { h: "The exception", t: "When overtime is worked **at a customer's request** or for one **specific job**, the premium is caused by that job, so it is a **direct** cost of it. Shift premiums follow the same reasoning." },
        { h: "Idle time", t: "Hours paid for but not worked productively: a machine breakdown, waiting for materials, a power cut. It is **indirect** (production overhead) and is reported separately so managers can find and remove the cause." },
        { h: "Attendance time", t: "**Clock cards** or electronic swipe records show when each employee arrives and leaves. Attendance time is the basis of **gross pay** for time-paid staff." },
        { h: "Job time", t: "**Timesheets** (how each day was spent), **job cards** (time on one job) and **route cards** (time at each operation on a batch) charge time to cost units. Piecework tickets record units made." },
        { h: "Matching the records", t: "Attendance time less the time booked to jobs and indirect work = **idle time**. Comparing the two records shows whether all paid time is accounted for." }
      ],
      visual: {
        kind: "compare", title: "Where each part of pay goes",
        cols: ["Direct or indirect?", "Charged to"],
        rows: [
          { h: "Basic pay, productive hours", cells: ["Direct", "The job or product"] },
          { h: "Overtime premium, general", cells: ["Indirect", "Production overhead"] },
          { h: "Overtime premium, customer's request", cells: ["Direct", "That customer's job"] },
          { h: "Idle time", cells: ["Indirect", "Production overhead"] },
          { h: "Sick, holiday and training pay", cells: ["Indirect", "Production overhead"] },
          { h: "Supervisors and storekeepers", cells: ["Indirect", "Production overhead"] }
        ]
      },
      terms: [
        { t: "Direct labour cost", d: "Pay for work done directly on a cost unit, at the basic rate, that can be traced to it." },
        { t: "Indirect labour cost", d: "Labour cost that cannot be traced to a cost unit and is treated as production overhead." },
        { t: "Overtime premium", d: "The amount paid for an overtime hour above the basic hourly rate." },
        { t: "Idle time", d: "Paid time in which no productive work is done, for example while a machine is repaired." },
        { t: "Clock card", d: "A record of the times an employee arrives at and leaves work: their attendance time." },
        { t: "Job card", d: "A record of the time spent on one job, used to charge labour cost to that job." },
        { t: "Route card", d: "A card that travels with a batch and records the time taken at each operation." }
      ],
      example: {
        scenario: "Kelso Joinery pays a machinist $16 an hour. This week she was paid for 46 hours: 40 basic hours and 6 hours of overtime at time and a half, worked because the factory was busy. For 3 of the hours she waited while a saw was repaired.",
        steps: [
          "Gross pay: 46 hours x $16 = $736 at the basic rate.",
          "Overtime premium: 6 hours x ($16 x 0.5) = $48.",
          "Gross pay = $736 + $48 = $784.",
          "Direct labour: productive hours (46 - 3) = 43 x $16 = $688.",
          "Idle time: 3 x $16 = $48, indirect.",
          "General overtime premium: $48, indirect.",
          "Check: $688 + $48 + $48 = $784."
        ],
        answer: "$688 is charged to the jobs she worked on; $96 (idle time and the overtime premium) goes to production overhead."
      },
      traps: [
        { wrong: "All of a direct worker's pay is direct labour.", right: "Idle time, sick and holiday pay and general overtime premium are indirect." },
        { wrong: "Overtime hours are indirect.", right: "Only the premium is indirect; the hours themselves at the basic rate are direct." },
        { wrong: "Overtime premium is always indirect.", right: "If a customer asks for the overtime, the premium is a direct cost of that job." },
        { wrong: "Gross pay comes from job cards.", right: "Time-paid staff are paid on attendance time (clock cards); job cards charge cost to jobs." }
      ],
      check: {
        q: "A direct worker spends two paid hours waiting for materials to arrive. How are those hours treated?",
        options: ["As direct labour of the next job", "As idle time, an indirect cost", "As overtime premium"],
        answer: 1,
        why: "Paid hours with no productive work are idle time. They cannot be traced to a cost unit, so they are charged to production overhead."
      }
    },
    c1b2: {
      cap: "Recording labour",
      tldr: "Gross wages are debited to the wages control account, then credited out: direct labour to WIP, indirect labour to overhead accounts.",
      icon: "book",
      points: [
        { h: "Wages control account", t: "A collecting account for the period's **gross wages**. It is debited with what is paid and owed to employees and others, then credited as the cost is charged out to where it belongs." },
        { h: "Paying the wages", t: "**Dr Wages control, Cr Bank** with the net pay; **Dr Wages control, Cr** tax and other deductions payable with amounts withheld. Together the debits are the **gross wages**." },
        { h: "Direct labour", t: "**Dr Work in progress, Cr Wages control.** The amount comes from job cards and timesheets: productive hours at the basic rate, plus any overtime premium caused by a specific job." },
        { h: "Indirect production labour", t: "**Dr Production overhead control, Cr Wages control.** Includes idle time, general overtime premium, sick and holiday pay and the pay of supervisors and other support staff in the factory." },
        { h: "Non-production staff", t: "Pay of office, selling and distribution staff: **Dr Administration (or Selling) overhead, Cr Wages control.** It is a period cost, never part of work in progress." },
        { h: "Reading the account", t: "The **debit** side shows what the wages cost; the **credit** side shows where that cost went. If every wage is charged out, the account has **no balance**." },
        { h: "A balance left over", t: "A **credit balance** means more has been charged to cost than paid so far: wages owed at the period end (an accrual). A debit balance means wages paid but not yet charged out." }
      ],
      visual: {
        kind: "compare", title: "The labour entries",
        cols: ["Debit", "Credit"],
        rows: [
          { h: "Wages paid (net)", cells: ["Wages control", "Bank"] },
          { h: "Deductions withheld", cells: ["Wages control", "Tax and deductions payable"] },
          { h: "Direct labour", cells: ["Work in progress", "Wages control"] },
          { h: "Indirect production labour", cells: ["Production overhead control", "Wages control"] },
          { h: "Office and selling staff", cells: ["Administration or selling overhead", "Wages control"] }
        ]
      },
      terms: [
        { t: "Wages control account", d: "A ledger account that collects gross wages and from which labour cost is charged to work in progress and overheads." },
        { t: "Gross wages", d: "Pay before deductions: the net pay plus tax and other amounts withheld from employees." },
        { t: "Work in progress account", d: "The account that collects the direct costs of production not yet finished." },
        { t: "Production overhead control", d: "The account that collects indirect production costs, including indirect labour, before they are absorbed into production." },
        { t: "Accrued wages", d: "Wages earned and charged to cost but not yet paid at the period end." }
      ],
      example: {
        scenario: "Holt Fabrications' gross wages for March are $50,000: $38,000 net paid by bank and $12,000 of tax and other deductions owed. The analysis shows direct productive time $36,000, idle time $1,200, general overtime premium $2,800, factory supervisors $6,000 and office staff $4,000.",
        steps: [
          "Dr Wages control $50,000; Cr Bank $38,000; Cr Tax and deductions payable $12,000.",
          "Dr Work in progress $36,000; Cr Wages control $36,000.",
          "Production overhead: $1,200 + $2,800 + $6,000 = $10,000.",
          "Dr Production overhead control $10,000; Cr Wages control $10,000.",
          "Dr Administration overhead $4,000; Cr Wages control $4,000.",
          "Credits: $36,000 + $10,000 + $4,000 = $50,000, equal to the debits, so no balance."
        ],
        answer: "$36,000 goes to work in progress, $10,000 to production overhead and $4,000 to administration overhead, clearing the wages control account."
      },
      traps: [
        { wrong: "Direct labour is credited to WIP.", right: "WIP is debited with direct labour; wages control is credited." },
        { wrong: "Idle time is charged to WIP.", right: "Idle time is indirect: debit production overhead control." },
        { wrong: "The wages control account holds net pay only.", right: "Its debits are the gross wages: net pay plus deductions withheld." },
        { wrong: "Office salaries go to production overhead.", right: "They are non-production costs, debited to administration overhead." }
      ],
      check: {
        q: "Which account is credited when direct labour is charged to production?",
        options: ["Work in progress", "Wages control", "Bank"],
        answer: 1,
        why: "Charging direct labour moves cost out of the wages control account (credit) into work in progress (debit)."
      }
    },
    c1b3: {
      cap: "Pay schemes",
      tldr: "Pay can follow hours (time rate), output (piecework) or results above a target (bonus schemes); each trades security against incentive.",
      icon: "coins",
      points: [
        { h: "Time rate", t: "Pay = **hours x rate**, whatever the output. Simple and secure, suits work where quality matters or output is hard to measure, but gives no reward for working faster, so it needs supervision." },
        { h: "High day-rate", t: "A time rate **above the usual rate**, paid on condition that an agreed high level of output is kept up. Steady pay for the worker, steady output for the employer." },
        { h: "Straight piecework", t: "Pay = **units x rate per unit** (or standard hours of output x rate). Pay follows output, so effort is rewarded, but quality can suffer and output must be counted and inspected." },
        { h: "Guaranteed minimum", t: "The worker gets the **higher** of piecework earnings and a **guaranteed sum** for the day or week, protecting pay when output is low for reasons outside their control." },
        { h: "Differential piecework", t: "The rate per unit **rises in bands** of output to reward high producers. The question says whether a band's rate applies only to units **within** the band or to **all** units." },
        { h: "Individual bonus", t: "A time rate plus a **bonus** for beating a target, often a share of the **time saved** (time allowed for the output less time taken) x the hourly rate." },
        { h: "Group bonus", t: "A bonus shared by a team that beats a target. Encourages teamwork and suits work done jointly, but the link to each person's effort is weaker and some may ride on others." },
        { h: "Profit and share schemes", t: "A share of profit, or shares, for all staff. Builds loyalty and interest in the business, but the link between one person's effort and the payout is **weak** and the payout is late." }
      ],
      visual: {
        kind: "compare", title: "Pay schemes compared",
        cols: ["Pay follows", "Incentive to produce", "Main risk"],
        rows: [
          { h: "Time rate", cells: ["Hours attended", "None", "Slow work unless supervised"] },
          { h: "High day-rate", cells: ["Hours, above usual rate", "Agreed output to keep", "Costly if output slips"] },
          { h: "Straight piecework", cells: ["Units made", "Strong", "Quality falls; pay uncertain"] },
          { h: "Guaranteed minimum", cells: ["Higher of units and minimum", "Strong above the minimum", "Paying for low output"] },
          { h: "Differential piecework", cells: ["Units, rate rising in bands", "Strongest at high output", "Rushing; complex to run"] },
          { h: "Group bonus", cells: ["Team output above target", "Shared", "Free riders"] },
          { h: "Profit sharing", cells: ["Company profit", "Weak", "Payout unrelated to own effort"] }
        ]
      },
      terms: [
        { t: "Time rate", d: "Pay worked out as hours attended multiplied by an hourly rate." },
        { t: "Piecework", d: "Pay worked out as the number of units (or standard hours) produced multiplied by a rate." },
        { t: "Guaranteed minimum wage", d: "A sum paid when piecework earnings for the period fall below it." },
        { t: "Differential piecework", d: "Piecework in which the rate per unit rises as output passes set levels." },
        { t: "High day-rate", d: "A higher than usual time rate paid in return for an agreed high level of output." },
        { t: "Time saved", d: "The time allowed for the output achieved less the time actually taken." },
        { t: "Group bonus scheme", d: "A bonus earned by a team as a whole and shared among its members." }
      ],
      example: {
        scenario: "Brook Textiles pays its machinists $0.80 per garment with a guaranteed minimum of $480 a week. Anya made 520 garments in week 1 and 700 in week 2.",
        steps: [
          "Week 1 piecework: 520 x $0.80 = $416.",
          "$416 is below the $480 minimum, so Anya is paid $480.",
          "The $64 top-up pays for no extra output.",
          "Week 2 piecework: 700 x $0.80 = $560.",
          "$560 is above the minimum, so Anya is paid $560."
        ],
        answer: "Anya earns $480 in week 1 (the guarantee) and $560 in week 2 (piecework): $1,040 for the two weeks."
      },
      traps: [
        { wrong: "A guaranteed minimum is paid on top of piecework.", right: "The worker gets the higher of the two, not both." },
        { wrong: "Differential rates always apply to all units.", right: "Read the scheme: often each rate applies only to the units in its band." },
        { wrong: "Time rates reward faster work.", right: "Pay is the same whatever the output; there is no direct incentive." },
        { wrong: "Group bonuses reward each person's own effort exactly.", right: "The bonus is shared, so the link to individual effort is weaker." }
      ],
      check: {
        q: "Lena is paid $0.50 for every unit she makes, with no minimum. Which scheme is this?",
        options: ["Time rate", "High day-rate", "Straight piecework"],
        answer: 2,
        why: "Pay worked out as a fixed rate per unit made, with no guarantee, is straight piecework."
      }
    },
    c1b4: {
      cap: "Labour turnover",
      tldr: "Labour turnover = leavers who are replaced ÷ average employees x 100%; high turnover brings replacement costs, which prevention can cut.",
      icon: "cycle",
      points: [
        { h: "The rate", t: "**Labour turnover rate = number of leavers who are replaced ÷ average number of employees x 100%**, for a period such as a year. Average = (employees at the start + at the end) ÷ 2." },
        { h: "Who counts", t: "Count only leavers who **have to be replaced**. Leavers whose posts are cut are left out, and so are new staff taken on for **new posts** (they are not replacing anyone)." },
        { h: "Replacement costs", t: "Costs that follow when staff leave: advertising, interviewing and selecting, **training** new starters, **lost output** while a post is empty or a starter learns, more **scrap**, waste and accidents." },
        { h: "Preventive costs", t: "Costs of keeping staff: competitive pay and pensions, good working conditions and welfare, training and **career prospects**, staff surveys and **exit interviews**." },
        { h: "Avoidable causes", t: "Within the employer's control: low pay, poor conditions, poor supervision or relations, no training or promotion, unclear jobs. These can be found and tackled." },
        { h: "Unavoidable causes", t: "Outside the employer's control: **retirement**, illness or death, moving home because a partner relocates, family reasons. Some turnover will always happen." },
        { h: "Managing it", t: "Exit interviews and records of reasons show which causes are avoidable. Spend on prevention while it saves more replacement cost than it costs; nil turnover is neither possible nor always wanted." }
      ],
      visual: {
        kind: "compare", title: "Costs and causes of labour turnover",
        cols: ["What it is", "Examples"],
        rows: [
          { h: "Replacement costs", cells: ["Cost of filling a post again", "Advertising, interviews, training, lost output, scrap"] },
          { h: "Preventive costs", cells: ["Cost of keeping staff from leaving", "Pay, pensions, welfare, training, career paths"] },
          { h: "Avoidable causes", cells: ["Within the employer's control", "Low pay, poor supervision, no prospects"] },
          { h: "Unavoidable causes", cells: ["Outside the employer's control", "Retirement, illness, a partner relocating"] }
        ]
      },
      terms: [
        { t: "Labour turnover", d: "The rate at which employees leave and have to be replaced in a period." },
        { t: "Labour turnover rate", d: "Leavers who are replaced divided by the average number of employees, as a percentage." },
        { t: "Replacement costs", d: "Costs incurred because employees leave and must be replaced." },
        { t: "Preventive costs", d: "Costs incurred to stop employees leaving." },
        { t: "Exit interview", d: "A meeting with a departing employee to learn why they are leaving." }
      ],
      example: {
        scenario: "Fenton Bakery had 180 employees at the start of the year and 220 at the end, after opening a new line. 30 employees left during the year; 6 of them worked on a product that was dropped, and their posts were not refilled.",
        steps: [
          "Leavers who are replaced = 30 - 6 = 24.",
          "Average employees = (180 + 220) ÷ 2 = 200.",
          "Labour turnover rate = 24 ÷ 200 x 100% = 12%.",
          "The staff hired for the new line fill new posts, so they do not change the leavers figure."
        ],
        answer: "Fenton Bakery's labour turnover rate is 12% for the year."
      },
      traps: [
        { wrong: "Count every leaver.", right: "Leavers whose posts are not refilled are left out." },
        { wrong: "Divide by the staff at the start.", right: "Divide by the average for the period." },
        { wrong: "Training new starters is a preventive cost.", right: "It is a replacement cost: it follows from someone leaving." },
        { wrong: "The aim is nil turnover at any price.", right: "Prevention is worth it only while it saves more than it costs." }
      ],
      check: {
        q: "Which of these is a replacement cost of labour turnover?",
        options: ["A staff pension scheme", "Advertising a vacant post", "Better canteen facilities"],
        answer: 1,
        why: "Advertising a vacancy is a cost that follows from someone leaving. A pension scheme and better facilities are spent to keep staff, so they are preventive costs."
      }
    },
    c1b5: {
      cap: "Labour ratios",
      tldr: "Efficiency = std hrs ÷ actual hrs; capacity = actual hrs ÷ budgeted hrs; production volume = std hrs ÷ budgeted hrs = efficiency x capacity.",
      icon: "target",
      points: [
        { h: "The standard hour", t: "The amount of work that **should** be done in one hour at standard performance. **Standard hours produced = units made x standard hours per unit**, so different products can be added up." },
        { h: "Efficiency ratio", t: "**Standard hours produced ÷ actual hours worked x 100%.** Above 100%: output took less time than standard, so labour worked faster or better than expected." },
        { h: "Capacity ratio", t: "**Actual hours worked ÷ budgeted hours x 100%.** Above 100%: more hours were worked than budgeted (overtime, extra staff); below: fewer (absence, short time)." },
        { h: "Production volume ratio", t: "**Standard hours produced ÷ budgeted hours x 100%.** Also called the activity ratio. Above 100%: output was more than budgeted." },
        { h: "How they link", t: "**Production volume = efficiency x capacity** (as decimals), because actual hours cancel. Any one ratio can be found from the other two." },
        { h: "Budgeted hours", t: "Budgeted output x standard hours per unit, or the hours planned to be worked. Use the **budget** in capacity and volume, the **actual** hours in efficiency and capacity." },
        { h: "Reading them together", t: "Output can miss budget because staff worked slowly (low efficiency), because fewer hours were worked (low capacity), or both. The ratios point to which." }
      ],
      visual: {
        kind: "compare", title: "Three labour ratios",
        cols: ["Formula (x 100%)", "Above 100% means"],
        rows: [
          { h: "Efficiency", cells: ["Std hrs produced ÷ actual hrs worked", "Worked faster than standard"] },
          { h: "Capacity", cells: ["Actual hrs worked ÷ budgeted hrs", "More hours worked than budgeted"] },
          { h: "Production volume", cells: ["Std hrs produced ÷ budgeted hrs", "More output than budgeted"] }
        ]
      },
      terms: [
        { t: "Standard hour", d: "The quantity of work that should be achieved in one hour at standard performance." },
        { t: "Efficiency ratio", d: "Standard hours of output as a percentage of the hours actually worked." },
        { t: "Capacity ratio", d: "Hours actually worked as a percentage of the hours budgeted." },
        { t: "Production volume ratio", d: "Standard hours of output as a percentage of the hours budgeted; also called the activity ratio." }
      ],
      example: {
        scenario: "Garrow Components budgeted to make 2,000 units, each with a standard time of 3 hours. It actually made 2,100 units, and its staff worked 6,600 hours.",
        steps: [
          "Budgeted hours = 2,000 x 3 = 6,000.",
          "Standard hours produced = 2,100 x 3 = 6,300.",
          "Efficiency = 6,300 ÷ 6,600 x 100% = 95.45%.",
          "Capacity = 6,600 ÷ 6,000 x 100% = 110%.",
          "Production volume = 6,300 ÷ 6,000 x 100% = 105%.",
          "Check: 0.9545 x 1.10 = 1.05, so 105%."
        ],
        answer: "Output beat budget by 5% because 10% more hours were worked, even though staff worked below standard efficiency."
      },
      traps: [
        { wrong: "Efficiency uses budgeted hours.", right: "Efficiency compares standard hours produced with actual hours worked." },
        { wrong: "Capacity above 100% means staff worked fast.", right: "It means more hours were worked than budgeted; speed is efficiency." },
        { wrong: "Standard hours produced = actual hours.", right: "Standard hours produced = units made x standard time per unit." },
        { wrong: "Volume = efficiency + capacity.", right: "Volume = efficiency x capacity, as decimals." }
      ],
      check: {
        q: "Which ratio compares the hours actually worked with the hours budgeted?",
        options: ["Capacity ratio", "Efficiency ratio", "Production volume ratio"],
        answer: 0,
        why: "Capacity = actual hours worked ÷ budgeted hours. Efficiency compares standard hours with actual hours; volume compares standard hours with budgeted hours."
      }
    }
  },
  questions: [
    // c1b1: direct and indirect labour, recording time
    {
      id: "c1b1-01", o: "c1b1", type: "num", marks: 2, diff: 2,
      stem: "Last week Ferris Castings' direct workers were paid for 600 hours at a basic rate of $14 an hour. The 600 hours included 80 hours of overtime paid at time and a half, worked because of the general level of orders, and 25 hours of idle time. What was the direct labour cost for the week, to the nearest $?",
      answer: { value: 8050, dp: 0, unit: "$" },
      steps: [
        "Productive hours = 600 - 25 idle = 575.",
        "Direct labour at the basic rate = 575 x $14 = $8,050.",
        "The overtime premium (80 x $7 = $560) is general, so it is indirect.",
        "Idle time (25 x $14 = $350) is indirect."
      ],
      why: "Direct labour is the productive hours at the basic rate. Idle time and an overtime premium caused by the general level of work are production overheads.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-02", o: "c1b1", type: "mc", marks: 2, diff: 2,
      stem: "A team at Pinley Plastics worked 1,200 paid hours in a month at a basic rate of $12 an hour. This included 150 overtime hours paid at time and a half because the factory was busy, and 40 hours of idle time during a power cut. What is the indirect labour cost of the team for the month?",
      options: ["$900", "$1,380", "$3,180", "$480"],
      answer: 1,
      wrong: { 0: "This is the overtime premium only (150 x $6); the idle time of 40 x $12 = $480 is also indirect.", 2: "This treats the whole overtime payment (150 x $18 = $2,700) as indirect; only the premium is.", 3: "This is the idle time only; the general overtime premium of $900 is also indirect." },
      why: "Indirect labour = overtime premium 150 x $6 = $900 plus idle time 40 x $12 = $480 = $1,380. The overtime hours at the basic rate stay in direct labour.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-03", o: "c1b1", type: "mc", marks: 2, diff: 3,
      stem: "Job 417 at Dunmore Signs took 120 hours of direct labour: 90 basic hours and 30 overtime hours paid at double time. The customer asked for the overtime so the job would be ready early. The basic rate is $15 an hour. What direct labour cost should be charged to Job 417?",
      options: ["$1,800", "$1,350", "$2,700", "$2,250"],
      answer: 3,
      wrong: { 0: "This leaves the $450 premium in overhead, but overtime at a customer's request is a direct cost of the job.", 1: "This charges only the basic hours and treats all the overtime as overhead.", 2: "This adds the full overtime pay of 30 x $30 on top of 120 hours at basic, counting the overtime hours twice." },
      why: "Overtime worked at a customer's request is caused by that job, so the premium is direct: 120 x $15 = $1,800 plus 30 x $15 = $450 premium = $2,250.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-04", o: "c1b1", type: "mc", marks: 2, diff: 1,
      stem: "Which document records the times an employee arrives at and leaves the workplace, and is used to work out pay for time-paid staff?",
      options: ["Job card", "Route card", "Clock card", "Piecework ticket"],
      answer: 2,
      wrong: { 0: "A job card records time spent on one job, for costing that job.", 1: "A route card travels with a batch and records time at each operation.", 3: "A piecework ticket records the units an employee has made." },
      why: "A clock card (or electronic swipe record) shows attendance time, which is the basis of gross pay for staff paid by the hour.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-05", o: "c1b1", type: "mc", marks: 2, diff: 2,
      stem: "At Ashby Pumps, a card goes with each batch through the workshop. Each operator writes on it the time spent on their operation before passing the batch on. What is this card?",
      options: ["A route card", "A clock card", "A timesheet", "A piecework ticket"],
      answer: 0,
      wrong: { 1: "A clock card records an employee's arrival and departure times, not time on a batch.", 2: "A timesheet records how one employee spent their own day across several jobs.", 3: "A piecework ticket records units made by an employee, for pay." },
      why: "A route card follows a batch through each operation and collects the time taken at every stage, so the batch can be costed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-06", o: "c1b1", type: "match", marks: 2, diff: 2,
      stem: "Hartwell Furniture is classifying its labour costs. Is each cost direct labour or indirect labour?",
      rows: ["Basic pay of an upholsterer for hours spent on sofas", "Pay of the factory supervisor", "Overtime premium paid because the factory is busy in general", "Pay of a machinist for hours waiting during a power cut"],
      cols: ["Direct labour", "Indirect labour"],
      answer: [0, 1, 1, 1],
      why: "Only productive hours of a direct worker at the basic rate are traced to the product. A supervisor's pay, a general overtime premium and idle time are production overheads.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-07", o: "c1b1", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are indirect labour costs?",
      options: ["Overtime premium for a rush order requested by one customer", "Holiday pay of production workers", "Basic pay of machine operators for productive hours", "Wages of the stores staff", "Piecework earnings of assembly workers for units made"],
      answer: [1, 3],
      wrong: { 0: "Overtime at a customer's request is a direct cost of that customer's job.", 2: "Productive hours of direct workers at the basic rate are direct labour.", 4: "Piecework earnings for units made are traced to those units, so they are direct." },
      why: "Holiday pay is paid for time when nothing is produced, and stores staff support production without working on the product, so both are indirect.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-08", o: "c1b1", type: "mc", marks: 2, diff: 2,
      stem: "Why is an overtime premium normally treated as a production overhead rather than charged to the jobs worked in overtime hours?",
      options: ["Overtime hours are not recorded on job cards", "Which jobs fall into overtime is a matter of timing", "Overtime is paid only to indirect workers", "Overtime premium is not part of gross pay"],
      answer: 1,
      wrong: { 0: "Overtime hours are recorded like any others; the issue is fairness between jobs, not missing records.", 2: "Direct workers are often paid overtime; the premium is still indirect.", 3: "The premium is part of gross pay; the question is only where it is charged." },
      why: "Overtime is caused by the total volume of work, so charging the premium to whichever jobs happened to be done late in the day would distort their costs. It is spread over all output as overhead.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-09", o: "c1b1", type: "num", marks: 2, diff: 1,
      stem: "In March the clock cards of Ravel Bakery's direct workers show 2,000 hours of attendance, all paid at $13 an hour. Their job cards and timesheets account for 1,880 hours of productive work. What is the cost of idle time for March, to the nearest $?",
      answer: { value: 1560, dp: 0, unit: "$" },
      steps: [
        "Idle hours = attendance 2,000 - productive 1,880 = 120 hours.",
        "Idle time cost = 120 x $13 = $1,560."
      ],
      why: "Attendance time less the time booked to work is idle time: hours paid for with no productive work, charged to production overhead.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-10", o: "c1b1", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about recording labour time.\n1. The difference between attendance time and the time booked to work is idle time.\n2. The gross pay of an hourly-paid employee is worked out from their job cards.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: hourly pay follows attendance time on clock cards; job cards are for costing.", 2: "Statement 2 is wrong: gross pay for time-paid staff comes from attendance records.", 3: "Statement 1 is correct: paid time not booked to any work is idle time." },
      why: "Attendance records give pay; job records give cost. Paid time that is not booked to any work is idle time.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-11", o: "c1b1", type: "mc", marks: 2, diff: 1,
      stem: "Owen works 38 basic hours and 7 overtime hours in a week. His basic rate is $20 an hour and overtime is paid at time and a quarter. What is his gross pay for the week?",
      options: ["$935", "$760", "$1,075", "$900"],
      answer: 0,
      wrong: { 1: "This pays only the 38 basic hours and leaves out the overtime.", 2: "This adds the full overtime rate of $25 an hour on top of paying all 45 hours at basic, so the overtime hours are paid twice.", 3: "This pays all 45 hours at basic and leaves out the overtime premium of 7 x $5." },
      why: "Gross pay = 45 hours x $20 = $900 plus a premium of 7 x $5 = $35, so $935 (equally, 38 x $20 + 7 x $25).",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-12", o: "c1b1", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT normally be treated as a direct labour cost?",
      options: ["Basic pay of a bricklayer for hours on a building contract", "Pay of a cutter for hours spent cutting garments", "Wages of the factory cleaners", "Overtime premium for a job done early at the customer's request"],
      answer: 2,
      wrong: { 0: "Hours on one contract at the basic rate are traced to that contract, so they are direct.", 1: "Cutting garments is work on the product itself, so it is direct.", 3: "Overtime caused by a customer's request is a direct cost of that customer's job." },
      why: "Cleaners keep the factory running but do not work on any cost unit, so their wages are indirect labour and go to production overhead.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-13", o: "c1b1", type: "num", marks: 2, diff: 2,
      stem: "A batch of 400 lamps at Corran Lighting took 250 hours of direct work, paid at $18 an hour. 20 of those hours were overtime, paid at time and a half because of the general workload. What is the direct labour cost per lamp, in $ to two decimal places?",
      answer: { value: 11.25, dp: 2, unit: "$" },
      steps: [
        "Direct labour = 250 hours x $18 = $4,500 (all hours at the basic rate).",
        "The general overtime premium (20 x $9 = $180) is overhead, not direct cost.",
        "Direct labour per lamp = $4,500 ÷ 400 = $11.25."
      ],
      why: "All productive hours, overtime hours included, are direct at the basic rate. The premium caused by the general workload is a production overhead, so it is left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-14", o: "c1b1", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes idle time?",
      options: ["Hours worked beyond the basic working week", "Hours an employee is absent without pay", "Paid hours in which no productive work is done", "Time a direct worker spends on maintenance work"],
      answer: 2,
      wrong: { 0: "Hours beyond the basic week are overtime.", 1: "Unpaid absence costs nothing, so it is not idle time.", 3: "Maintenance is productive indirect work, not idle time." },
      why: "Idle time is time that is paid for but in which nothing is produced, for example while waiting for materials or for a machine to be repaired.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b1-15", o: "c1b1", type: "mc", marks: 2, diff: 2,
      stem: "Sefton Ceramics' payroll for the month is shown in the table. All overtime was worked because of the general level of orders. What is the total indirect labour cost for the month?",
      table: { caption: "Sefton Ceramics: payroll for the month", head: ["Item", "$"], rows: [["Direct workers: total gross pay", "24,000"], ["  of which overtime premium", "1,500"], ["  of which idle time", "800"], ["Indirect workers: total gross pay", "6,000"]] },
      options: ["$6,800", "$8,300", "$6,000", "$7,500"],
      answer: 1,
      wrong: { 0: "This adds the idle time but leaves out the general overtime premium of $1,500.", 2: "This counts only the indirect workers' pay; the direct workers' idle time and overtime premium are also indirect.", 3: "This adds the overtime premium but leaves out the idle time of $800." },
      why: "Indirect labour = indirect workers $6,000 + general overtime premium $1,500 + idle time $800 = $8,300. Direct labour is the rest of the direct workers' pay, $21,700.",
      rev: ["solve", "fact"]
    },

    // c1b2: journal and ledger entries, the labour account
    {
      id: "c1b2-01", o: "c1b2", type: "mc", marks: 2, diff: 1,
      stem: "Which entry records the direct labour cost of the period in an integrated cost accounting system?",
      options: ["Dr Wages control, Cr Work in progress", "Dr Production overhead control, Cr Wages control", "Dr Work in progress, Cr Bank", "Dr Work in progress, Cr Wages control"],
      answer: 3,
      wrong: { 0: "This reverses the entry: work in progress is debited, not credited, with direct labour.", 1: "This is the entry for indirect production labour.", 2: "Bank is credited when wages are paid, with the debit to wages control; direct labour is charged out of wages control." },
      why: "Direct labour is charged to production by debiting work in progress and crediting the wages control account, which collected the gross wages.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-02", o: "c1b2", type: "mc", marks: 2, diff: 2,
      stem: "Direct workers at Elm Joinery were idle for 30 hours while waiting for a delivery of timber. Which entry records the cost of this idle time?",
      options: ["Dr Production overhead control, Cr Wages control", "Dr Work in progress, Cr Wages control", "Dr Wages control, Cr Production overhead control", "Dr Administration overhead, Cr Wages control"],
      answer: 0,
      wrong: { 1: "Idle time produced nothing, so it cannot be charged to work in progress.", 2: "This reverses the entry: the overhead account is debited, not credited.", 3: "Idle time of factory workers is a production cost, not an administration cost." },
      why: "Idle time is an indirect production cost, so it is moved out of wages control (credit) into production overhead control (debit).",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-03", o: "c1b2", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin's team worked overtime because one customer asked for an order to be finished a week early. Which entry records the overtime premium?",
      options: ["Dr Production overhead control, Cr Wages control", "Dr Work in progress, Cr Wages control", "Dr Wages control, Cr Work in progress", "Dr Selling overhead, Cr Wages control"],
      answer: 1,
      wrong: { 0: "This is right for a general overtime premium, but this premium was caused by one customer's order.", 2: "This reverses the entry and would take cost out of work in progress.", 3: "The overtime was production work, so it is not a selling cost." },
      why: "A premium caused by a specific customer's request is a direct cost of that order, so it is debited to work in progress like other direct labour.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-04", o: "c1b2", type: "num", marks: 2, diff: 2,
      stem: "The analysis of Brennan Tools' gross wages for May is shown in the table. All overtime was worked because of the general level of orders. How much is debited to the production overhead control account, to the nearest $?",
      table: { caption: "Brennan Tools: gross wages for May", head: ["Item", "$"], rows: [["Direct workers: productive time", "42,000"], ["Direct workers: idle time", "1,500"], ["Direct workers: overtime premium", "3,200"], ["Factory supervisors", "7,000"], ["Sales staff", "5,500"]] },
      answer: { value: 11700, dp: 0, unit: "$" },
      steps: [
        "Production overhead = idle time + general overtime premium + factory supervisors.",
        "$1,500 + $3,200 + $7,000 = $11,700.",
        "Productive time ($42,000) goes to work in progress; sales staff ($5,500) to selling overhead."
      ],
      why: "Indirect labour in the factory is debited to production overhead control. Productive time is direct (work in progress) and sales staff pay is a non-production cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-05", o: "c1b2", type: "mc", marks: 2, diff: 3,
      stem: "The analysis of Calder Engineering's gross wages for June is shown in the table. How much is debited to work in progress?",
      table: { caption: "Calder Engineering: gross wages for June", head: ["Item", "$"], rows: [["Direct workers: basic pay for hours on production", "28,000"], ["Overtime premium: general workload", "1,800"], ["Overtime premium: one customer's urgent order", "600"], ["Direct workers: idle time", "900"], ["Maintenance staff", "4,200"]] },
      options: ["$28,000", "$29,500", "$28,600", "$30,400"],
      answer: 2,
      wrong: { 0: "This leaves the $600 premium for the customer's urgent order in overhead, but it is a direct cost of that order.", 1: "This also charges the $900 idle time to work in progress; idle time is a production overhead.", 3: "This charges the general overtime premium to work in progress too; only the premium caused by one order is direct." },
      why: "Work in progress takes the basic pay for productive hours, $28,000, plus the premium caused by a specific order, $600: $28,600. The rest is production overhead.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-06", o: "c1b2", type: "mc", marks: 2, diff: 1,
      stem: "Which account is debited with the salaries of the accounts office staff when they are charged out of the wages control account?",
      options: ["Work in progress", "Production overhead control", "Wages control", "Administration overhead"],
      answer: 3,
      wrong: { 0: "Office staff do not work on the product, so their pay is not part of work in progress.", 1: "Office staff are not part of production, so their pay is not a production overhead.", 2: "Wages control is the account being credited, not debited." },
      why: "Accounts office salaries are a non-production (period) cost, so they are charged to administration overhead and not to inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-07", o: "c1b2", type: "match", marks: 2, diff: 2,
      stem: "When Westfield Packaging charges out its wages for the month, which account is debited with each cost?",
      rows: ["Wages of the factory storekeepers", "Basic pay of direct workers for productive hours", "Salaries of the accounts office staff", "Overtime premium due to the general workload"],
      cols: ["Work in progress", "Production overhead control", "Administration overhead"],
      answer: [1, 0, 2, 1],
      why: "Productive direct labour goes to work in progress. Storekeepers and a general overtime premium are indirect production costs. Office salaries are administration costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-08", o: "c1b2", type: "mc", marks: 2, diff: 2,
      stem: "The wages control account of Penrose Ltd shows a credit entry 'Production overhead control $8,400'. What does this entry represent?",
      options: ["Wages paid to production staff from the bank", "Direct labour cost charged to jobs", "Indirect production labour cost charged out", "Production overhead absorbed into work in progress"],
      answer: 2,
      wrong: { 0: "Wages paid are debited to wages control with the credit to bank.", 1: "Direct labour charged to jobs is a credit in wages control labelled work in progress.", 3: "Overhead absorption is recorded in the production overhead control account, not in wages control." },
      why: "Credits in the wages control account show where labour cost went. A credit naming production overhead control is the indirect production labour charged to overhead.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-09", o: "c1b2", type: "mc", marks: 2, diff: 2,
      stem: "In a wages control account, what does a debit entry 'Bank' represent?",
      options: ["Net wages paid to employees", "Gross wages charged to production", "Tax and other deductions owed", "Direct labour transferred to work in progress"],
      answer: 0,
      wrong: { 1: "Wages charged to production are credits in wages control.", 2: "Deductions owed are a separate debit, with the credit to a liability account.", 3: "Direct labour charged out is a credit, with the debit in work in progress." },
      why: "Paying wages is Dr Wages control, Cr Bank, so the bank debit is the net pay. With the deductions withheld it makes up the gross wages.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-10", o: "c1b2", type: "num", marks: 2, diff: 2,
      stem: "Lyle Products' wages control account for July is shown in the table, with one figure missing. The account has no balance at the end of July. What is the missing credit to production overhead control, to the nearest $?",
      table: { caption: "Lyle Products: wages control account, July", head: ["Debit", "$", "Credit", "$"], rows: [["Bank", "46,500", "Work in progress", "41,000"], ["Tax and deductions payable", "11,300", "Production overhead control", "?"], ["", "", "Administration overhead", "6,200"]] },
      answer: { value: 10600, dp: 0, unit: "$" },
      steps: [
        "Gross wages (debits) = $46,500 + $11,300 = $57,800.",
        "Credits must also total $57,800.",
        "Production overhead = $57,800 - $41,000 - $6,200 = $10,600."
      ],
      why: "With no balance, the costs charged out (credits) equal the gross wages paid and owed (debits), so the overhead figure is what is left after work in progress and administration.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-11", o: "c1b2", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the wages control account are correct?",
      options: ["It is credited with the net wages paid from the bank", "It is debited with the gross wages for the period", "Indirect production labour charged out of it is credited to production overhead control", "Direct labour is charged out of it with a debit to work in progress", "Its closing balance is always the direct labour cost"],
      answer: [1, 3],
      wrong: { 0: "Wages paid are debited to wages control, with the credit to bank.", 2: "Production overhead control is debited with indirect production labour; the credit is in wages control.", 4: "When all wages are charged out the account has no balance; any balance is an accrual or prepayment of wages." },
      why: "The account collects gross wages on the debit side and charges them out on the credit side: direct labour to work in progress, indirect labour to overhead.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b2-12", o: "c1b2", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements.\n1. Idle time of direct workers is debited to work in progress.\n2. The pay of production supervisors is debited to production overhead control.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: idle time is indirect and goes to production overhead control.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: supervisors are indirect production labour." },
      why: "Idle time and supervisors' pay are both indirect production labour, debited to production overhead control; only productive direct labour goes to work in progress.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-13", o: "c1b2", type: "mc", marks: 2, diff: 3,
      stem: "In August, Morley Glass debited its wages control account with $60,000 of wages paid and deductions withheld. It credited the account with work in progress $44,000, production overhead control $12,000 and administration overhead $6,500. What balance is left on the account and what does it show?",
      options: ["A debit balance of $2,500: wages owed at the end of August", "A credit balance of $2,500: wages paid in advance", "A credit balance of $2,500: wages owed at the end of August", "A debit balance of $2,500: wages paid in advance"],
      answer: 2,
      wrong: { 0: "Credits exceed debits, so the balance is a credit, not a debit.", 1: "The balance is a credit, but more cost has been charged than paid, so wages are owed, not prepaid.", 3: "A debit balance would mean more paid than charged; here more has been charged than paid." },
      why: "Credits total $62,500 against debits of $60,000. $2,500 of wages has been charged to cost but not yet paid: a credit balance, an accrual owed to employees.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-14", o: "c1b2", type: "mc", marks: 2, diff: 1,
      stem: "Which entry records the payment of net wages to employees by bank transfer?",
      options: ["Dr Bank, Cr Wages control", "Dr Work in progress, Cr Bank", "Dr Wages control, Cr Bank", "Dr Production overhead control, Cr Bank"],
      answer: 2,
      wrong: { 0: "This reverses the entry: paying money out credits the bank.", 1: "Labour reaches work in progress only through wages control, after the time records are analysed.", 3: "Wages are collected in wages control first; overhead is charged later from the analysis." },
      why: "Paying wages reduces the bank balance (credit) and adds to the wages cost collected in wages control (debit), ready to be charged out.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b2-15", o: "c1b2", type: "num", marks: 2, diff: 3,
      stem: "Direct workers at Quayle Metals were paid for 3,000 hours in September at a basic rate of $15 an hour. These hours included 200 hours of idle time and 250 hours of overtime paid at time and a half because of the general workload. How much of their pay is debited to production overhead control, to the nearest $?",
      answer: { value: 4875, dp: 0, unit: "$" },
      steps: [
        "Idle time = 200 x $15 = $3,000.",
        "Overtime premium = 250 x ($15 x 0.5) = 250 x $7.50 = $1,875.",
        "Production overhead = $3,000 + $1,875 = $4,875.",
        "Work in progress takes (3,000 - 200) x $15 = $42,000."
      ],
      why: "Idle time and a general overtime premium are indirect production labour, so both are debited to production overhead control; productive hours at basic go to work in progress.",
      rev: ["solve", "fact"]
    },

    // c1b3: time-based, piecework and incentive schemes
    {
      id: "c1b3-01", o: "c1b3", type: "num", marks: 2, diff: 2,
      stem: "Selby Pottery pays its throwers $1.20 per pot with a guaranteed minimum of $400 a week. In one week Imran made 310 pots. What is his pay for the week, to the nearest $?",
      answer: { value: 400, dp: 0, unit: "$" },
      steps: [
        "Piecework earnings = 310 x $1.20 = $372.",
        "$372 is below the guaranteed minimum of $400.",
        "Imran is paid the higher amount: $400."
      ],
      why: "Under piecework with a guaranteed minimum the employee is paid the higher of piecework earnings and the guarantee, not the two added together.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-02", o: "c1b3", type: "mc", marks: 2, diff: 2,
      stem: "Varga Electronics pays assemblers a differential piece rate: $0.50 per unit for the first 200 units in a week, $0.60 per unit for units 201 to 300 and $0.70 per unit above 300. Each rate applies only to the units within its band. Mei assembled 340 units this week. What is her pay?",
      options: ["$238", "$188", "$204", "$170"],
      answer: 1,
      wrong: { 0: "This pays all 340 units at the top rate of $0.70, but each rate applies only to its own band.", 2: "This pays all 340 units at the middle rate of $0.60.", 3: "This pays all 340 units at the lowest rate of $0.50." },
      why: "200 x $0.50 = $100, plus 100 x $0.60 = $60, plus 40 x $0.70 = $28: $188. Each band's rate applies only to the units in that band.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-03", o: "c1b3", type: "num", marks: 2, diff: 2,
      stem: "Hal is paid $15 an hour plus a bonus of half of the time saved, valued at his hourly rate. This week he worked 38 hours and produced output with a time allowance of 44 hours. What is his total pay for the week, to the nearest $?",
      answer: { value: 615, dp: 0, unit: "$" },
      steps: [
        "Time-based pay = 38 x $15 = $570.",
        "Time saved = time allowed 44 - time taken 38 = 6 hours.",
        "Bonus = 50% x 6 x $15 = $45.",
        "Total pay = $570 + $45 = $615."
      ],
      why: "An individual bonus based on time saved rewards finishing work in less than the time allowed: the bonus is a share of the hours saved, valued at the hourly rate, added to time-based pay.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-04", o: "c1b3", type: "mc", marks: 2, diff: 2,
      stem: "A team of five packers at Orme Foods has a weekly target of 1,000 cases. The team earns a bonus of $2 for each case packed above the target, shared equally among its members. This week the team packed 1,180 cases. What bonus does each packer receive?",
      options: ["$360", "$472", "$72", "$400"],
      answer: 2,
      wrong: { 0: "This is the team's whole bonus pool (180 x $2), not each packer's share.", 1: "This pays the bonus on all 1,180 cases instead of only those above the target.", 3: "This pays the bonus on the 1,000-case target instead of on the 180 cases above it." },
      why: "Cases above target = 1,180 - 1,000 = 180. Pool = 180 x $2 = $360, shared among five packers: $72 each.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-05", o: "c1b3", type: "mc", marks: 2, diff: 1,
      stem: "Under which pay scheme does an employee have no direct financial incentive to raise output?",
      options: ["Straight piecework", "Differential piecework", "Individual bonus scheme", "Time rate"],
      answer: 3,
      wrong: { 0: "Under straight piecework every extra unit raises pay.", 1: "Differential piecework rewards extra output at rising rates.", 2: "An individual bonus rewards beating a target, which is an incentive." },
      why: "A time rate pays hours attended multiplied by the rate, so pay is the same whatever is produced.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-06", o: "c1b3", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the main risk an employer faces when it moves its staff from a time rate to straight piecework?",
      options: ["Staff have no reason to work faster", "Quality may fall as staff rush to make more units", "Output becomes harder to count", "Labour cost per unit rises with every extra unit"],
      answer: 1,
      wrong: { 0: "That is the weakness of a time rate; piecework rewards speed.", 2: "Piecework needs output to be counted, but that does not make it harder to count.", 3: "Under straight piecework the labour cost per unit stays the same, at the piece rate." },
      why: "When pay follows the number of units, staff may trade quality for quantity, so piecework needs inspection of the work.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-07", o: "c1b3", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the pay scheme it describes.",
      rows: ["Paid a higher rate per unit once output passes set levels", "Paid the same hourly rate whatever the output", "Paid the higher of output-based earnings and a fixed sum", "Paid a set amount for each unit made, with no minimum"],
      cols: ["Time rate", "Straight piecework", "Differential piecework", "Piecework with guaranteed minimum"],
      answer: [2, 0, 3, 1],
      why: "A time rate follows hours only; straight piecework pays per unit; differential piecework raises the rate with output; a guaranteed minimum pays the higher of piecework and the guarantee.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-08", o: "c1b3", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of a group bonus scheme over individual bonuses?",
      options: ["Each worker is rewarded exactly for their own effort", "It encourages members to work as a team", "Less able members cannot benefit from others' work", "It suits work where output can only be measured for the team", "Inspection of quality is no longer needed"],
      answer: [1, 3],
      wrong: { 0: "A shared bonus weakens the link between one worker's effort and their reward.", 2: "The opposite: weaker members can ride on the effort of others.", 4: "Any output-based bonus still needs quality checks." },
      why: "A group bonus rewards the team's joint output, so it encourages cooperation and works where individual output cannot be measured separately.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-09", o: "c1b3", type: "mc", marks: 2, diff: 2,
      stem: "Tomas is paid $22 an hour at Lindqvist Bottling, well above the $17 an hour usual in the area. In return he has agreed to keep his output at 30 cases an hour or more. Which pay scheme is this?",
      options: ["High day-rate", "Differential piecework", "Profit-sharing", "Straight piecework"],
      answer: 0,
      wrong: { 1: "Differential piecework pays per unit at rising rates; Tomas is paid per hour.", 2: "Profit-sharing pays a share of company profit, not a higher hourly rate.", 3: "Straight piecework pays per unit made, not per hour." },
      why: "A high day-rate pays a time rate above the usual level in return for an agreed high level of output.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-10", o: "c1b3", type: "num", marks: 2, diff: 2,
      stem: "Roxby Garments pays machinists $18 for each standard hour of output. Product X has a standard time of 15 minutes and product Y a standard time of 20 minutes. Last week Nadia made 120 units of X and 90 units of Y. What is her pay for the week, to the nearest $?",
      answer: { value: 1080, dp: 0, unit: "$" },
      steps: [
        "Standard hours for X = 120 x 15 ÷ 60 = 30.",
        "Standard hours for Y = 90 x 20 ÷ 60 = 30.",
        "Total standard hours = 60.",
        "Pay = 60 x $18 = $1,080."
      ],
      why: "Piecework expressed in standard hours lets different products be paid on one scale: each unit earns its standard time, valued at the rate per standard hour.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-11", o: "c1b3", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Under a time rate scheme, an employee's pay rises if they produce more units in the same hours.\n2. A guaranteed minimum protects employees' pay when output is low for reasons beyond their control.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: time-rate pay depends only on hours.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the guarantee is paid when piecework earnings fall below it." },
      why: "A time rate pays for hours, not units. A guaranteed minimum shields piece workers when, for example, machines break down or materials run short.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-12", o: "c1b3", type: "mc", marks: 2, diff: 3,
      stem: "Gilchrist Cakes pays decorators $1.50 per cake, with a guaranteed minimum of $90 for each day worked; the guarantee is applied day by day. Jo's output for one week is shown in the table. What is Jo's pay for the week?",
      table: { caption: "Jo: cakes decorated", head: ["Day", "Cakes"], rows: [["Monday", 70], ["Tuesday", 52], ["Wednesday", 64], ["Thursday", 55], ["Friday", 72]] },
      options: ["$469.50", "$489.00", "$450.00", "$649.50"],
      answer: 1,
      wrong: { 0: "This pays straight piecework on all 313 cakes and ignores the daily guarantee on Tuesday and Thursday.", 2: "This pays only the guarantee of $90 for each of five days.", 3: "This adds the $90 guarantee on top of piecework on the low days, instead of paying the higher of the two." },
      why: "Daily pay is the higher of piecework and $90: Monday $105, Tuesday $90 (not $78), Wednesday $96, Thursday $90 (not $82.50), Friday $108. Total $489.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-13", o: "c1b3", type: "mc", marks: 2, diff: 2,
      stem: "What is the main weakness of a profit-sharing scheme as an incentive for individual employees?",
      options: ["It can be used only for direct workers", "It encourages staff to rush and spoil quality", "The link between one person's effort and the payout is weak", "It gives staff no interest in the business"],
      answer: 2,
      wrong: { 0: "Profit-sharing can include every employee, direct or indirect.", 1: "Rushing is the risk of piecework, where pay follows each unit made.", 3: "Profit-sharing is meant to give staff an interest in the business." },
      why: "Profit depends on many things beyond one employee's work, and is paid out late, so it does little to drive individual effort, though it can build loyalty.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-14", o: "c1b3", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a feature of a well-designed incentive scheme?",
      options: ["Employees can easily work out what they will earn", "Bonuses are paid soon after the work is done", "Targets are changed often and without notice", "Rewards are related to the effort employees control"],
      answer: 2,
      wrong: { 0: "A scheme staff understand is more likely to motivate them.", 1: "Paying soon after the effort keeps the link clear.", 3: "Rewarding what staff can control makes the scheme fair and effective." },
      why: "Targets that move without warning destroy trust and the link between effort and reward, so a good scheme keeps them stable and agreed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-15", o: "c1b3", type: "num", marks: 2, diff: 3,
      stem: "Beacon Printers pays a differential piece rate in which the rate for the output level reached applies to every unit made that week: up to 400 units $0.90 each, 401 to 500 units $1.00 each, above 500 units $1.10 each. Kofi made 520 units this week. What is his pay, to the nearest $?",
      answer: { value: 572, dp: 0, unit: "$" },
      steps: [
        "520 units is above 500, so the top rate applies.",
        "Under this scheme the rate reached applies to all units.",
        "Pay = 520 x $1.10 = $572."
      ],
      why: "Here the scheme states that the rate for the level reached covers every unit, so all 520 units are paid at $1.10, unlike a scheme paying each band at its own rate.",
      rev: ["solve", "fact"]
    },

    // c1b4: labour turnover
    {
      id: "c1b4-01", o: "c1b4", type: "num", marks: 2, diff: 1,
      stem: "Kirkby Logistics had 340 employees at the start of the year and 360 at the end. During the year 49 employees left, 7 of whom were not replaced because their posts were cut. What was the labour turnover rate for the year, as a percentage to one decimal place?",
      answer: { value: 12, dp: 1, unit: "%" },
      steps: [
        "Leavers who are replaced = 49 - 7 = 42.",
        "Average employees = (340 + 360) ÷ 2 = 350.",
        "Labour turnover = 42 ÷ 350 x 100% = 12.0%."
      ],
      why: "Labour turnover counts only leavers who are replaced, divided by the average number employed in the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-02", o: "c1b4", type: "mc", marks: 2, diff: 2,
      stem: "Brampton Care had 250 staff at the start of the year and 290 at the end. During the year 36 staff left and were all replaced, and 40 extra staff were taken on for a new home. What was the labour turnover rate for the year?",
      options: ["14.4%", "12.4%", "28.1%", "13.3%"],
      answer: 3,
      wrong: { 0: "This divides by the opening number of 250, not the average of 270.", 1: "This divides by the closing number of 290, not the average of 270.", 2: "This counts all 76 people taken on, but the 40 for the new home filled new posts and did not replace leavers." },
      why: "Leavers who are replaced = 36; average staff = (250 + 290) ÷ 2 = 270; 36 ÷ 270 x 100% = 13.3%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-03", o: "c1b4", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a preventive cost of labour turnover?",
      options: ["Training given to new starters", "Advertising vacant posts", "The cost of a staff welfare and pension scheme", "Extra scrap made by inexperienced new staff"],
      answer: 2,
      wrong: { 0: "Training new starters follows from someone leaving: a replacement cost.", 1: "Advertising a vacancy follows from someone leaving: a replacement cost.", 3: "Scrap from inexperienced replacements is a replacement cost." },
      why: "Preventive costs are spent to keep staff from leaving, such as welfare and pension schemes. Replacement costs follow once someone has left.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-04", o: "c1b4", type: "match", marks: 2, diff: 1,
      stem: "Is each cost incurred by Dalby Hotels a replacement cost or a preventive cost of labour turnover?",
      rows: ["Managers' time interviewing for a vacancy", "Improving staff rest rooms", "Lower output while a new chef learns the job", "A career development programme"],
      cols: ["Replacement cost", "Preventive cost"],
      answer: [0, 1, 0, 1],
      why: "Interviewing and lost output while a starter learns follow from someone leaving. Better rest rooms and career development are spent to keep staff.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-05", o: "c1b4", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are unavoidable causes of labour turnover?",
      options: ["An employee retires at the normal retirement age", "Poor relations with a supervisor", "Pay below the rates of nearby employers", "An employee moves abroad when their partner takes a job there", "No training or promotion prospects"],
      answer: [0, 3],
      wrong: { 1: "Supervision is within the employer's control, so this cause is avoidable.", 2: "Pay rates are set by the employer, so this cause is avoidable.", 4: "Training and promotion can be offered, so this cause is avoidable." },
      why: "Retirement and a partner's move abroad are outside the employer's control. Pay, supervision and prospects can be changed by the employer, so those causes are avoidable.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-06", o: "c1b4", type: "num", marks: 2, diff: 2,
      stem: "Melrose Retail had 240 employees at the start of the year and 280 at the end. Its labour turnover rate for the year was 15%. How many leavers were replaced during the year? Give a whole number.",
      answer: { value: 39, dp: 0, unit: "" },
      steps: [
        "Average employees = (240 + 280) ÷ 2 = 260.",
        "Leavers replaced = 15% x 260 = 39."
      ],
      why: "Rearranging the labour turnover formula, leavers who are replaced = rate x average number of employees.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-07", o: "c1b4", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following leavers would NOT be counted when calculating the labour turnover rate?",
      options: ["A machinist who resigned and was replaced", "A welder who was dismissed and replaced", "A supervisor who retired and was replaced", "A clerk whose post was abolished when she left"],
      answer: 3,
      wrong: { 0: "A resignation that has to be filled counts as a leaver.", 1: "A dismissed employee who is replaced counts as a leaver, whatever the reason for leaving.", 2: "A retirement that is filled counts as a leaver." },
      why: "Labour turnover counts leavers who have to be replaced. When a post is abolished nobody replaces the leaver, so she is left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-08", o: "c1b4", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements.\n1. A high labour turnover rate can increase the cost of scrap and wasted materials.\n2. A business should cut labour turnover to nil, whatever it costs to do so.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: prevention is worth paying for only while it saves more than it costs.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: inexperienced replacements waste more." },
      why: "New staff make more mistakes, so high turnover raises scrap. Some turnover is unavoidable, and prevention is only worth it while it costs less than the replacement costs it saves.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-09", o: "c1b4", type: "mc", marks: 2, diff: 3,
      stem: "Oakfield Insurance had 1,200 staff at the start of the year and 1,000 at the end. During the year 260 staff left: 200 of them took voluntary redundancy and were not replaced, and the rest were replaced. What was the labour turnover rate for the year, to two decimal places?",
      options: ["23.64%", "5.45%", "5.00%", "6.00%"],
      answer: 1,
      wrong: { 0: "This counts all 260 leavers, but the 200 redundancies were not replaced.", 2: "This divides 60 by the opening number of 1,200 instead of the average.", 3: "This divides 60 by the closing number of 1,000 instead of the average." },
      why: "Leavers replaced = 260 - 200 = 60; average staff = (1,200 + 1,000) ÷ 2 = 1,100; 60 ÷ 1,100 x 100% = 5.45%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-10", o: "c1b4", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of holding exit interviews with employees who resign?",
      options: ["To find out why staff leave, so avoidable causes can be tackled", "To work out the labour turnover rate for the period", "To recruit a replacement more quickly", "To recover training costs from the leaver"],
      answer: 0,
      wrong: { 1: "The rate is worked out from staff numbers, not from interviews.", 2: "Recruitment is a separate process; the interview looks back at why someone left.", 3: "Exit interviews gather information; they are not a way of charging leavers." },
      why: "Exit interviews reveal the reasons for leaving. Those within the employer's control (pay, supervision, prospects) can then be addressed to reduce turnover.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-11", o: "c1b4", type: "mc", marks: 2, diff: 2,
      stem: "Darius, the HR manager at Westbrook Logistics, finds that most leavers resign within three months of joining. In exit interviews they say they were never shown how to do the job properly. Which action would most directly reduce this turnover?",
      options: ["Pay a long-service bonus to staff with ten years' service", "Spend more on advertising each vacancy", "Raise the pay of experienced supervisors only", "Improve induction and early training for new starters"],
      answer: 3,
      wrong: { 0: "Long-serving staff are not the ones leaving; the problem is with new starters.", 1: "More advertising fills posts again but does nothing about why new starters leave.", 2: "The leavers are new starters, not supervisors." },
      why: "The cause is avoidable and is named by the leavers: poor induction. Better induction and training is a preventive cost aimed at that cause.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-12", o: "c1b4", type: "num", marks: 2, diff: 1,
      stem: "Ellis Haulage estimates that each driver who leaves and is replaced costs it $600 in advertising, $400 in interviewing, $1,500 in training and $900 of lost contribution while the post is empty. 24 drivers left and were replaced last year. What was the total replacement cost, to the nearest $?",
      answer: { value: 81600, dp: 0, unit: "$" },
      steps: [
        "Cost per replaced driver = $600 + $400 + $1,500 + $900 = $3,400.",
        "Total = 24 x $3,400 = $81,600."
      ],
      why: "Replacement costs include every cost that follows from a leaver: recruitment, selection, training and output lost while the post is filled again.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-13", o: "c1b4", type: "mc", marks: 2, diff: 3,
      stem: "Staff numbers in Hendry Mills' two departments are shown in the table. What is the labour turnover rate for the whole factory for the year?",
      table: { caption: "Hendry Mills: staff in the year", head: ["Department", "Staff at start", "Staff at end", "Leavers replaced"], rows: [["Spinning", 80, 100, 18], ["Weaving", 120, 100, 11]] },
      options: ["10.0%", "15.0%", "14.5%", "20.0%"],
      answer: 2,
      wrong: { 0: "This is the Weaving department's rate only (11 ÷ 110).", 1: "This averages the two departments' rates (20% and 10%), ignoring their different sizes.", 3: "This is the Spinning department's rate only (18 ÷ 90)." },
      why: "Factory leavers replaced = 18 + 11 = 29; average staff = (200 + 200) ÷ 2 = 200; 29 ÷ 200 x 100% = 14.5%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-14", o: "c1b4", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely results of a high rate of labour turnover?",
      options: ["Lower training costs", "More management time spent on recruitment", "Less wastage of materials", "Fewer accidents at work", "Lower average output per hour worked"],
      answer: [1, 4],
      wrong: { 0: "More starters need more training, so training costs rise.", 2: "Inexperienced starters waste more materials, not less.", 3: "New staff unfamiliar with the work tend to have more accidents." },
      why: "Each leaver has to be replaced and the replacement has to learn, so recruitment work rises and output per hour falls while starters gain experience.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b4-15", o: "c1b4", type: "mc", marks: 2, diff: 1,
      stem: "Which formula gives the labour turnover rate for a period?",
      options: ["All leavers ÷ employees at the start x 100%", "Leavers replaced ÷ average employees x 100%", "New recruits ÷ employees at the end x 100%", "Leavers replaced ÷ employees at the end x 100%"],
      answer: 1,
      wrong: { 0: "It counts leavers who were not replaced and uses the opening number instead of the average.", 2: "Recruits include people taken on for new posts, and the closing number is not the average.", 3: "The closing number is used instead of the average for the period." },
      why: "The rate compares leavers who have to be replaced with the average number employed during the period.",
      rev: ["solve", "fact"]
    },

    // c1b5: efficiency, capacity and production volume ratios
    {
      id: "c1b5-01", o: "c1b5", type: "num", marks: 2, diff: 1,
      stem: "Each unit of Arden Valves' product has a standard time of 2 hours. In April the factory made 1,800 units and its direct workers worked 3,750 hours. What was the labour efficiency ratio, as a percentage to one decimal place?",
      answer: { value: 96, dp: 1, unit: "%" },
      steps: [
        "Standard hours produced = 1,800 x 2 = 3,600.",
        "Efficiency ratio = 3,600 ÷ 3,750 x 100% = 96.0%."
      ],
      why: "The efficiency ratio compares the standard hours that the output should have taken with the hours actually worked.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-02", o: "c1b5", type: "mc", marks: 2, diff: 2,
      stem: "Bexley Pressings' labour hours for the quarter are shown in the table. What was the capacity ratio?",
      table: { caption: "Bexley Pressings: labour hours for the quarter", head: ["Hours", "Number"], rows: [["Budgeted hours", "5,000"], ["Actual hours worked", "5,400"], ["Standard hours produced", "5,130"]] },
      options: ["95.0%", "102.6%", "108.0%", "92.6%"],
      answer: 2,
      wrong: { 0: "This is the efficiency ratio: 5,130 ÷ 5,400.", 1: "This is the production volume ratio: 5,130 ÷ 5,000.", 3: "This turns the capacity formula upside down: 5,000 ÷ 5,400." },
      why: "Capacity ratio = actual hours worked ÷ budgeted hours x 100% = 5,400 ÷ 5,000 = 108.0%: 8% more hours were worked than budgeted.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-03", o: "c1b5", type: "num", marks: 2, diff: 2,
      stem: "Corbett Doors' data for March are shown in the table. What was the production volume ratio, as a percentage to one decimal place?",
      table: { caption: "Corbett Doors: March", head: ["Item", "Figure"], rows: [["Budgeted output (units)", "1,500"], ["Standard time per unit (hours)", 4], ["Actual output (units)", "1,380"], ["Actual hours worked", "5,700"]] },
      answer: { value: 92, dp: 1, unit: "%" },
      steps: [
        "Budgeted hours = 1,500 x 4 = 6,000.",
        "Standard hours produced = 1,380 x 4 = 5,520.",
        "Production volume ratio = 5,520 ÷ 6,000 x 100% = 92.0%.",
        "The actual hours of 5,700 are not needed for this ratio."
      ],
      why: "The production volume ratio compares the standard hours of actual output with the budgeted hours; it equals efficiency x capacity.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-04", o: "c1b5", type: "mc", marks: 2, diff: 3,
      stem: "In a period, Rothwell Fabrics' capacity ratio was 105% and its production volume ratio was 98%. What was its efficiency ratio, to one decimal place?",
      options: ["93.3%", "102.9%", "107.1%", "101.5%"],
      answer: 0,
      wrong: { 1: "This multiplies the two ratios; production volume is the product, so efficiency is volume ÷ capacity.", 2: "This divides capacity by volume, the wrong way up.", 3: "This averages the two ratios, which has no meaning." },
      why: "Production volume = efficiency x capacity, so efficiency = 0.98 ÷ 1.05 = 0.9333, or 93.3%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-05", o: "c1b5", type: "mc", marks: 2, diff: 1,
      stem: "A department reports a labour efficiency ratio of 110%. What does this mean?",
      options: ["10% more hours were worked than budgeted", "Output was 10% above the budgeted output", "Labour cost was 10% below budget", "110 standard hours of output were made for every 100 hours worked"],
      answer: 3,
      wrong: { 0: "Hours worked against budget is the capacity ratio.", 1: "Output against budget is the production volume ratio.", 2: "The ratio measures hours, not cost; pay rates could differ from budget." },
      why: "Efficiency = standard hours produced ÷ actual hours worked. At 110%, staff made output worth 110 standard hours in each 100 hours worked.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-06", o: "c1b5", type: "match", marks: 2, diff: 1,
      stem: "Match each formula (x 100%) to the ratio it gives.",
      rows: ["Actual hours worked ÷ budgeted hours", "Standard hours produced ÷ budgeted hours", "Standard hours produced ÷ actual hours worked"],
      cols: ["Efficiency ratio", "Capacity ratio", "Production volume ratio"],
      answer: [1, 2, 0],
      why: "Capacity compares hours worked with budget; production volume compares output (in standard hours) with budget; efficiency compares output with hours worked.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-07", o: "c1b5", type: "num", marks: 2, diff: 2,
      stem: "Tilsley Furniture makes two products. Its output and standard times for June are shown in the table, and its staff worked 1,250 hours. What was the labour efficiency ratio, as a percentage to one decimal place?",
      table: { caption: "Tilsley Furniture: June", head: ["Product", "Units made", "Standard hours per unit"], rows: [["Tables", 400, 1.5], ["Cabinets", 300, 2.4]] },
      answer: { value: 105.6, dp: 1, unit: "%" },
      steps: [
        "Standard hours for tables = 400 x 1.5 = 600.",
        "Standard hours for cabinets = 300 x 2.4 = 720.",
        "Standard hours produced = 600 + 720 = 1,320.",
        "Efficiency ratio = 1,320 ÷ 1,250 x 100% = 105.6%."
      ],
      why: "Converting each product's output into standard hours lets them be added; efficiency then compares those standard hours with the hours worked.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-08", o: "c1b5", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The production volume ratio equals the efficiency ratio multiplied by the capacity ratio.\n2. A capacity ratio above 100% shows that staff worked faster than standard.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: capacity measures hours worked against budget, not speed.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the actual hours cancel when efficiency and capacity are multiplied." },
      why: "(Std hrs ÷ actual hrs) x (actual hrs ÷ budgeted hrs) = std hrs ÷ budgeted hrs. Working faster than standard shows in the efficiency ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-09", o: "c1b5", type: "mr", marks: 2, diff: 3,
      stem: "In a period, Ingram Cables had a labour efficiency ratio of 90% and a capacity ratio of 110%. Which TWO of the following statements are correct?",
      options: ["Staff produced more than standard per hour worked", "More hours were worked than budgeted", "The production volume ratio was 200%", "Output was below the budgeted output", "Fewer hours were worked than budgeted"],
      answer: [1, 3],
      wrong: { 0: "Efficiency below 100% means less output per hour than standard.", 2: "Ratios multiply, not add: 0.9 x 1.1 = 0.99, so 99%.", 4: "Capacity above 100% means more hours than budgeted, not fewer." },
      why: "Capacity of 110% means 10% more hours than budget. Production volume = 0.9 x 1.1 = 99%, so output fell just short of budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-10", o: "c1b5", type: "num", marks: 2, diff: 2,
      stem: "Stanway Brushes budgeted to make 900 units in May, each with a standard time of 2 hours. Its staff actually worked 1,710 hours. What was the capacity ratio, as a percentage to one decimal place?",
      answer: { value: 95, dp: 1, unit: "%" },
      steps: [
        "Budgeted hours = 900 x 2 = 1,800.",
        "Capacity ratio = 1,710 ÷ 1,800 x 100% = 95.0%."
      ],
      why: "The capacity ratio compares the hours actually worked with the hours in the budget, here the budgeted output at standard time.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-11", o: "c1b5", type: "mc", marks: 2, diff: 3,
      stem: "Halden Instruments' staff worked 4,400 hours in a month at an efficiency ratio of 95%. Each unit has a standard time of 2 hours. How many units were made?",
      options: ["2,316", "4,180", "2,200", "2,090"],
      answer: 3,
      wrong: { 0: "This divides the hours by the efficiency ratio instead of multiplying: 4,400 ÷ 0.95 ÷ 2.", 1: "This is the standard hours produced, not yet turned into units.", 2: "This ignores the efficiency ratio and assumes work at standard speed." },
      why: "Standard hours produced = 95% x 4,400 = 4,180. At 2 standard hours a unit, output = 4,180 ÷ 2 = 2,090 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-12", o: "c1b5", type: "mc", marks: 2, diff: 1,
      stem: "Which ratio shows whether the labour hours available in the budget were actually worked?",
      options: ["Efficiency ratio", "Capacity ratio", "Production volume ratio", "Labour turnover rate"],
      answer: 1,
      wrong: { 0: "Efficiency measures output per hour worked, not hours against budget.", 2: "Production volume measures output against budget.", 3: "Labour turnover measures staff leaving, not hours worked." },
      why: "Capacity ratio = actual hours worked ÷ budgeted hours: it shows whether the planned hours were used.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-13", o: "c1b5", type: "mc", marks: 2, diff: 2,
      stem: "Elena manages a department that reported an efficiency ratio of 104% and a capacity ratio of 92% last month. Which explanation fits these results?",
      options: ["Staff worked slower than standard, but more hours than budgeted, so output beat budget", "Staff worked faster than standard and more hours than budgeted, so output beat budget", "Staff worked faster than standard, but fewer hours than budgeted, so output fell short of budget", "Staff worked slower than standard and fewer hours than budgeted, so output fell short of budget"],
      answer: 2,
      wrong: { 0: "Efficiency above 100% means faster than standard, and capacity below 100% means fewer hours.", 1: "Capacity of 92% means fewer hours than budgeted, and volume = 1.04 x 0.92 = 95.7%, below budget.", 3: "Efficiency of 104% means staff worked faster than standard." },
      why: "Efficiency 104%: faster than standard. Capacity 92%: fewer hours than budget. Volume = 1.04 x 0.92 = 95.68%, so output was below budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-14", o: "c1b5", type: "mc", marks: 2, diff: 2,
      stem: "Fairlie Moulding's data for the week are shown in the table. What was the production volume ratio?",
      table: { caption: "Fairlie Moulding: one week", head: ["Item", "Figure"], rows: [["Budgeted hours", "2,400"], ["Actual hours worked", "2,520"], ["Units made", 780], ["Standard hours per unit", 3]] },
      options: ["92.9%", "105.0%", "97.5%", "102.6%"],
      answer: 2,
      wrong: { 0: "This is the efficiency ratio: 2,340 ÷ 2,520.", 1: "This is the capacity ratio: 2,520 ÷ 2,400.", 3: "This turns the formula upside down: 2,400 ÷ 2,340." },
      why: "Standard hours produced = 780 x 3 = 2,340. Production volume = 2,340 ÷ 2,400 x 100% = 97.5%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b5-15", o: "c1b5", type: "mc", marks: 2, diff: 1,
      stem: "What is a standard hour?",
      options: ["An hour actually worked by a direct employee", "The amount of work that should be done in one hour at standard performance", "One hour of the budgeted working week", "An hour paid at the standard rate whatever is produced"],
      answer: 1,
      wrong: { 0: "Hours actually worked are actual hours, used in efficiency and capacity.", 2: "Budgeted hours are a planned quantity of time, not a measure of work.", 3: "That describes a time rate of pay, not a unit of output." },
      why: "A standard hour measures output: the work that should be done in an hour. It lets different products be added together.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b3-16", o: "c1b3", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about pay schemes true or false?",
      rows: ["Straight piecework pays a worker for the hours attended","Time-based pay rewards a worker directly for working faster","Under piecework with a guaranteed minimum, a worker can never earn more than the minimum"],
      cols: ["True","False"],
      answer: [1,1,1],
      why: "All three are false. Piecework pays per unit made; time-based pay is the same however fast the work; the guarantee is a floor, and a fast worker earns above it.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: []
};
