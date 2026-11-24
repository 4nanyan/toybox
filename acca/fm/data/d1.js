// ACCA FM part D1: Investment appraisal methods. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).d1 = {
  lessons: {
    d1a: {
      cap: "Relevant cash flows",
      tldr: "Appraise a project on the future cash it adds or loses: ignore sunk costs, depreciation, allocated overheads and interest.",
      icon: "search",
      points: [
        { h: "The test", t: "A **relevant cash flow** is a **future**, **incremental** cash flow: one that happens only because the project goes ahead. Ask of every figure: would this cash change if we said no?" },
        { h: "Leave out sunk costs", t: "Money already spent or committed, such as a feasibility study or market research paid for last year, cannot be changed by the decision, so it is **not relevant**." },
        { h: "Leave out non-cash items", t: "**Depreciation** is not cash: count the price at the start and any scrap value. Given a **profit forecast**, add back depreciation, the **amortisation of sunk costs** and allocated overheads to reach cash." },
        { h: "Only extra overheads", t: "Head office costs **allocated** to the project are not relevant unless the total rises. Count only the **incremental** fixed costs the project itself causes." },
        { h: "Leave out financing", t: "**Interest** and loan repayments are not project cash flows: the cost of finance is already in the **discount rate**. Counting both would charge it twice." },
        { h: "Count opportunity costs", t: "A benefit given up is a cost: **rent forgone** on space the project uses, the **sale value** of an owned machine, or the **contribution lost** on other work or sales the project takes away." },
        { h: "Materials and labour", t: "Material in regular use costs its **replacement cost**; material with no other use costs what it would fetch or save elsewhere. Spare labour paid anyway costs **nothing**; scarce labour costs its wage plus the contribution lost." },
        { h: "Working capital", t: "Extra inventory and receivables tie up cash: an **outflow** when working capital rises, an **inflow** when it falls or is released at the end. Only the **change** each year is a cash flow." }
      ],
      visual: {
        kind: "compare", title: "Is it a relevant cash flow?",
        cols: ["Item", "Treatment"],
        rows: [
          { h: "Market research already done", cells: ["Sunk cost", "Leave out"] },
          { h: "Depreciation", cells: ["Not a cash flow", "Leave out; use cost and scrap"] },
          { h: "Allocated head office cost", cells: ["No change in total", "Leave out"] },
          { h: "Interest on the loan", cells: ["Cost of finance", "In the discount rate"] },
          { h: "Rent forgone on a building", cells: ["Opportunity cost", "Include as an outflow"] },
          { h: "Extra working capital", cells: ["Cash tied up", "Outflow, released at the end"] }
        ]
      },
      terms: [
        { t: "Relevant cash flow", d: "A future cash flow that arises only because a project goes ahead." },
        { t: "Sunk cost", d: "A cost already paid or committed, which a decision now cannot change." },
        { t: "Opportunity cost", d: "The benefit given up by using a resource in a project rather than in its next best use." },
        { t: "Incremental cash flow", d: "The difference in a company's total cash flows with the project compared with without it." }
      ],
      example: {
        scenario: "Halvesto Co forecasts a year-1 profit of $50,000 for a new product, after depreciation of $30,000 and a $10,000 share of existing head office costs. The product uses a store Halvesto now lets out for $12,000 a year, and needs extra working capital of $8,000 at the start of the year.",
        steps: [
          "Start from profit: $50,000.",
          "Add back depreciation, which is not a cash flow: $50,000 + $30,000 = $80,000.",
          "Add back the allocated head office cost, which does not change in total: $80,000 + $10,000 = $90,000.",
          "Deduct the rent forgone, an opportunity cost: $90,000 - $12,000 = $78,000 for year 1.",
          "The $8,000 of working capital is a separate outflow at time 0, released when the product ends."
        ],
        answer: "The relevant operating cash flow for year 1 is $78,000, with $8,000 of working capital paid out at time 0."
      },
      traps: [
        { wrong: "Include money already spent on research.", right: "It is sunk: the decision cannot change it." },
        { wrong: "Deduct depreciation as a cost.", right: "Use the asset's cost and scrap value; depreciation is not cash." },
        { wrong: "Deduct interest on the project loan.", right: "Finance costs are in the discount rate; counting them twice understates the NPV." },
        { wrong: "Working capital is a cost each year.", right: "Only the change is a cash flow, and the total comes back at the end." },
        { wrong: "Use the forecast profit as the cash flow.", right: "Add back depreciation, amortisation of sunk costs (such as past R&D) and allocated head office costs that do not change." }
      ],
      check: {
        q: "A project would use a building that could otherwise be let for $15,000 a year. How is the $15,000 treated?",
        options: ["Ignored, as no cash is paid", "Included as an outflow each year", "Included only if the building is bought"],
        answer: 1,
        why: "The rent given up is an opportunity cost: the company loses $15,000 of cash inflow each year it uses the building."
      }
    },
    d1b: {
      cap: "Payback periods",
      tldr: "Payback is how long cash inflows take to repay the outlay; discounted payback uses present values, so it is longer.",
      icon: "cycle",
      points: [
        { h: "Payback", t: "**Payback period** = the time it takes the project's cash inflows to add up to its initial investment. A project is accepted if it pays back within the company's **target** period." },
        { h: "Even cash flows", t: "With the same inflow each year, **payback = initial investment ÷ annual cash inflow**." },
        { h: "Uneven cash flows", t: "Build up the **cumulative** cash flow year by year. Payback falls in the year it turns positive: full years before, plus the amount still unpaid ÷ that year's inflow." },
        { h: "Cash, not profit", t: "Payback uses **cash flows**. A profit figure must first have depreciation added back. The fraction assumes cash arrives **evenly** through the year." },
        { h: "Discounted payback", t: "**Discounted payback** does the same with each year's cash flow multiplied by its discount factor. It allows for the time value of money, so it is **never shorter** than simple payback." },
        { h: "Strengths", t: "Simple to work out and explain; favours projects that return cash **quickly**, which helps **liquidity** and cuts exposure to risk in distant years. Useful as a first screen." },
        { h: "Weaknesses", t: "It **ignores cash flows after** the payback point, so it says nothing about total return or wealth. Simple payback also ignores the **time value of money**, and the target is set by judgement." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Cumulative cash flow and payback",
        x: "Year", y: "Cumulative cash flow ($'000)",
        series: [
          { label: "Simple", points: [[0, -100], [1, -70], [2, -30], [3, 20], [4, 40]] },
          { label: "Discounted at 10%", points: [[0, -100], [1, -72.7], [2, -39.7], [3, -2.1], [4, 11.5]] }
        ],
        note: "Outlay $100,000; inflows $30,000, $40,000, $50,000 and $20,000. Simple payback 2.6 years; discounted payback about 3.2 years."
      },
      terms: [
        { t: "Payback period", d: "The time a project's cash inflows take to repay its initial investment." },
        { t: "Discounted payback period", d: "The time a project's discounted cash inflows take to repay its initial investment." },
        { t: "Cumulative cash flow", d: "The running total of a project's cash flows from the start to a given year." }
      ],
      example: {
        scenario: "Oxtrova Co may invest $100,000 in a machine, with cash inflows of $30,000, $40,000, $50,000 and $20,000 in years 1 to 4. Its target payback is 3 years.",
        steps: [
          "Cumulative cash flow: year 0 -$100,000; year 1 -$70,000; year 2 -$30,000; year 3 +$20,000.",
          "Payback falls in year 3, the year the total turns positive.",
          "Two full years, plus $30,000 still unpaid ÷ year 3's inflow of $50,000 = 0.6 of a year.",
          "Payback = 2.6 years, about 2 years 7 months (0.6 x 12 = 7.2 months).",
          "This is inside the 3-year target, so on payback alone the machine is accepted."
        ],
        answer: "Payback is 2.6 years, within the target; the $20,000 of year 4 plays no part in the measure."
      },
      traps: [
        { wrong: "Use profit figures as they are.", right: "Add back depreciation: payback works on cash." },
        { wrong: "Divide the outlay by the average inflow.", right: "With uneven flows, use the cumulative cash flow." },
        { wrong: "0.6 of a year is 6 months.", right: "Multiply by 12: 0.6 x 12 = 7.2 months." },
        { wrong: "A shorter payback means a better project.", right: "It means a quicker one; cash flows after payback, and their value, are ignored." }
      ],
      check: {
        q: "A project costs $90,000 and brings in $30,000 a year. What is its payback period?",
        options: ["2 years", "3 years", "4 years"],
        answer: 1,
        why: "With even inflows, payback = $90,000 ÷ $30,000 = 3 years."
      }
    },
    d1c: {
      cap: "Accounting return",
      tldr: "ARR is average annual accounting profit as a percentage of the investment: simple and familiar, but it ignores timing and cash.",
      icon: "chart",
      points: [
        { h: "The formula", t: "**ARR = average annual profit ÷ investment x 100%**. The investment is either the **initial** investment or the **average** investment; a company must say which and use it consistently." },
        { h: "Average annual profit", t: "Use accounting profit **after depreciation**: total cash inflows less total depreciation (cost - scrap), divided by the number of years." },
        { h: "Average investment", t: "**Average investment = (initial cost + scrap value) ÷ 2**, plus any working capital, which is tied up for the whole life." },
        { h: "Decision rule", t: "Accept the project if its ARR is above the company's **target** return, often its current return on capital employed. It is also called **return on capital employed (ROCE)** for a project." },
        { h: "Strengths", t: "It is a **percentage**, familiar to managers and comparable with the ROCE that investors see in the accounts. It uses figures over the whole life of the project." },
        { h: "Weaknesses", t: "It uses **profit**, not cash, so it depends on accounting choices; it ignores the **timing** of returns and the **time value of money**; and the target is set by judgement. It is not linked to shareholder wealth." }
      ],
      visual: {
        kind: "flow", title: "Working out ARR on average investment",
        steps: [
          { h: "Total cash inflows", t: "Before depreciation, over the whole life" },
          { h: "Less total depreciation", t: "Cost less scrap value" },
          { h: "Average annual profit", t: "Total profit ÷ years" },
          { h: "Average investment", t: "(Cost + scrap) ÷ 2, plus working capital" },
          { h: "ARR", t: "Average profit ÷ average investment x 100%" }
        ]
      },
      terms: [
        { t: "Accounting rate of return", d: "A project's average annual accounting profit as a percentage of the capital invested in it." },
        { t: "Average investment", d: "The capital tied up in a project on average over its life: (cost + scrap value) ÷ 2, plus working capital." },
        { t: "Return on capital employed", d: "Profit as a percentage of the capital used to earn it; ARR applies the idea to one project." }
      ],
      example: {
        scenario: "Brandovi Co may buy a machine for $200,000 with a scrap value of $40,000 after 4 years. Cash inflows before depreciation are $70,000, $80,000, $90,000 and $60,000. Brandovi's target return is 25% on average investment.",
        steps: [
          "Total cash inflows = $70,000 + $80,000 + $90,000 + $60,000 = $300,000.",
          "Total depreciation = $200,000 - $40,000 = $160,000, so total profit = $140,000.",
          "Average annual profit = $140,000 ÷ 4 = $35,000.",
          "Average investment = ($200,000 + $40,000) ÷ 2 = $120,000.",
          "ARR = $35,000 ÷ $120,000 x 100% = 29.2%, above the 25% target."
        ],
        answer: "ARR on average investment is 29.2%, so the machine passes Brandovi's target."
      },
      traps: [
        { wrong: "Use cash flows in the ARR.", right: "ARR uses profit, after depreciation." },
        { wrong: "Average investment = (cost - scrap) ÷ 2.", right: "Add the scrap value: (cost + scrap) ÷ 2." },
        { wrong: "Working capital is halved too.", right: "It is tied up all through the life, so add it in full." },
        { wrong: "A higher ARR means a higher NPV.", right: "ARR ignores timing and the time value of money, so it can rank projects differently." }
      ],
      check: {
        q: "In the accounting rate of return, what is the average investment in a machine costing $50,000 with a scrap value of $10,000?",
        options: ["$20,000", "$25,000", "$30,000"],
        answer: 2,
        why: "Average investment = ($50,000 + $10,000) ÷ 2 = $30,000."
      }
    },
    d1d: {
      cap: "Net present value",
      tldr: "NPV discounts every relevant cash flow at the cost of capital; a positive NPV adds that much to shareholders' wealth today.",
      icon: "money",
      points: [
        { h: "The idea", t: "$1 today is worth more than $1 later, because it can be invested. **Discounting** turns future cash flows into their **present value** at the cost of capital." },
        { h: "The method", t: "**NPV = sum of (cash flow x discount factor)**, outlay at time 0 included (factor 1). Use the tables' **3-decimal factors**, 1 ÷ (1 + r) to the power n, or those a question lists, as the exam does." },
        { h: "Timing", t: "**Time 0** is now; cash flows during a year are treated as arising at its **end** (year 1 = time 1). A payment at the start of year 2 is at time 1." },
        { h: "Decision rule", t: "Accept if NPV is **positive**: the project earns more than the cost of capital and raises shareholder wealth by its NPV. Between mutually exclusive projects, choose the **higher** NPV." },
        { h: "Annuities", t: "A constant cash flow for n years from year 1: **cash flow x annuity factor**. From year 3 to year 7: the 7-year factor less the 2-year factor." },
        { h: "Perpetuities", t: "A constant cash flow for ever from year 1: **cash flow ÷ r**. Growing at g from a year-1 flow: **cash flow ÷ (r - g)**. Starting later: discount the result back from the year before it starts." },
        { h: "Strengths", t: "It uses **cash**, counts **all** cash flows over the life, allows for the **time value of money** and risk through the rate, and measures the gain in **wealth** in $." },
        { h: "Limits", t: "It needs a **cost of capital**, which is hard to estimate, and forecasts that may be wrong; an absolute $ figure is harder to explain to some managers than a percentage." }
      ],
      visual: {
        kind: "flow", title: "From cash flows to NPV",
        steps: [
          { h: "Relevant cash flows", t: "By year, outlay at time 0" },
          { h: "Discount factors", t: "From the table at the cost of capital" },
          { h: "Present values", t: "Each cash flow x its factor" },
          { h: "Add them up", t: "NPV = total present value, outlay included" },
          { h: "Decide", t: "Positive: accept; negative: reject" }
        ]
      },
      terms: [
        { t: "Net present value", d: "The total of a project's cash flows, each discounted to its value now at the cost of capital." },
        { t: "Discount factor", d: "The present value of $1 received at a given time and rate: 1 ÷ (1 + r) to the power n." },
        { t: "Annuity", d: "A cash flow of the same amount each year for a stated number of years." },
        { t: "Perpetuity", d: "A cash flow of the same amount, or one growing at a constant rate, that continues for ever." },
        { t: "Cost of capital", d: "The return investors require on their money, used as the discount rate for projects of the same risk." }
      ],
      example: {
        scenario: "Gesterra Co may spend $120,000 now on a project with cash inflows of $40,000, $50,000, $60,000 and $30,000 in years 1 to 4. Its cost of capital is 10%.",
        steps: [
          "Discount factors at 10%: 0.909, 0.826, 0.751, 0.683.",
          "Present values: $40,000 x 0.909 = $36,360; $50,000 x 0.826 = $41,300; $60,000 x 0.751 = $45,060; $30,000 x 0.683 = $20,490.",
          "Total present value of inflows = $143,210.",
          "NPV = $143,210 - $120,000 = $23,210.",
          "The NPV is positive, so the project should be accepted."
        ],
        answer: "NPV is $23,210: the project should raise the value of Gesterra's shares by about that amount."
      },
      traps: [
        { wrong: "Discount the outlay at time 0.", right: "A cash flow now has a factor of 1." },
        { wrong: "Years 3 to 7 use the 5-year annuity factor.", right: "Take the 7-year factor less the 2-year factor." },
        { wrong: "A perpetuity from year 4 is cash flow ÷ r.", right: "That values it at time 3; discount it back with the 3-year factor." },
        { wrong: "NPV is the profit of the project.", right: "It is the gain in wealth today, after paying for the cost of capital." },
        { wrong: "=NPV(rate, years 0 to n) in the exam spreadsheet.", right: "The spreadsheet NPV function discounts its first cell by a year: apply it to years 1 to n and add the year 0 flow outside it." }
      ],
      check: {
        q: "A project has an NPV of $15,000 at the company's cost of capital. What should the company do?",
        options: ["Reject it", "Accept it", "Accept it only if payback is under a year"],
        answer: 1,
        why: "A positive NPV means the project earns more than the cost of capital and adds to shareholder wealth."
      }
    },
    d1e: {
      cap: "The IRR",
      tldr: "IRR is the discount rate at which NPV is zero; estimate it by interpolating between two NPVs and accept if it beats the cost of capital.",
      icon: "target",
      points: [
        { h: "Definition", t: "The **internal rate of return (IRR)** is the discount rate that gives the project an **NPV of zero**: the return the project itself earns." },
        { h: "Decision rule", t: "Accept a project if its **IRR is above the cost of capital**. The gap between them shows how far the rate could rise before NPV turned negative." },
        { h: "Interpolation", t: "Work NPV at two rates, ideally one positive (a) and one negative (b). **IRR ≈ a + NPVa ÷ (NPVa - NPVb) x (b - a)**." },
        { h: "Only an estimate", t: "The NPV profile is a **curve**, so a straight line between two points gives an estimate. Rates close to the IRR give a closer answer; extrapolating from two positive NPVs also works." },
        { h: "Shortcuts", t: "For an annuity, **outlay ÷ annual inflow = the annuity factor** at the IRR: find it in the table row for the life. For a perpetuity, **IRR = annual inflow ÷ outlay**." },
        { h: "Strengths", t: "It uses cash and the time value of money, like NPV, and gives a **percentage** that managers find easy to compare with a hurdle rate. It can be worked without first fixing the cost of capital." },
        { h: "Weaknesses", t: "It is a **relative** measure that ignores the size of the project; **non-conventional** cash flows can give several IRRs or none; it assumes reinvestment at the IRR; and it can rank mutually exclusive projects wrongly." }
      ],
      visual: {
        kind: "chart", type: "line", title: "The NPV profile crosses zero at the IRR",
        x: "Discount rate (%)", y: "NPV ($'000)",
        series: [
          { label: "NPV", points: [[0, 78], [5, 52.8], [10, 31.6], [15, 13.7], [20, -1.6], [25, -14.8], [30, -26.2]] }
        ],
        note: "Outlay $160,000, inflows of $60,000, $70,000, $80,000 and $28,000: the curve crosses zero just below 20%, at the IRR."
      },
      terms: [
        { t: "Internal rate of return", d: "The discount rate at which the present value of a project's inflows equals the present value of its outflows, so NPV is zero." },
        { t: "Interpolation", d: "Estimating the IRR from the NPVs at two discount rates by assuming a straight line between them." },
        { t: "NPV profile", d: "A graph of a project's NPV against the discount rate; it crosses the axis at the IRR." },
        { t: "Non-conventional cash flows", d: "Cash flows that change sign more than once, such as an outlay, then inflows, then a large closing outflow." }
      ],
      example: {
        scenario: "Pelvanta Co's project costs $60,000 now and brings in $25,000 a year for 3 years. Its cost of capital is 10%.",
        steps: [
          "NPV at 10%: $25,000 x 2.487 - $60,000 = $2,175.",
          "Try a higher rate to get a negative NPV. At 15%: $25,000 x 2.283 - $60,000 = -$2,925.",
          "IRR ≈ 10% + 2,175 ÷ (2,175 + 2,925) x (15% - 10%).",
          "= 10% + 0.426 x 5% = 12.1%.",
          "The IRR of 12.1% is above the cost of capital of 10%, so the project is accepted."
        ],
        answer: "The IRR is about 12.1%; the cost of capital could rise by about 2 percentage points before the project stopped paying."
      },
      traps: [
        { wrong: "Subtract the negative NPV in the bottom line.", right: "NPVa - NPVb with NPVb negative means adding its size." },
        { wrong: "Interpolation gives the exact IRR.", right: "It is an estimate; the NPV profile is curved." },
        { wrong: "The project with the higher IRR is always better.", right: "For mutually exclusive projects, choose by NPV: IRR ignores size." },
        { wrong: "A project has only one IRR.", right: "Cash flows that change sign more than once can have several." }
      ],
      check: {
        q: "A project's IRR is 14% and the company's cost of capital is 11%. On the IRR rule, what should the company do?",
        options: ["Accept it", "Reject it", "Accept it only if its NPV at 14% is positive"],
        answer: 0,
        why: "The project earns 14%, more than the 11% investors require, so it is accepted."
      }
    },
    d1f: {
      cap: "Choosing a method",
      tldr: "DCF methods beat payback and ARR; NPV beats IRR, as it measures wealth, ranks correctly and copes with changing rates.",
      icon: "scale",
      points: [
        { h: "Why DCF wins", t: "NPV and IRR use **cash**, count **all** cash flows over the life and allow for the **time value of money** and risk. Payback ignores later cash flows; ARR uses profit and ignores timing." },
        { h: "Same answer alone", t: "For a single project with **conventional** cash flows, NPV and IRR give the **same** accept or reject decision: a positive NPV goes with an IRR above the cost of capital." },
        { h: "Conflicts", t: "Between **mutually exclusive** projects they can rank differently, because of differences in **size** or in the **timing** of cash flows. **Choose by NPV**: it measures the gain in wealth." },
        { h: "Reinvestment", t: "NPV assumes cash released is reinvested at the **cost of capital**; IRR assumes it earns the **IRR**. The cost of capital is the more realistic return." },
        { h: "Other strengths of NPV", t: "NPV can use a **different discount rate** each year, adds up across projects, and gives one answer whatever the pattern of cash flows. IRR can give several or none." },
        { h: "Why IRR is still used", t: "Managers like a **percentage**: it compares easily with a hurdle rate and can be found without fixing the cost of capital. Payback is often used beside NPV as a check on **liquidity** and risk." }
      ],
      visual: {
        kind: "compare", title: "NPV against IRR",
        cols: ["NPV", "IRR"],
        rows: [
          { h: "Measures", cells: ["Gain in wealth, in $", "A rate of return, in %"] },
          { h: "Mutually exclusive projects", cells: ["Ranks correctly", "Can rank wrongly"] },
          { h: "Size of project", cells: ["Allowed for", "Ignored"] },
          { h: "Changing discount rates", cells: ["Easily used", "Hard to compare"] },
          { h: "Non-conventional cash flows", cells: ["One answer", "Several IRRs or none"] },
          { h: "Reinvestment assumed at", cells: ["The cost of capital", "The IRR itself"] }
        ]
      },
      terms: [
        { t: "Mutually exclusive projects", d: "Projects of which only one can be chosen, such as two uses of the same site." },
        { t: "Discounted cash flow", d: "Appraisal methods, such as NPV and IRR, that discount future cash flows for the time value of money." },
        { t: "Crossover rate", d: "The discount rate at which two projects have the same NPV; their ranking changes on either side of it." }
      ],
      example: {
        scenario: "Wendoral Co can build one of two plants. Plant A has an NPV of $40,000 at its 10% cost of capital and an IRR of 18%. Plant B has an NPV of $65,000 and an IRR of 15%.",
        steps: [
          "Both plants are acceptable alone: positive NPVs and IRRs above 10%.",
          "They are mutually exclusive, so Wendoral must rank them.",
          "IRR ranks A first; NPV ranks B first.",
          "The conflict comes from size or timing: B is larger, or its cash comes later.",
          "Choose by NPV: B adds $25,000 more to shareholder wealth."
        ],
        answer: "Wendoral should build Plant B, the higher NPV, even though Plant A has the higher IRR."
      },
      traps: [
        { wrong: "Choose the higher IRR between rival projects.", right: "Choose the higher NPV: it measures wealth." },
        { wrong: "NPV and IRR always agree.", right: "They agree on accepting a single conventional project, not always on ranking." },
        { wrong: "DCF methods remove forecast risk.", right: "They are only as good as the cash flow and rate estimates." },
        { wrong: "Payback is useless.", right: "It is a fair check on liquidity and early risk beside NPV." }
      ],
      check: {
        q: "Two mutually exclusive projects rank differently by NPV and IRR. Which should be chosen?",
        options: ["The one with the higher IRR", "The one with the higher NPV", "The one with the shorter payback"],
        answer: 1,
        why: "The higher NPV adds the most to shareholder wealth, the objective the company is pursuing."
      }
    }
  },
  questions: [
    {
      id: "d1a-01", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Ravelzio Co is appraising a project that needs 500 kg of material M. It holds 300 kg, bought for $8 a kg; the current replacement cost is $10 a kg and the scrap value $3 a kg. Material M is used regularly in Ravelzio's other products. What is the relevant cost of material M for the project?",
      table: { caption: "Material M", head: ["Item", "Per kg"], rows: [["Original cost of 300 kg held", "$8"], ["Replacement cost", "$10"], ["Scrap value", "$3"]] },
      options: ["$5,000", "$4,400", "$2,900", "$4,000"],
      answer: 0,
      wrong: { 1: "This values the 300 kg held at their original cost, which is sunk; they must be replaced, so they cost $10 a kg.", 2: "This values the 300 kg held at scrap value, but material in regular use would have to be replaced.", 3: "This values all 500 kg at the original cost of $8, a past cost." },
      why: "Material in regular use must be replaced when used, so every kilogram, held or bought, costs its replacement price: 500 kg x $10 = $5,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-02", o: "d1a", type: "num", marks: 2, diff: 2,
      stem: "A project at Dunvaro Co needs 400 hours of skilled labour. Skilled staff are fully employed on other work, which earns a contribution of $6 an hour after paying their wage of $15 an hour. If staff move to the project, the other work is lost. What is the relevant cost of the skilled labour for the project? Give your answer to the nearest $.",
      answer: { value: 8400, dp: 0, unit: "$" },
      steps: [
        "Skilled staff are scarce, so moving them loses the other work.",
        "Cost per hour = wage $15 + contribution forgone $6 = $21.",
        "Relevant cost = 400 hours x $21 = $8,400."
      ],
      why: "When labour is fully employed, its relevant cost is the wage paid plus the contribution lost on the work it is taken from.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-03", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Last month Ashvelin Co paid consultants $20,000 for a feasibility study into a new distribution centre. The board will now decide whether to build it. How should the $20,000 be treated in the project's appraisal?",
      options: [
        "As an outflow at time 0",
        "As an outflow spread over the centre's life",
        "As an outflow only if the centre is built",
        "Left out, as a sunk cost"
      ],
      answer: 3,
      wrong: { 0: "The cash has already been paid; the decision to build cannot change it.", 1: "Spreading the cost is an accounting idea; the cash has gone whatever is decided.", 2: "It was paid whether or not the centre is built, so it is not incremental." },
      why: "A cost already paid is sunk: it is not a future cash flow and does not differ between building and not building, so it is irrelevant.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-04", o: "d1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are relevant cash flows when Pentagora Co appraises a new product line?",
      options: [
        "Depreciation on the new machinery",
        "Rent forgone on a unit the line will occupy",
        "A share of head office costs, which will not change",
        "Interest on the loan raised to fund the line",
        "Extra inventory needed to support the line"
      ],
      answer: [1, 4],
      wrong: { 0: "Depreciation is not a cash flow; the machinery's cost and scrap value are used instead.", 2: "An allocation of costs that do not change in total is not incremental.", 3: "The cost of finance is reflected in the discount rate, so interest is left out." },
      why: "Rent forgone is an opportunity cost the line causes, and extra inventory is an investment in working capital: both are future, incremental cash flows.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-05", o: "d1a", type: "num", marks: 2, diff: 2,
      stem: "Kelvaro Co's new product needs working capital equal to 10% of each year's sales, in place at the start of that year. Sales are expected to be $500,000 in year 1, $600,000 in year 2 and $450,000 in year 3, when the product ends. What amount of working capital is released at time 2? Give your answer to the nearest $.",
      answer: { value: 15000, dp: 0, unit: "$" },
      steps: [
        "Working capital needed at the start of year 2 (time 1) = 10% x $600,000 = $60,000.",
        "Working capital needed at the start of year 3 (time 2) = 10% x $450,000 = $45,000.",
        "Change at time 2 = $45,000 - $60,000 = a fall of $15,000, released as cash."
      ],
      why: "Only the change in working capital is a cash flow. When the requirement falls, cash is released; the remaining $45,000 comes back at time 3.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-06", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Head office will charge a new project at Larkovan Co $30,000 a year as its share of central overheads. Of this, $8,000 is extra insurance and cleaning that would be paid only if the project goes ahead; the rest is existing cost reallocated. What overhead cost is relevant to the project each year?",
      options: ["$30,000", "$22,000", "Nil", "$8,000"],
      answer: 3,
      wrong: { 0: "Most of the charge is an allocation of costs that would be paid anyway.", 1: "This is the reallocated part, the very part that is not incremental.", 2: "The $8,000 of extra insurance and cleaning is caused by the project." },
      why: "Only overheads that rise because of the project are relevant. The $22,000 reallocated would be paid whatever is decided.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-07", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Thornavi Co is appraising a new workshop. Is each of the following a relevant cash flow?",
      rows: [
        "Contribution lost on an existing product whose sales the workshop's output will replace",
        "Depreciation of the workshop building",
        "Dividends that will be paid from the workshop's profits",
        "Tax payable on the workshop's extra profits"
      ],
      cols: ["Relevant", "Not relevant"],
      answer: [0, 1, 1, 0],
      why: "Lost contribution from other sales and the extra tax are incremental cash flows. Depreciation is not cash, and dividends are a financing decision, reflected in the cost of capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-08", o: "d1a", type: "mc", marks: 2, diff: 3,
      stem: "Fenzola Co owns an idle machine it could sell now for $40,000. If it is used in a four-year project instead, it will be sold for $10,000 at the end of year 4. How should the machine appear in the project's cash flows?",
      options: [
        "An outflow of $40,000 at time 0 and an inflow of $10,000 at year 4",
        "An inflow of $10,000 at year 4 only, as the machine is already owned",
        "An outflow of $30,000 at time 0",
        "Depreciation of $7,500 a year as a cash outflow"
      ],
      answer: 0,
      wrong: { 1: "Using the machine means giving up the $40,000 sale now, an opportunity cost.", 2: "Netting the two ignores the four years between them; each flow belongs at its own time.", 3: "Depreciation is not a cash flow." },
      why: "The sale value forgone now is the machine's opportunity cost at time 0, and the later scrap proceeds are a cash inflow at year 4.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-09", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Grenvika Co will fund a new plant with a bank loan at 7% interest. Why is the interest left out of the plant's NPV cash flows?",
      options: [
        "Interest is not paid in cash",
        "Interest is fixed whether or not the plant is built",
        "Interest is deducted only after tax has been worked out",
        "The cost of finance is already allowed for in the discount rate"
      ],
      answer: 3,
      wrong: { 0: "Interest is paid in cash; the reason it is left out is that the discount rate already charges for finance.", 1: "The loan is raised for the plant, so its interest would not arise without it.", 2: "The order of the tax calculation is not the reason; the discount rate is." },
      why: "Discounting at the cost of capital charges the project for the use of funds. Deducting interest as well would count the cost of finance twice.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-10", o: "d1a", type: "num", marks: 2, diff: 2,
      stem: "Marlovia Co expects a new product to sell 10,000 units a year at $25 each, with a variable cost of $14 a unit. The product's profit forecast also charges incremental fixed cash costs of $40,000, depreciation of $20,000 and an allocated $12,000 of existing head office cost each year. What is the product's relevant net cash flow each year? Give your answer to the nearest $.",
      answer: { value: 70000, dp: 0, unit: "$" },
      steps: [
        "Contribution = 10,000 x ($25 - $14) = $110,000.",
        "Less incremental fixed cash costs of $40,000 = $70,000.",
        "Depreciation (not cash) and the allocated head office cost (no change in total) are left out."
      ],
      why: "Relevant cash flows are contribution less the fixed cash costs the product itself causes. Depreciation and reallocated costs do not change the company's cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-11", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about relevant cash flows. (1) Material held in inventory with no other use has a relevant cost equal to the scrap proceeds given up by using it. (2) A cost the company is already committed to under a contract it cannot cancel is a relevant cost. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a committed cost will be paid whatever is decided, so it is not relevant.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the only cash given up is what the material would fetch." },
      why: "Material with no other use loses only its scrap value when used. Committed costs, like sunk costs, cannot be changed by the decision.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-12", o: "d1a", type: "num", marks: 2, diff: 3,
      stem: "Selvoran Co holds 600 kg of material Q, bought last year for $9 a kg, that it no longer uses. It could sell it for $2 a kg, or use it in place of another material on a different job, saving $4 a kg. A proposed project needs all 600 kg. What is the relevant cost of material Q for the project? Give your answer to the nearest $.",
      answer: { value: 2400, dp: 0, unit: "$" },
      steps: [
        "The original cost of $9 a kg is sunk.",
        "Using Q in the project gives up the better of its other uses: sale at $2 a kg or a saving of $4 a kg.",
        "Relevant cost = 600 kg x $4 = $2,400."
      ],
      why: "Material not in regular use costs its best alternative use forgone, here the $4 a kg it would save on the other job.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-13", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Hollavex Co plans a new budget model of kettle. Market research suggests it will take sales from Hollavex's existing kettle, reducing that kettle's contribution by $15,000 a year. How should this be treated in appraising the new model?",
      options: [
        "Left out, as it concerns another product",
        "Deducted from the existing kettle's appraisal instead",
        "Included only if the existing kettle is withdrawn",
        "Included as an outflow of $15,000 a year"
      ],
      answer: 3,
      wrong: { 0: "The company's total cash falls by $15,000 a year because of the new model, so it is incremental.", 1: "The existing kettle is not being appraised; the loss follows from launching the new one.", 2: "The lost contribution arises whether or not the old model stays on sale." },
      why: "Contribution lost on existing products because of a project, often called cannibalisation, is an incremental cash outflow of that project.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-14", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Cash flows that will arise whether or not a project goes ahead are ________ to the investment decision. Which word correctly completes this sentence?",
      options: ["incremental", "irrelevant", "essential", "opportunity costs"],
      answer: 1,
      wrong: { 0: "Incremental cash flows are those that change because of the project.", 2: "Cash flows that do not change cannot affect the choice.", 3: "An opportunity cost is a benefit given up because of the project, so it is relevant." },
      why: "Only cash flows that differ between accepting and rejecting a project are relevant; unchanged ones cancel out of the decision.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-15", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about relevant cash flows in investment appraisal true or false?",
      rows: [
        "Staff who are paid anyway and have spare time cost nothing extra when moved to a project.",
        "Working capital invested in a project is normally recovered at the end of its life.",
        "The scrap value of a project's machine at the end of its life is a relevant inflow.",
        "Head office costs apportioned to a project are relevant because they reduce its profit."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Idle staff paid anyway have no incremental cost; working capital and scrap proceeds come back as cash at the end. An apportionment of unchanged costs does not alter the company's cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-01", o: "d1b", type: "num", marks: 2, diff: 2,
      stem: "Corraveta Co is considering a project with the cash flows below. What is its payback period? Give your answer in years, to one decimal place.",
      table: { caption: "Corraveta Co: project cash flows", head: ["Year", "Cash flow ($)"], rows: [["0", "(250,000)"], ["1", "60,000"], ["2", "80,000"], ["3", "90,000"], ["4", "70,000"], ["5", "50,000"]] },
      answer: { value: 3.3, dp: 1, unit: "years" },
      steps: [
        "Cumulative cash flow: year 1 -$190,000; year 2 -$110,000; year 3 -$20,000; year 4 +$50,000.",
        "Payback falls in year 4: 3 full years plus $20,000 ÷ $70,000 = 0.29 of a year.",
        "Payback = 3.29, or 3.3 years."
      ],
      why: "With uneven cash flows, payback is found from the cumulative cash flow, assuming the year's cash arrives evenly.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-02", o: "d1b", type: "num", marks: 2, diff: 1,
      stem: "Bexalio Co can buy a packing machine for $175,000 that will save $48,000 of cash a year for 5 years. What is the machine's payback period? Give your answer in years, to two decimal places.",
      answer: { value: 3.65, dp: 2, unit: "years" },
      steps: [
        "The savings are the same each year.",
        "Payback = $175,000 ÷ $48,000 = 3.65 years."
      ],
      why: "With a constant annual cash inflow, payback is the initial investment divided by the annual inflow.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-03", o: "d1b", type: "num", marks: 2, diff: 2,
      stem: "Alvernix Co is considering the project below. Its cost of capital is 10%. What is the project's discounted payback period? Give your answer in years, to one decimal place.",
      table: { caption: "Alvernix Co: project cash flows", head: ["Year", "Cash flow ($)"], rows: [["0", "(100,000)"], ["1", "40,000"], ["2", "45,000"], ["3", "50,000"]] },
      answer: { value: 2.7, dp: 1, unit: "years" },
      steps: [
        "Present values at 10%: $40,000 x 0.909 = $36,360; $45,000 x 0.826 = $37,170; $50,000 x 0.751 = $37,550.",
        "Cumulative: year 1 -$63,640; year 2 -$26,470; year 3 +$11,080.",
        "Discounted payback = 2 + $26,470 ÷ $37,550 = 2.70, or 2.7 years."
      ],
      why: "Discounted payback uses the present value of each year's cash flow, so it allows for the time value of money and is longer than simple payback (here 2.3 years).",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-04", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Halzimor Co's project costs $75,000 and brings in cash of $20,000, $25,000, $32,000 and $35,000 in years 1 to 4. What is its payback period, to the nearest month?",
      options: ["2 years 11 months", "2 years 9 months", "2 years 8 months", "3 years"],
      answer: 0,
      wrong: { 1: "This reads 0.9375 of a year as 9 months instead of multiplying by 12.", 2: "This divides the outlay by the average inflow of $28,000, which is not valid for uneven cash flows.", 3: "This counts whole years only; the outlay is recovered during year 3." },
      why: "After 2 years $30,000 is still unpaid; $30,000 ÷ $32,000 = 0.9375 of year 3, and 0.9375 x 12 = 11.25 months, so 2 years 11 months.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-05", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Tilvarra Co is offered a machine costing $100,000 with a 5-year life and no scrap value. The supplier's forecast shows a profit of $10,000 a year from the machine, after straight-line depreciation. What is the machine's payback period?",
      options: ["10 years", "3 years 4 months", "5 years", "1 year 8 months"],
      answer: 1,
      wrong: { 0: "This uses profit; payback needs cash flow, with depreciation added back.", 2: "This divides the cost by the depreciation alone, ignoring the profit.", 3: "This divides the average investment of $50,000 by the cash flow; payback recovers the full outlay." },
      why: "Depreciation is $20,000 a year, so cash flow = $10,000 + $20,000 = $30,000. Payback = $100,000 ÷ $30,000 = 3.33 years, 3 years 4 months.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-06", o: "d1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are advantages of the payback method?",
      options: [
        "It is simple to work out and to explain",
        "It counts every cash flow over the project's life",
        "It favours projects that return cash quickly",
        "It measures the increase in shareholder wealth",
        "It allows for the time value of money"
      ],
      answer: [0, 2],
      wrong: { 1: "Payback ignores cash flows after the payback point.", 3: "Payback gives a time, not a gain in wealth; NPV measures wealth.", 4: "Simple payback treats a $1 in year 3 the same as $1 in year 1." },
      why: "Payback is easy to use and understand, and its focus on early cash helps liquidity and reduces exposure to risk in later years.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-07", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Rosalind, a finance manager at Quenvora Co, proposes replacing simple payback with discounted payback. What does discounted payback improve on?",
      options: [
        "It counts cash flows after the payback point",
        "It removes the need for a target payback period",
        "It allows for the time value of money",
        "It measures returns as a percentage of investment"
      ],
      answer: 2,
      wrong: { 0: "Discounted payback still stops at the point the outlay is recovered.", 1: "A target period is still needed to accept or reject projects.", 3: "That describes ARR or IRR, not payback in either form." },
      why: "Discounted payback uses present values, so later cash flows count for less. It still ignores everything after the payback point.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-08", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about payback true or false?",
      rows: [
        "Two projects with the same payback period must have the same NPV.",
        "Payback can be used as a rough measure of a project's risk.",
        "A project with a payback shorter than the target always has a positive NPV.",
        "Payback ignores the cash a project earns after it has repaid its outlay."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Payback ignores cash after the payback point, so it says nothing certain about NPV. A shorter payback means less exposure to uncertain later years, which makes it a rough guide to risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-09", o: "d1b", type: "num", marks: 2, diff: 2,
      stem: "Embrovia Co may invest $50,000 in a project bringing in $20,000 a year for 4 years. Its cost of capital is 12%. What is the project's discounted payback period? Give your answer in years, to two decimal places.",
      answer: { value: 3.15, dp: 2, unit: "years" },
      steps: [
        "Present values at 12%: $20,000 x 0.893 = $17,860; x 0.797 = $15,940; x 0.712 = $14,240; x 0.636 = $12,720.",
        "Cumulative: year 1 -$32,140; year 2 -$16,200; year 3 -$1,960; year 4 +$10,760.",
        "Discounted payback = 3 + $1,960 ÷ $12,720 = 3.15 years."
      ],
      why: "Each year's inflow is discounted before being added up; the outlay is recovered in present value terms early in year 4.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-10", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Sorvellan Co requires payback within 3 years. Project A pays back in 2.5 years and has an NPV of $12,000; Project B pays back in 3.8 years and has an NPV of $48,000. The projects are mutually exclusive. Which statement is correct?",
      options: [
        "Payback selects A, although B adds more to shareholder wealth",
        "Payback selects B, because its later cash flows are larger",
        "Payback and NPV both select A, as A is less risky",
        "Neither project is acceptable on either method"
      ],
      answer: 0,
      wrong: { 1: "B fails the 3-year target, so payback rejects it.", 2: "NPV selects B, which has the higher NPV.", 3: "Both have positive NPVs, and A meets the payback target." },
      why: "Payback ignores B's large later cash flows. On the wealth objective, NPV is the better guide: B adds $36,000 more value, though A returns cash sooner.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-11", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about payback. (1) Simple payback takes account of every cash flow a project produces. (2) At a positive discount rate, discounted payback is never shorter than simple payback for a project with one outlay followed by inflows. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: payback ignores cash flows after the payback point.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: discounting makes each inflow smaller, so recovery takes longer." },
      why: "Discounting reduces every future inflow, so the outlay takes at least as long to recover. Payback, in either form, stops counting once the outlay is repaid.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-12", o: "d1b", type: "num", marks: 2, diff: 2,
      stem: "Wraxeno Co's new product line will bring in cash of $35,000, $40,000, $45,000 and $50,000 in years 1 to 4. The board requires payback within 3 years. What is the most Wraxeno can invest in the line at time 0 and still meet the target? Give your answer to the nearest $.",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: [
        "Cash recovered in the first 3 years = $35,000 + $40,000 + $45,000 = $120,000.",
        "An outlay of up to $120,000 is repaid within 3 years."
      ],
      why: "The investment that pays back exactly at the target equals the cumulative cash inflow up to the target date.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-13", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a criticism of the payback method?",
      options: [
        "It ignores cash flows after the payback period",
        "The target payback period is set by judgement",
        "It is based on accounting profits rather than cash",
        "Simple payback ignores the time value of money"
      ],
      answer: 2,
      wrong: { 0: "This is a key criticism: a project's later cash flows are ignored.", 1: "This is a criticism: there is no objective basis for the target.", 3: "This is a criticism: $1 in year 3 counts the same as $1 in year 1." },
      why: "Payback uses cash flows, not profit, so this is not one of its faults. ARR is the method based on accounting profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-14", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Yvonne at Castelvo Co works out a payback period of 2.4 years for a project. A colleague says the figure relies on an assumption about the third year's cash inflow. Which assumption?",
      options: [
        "That it is received at the end of the year",
        "That it is received evenly through the year",
        "That it is discounted at the cost of capital",
        "That it is received at the start of the year"
      ],
      answer: 1,
      wrong: { 0: "If cash came only at the year end, payback would be a full 3 years.", 2: "Simple payback does not discount cash flows.", 3: "If cash came at the start, payback would be exactly 2 years." },
      why: "The fraction of a year (0.4) is found by assuming cash arrives evenly during the year, so 40% of it has arrived by the payback point.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-15", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "Because it favours projects that return their outlay quickly, payback is best seen as a measure of ________ rather than of profitability. Which word correctly completes this sentence?",
      options: ["efficiency", "value", "liquidity", "growth"],
      answer: 2,
      wrong: { 0: "Efficiency is about using resources well, not about how soon cash returns.", 1: "Value, the gain in wealth, is measured by NPV.", 3: "Payback says nothing about growth in sales or earnings." },
      why: "Payback shows how soon cash comes back, which matters to a company short of cash and shortens its exposure to risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-01", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Nethrivo Co may buy a machine for $200,000 with a scrap value of $40,000 at the end of its 4-year life. Cash inflows before depreciation are shown below. Depreciation is straight-line. What is the accounting rate of return on average investment? Give your answer as a percentage, to one decimal place.",
      table: { caption: "Nethrivo Co: cash inflows", head: ["Year", "Cash inflow ($)"], rows: [["1", "70,000"], ["2", "80,000"], ["3", "90,000"], ["4", "60,000"]] },
      answer: { value: 29.2, dp: 1, unit: "%" },
      steps: [
        "Total cash inflows = $300,000; total depreciation = $200,000 - $40,000 = $160,000.",
        "Average annual profit = ($300,000 - $160,000) ÷ 4 = $35,000.",
        "Average investment = ($200,000 + $40,000) ÷ 2 = $120,000.",
        "ARR = $35,000 ÷ $120,000 x 100 = 29.2%."
      ],
      why: "ARR uses average accounting profit, after depreciation, over the capital tied up on average, which includes the scrap value.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-02", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Ellzanor Co's project costs $150,000, lasts 5 years with no scrap value, and brings in cash of $45,000 a year before straight-line depreciation. What is the project's accounting rate of return on average investment?",
      options: ["20%", "30%", "10%", "60%"],
      answer: 0,
      wrong: { 1: "This divides the cash inflow by the initial investment; ARR uses profit after depreciation.", 2: "This divides profit by the initial investment of $150,000, not the average investment.", 3: "This divides the cash inflow, not the profit, by the average investment." },
      why: "Depreciation = $30,000 a year, so profit = $15,000. Average investment = ($150,000 + 0) ÷ 2 = $75,000. ARR = $15,000 ÷ $75,000 = 20%.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-03", o: "d1c", type: "num", marks: 2, diff: 3,
      stem: "Drumvessa Co's project needs equipment costing $300,000 with a scrap value of $60,000 after 4 years, and working capital of $40,000 for its whole life. Total cash inflows before depreciation over the 4 years are $400,000. What is the accounting rate of return on average investment? Give your answer as a percentage, to one decimal place.",
      answer: { value: 18.2, dp: 1, unit: "%" },
      steps: [
        "Total depreciation = $300,000 - $60,000 = $240,000; total profit = $400,000 - $240,000 = $160,000.",
        "Average annual profit = $160,000 ÷ 4 = $40,000.",
        "Average investment = ($300,000 + $60,000) ÷ 2 + $40,000 = $220,000.",
        "ARR = $40,000 ÷ $220,000 x 100 = 18.2%."
      ],
      why: "Working capital is tied up for the whole life, so it is added in full to the average investment in the equipment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-04", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Kimbrava Co requires an accounting rate of return of 15% on average investment. A proposed asset costs $240,000 and will have a scrap value of $20,000. What average annual profit must the asset earn to meet the target? Give your answer to the nearest $.",
      answer: { value: 19500, dp: 0, unit: "$" },
      steps: [
        "Average investment = ($240,000 + $20,000) ÷ 2 = $130,000.",
        "Profit needed = 15% x $130,000 = $19,500 a year."
      ],
      why: "Rearranging ARR = profit ÷ average investment gives profit = target ARR x average investment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-05", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "Harrovia Co's target accounting rate of return is its current return on capital employed of 16%. A project has an ARR of 19%. On this method alone, what should Harrovia do?",
      options: [
        "Reject it, as ARR ignores cash",
        "Accept it only if its payback is under 3 years",
        "Reject it, as 19% exceeds the target",
        "Accept it, as its ARR is above the target"
      ],
      answer: 3,
      wrong: { 0: "That is a weakness of the method, not its decision rule.", 1: "The question asks for the ARR decision alone; no payback target is given.", 2: "A return above the target is the condition for acceptance." },
      why: "Under ARR a project is accepted if its return exceeds the target, here the company's existing ROCE, so it should improve reported returns.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-06", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are weaknesses of the accounting rate of return?",
      options: [
        "It ignores the timing of profits within the project's life",
        "It cannot be compared with a target return",
        "It ignores all profits after the first year",
        "Its result depends on accounting policies such as depreciation",
        "It is expressed as an amount in $ rather than a percentage"
      ],
      answer: [0, 3],
      wrong: { 1: "ARR is compared with a target, often the company's ROCE.", 2: "ARR averages profit over the whole life.", 4: "ARR is a percentage, which is one of its attractions." },
      why: "Averaging profits treats an early profit like a late one, so the time value of money is ignored; and profit depends on accounting choices, unlike cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-07", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the accounting rate of return true or false?",
      rows: [
        "ARR is based on cash flows, like NPV.",
        "Working capital is included in full in the average investment.",
        "A project with a higher ARR always has a higher NPV.",
        "ARR can be calculated on initial or on average investment."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "ARR uses accounting profit, not cash, and ignores the time value of money, so it can rank projects differently from NPV. Both bases of investment are used; working capital is tied up for the whole life.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-08", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about the accounting rate of return. (1) For a project whose scrap value is below its cost, ARR on initial investment is lower than ARR on average investment. (2) ARR uses the profits of every year of a project's life. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: ARR averages profit over the whole life.", 1: "Statement 1 is also correct: average investment is smaller than the initial cost.", 3: "Both statements are correct." },
      why: "When scrap is below cost, (cost + scrap) ÷ 2 is less than cost, so dividing by it gives a higher ARR. ARR averages all years' profits, unlike payback.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-09", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Imogen at Westrilla Co finds that Project P has an ARR of 22% and Project Q an ARR of 18%, but at the cost of capital Q has the higher NPV. The two cost the same and last 5 years. What best explains the difference?",
      options: [
        "Q's profits come later in its life than P's",
        "Q's cash flows come earlier in its life than P's",
        "P's ARR includes the time value of money",
        "P has been depreciated more slowly than Q"
      ],
      answer: 1,
      wrong: { 0: "Later returns would lower Q's NPV relative to P, not raise it.", 2: "ARR ignores the time value of money; that is why it can disagree with NPV.", 3: "Depreciation policy changes profit timing in each year but not total profit over the life, so it does not explain the gap in average returns." },
      why: "ARR averages profit and ignores timing. If Q's cash arrives early, discounting reduces it less, so Q can have the higher NPV with the lower ARR.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-10", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "A machine costs $90,000 and will have a scrap value of $10,000 at the end of its life. What is the average investment used in its accounting rate of return?",
      options: ["$40,000", "$45,000", "$100,000", "$50,000"],
      answer: 3,
      wrong: { 0: "This subtracts the scrap value: (cost - scrap) ÷ 2 is average depreciation, not investment.", 1: "This halves the cost and ignores the scrap value.", 2: "This adds cost and scrap but does not halve them." },
      why: "Average investment = (initial cost + scrap value) ÷ 2 = ($90,000 + $10,000) ÷ 2 = $50,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-11", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Barnovex Co measures accounting rate of return on initial investment. A project costs $160,000, has no scrap value, lasts 4 years and brings in total cash of $260,000 before straight-line depreciation. What is its ARR? Give your answer as a percentage, to one decimal place.",
      answer: { value: 15.6, dp: 1, unit: "%" },
      steps: [
        "Total profit = $260,000 - $160,000 of depreciation = $100,000.",
        "Average annual profit = $100,000 ÷ 4 = $25,000.",
        "ARR = $25,000 ÷ $160,000 x 100 = 15.6%."
      ],
      why: "On the initial investment basis, average annual profit is divided by the full cost of the investment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-12", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Dexalune Co is told that a change from straight-line to reducing-balance depreciation would change a project's accounting rate of return. ARR is measured as average annual profit over average investment. What is the effect of the change?",
      options: [
        "ARR falls, because early profits are lower",
        "ARR is unchanged, because total profit over the life is the same",
        "ARR rises, because the average investment is smaller",
        "ARR falls, because the scrap value is lower"
      ],
      answer: 1,
      wrong: { 0: "Early profits fall but later ones rise by the same total, and the average ignores timing.", 2: "Average investment depends on cost and scrap value, which do not change.", 3: "The depreciation method does not change the scrap value." },
      why: "Total depreciation is cost less scrap whatever the method, so total and average profit are unchanged; only the pattern of yearly profits moves.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-13", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "When applied to a single project, the accounting rate of return is also known as the ________. Which words correctly complete this sentence?",
      options: ["internal rate of return", "profitability index", "return on capital employed", "earnings yield"],
      answer: 2,
      wrong: { 0: "The IRR is a discounted cash flow measure, the rate at which NPV is zero.", 1: "The profitability index compares present values with the outlay.", 3: "Earnings yield relates a share's earnings to its price." },
      why: "ARR applies the ROCE idea, profit over capital employed, to a single project, which is why it is often compared with the company's ROCE.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-14", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage of the accounting rate of return?",
      options: [
        "Managers understand a percentage return",
        "It uses profits over the whole project life",
        "It can be compared with the company's ROCE",
        "It allows for the time value of money"
      ],
      answer: 3,
      wrong: { 0: "A percentage is familiar, which is an advantage of ARR.", 1: "Unlike payback, ARR counts every year's profit.", 2: "Being on the same basis as ROCE is an advantage." },
      why: "ARR averages accounting profits without discounting, so it ignores the time value of money; that is a weakness, not an advantage.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-15", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Match each feature to the appraisal method or methods it describes.",
      rows: [
        "Uses accounting profit after depreciation",
        "Ignores the time value of money",
        "Ignores cash flows after a cut-off point",
        "Gives a percentage comparable with ROCE"
      ],
      cols: ["Payback", "ARR", "Both"],
      answer: [1, 2, 0, 1],
      why: "ARR uses profit and gives a ROCE-style percentage; payback stops counting once the outlay is recovered; neither discounts cash flows, so both ignore the time value of money.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-01", o: "d1d", type: "num", marks: 2, diff: 1,
      stem: "Farrovane Co's cost of capital is 10%. What is the net present value of the project below? Use these discount factors at 10%: year 1 0.909, year 2 0.826, year 3 0.751, year 4 0.683. Give your answer to the nearest $.",
      table: { caption: "Farrovane Co: project cash flows", head: ["Year", "Cash flow ($)"], rows: [["0", "(150,000)"], ["1", "50,000"], ["2", "60,000"], ["3", "55,000"], ["4", "30,000"]] },
      answer: { value: 6805, dp: 0, unit: "$" },
      steps: [
        "Discount factors at 10%: 0.909, 0.826, 0.751, 0.683.",
        "Present values: $45,450 + $49,560 + $41,305 + $20,490 = $156,805.",
        "NPV = $156,805 - $150,000 = $6,805."
      ],
      why: "Each cash flow is multiplied by the discount factor for its year; the outlay at time 0 has a factor of 1.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-02", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "Larchiva Co can spend $200,000 now on a system that will save $55,000 of cash a year for 6 years. Its cost of capital is 12%, and the 6-year annuity factor at 12% is 4.111. What is the system's net present value? Give your answer to the nearest $.",
      answer: { value: 26105, dp: 0, unit: "$" },
      steps: [
        "The 6-year annuity factor at 12% is 4.111.",
        "Present value of savings = $55,000 x 4.111 = $226,105.",
        "NPV = $226,105 - $200,000 = $26,105."
      ],
      why: "A constant annual cash flow from year 1 is valued with the annuity factor for the number of years.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-03", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "A contract will pay Strathveno Co $20,000 a year at the end of years 3 to 7 inclusive. At a cost of capital of 10%, what is the present value of the receipts?",
      options: ["$62,640", "$75,820", "$47,620", "$97,360"],
      answer: 0,
      wrong: { 1: "This uses the 5-year annuity factor (3.791), as if the receipts began in year 1.", 2: "This takes away the 3-year factor; the first receipt is in year 3, so take away the 2-year factor.", 3: "This uses the 7-year factor, as if there were receipts in years 1 and 2." },
      why: "Present value = $20,000 x (7-year factor 4.868 - 2-year factor 1.736) = $20,000 x 3.132 = $62,640.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-04", o: "d1d", type: "num", marks: 2, diff: 3,
      stem: "Ormzavel Co will receive $15,000 a year for ever, with the first receipt at the end of year 4. Its cost of capital is 8%, and the 3-year discount factor at 8% is 0.794. What is the present value of the receipts today? Give your answer to the nearest $.",
      answer: { value: 148875, dp: 0, unit: "$" },
      steps: [
        "A perpetuity starting in year 4 is worth $15,000 ÷ 0.08 = $187,500 at time 3.",
        "Discount back 3 years with the 8% factor of 0.794.",
        "Present value = $187,500 x 0.794 = $148,875."
      ],
      why: "Cash flow ÷ r values a perpetuity one year before its first cash flow, so a perpetuity from year 4 must be discounted from time 3.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-05", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "A licence will pay Quarvenda Co $10,000 at the end of next year, rising by 3% a year for ever after. Quarvenda's cost of capital is 9%. What is the present value of the licence income? Give your answer to the nearest $.",
      answer: { value: 166667, dp: 0, unit: "$" },
      steps: [
        "A growing perpetuity from year 1 is worth cash flow in year 1 ÷ (r - g).",
        "Present value = $10,000 ÷ (0.09 - 0.03) = $10,000 ÷ 0.06 = $166,667."
      ],
      why: "The growing perpetuity formula uses the first year's cash flow and the gap between the discount rate and the growth rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-06", o: "d1d", type: "mc", marks: 2, diff: 3,
      stem: "Bellazar Co must make five annual payments of $10,000 for a lease, the first one now. At a cost of capital of 10%, what is the present value of the payments?",
      options: ["$37,910", "$31,700", "$41,700", "$47,910"],
      answer: 2,
      wrong: { 0: "This treats all five payments as arising at the ends of years 1 to 5.", 1: "This values only the four later payments and leaves out the one made now.", 3: "This adds a payment now to the 5-year factor, counting six payments." },
      why: "One payment at time 0 plus four at times 1 to 4: $10,000 x (1 + 3.170) = $41,700.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-07", o: "d1d", type: "mc", marks: 2, diff: 1,
      stem: "Tobias, a director of Pyevora Co, asks what a project's net present value of $35,000 means. Which answer is correct?",
      options: [
        "The project will make a total accounting profit of $35,000",
        "The project's cash inflows exceed its outlay by $35,000 in total, undiscounted",
        "The project should add about $35,000 to shareholders' wealth today",
        "The project's cash flows grow by $35,000 a year"
      ],
      answer: 2,
      wrong: { 0: "NPV is built from cash flows, not accounting profit.", 1: "That is the undiscounted surplus; NPV discounts each flow first.", 3: "NPV is a single total of present values, not a yearly change." },
      why: "NPV is the surplus of the present value of inflows over outflows after the required return has been earned: the gain in wealth today.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-08", o: "d1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are standard assumptions in a net present value calculation?",
      options: [
        "Cash flows during a year arise at the end of that year",
        "Cash released is reinvested at the project's IRR",
        "Depreciation is included as a cash outflow",
        "The initial investment is made at time 0, now",
        "Interest on any loan is deducted from the cash flows"
      ],
      answer: [0, 3],
      wrong: { 1: "NPV assumes reinvestment at the cost of capital; reinvestment at the IRR is the IRR method's assumption.", 2: "Depreciation is not cash; the asset's cost and scrap value are used instead.", 4: "The cost of finance is in the discount rate, so interest is left out." },
      why: "NPV uses year-end timing for cash flows during a year, and treats the outlay as made now, with a discount factor of 1.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-09", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about net present value true or false?",
      rows: [
        "A higher cost of capital lowers the NPV of a conventional project.",
        "NPV can allow for a project's risk by including a risk premium in the discount rate.",
        "A project with a negative NPV makes an accounting loss.",
        "A payment at the start of year 3 is discounted as if made at time 2."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "A higher rate shrinks the present value of later inflows. The rate carries a premium for risk. A negative NPV means the return is below the cost of capital, not necessarily a loss. The start of year 3 is the end of year 2.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-10", o: "d1d", type: "num", marks: 2, diff: 3,
      stem: "Hytherion Co's project needs equipment of $80,000 and working capital of $10,000 at time 0. It brings in $30,000 a year for 4 years; the equipment is then sold for $8,000 and the working capital is released. The cost of capital is 12%. Use the 4-year annuity factor at 12% of 3.037 and the year-4 discount factor of 0.636. What is the project's NPV? Give your answer to the nearest $.",
      answer: { value: 12558, dp: 0, unit: "$" },
      steps: [
        "Present value of inflows = $30,000 x 3.037 (4-year annuity factor at 12%) = $91,110.",
        "Year 4 scrap and working capital = $8,000 + $10,000 = $18,000 x 0.636 = $11,448.",
        "NPV = $91,110 + $11,448 - $90,000 = $12,558."
      ],
      why: "Working capital is an outflow at the start and an inflow when released; the scrap value is an inflow at the end of the life.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-11", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a strength of the net present value method?",
      options: [
        "It allows for the time value of money",
        "It measures the change in shareholder wealth",
        "It takes account of all relevant cash flows",
        "It gives a percentage return that is easy to explain"
      ],
      answer: 3,
      wrong: { 0: "Discounting allows for the time value of money, a strength of NPV.", 1: "NPV measures the gain in wealth, its main strength.", 2: "NPV counts every cash flow over the life, unlike payback." },
      why: "NPV gives an absolute amount in $, which some managers find harder to grasp than a percentage; a percentage is a feature of IRR and ARR.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-12", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about net present value. (1) NPV measures the change in shareholder wealth in today's money. (2) A project with a higher NPV always has a shorter payback period. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a project with large late cash flows can have a high NPV and a long payback.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: it is the main strength of NPV." },
      why: "NPV is the present value of the surplus over the required return. Payback ignores cash after the payback point, so the two need not agree.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-13", o: "d1d", type: "mc", marks: 2, diff: 1,
      stem: "Invelora Co will receive $50,000 at the end of year 6. At a cost of capital of 9%, what is the present value of the receipt?",
      options: ["$29,800", "$27,350", "$32,500", "$32,468"],
      answer: 0,
      wrong: { 1: "This uses the 7-year factor (0.547), one year too many.", 2: "This uses the 5-year factor (0.650), one year too few.", 3: "This discounts with simple interest, $50,000 ÷ 1.54, instead of compound discounting." },
      why: "Present value = $50,000 x 0.596, the 6-year discount factor at 9%, = $29,800.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-14", o: "d1d", type: "mc", marks: 2, diff: 1,
      stem: "The net present value of a project is the present value of its cash inflows ________. Which words correctly complete this sentence?",
      options: [
        "less the present value of its cash outflows",
        "less its initial investment, undiscounted",
        "divided by the present value of its outflows",
        "less its depreciation over the life"
      ],
      answer: 0,
      wrong: { 1: "Later outflows must be discounted too; only the time 0 outlay needs no discounting.", 2: "Dividing gives a profitability index, not NPV.", 3: "Depreciation is not a cash flow." },
      why: "NPV nets the present values of all inflows and all outflows, at whatever time they arise.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-15", o: "d1d", type: "num", marks: 2, diff: 3,
      stem: "Ferrivale Co may invest $150,000 now in a project lasting 5 years. Its cost of capital is 10%, and the 5-year annuity factor at 10% is 3.791. What constant annual cash inflow, received at the end of each year, would give the project an NPV of exactly zero? Give your answer to the nearest $.",
      answer: { value: 39567, dp: 0, unit: "$" },
      steps: [
        "At NPV zero, annual inflow x 5-year annuity factor = outlay.",
        "The 5-year annuity factor at 10% is 3.791.",
        "Annual inflow = $150,000 ÷ 3.791 = $39,567."
      ],
      why: "Dividing a present value by the annuity factor gives the equal annual amount with that present value.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-01", o: "d1e", type: "num", marks: 2, diff: 2,
      stem: "Glenravia Co has worked out the NPV of a project at two discount rates, shown below. Using linear interpolation, what is the project's internal rate of return? Give your answer as a percentage, to one decimal place.",
      table: { caption: "Glenravia Co: project NPV", head: ["Discount rate", "NPV ($)"], rows: [["10%", "18,400"], ["15%", "(6,200)"]] },
      answer: { value: 13.7, dp: 1, unit: "%" },
      steps: [
        "IRR ≈ 10% + 18,400 ÷ (18,400 + 6,200) x (15% - 10%).",
        "= 10% + 0.748 x 5% = 10% + 3.74% = 13.7%."
      ],
      why: "IRR ≈ a + NPVa ÷ (NPVa - NPVb) x (b - a). With NPVb negative, the bottom line adds the two sizes together.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-02", o: "d1e", type: "num", marks: 2, diff: 3,
      stem: "Ambrevix Co's project has an NPV of $12,000 at 8% and $4,500 at 12%. Estimating by linear extrapolation from these two figures, what is its internal rate of return? Give your answer as a percentage, to one decimal place.",
      answer: { value: 14.4, dp: 1, unit: "%" },
      steps: [
        "NPV falls by $12,000 - $4,500 = $7,500 for a 4-point rise in the rate.",
        "IRR ≈ 8% + 12,000 ÷ (12,000 - 4,500) x (12% - 8%).",
        "= 8% + 1.6 x 4% = 14.4%."
      ],
      why: "The interpolation formula also works when both NPVs are positive: the line through the two points is extended to where NPV is zero.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-03", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Crossolin Co can spend $180,000 now to save $50,000 a year for 5 years. Using the annuity table, what is the project's internal rate of return, approximately?",
      options: ["4%", "17%", "28%", "12%"],
      answer: 3,
      wrong: { 0: "This reads the factor of 3.6 from the 4-year row instead of the 5-year row.", 1: "This reads the factor of 3.6 from the 6-year row instead of the 5-year row.", 2: "This divides the annual saving by the outlay, a simple return that ignores the time value of money." },
      why: "At the IRR, annuity factor = $180,000 ÷ $50,000 = 3.6. In the 5-year row, 12% gives 3.605, so the IRR is about 12%.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-04", o: "d1e", type: "num", marks: 2, diff: 2,
      stem: "Melvarka Co can buy a building for $400,000 that will earn net rent of $36,000 a year for ever, from the end of year 1. What is the investment's internal rate of return? Give your answer as a percentage, to one decimal place.",
      answer: { value: 9, dp: 1, unit: "%" },
      steps: [
        "For a perpetuity, present value = annual cash flow ÷ r.",
        "At the IRR, $400,000 = $36,000 ÷ r, so r = $36,000 ÷ $400,000 = 9.0%."
      ],
      why: "The IRR of a level perpetuity is the annual cash flow divided by the outlay.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-05", o: "d1e", type: "num", marks: 2, diff: 3,
      stem: "Swinzara Co's project costs $50,000 now and brings in $32,000 at the end of each of the next 2 years. Using NPVs worked at 15% and 20% with the annuity table, what is the project's internal rate of return by linear interpolation? Give your answer as a percentage, to one decimal place.",
      answer: { value: 18.2, dp: 1, unit: "%" },
      steps: [
        "NPV at 15% = $32,000 x 1.626 - $50,000 = $2,032.",
        "NPV at 20% = $32,000 x 1.528 - $50,000 = -$1,104.",
        "IRR ≈ 15% + 2,032 ÷ (2,032 + 1,104) x 5% = 15% + 3.24% = 18.2%."
      ],
      why: "Interpolating between a positive and a negative NPV gives an estimate of the rate at which NPV is zero.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-06", o: "d1e", type: "mc", marks: 2, diff: 1,
      stem: "Dalgovia Co's cost of capital is 11%. A conventional project has an IRR of 9%. What does this tell Dalgovia?",
      options: [
        "The project has a positive NPV at 11%",
        "The project should be accepted",
        "The project's NPV at 11% is negative",
        "The project pays back within 9 years"
      ],
      answer: 2,
      wrong: { 0: "NPV is zero at 9% and falls as the rate rises, so it is negative at 11%.", 1: "An IRR below the cost of capital means the project is rejected.", 3: "The IRR is a rate of return, not a time." },
      why: "For a conventional project, NPV falls as the discount rate rises. An IRR below the cost of capital means NPV at the cost of capital is negative.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-07", o: "d1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are weaknesses of the internal rate of return method?",
      options: [
        "It ignores the time value of money",
        "It ignores the size of the investment",
        "It ignores cash flows after the payback point",
        "Non-conventional cash flows can give more than one IRR",
        "It cannot be compared with the cost of capital"
      ],
      answer: [1, 3],
      wrong: { 0: "IRR is a discounted cash flow method, so it allows for the time value of money.", 2: "IRR uses every cash flow over the project's life.", 4: "Comparing IRR with the cost of capital is the decision rule." },
      why: "IRR is a relative measure: a small project can have a higher IRR than a large one that adds more wealth. Cash flows that change sign more than once can give several IRRs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-08", o: "d1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the internal rate of return true or false?",
      rows: [
        "At the IRR, the present value of inflows equals the present value of outflows.",
        "Linear interpolation gives the exact IRR.",
        "The IRR of a project depends on the company's cost of capital.",
        "A conventional project with an IRR above the cost of capital has a positive NPV."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "The IRR is the rate that makes NPV zero, set only by the project's own cash flows. Interpolation is an estimate because the NPV profile is curved. Above-cost-of-capital IRR means a positive NPV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-09", o: "d1e", type: "mc", marks: 2, diff: 3,
      stem: "Rannevo Co's quarry costs $2m to open, earns net cash inflows for 8 years, and then needs $3m of restoration work in year 9. What problem might the IRR method have with this project?",
      options: [
        "It may have more than one IRR",
        "It cannot allow for the time value of money",
        "Its IRR will always equal the cost of capital",
        "Its IRR cannot be found by interpolation"
      ],
      answer: 0,
      wrong: { 1: "IRR discounts every cash flow, the restoration outflow included.", 2: "There is no reason for the IRR to equal the cost of capital.", 3: "Interpolation can still be used; the difficulty is that there may be several answers." },
      why: "Cash flows that change sign more than once (outflow, inflows, outflow) can make the NPV profile cross zero twice, giving two IRRs, so the IRR rule is unreliable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-10", o: "d1e", type: "mc", marks: 2, diff: 3,
      stem: "Owen at Hawzentra Co estimates a project's IRR by linear interpolation between NPVs at 10% and 20%, and gets 16.8%. Why is this only an estimate?",
      options: [
        "The NPVs at 10% and 20% are rounded",
        "The NPV profile is a curve, not a straight line",
        "The IRR changes when the cost of capital changes",
        "Interpolation ignores the outlay at time 0"
      ],
      answer: 1,
      wrong: { 0: "Rounding has only a small effect; the method itself assumes a straight line.", 2: "The IRR depends only on the project's cash flows.", 3: "The outlay is included in both NPVs." },
      why: "NPV falls with the discount rate along a curve. A straight line between two points crosses zero at a slightly different rate, so using rates closer together, or closer to the IRR, gives a better estimate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-11", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the internal rate of return. (1) The IRR is the discount rate at which a project's NPV is zero. (2) The IRR method assumes that cash released by the project is reinvested at the IRR. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: it is the reinvestment assumption built into the IRR.", 1: "Statement 1 is also correct: it is the definition of the IRR.", 3: "Both statements are correct." },
      why: "The IRR is defined as the rate giving an NPV of zero, and it implicitly assumes cash released is reinvested at that same rate, which may be unrealistic if the IRR is high.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-12", o: "d1e", type: "num", marks: 2, diff: 2,
      stem: "Kentavra Co's project costs $60,000 now and brings in $25,000 a year for 3 years. Using NPVs worked at 10% and 15%, what is its internal rate of return by linear interpolation? Give your answer as a percentage, to one decimal place.",
      answer: { value: 12.1, dp: 1, unit: "%" },
      steps: [
        "NPV at 10% = $25,000 x 2.487 - $60,000 = $2,175.",
        "NPV at 15% = $25,000 x 2.283 - $60,000 = -$2,925.",
        "IRR ≈ 10% + 2,175 ÷ (2,175 + 2,925) x 5% = 10% + 2.13% = 12.1%."
      ],
      why: "Worked NPVs either side of zero bracket the IRR, and interpolation estimates where NPV crosses zero.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-13", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "A project at Vimberra Co has an NPV of $5,000 at 10% and -$3,000 at 14%. Using linear interpolation, what is its internal rate of return?",
      options: ["20.0%", "12.5%", "11.5%", "15.5%"],
      answer: 1,
      wrong: { 0: "This divides by 5,000 - 3,000 instead of 5,000 + 3,000, mishandling the negative NPV.", 2: "This uses the negative NPV's size, 3,000, on the top line in place of the positive NPV.", 3: "This adds a fraction to the higher rate, moving away from the IRR." },
      why: "IRR ≈ 10% + 5,000 ÷ (5,000 + 3,000) x 4% = 10% + 2.5% = 12.5%.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-14", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Bassavine Co's cost of capital is 11%. A project has an IRR of 16%. Which statement is correct?",
      options: [
        "The cost of capital could rise by about 5 points before NPV turned negative",
        "The project's NPV at 11% is $16 for every $100 invested",
        "The project will pay back in under 6 years",
        "The project's ARR is 16%"
      ],
      answer: 0,
      wrong: { 1: "The IRR is a rate of return, not NPV per $ invested.", 2: "IRR says nothing directly about payback.", 3: "ARR uses accounting profit and differs from the IRR." },
      why: "NPV is zero at the IRR, so the cost of capital could rise from 11% to about 16% before the project stopped adding value: a margin of safety in the discount rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-15", o: "d1e", type: "mc", marks: 2, diff: 1,
      stem: "Unlike net present value, the internal rate of return is a ________ measure of a project's return, which ignores its size. Which word correctly completes this sentence?",
      options: ["undiscounted", "absolute", "accounting", "relative"],
      answer: 3,
      wrong: { 0: "IRR is found by discounting.", 1: "An absolute measure in $ is NPV.", 2: "IRR uses cash flows, not accounting profit." },
      why: "IRR is a percentage, so it compares returns relative to the outlay; NPV is an absolute amount that grows with the size of the project.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-01", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Grisvola Co can use a site for one of two projects. Its cost of capital is 10%. Project X has an NPV of $40,000 and an IRR of 18%; Project Y has an NPV of $55,000 and an IRR of 15%. Which should Grisvola choose, and why?",
      options: [
        "X, because its IRR is higher",
        "Y, because it adds more to shareholder wealth",
        "X, because its IRR is further above the cost of capital",
        "Either, because both are acceptable"
      ],
      answer: 1,
      wrong: { 0: "IRR ignores the size of the projects; the higher IRR need not add the most value.", 2: "The margin over the cost of capital is still a relative measure, not a gain in wealth.", 3: "The projects are mutually exclusive, so Grisvola must choose the better one." },
      why: "For mutually exclusive projects, choose the higher NPV. Y adds $15,000 more to shareholder wealth, although X earns the higher percentage return.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-02", o: "d1f", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are reasons why discounted cash flow methods are better than payback and the accounting rate of return?",
      options: [
        "They allow for the time value of money",
        "They are simpler to calculate",
        "They are based on accounting profit",
        "They take account of cash flows over the whole life",
        "They do not need a cost of capital"
      ],
      answer: [0, 3],
      wrong: { 1: "DCF methods need more work than payback, not less.", 2: "DCF methods use cash flows; ARR is the one based on profit.", 4: "NPV needs a cost of capital to discount at, and IRR needs one to compare with." },
      why: "Discounting values later cash flows at less than early ones, and DCF counts every cash flow, unlike payback, which stops at the payback point.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-03", o: "d1f", type: "match", marks: 2, diff: 2,
      stem: "Match each feature to the method it describes.",
      rows: [
        "Gives the increase in wealth as an amount in $",
        "May give more than one answer for one project",
        "Copes easily with a discount rate that changes over the life",
        "Is a percentage that compares directly with a hurdle rate"
      ],
      cols: ["NPV", "IRR"],
      answer: [0, 1, 0, 1],
      why: "NPV is an absolute measure and can use a different rate each year. IRR is a single percentage, which is easy to compare but can have several values for non-conventional cash flows.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-04", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about NPV and IRR. (1) For a single project with conventional cash flows, the two methods give the same accept or reject decision. (2) For mutually exclusive projects, the two methods always rank the projects in the same order. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: differences in size or timing can make the rankings differ.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a positive NPV goes with an IRR above the cost of capital." },
      why: "Alone, a conventional project with a positive NPV always has an IRR above the cost of capital. Ranking rival projects is where the methods can disagree.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-05", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Thirlova Co expects its cost of capital to be 9% for the next 3 years and 12% after that, because of planned borrowing. Which appraisal method handles this most easily?",
      options: [
        "Payback, which ignores the cost of capital",
        "IRR, compared with the average of 9% and 12%",
        "NPV, using a different discount rate for each period",
        "ARR, compared with the company's ROCE"
      ],
      answer: 2,
      wrong: { 0: "Ignoring the cost of capital does not deal with the change; it leaves it out.", 1: "An average rate is a rough fix; one IRR cannot be compared with two rates properly.", 3: "ARR does not use the cost of capital at all." },
      why: "NPV can discount each year's cash flow at the rate for that period. A single IRR can only be compared with a single hurdle rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-06", o: "d1f", type: "mc", marks: 2, diff: 3,
      stem: "A project has an IRR of 28% and Watendra Co's cost of capital is 10%. Why might the IRR overstate how attractive the project is?",
      options: [
        "It assumes cash released is reinvested at 28%",
        "It assumes cash released is reinvested at 10%",
        "It ignores cash flows after the payback point",
        "It is based on accounting profit"
      ],
      answer: 0,
      wrong: { 1: "Reinvestment at the cost of capital is NPV's assumption, and is the more realistic one.", 2: "IRR uses all the project's cash flows.", 3: "IRR uses cash flows, not profit." },
      why: "IRR implicitly assumes cash released can be reinvested at the IRR itself. A return of 28% is unlikely to be available, so the true return is lower; NPV assumes reinvestment at the cost of capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-07", o: "d1f", type: "mc", marks: 2, diff: 3,
      stem: "Hartzova Co is comparing a small project with a high IRR and a much larger project with a lower IRR but a higher NPV. Both are acceptable but mutually exclusive. What causes the conflict between the methods?",
      options: [
        "The projects have different lives",
        "The projects differ in the size of their investment",
        "The cost of capital is above both IRRs",
        "The projects have non-conventional cash flows"
      ],
      answer: 1,
      wrong: { 0: "Different lives can cause conflicts, but here the scenario points to the size of investment.", 2: "Both projects are acceptable, so both IRRs are above the cost of capital.", 3: "Nothing suggests the cash flows change sign more than once." },
      why: "IRR is a relative measure, so a small project can earn a high percentage on little money while a large one adds more wealth in total; NPV shows the larger gain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-08", o: "d1f", type: "mc", marks: 2, diff: 1,
      stem: "Why is NPV regarded as theoretically better than IRR for a company that aims to maximise shareholder wealth?",
      options: [
        "It is quicker to calculate",
        "It gives a percentage that is easy to explain",
        "It does not need a cost of capital",
        "It measures the increase in wealth directly"
      ],
      answer: 3,
      wrong: { 0: "Speed is not the reason; both need discounting.", 1: "A percentage is a feature of IRR, not NPV.", 2: "NPV needs a cost of capital to discount at." },
      why: "NPV is the gain in shareholder wealth in today's money, so choosing the highest NPV serves the wealth objective directly.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-09", o: "d1f", type: "mr", marks: 2, diff: 2,
      stem: "Survey evidence suggests managers often prefer IRR to NPV. Which TWO of the following help to explain this?",
      options: [
        "A percentage is easy to compare with a hurdle rate",
        "IRR always picks the project with the higher NPV",
        "IRR can be found before the cost of capital is agreed",
        "IRR copes better with non-conventional cash flows",
        "IRR allows a different discount rate each year"
      ],
      answer: [0, 2],
      wrong: { 1: "IRR can rank rival projects differently from NPV.", 3: "Non-conventional cash flows can give several IRRs, a weakness.", 4: "Changing rates are easier to use with NPV." },
      why: "Managers find a percentage return intuitive, and IRR can be worked out without first fixing the exact cost of capital, which is often uncertain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-10", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a limitation of the net present value method?",
      options: [
        "It ignores the time value of money",
        "It depends on an estimate of the cost of capital",
        "Its result is only as good as the cash flow forecasts",
        "An amount in $ can be harder to explain than a percentage"
      ],
      answer: 0,
      wrong: { 1: "Estimating the cost of capital is hard, and errors change the NPV.", 2: "Forecasting errors pass straight into the NPV.", 3: "Some managers find a $ amount less intuitive than a rate of return." },
      why: "NPV discounts every cash flow, so it allows for the time value of money; that is its strength, not a limitation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-11", o: "d1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about choosing between appraisal methods true or false?",
      rows: [
        "When NPV and IRR conflict over mutually exclusive projects, NPV should be followed.",
        "Payback can usefully be reported beside NPV as a check on liquidity.",
        "IRR is better than NPV when the cost of capital changes over time.",
        "Discounted cash flow methods remove the risk of poor forecasts."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "NPV measures wealth, so it settles conflicts, and payback adds a view of how soon cash returns. NPV handles changing rates more easily, and no method removes forecasting risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-12", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "The board of Langrovia Co says its main financial objective is to maximise shareholder wealth. Which appraisal method best fits that objective?",
      options: ["Payback", "Accounting rate of return", "Net present value", "Internal rate of return"],
      answer: 2,
      wrong: { 0: "Payback measures speed of return, not wealth.", 1: "ARR measures accounting return and ignores the time value of money.", 3: "IRR is a relative measure and can rank projects against the wealth objective." },
      why: "NPV measures the change in shareholder wealth that a project brings, so accepting positive-NPV projects, and the higher NPV among rivals, maximises wealth.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-13", o: "d1f", type: "mc", marks: 2, diff: 3,
      stem: "Projects K and L at Seavanta Co cost the same. Most of K's cash flows come late in its life; L's come early. Their NPV profiles cross at a discount rate of 12%, where both NPVs are positive. Which statement is correct?",
      options: [
        "Below 12%, L has the higher NPV",
        "Above 12%, K has the higher NPV",
        "Below 12%, K has the higher NPV",
        "K has the higher IRR"
      ],
      answer: 2,
      wrong: { 0: "At low rates, late cash flows lose little value, so K, not L, comes out ahead.", 1: "At high rates, late cash flows are discounted heavily, so L comes out ahead.", 3: "L, whose NPV holds up better as rates rise, has the higher IRR." },
      why: "Late cash flows are hit harder by a rise in the rate, so K's NPV profile is steeper. Below the crossover rate K has the higher NPV; above it, L does.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-14", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Martivex Co is short of cash and worried about how far ahead it can forecast. It uses NPV to appraise projects. What would adding payback to its appraisals give it?",
      options: [
        "A better measure of the gain in wealth",
        "An allowance for the time value of money",
        "A way to rank mutually exclusive projects correctly",
        "A view of how soon each project returns cash"
      ],
      answer: 3,
      wrong: { 0: "NPV already measures wealth; payback does not.", 1: "Simple payback ignores the time value of money.", 2: "Ranking rival projects should be done by NPV." },
      why: "Payback shows how quickly the outlay comes back, which helps a company short of cash and reduces reliance on distant, less certain forecasts.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-15", o: "d1f", type: "mc", marks: 2, diff: 1,
      stem: "Where NPV and IRR give different rankings for mutually exclusive projects, the company should choose the project with the higher ________. Which word correctly completes this sentence?",
      options: ["IRR", "NPV", "ARR", "payback"],
      answer: 1,
      wrong: { 0: "IRR ignores size and can rank wrongly.", 2: "ARR ignores the time value of money.", 3: "Payback measures speed, not value." },
      why: "The higher NPV adds more to shareholder wealth, which is the objective financial management assumes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-16", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Rensby Co's project team has forecast that a new product line will earn an operating profit of $180,000 a year for four years. This profit is after charging depreciation of $75,000 a year on a $300,000 machine bought at the start (no scrap value) and a $20,000 a year share of head office costs, which will not change in total if the project goes ahead. Ignore tax and working capital. What is the project's relevant cash flow for each of years 1 to 4?",
      options: ["$180,000", "$255,000", "$200,000", "$275,000"],
      answer: 3,
      wrong: { 0: "This uses the accounting profit, which is after two charges that are not incremental cash flows.", 1: "This adds back depreciation but not the head office share, which is not an extra cost of the project.", 2: "This adds back the head office share but not depreciation, which is not a cash flow." },
      why: "Start from profit and add back the non-cash and non-incremental charges: $180,000 + $75,000 depreciation + $20,000 allocated head office costs = $275,000. The machine's cost is the cash outflow at year 0.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-17", o: "d1a", type: "num", marks: 2, diff: 2,
      stem: "Teague Co's forecast for a five-year project shows a profit of $96,000 a year. This is after depreciation of $40,000 a year on new equipment and after $30,000 a year of amortisation of development costs, which were spent last year and cannot be recovered. All other income and costs in the forecast are cash and arise only if the project goes ahead. Ignoring tax, what is the project's relevant annual cash flow? Give your answer to the nearest $.",
      answer: { value: 166000, dp: 0, unit: "$" },
      steps: [
        "Depreciation is not a cash flow: add back $40,000.",
        "The development costs are sunk, so their amortisation is not a relevant cash flow: add back $30,000.",
        "Relevant cash flow = $96,000 + $40,000 + $30,000 = $166,000 a year."
      ],
      why: "Profit is turned into a relevant cash flow by adding back non-cash charges. Amortisation spreads a sunk cost over the project's life: the cash has already gone, so the decision cannot change it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-18", o: "d1a", type: "mr", marks: 2, diff: 2,
      stem: "Imogen is converting the profit forecast for a new depot into cash flows for an NPV. The forecast charges straight-line depreciation on the depot, interest on the loan that will fund it, a share of the existing finance team's salaries (which will not change), and the depot's own wages and power, all paid in cash. Which TWO adjustments should she make to the forecast profit?",
      options: [
        "Add back the depreciation charge",
        "Deduct the loan repayments as well as the interest",
        "Add back the interest and the share of existing salaries",
        "Add back the depot's wages and power costs"
      ],
      answer: [0, 2],
      wrong: { 1: "Financing flows are left out altogether: the cost of finance is in the discount rate.", 3: "Wages and power are extra cash costs caused by the depot, so they stay in." },
      why: "Depreciation is not cash; interest is a financing cost already in the discount rate; and the existing salaries do not change. Adding back these three charges leaves only the incremental cash flows.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-19", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Vallis Co is appraising a new warehouse. Its analyst has listed the items below from the project file. Should each be included as a cash flow of the project in the NPV?",
      rows: [
        "A $25,000 site survey carried out and paid for last month",
        "Depreciation of the warehouse building at 4% a year",
        "Interest on the bank loan that will pay for the building",
        "A share of the existing head office rent, unchanged in total"
      ],
      cols: ["Yes", "No"],
      answer: [1, 1, 1, 1],
      why: "None is a relevant cash flow. The survey is sunk; depreciation is not cash; interest is a financing cost, allowed for in the discount rate; and the allocated rent does not change. Only future, incremental cash flows go in an NPV.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-16", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Harwell Co is considering a machine costing $500,000 with a four-year life and a scrap value of $60,000. The project's cash inflows before depreciation are expected to total $760,000 over the four years. The company depreciates on a straight-line basis and measures ROCE as average annual accounting profit divided by the average investment. What is the project's ROCE? Give your answer as a percentage to one decimal place.",
      answer: { value: 28.6, dp: 1, unit: "%" },
      steps: [
        "Total depreciation = $500,000 - $60,000 = $440,000.",
        "Average annual profit = ($760,000 - $440,000) ÷ 4 = $80,000.",
        "Average investment = ($500,000 + $60,000) ÷ 2 = $280,000.",
        "ROCE = $80,000 ÷ $280,000 = 28.57%, which is 28.6%."
      ],
      why: "ROCE uses accounting profit, after depreciation, not cash flow. The average investment includes the scrap value: (initial cost + scrap) ÷ 2.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-16", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "In the exam spreadsheet, Ilse lays out a project's cash flows in cells C5 (year 0, the outlay) to G5 (year 4) and types =NPV(10%,C5:G5). The spreadsheet's NPV function treats the first cell in its range as arising one year from now. What should she do to find the project's NPV correctly?",
      options: [
        "Keep the formula: NPV treats C5 as year 0",
        "Divide the result of the formula by 1.10",
        "Apply NPV to D5:G5 only, then add C5 undiscounted",
        "Change the rate in the formula to 9%"
      ],
      answer: 2,
      wrong: { 0: "The function discounts its first cell by one year, so the outlay would be discounted as if paid at year 1.", 1: "Dividing discounts everything by a further year; the error is that every flow is already a year too late.", 3: "Changing the rate does not fix the timing; it gives a different and wrong NPV." },
      why: "A spreadsheet's NPV function discounts the first value in its range by one year. So it is applied to the flows from year 1 onwards, and the year 0 flow, which has a factor of 1, is added outside the function.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d1-01", area: "d", o: ["d1a", "d1b", "d1c"],
      scenario: "Zubrinta Co is considering a new moulding machine costing $240,000, payable now. It would last 4 years and then be sold for $40,000. The production manager's forecast of the machine's profits is below; it charges straight-line depreciation of $50,000 a year and is before interest. Zubrinta would fund the machine with a bank loan at 8% a year. Last month it paid $15,000 for an engineering survey of the factory floor, which found the machine would fit. Zubrinta's cost of capital is 10%. The board requires payback within 3 years and an accounting rate of return of at least 25% on average investment.",
      table: { caption: "Zubrinta Co: forecast profit from the machine", head: ["Year", "Profit after depreciation ($)"], rows: [["1", "40,000"], ["2", "55,000"], ["3", "65,000"], ["4", "30,000"]] },
      items: [
        {
          id: "mtq-d1-01-1", type: "match", marks: 2, diff: 1,
          stem: "Is each of the following a relevant cash flow in appraising the machine?",
          rows: ["The engineering survey", "Depreciation of the machine", "Interest on the bank loan", "The machine's sale proceeds in year 4"],
          cols: ["Relevant", "Not relevant"],
          answer: [1, 1, 1, 0],
          why: "The survey is sunk, depreciation is not cash, and interest is allowed for in the discount rate. The sale proceeds are a future cash inflow caused by the project.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the machine's relevant cash flow in year 4, its sale included? Give your answer to the nearest $.",
          answer: { value: 120000, dp: 0, unit: "$" },
          steps: [
            "Profit of $30,000 is after depreciation of $50,000, which is not a cash flow: $30,000 + $50,000 = $80,000.",
            "Add the sale proceeds of $40,000: $80,000 + $40,000 = $120,000."
          ],
          why: "Adding back depreciation turns the profit forecast into a cash flow, and the sale proceeds are a cash inflow of year 4; the loan interest is not in the forecast and stays out.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-3", type: "num", marks: 2, diff: 2,
          stem: "With depreciation added back, the machine's relevant cash flows are $90,000 in year 1, $105,000 in year 2 and $115,000 in year 3. What is its payback period? Give your answer in years, to one decimal place.",
          answer: { value: 2.4, dp: 1, unit: "years" },
          steps: [
            "Cash flows: $90,000, $105,000 and $115,000 in years 1 to 3.",
            "Cumulative: year 1 -$150,000; year 2 -$45,000; year 3 +$70,000.",
            "Payback = 2 + $45,000 ÷ $115,000 = 2.39, or 2.4 years."
          ],
          why: "Payback works on cash flows, so depreciation is added back to each year's profit before the cumulative total is built up.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-4", type: "num", marks: 2, diff: 2,
          stem: "What is the machine's accounting rate of return on average investment? Give your answer as a percentage, to one decimal place.",
          answer: { value: 33.9, dp: 1, unit: "%" },
          steps: [
            "Average annual profit = ($40,000 + $55,000 + $65,000 + $30,000) ÷ 4 = $47,500.",
            "Average investment = ($240,000 + $40,000) ÷ 2 = $140,000.",
            "ARR = $47,500 ÷ $140,000 x 100 = 33.9%."
          ],
          why: "ARR divides average profit after depreciation by the average capital tied up, which includes half the scrap value.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-5", type: "mc", marks: 2, diff: 3,
          stem: "The machine's relevant cash flows are $90,000 in year 1, $105,000 in year 2 and $115,000 in year 3. What is its discounted payback period at Zubrinta's cost of capital?",
          options: ["2.4 years", "2.6 years", "3.0 years", "2.8 years"],
          answer: 3,
          wrong: { 0: "This is simple payback, with no discounting.", 1: "This divides the discounted amount still unpaid by year 3's undiscounted cash flow; both must be discounted.", 2: "This counts whole years only; the outlay is recovered during year 3." },
          why: "Present values at 10%: $81,810, $86,730, $86,365. Cumulative after year 2: -$71,460. Discounted payback = 2 + $71,460 ÷ $86,365 = 2.8 years.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d1-02", area: "d", o: ["d1d", "d1e", "d1f"],
      scenario: "Marquessin Co has room on its site for only one of two projects. Project North costs $300,000 now and brings in $100,000 a year for 5 years. Project South costs $500,000 now and brings in the cash flows below, with larger inflows later in its life. Marquessin's cost of capital is 10% and its objective is to maximise shareholder wealth. The finance team has also worked out South's NPV at 15% ($27,860) and at 20% (-$42,320). The operations director favours North, saying that 'the higher return always wins'.",
      table: { caption: "Project South: cash flows", head: ["Year", "Cash flow ($)"], rows: [["0", "(500,000)"], ["1", "60,000"], ["2", "120,000"], ["3", "180,000"], ["4", "240,000"], ["5", "260,000"]] },
      items: [
        {
          id: "mtq-d1-02-1", type: "num", marks: 2, diff: 1,
          stem: "Using the 5-year annuity factor at 10% of 3.791, what is the NPV of Project North at 10%? Give your answer to the nearest $.",
          answer: { value: 79100, dp: 0, unit: "$" },
          steps: [
            "The 5-year annuity factor at 10% is 3.791.",
            "NPV = $100,000 x 3.791 - $300,000 = $79,100."
          ],
          why: "A level annual inflow from year 1 is valued with the annuity factor for its life.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-2", type: "num", marks: 2, diff: 2,
          stem: "Using discount factors at 10% of 0.909, 0.826, 0.751, 0.683 and 0.621 for years 1 to 5, what is the NPV of Project South at 10%? Give your answer to the nearest $.",
          answer: { value: 114220, dp: 0, unit: "$" },
          steps: [
            "Present values at 10%: $60,000 x 0.909 = $54,540; $120,000 x 0.826 = $99,120; $180,000 x 0.751 = $135,180; $240,000 x 0.683 = $163,920; $260,000 x 0.621 = $161,460.",
            "Total = $614,220.",
            "NPV = $614,220 - $500,000 = $114,220."
          ],
          why: "Uneven cash flows are discounted one year at a time and added up, with the outlay at time 0 undiscounted.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-3", type: "mc", marks: 2, diff: 2,
          stem: "Using the annuity table, what is the internal rate of return of Project North, approximately?",
          options: ["13%", "20%", "24%", "33%"],
          answer: 1,
          wrong: { 0: "This reads the factor of 3.0 from the 4-year row; North lasts 5 years.", 2: "This reads the factor of 3.0 from the 6-year row; North lasts 5 years.", 3: "This divides the annual inflow by the outlay, ignoring the time value of money." },
          why: "At the IRR, the annuity factor = $300,000 ÷ $100,000 = 3.0. In the 5-year row this lies between 19% (3.058) and 20% (2.991), so the IRR is about 20%.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-4", type: "num", marks: 2, diff: 2,
          stem: "Using the finance team's NPVs at 15% and 20%, what is the internal rate of return of Project South by linear interpolation? Give your answer as a percentage, to one decimal place.",
          answer: { value: 17, dp: 1, unit: "%" },
          steps: [
            "IRR ≈ 15% + 27,860 ÷ (27,860 + 42,320) x (20% - 15%).",
            "= 15% + 0.397 x 5% = 15% + 1.98% = 17.0%."
          ],
          why: "Interpolating between a positive and a negative NPV estimates the rate at which South's NPV is zero.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements about Marquessin's choice are correct?",
          options: [
            "Marquessin should choose South, the project with the higher NPV",
            "Marquessin should choose North, because it has the higher IRR",
            "The conflict arises from differences in the size and timing of the projects",
            "IRR should decide because it assumes reinvestment at the cost of capital",
            "Neither project should go ahead, as their rankings conflict"
          ],
          answer: [0, 2],
          wrong: { 1: "The higher IRR does not mean more wealth; the director's rule is wrong for rival projects.", 3: "IRR assumes reinvestment at the IRR; reinvestment at the cost of capital is NPV's assumption.", 4: "Both projects are acceptable; the conflict only affects which to choose." },
          why: "With mutually exclusive projects, NPV should decide, as it measures the gain in wealth. South is larger and its cash comes later, which lowers its IRR but not its value at 10%.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-d1-01", area: "d", o: ["d1a", "d1d", "d1e", "d1f"],
      scenario: "Okaveli Co makes packaging for food producers. Several customers have asked for trays made from recycled fibre, and the board is considering a new automated line to make them. The line would cost $420,000, payable now, and would run for five years, after which it would be sold for $40,000. The sales director's forecast of revenue from the trays is shown below. Notes: (1) Variable costs, mainly fibre, energy and packing, will be 40% of revenue. (2) The line will need two supervisors and a maintenance contract, which together will cost $60,000 a year in cash. (3) The line will be installed in a warehouse that Okaveli now lets to a logistics firm for $30,000 a year. The lease can be ended without penalty, and the rent would be lost for the five years. (4) The finance department's profit forecast for the line charges straight-line depreciation of $76,000 a year and $20,000 a year as the line's share of head office costs. Head office costs will not change if the line goes ahead. (5) Last year Okaveli paid a consultant $25,000 for a study of the market for recycled trays. (6) The line would be financed with a bank loan at 6% a year, costing $25,200 a year in interest. (7) Okaveli's cost of capital is 10%. Ignore taxation and inflation. Assume all cash flows arise at the end of the year, except the cost of the line. The board normally appraises projects by net present value. However, Wilhelmina, the managing director, says she finds a percentage return easier to understand and wants the line judged by its internal rate of return, compared with the cost of capital. She has asked the finance team to explain how the two methods differ before the board decides.",
      table: { caption: "Okaveli Co: forecast revenue from the new line", head: ["Year", "Revenue ($)"], rows: [["1", "300,000"], ["2", "350,000"], ["3", "400,000"], ["4", "380,000"], ["5", "250,000"]] },
      items: [
        {
          id: "cr-d1-01-1", type: "fill", marks: 6, diff: 2, unit: "$",
          stem: "Complete the net present value calculation for the new line at Okaveli's cost of capital of 10%, using relevant cash flows only and these discount factors: year 1 0.909, year 2 0.826, year 3 0.751, year 4 0.683, year 5 0.621.",
          lines: [
            { t: "Year 0: cost of the line", v: -420000 },
            { t: "Year 1: net cash flow", gap: { value: 90000, dp: 0 } },
            { t: "Year 2: net cash flow", gap: { value: 120000, dp: 0 } },
            { t: "Year 3: net cash flow", gap: { value: 150000, dp: 0 } },
            { t: "Year 4: net cash flow", gap: { value: 138000, dp: 0 } },
            { t: "Year 5: net cash flow, sale of the line included", gap: { value: 100000, dp: 0 } },
            { t: "Net present value at 10%", gap: { value: 29934, dp: 0 }, total: true }
          ],
          steps: [
            "Contribution = 60% of revenue: $180,000, $210,000, $240,000, $228,000, $150,000.",
            "Less fixed cash costs of $60,000 and rent forgone of $30,000 each year: $90,000, $120,000, $150,000, $138,000, $60,000.",
            "Year 5 adds the sale proceeds of $40,000: $100,000.",
            "Depreciation, the head office share, the market study and the interest are left out.",
            "Present values at 10%: $90,000 x 0.909 = $81,810; $120,000 x 0.826 = $99,120; $150,000 x 0.751 = $112,650; $138,000 x 0.683 = $94,254; $100,000 x 0.621 = $62,100; total $449,934.",
            "NPV = $449,934 - $420,000 = $29,934."
          ],
          why: "Relevant cash flows are contribution less the extra fixed cash costs and the rent given up, plus the sale proceeds; discounting them at 10% gives a positive NPV.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d1-01-2", type: "num", marks: 4, diff: 3,
          stem: "Calculate the internal rate of return of the new line by linear interpolation, using net present values worked at 12% and 15%. Give your answer as a percentage, to one decimal place.",
          answer: { value: 12.7, dp: 1, unit: "%" },
          steps: [
            "Relevant cash flows (as for the NPV): year 0 -$420,000; years 1 to 5: $90,000, $120,000, $150,000, $138,000, $100,000.",
            "At 12%: $90,000 x 0.893 + $120,000 x 0.797 + $150,000 x 0.712 + $138,000 x 0.636 + $100,000 x 0.567 = $427,278; NPV = $7,278.",
            "At 15%: $90,000 x 0.870 + $120,000 x 0.756 + $150,000 x 0.658 + $138,000 x 0.572 + $100,000 x 0.497 = $396,356; NPV = -$23,644.",
            "IRR ≈ 12% + 7,278 ÷ (7,278 + 23,644) x 3% = 12% + 0.71% = 12.7%."
          ],
          why: "The IRR lies between the rate giving a positive NPV and the rate giving a negative one; interpolation estimates where NPV is zero.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d1-01-3", type: "write", marks: 4, diff: 1,
          stem: "Explain how notes 3 to 6 have been treated in your appraisal of the new line, and why.",
          guide: [
            { p: "The rent of $30,000 a year is an opportunity cost: it is cash Okaveli gives up only because of the line, so it is deducted each year.", m: 1 },
            { p: "Depreciation of $76,000 a year is left out because it is not a cash flow; the line's cost of $420,000 now and sale proceeds of $40,000 in year 5 are used instead.", m: 1 },
            { p: "The $20,000 share of head office costs is left out because total head office costs do not change: it is an allocation, not an incremental cost.", m: 1 },
            { p: "The market study fee of $25,000 is left out because it was paid last year: it is a sunk cost that the decision cannot change.", m: 1 },
            { p: "The loan interest of $25,200 is left out because the cost of finance is already reflected in the 10% discount rate; deducting it as well would count it twice.", m: 1 },
            { p: "The test applied throughout: only future, incremental cash flows that arise because the line goes ahead are relevant.", m: 1 }
          ],
          model: "Only future, incremental cash flows that arise because the line goes ahead are relevant. The warehouse rent of $30,000 a year is an opportunity cost: Okaveli would lose this income if it used the warehouse for the line, so it is deducted as an outflow in each of the five years. The depreciation of $76,000 a year is not a cash flow. The cash effect of the line's cost is captured by the $420,000 paid now and the $40,000 received on its sale in year 5, so charging depreciation too would count the cost twice. The $20,000 share of head office costs is only an allocation of costs Okaveli pays anyway, as total head office costs will not change, so it is left out. The $25,000 market study was paid last year and is sunk: it is the same whatever the board decides. Finally, the loan interest is excluded because the cost of financing the line is already allowed for by discounting at the 10% cost of capital; deducting the interest as well would charge the project for its finance twice.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d1-01-4", type: "write", marks: 6, diff: 2,
          stem: "Discuss the strengths and weaknesses of internal rate of return compared with net present value as a basis for Okaveli's decision, and advise the board whether to accept the new line. Points made correctly on your own figures from the first two tasks earn the marks, even if those figures are wrong.",
          guide: [
            { p: "The NPV of about $29,900 is positive, so the line adds that much to shareholder wealth at 10%; the IRR of about 12.7% is above the 10% cost of capital, so both methods accept it (credit the learner's own figures).", m: 1 },
            { p: "For a single project with conventional cash flows, NPV and IRR always give the same accept or reject decision, so Wilhelmina's preference does not change this decision.", m: 1 },
            { p: "IRR's strength: a percentage is easy to understand and compare with a hurdle rate, and the gap over 10% shows a margin of safety in the cost of capital (about 2.7 points).", m: 1 },
            { p: "IRR is a relative measure that ignores the size of a project; NPV gives the absolute gain in wealth in $, which fits the objective of maximising shareholder wealth.", m: 1 },
            { p: "With mutually exclusive projects, IRR can rank them wrongly because of differences in size or timing; NPV should then be followed.", m: 1 },
            { p: "IRR assumes cash released is reinvested at the IRR; NPV assumes reinvestment at the cost of capital, which is more realistic.", m: 1 },
            { p: "NPV can cope with a cost of capital that changes over time; non-conventional cash flows can give IRR several values or none.", m: 1 },
            { p: "The IRR found by interpolation is only an estimate, as the NPV profile is a curve; NPV at the cost of capital needs no such approximation.", m: 1 },
            { p: "The margin is modest: the NPV is about 7% of the outlay, so small errors in the revenue forecast (falling to $250,000 in year 5) or the rent could make the line unattractive; sensitivity analysis is advisable.", m: 1 },
            { p: "Non-financial factors: customer demand for recycled trays, reputation and the risk that the logistics tenant's departure is hard to reverse.", m: 1 },
            { p: "A clear recommendation: accept the line, on the basis of its positive NPV, subject to checking the key forecasts.", m: 1 }
          ],
          model: "The line has a positive NPV of about $29,900 at the 10% cost of capital, so it is expected to increase shareholders' wealth by that amount. Its IRR of about 12.7% is above the cost of capital, so on this single decision the two methods agree, as they always do for one project with conventional cash flows: an outlay followed by inflows. IRR has real strengths. A percentage is easy for managers such as Wilhelmina to grasp, and the gap between 12.7% and 10% shows that the cost of capital could rise by about 2.7 percentage points before the line stopped paying. However, IRR is a relative measure and ignores the size of the investment. It cannot tell the board how much value is created, whereas NPV measures the gain in wealth directly, which is Okaveli's objective. If the board had to choose between this line and another use of the warehouse, IRR could rank them wrongly when they differ in size or timing, and NPV should then be followed. IRR also assumes that cash released is reinvested at 12.7%, while NPV assumes reinvestment at the cost of capital, which is more realistic. NPV can use a different rate for each year if the cost of capital changes, and it gives a single answer, whereas cash flows that change sign more than once can give several IRRs. I recommend that the board accepts the line, using NPV as its main measure and IRR as a supporting figure. The margin is not large: the NPV is only about 7% of the outlay, so the board should test how sensitive it is to the revenue forecast, which falls sharply in year 5, and to the fixed costs, and should consider the strength of customer demand for recycled trays before committing.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
