// ACCA AA part D7: Auditing not-for-profit organisations. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).d7 = {
  lessons: {
    d7a: {
      cap: "Not-for-profit audits",
      tldr: "A charity's audit follows the ISAs but targets its own risks: cash income, restricted funds, weak controls, compliance and funding.",
      icon: "handshake",
      points: [
        { h: "Different aims", t: "A **not-for-profit** body, such as a charity, club or public body, exists to deliver its **objectives**, not profit. Users want to know funds were **used for the purposes given** and spent with **value for money**." },
        { h: "Same audit method", t: "The **ISAs still apply**: understand the entity, assess risk, set materiality, gather evidence. The risks and the users differ, so the work is aimed differently." },
        { h: "Cash income", t: "Donations, collections and event takings are often in **cash** with no invoice or contract, so **completeness of income** is a key risk and theft is easy." },
        { h: "Restricted funds", t: "Grants and gifts may carry **conditions** on how they are spent. Spending outside them may mean **repayment**; restricted funds are shown separately. A grant kept only once a **condition** is met is not income until then." },
        { h: "Weak controls", t: "Few paid staff, **volunteers** and trustees without finance skills mean little **segregation of duties** and informal controls, so audits are often **mainly substantive**." },
        { h: "Compliance", t: "The body must keep within its **governing document** (constitution) and the law that governs charities and tax. Spending outside its **objects** is a serious breach." },
        { h: "Going concern", t: "Many depend on **donations and grants** that may stop. Check budgets, cash forecasts and **confirmation of future funding**." },
        { h: "Materiality and reporting", t: "The ISAs set no percentage. In practice it is often **0.5% to 1%** of **total income or expenditure**, and may be set **lower** because of public interest. Some bodies need extra reports, such as on **regularity**." },
      ],
      visual: {
        kind: "compare", title: "Company audit and charity audit",
        cols: ["Company", "Charity"],
        rows: [
          { h: "Aim of the entity", cells: ["Profit for shareholders", "Its charitable objects"] },
          { h: "Main users", cells: ["Shareholders, lenders", "Donors, funders, regulators, public"] },
          { h: "Income risk", cells: ["Revenue overstated", "Cash donations incomplete"] },
          { h: "Special funds", cells: ["Rare", "Restricted funds with conditions"] },
          { h: "Controls", cells: ["Often formal", "Informal, volunteers, little segregation"] },
          { h: "Materiality base", cells: ["Often profit before tax", "Total income or expenditure"] }
        ]
      },
      terms: [
        { t: "Not-for-profit organisation", d: "A body whose main aim is to deliver a purpose for the public or its members rather than to make a profit." },
        { t: "Restricted fund", d: "Money given for a stated purpose, which may be spent only on that purpose." },
        { t: "Governing document", d: "The constitution or trust deed that sets out a charity's objects and the rules it must follow." },
        { t: "Value for money", d: "Getting the best mix of economy, efficiency and effectiveness from the money spent." },
        { t: "Trustees", d: "The people who govern a charity and are responsible for its financial statements." }
      ],
      example: {
        scenario: "Riverbank Animal Rescue is a charity with two paid staff and 40 volunteers. Volunteers collect cash in tins at weekend events. This year it received a $90,000 grant that may be spent only on a new kennel block, and its main funder has said it is reviewing future support.",
        steps: [
          "Cash tins: completeness risk. Observe a collection being opened and counted by two volunteers; agree count sheets to paying-in slips and the bank.",
          "Grant: restricted fund risk. Read the grant terms; agree kennel spending to invoices; check unspent money is shown as restricted.",
          "Few staff: little segregation of duties, so plan a mainly substantive audit.",
          "Funder review: going concern risk. Review the cash forecast and ask for written news of next year's funding."
        ],
        answer: "The audit of Riverbank targets cash income, the restricted grant and going concern, using mainly substantive procedures."
      },
      traps: [
        { wrong: "No profit motive means low audit risk.", right: "Cash income, restricted funds and compliance create real risks." },
        { wrong: "Charities are audited on special rules, not ISAs.", right: "The ISAs apply; the risks and users differ." },
        { wrong: "Materiality is always based on profit.", right: "For a charity it is usually based on income or expenditure." },
        { wrong: "A grant may be spent on any good cause.", right: "A restricted grant may be spent only on its stated purpose." }
      ],
      check: {
        q: "Which is usually the key income risk for a small charity that collects cash at events?",
        options: ["Overstatement of income", "Completeness of income", "Classification of income"],
        answer: 1,
        why: "Cash collected with no invoice or contract can go unrecorded or be stolen, so the main risk is that income is incomplete."
      }
    }
  },
  questions: [
    {
      id: "d7a-01", o: "d7a", type: "mc", marks: 2, diff: 1,
      stem: "How do the users of a charity's financial statements mainly differ from those of a listed company's?",
      options: [
        "They want to see funds were used as intended",
        "They want to know the earnings per share",
        "They are only interested in the charity's tax position and reliefs",
        "They rely on the statements to set dividend policy"
      ],
      answer: 0,
      wrong: { 1: "Earnings per share applies to listed companies with shareholders.", 2: "Tax is one concern, not the main one.", 3: "Charities do not pay dividends." },
      why: "Donors, funders and regulators of a not-for-profit body want to know their money was spent on the purposes they gave it for, and spent well, not what return it earned.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-02", o: "d7a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO audit risks are most typical of a small charity run mainly by volunteers?",
      options: [
        "Little segregation of duties over cash",
        "Pressure to meet analysts' profit forecasts",
        "Incomplete recording of cash donations",
        "Complex foreign currency hedging",
        "Overstated goodwill on acquisitions"
      ],
      answer: [0, 2],
      wrong: { 1: "Analysts' forecasts apply to listed companies.", 3: "Hedging is unusual for a small charity.", 4: "Goodwill arises on business combinations, rare here." },
      why: "With few paid staff, one volunteer may collect, count and bank cash, so duties are not segregated, and cash given with no paperwork may go unrecorded or be stolen.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-03", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "At Hillcrest Hospice's fundraising events, one volunteer empties the collection tins, counts the cash at home and banks it a few days later. Which assertion is most at risk?",
      options: [
        "Occurrence of donation income",
        "Classification of expenditure",
        "Completeness of donation income",
        "Valuation of the hospice building"
      ],
      answer: 2,
      wrong: { 0: "The risk is income missing, not income recorded that did not happen.", 1: "The process concerns income, not spending.", 3: "The building is not affected by cash collection." },
      why: "With one person handling cash unsupervised and banking late, cash can be lost or taken before it is recorded, so recorded income may be incomplete.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-04", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Which procedure gives the best evidence on the completeness of cash collected in tins by Tarnside Rescue?",
      options: [
        "Agree recorded donations in the ledger to the bank statements",
        "Obtain a written representation from the trustees",
        "Compare total donations with the prior year and with the budget",
        "Observe tins being counted and trace the count to the bank"
      ],
      answer: 3,
      wrong: { 0: "Starting from the ledger cannot find cash that was never recorded.", 1: "Representations alone are weak on completeness.", 2: "Analytical review helps but is less direct than observing the count." },
      why: "Observing sealed tins opened and counted by two people, then tracing the count sheets to paying-in slips and the bank, tests that cash collected is all recorded.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-05", o: "d7a", type: "match", marks: 2, diff: 2,
      stem: "Match each fact about Elmstead Youth Trust to the risk it most directly creates.",
      rows: [
        "Most donations are cash handed in at youth clubs",
        "A grant may be spent only on a new minibus",
        "Its main council funding ends next year"
      ],
      cols: ["Completeness of income", "Misuse of restricted funds", "Going concern"],
      answer: [0, 1, 2],
      why: "Cash with no paperwork threatens completeness of income. A grant tied to one purpose is a restricted fund that could be spent elsewhere. Losing main funding casts doubt on whether the trust can continue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-06", o: "d7a", type: "num", marks: 2, diff: 1,
      stem: "The auditor of Brookfield Community Trust sets materiality at 1% of total income. Total income for the year is $2,450,000. What is materiality, to the nearest $?",
      answer: { value: 24500, dp: 0, unit: "$" },
      steps: ["Total income: $2,450,000", "Materiality = 1% × $2,450,000 = $24,500"],
      why: "ISA 320 sets no percentage, but for a not-for-profit body, which does not aim at profit, common practice is to base materiality on total income or expenditure rather than profit before tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-07", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Larkspur Foundation has total income of $4.8m, expenditure of $4.6m and a surplus of $0.2m. The auditor uses a range of 0.5% to 1% of total income. What is the materiality range?",
      options: [
        "$10,000 to $20,000",
        "$24,000 to $48,000",
        "$240,000 to $480,000",
        "$23,000 to $46,000"
      ],
      answer: 1,
      wrong: { 0: "This applies 5% to 10% to the surplus, a profit-style benchmark.", 2: "This applies 5% to 10% to income, the range used for profit.", 3: "This uses expenditure, not the income benchmark stated." },
      why: "0.5% × $4.8m = $24,000 and 1% × $4.8m = $48,000. Income is a suitable benchmark because a charity's surplus is not its aim and can be small or volatile; the percentage range is common practice, not set by the ISAs.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-08", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Why might the auditor of a charity set materiality lower than for a company of similar size?",
      options: [
        "Charities are not required to prepare financial statements",
        "Trustees are always qualified accountants",
        "Charities have no restricted funds",
        "Public interest and the sensitivity of misused funds"
      ],
      answer: 3,
      wrong: { 0: "Charities do prepare financial statements.", 1: "Trustees often lack finance training.", 2: "Many charities have restricted funds." },
      why: "Donors, funders and the public are sensitive to any misuse of money given for good causes, so smaller misstatements can influence their decisions, which lowers materiality.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-09", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Ashgrove Arts received a $60,000 grant that may be spent only on a youth theatre programme. Which procedure best tests that the grant was used properly?",
      options: [
        "Read the grant terms; agree programme spending to invoices",
        "Confirm the $60,000 receipt to the bank statement",
        "Recalculate the depreciation charged on the theatre building",
        "Compare total expenditure with the prior year"
      ],
      answer: 0,
      wrong: { 1: "This shows receipt, not how the money was spent.", 2: "Depreciation does not show the grant's use.", 3: "A total comparison cannot show spending matched the grant's purpose." },
      why: "Reading the grant agreement shows its conditions; agreeing the spending charged to the grant to invoices shows it was on the youth programme. Unspent money should be shown as restricted.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-10", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about not-for-profit audits.\n1. The auditor may have to report on matters beyond a true and fair view, such as compliance with regulations, where law requires.\n2. Because the body does not seek profit, its income carries no risk of misstatement.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: income, often cash, carries real risk.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct." },
      why: "Some not-for-profit bodies, especially public bodies and regulated charities, need extra reporting, such as on regularity or value for money. Their income, often in cash, carries a real completeness risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-11", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Wychwood Food Bank has one paid administrator and relies on volunteers for everything else. What audit approach is most likely?",
      options: [
        "A mainly substantive approach",
        "A controls-based approach relying on segregation of duties",
        "Relying on the trustees' review instead of testing",
        "Testing only items over materiality"
      ],
      answer: 0,
      wrong: { 1: "With one paid person there is little segregation to rely on.", 2: "The trustees' review is not a substitute for audit evidence.", 3: "Items below materiality can add up to a material misstatement." },
      why: "Controls in small bodies are often informal with little segregation of duties, so testing them would give little comfort. The auditor gathers evidence mainly through substantive procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-12", o: "d7a", type: "mr", marks: 2, diff: 2,
      stem: "Copperleaf Trust's main grant ends in six months. Which TWO procedures best address going concern?",
      options: [
        "Review the cash flow forecast for the next 12 months",
        "Count the petty cash at the year end",
        "Inspect correspondence with funders about future grants",
        "Recalculate the depreciation charge",
        "Agree volunteers' hours to timesheets"
      ],
      answer: [0, 2],
      wrong: { 1: "Petty cash at the year end says nothing about future funding.", 3: "Depreciation does not show whether the trust can continue.", 4: "Volunteers' hours do not affect funding." },
      why: "Whether the trust can continue depends on future cash. A forecast shows whether it can meet its costs, and funders' letters show whether new grants are likely to replace the one ending.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-13", o: "d7a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT usually a key audit risk for a charity?",
      options: [
        "Spending restricted funds on other purposes",
        "Incomplete recording of cash donations",
        "Breaching its governing document",
        "Pressure to manipulate earnings per share"
      ],
      answer: 3,
      wrong: { 0: "Misuse of restricted funds is a common charity risk.", 1: "Cash donations are a classic completeness risk.", 2: "Acting outside its objects is a compliance risk." },
      why: "Earnings per share matters to listed companies with shareholders. A charity has no share price, so that pressure does not arise; its risks centre on income, restricted funds and compliance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-14", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "In measuring value for money, ________ is how well an organisation achieves its objectives.\nWhich word correctly completes this sentence?",
      options: ["economy", "efficiency", "effectiveness", "equity"],
      answer: 2,
      wrong: { 0: "Economy is getting inputs at the lowest cost for the quality.", 1: "Efficiency is the output gained from the inputs used.", 3: "Equity is not one of the three Es of value for money." },
      why: "Value for money has three parts: economy (low cost inputs), efficiency (output per input) and effectiveness (meeting the objectives). Not-for-profit bodies are often judged on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-15", o: "d7a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about auditing a charity true or false?",
      rows: [
        "The ISAs apply to the audit of a charity",
        "The trustees are responsible for the financial statements",
        "Materiality must be based on the charity's surplus for the year"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1],
      why: "The ISAs apply to any audit. Trustees govern a charity and are responsible for its statements, as directors are for a company. A charity's surplus is not its aim, so materiality is usually based on income or expenditure.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-16", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Thornbury Wildlife Trust's constitution limits its objects to protecting local wetlands. The auditor finds $40,000 spent on a staff trip abroad. What should the auditor do first?",
      options: [
        "Ignore it because it is far below the charity's total income for the year",
        "Check the minutes and constitution for authority and objects",
        "Report it to the police",
        "Issue an adverse opinion at once"
      ],
      answer: 1,
      wrong: { 0: "Spending outside the objects matters even if small, and $40,000 may be material.", 2: "The facts must be understood before any report outside the entity.", 3: "No opinion is reached before the matter is investigated." },
      why: "The spending may breach the governing document. The auditor first finds out whether it was authorised and whether it falls within the objects, then considers the effect on the statements and any reporting duty.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-17", o: "d7a", type: "mc", marks: 2, diff: 3,
      stem: "Meadow Lane Trust received a $50,000 grant. The agreement says the trust is entitled to keep it only as it is spent on a new playground, and any amount unspent by next June must be repaid. At the year end none has been spent, work has not started and the trustees have not yet decided whether to build the playground. All $50,000 is shown as income. What is the main risk?",
      options: [
        "Income is overstated and a liability for the grant is left out",
        "Expenditure on the playground is understated by $50,000",
        "The playground's carrying amount is overstated",
        "Cash at bank is understated"
      ],
      answer: 0,
      wrong: { 1: "Nothing has been spent, so no expenditure is missing.", 2: "No playground asset has been recorded yet.", 3: "The cash has been received and is in the bank." },
      why: "The trust is entitled to the grant only as the condition is met, and with no decision to build there is no assurance it will be. Until then the $50,000 is a liability (deferred income or repayable), so showing it all as income overstates income and omits the liability. The auditor reads the agreement and the trustees' minutes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d7a-18", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Saltmarsh Care spent $1.2m on charitable activities out of total expenditure of $1.6m, and received total income of $2.0m. As part of analytical review, what percentage of expenditure went on charitable activities?",
      options: ["60%", "75%", "25%", "133%"],
      answer: 1,
      wrong: { 0: "This divides by total income instead of total expenditure.", 2: "This is the share spent on other costs, such as fundraising and support.", 3: "This divides total expenditure by charitable spending, the wrong way round." },
      why: "$1.2m / $1.6m = 75%. Comparing this ratio with prior years and similar charities can show unusual shifts in spending, such as costs misclassified as charitable activities.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d7-01", area: "d", o: ["d7a"],
      scenario: "Kingfisher Lifeboat Fund is a charity that runs a rescue boat on a stretch of coast. It has three paid staff and 60 volunteers, and is governed by seven trustees, none of whom has a finance background. Its income for the year was $1.5m: $600,000 from cash collections at harbour events and in tins in local shops, $500,000 from a regional grant that may be spent only on replacing the boat's engines, and the rest from gifts left in wills. The engines were bought for $380,000 in the year. Collection tins are emptied by whichever volunteer is free, and the cash is counted at the station. The regional funder has written that it will cut its grant by half from next year. The audit manager, Jonah Fell, has set materiality at 1% of total income.",
      items: [
        {
          id: "mtq-d7-01-1", type: "mc", marks: 2, diff: 1,
          stem: "What is materiality for the audit of Kingfisher?",
          options: ["$6,000", "$15,000", "$150,000", "$5,000"],
          answer: 1,
          wrong: { 0: "This is 1% of the cash collections only.", 2: "This is 10% of total income.", 3: "This is 1% of the grant only." },
          why: "1% × total income of $1,500,000 = $15,000. Income is a suitable base for a charity, whose aim is not a surplus.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d7-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures best address the completeness of cash collections?",
          options: [
            "Observe tins being opened and counted by two volunteers at the station",
            "Agree the collections recorded in the ledger to the bank statements",
            "Trace count sheets for a sample of events to paying-in slips and the bank",
            "Obtain the trustees' written confirmation that all cash was banked",
            "Recalculate the total of the cash book"
          ],
          answer: [0, 2],
          wrong: { 1: "Starting from recorded items cannot find cash never recorded.", 3: "Representations are weak evidence of completeness.", 4: "Casting checks arithmetic, not whether all cash was recorded." },
          why: "Completeness is tested from the source: observing the count and tracing count sheets forward to the bank shows that cash collected reached the records.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d7-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Which procedure is most relevant to the regional grant?",
          options: [
            "Confirm with the funder that the grant was paid",
            "Check the grant terms, engine invoices and unspent restricted sum",
            "Compare the grant with last year's",
            "Ask the trustees whether the grant was spent properly on the engines"
          ],
          answer: 1,
          wrong: { 0: "Receipt is not the main risk; use of the money is.", 2: "A comparison does not show the money was spent on the engines.", 3: "Inquiry alone is weak evidence." },
          why: "The grant is a restricted fund. The auditor checks its conditions, agrees the $380,000 spent to engine invoices, and checks the $120,000 not yet spent is still shown as restricted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d7-01-4", type: "match", marks: 2, diff: 2,
          stem: "Does each fact about Kingfisher raise the audit risk described?",
          rows: [
            "Tins are emptied by whichever volunteer is free: risk to completeness of income",
            "Trustees have no finance background: risk that errors go unnoticed",
            "The engines were bought this year: risk to going concern",
            "The grant will be halved next year: risk to going concern"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 0],
          why: "Unsupervised cash handling threatens completeness, and trustees without finance skills are less likely to spot errors. Buying engines with grant money is not itself a going concern risk; losing half the grant is.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d7-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Given Kingfisher's staffing, which audit approach is most suitable?",
          options: [
            "Rely on controls over cash collections",
            "Rely on the trustees' review of the accounts",
            "Test only the grant and ignore cash income",
            "Use mainly substantive procedures"
          ],
          answer: 3,
          wrong: { 0: "Controls over the tins are weak, so they cannot be relied on.", 1: "Trustees lack finance skills and their review is not audit evidence.", 2: "Cash income is $600,000 and a key risk." },
          why: "With three staff, volunteers handling cash and little segregation of duties, controls give little assurance, so the auditor relies mainly on substantive procedures.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
