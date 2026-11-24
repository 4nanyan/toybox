// ACCA PM part C1: Relevant costs. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).c1 = {
  lessons: {
    c1a: {
      cap: "What makes it relevant",
      tldr: "A relevant cost is a future cash flow that changes because of the decision; sunk, committed and non-cash costs are left out.",
      icon: "search",
      points: [
        { h: "Three tests", t: "A cost is relevant only if it is **future**, a **cash flow** and **incremental**: it changes as a direct result of the decision. Fail any one test and it is left out." },
        { h: "Sunk costs", t: "Money already spent, such as research or a design fee paid last month, cannot be changed by the decision. It is **sunk** and ignored, however large it is." },
        { h: "Committed costs", t: "A future payment the business is already bound to make, such as a lease it cannot cancel, is paid whatever is decided. It is **committed**, so it is not relevant." },
        { h: "Non-cash and notional", t: "**Depreciation**, apportioned overheads and notional charges such as internal rent are book entries, not new cash. They are irrelevant unless they stand for a real cash flow that changes." },
        { h: "Fixed is not irrelevant", t: "Fixed costs that stay the same either way are ignored, but a fixed cost **caused** by the decision (a supervisor hired, a machine hired) is incremental and relevant." },
        { h: "Avoidable costs", t: "When stopping an activity, the relevant costs are the **avoidable** ones: those that would no longer be paid. Shared costs that carry on are unavoidable and left out." },
        { h: "Beyond the numbers", t: "Relevant costing is short-term. Before deciding, weigh what it leaves out: customers' reactions, staff, quality, future orders, and whether the cost estimates can be trusted." }
      ],
      visual: {
        kind: "compare", title: "Relevant or not",
        cols: ["Relevant", "Not relevant"],
        rows: [
          { h: "Timing", cells: ["Future cash flows", "Sunk: already spent"] },
          { h: "Cash", cells: ["Cash paid or received", "Depreciation and notional charges"] },
          { h: "Change", cells: ["Differs between the options", "The same whatever is chosen"] },
          { h: "Commitment", cells: ["Still avoidable", "Committed by contract"] },
          { h: "Overheads", cells: ["Extra spending the decision causes", "Absorbed or apportioned shares"] }
        ]
      },
      terms: [
        { t: "Relevant cost", d: "A future cash flow that arises as a direct result of a decision, so it differs between the options." },
        { t: "Sunk cost", d: "A cost already incurred that cannot be recovered or changed by any decision now." },
        { t: "Committed cost", d: "A future cost the business must pay whatever it decides, because of an earlier commitment such as a contract." },
        { t: "Incremental cost", d: "The extra cost that arises from choosing one option rather than another." },
        { t: "Avoidable cost", d: "A cost that would not be incurred if an activity were stopped or not taken on." },
        { t: "Notional cost", d: "A cost charged in internal accounts, such as internal rent, that does not involve a cash payment." }
      ],
      example: {
        scenario: "Gilvarra Co is deciding whether to accept a one-off order. Costs listed against it: market research already paid $1,200; new material to buy $3,400; a share of factory rent $900; depreciation of the machine used $500; extra packaging $260.",
        steps: [
          "Market research of $1,200 has been paid: sunk, so leave it out.",
          "New material of $3,400 will be bought only for the order: relevant.",
          "Factory rent is paid either way; the $900 is a share of it: leave it out.",
          "Depreciation of $500 is not a cash flow: leave it out.",
          "Extra packaging of $260 is caused by the order: relevant.",
          "Relevant cost = $3,400 + $260 = $3,660."
        ],
        answer: "The order's relevant cost is $3,660, so any price above that leaves Gilvarra better off in cash, before other factors."
      },
      traps: [
        { wrong: "The price must recover what has already been spent.", right: "Money already spent is sunk; only future cash flows that change matter." },
        { wrong: "Fixed costs are never relevant.", right: "A fixed cost the decision causes, such as a hired machine, is relevant." },
        { wrong: "Depreciation measures wear, so include it.", right: "Depreciation is not a cash flow; include only real extra costs of using the asset." },
        { wrong: "A cost not yet paid is always relevant.", right: "A committed cost will be paid whatever is decided, so it is not relevant." }
      ],
      check: {
        q: "A firm paid $5,000 for a feasibility study last month. Is the fee relevant to the decision it informs?",
        options: ["Yes, it must be recovered", "No, it is a sunk cost", "Yes, it is a fixed cost"],
        answer: 1,
        why: "The fee has been paid and the decision cannot change it, so it is sunk and left out."
      }
    },
    c1b: {
      cap: "Valuing the resources",
      tldr: "Price each resource at what using it really costs: replacement cost, resale or other-use value, extra wages or lost contribution.",
      icon: "coins",
      points: [
        { h: "Materials to buy", t: "Material not held, or held and **used regularly**, is valued at its **current replacement (purchase) cost**: whatever is used must be bought again." },
        { h: "Materials not needed", t: "Material held with **no regular use** is valued at the **higher of its resale value and its value in another use**, the benefit given up by using it. If disposal would cost money, using it saves that cost." },
        { h: "Labour with spare time", t: "Staff paid anyway with **idle time** cost nothing extra: relevant cost nil. Overtime, extra shifts or new casual staff are relevant at what they will be paid." },
        { h: "Labour fully used", t: "If staff must be taken off other work, the relevant cost per hour is **wage + contribution lost per hour** on that work. If outside staff are cheaper, hire them and use their cost." },
        { h: "Overheads", t: "Include **variable overheads** caused by the work and any **extra fixed spending**. Leave out absorbed or apportioned fixed overheads that do not change." },
        { h: "Machinery", t: "Leave out depreciation. Include extra running costs, hire income or contribution lost by using the machine, or the net cost of buying and later selling one, choosing the **cheapest** way to get it." },
        { h: "Original cost never", t: "What a resource **cost in the past** is never its relevant cost. Historical cost only tells you what was paid, not what using it now gives up." }
      ],
      visual: {
        kind: "compare", title: "Relevant cost of each resource",
        cols: ["Spare, or no other use", "Scarce, or in regular use"],
        rows: [
          { h: "Materials", cells: ["Higher of resale or other use", "Current replacement price"] },
          { h: "Labour", cells: ["Paid anyway: nil", "Wage plus contribution lost, or outside hire"] },
          { h: "Machines", cells: ["Extra running costs only", "Hire income or contribution lost, plus running"] },
          { h: "Overheads", cells: ["Fixed and unchanged: nil", "Extra spending the work causes"] }
        ]
      },
      terms: [
        { t: "Replacement cost", d: "What it would cost now to buy a resource again to replace what is used." },
        { t: "Net realisable value", d: "What a resource could be sold for, less any costs of selling it." },
        { t: "Spare capacity", d: "Resources that are paid for but not fully used, so using them gives nothing up." },
        { t: "Minimum price", d: "The price for a one-off job that just covers its relevant costs, leaving the business no worse off." }
      ],
      example: {
        scenario: "Tolsandra Co prices a one-off job. It needs 400 kg of material A, which is used regularly: 250 kg are held (bought at $5), and the price now is $6. It needs 100 kg of material B, all held, bought at $9, with no other use and a resale value of $2 a kg. It needs 60 skilled hours; skilled staff are fully used on work earning $15 contribution an hour after paying their wage of $20 an hour, and agency staff cost $38 an hour.",
        steps: [
          "Material A is used regularly, so all 400 kg are valued at replacement cost: 400 x $6 = $2,400.",
          "Material B has no other use, so its relevant cost is its resale value: 100 x $2 = $200.",
          "Taking skilled staff off other work costs $20 + $15 = $35 an hour, less than the agency's $38.",
          "So use own staff: 60 x $35 = $2,100.",
          "Minimum price = $2,400 + $200 + $2,100 = $4,700."
        ],
        answer: "The job's relevant cost, and so its minimum price, is $4,700; the original cost of the materials held plays no part."
      },
      traps: [
        { wrong: "Material in inventory costs what was paid for it.", right: "Use replacement cost if it is used regularly, or the higher of resale and other-use value if not." },
        { wrong: "Idle staff on fixed pay cost their hourly rate.", right: "They are paid anyway, so their relevant cost is nil." },
        { wrong: "Scarce labour costs only its wage.", right: "Add the contribution lost on the work it is taken from, unless outside staff are cheaper." },
        { wrong: "Include the machine's depreciation.", right: "Include only extra running costs and any income or contribution given up." }
      ],
      check: {
        q: "Material is held in inventory and used regularly. At what value is it included in a relevant cost?",
        options: ["Its original cost", "Its replacement cost", "Its resale value"],
        answer: 1,
        why: "Material in regular use must be bought again to replace what the job uses, so its relevant cost is the current replacement cost."
      }
    },
    c1c: {
      cap: "Opportunity cost",
      tldr: "An opportunity cost is the benefit of the best alternative given up; it belongs in a decision even though no cash is paid out.",
      icon: "scale",
      points: [
        { h: "What it is", t: "The **opportunity cost** of using a resource is the benefit of the **next best alternative** given up: rent not received, contribution not earned, a saving not made." },
        { h: "Only the best one", t: "If a resource has several other uses, the opportunity cost is the value of the **best** of them only, since only one could have been taken. Never add them together." },
        { h: "Nil when spare", t: "A resource with **no other use**, such as idle machine time or spare paid hours, gives nothing up when used: its opportunity cost is **nil**." },
        { h: "Scarce resources", t: "For a scarce resource taken from other work, the relevant cost is its cash cost **plus** the contribution lost per unit of the resource, worked from the displaced product." },
        { h: "Net of costs saved", t: "Measure the benefit forgone net of any costs it would have needed: rent forgone less the costs of letting, or contribution forgone rather than revenue forgone." },
        { h: "Not in the accounts", t: "Opportunity costs are never recorded in the financial accounts, which show only transactions. Leaving them out of a decision makes a choice look better than it is." },
        { h: "For managers", t: "Charging opportunity costs shows managers what scarce resources are really worth, so they use them where they earn most and do not tie them up in poor work." }
      ],
      visual: {
        kind: "flow", title: "Finding an opportunity cost",
        steps: [
          { h: "List the other uses", t: "Sell it, let it, use it on other work, or nothing" },
          { h: "Value each net", t: "Benefit forgone less any costs it would have needed" },
          { h: "Take the best", t: "Only one alternative could have been chosen" },
          { h: "Add to cash costs", t: "Opportunity cost plus any cash the use causes" },
          { h: "Decide", t: "Accept only if the benefit beats the total" }
        ]
      },
      terms: [
        { t: "Opportunity cost", d: "The benefit of the best alternative that is given up when a resource is used in one way rather than another." },
        { t: "Contribution forgone", d: "The contribution that is lost when a resource is moved from its current work to a new use." },
        { t: "Next best alternative", d: "The most valuable of the uses not chosen; its benefit is the opportunity cost." }
      ],
      example: {
        scenario: "Branvoro Co could use a spare unit of its warehouse for a new product line for one year. A neighbour has offered to rent the unit for $14,000 a year, and letting it would mean paying $1,500 for cleaning and repairs. Instead, the space could hold stock now kept in a rented store, saving $11,000 a year.",
        steps: [
          "Alternative 1, let the unit: net benefit = $14,000 - $1,500 = $12,500.",
          "Alternative 2, store own stock there: saving of $11,000.",
          "Only one could be chosen, so take the best: $12,500.",
          "Opportunity cost of using the unit for the new line = $12,500 for the year."
        ],
        answer: "The new line must be charged $12,500 for the space: the net rent Branvoro gives up, the best alternative use."
      },
      traps: [
        { wrong: "Add up every alternative given up.", right: "Only one alternative could be taken, so use the best one." },
        { wrong: "Opportunity cost is revenue forgone.", right: "Use the benefit forgone net of costs saved, such as contribution, not revenue." },
        { wrong: "No cash paid means no cost.", right: "A benefit given up is a real cost of the decision even with no payment." },
        { wrong: "Spare capacity has an opportunity cost.", right: "If it has no other use, nothing is given up and the opportunity cost is nil." }
      ],
      check: {
        q: "A machine would otherwise be hired out for $600. A job uses it instead. What is the opportunity cost of the machine?",
        options: ["$0", "$600", "Its depreciation"],
        answer: 1,
        why: "Using the machine gives up the $600 hire income, the benefit of the best alternative."
      }
    }
  },
  questions: [
    // c1a: what makes a cost relevant
    {
      id: "c1a-01", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a relevant cost for a decision?",
      options: [
        "A cost already paid that the decision ought to recover",
        "Any cost shown on the product's full cost card",
        "A future cash flow that changes as a result of the decision",
        "A cost whose total varies with the level of output"
      ],
      answer: 2,
      wrong: { 0: "A cost already paid is sunk: no decision now can change it.", 1: "A full cost card includes absorbed fixed overheads and other items that may not change.", 3: "A variable cost is relevant only if the decision changes it; a fixed cost can be relevant too." },
      why: "A relevant cost is future, a cash flow and incremental: it arises because of the decision. Sunk, committed and non-cash costs fail these tests.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-02", o: "c1a", type: "mr", marks: 2, diff: 1,
      stem: "Vardel Co is deciding whether to accept a one-off order. Which TWO of the following are relevant costs of the order?",
      options: [
        "A share of head office rent, apportioned on floor area",
        "Overtime paid to staff who will work extra hours on the order",
        "Depreciation of the machine that will make the order",
        "Rent from a tenant that will be lost if the order uses the tenant's space",
        "The cost of a customer survey carried out last month"
      ],
      answer: [1, 3],
      wrong: { 0: "Head office rent is paid whatever is decided; an apportioned share is not an extra cost.", 2: "Depreciation is a book entry, not a cash flow.", 4: "The survey has already been paid for, so it is sunk." },
      why: "Overtime is an extra cash payment caused by the order, and the lost rent is an opportunity cost: both change because of the decision.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-03", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Ostrine Co is deciding whether to launch a new product made on a machine it already owns. Is each of the following relevant or not relevant to the decision?",
      rows: [
        "The price paid for the machine three years ago",
        "Extra electricity the machine will use to make the product",
        "A fixed fee payable to a designer only if the product is launched",
        "The salary of an existing supervisor, unchanged whether or not the product is launched"
      ],
      cols: ["Relevant", "Not relevant"],
      answer: [1, 0, 0, 1],
      why: "The machine's price is sunk and the supervisor is paid either way. Extra electricity and the designer's fee arise only if the product is launched, so both are incremental, even though the fee is fixed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-04", o: "c1a", type: "num", marks: 2, diff: 2,
      stem: "Calvex Co has listed the costs below against a special job. What is the relevant cost of the job? Give your answer to the nearest $.",
      table: { caption: "Calvex Co: costs listed against the job", head: ["Item", "$"], rows: [["Design fee, already paid", "2,500"], ["Components to be bought for the job", "6,400"], ["Share of factory fixed overheads", "1,800"], ["Depreciation of the existing machine used", "900"], ["Extra power used by the job", "350"], ["Factory lease payments (cannot be cancelled)", "1,200"]] },
      answer: { value: 6750, dp: 0, unit: "$" },
      steps: [
        "Design fee: already paid, sunk - exclude.",
        "Components: bought only for the job - include $6,400.",
        "Share of fixed overheads: paid anyway - exclude.",
        "Depreciation: not a cash flow - exclude.",
        "Extra power: caused by the job - include $350.",
        "Lease: committed - exclude.",
        "Relevant cost = $6,400 + $350 = $6,750."
      ],
      why: "Only future cash flows caused by the job count: the components and the extra power. Sunk, committed, apportioned and non-cash items are left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-05", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about relevant costs. (1) A cost the business is contractually bound to pay is relevant, because it will be paid in the future. (2) Depreciation is not a relevant cost, because it is not a cash flow. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a committed cost will be paid whatever is decided, so it does not change with the decision.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: depreciation spreads a past cost and involves no new cash." },
      why: "Being in the future is not enough: a relevant cost must also change because of the decision, which a committed cost does not. Depreciation is a non-cash book entry, so it is excluded.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-06", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "A cost that has already been incurred and cannot be recovered whatever is decided is a ________ cost. Which word correctly completes this sentence?",
      options: ["committed", "opportunity", "sunk", "avoidable"],
      answer: 2,
      wrong: { 0: "A committed cost is still to be paid in the future, under an earlier agreement.", 1: "An opportunity cost is a benefit given up, not money already spent.", 3: "An avoidable cost can still be saved, the opposite of money already spent." },
      why: "Money already spent is sunk. No decision now can change it, so it is never relevant.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-07", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a feature of a relevant cost?",
      options: [
        "It will arise in the future",
        "It is a cash flow",
        "It differs between the options being compared",
        "It appears in the latest management accounts"
      ],
      answer: 3,
      wrong: { 0: "Being in the future is one of the tests: past costs are sunk.", 1: "Being a cash flow is one of the tests: depreciation and notional costs fail it.", 2: "Being incremental is one of the tests: costs that are the same either way do not matter." },
      why: "Relevant costs are future, cash and incremental. Whether a cost has been recorded in past accounts says nothing about whether the decision changes it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-08", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Harriet, sales director of Myrrow Co, has spent $40,000 developing a prototype that has no other use or value. A customer offers $65,000 for a finished version, which would cost a further $52,000 to complete. Harriet wants to refuse because the total cost of $92,000 is more than the price. Which of the following is correct?",
      options: [
        "Refuse: the price must cover all the costs of the prototype",
        "Accept: the offer adds $13,000, as the $40,000 is sunk",
        "Refuse: the order loses $27,000 in total",
        "Accept only if the customer will pay more than $92,000"
      ],
      answer: 1,
      wrong: { 0: "The $40,000 has been spent whatever is decided, so the price need not cover it.", 2: "The $27,000 loss includes the sunk $40,000; on future cash flows the order gains.", 3: "This still treats the sunk $40,000 as if accepting could change it." },
      why: "Only future cash flows matter: $65,000 received less $52,000 to complete gives a gain of $13,000. The $40,000 already spent is sunk.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-09", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Hollinax Co has been asked to make 500 units for a one-off order. Variable cost is $12 a unit, and fixed production overhead is absorbed at $5 a unit; total fixed overheads will not change. A special machine must be hired for the order at a cost of $1,400. What is the relevant cost of the order?",
      options: ["$8,500", "$7,400", "$9,900", "$6,000"],
      answer: 1,
      wrong: { 0: "This adds the absorbed fixed overhead of $2,500 to the variable cost and leaves out the hire.", 2: "This includes the absorbed fixed overhead of $2,500, which will not change.", 3: "This leaves out the machine hire, a fixed cost caused by the order." },
      why: "Relevant cost = variable cost 500 x $12 = $6,000 + machine hire $1,400 = $7,400. The absorbed overhead is not extra spending.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-10", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Head office charges each division of Peverane Co a notional rent of $3,000 a month for the space it occupies. A division is considering a three-month project in space that would otherwise stand empty. What is the relevant cost of the space for the project?",
      options: ["$0", "$9,000", "$3,000", "$36,000"],
      answer: 0,
      wrong: { 1: "This is three months' notional charge; no extra cash is paid and nothing is given up.", 2: "This is one month's notional charge, which is not a cash flow.", 3: "This is a year's notional charge, which is neither cash nor caused by the project." },
      why: "Notional rent is an internal charge, not a cash flow. The space would otherwise be empty, so using it gives up nothing: the relevant cost is nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-11", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Strandix Co is considering whether to stop making product T, one of many products made in its factory. Which of the following costs is avoidable if T is stopped?",
      options: [
        "Material used only for T, bought each month as needed",
        "The share of head office costs charged to T",
        "Depreciation of a machine used for T and other products",
        "The rent of the factory where T is made"
      ],
      answer: 0,
      wrong: { 1: "Head office costs continue; only the share charged to T would move to other products.", 2: "Depreciation is not a cash flow, and the machine is still used for other products.", 3: "The factory is still needed for the other products, so its rent continues." },
      why: "An avoidable cost would no longer be paid if the activity stopped. Material bought only for T would stop; shared and non-cash costs would not.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-12", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about fixed costs in relevant costing is correct?",
      options: [
        "A fixed cost is relevant if the decision changes the amount spent",
        "Fixed costs are never relevant, as they do not change with output",
        "Fixed costs are relevant only if they are paid in cash every month",
        "Absorbed fixed overheads are relevant, as every unit carries them"
      ],
      answer: 0,
      wrong: { 1: "A fixed cost caused by the decision, such as a new supervisor, is relevant.", 2: "How often a cost is paid does not decide relevance; whether the decision changes it does.", 3: "Absorbed overheads share out costs paid anyway; the total does not change." },
      why: "Relevance turns on whether the decision changes the cash spent. A fixed cost that arises only because of the decision is incremental and relevant.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-13", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Zentaro Co is assessing a project. Match each item to the kind of cost it is.",
      rows: [
        "Fees already paid for a feasibility study",
        "Rent lost from a tenant if the project uses the tenant's space",
        "Payments still due under a lease that cannot be cancelled",
        "Wages of temporary staff hired only for the project"
      ],
      cols: ["Sunk", "Committed", "Opportunity", "Incremental"],
      answer: [0, 2, 1, 3],
      why: "Fees paid are sunk; lost rent is a benefit given up, an opportunity cost; lease payments that must be made are committed; staff hired only for the project are an incremental cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-14", o: "c1a", type: "mr", marks: 2, diff: 3,
      stem: "Brightquill Co has found that a one-off contract adds $4,000 to its cash on a relevant cost basis. Which TWO of the following are valid reasons why it might still decline the contract?",
      options: [
        "The contract price does not cover a full share of fixed overheads",
        "Regular customers may demand the same low price if they hear of it",
        "The depreciation of the machinery used has been left out",
        "It would tie up capacity that a more profitable order expected next month would need",
        "The cost of preparing the quote has already been paid"
      ],
      answer: [1, 3],
      wrong: { 0: "Fixed overheads are paid either way; the contract still adds $4,000.", 2: "Depreciation is rightly left out: it is not a cash flow.", 4: "The quote cost is sunk and does not affect the choice." },
      why: "Relevant costing is short-term and leaves out effects on future prices and on later orders. Knock-on price cuts and capacity needed for a better order are real reasons to think again.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-15", o: "c1a", type: "num", marks: 2, diff: 2,
      stem: "Lumora Co has spent $80,000 on a project. Completing it would cost a further $45,000, and the finished work could then be sold for $60,000. If the project is abandoned now, the work done so far can be sold for $10,000. By how much is Lumora better off if it completes the project rather than abandoning it now? Give your answer to the nearest $.",
      answer: { value: 5000, dp: 0, unit: "$" },
      steps: [
        "The $80,000 already spent is sunk and is the same whichever is chosen.",
        "Complete: receive $60,000 and pay $45,000, net $15,000.",
        "Abandon: receive $10,000.",
        "Completing is better by $15,000 - $10,000 = $5,000."
      ],
      why: "Compare only future cash flows: completing nets $15,000 against $10,000 from selling now. The $80,000 spent is sunk and ignored.",
      rev: ["solve", "fact"]
    },
    // c1b: identify and calculate relevant costs
    {
      id: "c1b-01", o: "c1b", type: "num", marks: 2, diff: 1,
      stem: "Tessivar Co needs 800 kg of material X for a contract. It holds 500 kg, bought at $4 a kg. The material now costs $5 a kg to buy and could be sold for $3 a kg. X is used regularly in Tessivar's production. What is the relevant cost of material X for the contract? Give your answer to the nearest $.",
      answer: { value: 4000, dp: 0, unit: "$" },
      steps: [
        "X is used regularly, so whatever the contract uses must be replaced.",
        "All 800 kg are valued at the replacement cost of $5 a kg.",
        "Relevant cost = 800 x $5 = $4,000."
      ],
      why: "Material in regular use is valued at its replacement cost, even the part already held. The original cost of $4 and the resale value of $3 are not what using it gives up.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-02", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Corvash Co needs 300 kg of material Y for a contract and holds exactly 300 kg, which it has no other plans for. Y cost $6 a kg, would cost $7 a kg to replace, and could be sold for $2.50 a kg. Instead, it could be used on another job in place of material Z, saving $3.20 for each kg of Y used. What is the relevant cost of material Y for the contract?",
      options: ["$750", "$1,800", "$960", "$2,100"],
      answer: 2,
      wrong: { 0: "This uses the resale value, but using Y in place of Z is worth more.", 1: "This uses the original cost, which is sunk.", 3: "This uses the replacement cost, but Y is not in regular use and would not be replaced." },
      why: "Y is not needed for regular work, so its relevant cost is the higher of its resale value ($2.50) and its value in another use ($3.20): 300 x $3.20 = $960.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-03", o: "c1b", type: "num", marks: 2, diff: 2,
      stem: "Draymont Co needs 1,000 kg of material W for a one-off job. It holds 600 kg, bought at $3 a kg, which it has no other use for and could sell for $1.50 a kg. The rest must be bought at the current price of $3.40 a kg. W is not otherwise used. What is the relevant cost of material W for the job? Give your answer to the nearest $.",
      answer: { value: 2260, dp: 0, unit: "$" },
      steps: [
        "600 kg held, no other use: relevant cost is the resale value given up, 600 x $1.50 = $900.",
        "400 kg to be bought: 400 x $3.40 = $1,360.",
        "Relevant cost = $900 + $1,360 = $2,260."
      ],
      why: "Material held with no other use is valued at its resale value; material that must be bought is valued at its purchase price. The original $3 a kg is sunk.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-04", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "A special order at Fennavo Co needs 250 hours of labour. Staff are paid a guaranteed wage of $18 an hour and will have 200 idle hours next month, which are paid for anyway. The remaining hours would be worked as overtime, paid at time and a half. What is the relevant labour cost of the order?",
      options: ["$4,500", "$1,350", "$6,750", "$900"],
      answer: 1,
      wrong: { 0: "This charges all 250 hours at the basic rate, but 200 of them are paid anyway.", 2: "This charges all 250 hours at the overtime rate.", 3: "This charges the 50 overtime hours at the basic rate, leaving out the premium." },
      why: "The 200 idle hours cost nothing extra. Only the 50 overtime hours add cost: 50 x $18 x 1.5 = $1,350.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-05", o: "c1b", type: "num", marks: 2, diff: 2,
      stem: "Orbanto Co's skilled staff are fully employed making product P, which earns a contribution of $30 a unit after paying for labour and needs 2 skilled hours a unit. Skilled staff are paid $20 an hour. A contract needs 100 skilled hours, which can only come from P's production. What is the relevant cost of the skilled labour for the contract? Give your answer to the nearest $.",
      answer: { value: 3500, dp: 0, unit: "$" },
      steps: [
        "Contribution lost per hour = $30 ÷ 2 hours = $15.",
        "Relevant cost per hour = wage $20 + contribution lost $15 = $35.",
        "Relevant cost = 100 x $35 = $3,500."
      ],
      why: "When scarce labour is taken from other work, the business pays the wage and also loses that work's contribution. P's contribution is after labour, so the wage is added back.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-06", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "Plimsade Co's skilled staff are fully employed making product Q, which earns a contribution of $36 a unit after paying for labour and needs 3 hours a unit. The wage rate is $22 an hour. A contract needs 120 skilled hours. Agency staff of the same skill can be hired at $31 an hour. What is the relevant cost of the skilled labour for the contract?",
      options: ["$4,080", "$2,640", "$3,720", "$1,440"],
      answer: 2,
      wrong: { 0: "This takes staff off Q at $22 + $12 = $34 an hour, dearer than the agency.", 1: "This charges only the wage of own staff, ignoring the contribution lost on Q.", 3: "This charges only the contribution lost on Q, without the wage." },
      why: "Moving own staff costs $22 + $36 ÷ 3 = $34 an hour; agency staff cost $31. The cheaper way is relevant: 120 x $31 = $3,720.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-07", o: "c1b", type: "num", marks: 2, diff: 2,
      stem: "Rendolin Co is pricing a contract that needs 300 machine hours. Variable overhead is $6 a machine hour and fixed production overhead is absorbed at $10 a machine hour; total fixed overheads will not change. An inspector would be hired for the contract only, at a fee of $450. What is the relevant overhead cost of the contract? Give your answer to the nearest $.",
      answer: { value: 2250, dp: 0, unit: "$" },
      steps: [
        "Variable overhead = 300 x $6 = $1,800: relevant.",
        "Absorbed fixed overhead of 300 x $10 = $3,000 does not change total spending: exclude.",
        "Inspector's fee of $450 arises only because of the contract: relevant.",
        "Relevant overhead = $1,800 + $450 = $2,250."
      ],
      why: "Variable overhead and any extra fixed spending caused by the contract are relevant. Absorbing existing fixed overhead adds no cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-08", o: "c1b", type: "num", marks: 2, diff: 2,
      stem: "Quillow Co owns a machine that is depreciated at $2,000 a year. If it is not used on a four-month contract, it will be hired out to another firm at $750 a month. Using it on the contract would add $200 of maintenance. What is the relevant cost of using the machine on the contract? Give your answer to the nearest $.",
      answer: { value: 3200, dp: 0, unit: "$" },
      steps: [
        "Depreciation is not a cash flow: exclude.",
        "Hire income given up = 4 x $750 = $3,000.",
        "Extra maintenance = $200.",
        "Relevant cost = $3,000 + $200 = $3,200."
      ],
      why: "The machine's relevant cost is the hire income given up, an opportunity cost, plus the extra cash its use causes. Depreciation is ignored.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-09", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Sallovix Co needs a special machine for a three-month contract. It could buy one for $24,000 and sell it at the end of the contract for $15,000, or hire one for $2,500 a month. What is the relevant cost of the machine for the contract?",
      options: ["$9,000", "$24,000", "$7,500", "$1,500"],
      answer: 2,
      wrong: { 0: "This is the net cost of buying and selling, dearer than hiring.", 1: "This ignores the $15,000 received when the machine is sold.", 3: "This is the difference between the two options, not the cost of either." },
      why: "Buying costs $24,000 - $15,000 = $9,000 net; hiring costs 3 x $2,500 = $7,500. The business will choose the cheaper, so the relevant cost is $7,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-10", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Match each kind of material to the basis on which its relevant cost is measured.",
      rows: [
        "Obsolete material held, which could replace another material on a different job",
        "Material held in inventory and used regularly in production",
        "Material not held, to be bought for the job",
        "Material held, not used regularly, with a resale value and no other use"
      ],
      cols: ["Replacement cost", "Historical cost", "Higher of resale and other-use value"],
      answer: [2, 0, 0, 2],
      why: "Material used regularly or bought in must be paid for at today's price. Material with no regular use gives up its best other value: resale or another use. Historical cost is never relevant.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-11", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "A job at Pennavo Co needs 80 hours of labour. 50 hours will come from salaried staff with spare time this month; their salary works out at $25 an hour. The other 30 hours will be worked by casual staff hired for the job at $21 an hour. What is the relevant labour cost of the job?",
      options: ["$630", "$1,880", "$2,000", "$1,680"],
      answer: 0,
      wrong: { 1: "This adds the salaried hours at $25, but those staff are paid anyway.", 2: "This charges all 80 hours at the salary rate, though only the casual hours cost extra.", 3: "This charges all 80 hours at the casual rate, though only 30 hours are hired." },
      why: "Salaried staff with spare time cost nothing extra. Only the casual staff are an extra cost: 30 x $21 = $630.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-12", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "Kelvane Co holds 400 kg of obsolete material that cost $5 a kg. It has no use for the material and would have to pay $0.50 a kg to dispose of it. A contract could use all 400 kg. What is the relevant cost of using the material on the contract?",
      options: ["$2,000", "$0", "$200", "A saving of $200"],
      answer: 3,
      wrong: { 0: "This is the original cost, which is sunk.", 1: "This ignores the disposal cost that using the material avoids.", 2: "This treats the disposal cost as a cost of using the material; using it avoids that cost." },
      why: "Without the contract Kelvane pays 400 x $0.50 = $200 to dispose of the material. Using it avoids that payment, so the relevant cost is a benefit of $200.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-13", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Mirabeth Co is costing a contract. Which of the following is NOT a relevant cost of the contract?",
      options: [
        "Overtime premium paid to finish the contract on time",
        "Contribution lost on regular work that the contract displaces",
        "Replacement cost of material in regular use taken from inventory",
        "Depreciation, charged on a time basis, of a machine used for the contract"
      ],
      answer: 3,
      wrong: { 0: "The premium is extra cash paid because of the contract.", 1: "Lost contribution is an opportunity cost of the contract.", 2: "Material in regular use must be replaced, so its replacement cost is relevant." },
      why: "Time-based depreciation would be charged whether or not the contract went ahead, and it is not a cash flow, so it is not relevant.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-14", o: "c1b", type: "num", marks: 2, diff: 2,
      stem: "Tarnvexa Co is setting the minimum price for a one-off contract, using the data below. What is the minimum price that leaves Tarnvexa no worse off? Give your answer to the nearest $.",
      table: { caption: "Tarnvexa Co: contract data", head: ["Item", "Detail"], rows: [["Material A", "200 kg, in regular use; held at $7 a kg, now $9 a kg"], ["Labour", "50 hours by temporary staff hired at $25 an hour"], ["Machine", "20 hours on a machine with spare capacity; running cost $4 an hour"], ["Fixed overhead", "$600 apportioned; total fixed overhead unchanged"]] },
      answer: { value: 3130, dp: 0, unit: "$" },
      steps: [
        "Material A, in regular use: 200 x $9 = $1,800.",
        "Labour: 50 x $25 = $1,250.",
        "Machine: spare capacity, so only running costs: 20 x $4 = $80.",
        "Fixed overhead: unchanged, so $0.",
        "Minimum price = $1,800 + $1,250 + $80 = $3,130."
      ],
      why: "The minimum price equals the contract's relevant cost: replacement cost for regularly used material, the temporary staff's wages and the extra running cost. Apportioned overhead is not extra.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-15", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Pietro, an accountant at Venorix Co, is costing a contract. It will use a machine that would otherwise stand idle and will not be sold. Pietro wants to charge the contract with the machine's time-based depreciation of $1,500, because using it wears it out. What should be included for the machine?",
      options: [
        "The $1,500, because using the machine wears it out",
        "Its current resale value, as it could be sold instead",
        "A share of its original cost, based on hours used",
        "Only the extra running costs of using the machine"
      ],
      answer: 3,
      wrong: { 0: "Time-based depreciation is charged anyway and is not a cash flow.", 1: "The machine will not be sold, so no resale value is given up.", 2: "The original cost is sunk, however it is spread." },
      why: "The machine is idle and kept either way, so using it gives up nothing. Only cash costs the contract causes, such as power and maintenance, are relevant.",
      rev: ["solve", "fact"]
    },
    // c1c: opportunity cost
    {
      id: "c1c-01", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes an opportunity cost?",
      options: [
        "The original price of the resources a decision uses",
        "The benefit given up by choosing one option instead of the next best",
        "A cost already incurred that no decision can change",
        "The total benefit of every alternative a decision rules out"
      ],
      answer: 1,
      wrong: { 0: "Original price is historical cost, which is never relevant.", 2: "That describes a sunk cost.", 3: "Only one alternative could have been chosen, so only the best one is given up." },
      why: "An opportunity cost is the benefit of the next best alternative forgone when a resource is used one way rather than another.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-02", o: "c1c", type: "num", marks: 2, diff: 1,
      stem: "Halvorne Co lets a storeroom to a tenant for $1,500 a month. A six-month contract would need the storeroom, and the tenant would have to leave for the whole six months. No other costs change. What is the opportunity cost of using the storeroom for the contract? Give your answer to the nearest $.",
      answer: { value: 9000, dp: 0, unit: "$" },
      steps: [
        "Rent given up each month = $1,500.",
        "Months = 6.",
        "Opportunity cost = 6 x $1,500 = $9,000."
      ],
      why: "Using the storeroom gives up the rent it would earn. That forgone rent is a relevant cost of the contract, though no cash is paid out.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-03", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Mordavex Co's machine time is fully used making product Q, which earns a contribution of $40 a unit and takes 4 machine hours a unit. A special order needs 60 machine hours, which would be taken from Q. What is the opportunity cost of the machine time for the order? Give your answer to the nearest $.",
      answer: { value: 600, dp: 0, unit: "$" },
      steps: [
        "Contribution lost per machine hour = $40 ÷ 4 = $10.",
        "Opportunity cost = 60 x $10 = $600."
      ],
      why: "Each machine hour taken from Q loses $10 of contribution, so 60 hours give up $600.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-04", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Skelvanta Co will have 300 spare machine hours next month and nothing else to use them on. A contract would use 200 of those hours. What is the opportunity cost of the machine time for the contract?",
      options: [
        "A share of the machine's annual depreciation",
        "The rate other firms charge to hire such a machine",
        "200 hours at the overhead absorption rate",
        "Nil"
      ],
      answer: 3,
      wrong: { 0: "Depreciation is not a cash flow and is charged anyway.", 1: "Skelvanta has no one to hire the machine to, so no hire income is given up.", 2: "Absorbing overhead does not change spending, and nothing is given up." },
      why: "The hours have no other use, so using them gives nothing up. Spare capacity has no opportunity cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-05", o: "c1c", type: "mr", marks: 2, diff: 2,
      stem: "Tolverne Co plans to use its own warehouse for a new product line. Which TWO of the following are opportunity costs of using the warehouse?",
      options: [
        "Rent a neighbouring firm has offered to pay for the warehouse",
        "Depreciation of the warehouse building",
        "The price paid for the warehouse ten years ago",
        "Contribution from another product the warehouse would otherwise store",
        "Insurance on the warehouse, payable whatever it is used for"
      ],
      answer: [0, 3],
      wrong: { 1: "Depreciation is a book entry, not a benefit given up.", 2: "The purchase price is sunk.", 4: "The insurance is paid either way, so nothing changes." },
      why: "Rent offered and contribution from another use are benefits that using the warehouse for the new line gives up.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-06", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Wrenalto Co owns an empty building, which it will keep whatever happens. A two-year project would use it. Otherwise it would be let for the two years at $18,000 a year, and letting would mean spending $2,000 a year on upkeep that the project would not need. What is the opportunity cost of using the building for the project? Give your answer to the nearest $.",
      answer: { value: 32000, dp: 0, unit: "$" },
      steps: [
        "Net benefit of letting each year = $18,000 - $2,000 = $16,000.",
        "Over two years = 2 x $16,000 = $32,000.",
        "Opportunity cost = $32,000."
      ],
      why: "The benefit given up is the net rent: the rent less the upkeep that letting would need and the project avoids.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-07", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Merrowin Co holds 150 kg of material M, which has no resale value. If it is not used on a new contract, it will be used on another job in place of 120 kg of material N, which costs $6 a kg. What is the opportunity cost of using material M on the new contract? Give your answer to the nearest $.",
      answer: { value: 720, dp: 0, unit: "$" },
      steps: [
        "If M goes to the new contract, the other job must buy 120 kg of N instead.",
        "Cost of N = 120 x $6 = $720.",
        "Opportunity cost of M = $720."
      ],
      why: "M's best other use saves buying 120 kg of N. Using M on the new contract loses that saving, $720.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-08", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) An opportunity cost can be relevant to a decision even though no cash is paid out for the resource. (2) If a resource has no alternative use, its opportunity cost is nil. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: with no other use, nothing is given up.", 1: "Statement 1 is also correct: a benefit forgone is a real cost of the decision.", 3: "Both statements are correct." },
      why: "An opportunity cost is a cash benefit given up, so it is relevant without any payment. A resource with no other use gives nothing up, so its opportunity cost is nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-09", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "When a scarce resource is taken from other work, its relevant cost per unit is its variable cost plus ________. Which words correctly complete this sentence?",
      options: [
        "the contribution forgone per unit of the resource",
        "its historical cost",
        "a share of fixed overheads",
        "the profit forgone after fixed overheads"
      ],
      answer: 0,
      wrong: { 1: "Historical cost is sunk.", 2: "Fixed overheads are paid anyway; sharing them out adds no cost.", 3: "Fixed overheads do not change when work is moved, so the loss is contribution, not profit." },
      why: "Moving a scarce resource costs its cash cost plus the contribution the displaced work would have earned per unit of that resource.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-10", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Quentavel Co works at full capacity. A contract would bring in revenue of $20,000 and incur incremental costs of $12,000, not counting its effect on other work. Because of the contract, regular sales earning a contribution of $6,500 would be lost. By how much would accepting the contract change Quentavel's profit? Give your answer to the nearest $ (a decrease as a negative number).",
      answer: { value: 1500, dp: 0, unit: "$" },
      steps: [
        "Revenue = $20,000.",
        "Incremental costs = $12,000.",
        "Opportunity cost: contribution lost on regular sales = $6,500.",
        "Change in profit = $20,000 - $12,000 - $6,500 = $1,500 increase."
      ],
      why: "At full capacity the contract displaces regular sales, so their lost contribution is a cost of the contract. It still gains $1,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-11", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Isembard Co holds a stock of components it no longer needs. It could sell them for $5,000, or use them on Project X, saving purchases of $6,500. A third option is to use them on Project Y. Only one of the three can happen. What cost should be charged to Project Y for the components?",
      options: ["$5,000", "$6,500", "$1,500", "$11,500"],
      answer: 1,
      wrong: { 0: "Selling is not the best alternative: Project X gives up more.", 2: "This is the difference between the two alternatives, not the benefit given up.", 3: "This adds both alternatives, but only one could have been chosen." },
      why: "Using the components on Project Y gives up the best alternative, the $6,500 saving on Project X. That is the opportunity cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-12", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Amara owns a café and works in it full time, taking no salary. The café makes a profit of $30,000 a year before paying her anything. She has been offered a job paying $38,000 a year, which she would take if she sold up. On financial grounds alone, what should she do?",
      options: [
        "Keep the café, as it makes a profit of $30,000",
        "Keep the café, as her own time costs it nothing",
        "Take the job: she gains $68,000 a year",
        "Take the job: she gains $8,000 a year"
      ],
      answer: 3,
      wrong: { 0: "This ignores the $38,000 salary she gives up to run the café.", 1: "Her time has an opportunity cost: the salary she could earn elsewhere.", 2: "This adds the café's profit to the salary, but she cannot have both." },
      why: "Running the café gives up a $38,000 salary, its opportunity cost. The café earns $30,000, so it leaves her $8,000 a year worse off.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-13", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Pravenna Co is using the following resources on a new contract. Does each use have an opportunity cost?",
      rows: [
        "Machine time on a machine that would otherwise be idle",
        "Skilled staff taken from work that earns a contribution",
        "Office space that would otherwise be let to a tenant",
        "Material in inventory with no resale value and no other use"
      ],
      cols: ["Yes", "No"],
      answer: [1, 0, 0, 1],
      why: "Staff taken from other work and space that could be let both give up a benefit. An idle machine and useless material give nothing up.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-14", o: "c1c", type: "mc", marks: 2, diff: 3,
      stem: "Why should a divisional manager's decisions take account of opportunity costs, even though they never appear in the accounts?",
      options: [
        "Because leaving them out can favour a choice when a better use exists",
        "Because the accounts will record them later as costs",
        "Because opportunity costs are always larger than cash costs",
        "Because head office charges them to divisions as overheads"
      ],
      answer: 0,
      wrong: { 1: "Opportunity costs are benefits forgone, so they are never recorded.", 2: "An opportunity cost may be small or nil, for example with spare capacity.", 3: "Head office charges are apportioned costs, not opportunity costs." },
      why: "Ignoring benefits given up makes a use of a scarce resource look profitable even when another use would earn more, so resources drift to poorer work.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-15", o: "c1c", type: "num", marks: 2, diff: 3,
      stem: "Castevro Co's skilled staff are fully employed making product R. A contract needs 90 skilled hours, taken from R. R's data per unit are below. What is the opportunity cost (the contribution forgone) of using the skilled hours on the contract? Give your answer to the nearest $.",
      table: { caption: "Castevro Co: product R, per unit", head: ["Item", "$"], rows: [["Selling price", "70"], ["Materials", "16"], ["Skilled labour (2 hours at $15 an hour)", "30"], ["Variable overhead", "4"]] },
      answer: { value: 900, dp: 0, unit: "$" },
      steps: [
        "Contribution per unit of R = $70 - $16 - $30 - $4 = $20.",
        "Contribution per skilled hour = $20 ÷ 2 = $10.",
        "Opportunity cost = 90 x $10 = $900."
      ],
      why: "Each skilled hour moved from R loses $10 of contribution after labour. The wage itself is paid either way; the opportunity cost is the lost contribution, $900.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-16", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Brightling Events Co has been asked to quote for a one-off conference. Its trainee accountant, Nadia, has listed some costs and wants to know which belong in a relevant cost quotation. She notes that the venue survey has already been paid for, that the company's office rent is shared across all events, and that the depreciation on the company's own staging equipment is charged monthly. Are the following costs relevant to the decision?",
      rows: [
        "The venue survey already paid for",
        "A share of the office rent, which does not change",
        "Depreciation on the company's own staging equipment",
        "Interest on a loan taken out last year, payable whatever is decided"
      ],
      cols: ["Yes", "No"],
      answer: [1, 1, 1, 1],
      why: "None is relevant. The survey is sunk, the rent and the loan interest are committed and will be paid whatever is decided, and depreciation is not a cash flow. Only future, incremental cash flows count.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-16", o: "c1b", type: "num", marks: 2, diff: 2,
      stem: "Brindle Joinery Co is pricing a one-off order that needs 600 kg of material Z. It holds 400 kg of Z, bought for $5.00 a kg; Z is no longer used in its other work. The stock could be sold for $3.20 a kg, or used in place of material W, which Brindle buys regularly at $4.50 a kg, after a treatment costing $1.00 a kg. The rest of the Z needed must be bought at the current price of $6.40 a kg. What is the relevant cost of material Z for the order? Give your answer to the nearest $.",
      answer: { value: 2680, dp: 0, unit: "$" },
      steps: [
        "Z held is not needed for other work; its best alternative is the higher of resale $3.20 and the saving on W of $4.50 − $1.00 = $3.50 a kg: $3.50.",
        "Held: 400 kg × $3.50 = $1,400.",
        "To buy: 200 kg × $6.40 = $1,280.",
        "Relevant cost = $1,400 + $1,280 = $2,680."
      ],
      why: "Material held and not otherwise needed is valued at its best alternative use (here substituting for W, net of treatment); material that must be bought is at its current price. The original $5.00 is sunk.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-17", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Ennerdale Surveys Co has been asked to carry out a one-off site survey needing 120 hours of skilled surveyors' time. Its skilled surveyors are fully employed on other work, which earns a contribution of $25 an hour after paying their wage of $35 an hour. If they are moved, that work is lost. Alternatively, Ennerdale could hire temporary surveyors of the same skill for $55 an hour. What is the relevant cost of the skilled labour for the survey?",
      options: ["$7,200", "$4,200", "$3,000", "$6,600"],
      answer: 3,
      wrong: { 0: "This moves Ennerdale's own staff at $35 + $25 = $60 an hour, but hiring at $55 is cheaper.", 1: "This counts only the wage, which is paid anyway, and ignores the lost contribution.", 2: "This counts only the lost contribution, leaving out the wage of $35 that moving staff also costs." },
      why: "Using own staff costs the wage plus the lost contribution, $60 an hour; hiring costs $55 an hour. A rational firm takes the cheaper way: 120 × $55 = $6,600.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-16", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Fallowfield Print Co has an old folding machine that it no longer uses. It could sell the machine now for $12,000. A customer has offered a six-week job that would need the machine; after the job it could be sold for $10,500. Running the machine would cost $150 a week in power and maintenance, and the accounts charge depreciation of $1,000 over the six weeks. What is the relevant cost of using the machine for the job?",
      options: ["$2,400", "$3,400", "$1,500", "$12,900"],
      answer: 0,
      wrong: { 1: "This adds depreciation, which is not a cash flow.", 2: "This counts the fall in sale value but leaves out the running costs.", 3: "The machine is not used up: only the fall in sale value is given up, not the whole $12,000." },
      why: "Using the machine gives up $12,000 − $10,500 = $1,500 of sale value and adds 6 × $150 = $900 of running costs: $2,400. Depreciation is a book entry.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-c1-01", area: "c", o: ["c1a", "c1b", "c1c"],
      scenario: "Halcyra Co has been asked to quote for a one-off contract. Its management accountant has gathered the data below. Material P is used regularly in Halcyra's production. Material Q is left over from an old job and is not otherwise used; it could be sold for $1 a kg, or used on another job in place of material S, saving $2.50 for each kg of Q. Skilled staff are fully employed on work earning a contribution of $12 an hour after paying their wage; no outside staff are available. Unskilled staff will have 40 hours of idle time in the period, which are paid anyway; any other unskilled hours must be overtime at time and a half. The machine is owned and would otherwise be idle.",
      table: { caption: "Halcyra Co: contract data", head: ["Resource", "Needed", "Detail"], rows: [["Material P", "500 kg", "300 kg held at $8 a kg; replacement $10 a kg; resale $5 a kg"], ["Material Q", "200 kg", "200 kg held, bought at $4 a kg"], ["Skilled labour", "120 hours", "Wage $20 an hour"], ["Unskilled labour", "60 hours", "Basic rate $15 an hour"], ["Machine", "50 hours", "Running cost $3 an hour; depreciation for the period $600"], ["Fixed overhead", "-", "Absorbed at $2,400; total unchanged"]] },
      items: [
        {
          id: "mtq-c1-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the relevant cost of material P for the contract? Give your answer to the nearest $.",
          answer: { value: 5000, dp: 0, unit: "$" },
          steps: [
            "P is used regularly, so all 500 kg are valued at replacement cost.",
            "Relevant cost = 500 x $10 = $5,000."
          ],
          why: "Material in regular use must be replaced, so the 300 kg held are valued at $10 like the 200 kg bought; the $8 paid is sunk.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the relevant cost of material Q for the contract?",
          options: ["$500", "$800", "$200", "$700"],
          answer: 0,
          wrong: { 1: "This uses the original cost, which is sunk.", 2: "This uses the resale value, but using Q in place of S is worth more.", 3: "This adds the resale value to the saving, but Q can only be used one way." },
          why: "Q has no regular use, so its relevant cost is the higher of resale ($1 a kg) and other use ($2.50 a kg): 200 x $2.50 = $500.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c1-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the relevant cost of the skilled labour for the contract? Give your answer to the nearest $.",
          answer: { value: 3840, dp: 0, unit: "$" },
          steps: [
            "Relevant cost per hour = wage $20 + contribution lost $12 = $32.",
            "Relevant cost = 120 x $32 = $3,840."
          ],
          why: "Skilled staff must be taken from work that earns $12 an hour after wages, so each hour costs its wage plus that lost contribution.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c1-01-4", type: "num", marks: 2, diff: 2,
          stem: "What is the relevant cost of the unskilled labour for the contract? Give your answer to the nearest $.",
          answer: { value: 450, dp: 0, unit: "$" },
          steps: [
            "40 of the 60 hours use idle time, paid anyway: nil.",
            "The other 20 hours are overtime at $15 x 1.5 = $22.50 an hour.",
            "Relevant cost = 20 x $22.50 = $450."
          ],
          why: "Idle time paid anyway costs nothing extra; only the overtime hours, at the overtime rate, are relevant.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Should each of the following be included in the relevant cost of the contract?",
          rows: [
            "Depreciation of the machine for the period, $600",
            "Machine running costs of 50 hours at $3 an hour",
            "Fixed overhead absorbed of $2,400",
            "The original cost of the material P held, $2,400"
          ],
          cols: ["Yes", "No"],
          answer: [1, 0, 1, 1],
          why: "Running costs are extra cash caused by the contract. Depreciation is not a cash flow, absorbed overhead does not change spending, and the original cost of P is sunk.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-c1-01", area: "c", o: ["c1a", "c1b", "c1c"],
      scenario: "Merivane Co makes high-quality display cabinets for shops and museums. A museum has offered $90,000 for a set of cabinets for a new gallery, to be made over the next three months. A trainee accountant has prepared the cost estimate below and recommends refusing the offer, because it shows a loss of $3,700. The finance director has asked for the decision to be based on relevant costs instead. Notes: (1) Timber: 2,000 metres are needed. Merivane holds 1,200 metres, bought at $6.00 a metre, and uses this timber regularly; it now costs $7.50 a metre. The estimate prices the timber held at its original cost and the rest at today's price. (2) Glass panels: 400 are needed, and 400 are held, left over from a cancelled order and bought at $20 each. They are not otherwise needed. They could be sold for $9 each, or used on another job in place of panels costing $11 each, but they would first need modifying at $3 each. (3) Fittings: bought in for the contract. (4) Skilled labour: 900 hours. Skilled staff are fully employed on other work that earns a contribution of $14 an hour after paying their wage of $22 an hour. Agency staff of the same skill can be hired at $40 an hour. (5) Semi-skilled labour: 600 hours at a basic rate of $16 an hour. The semi-skilled staff will have 350 hours of idle time in the next three months, which are paid anyway; other hours must be worked as overtime at time and a half. (6) Machine: the contract would use a machine that Merivane would otherwise hire out at $1,500 a month for the three months. The estimate charges its depreciation. (7) Variable overhead: $5 a labour hour, skilled and semi-skilled. (8) Fixed overhead: absorbed at $12 a labour hour. The only extra fixed cost the contract causes is a supervisor, hired for the three months at $4,200 in total. (9) Design work for the museum has already been done and paid for.",
      table: { caption: "Merivane Co: trainee's cost estimate for the museum contract", head: ["Item", "$"], rows: [["Timber (1,200 m at $6.00, 800 m at $7.50)", "13,200"], ["Glass panels (400 at $20)", "8,000"], ["Fittings", "12,600"], ["Skilled labour (900 hours at $22)", "19,800"], ["Semi-skilled labour (600 hours at $16)", "9,600"], ["Machine depreciation", "2,000"], ["Variable overhead (1,500 hours at $5)", "7,500"], ["Fixed overhead (1,500 hours at $12)", "18,000"], ["Design work", "3,000"], ["Total cost", "93,700"], ["Price offered", "90,000"], ["Loss", "(3,700)"]] },
      items: [
        {
          id: "cr-c1-01-1", type: "fill", marks: 9, diff: 2, unit: "$",
          stem: "Complete the relevant cost statement for the museum contract. Enter 0 for an item with no relevant cost.",
          lines: [
            { t: "Timber", gap: { value: 15000, dp: 0 } },
            { t: "Glass panels", gap: { value: 3600, dp: 0 } },
            { t: "Fittings", v: 12600 },
            { t: "Skilled labour", gap: { value: 32400, dp: 0 } },
            { t: "Semi-skilled labour", gap: { value: 6000, dp: 0 } },
            { t: "Machine", gap: { value: 4500, dp: 0 } },
            { t: "Variable overhead", gap: { value: 7500, dp: 0 } },
            { t: "Fixed overhead", gap: { value: 4200, dp: 0 } },
            { t: "Design work", gap: { value: 0, dp: 0 } },
            { t: "Total relevant cost", gap: { value: 85800, dp: 0 }, total: true }
          ],
          steps: [
            "Timber is used regularly, so all 2,000 m are at replacement cost: 2,000 x $7.50 = $15,000.",
            "Glass is not otherwise needed: resale gives $9 a panel; the other job saves $11 - $3 = $8 a panel. Higher is $9: 400 x $9 = $3,600.",
            "Fittings are bought for the contract: $12,600.",
            "Skilled: taking own staff off other work costs $22 + $14 = $36 an hour, below the agency's $40: 900 x $36 = $32,400.",
            "Semi-skilled: 350 idle hours cost nothing; 250 hours of overtime at $16 x 1.5 = $24: 250 x $24 = $6,000.",
            "Machine: hire income given up, 3 x $1,500 = $4,500; depreciation is excluded.",
            "Variable overhead: 1,500 hours x $5 = $7,500.",
            "Fixed overhead: only the supervisor, $4,200; absorbed overhead is excluded.",
            "Design work: already paid, sunk, $0.",
            "Total = 15,000 + 3,600 + 12,600 + 32,400 + 6,000 + 4,500 + 7,500 + 4,200 = $85,800, below the $90,000 offered by $4,200."
          ],
          why: "Each resource is valued at what using it gives up or adds in cash: replacement cost, the best other value of the glass, wages plus lost contribution, overtime only, and hire income lost. Sunk, absorbed and non-cash items are left out.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c1-01-2", type: "write", marks: 5, diff: 2,
          stem: "Explain why the trainee's estimate is not a suitable basis for deciding whether to accept the museum's offer, referring to specific items in it.",
          guide: [
            { p: "The decision should rest on relevant costs: future, incremental cash flows that arise only if the contract is accepted.", m: 1 },
            { p: "Design work of $3,000 has already been paid: it is sunk and cannot be changed by the decision, so it should be excluded.", m: 1 },
            { p: "Machine depreciation of $2,000 is not a cash flow; the real cost of using the machine is the $1,500 a month of hire income given up.", m: 1 },
            { p: "Fixed overhead absorbed at $12 an hour ($18,000) will be paid anyway; only the supervisor's $4,200 is extra.", m: 1 },
            { p: "Timber and glass are priced at historical cost; timber in regular use must be replaced at $7.50, and the glass is worth only its best alternative ($9 resale).", m: 1 },
            { p: "Labour at basic rates ignores both the idle semi-skilled hours (no extra cost) and the contribution lost by moving skilled staff from other work.", m: 1 },
            { p: "The estimate leaves out opportunity costs (lost contribution and hire income) because they are not in the accounts, yet they are real costs of accepting.", m: 1 },
            { p: "So the estimate's loss of $3,700 is misleading: once sunk, non-cash and absorbed items are removed and opportunity costs added, the true cost of the contract may well be below $90,000, and refusing it could leave Merivane worse off.", m: 1 }
          ],
          model: "The trainee's estimate is a full cost, built from accounting records, whereas the decision should rest on relevant costs: the future cash flows that change only because the contract is accepted. Several items fail that test. The $3,000 of design work has already been paid, so it is a sunk cost that the decision cannot change. Machine depreciation of $2,000 is a book entry, not a cash flow; the real cost of using the machine is the $1,500 a month of hire income that Merivane would give up. Fixed overhead of $18,000 is absorbed at $12 an hour, but Merivane pays its fixed overheads whatever it decides; only the supervisor, at $4,200, is extra spending. The materials are priced at what they cost in the past, not at what using them gives up: timber in regular use must be replaced at $7.50 a metre, while the glass, which is not needed, is worth only its best alternative. Labour is charged at basic rates, which ignores that 350 semi-skilled hours are idle and cost nothing extra, and that moving skilled staff loses $14 of contribution an hour. Because the estimate mixes sunk, non-cash and apportioned costs with the real ones, its loss of $3,700 is misleading, and following it could lead Merivane to turn down a contract that adds to its cash.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c1-01-3", type: "write", marks: 6, diff: 2,
          stem: "Discuss the other factors, financial and non-financial, that Merivane should consider before deciding whether to accept the museum's offer. Points made correctly on your own figures from the first task earn the marks, even if those figures are wrong.",
          guide: [
            { p: "The margin over relevant cost is small ($4,200 on $90,000, under 5%, on the correct figures; credit correct reasoning on the learner's own figures from the first task), so a small error in the estimates, such as more skilled hours, could remove the gain.", m: 1 },
            { p: "Skilled labour is fully employed: moving 900 hours may delay other customers' orders and harm those relationships, a cost wider than the lost contribution.", m: 1 },
            { p: "Using the agency instead (at $40 an hour) would protect other work but cost $3,600 more, leaving little gain; quality of agency staff is also a risk.", m: 1 },
            { p: "A museum gallery is a prestigious showcase: it may bring future orders and reputation, which could justify a low margin.", m: 1 },
            { p: "Equally, a low price may set expectations: the museum or others may expect similar prices on future work.", m: 1 },
            { p: "Quality and reputation risk: high-quality cabinets must meet the museum's standard; late or poor work could damage Merivane's name.", m: 1 },
            { p: "Staff: three months of overtime for semi-skilled staff may cause fatigue or errors; the idle time may be better used for training.", m: 1 },
            { p: "Whether the machine's hire customer and the glass buyer are reliable alternatives, since the opportunity costs depend on them.", m: 1 },
            { p: "Payment terms (a deposit, the museum's ability to pay on time), any penalty clauses for late delivery, and whether the price could be negotiated.", m: 1 },
            { p: "Relevant costing is short-term: in the long run prices must cover fixed overheads, so Merivane cannot price all its work this way.", m: 1 }
          ],
          model: "The relevant cost statement shows a gain of about $4,200, but this is under 5% of the price, so the decision is sensitive to the estimates. If the skilled work took 10% longer than planned, or timber prices rose, the gain could disappear. Skilled staff are fully employed, so taking 900 hours from other work does more than lose $14 of contribution an hour: other customers' orders may be late, which could damage those relationships. Hiring agency staff would avoid this but cost $3,600 more, leaving almost no gain, and agency staff may not work to Merivane's quality standard. On the other hand, a museum gallery is a highly visible showcase for a maker of quality cabinets, and the reputation and future orders it brings could justify a thin margin. There is a risk the other way too: accepting a low price may lead the museum, and others who hear of it, to expect similar prices in future. Merivane must be sure it can deliver on time and to the museum's standard, since a poor result would harm its name. The semi-skilled staff would work 250 hours of overtime over the three months, which may cause tiredness and errors. The opportunity costs used for the machine and the glass assume the hire customer and the glass buyer are real and reliable. Finally, Merivane should check the museum's payment terms, and remember that relevant cost pricing is a short-term tool: its normal prices must still cover fixed overheads in the long run.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
