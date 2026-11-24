// ACCA MA part D6: Behavioural aspects of budgeting. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).d6 = {
  lessons: {
    d6a: {
      cap: "Budgets and motivation",
      tldr: "Budgets work through people: targets that are demanding but accepted, fair and quickly fed back raise effort; poor ones breed slack.",
      icon: "target",
      points: [
        { h: "Why motivation matters", t: "A budget is met only through the **actions of managers and staff**. Performance management therefore has to make people **want** to reach the targets, not just tell them what the targets are." },
        { h: "Goal congruence", t: "**Goal congruence** exists when managers, in pursuing their own aims, also serve the organisation as a whole. A budget system should steer personal goals towards the organisation's goals." },
        { h: "How hard the target is", t: "A target that is **too easy** gives no stretch. One seen as **unreachable** is abandoned and effort falls. Performance tends to be highest with a **demanding target the manager accepts** as achievable." },
        { h: "Two budgets", t: "An **expectations budget** is the best estimate of what will happen and is used for planning. An **aspirations budget** sets a higher target to motivate. One figure cannot always do both jobs well." },
        { h: "Fairness and control", t: "Under the **controllability principle** managers are judged only on costs and revenues they can influence. Being blamed for costs set elsewhere, such as apportioned head office rent, demotivates." },
        { h: "Feedback", t: "Clear, **prompt feedback** on actual results against budget lets managers correct course and see their progress. Reports that arrive months later, or only criticise, lose their motivating effect." },
        { h: "Dysfunctional behaviour", t: "Poorly designed budgets cause **budgetary slack** (padding costs or understating revenue), **spend it or lose it** at the year end, and **short-termism** such as cutting maintenance or training to hit this month's figure." },
        { h: "Slack wastes resources", t: "Slack makes targets easy, gives favourable variances that mean little and ties up resources where they are not needed. Budgets based on last year's spending encourage it." }
      ],
      visual: {
        kind: "scale", title: "How hard should a target be?",
        left: { h: "Too easy", t: "Met without effort; no stretch, slack builds up" },
        right: { h: "Too hard", t: "Seen as unreachable; managers give up trying" },
        marks: [
          { at: 15, h: "Expectations budget" },
          { at: 60, h: "Best: demanding but accepted" },
          { at: 95, h: "Ideal standard" }
        ]
      },
      terms: [
        { t: "Motivation", d: "The drive that makes a person act, and keep acting, towards a goal." },
        { t: "Goal congruence", d: "The state in which managers' own goals and the organisation's goals point the same way." },
        { t: "Budgetary slack", d: "The amount by which a manager deliberately overstates costs or understates revenue so that the budget is easier to meet." },
        { t: "Dysfunctional behaviour", d: "Action that helps a manager meet a target but harms the organisation as a whole." },
        { t: "Controllability principle", d: "The rule that managers are held responsible only for items they can control or significantly influence." },
        { t: "Aspirations budget", d: "A budget set above expected results to give managers a target to stretch for." },
        { t: "Expectations budget", d: "A budget showing the most likely results, used for planning and coordination." }
      ],
      example: {
        scenario: "Pellow Foods judges its depot managers only on monthly costs against a budget set at last year's spending. The Truro depot manager has $9,000 of maintenance budget left in the final month, and a forklift service is due next quarter.",
        steps: [
          "Budget base: next year's budget follows this year's spending, so an underspend means a cut.",
          "Behaviour: the manager books $9,000 of non-urgent work now (spend it or lose it).",
          "Earlier in the year he delayed the forklift service to stay under budget (short-termism).",
          "Both actions meet the monthly target but raise the company's total cost: no goal congruence.",
          "Fixes: base budgets on need rather than last year, judge maintenance over a longer period, and give prompt, fair feedback."
        ],
        answer: "The way the budget is set and used, not the manager's character, causes the harmful behaviour; redesigning the system restores goal congruence."
      },
      traps: [
        { wrong: "The easier the target, the better the result.", right: "Easy targets are met but give no stretch; performance is usually highest with a demanding target that is accepted." },
        { wrong: "A harder target always raises effort.", right: "Once a target is seen as out of reach, managers stop trying and performance falls." },
        { wrong: "Slack is harmless because the budget is met.", right: "Slack hides inefficiency and ties up resources that could be used elsewhere." },
        { wrong: "Every cost charged to a department belongs in its manager's report.", right: "Only controllable items should be used to judge the manager." }
      ],
      check: {
        q: "A cost budget is padded so that it is easier to meet. What is the padding called?",
        options: ["Budgetary slack", "Goal congruence", "A flexed budget"],
        answer: 0,
        why: "Budgetary slack is the deliberate overstatement of costs (or understatement of revenue) to make a budget easier to achieve."
      }
    },
    d6b: {
      cap: "Incentive schemes",
      tldr: "Incentives tie rewards to targets; a good scheme is clear, controllable and aligned with the organisation, and avoids short-termism.",
      icon: "money",
      points: [
        { h: "What they are", t: "An **incentive scheme** rewards managers for meeting targets: cash bonuses, **performance-related pay**, **profit-related pay**, **share options** or **non-financial rewards** such as recognition, promotion or more freedom." },
        { h: "Features of a good scheme", t: "Based on results the manager can **control**; linked to targets that serve the **organisation's goals**; **clear** and understood; paid **soon** after the effort; large enough to **matter**; hard to manipulate." },
        { h: "Individual or group", t: "**Individual** bonuses link reward closely to one person's effort. **Group** bonuses encourage cooperation but may reward those who contribute little, and one person's effort barely moves the result." },
        { h: "Share options", t: "Share options give the right to buy shares later at a set price, linking reward with **shareholders' interests** over the long term. But the share price also moves with markets the manager cannot control." },
        { h: "Short-termism", t: "A bonus on this year's profit tempts managers to cut **training, maintenance or research**, which raises profit now but harms the future. Mixing in non-financial and long-term measures reduces this." },
        { h: "Caps and thresholds", t: "Once a bonus reaches its **cap**, managers may delay sales into next year. If a **threshold** is out of reach, they may bring costs forward to make next year's target easier." },
        { h: "Working out a bonus", t: "Usually a **percentage of the excess** over a target: bonus = rate x (actual - target), zero if the target is missed, and no more than any cap." }
      ],
      visual: {
        kind: "compare", title: "Common incentive schemes",
        cols: ["Strength", "Main risk"],
        rows: [
          { h: "Cash bonus on budget", cells: ["Clear link to a target", "Short-termism and padded budgets"] },
          { h: "Profit-related pay", cells: ["Ties pay to overall results", "Weak link to one person's effort"] },
          { h: "Share options", cells: ["Aligns with shareholders, long term", "Share price moves for outside reasons"] },
          { h: "Non-financial rewards", cells: ["Recognition and freedom motivate cheaply", "Valued differently by different people"] }
        ]
      },
      terms: [
        { t: "Incentive scheme", d: "A plan that rewards people for reaching set targets in order to raise their effort." },
        { t: "Performance-related pay", d: "Pay that rises with an individual's measured performance against targets." },
        { t: "Profit-related pay", d: "A reward that depends on the profit of the business or division." },
        { t: "Share option", d: "The right to buy shares at a set price at a future date, valuable if the share price rises." },
        { t: "Bonus cap", d: "The maximum bonus payable, whatever the result." },
        { t: "Threshold", d: "The level of performance that must be passed before any bonus is earned." }
      ],
      example: {
        scenario: "Quillan Ltd pays its sales director 6% of sales above $2,000,000, capped at $45,000. Sales this year are $2,550,000. Next year she expects to be near $2,900,000 by November.",
        steps: [
          "Excess over target this year = $2,550,000 - $2,000,000 = $550,000.",
          "Bonus before cap = 6% x $550,000 = $33,000.",
          "$33,000 is below the $45,000 cap, so she is paid $33,000.",
          "Cap reached when 6% x excess = $45,000: excess = $750,000, sales = $2,750,000.",
          "Next year, at $2,900,000 by November she is past $2,750,000, so further sales that year earn nothing: she may push orders into January."
        ],
        answer: "This year's bonus is $33,000; next year the cap gives her a reason to delay sales, a dysfunctional effect the scheme should be designed to avoid."
      },
      traps: [
        { wrong: "Apply the bonus rate to the whole profit or sales.", right: "Most schemes pay a rate on the excess over the target only." },
        { wrong: "A shortfall gives a negative bonus.", right: "A missed target gives no bonus, not a deduction, unless the scheme says so." },
        { wrong: "Share options reward only the manager's own effort.", right: "Their value also follows market movements outside the manager's control." },
        { wrong: "A bigger bonus always means better results.", right: "Badly designed bonuses can raise manipulation and short-termism." }
      ],
      check: {
        q: "A manager earns 10% of profit above $100,000. Profit is $130,000. What is the bonus?",
        options: ["$3,000", "$13,000", "$10,000"],
        answer: 0,
        why: "The rate applies to the excess over the target: 10% x ($130,000 - $100,000) = $3,000."
      }
    },
    d6c: {
      cap: "Who sets the budget?",
      tldr: "Imposed budgets come from the top and are quick and consistent; participative ones start with budget holders and win commitment.",
      icon: "people",
      points: [
        { h: "Imposed (top-down)", t: "Senior managers set the budget and pass it down, with **little or no input** from the managers who must achieve it." },
        { h: "Participative (bottom-up)", t: "**Budget holders** draft their own budgets, which are combined and reviewed by senior managers. In practice most systems **negotiate** between the two." },
        { h: "For participation", t: "Uses **local knowledge**, so budgets are more realistic; managers feel **ownership** and commitment; morale and **communication** between levels improve; managers learn to plan." },
        { h: "Against participation", t: "Takes **longer**; managers may build in **slack**; drafts may not fit the **overall strategy**; needs managers with budgeting skill; **pseudo-participation** (input asked for, then ignored) breeds resentment." },
        { h: "For imposition", t: "**Quick**; budgets fit the organisation's **strategy and resources**; senior managers see the whole picture; less room for slack. Suits **small firms**, new businesses, crises and inexperienced managers." },
        { h: "Against imposition", t: "Ignores local knowledge, so targets may be **unrealistic**; managers feel no **ownership**; can create an **us and them** attitude and lower motivation and effort." }
      ],
      visual: {
        kind: "compare", title: "Imposed and participative budgets",
        cols: ["Imposed", "Participative"],
        rows: [
          { h: "Who drafts", cells: ["Senior managers", "Budget holders"] },
          { h: "Time taken", cells: ["Short", "Long"] },
          { h: "Local knowledge", cells: ["Little used", "Fully used"] },
          { h: "Commitment", cells: ["Low; may cause resentment", "High; managers own the targets"] },
          { h: "Slack risk", cells: ["Low", "Higher"] },
          { h: "Fit with strategy", cells: ["Built in", "Needs review from the top"] }
        ]
      },
      terms: [
        { t: "Imposed budget", d: "A budget set by senior managers and given to budget holders without their participation (top-down)." },
        { t: "Participative budget", d: "A budget drafted by the managers responsible for it and then agreed with senior managers (bottom-up)." },
        { t: "Negotiated budget", d: "A budget reached through discussion between senior managers and budget holders." },
        { t: "Pseudo-participation", d: "Asking managers for input that is then ignored, which often demotivates more than open imposition." }
      ],
      example: {
        scenario: "Tamsin Rowe has just taken over Brackwell Engineering, which faces a cash crisis. Its ten section heads have always drafted their own budgets over a three-month process.",
        steps: [
          "Need now: decisions within weeks, and every budget must fit tight cash limits.",
          "Participation would take too long and could add slack the business cannot afford.",
          "So the first budget is imposed from the top, with the reasons explained openly.",
          "Once cash is stable, section heads draft budgets again, reviewed against strategy and past results.",
          "Explaining changes avoids pseudo-participation and keeps commitment."
        ],
        answer: "Imposition fits the crisis; participation, with senior review, fits the stable years that follow. The choice depends on the circumstances."
      },
      traps: [
        { wrong: "Participation always gives a better budget.", right: "It can give slack, take too long and drift from strategy." },
        { wrong: "Imposed budgets are always demotivating and wrong.", right: "In a crisis, a new business or a small firm they can be the better choice." },
        { wrong: "Asking for views is enough to be participative.", right: "If input is then ignored, it is pseudo-participation and breeds resentment." }
      ],
      check: {
        q: "Which approach usually takes less time to prepare?",
        options: ["Imposed budgeting", "Participative budgeting", "Negotiated budgeting"],
        answer: 0,
        why: "Imposed budgets are set by a few senior managers; participative and negotiated ones need many drafts to be combined and discussed."
      }
    }
  },
  questions: [
    // d6a: budgets, targets and motivation
    {
      id: "d6a-01", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "When a manager deliberately overstates the costs expected in a budget so that it will be easier to meet, the overstatement is called ________.\nWhich words correctly complete this sentence?",
      options: ["a contingency allowance", "budgetary slack", "an adverse variance", "a flexed allowance"],
      answer: 1,
      wrong: { 0: "A contingency is an openly stated provision for uncertain events, approved by senior managers; slack is hidden padding.", 2: "An adverse variance is actual cost above budget; padding makes favourable variances more likely.", 3: "A flexed allowance is the budget adjusted to the actual level of activity." },
      why: "Budgetary slack is the deliberate padding of a budget, overstating costs or understating revenue, so that the targets are easier to achieve.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-02", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "Which kind of target is most likely to lead to the highest performance by a manager?",
      options: ["A target the manager expects to reach anyway", "A low target that is certain to be met", "An ideal target assuming no waste or idle time", "A demanding target the manager accepts"],
      answer: 3,
      wrong: { 0: "A target reached anyway gives no stretch, so effort is not raised.", 1: "A certain target is too easy and invites slack.", 2: "An ideal target is usually seen as unreachable, so managers give up." },
      why: "Performance rises as targets get harder only while the manager still accepts them as achievable. A demanding but accepted target gives the most effort; one seen as out of reach is abandoned.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-03", o: "d6a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about budgets and motivation true or false?",
      rows: [
        "A target that managers see as unreachable tends to lower their effort",
        "An easy target gives the best results because it is always met",
        "Managers should be judged only on items they can control",
        "Feedback is best given once a year so managers are not distracted"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Unreachable targets are abandoned, while easy ones give no stretch. The controllability principle judges managers on what they can influence. Feedback motivates when it is prompt; annual reports come too late to act on.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-04", o: "d6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are examples of dysfunctional behaviour caused by budgets?",
      options: [
        "Agreeing targets with the managers who will be responsible for them",
        "Spending the rest of a budget in the final month so that next year's is not cut",
        "Comparing actual costs with a budget flexed to actual output",
        "Cutting planned maintenance to keep this month's costs within budget",
        "Reporting variances to managers within a week of the month end"
      ],
      answer: [1, 3],
      wrong: { 0: "Participation is a way to improve motivation, not a harmful behaviour.", 2: "Flexing makes the comparison fairer; it is good practice.", 4: "Prompt reporting is good practice that supports control." },
      why: "Dysfunctional behaviour helps a manager meet a target while harming the organisation. Spending to protect next year's budget wastes money, and cutting maintenance stores up larger costs for later.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-05", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Asha manages a call centre. Her cost target was set before a national pay rise that she could not influence, and she now believes it is impossible to meet. What is the most likely effect on her behaviour?",
      options: ["Her effort rises because the target is harder", "She stops trying to meet the target", "She becomes more goal congruent", "Her behaviour does not change"],
      answer: 1,
      wrong: { 0: "Harder targets raise effort only while they are still seen as achievable.", 2: "An impossible target makes her less likely to act in line with the organisation's aims.", 3: "Targets do affect behaviour; that is why budgets are used to motivate." },
      why: "Once a target is seen as out of reach, managers tend to give up on it, so effort and cost control both fall. The pay rise is also outside her control, so judging her on it is unfair.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-06", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "________ exists when managers, in pursuing their own goals, also act in the best interests of the organisation as a whole.\nWhich words correctly complete this sentence?",
      options: ["Budgetary slack", "Responsibility accounting", "Management by exception", "Goal congruence"],
      answer: 3,
      wrong: { 0: "Slack is padding in a budget, which works against the organisation's interests.", 1: "Responsibility accounting charges costs and revenues to the managers responsible for them.", 2: "Management by exception focuses attention on significant variances." },
      why: "Goal congruence means personal goals and organisational goals point the same way. A budget and reward system should be designed so that a manager who chases the target also helps the organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-07", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 An aspirations budget sets targets above the results expected, in order to motivate managers.\n2 An expectations budget gives the best estimate of actual results and is suited to planning.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the expectations budget is the planning figure.", 1: "Statement 1 is also correct: the aspirations budget is the motivating target.", 3: "Both statements describe the two budgets correctly." },
      why: "A budget used to motivate is often set higher than the figure used for planning. Some organisations keep two budgets: an expectations budget for planning and an aspirations budget as a stretch target.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-08", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "Brent manages a production department. Under the controllability principle, which cost should NOT be used to judge his performance?",
      options: ["Materials used in his own department", "Overtime he has authorised", "Head office rent apportioned to him", "Repairs to machines he schedules"],
      answer: 2,
      wrong: { 0: "His department's use of materials, and so wastage, is within his influence.", 1: "He decides whether to authorise overtime, so it is controllable by him.", 3: "He schedules the repairs, so he influences this cost." },
      why: "The controllability principle holds managers responsible only for what they can control or significantly influence. Head office rent is set elsewhere and merely shared out to his department.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-09", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Carys has $15,000 left in her department's training budget in the final month of the year. She books courses of doubtful value so that next year's budget is not cut. Which feature of the budget system most likely encourages this?",
      options: ["Next year's budget is based on this year's spending", "Actual costs are compared with a budget flexed to actual output", "Managers take part in setting their own budgets", "Variances are reported to managers every month"],
      answer: 0,
      wrong: { 1: "Flexing adjusts for activity and does not reward spending.", 2: "Participation does not by itself link next year's budget to this year's spending.", 3: "Monthly reporting does not penalise an underspend." },
      why: "When next year's budget is set by adding to this year's spending (incremental budgeting), an underspend leads to a cut, so managers spend it or lose it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-10", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "Which statement best explains why motivation matters in budgetary control?",
      options: ["Motivated staff make budgets unnecessary", "Motivation removes the need to report variances", "Budgets are achieved through people's actions", "Only motivated managers may prepare budgets"],
      answer: 2,
      wrong: { 0: "Budgets are still needed to plan, coordinate and control.", 1: "Variances are still needed to show where results differ from plan.", 3: "There is no such rule; budgets should motivate those who must meet them." },
      why: "A budget is only figures until managers and staff act on it. Performance management depends on people wanting to reach the targets, so the system must be designed with motivation in mind.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-11", o: "d6a", type: "match", marks: 2, diff: 1,
      stem: "For each feature of a budget system, is it more likely to raise or to lower managers' motivation?",
      rows: [
        "Targets are accepted by managers as fair",
        "Managers are blamed for costs they cannot control",
        "Results are reported months after the period ends",
        "Managers receive regular, clear feedback"
      ],
      cols: ["Likely to raise", "Likely to lower"],
      answer: [0, 1, 1, 0],
      why: "Accepted targets and regular feedback motivate. Blame for uncontrollable costs feels unfair, and late reports cannot be acted on, so both lower motivation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-12", o: "d6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons why a manager might build slack into a budget?",
      options: [
        "To make the budget a more accurate plan",
        "To make targets easier to meet and earn a bonus",
        "To show senior managers how efficient the department is",
        "To give a cushion against uncertainty in the coming year",
        "Because zero-based budgeting asks for every cost to be justified"
      ],
      answer: [1, 3],
      wrong: { 0: "Slack makes the budget less accurate as a plan.", 2: "Slack hides the true level of efficiency rather than showing it.", 4: "Zero-based budgeting challenges each cost, which makes slack harder to hide." },
      why: "Managers pad budgets when rewards depend on meeting them and to protect themselves against uncertain events. Both make the targets easier to meet at the organisation's expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-13", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "What is the main harm that budgetary slack causes an organisation?",
      options: ["Resources are tied up where not needed", "Most variances become adverse", "Targets become too hard to motivate", "Budgets can no longer be flexed"],
      answer: 0,
      wrong: { 1: "Padded cost budgets make favourable variances more likely, not adverse ones.", 2: "Slack makes targets easier, not harder.", 3: "A padded budget can still be flexed; it is just too generous." },
      why: "Slack overstates the resources needed, so money and capacity are allocated to areas that do not need them, inefficiency is hidden and favourable variances mean little.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-14", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Emrys, a factory manager, is judged only on monthly costs against budget. He cancels planned machine servicing to keep this month's costs within budget. This is an example of:",
      options: ["goal congruence", "short-termism", "participative budgeting", "management by exception"],
      answer: 1,
      wrong: { 0: "Cutting servicing helps his figure but harms the organisation, the opposite of goal congruence.", 2: "Participation concerns who sets the budget, not this behaviour.", 3: "Management by exception is a way of reporting variances, not a behaviour by the manager." },
      why: "Short-termism is improving results now at the expense of the future. Skipping servicing lowers this month's cost but risks breakdowns and higher repair costs later.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-15", o: "d6a", type: "match", marks: 2, diff: 2,
      stem: "For motivation, is each target too easy, about right or too hard?",
      rows: [
        "An ideal standard that assumes no waste or breakdowns",
        "Last year's actual spending plus 10% for comfort",
        "A stretching but achievable level agreed with the manager"
      ],
      cols: ["Too easy", "About right", "Too hard"],
      answer: [2, 0, 1],
      why: "Ideal standards are seen as unreachable and demotivate. Adding a cushion to last year's spending builds in slack. A stretching target the manager accepts gives the most effort.",
      rev: ['solve', 'fact']
    },

    // d6b: incentive schemes for managers
    {
      id: "d6b-01", o: "d6b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of a well-designed incentive scheme for managers?",
      options: [
        "It is based on results the manager can control",
        "It is paid long after the period, to avoid short-termism",
        "It is linked to targets that support the organisation's goals",
        "Its rules are kept from managers so they cannot game it",
        "Its target is set so high that few managers earn it"
      ],
      answer: [0, 2],
      wrong: { 1: "Rewards motivate best when they follow the effort soon; long delays weaken the link.", 3: "Managers must understand a scheme for it to steer their behaviour.", 4: "A target few can reach is seen as out of reach and demotivates." },
      why: "A good scheme rewards what the manager can influence, points towards the organisation's goals, is clear, is paid soon enough to feel linked to effort and is large enough to matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-02", o: "d6b", type: "num", marks: 2, diff: 1,
      stem: "Fenwick Ltd pays its general manager a bonus of 8% of profit above $250,000. Profit this year was $340,000. What is the bonus? Give your answer to the nearest $.",
      answer: { value: 7200, dp: 0, unit: "$" },
      steps: [
        "Excess over target = $340,000 - $250,000 = $90,000.",
        "Bonus = 8% x $90,000 = $7,200.",
        "(8% of the whole profit, $27,200, would ignore the target.)"
      ],
      why: "The bonus rate applies only to profit above the target, so the target is deducted first.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-03", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Gwen, a regional sales manager, earns a bonus of 5% of sales above $1,200,000, capped at $30,000. Her region's sales this year were $2,000,000. What is her bonus?",
      options: ["$40,000", "$100,000", "$30,000", "$60,000"],
      answer: 2,
      wrong: { 0: "5% x $800,000 = $40,000 ignores the $30,000 cap.", 1: "5% x $2,000,000 applies the rate to all sales, not the excess over the target.", 3: "5% x $1,200,000 applies the rate to the target instead of the excess." },
      why: "Excess = $2,000,000 - $1,200,000 = $800,000; 5% x $800,000 = $40,000, which is above the cap, so she is paid $30,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-04", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "A sales manager's bonus has already reached its annual cap with two months of the year left. Which behaviour does the scheme now encourage?",
      options: ["Delaying customer orders into next year", "Bringing forward next year's sales", "Raising sales effort in the last two months", "Cutting prices to win more orders now"],
      answer: 0,
      wrong: { 1: "Sales brought into this year earn nothing extra, as the cap is reached.", 2: "Extra sales this year add nothing to the bonus, so the scheme gives no reason for more effort.", 3: "More sales now add no bonus; the scheme gives no reason to chase them." },
      why: "Once the cap is reached, further sales this year earn no bonus, but the same sales booked next year would count towards next year's bonus. The manager has a reason to delay them, which harms the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-05", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "Hari's division will clearly miss the profit threshold for his bonus this year. Which behaviour is the bonus scheme most likely to encourage?",
      options: ["Cutting costs hard to get close to the threshold", "Bringing forward costs from next year into this year", "Pushing sales into this year at any price", "Asking for the threshold to be applied over two years"],
      answer: 1,
      wrong: { 0: "Getting closer earns nothing if the threshold is still missed.", 2: "Extra sales this year earn no bonus while the threshold is out of reach.", 3: "This is a request about the scheme, not the behaviour the current scheme rewards." },
      why: "With no bonus possible this year, extra costs now cost him nothing, while moving them out of next year makes next year's threshold easier to beat. Delaying income into next year has the same effect.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-06", o: "d6b", type: "mc", marks: 2, diff: 1,
      stem: "What is the main advantage of rewarding senior managers with share options?",
      options: ["They give an immediate cash reward", "They link reward with shareholders' interests", "Their value depends only on the manager's effort", "They remove the need for budget targets"],
      answer: 1,
      wrong: { 0: "Share options pay off only later, if the share price has risen.", 2: "The share price also moves with markets and the economy, which the manager cannot control.", 3: "Budgets and targets are still needed for planning and control." },
      why: "Share options become valuable when the share price rises, which is what shareholders want. They encourage managers to take a longer-term view of the company's value.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-07", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 Team bonuses encourage cooperation but may reward members who contribute little.\n2 Individual bonuses always improve teamwork.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: individual bonuses can set colleagues against each other.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct." },
      why: "Group schemes reward shared results, which encourages cooperation but lets some ride on others' effort. Individual schemes link reward to personal effort but may discourage helping colleagues.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-08", o: "d6b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about incentive schemes true or false?",
      rows: [
        "A bonus based on annual profit may encourage cuts in training",
        "Recognition and more freedom can motivate managers",
        "A scheme works best when its targets are hard to understand",
        "A bonus based on company profit is linked closely to each manager's effort"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Profit bonuses can cause short-termism, and non-financial rewards do motivate. A scheme must be understood to steer behaviour, and company profit depends on many people, so it links weakly to one manager's effort.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-09", o: "d6b", type: "num", marks: 2, diff: 2,
      stem: "Inchcape Stores pays a bonus pool of 3% of profit above $500,000, shared equally among its 4 store managers. Profit this year was $860,000. How much bonus does each manager receive? Give your answer to the nearest $.",
      answer: { value: 2700, dp: 0, unit: "$" },
      steps: [
        "Excess over target = $860,000 - $500,000 = $360,000.",
        "Bonus pool = 3% x $360,000 = $10,800.",
        "Each manager = $10,800 ÷ 4 = $2,700."
      ],
      why: "Work out the pool on the excess over the target first, then share it equally. A group scheme like this pays every manager the same whatever each one contributed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-10", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Which measure is LEAST suitable as the basis for a production manager's bonus?",
      options: ["Units produced per labour hour", "Material wastage as a % of usage", "Production cost per unit against standard", "The company's share price"],
      answer: 3,
      wrong: { 0: "Labour productivity in the department is within the manager's influence.", 1: "Wastage depends largely on how production is run, which the manager controls.", 2: "Cost per unit against standard reflects the manager's control of production costs." },
      why: "Incentives should be based on what the manager can control. The share price depends on the whole company and on market conditions, so it barely reflects a production manager's own performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-11", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "Jarrow Ltd's divisional manager earns 2% of the first $100,000 of profit above target and 4% of any profit above that. The target is $300,000 and actual profit was $480,000. What is the bonus?",
      options: ["$7,200", "$5,200", "$3,600", "$19,200"],
      answer: 1,
      wrong: { 0: "4% x $180,000 applies the higher rate to the whole excess.", 2: "2% x $180,000 applies the lower rate to the whole excess.", 3: "4% x $480,000 applies the higher rate to the whole profit." },
      why: "Excess = $480,000 - $300,000 = $180,000. First $100,000 at 2% = $2,000; remaining $80,000 at 4% = $3,200. Bonus = $5,200.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-12", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are problems with a bonus based only on this year's profit?",
      options: [
        "Managers will always ignore the target",
        "The scheme makes profit impossible to measure",
        "Managers may cut long-term spending such as research",
        "Profit cannot be linked with any manager",
        "Managers may shift the timing of income or costs"
      ],
      answer: [2, 4],
      wrong: { 0: "Profit targets do influence behaviour; that is the point of the scheme.", 1: "Profit can still be measured; the risk is that it is manipulated.", 3: "Divisional profit can be linked with the divisional manager, though not perfectly." },
      why: "A one-year profit bonus invites short-termism, such as cutting research or training, and manipulation, such as moving sales or costs between years to suit the bonus.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-13", o: "d6b", type: "mc", marks: 2, diff: 1,
      stem: "A bonus that is paid to every member of a department only if the department as a whole meets its target is ________ incentive scheme.\nWhich words correctly complete this sentence?",
      options: ["an individual", "a piecework", "a share option", "a group"],
      answer: 3,
      wrong: { 0: "An individual scheme rewards each person's own results.", 1: "Piecework pays per unit each worker makes.", 2: "A share option is a right to buy shares, not a departmental bonus." },
      why: "A group (team) scheme rewards shared results, encouraging cooperation, although individuals' contributions are not measured separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-14", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "Ilse's bonus depends on her division's return on investment (ROI), currently 22%. She rejects a project returning 15%, although the company's cost of capital is 10%. This is an example of:",
      options: ["goal congruence", "budgetary slack", "a lack of goal congruence", "top-down budgeting"],
      answer: 2,
      wrong: { 0: "Her decision suits her bonus but not the company, so her goals and the company's diverge.", 1: "Slack is padding a budget, not rejecting a project.", 3: "Top-down budgeting concerns who sets the budget." },
      why: "The project earns more than the cost of capital, so it would benefit the company, but it would lower her division's ROI and so her bonus. The incentive steers her away from the company's interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-15", o: "d6b", type: "match", marks: 2, diff: 1,
      stem: "Match each reward to the kind of incentive it is.",
      rows: [
        "An annual cash bonus for meeting a cost budget",
        "Share options that can be used in three years",
        "Public recognition and a larger say in decisions"
      ],
      cols: ["Short-term financial", "Long-term financial", "Non-financial"],
      answer: [0, 1, 2],
      why: "A cash bonus for this year's budget rewards the short term. Share options pay off later if the share price rises. Recognition and more say in decisions are rewards without money.",
      rev: ['solve', 'fact']
    },

    // d6c: participative and imposed budgeting
    {
      id: "d6c-01", o: "d6c", type: "mc", marks: 2, diff: 1,
      stem: "A budget set by senior managers with little or no input from the managers who must achieve it is ________ budget.\nWhich words correctly complete this sentence?",
      options: ["a participative", "an imposed", "a rolling", "a flexible"],
      answer: 1,
      wrong: { 0: "A participative budget is drafted by the managers responsible for it.", 2: "A rolling budget is updated period by period; that says nothing about who sets it.", 3: "A flexible budget is adjusted to the level of activity." },
      why: "An imposed (top-down) budget is set at the top and passed down to budget holders, who have little say in it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-02", o: "d6c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are advantages of participative budgeting?",
      options: [
        "It is quicker to prepare",
        "Managers feel ownership of the targets",
        "It removes the risk of budgetary slack",
        "It uses operational managers' local knowledge",
        "It fits strategy with no need for review"
      ],
      answer: [1, 3],
      wrong: { 0: "Participation takes longer because many managers draft and negotiate.", 2: "Participation raises the risk of slack, as managers set their own targets.", 4: "Drafts from below need review to make sure they fit the overall strategy." },
      why: "Managers who draft their own budgets use what they know of their areas, so budgets are more realistic, and they are more committed to targets they helped set.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-03", o: "d6c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are disadvantages of participative budgeting?",
      options: [
        "It takes longer to prepare",
        "It ignores local knowledge",
        "It always lowers the motivation of managers",
        "Managers may build slack into their budgets"
      ],
      answer: [0, 3],
      wrong: { 1: "Participation makes use of local knowledge; imposition ignores it.", 2: "Participation usually raises motivation; 'always lowers' is wrong." },
      why: "Drafting, combining and negotiating many budgets takes time, and managers who set their own targets may pad them to make them easier to meet.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-04", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "In which situation is an imposed budget most suitable?",
      options: ["A new business must decide quickly", "Operational managers know the costs best", "Managers are experienced and want involvement", "The aim is to raise managers' commitment"],
      answer: 0,
      wrong: { 1: "Where local knowledge matters most, participation makes better use of it.", 2: "Experienced managers who want a say are well suited to participation.", 3: "Commitment is a strength of participation, not imposition." },
      why: "Imposed budgets are quick and keep plans consistent with strategy. They suit new businesses, crises, small firms and managers without the skill to budget.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-05", o: "d6c", type: "match", marks: 2, diff: 1,
      stem: "Match each feature to the approach to budgeting it describes.",
      rows: [
        "Senior managers set targets and pass them down",
        "Budget holders draft their own budgets",
        "The risk of slack is greater",
        "Lower-level managers may feel resentment"
      ],
      cols: ["Participative", "Imposed"],
      answer: [1, 0, 0, 1],
      why: "Imposed budgets come from the top and can cause resentment as managers have no say. Participative budgets are drafted by budget holders, which gives them the chance to build in slack.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-06", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "At Lindqvist Hotels, the board asks each hotel manager for a draft budget, then changes every draft without discussion or explanation. This is best described as:",
      options: ["real participation, which raises commitment", "pseudo-participation, likely to cause resentment", "a negotiated budget, agreed by both sides", "zero-based budgeting, challenging every cost"],
      answer: 1,
      wrong: { 0: "Input that is ignored is not real participation.", 2: "Nothing is negotiated: the board changes the drafts on its own.", 3: "Zero-based budgeting concerns how costs are justified, not who sets them." },
      why: "Pseudo-participation asks for managers' views and then ignores them. Managers feel misled, and this often demotivates more than an openly imposed budget would.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-07", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 Top-down budgeting is always more accurate because senior managers see the whole organisation.\n2 Bottom-up budgeting starts with the managers who will be responsible for each budget.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: top-down budgets lack local knowledge, so they are not always more accurate.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct." },
      why: "Senior managers see the whole picture but lack detailed local knowledge, so imposed budgets can be unrealistic. Bottom-up budgets begin with the budget holders.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-08", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Which factor makes participative budgeting LEAST likely to succeed?",
      options: ["Managers have detailed local knowledge", "There is time to discuss drafts", "Budget holders lack budgeting skills", "Senior managers explain changes to drafts"],
      answer: 2,
      wrong: { 0: "Local knowledge is what participation draws on.", 1: "Time for discussion is a condition participation needs.", 3: "Explaining changes avoids pseudo-participation and keeps commitment." },
      why: "Participation relies on budget holders who can prepare realistic budgets. Without that skill drafts are poor and need heavy changes from the top.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-09", o: "d6c", type: "mc", marks: 2, diff: 1,
      stem: "What is the main advantage of an imposed budget?",
      options: ["Managers feel ownership of it", "It fits the organisation's overall plans", "Local knowledge is fully used", "Budget holders' morale and motivation rise"],
      answer: 1,
      wrong: { 0: "Ownership comes from taking part; imposed budgets give little.", 2: "Imposed budgets make little use of local knowledge.", 3: "Imposition tends to lower morale and motivation, not raise them." },
      why: "Senior managers who set the budget can make sure it matches the organisation's strategy and resources, and it is quicker to prepare.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-10", o: "d6c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about approaches to budgeting true or false?",
      rows: [
        "Participation always removes budgetary slack",
        "Imposed budgets can be prepared more quickly",
        "Participation may improve communication between levels",
        "In participative budgeting senior managers have no role"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Participation raises the risk of slack rather than removing it, and senior managers still review and coordinate the drafts. Imposition is quicker, and participation brings levels of management into discussion.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-11", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Kestrel Ltd has six divisions run by experienced managers in different, stable markets. The board wants the managers committed to their targets. Which approach suits Kestrel best?",
      options: ["Imposed budgeting, because it is quicker to prepare", "Participative budgeting, to save time", "Imposed budgeting, to avoid any slack", "Participative budgeting, to use their knowledge"],
      answer: 3,
      wrong: { 0: "Speed is not Kestrel's priority; imposition would lose commitment.", 1: "Participation takes more time, not less.", 2: "Imposition may reduce slack but loses the commitment the board wants." },
      why: "Experienced managers in different markets have local knowledge the board lacks, and taking part in setting targets builds the commitment the board is seeking. Senior review can control slack.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-12", o: "d6c", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO actions would most reduce the risk of slack in a participative budgeting system?",
      options: [
        "Senior managers challenge drafts using past results and outside data",
        "Managers are paid a bonus for beating the budgets they propose",
        "Each cost in a draft must be justified from a zero base",
        "Drafts are accepted without review to show trust",
        "Every draft is cut by 10% without discussion"
      ],
      answer: [0, 2],
      wrong: { 1: "Rewarding managers for beating their own budgets gives them a reason to pad them.", 3: "Accepting drafts unreviewed leaves slack unchallenged.", 4: "Blanket cuts teach managers to pad more next time and remove the benefits of participation." },
      why: "Slack is reduced when drafts are tested: senior review against evidence, and justifying each cost from zero, both expose padding while keeping managers involved.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-13", o: "d6c", type: "mc", marks: 2, diff: 1,
      stem: "Bottom-up budgeting is another name for ________ budgeting.\nWhich word correctly completes this sentence?",
      options: ["incremental", "imposed", "participative", "flexible"],
      answer: 2,
      wrong: { 0: "Incremental budgeting adds to last year's figures; it says nothing about who sets the budget.", 1: "Imposed budgeting is top-down.", 3: "A flexible budget adjusts to the actual level of activity." },
      why: "In bottom-up (participative) budgeting, budget holders draft their own budgets, which are then combined and reviewed at the top.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-14", o: "d6c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an advantage of participative budgeting?",
      options: ["Morale among budget holders improves", "Local knowledge is used", "Communication between levels improves", "Budgets are prepared more quickly"],
      answer: 3,
      wrong: { 0: "Better morale is an advantage of participation.", 1: "Using local knowledge is an advantage of participation.", 2: "Better communication is an advantage of participation." },
      why: "Participation is slower than imposition, because many managers draft budgets that must then be combined, discussed and agreed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-15", o: "d6c", type: "match", marks: 2, diff: 2,
      stem: "Which approach to budgeting suits each organisation best?",
      rows: [
        "A newly formed business whose managers have never prepared a budget",
        "A large group with experienced managers in different markets",
        "A business facing a sudden cash crisis"
      ],
      cols: ["Participative", "Imposed"],
      answer: [1, 0, 1],
      why: "A new business with managers who lack budgeting skill, and a crisis that needs quick decisions, both suit budgets set from the top. A large group with experienced managers in varied markets benefits from their local knowledge.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-16", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are problems with bonus schemes based on a division's annual profit?",
      options: ["Managers may cut training or maintenance to raise this year's profit","They cannot be linked to a target","Profit may be moved by events outside the manager's control","They give the manager no reason to control costs"],
      answer: [0,2],
      wrong: {"1":"A profit bonus is usually set against a budgeted profit target.","3":"Lower costs raise profit, so a profit bonus does reward cost control."},
      why: "A short-term profit target invites short-termism, and profit reflects uncontrollable factors as well as the manager's effort.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-16", o: "d6c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about participative and imposed budgets true or false?",
      rows: ["Imposed budgets always motivate managers more than participative ones","Participative budgets are quicker to prepare","Participation removes the risk of budgetary slack"],
      cols: ["True","False"],
      answer: [1,1,1],
      why: "All three are false. Imposed budgets can demotivate; participation takes longer because of discussion; and managers who set their own targets may build in slack.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d6-01", area: "d", o: ["d6a", "d6b", "d6c"],
      scenario: "Larchmont Leisure runs four gyms. Head office sets each gym's profit budget without consulting the gym managers. Each manager earns a bonus of 10% of the gym's profit above its budget, capped at $12,000; no bonus is paid if the budget is missed. The manager of Westfield says her budget ignored a rival gym that opened nearby in March. Results for the year just ended are below.",
      table: {
        caption: "Larchmont Leisure: profit by gym",
        head: ["Gym", "Budgeted profit $", "Actual profit $"],
        rows: [["Northgate", "180,000", "252,000"], ["Riverside", "150,000", "310,000"], ["Westfield", "200,000", "176,000"], ["Harbour", "120,000", "168,000"]]
      },
      items: [
        {
          id: "mtq-d6-01-1", type: "mc", marks: 2, diff: 2,
          stem: "What is the total bonus payable to the four gym managers for the year?",
          options: ["$28,000", "$21,600", "$90,600", "$24,000"],
          answer: 3,
          wrong: { 0: "$28,000 pays Riverside $16,000, ignoring the $12,000 cap.", 1: "$21,600 deducts $2,400 for Westfield's shortfall, but a missed budget gives no bonus, not a negative one.", 2: "$90,600 is 10% of the total actual profit, not of the excess over budget." },
          why: "Northgate 10% x $72,000 = $7,200; Riverside 10% x $160,000 = $16,000, capped at $12,000; Westfield nil; Harbour 10% x $48,000 = $4,800. Total $24,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Riverside's manager reached the bonus cap with three months of the year left. Which behaviour did the scheme give her a reason to adopt in those months?",
          options: ["Delay new memberships until next year", "Offer discounts to sign up more members now", "Cut cleaning costs to raise this year's profit", "Bring next year's membership renewals forward"],
          answer: 0,
          wrong: { 1: "Extra members now add no bonus once the cap is reached.", 2: "Higher profit this year adds nothing once the cap is reached.", 3: "Renewals brought into this year earn nothing and reduce next year's bonus." },
          why: "With the cap reached, further profit this year earns nothing, but the same income in next year counts towards next year's bonus, so delaying it pays her, at a cost to the business.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-01-3", type: "mr", marks: 2, diff: 3,
          stem: "By October, Westfield's manager knew she could not earn a bonus this year. Which TWO actions did the scheme give her a reason to take?",
          options: [
            "Offer extra discounts to raise this year's sales",
            "Carry out next year's planned repairs this year",
            "Cut staff hours to reduce this year's costs",
            "Start new members' contracts in January rather than December",
            "Ask head office for a higher budget next year"
          ],
          answer: [1, 3],
          wrong: { 0: "Extra sales this year earn no bonus, so the scheme gives no reason for them.", 2: "Lower costs this year earn no bonus while the budget is out of reach.", 4: "A higher budget would make next year's bonus harder to earn." },
          why: "With no bonus possible this year, moving costs into this year and income into next year costs her nothing now and makes next year's budget easier to beat.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-01-4", type: "match", marks: 2, diff: 2,
          stem: "Under the controllability principle, should each cost be included when judging a gym manager's performance?",
          rows: [
            "Instructor overtime approved by the gym manager",
            "A head office IT charge shared out by floor area",
            "Local advertising chosen by the gym manager",
            "Rent under a ten-year lease signed by head office"
          ],
          cols: ["Include", "Exclude"],
          answer: [0, 1, 0, 1],
          why: "The manager decides on overtime and local advertising, so they belong in her report. The IT charge and the lease rent are decided by head office and only charged to the gym, so they should not be used to judge her.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Which change to Larchmont's budgeting would best answer the Westfield manager's complaint and raise managers' commitment to their targets?",
          options: ["Raise every gym's budget by 10%", "Involve gym managers in drafting budgets, reviewed by head office", "Remove the bonus cap for all gyms", "Set budgets at the level of last year's actual profit"],
          answer: 1,
          wrong: { 0: "A uniform rise ignores local conditions such as the new rival.", 2: "Removing the cap deals with delayed income, not with unrealistic imposed targets.", 3: "Last year's profit also ignores the new rival and invites slack." },
          why: "Gym managers know local conditions, such as a new competitor. Participation uses that knowledge and builds commitment, while review by head office keeps budgets in line with strategy and limits slack.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d6-02", area: "d", o: ["d6a", "d6c"],
      scenario: "Morwen Print's new finance director, Ffion Davies, plans to replace its imposed budgets with participative budgeting from next year. Some directors worry that the change will take too long and that managers will pad their budgets. Ffion notes that the Prepress department, whose manager already informally proposes his own figures, has come in well under its cost budget for three years running. Last year's costs are below.",
      table: {
        caption: "Morwen Print: departmental costs last year",
        head: ["Department", "Budgeted cost $", "Actual cost $"],
        rows: [["Prepress", "400,000", "338,000"], ["Printing", "900,000", "891,000"], ["Binding", "250,000", "262,500"], ["Dispatch", "150,000", "148,500"]]
      },
      items: [
        {
          id: "mtq-d6-02-1", type: "match", marks: 2, diff: 1,
          stem: "Which approach does each feature describe?",
          rows: [
            "Targets are set by the board and passed down",
            "Department managers draft their own budgets",
            "Managers are more committed to the targets",
            "Budgets are quicker to prepare"
          ],
          cols: ["Participative", "Imposed"],
          answer: [1, 0, 0, 1],
          why: "Imposed budgets are set at the top and are quick to prepare. In participative budgeting managers draft their own budgets and so feel more committed to them.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO are risks of the change Ffion proposes?",
          options: [
            "Budgets may not fit the company's overall strategy",
            "Managers' local knowledge will be lost",
            "Managers may feel no ownership of their targets",
            "Managers may overstate the costs they need",
            "Budgets will be set without managers' input"
          ],
          answer: [0, 3],
          wrong: { 1: "Participation draws on local knowledge rather than losing it.", 2: "Lack of ownership is a risk of imposed budgets, which the change replaces.", 4: "That describes imposed budgeting, not the participative system she proposes." },
          why: "Drafts written by departments may not add up to the company's strategy, so they need review from the top, and managers who set their own targets may build in slack.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-02-3", type: "num", marks: 2, diff: 1,
          stem: "What is the size of Prepress's cost variance last year as a percentage of its budgeted cost? Give your answer to one decimal place (size only, without a sign).",
          answer: { value: 15.5, dp: 1, unit: "%" },
          steps: [
            "Variance = $400,000 - $338,000 = $62,000.",
            "As a percentage of budget = $62,000 ÷ $400,000 x 100 = 15.5%."
          ],
          why: "The variance is the difference between budgeted and actual cost, divided by the budget. A large underspend year after year is a sign that the budget may contain slack.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-02-4", type: "match", marks: 2, diff: 1,
          stem: "Was each department's total cost variance last year favourable or adverse?",
          rows: ["Prepress", "Printing", "Binding", "Dispatch"],
          cols: ["Favourable", "Adverse"],
          answer: [0, 0, 1, 0],
          why: "Actual cost below budget is favourable: Prepress, Printing and Dispatch. Binding spent $262,500 against $250,000, so its variance of $12,500 is adverse.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-02-5", type: "mc", marks: 2, diff: 2,
          stem: "Which step would best limit slack once managers draft their own budgets?",
          options: ["Pay a bonus for beating the budget each manager proposes", "Accept every draft unchanged to build trust", "Review drafts against past results and outside data before agreeing them", "Cut every draft by 15%, as Prepress's figures suggest"],
          answer: 2,
          wrong: { 0: "A bonus for beating one's own budget rewards padding it.", 1: "Unreviewed drafts leave any slack in place.", 3: "Blanket cuts ignore real needs, breed resentment and teach managers to pad more." },
          why: "Senior review using evidence such as past underspends and outside prices challenges padding while keeping the commitment that participation brings.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
