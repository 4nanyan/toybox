// ACCA FR part A1: The Conceptual Framework and useful information. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).a1 = {
  lessons: {
    a1a: {
      cap: "Why a framework",
      tldr: "The Conceptual Framework sets the concepts standards rest on; without it, standards are written case by case and can contradict.",
      icon: "layers",
      points: [
        { h: "What it is", t: "The IASB's **Conceptual Framework for Financial Reporting** (2018) sets out the concepts that underlie general purpose financial reports: their objective, useful information, the elements, recognition, measurement and presentation." },
        { h: "Who it serves", t: "It helps the **IASB** write standards on consistent concepts, helps **preparers** choose policies where no standard applies or a choice is allowed, and helps everyone understand and interpret standards." },
        { h: "Not a standard", t: "The Framework is **not** an IFRS Accounting Standard. Nothing in it overrides a standard. The IASB may depart from it in a standard, and then explains why in the basis for conclusions." },
        { h: "The objective", t: "To give financial information useful to **existing and potential investors, lenders and other creditors** in deciding whether to provide resources to the entity: buying or selling shares and debt, lending, and voting on management's actions." },
        { h: "Limits of reports", t: "General purpose reports cannot give users all they need and are **not designed to show the value** of the entity. Management and regulators may use them but are not the primary users." },
        { h: "Going concern", t: "Financial statements are normally prepared on the assumption that the entity will continue in operation for the foreseeable future. That is the Framework's **underlying assumption**." },
        { h: "What else could be used", t: "Without a framework, standards follow an **ad hoc** or 'fire-fighting' approach: each problem solved as it arises, or a body of detailed rules. Both invite inconsistency and pressure from interest groups." },
        { h: "Its limits", t: "Concepts are general, so they may not settle a **detailed** issue, and one framework may not suit every kind of entity or user." }
      ],
      visual: {
        kind: "flow", title: "From concepts to the figures",
        steps: [
          { h: "Conceptual Framework", t: "Objective, qualities, elements, recognition, measurement" },
          { h: "IFRS Accounting Standards", t: "Written by the IASB on those concepts" },
          { h: "Accounting policies", t: "Chosen by preparers, the Framework filling gaps" },
          { h: "Financial statements", t: "Useful to investors, lenders and other creditors" }
        ]
      },
      terms: [
        { t: "Conceptual framework", d: "An agreed set of concepts that underlie the preparation and presentation of financial statements and guide the writing of standards." },
        { t: "Primary users", d: "Existing and potential investors, lenders and other creditors who rely on general purpose financial reports for much of the information they need." },
        { t: "General purpose financial report", d: "A report giving financial information about an entity to many users who cannot demand reports made to suit them." },
        { t: "Ad hoc approach", d: "Writing accounting rules one problem at a time, as each arises, without agreed underlying concepts." },
        { t: "Going concern", d: "The assumption that an entity will continue in operation for the foreseeable future, with no need or intention to close or sharply cut back." },
        { t: "Reporting entity", d: "An entity that is required, or chooses, to prepare financial statements; it need not be a legal entity." }
      ],
      example: {
        scenario: "Faraway Co signs a new kind of contract that no IFRS Accounting Standard deals with. Its finance director must choose an accounting policy.",
        steps: [
          "IAS 8 first asks for a policy that gives relevant and reliable information.",
          "She looks first at standards that deal with similar and related issues.",
          "Next she applies the Framework's definitions of assets, liabilities, income and expenses, and its recognition and measurement concepts.",
          "She may then consider other standard-setters' recent pronouncements and accepted industry practice, if they do not conflict with the above."
        ],
        answer: "The Framework fills the gap: the policy chosen must fit its definitions and concepts, so it is consistent with the rest of IFRS."
      },
      traps: [
        { wrong: "The Framework overrides a standard it disagrees with.", right: "A standard always prevails; the Framework is not a standard." },
        { wrong: "Management is a primary user.", right: "Management has its own information; the primary users are investors, lenders and other creditors." },
        { wrong: "Financial statements are meant to show what the entity is worth.", right: "They help users estimate value; they are not designed to show it." },
        { wrong: "Prudence is the underlying assumption.", right: "Going concern is; prudence supports neutrality." }
      ],
      check: {
        q: "Who are the primary users of general purpose financial reports under the Conceptual Framework?",
        options: ["The entity's managers and employees", "Existing and potential investors, lenders and other creditors", "Tax authorities and other regulators"],
        answer: 1,
        why: "The Framework names existing and potential investors, lenders and other creditors as the primary users."
      }
    },
    a1b: {
      cap: "Useful information",
      tldr: "Information is useful when it is relevant and a faithful representation; four enhancing qualities make it more useful, at a cost.",
      icon: "target",
      points: [
        { h: "Two fundamental qualities", t: "Useful information must be both **relevant** and a **faithful representation** of what it claims to show. Neither alone is enough." },
        { h: "Relevance", t: "Information is relevant if it can make a difference to users' decisions, because it has **predictive value**, **confirmatory value** or both." },
        { h: "Materiality", t: "Information is material if omitting, misstating or obscuring it could reasonably be expected to influence primary users' decisions. It is an **entity-specific** aspect of relevance, judged by size, nature or both." },
        { h: "Faithful representation", t: "A perfectly faithful depiction is **complete**, **neutral** and **free from error**, and shows the **substance** of an economic phenomenon, not merely its legal form." },
        { h: "Prudence", t: "Caution when making judgements under uncertainty. It supports **neutrality**: assets and income are not overstated and liabilities and expenses not understated, but nothing is deliberately understated either." },
        { h: "Measurement uncertainty", t: "An estimate can still be a faithful representation if it is clearly described and explained. Very high uncertainty can make an estimate less **relevant**." },
        { h: "Enhancing qualities", t: "**Comparability**, **verifiability**, **timeliness** and **understandability** make relevant, faithful information more useful. They cannot rescue information that is irrelevant or misleading." },
        { h: "The cost constraint", t: "Reporting has costs: the **benefits** of information must justify the cost of providing and using it." }
      ],
      visual: {
        kind: "compare", title: "The qualitative characteristics",
        cols: ["Fundamental", "Enhancing"],
        rows: [
          { h: "Which", cells: ["Relevance, faithful representation", "Comparability, verifiability, timeliness, understandability"] },
          { h: "Role", cells: ["Needed for information to be useful", "Make useful information more useful"] },
          { h: "Parts", cells: ["Predictive, confirmatory value; materiality", "Each can be traded against another"] },
          { h: "Faithful means", cells: ["Complete, neutral, free from error", "Not applicable"] }
        ]
      },
      terms: [
        { t: "Relevance", d: "The quality of information that can make a difference to users' decisions." },
        { t: "Predictive value", d: "Information has predictive value if users can use it as an input to predict future outcomes." },
        { t: "Confirmatory value", d: "Information has confirmatory value if it confirms or changes users' earlier evaluations." },
        { t: "Materiality", d: "Information is material if omitting, misstating or obscuring it could reasonably be expected to influence primary users' decisions." },
        { t: "Faithful representation", d: "Depicting the substance of an economic phenomenon completely, neutrally and free from error." },
        { t: "Neutrality", d: "Selecting and presenting information without bias, not slanted to make users react favourably or unfavourably." },
        { t: "Prudence", d: "The exercise of caution when making judgements under conditions of uncertainty." },
        { t: "Substance over form", d: "Reporting a transaction according to its economic reality rather than merely its legal form." }
      ],
      example: { scenario: "Melrose Co 'sells' its head office to a bank for $8m and leases it back for 20 years. Melrose can buy it back after five years for $8m. The building's remaining life is 25 years.", steps: ["Legal form: a sale of the building to the bank.", "Substance: Melrose keeps using the building for most of its life and can take it back, so control has not passed to the bank.", "A faithful representation shows the substance: Melrose keeps the building in its statement of financial position.", "The $8m received is reported as a loan (a financial liability), with interest charged on it."], answer: "Reporting a sale and profit would follow the legal form and mislead users; the substance is secured borrowing." },
      traps: [
        { wrong: "Prudence lets you understate assets to be safe.", right: "Deliberate understatement is bias; prudence supports neutrality." },
        { wrong: "Free from error means perfectly accurate.", right: "It means no errors in the description or in the process; an estimate can be free from error." },
        { wrong: "The IASB sets a materiality threshold such as 5% of profit.", right: "Materiality is entity-specific; no uniform figure is set." },
        { wrong: "Timeliness can make irrelevant information useful.", right: "Enhancing qualities only add to information that is already relevant and faithful." }
      ],
      check: {
        q: "Which are the two fundamental qualitative characteristics of useful financial information?",
        options: ["Comparability and timeliness", "Relevance and faithful representation", "Verifiability and understandability"],
        answer: 1,
        why: "Relevance and faithful representation are fundamental; the others are enhancing qualitative characteristics."
      }
    },
    a1c: {
      cap: "Beyond the letter",
      tldr: "Statements must present fairly: usually IFRS plus enough disclosure does it, but form-led tricks can meet the words and still mislead.",
      icon: "shield",
      points: [
        { h: "Fair presentation", t: "IAS 8, which took these rules over from IAS 1 when IFRS 18 replaced it, requires statements to **present fairly** position, performance and cash flows: transactions faithfully represented under the Framework." },
        { h: "IFRS plus disclosure", t: "Applying IFRS Accounting Standards, with **additional disclosure** where needed, is presumed to give a fair presentation. Extra disclosure is needed when a standard's requirements alone leave users unable to understand an effect." },
        { h: "Full compliance only", t: "An entity may state that its statements comply with IFRS only if they comply with **all** the requirements." },
        { h: "Disclosure is no cure", t: "An **inappropriate** accounting policy is not made acceptable by disclosing it or explaining it in the notes." },
        { h: "The override", t: "In **extremely rare** cases where compliance would be so misleading that it conflicts with the objective of financial statements, an entity departs from a requirement, if its regulatory framework allows, and discloses the nature, reason and financial effect." },
        { h: "Letter against spirit", t: "Rules cannot foresee every case. **Creative accounting** structures transactions to fall just outside a rule's wording: off-balance-sheet finance, early revenue, smoothed profits, window dressing." },
        { h: "Substance over form", t: "Standards such as IFRS 15, IFRS 16 and IFRS 10 look at **control** and economic reality, not legal title, so a structured deal is reported as what it really is." },
        { h: "Judgement and ethics", t: "A faithful picture needs **professional judgement** and integrity from preparers, checked by auditors and enforced by regulators." }
      ],
      visual: {
        kind: "scale",
        title: "From the letter to a fair picture",
        left: { h: "Letter of the rules", t: "Each requirement met, substance hidden" },
        right: { h: "Fair presentation", t: "Substance shown, with the disclosure users need" },
        marks: [
          { at: 10, h: "Window dressing" },
          { at: 40, h: "Bare compliance" },
          { at: 70, h: "Compliance plus disclosure" },
          { at: 95, h: "Rare override" }
        ]
      },
      terms: [
        { t: "Fair presentation", d: "Faithfully representing the effects of transactions and events in line with the Framework's definitions and recognition criteria." },
        { t: "Creative accounting", d: "Using the letter of the rules, or gaps in them, to make financial statements show what management wants rather than economic reality." },
        { t: "Window dressing", d: "Arranging transactions around the year end so that the statements look better than the business normally is." },
        { t: "Off-balance-sheet finance", d: "Borrowing arranged so that the debt does not appear as a liability in the statement of financial position." },
        { t: "Override", d: "Departing from a requirement of a standard in the extremely rare case where following it would be so misleading that it defeats the objective of financial statements." }
      ],
      example: { scenario: "Kestrel Co holds maturing whisky. On 30 December it 'sells' whisky costing $3m to a bank for $5m and agrees to buy it back in three years for $6.3m.", steps: ["Read to the letter, a sale gives revenue of $5m and a profit of $2m.", "Kestrel must buy the whisky back at a price above what it received: the bank never gains control and only earns a return.", "IFRS 15 treats such a repurchase agreement as a financing arrangement.", "So the whisky stays in inventory at $3m, the $5m is a loan, and the extra $1.3m is interest over three years."], answer: "No revenue or profit is recognised; debt of $5m appears in the statement of financial position." },
      traps: [
        { wrong: "A note explaining a doubtful policy makes it acceptable.", right: "Disclosure does not rectify an inappropriate policy." },
        { wrong: "Management may depart from a standard whenever it prefers another treatment.", right: "Only in extremely rare cases where compliance would be so misleading it defeats the objective." },
        { wrong: "Meeting every rule's wording guarantees a fair picture.", right: "Deals can be structured around wording; substance and disclosure matter." },
        { wrong: "Control of another company needs a majority of its shares.", right: "Under IFRS 10 control comes from power, variable returns and the link between them." }
      ],
      check: {
        q: "When may an entity state that its financial statements comply with IFRS Accounting Standards?",
        options: ["When they follow most of the standards", "When they comply with all the requirements", "When the auditor gives a clean opinion"],
        answer: 1,
        why: "IAS 8 allows a statement of compliance only when the financial statements comply with all IFRS requirements."
      }
    },
    a1d: {
      cap: "Clear and checkable",
      tldr: "Understandable information is presented clearly for diligent users; verifiable information can be checked by independent experts.",
      icon: "search",
      points: [
        { h: "Understandability", t: "Information is made understandable by **classifying**, characterising and presenting it **clearly and concisely**." },
        { h: "Who must understand", t: "Reports are prepared for users with a **reasonable knowledge** of business and economic activities who review the information diligently. Some may need an adviser for complex matters." },
        { h: "Complexity stays in", t: "Leaving out complex items might make reports easier to read, but they would be **incomplete** and possibly misleading." },
        { h: "Verifiability", t: "Different **knowledgeable and independent** observers could reach consensus, though not necessarily complete agreement, that a depiction is a faithful representation." },
        { h: "Ranges can be verified", t: "Quantified information need not be a single figure: a **range** of possible amounts and their probabilities can also be verified." },
        { h: "Direct verification", t: "Checking an amount by **direct observation**, such as counting cash or inventory." },
        { h: "Indirect verification", t: "Checking the **inputs** to a model or formula and recalculating the output with the same method, such as inventory from quantities and FIFO costs." },
        { h: "Forward-looking figures", t: "Some explanations and forecasts cannot be verified until a **later period**; disclosing assumptions and methods helps users decide whether to rely on them." }
      ],
      visual: {
        kind: "compare", title: "Two ways to verify",
        cols: ["Direct", "Indirect"],
        rows: [
          { h: "How", cells: ["Observe the item itself", "Check inputs, recalculate the output"] },
          { h: "Example", cells: ["Count the cash in the safe", "Recompute depreciation from cost and life"] },
          { h: "Example", cells: ["Count units in the warehouse", "Rework inventory cost under FIFO"] },
          { h: "Gives", cells: ["Evidence the amount exists", "Evidence the method was applied"] }
        ]
      },
      terms: [
        { t: "Understandability", d: "The quality of information that is classified, characterised and presented clearly and concisely." },
        { t: "Verifiability", d: "The quality that lets knowledgeable, independent observers reach consensus that a depiction is a faithful representation." },
        { t: "Direct verification", d: "Verifying an amount by observing it directly, for example by counting cash." },
        { t: "Indirect verification", d: "Verifying an amount by checking the inputs to a model or formula and recalculating the output with the same method." }
      ],
      example: { scenario: "An analyst checks two figures in Pelham Co's statements: cash in hand of $12,000 and depreciation of $45,000 on plant costing $450,000 with a 10-year life, straight line.", steps: ["Cash: the analyst could count the notes and coins at the reporting date. That is direct verification.", "Depreciation cannot be seen. The analyst takes the inputs from the notes: cost $450,000, life 10 years, straight line.", "Recalculating: $450,000 / 10 = $45,000 a year, the figure reported.", "Checking inputs and recalculating with the same method is indirect verification."], answer: "Both figures are verifiable: one directly, one indirectly." },
      traps: [
        { wrong: "Understandable reports avoid complex items.", right: "Leaving them out makes reports incomplete and possibly misleading." },
        { wrong: "Reports are written for readers with no business knowledge.", right: "Users are assumed to have reasonable knowledge and to study the reports diligently." },
        { wrong: "Verifiable means every observer reaches the same figure.", right: "Consensus is enough, not complete agreement; a range can be verified." },
        { wrong: "A model's output can never be verified.", right: "It is verified indirectly, by checking inputs and recalculating." }
      ],
      check: {
        q: "Counting the cash held in a till at the reporting date is an example of which kind of verification?",
        options: ["Direct verification", "Indirect verification", "Confirmatory value"],
        answer: 0,
        why: "Observing the item itself, such as counting cash, is direct verification."
      }
    },
    a1e: {
      cap: "Compare over time",
      tldr: "Comparable, timely figures let users see trends; a new accounting policy is applied backwards, so last year's figures are restated.",
      icon: "chart",
      points: [
        { h: "Comparability", t: "Lets users identify and understand **similarities and differences** between items, across entities and across periods. It needs at least two items to compare." },
        { h: "Consistency helps", t: "**Consistency**, using the same methods from period to period, helps achieve comparability, but they are not the same. Comparability is not uniformity: different things should look different." },
        { h: "Timeliness", t: "Having information available to decision-makers **in time** to influence their decisions. Older information is usually less useful, but some stays useful for trends." },
        { h: "When a policy may change", t: "IAS 8: only if a standard **requires** it, or the change gives **reliable and more relevant** information. A policy for new or different transactions is not a change of policy." },
        { h: "Retrospective application", t: "A voluntary change is applied as if the new policy had **always** applied: the opening balance of equity of the earliest period presented and the comparatives are restated." },
        { h: "Estimates go forward", t: "A **change in an accounting estimate**, such as a useful life or a depreciation method, is applied **prospectively**: in the current and future periods only." },
        { h: "Errors go back too", t: "A material **prior period error** is corrected retrospectively, by restating the comparatives and opening balances, as if it had never happened." },
        { h: "Limits", t: "Retrospective application is skipped only when **impracticable**. The first adoption of the revaluation model under IAS 16 or IAS 38 is treated as a revaluation, not under IAS 8." }
      ],
      visual: {
        kind: "compare", title: "IAS 8: back or forward?",
        cols: ["What changes", "How it is applied", "Example"],
        rows: [
          { h: "Accounting policy", cells: ["The basis of measurement or recognition", "Retrospectively, comparatives restated", "FIFO to weighted average"] },
          { h: "Accounting estimate", cells: ["A judgement within a policy", "Prospectively, no restatement", "A machine's useful life"] },
          { h: "Prior period error", cells: ["A mistake in past statements", "Retrospectively, comparatives restated", "Inventory miscounted last year"] }
        ]
      },
      terms: [
        { t: "Comparability", d: "The quality that lets users identify and understand similarities and differences among items." },
        { t: "Consistency", d: "Using the same methods for the same items, from period to period and across entities." },
        { t: "Timeliness", d: "Having information available to decision-makers in time to be capable of influencing their decisions." },
        { t: "Accounting policies", d: "The specific principles, bases, conventions, rules and practices an entity applies in preparing its financial statements." },
        { t: "Retrospective application", d: "Applying a new accounting policy to past transactions as if it had always been applied, restating the comparatives." },
        { t: "Prospective application", d: "Recognising the effect of a change in the current and future periods only." },
        { t: "Change in accounting estimate", d: "An adjustment to a judgement used in applying a policy, such as a useful life, applied prospectively." },
        { t: "Prior period error", d: "An omission or misstatement in past financial statements from failing to use, or misusing, information that was available." }
      ],
      example: {
        scenario: "In 20X6 Ardley Co changes its inventory cost formula from FIFO to weighted average, for more relevant information. Its 20X6 statements show 20X5 comparatives. Inventory under FIFO: $420,000 at 31 December 20X4, $510,000 at 31 December 20X5. Under weighted average: $390,000 and $470,000. Profit for 20X5 as first reported: $2,000,000. Ignore tax.",
        steps: [
          "A change of cost formula is a change of accounting policy: apply it retrospectively.",
          "Opening retained earnings of the earliest period shown (1 January 20X5) fall by $420,000 - $390,000 = $30,000.",
          "In 20X5, lower opening inventory lowers cost of sales by $30,000; lower closing inventory raises it by $510,000 - $470,000 = $40,000.",
          "Net effect on 20X5 profit: +$30,000 - $40,000 = -$10,000, so restated profit = $2,000,000 - $10,000 = $1,990,000.",
          "Check: retained earnings at 31 December 20X5 fall by $30,000 + $10,000 = $40,000, the fall in closing inventory."
        ],
        answer: "Opening retained earnings for 20X5 fall by $30,000 and 20X5 profit is restated to $1,990,000."
      },
      traps: [
        { wrong: "A new policy affects only the year of change.", right: "It is applied retrospectively: comparatives and opening equity are restated." },
        { wrong: "Changing a depreciation method is a change of policy.", right: "IAS 16 treats it as a change in estimate, applied prospectively." },
        { wrong: "Consistency and comparability mean the same.", right: "Consistency is a means; comparability is the goal." },
        { wrong: "Any policy can be changed if it raises profit.", right: "Only if a standard requires it or it gives reliable and more relevant information." }
      ],
      check: {
        q: "How is a voluntary change of accounting policy normally applied under IAS 8?",
        options: ["Prospectively, from the date of change", "Retrospectively, restating comparatives", "Only by disclosure in the notes"],
        answer: 1,
        why: "IAS 8 applies a voluntary change of policy retrospectively, as if the policy had always applied, unless impracticable."
      }
    }
  },
  questions: [
    {
      id: "a1a-01", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a purpose of the IASB's Conceptual Framework for Financial Reporting?",
      options: ["To help the IASB develop standards based on consistent concepts", "To help preparers develop policies where no standard applies", "To override a standard where the two conflict", "To help all parties understand and interpret standards"],
      answer: 2,
      wrong: { 0: "This is one of the Framework's stated purposes, so it cannot be the answer.", 1: "The Framework does help preparers where no standard applies or a choice is allowed.", 3: "Helping all parties understand and interpret standards is a stated purpose." },
      why: "The Framework is not a standard and nothing in it overrides a standard. Its purposes are to help the IASB, preparers and all other parties.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-02", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "A country's accounting rules are written one problem at a time, with no agreed conceptual framework. Which TWO problems is this approach most likely to cause?",
      options: ["Rules that are inconsistent with one another", "Financial statements that no longer need an audit", "Rule-making that is more open to pressure from interest groups", "An inability to issue any new accounting rules", "A requirement to measure every asset at fair value"],
      answer: [0, 2],
      wrong: { 1: "The need for an audit comes from law, not from how standards are written.", 3: "Rules can still be issued; they are simply written ad hoc.", 4: "Having no framework says nothing about a particular measurement basis." },
      why: "Without agreed concepts, each rule is written to fight the problem of the moment, so rules can contradict each other and lobby groups can more easily bend them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-03", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about the status of the Conceptual Framework true or false?",
      rows: ["The Conceptual Framework is an IFRS Accounting Standard.", "Where a standard and the Framework conflict, the standard prevails.", "Preparers may use the Framework to develop a policy when no standard applies.", "A revision of the Framework automatically changes existing standards."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The Framework is not a standard and does not override one. IAS 8 points preparers to it when no standard applies. A revised Framework changes standards only when the IASB amends them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-04", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "The Conceptual Framework says that the primary users of general purpose financial reports are existing and potential ________. Which words correctly complete this sentence?",
      options: ["investors, lenders and other creditors", "managers, directors and staff of the entity", "employees, customers and suppliers", "governments and their agencies"],
      answer: 0,
      wrong: { 1: "Management can obtain information internally, so it does not need to rely on general purpose reports.", 2: "These parties may use the reports, but the Framework does not name them as primary users.", 3: "Governments and regulators may find the reports useful but are not the primary users." },
      why: "The primary users are existing and potential investors, lenders and other creditors, who cannot require entities to report to them directly.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-05", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about general purpose financial reports.\n1. They are designed to give primary users all the information they need.\n2. The entity's management is one of their primary users.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "The Framework says these reports do not and cannot provide all the information users need.", 1: "Management is interested in the information but does not need to rely on these reports.", 2: "Neither statement is correct." },
      why: "General purpose reports meet only part of users' needs: users also look at other sources. Management can get information internally, so it is not a primary user.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-06", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Under the 2018 Conceptual Framework, which is the underlying assumption on which financial statements are normally prepared?",
      options: ["Prudence", "Consistency", "Historical cost", "Going concern"],
      answer: 3,
      wrong: { 0: "Prudence is caution under uncertainty that supports neutrality, not the underlying assumption.", 1: "Consistency helps comparability; it is not the underlying assumption.", 2: "Historical cost is one measurement basis among several, not an assumption." },
      why: "Financial statements are normally prepared on the assumption that the entity is a going concern and will continue in operation for the foreseeable future.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-07", o: "a1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are decisions that the Conceptual Framework says primary users make with the help of general purpose financial reports?",
      options: ["Buying, selling or holding the entity's shares", "Setting the entity's tax charge", "Providing or settling loans to the entity", "Deciding the pay of the entity's staff", "Approving the entity's annual budget"],
      answer: [0, 2],
      wrong: { 1: "The tax charge is set under tax law, not by the primary users.", 3: "Staff pay is decided by management.", 4: "The budget is a management decision made from internal information." },
      why: "The primary users decide whether to provide resources to the entity: buying, selling or holding equity and debt, and providing or settling loans and other credit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-08", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "What is the objective of general purpose financial reporting under the Conceptual Framework?",
      options: ["To help primary users decide whether to provide it with resources", "To show the value of the reporting entity at the reporting date", "To give management the information it needs to run the entity day to day", "To show that the entity has met its tax and legal obligations"],
      answer: 0,
      wrong: { 1: "The Framework says these reports are not designed to show the value of the entity.", 2: "Management uses internal information; the objective concerns external primary users.", 3: "Legal and tax compliance is not the objective of general purpose reporting." },
      why: "The objective is to provide financial information about the entity that is useful to existing and potential investors, lenders and other creditors in decisions about providing resources to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-09", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about the IASB's use of the Conceptual Framework is correct?",
      options: ["The IASB may set a requirement that departs from it, and explain why", "The IASB must withdraw any standard that conflicts with the Framework", "The Framework applies only to the statements of listed entities", "The Framework overrides national company law where the two differ"],
      answer: 0,
      wrong: { 1: "A standard that conflicts with the Framework still applies; the IASB need not withdraw it.", 2: "The Framework is written for general purpose reporting by any entity, not only listed ones.", 3: "The Framework has no legal force over national law." },
      why: "To meet the objective of financial reporting, the IASB may sometimes set a requirement that departs from an aspect of the Framework; it then explains the departure in the basis for conclusions.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-10", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "No IFRS Accounting Standard deals with a transaction of Corvane Co. Under IAS 8, what should its management consider FIRST in developing an accounting policy?",
      options: ["Requirements in standards dealing with similar issues", "Accepted practice in its industry", "The most recent pronouncements of another standard-setter", "The treatment its tax authority accepts"],
      answer: 0,
      wrong: { 1: "Industry practice may be considered only after IFRS and the Framework, and only if it does not conflict with them.", 2: "Other standard-setters' rules come later in the order and must not conflict with IFRS or the Framework.", 3: "Tax treatment is not a source in the IAS 8 order." },
      why: "IAS 8 sets an order: standards dealing with similar and related issues first, then the Framework's definitions and concepts, then other standard-setters and industry practice.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-11", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a benefit or a limitation of having a conceptual framework?",
      rows: ["Standards rest on agreed concepts, so they are consistent", "General principles may not settle a detailed accounting issue", "It is harder for interest groups to bend a standard to suit them", "One framework may not suit every type of entity and user"],
      cols: ["Benefit", "Limitation"],
      answer: [0, 1, 0, 1],
      why: "Agreed concepts give consistent standards and resist lobbying. But concepts are general, so they may not resolve a detailed problem, and one framework may not fit every user's needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-12", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following does the Conceptual Framework NOT set out?",
      options: ["The objective of general purpose financial reporting", "The qualitative characteristics of useful information", "The definitions of the elements of financial statements", "The detailed rules for measuring a lease liability"],
      answer: 3,
      wrong: { 0: "The objective is set out in the Framework's first chapter.", 1: "The qualitative characteristics are a chapter of the Framework.", 2: "The Framework defines assets, liabilities, equity, income and expenses." },
      why: "The Framework gives concepts. Detailed requirements, such as how a lease liability is measured, are set by standards (here IFRS 16).",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-13", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about a reporting entity under the Conceptual Framework is correct?",
      options: ["It must be a company registered under national law", "It must be a single legal entity with its own shares", "It can be part of an entity, or more than one entity", "It must be listed on a recognised stock exchange"],
      answer: 2,
      wrong: { 0: "A reporting entity need not be a registered company.", 1: "A group of entities can be a reporting entity, so it need not be one legal entity.", 3: "Listing is not part of the definition." },
      why: "A reporting entity is one that is required, or chooses, to prepare financial statements. It can be a single entity, a portion of an entity or more than one entity, and need not be a legal entity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-14", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Talia, a board member of a new national standard-setter, says: 'Without a framework we would spend our time reacting to each accounting scandal as it arises.' Which approach to standard-setting is she describing?",
      options: ["A principles-based approach to standards", "An ad hoc, fire-fighting approach", "A conceptual framework approach", "A prudence-led approach"],
      answer: 1,
      wrong: { 0: "A principles-based approach rests on agreed concepts, the opposite of what she describes.", 2: "This is the approach she wants instead.", 3: "Prudence is a concept about caution under uncertainty, not a way of setting standards." },
      why: "Solving problems one at a time as they arise, with no agreed concepts behind the rules, is the ad hoc or fire-fighting approach a framework is meant to replace.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-15", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are arguments AGAINST relying on a conceptual framework to set standards?",
      options: ["Its concepts may be too general to resolve a specific issue", "It leads to standards that contradict each other", "Different users may need different frameworks", "It gives lobby groups more influence over standards", "It stops preparers from using any judgement"],
      answer: [0, 2],
      wrong: { 1: "Consistency between standards is a benefit of a framework, not a drawback.", 3: "A framework makes it harder, not easier, for lobby groups to bend standards.", 4: "Principles need more judgement, not less." },
      why: "Critics say a framework's broad concepts cannot settle every detailed problem, and that a single framework cannot suit every type of entity and user.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-01", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Financial information has ________ value if users can use it as an input to processes for forecasting future outcomes. Which word correctly completes this sentence?",
      options: ["confirmatory", "verifiable", "predictive", "comparative"],
      answer: 2,
      wrong: { 0: "Confirmatory value is about confirming or changing earlier evaluations.", 1: "Verifiability is an enhancing characteristic, not a kind of value.", 3: "Comparability concerns similarities and differences between items." },
      why: "Relevant information has predictive value, confirmatory value or both. Predictive value means it can be used as an input to predict outcomes; it need not be a forecast itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-02", o: "a1b", type: "match", marks: 2, diff: 1,
      stem: "Is each qualitative characteristic fundamental or enhancing under the Conceptual Framework?",
      rows: ["Relevance", "Comparability", "Faithful representation", "Timeliness"],
      cols: ["Fundamental", "Enhancing"],
      answer: [0, 1, 0, 1],
      why: "The two fundamental characteristics are relevance and faithful representation. Comparability, verifiability, timeliness and understandability are enhancing.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-03", o: "a1b", type: "mr", marks: 2, diff: 1,
      stem: "A perfectly faithful representation has three characteristics. Which TWO of the following are among them?",
      options: ["Complete", "Timely", "Neutral", "Material", "Comparable"],
      answer: [0, 2],
      wrong: { 1: "Timeliness is an enhancing characteristic.", 3: "Materiality is an aspect of relevance.", 4: "Comparability is an enhancing characteristic." },
      why: "A perfectly faithful depiction is complete, neutral and free from error.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-04", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about materiality under the Conceptual Framework is correct?",
      options: ["The IASB sets a threshold of 5% of profit before tax", "Materiality is a fundamental characteristic in its own right", "Material items must always be shown on the face of the statements", "It is an entity-specific aspect of relevance, by size or nature"],
      answer: 3,
      wrong: { 0: "The Framework says the IASB cannot set a uniform quantitative threshold.", 1: "Materiality is part of relevance, not a separate fundamental characteristic.", 2: "Material items may be disclosed in the notes; they need not appear on the face." },
      why: "Information is material if omitting, misstating or obscuring it could reasonably be expected to influence primary users. It depends on the entity and on the size, nature or both of the item.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-05", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Prudence, the exercise of caution when making judgements under uncertainty, supports ________. Which word correctly completes this sentence?",
      options: ["neutrality", "timeliness", "understandability", "relevance"],
      answer: 0,
      wrong: { 1: "Timeliness concerns when information is available, not caution.", 2: "Understandability concerns clear presentation.", 3: "Prudence is linked to faithful representation, not relevance." },
      why: "The 2018 Framework says neutrality is supported by prudence: assets and income are not overstated and liabilities and expenses not understated, without deliberate understatement either.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-06", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Prudence allows a deliberate understatement of assets to protect users.\n2. Free from error means the information is perfectly accurate in all respects.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Deliberate understatement is bias and breaks neutrality, which prudence supports.", 1: "Free from error means no errors or omissions in the description and the process, not perfect accuracy.", 2: "Neither statement is correct." },
      why: "Prudence does not permit deliberate understatement. An estimate can be free from error if it is described as an estimate and the process was applied without error.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-07", o: "a1b", type: "mc", marks: 2, diff: 3,
      stem: "Bramley Co sells its factory to a bank for $6m, leases it back for 18 of its remaining 20 years and may buy it back after five years for $6m. Control has not passed to the bank. How should Bramley report the $6m to give a faithful representation?",
      options: ["As revenue, with a profit on the sale", "As a gain on disposal of the factory", "As a loan, keeping the factory as an asset", "As deferred income released over the lease"],
      answer: 2,
      wrong: { 0: "Selling a factory is not revenue, and the legal sale has no substance as a sale.", 1: "There is no disposal: Bramley keeps control of the factory.", 3: "The cash must be repaid if the factory is bought back; it is not income." },
      why: "Faithful representation reports substance over form. Bramley keeps control, so no sale has occurred: the factory stays as an asset and the $6m is a financial liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-08", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "What does the Conceptual Framework describe as the pervasive constraint on the information that financial reports can provide?",
      options: ["Materiality", "Cost", "Prudence", "Timeliness"],
      answer: 1,
      wrong: { 0: "Materiality is an aspect of relevance, not the pervasive constraint.", 2: "Prudence supports neutrality; it is not a constraint.", 3: "Timeliness is an enhancing characteristic." },
      why: "Cost is the pervasive constraint: the benefits of reporting information must justify the costs of providing and using it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-09", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about useful information true or false?",
      rows: ["Information about past events can be relevant.", "An estimate can never be a faithful representation.", "High measurement uncertainty can make an estimate less relevant.", "A complete depiction includes the explanations a user needs to understand it."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Past information has confirmatory value. A clearly described estimate can be faithful. Very high measurement uncertainty can reduce relevance. Completeness includes the descriptions and explanations needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-10", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the best example of information with confirmatory value?",
      options: ["This year's actual sales against last year's forecast", "A forecast of next year's sales", "The planned price of a new product", "The number of new shares the entity is allowed to issue"],
      answer: 0,
      wrong: { 1: "A forecast is used to predict, so it relates to predictive value.", 2: "A planned price is a plan, not feedback on earlier evaluations.", 3: "Authorised shares do not confirm or change earlier evaluations." },
      why: "Information has confirmatory value if it gives feedback on, so confirms or changes, earlier evaluations. Actual results set against an earlier forecast do exactly that.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-11", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following describe neutral information?",
      options: ["It is not slanted to make users react favourably", "It shows assets at the lowest possible amount", "It is selected and presented without bias", "It leaves out every uncertain item", "It is published within three months of the year end"],
      answer: [0, 2],
      wrong: { 1: "Deliberate understatement is bias, so it is not neutral.", 3: "Leaving out uncertain items makes information incomplete, not neutral.", 4: "Speed of publication is timeliness." },
      why: "A neutral depiction is without bias in the selection or presentation of information: it is not slanted, weighted or emphasised to change how users receive it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-12", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an enhancing qualitative characteristic?",
      options: ["Comparability", "Verifiability", "Understandability", "Materiality"],
      answer: 3,
      wrong: { 0: "Comparability is an enhancing characteristic.", 1: "Verifiability is an enhancing characteristic.", 2: "Understandability is an enhancing characteristic." },
      why: "The enhancing characteristics are comparability, verifiability, timeliness and understandability. Materiality is an entity-specific aspect of relevance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-13", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about the enhancing qualitative characteristics is correct?",
      options: ["They make information useful even if it is not relevant to users", "They cannot make irrelevant or unfaithful information useful", "They must all be maximised, whatever the cost", "They take priority over the fundamental characteristics"],
      answer: 1,
      wrong: { 0: "Information must first be relevant and faithful; enhancing characteristics cannot replace that.", 2: "They may be traded against each other and are limited by cost.", 3: "The fundamental characteristics come first." },
      why: "Enhancing characteristics improve information that is already relevant and faithfully represented. They cannot make information useful if it fails either fundamental characteristic.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-14", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which phrase best describes faithful representation?",
      options: ["Showing each transaction's legal form exactly", "Showing substance completely, neutrally and without error", "Showing the figure the auditor would choose", "Showing every asset and liability at its current market value"],
      answer: 1,
      wrong: { 0: "Faithful representation shows substance, not merely legal form.", 2: "It is a quality of the information, not the auditor's preference.", 3: "Faithful representation does not require any particular measurement basis." },
      why: "Faithful representation depicts the substance of an economic phenomenon, and a perfectly faithful depiction is complete, neutral and free from error.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-15", o: "a1b", type: "mc", marks: 2, diff: 3,
      stem: "Oriel Co omits from its notes a $40,000 payment to a company owned by a director. Oriel's profit is $9m. Why might the omission still be material?",
      options: ["Materiality depends on the item's nature, not only its size", "Every payment above $10,000 is material under IFRS Accounting Standards", "Material items are those above 5% of profit", "Payments to directors are never material"],
      answer: 0,
      wrong: { 1: "No IFRS sets a fixed amount at which an item becomes material.", 2: "The IASB sets no percentage threshold; materiality is entity-specific.", 3: "Related party payments are often material because of their nature." },
      why: "Materiality is judged by size, nature or both. A small payment to a director's company could influence users because of what it is, so its omission may be material.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-01", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 8, how is fair presentation presumed to be achieved in virtually all cases?",
      options: ["By measuring all assets and liabilities at fair value", "By applying IFRS, with extra disclosure where needed", "By following the tax rules of the country", "By choosing the policy that gives the lowest profit"],
      answer: 1,
      wrong: { 0: "IFRS uses several measurement bases; fair value is not required for all assets.", 2: "Tax rules do not decide fair presentation under IFRS.", 3: "Choosing the lowest profit is bias, not fair presentation." },
      why: "IAS 8 presumes that applying IFRS Accounting Standards, with additional disclosure when necessary, results in financial statements that achieve a fair presentation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-02", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Draycott Co uses an accounting policy that does not comply with IFRS. Its directors propose to explain the policy fully in the notes. Which statement is correct?",
      options: ["Full disclosure makes the policy acceptable", "The policy is acceptable if the auditor agrees", "Disclosure does not rectify an inappropriate policy", "The policy is acceptable if it is applied consistently"],
      answer: 2,
      wrong: { 0: "IAS 8 says inappropriate policies are not rectified by disclosure.", 1: "An auditor's agreement does not change IFRS requirements.", 3: "Consistency does not make a non-compliant policy acceptable." },
      why: "IAS 8 states that inappropriate accounting policies are not rectified either by disclosing the policies used or by notes or explanatory material.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-03", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. An entity may describe its statements as complying with IFRS only if they comply with all its requirements.\n2. IAS 8 allows a departure from a standard whenever management believes another treatment is better.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "A departure is allowed only in extremely rare cases where compliance would be so misleading that it conflicts with the objective of financial statements.", 2: "Statement 2 is wrong: management's preference is not enough.", 3: "Statement 1 is correct under IAS 8." },
      why: "A statement of compliance needs compliance with all requirements. The override is for extremely rare cases, not for management's preferences.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-04", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "In an extremely rare case, Ashdown Co departs from a requirement of a standard. Which TWO of the following must it disclose?",
      options: ["The nature of the departure and why compliance would mislead", "The names of the directors who approved it", "The financial effect of the departure for each period", "The fee paid to its auditor for the year", "A full second set of statements without it"],
      answer: [0, 2],
      wrong: { 1: "IAS 8 does not require the names of approving directors for an override.", 3: "Audit fees are not part of the override disclosures.", 4: "A second full set of statements is not required." },
      why: "IAS 8 requires disclosure of the standard departed from, the nature of the departure, the treatment the standard would need, why it would mislead, the treatment adopted and its financial effect for each period presented.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-05", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about fair presentation true or false?",
      rows: ["It can require disclosures beyond those a standard demands.", "An override may be used even where local law prohibits it.", "It requires the substance of transactions to be reported.", "A departure from IFRS is acceptable if it raises reported profit."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Extra disclosure is required where a standard's requirements alone are not enough. Where the regulatory framework prohibits departure, the entity complies and discloses instead. Substance is reported. A departure is never justified by its effect on profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-06", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "On 30 December Glenmara Co sells maturing wine costing $2m to a bank for $3.5m and must buy it back in two years for $4.2m. How should Glenmara treat the transaction at the year end?",
      options: ["Revenue of $3.5m, with cost of sales of $2m recognised", "Revenue of $3.5m and a liability of $0.7m", "Keep inventory of $2m and record a loan of $3.5m", "Remove the inventory and disclose the buy-back"],
      answer: 2,
      wrong: { 0: "This follows the legal form; the bank never gains control.", 1: "There is no sale, so no revenue; the obligation is the full amount to be repaid.", 3: "Glenmara keeps control, so the wine stays in inventory." },
      why: "A repurchase at more than the selling price is a financing arrangement under IFRS 15: the wine stays in inventory and the $3.5m is a loan, the $0.7m difference being interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-07", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following explain why following IFRS to the letter may still not give a faithful picture?",
      options: ["Standards cannot foresee every kind of transaction", "IFRS requires every asset to be held at historical cost", "Deals can be structured to fall just outside a rule's wording", "IFRS does not allow preparers to use judgement", "Auditors do not check compliance with IFRS"],
      answer: [0, 2],
      wrong: { 1: "IFRS allows several measurement bases, including fair value and revaluation.", 3: "IFRS requires a great deal of judgement.", 4: "Auditors do report on whether statements comply with the framework used." },
      why: "Standards are written for known transactions, and their wording can be exploited by structuring deals around it. Fair presentation therefore needs substance and judgement, not only compliance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-08", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Arranging items so that they meet the letter of a standard while hiding their economic effect is called ________. Which words correctly complete this sentence?",
      options: ["creative accounting", "neutral presentation", "materiality", "fair presentation"],
      answer: 0,
      wrong: { 1: "Neutral presentation is free from bias, the opposite of what is described.", 2: "Materiality concerns whether information could influence decisions.", 3: "Fair presentation is the opposite: showing substance faithfully." },
      why: "Creative accounting uses the wording of rules, or gaps in them, to show what management wants rather than economic reality.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-09", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a creative accounting technique?",
      options: ["Structuring borrowing so the debt is off the statement of financial position", "Recognising revenue before the performance obligation is met", "Depreciating assets over their expected useful lives", "Over-providing in a good year and releasing it in a bad year"],
      answer: 2,
      wrong: { 0: "Off-balance-sheet finance hides debt and is a classic technique.", 1: "Early revenue recognition overstates performance.", 3: "Profit smoothing through provisions misstates each year's results." },
      why: "Depreciating over expected useful lives is what IAS 16 requires. The other three distort the picture while appearing to follow the rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-10", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "Sven, finance director of Lumio Co, sets up Vantor Co to hold $20m of Lumio's borrowings. Lumio owns none of Vantor's shares but directs all its activities and bears all its gains and losses. What gives a faithful picture in Lumio's group statements?",
      options: ["Leave Vantor out, as Lumio owns no shares", "Consolidate Vantor, as Lumio controls it", "Disclose Vantor as a related party only", "Treat Vantor as an associate"],
      answer: 1,
      wrong: { 0: "IFRS 10 control does not need shares; leaving Vantor out hides the debt.", 2: "Disclosure alone leaves $20m of group debt off the statements.", 3: "Lumio has control, not just significant influence." },
      why: "Under IFRS 10, control is power over the investee, exposure to its variable returns and the ability to use the power to affect them. Lumio has all three, so Vantor is a subsidiary.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-11", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "When does IAS 8 require an entity to depart from a requirement of a standard?",
      options: ["When following it would reduce profit materially", "When the directors and auditors both agree to it", "In extremely rare cases where following it would defeat the objective", "Whenever the entity has applied the requirement inconsistently in the past"],
      answer: 2,
      wrong: { 0: "The effect on profit is no reason to depart from a standard.", 1: "Agreement between directors and auditors does not create a right to depart.", 3: "Inconsistent application is an error to correct, not a reason to depart." },
      why: "The override applies only in extremely rare circumstances where compliance would be so misleading that it conflicts with the objective of financial statements, and the relevant regulatory framework requires or does not prohibit departure.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-12", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about fair presentation under IAS 8.\n1. Additional disclosure is needed when the requirements of a standard are not enough for users to understand an effect.\n2. Fair presentation requires an entity to select and apply its accounting policies under the IAS 8 rules on policies.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: fair presentation includes choosing policies under the IAS 8 rules.", 1: "Statement 1 is also correct: extra disclosure is part of fair presentation.", 3: "Both statements are correct." },
      why: "IAS 8 says fair presentation requires selecting and applying policies under IAS 8, presenting information that is relevant and reliable, and giving extra disclosures where specific requirements are not enough.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-13", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Ferrow Co repays its overdraft on 30 June, its year end, using a loan from its parent, and the parent takes the money back on 2 July. Which characteristic of useful information does this arrangement most undermine?",
      options: ["Faithful representation", "Timeliness", "Verifiability", "Understandability"],
      answer: 0,
      wrong: { 1: "The statements can still be published on time.", 2: "The year-end balances can be checked; the problem is what they show.", 3: "The figures may be clear but still misleading." },
      why: "This is window dressing: the year-end position does not depict the entity's normal borrowing, so the statements are not a faithful representation of its substance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-14", o: "a1c", type: "match", marks: 2, diff: 3,
      stem: "For each arrangement, would reporting it by its legal form alone give a faithful picture?",
      rows: ["A sale of goods to a customer who takes control on delivery", "A 'sale' of land with a duty to buy it back at a higher price", "Equipment leased for its whole useful life, shown only as rent", "A bank loan shown as a liability"],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "Where form and substance agree, as in an ordinary sale or a loan, form is fine. A sale with a duty to repurchase is financing, and a lease over the whole life gives a right-of-use asset and a lease liability under IFRS 16.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-01", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "Under the Conceptual Framework, for which users are financial reports prepared?",
      options: ["Users with no business knowledge who read them through only once", "Users with reasonable business knowledge who study them", "Qualified accountants and auditors only", "The directors of the reporting entity"],
      answer: 1,
      wrong: { 0: "The Framework assumes reasonable knowledge and diligent review.", 2: "Users need reasonable knowledge, not professional qualifications.", 3: "Directors are not the primary users." },
      why: "Financial reports are prepared for users who have a reasonable knowledge of business and economic activities and who review and analyse the information diligently.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-02", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Some economic phenomena are complex and cannot be made easy to understand. What does the Conceptual Framework say about leaving them out of financial reports?",
      options: ["They should be left out to keep reports understandable", "They should be included only if users ask for them", "They should be reported only if verified directly", "Leaving them out would make reports incomplete"],
      answer: 3,
      wrong: { 0: "Leaving them out harms completeness, a part of faithful representation.", 1: "Primary users cannot demand information directly; that is why general purpose reports exist.", 2: "Indirect verification is also acceptable." },
      why: "Excluding complex information might make reports easier to understand, but they would be incomplete and potentially misleading. Users may need an adviser for such matters.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-03", o: "a1d", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following direct or indirect verification?",
      rows: ["Counting the cash held in the safe", "Recalculating inventory cost from quantities and FIFO prices", "Counting the units of a product held in the warehouse", "Checking a depreciation charge from cost, life and method"],
      cols: ["Direct", "Indirect"],
      answer: [0, 1, 0, 1],
      why: "Direct verification observes the item itself. Indirect verification checks the inputs to a model or formula and recalculates the output with the same method.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-04", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Verifiability means that different knowledgeable and independent observers could reach ________ that a depiction is a faithful representation. Which words correctly complete this sentence?",
      options: ["exact and complete agreement", "agreement with the entity's auditor", "consensus, if not full agreement,", "the same single point figure"],
      answer: 2,
      wrong: { 0: "The Framework says consensus is enough; complete agreement is not needed.", 1: "Verifiability concerns independent observers generally, not one auditor.", 3: "Quantified information need not be a single point estimate." },
      why: "Verifiability means observers could reach consensus, although not necessarily complete agreement, that the depiction is faithful. A range with probabilities can also be verified.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-05", o: "a1d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following make financial information more understandable?",
      options: ["Classifying and characterising it clearly", "Leaving out complex transactions", "Presenting it clearly and concisely", "Writing for users with no business knowledge", "Reporting only round numbers"],
      answer: [0, 2],
      wrong: { 1: "Leaving out complex items makes reports incomplete.", 3: "Users are assumed to have reasonable business knowledge.", 4: "Rounding is a presentation choice; round figures alone do not create understanding." },
      why: "The Framework says classifying, characterising and presenting information clearly and concisely makes it understandable.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-06", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Quantified information must be a single point estimate to be verifiable.\n2. Some forward-looking information may not be verifiable until a future period.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a range of amounts and their probabilities can be verified.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: some explanations and forecasts can be checked only later." },
      why: "Verifiable information need not be a single figure. Forward-looking information may be verifiable only later, so disclosing its assumptions and methods helps users.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-07", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an example of indirect verification?",
      options: ["Recalculating interest from the loan balance and rate", "Counting the inventory held at the year end", "Inspecting a delivery vehicle the entity owns at the year end", "Counting the notes and coins in the till"],
      answer: 0,
      wrong: { 1: "Counting items is direct observation.", 2: "Inspecting the asset itself is direct verification.", 3: "Counting cash is the Framework's own example of direct verification." },
      why: "Indirect verification checks the inputs to a formula, here the loan balance and interest rate, and recalculates the output with the same method.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-08", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about understandability is correct?",
      options: ["Some users may need an adviser to understand complex matters", "Reports should avoid every technical accounting term", "Understandable information is always short", "Information that is hard to understand must be left out of the reports"],
      answer: 0,
      wrong: { 1: "Technical terms may be needed; users have reasonable knowledge.", 2: "Concise presentation helps, but completeness can need length.", 3: "Complex information must still be reported." },
      why: "The Framework accepts that even well-informed, diligent users may sometimes need an adviser to understand information about complex economic phenomena.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-09", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about understandability and verifiability true or false?",
      rows: ["Understandable reports avoid all technical terms.", "Clear classification of items helps understanding.", "A range of amounts with probabilities can be verified.", "Verifiability requires every observer to reach the same figure."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Users have reasonable knowledge, so technical terms are allowed. Classifying clearly aids understanding. Verifiability needs consensus, not complete agreement, and a range can be verified.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-10", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "Which of these does NOT make financial information more understandable?",
      options: ["Grouping similar items together", "Explaining unusual items fully in the notes", "Removing immaterial clutter", "Leaving out a complex derivative contract"],
      answer: 3,
      wrong: { 0: "Grouping similar items is classifying clearly.", 1: "Explanation helps users understand.", 2: "Removing clutter makes presentation more concise." },
      why: "Leaving out a complex item would make the report incomplete and possibly misleading; understandability is achieved by classifying and presenting clearly, not by omission.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-11", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Verifiability helps to assure users that information ________. Which words correctly complete this sentence?",
      options: ["is available to them in time for their decisions", "faithfully represents what it claims to show", "can be compared with other entities", "has been approved by the board"],
      answer: 1,
      wrong: { 0: "That is timeliness.", 2: "That is comparability.", 3: "Board approval is not what verifiability means." },
      why: "Verifiability helps assure users that information faithfully represents the economic phenomena it purports to represent.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-12", o: "a1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following amounts can most easily be verified directly?",
      options: ["The balance on a bank account", "The value in use of a factory", "The number of units of inventory held", "The fair value of an unlisted share from a model", "The useful life of a new machine"],
      answer: [0, 2],
      wrong: { 1: "Value in use rests on forecast cash flows and a discount rate, so it is verified indirectly at best.", 3: "A model's output is checked indirectly, through its inputs.", 4: "A useful life is a judgement about the future." },
      why: "A bank balance and the units held can be observed or confirmed directly. Model outputs, forecasts and judgements can only be checked indirectly.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-13", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "Redwick Co's annual report is full of jargon and long notes with no headings. Which enhancing qualitative characteristic is most at risk?",
      options: ["Timeliness", "Comparability", "Verifiability", "Understandability"],
      answer: 3,
      wrong: { 0: "Timeliness concerns when the report is available.", 1: "Comparability concerns similarities and differences between items.", 2: "Verifiability concerns whether figures can be checked." },
      why: "Understandability depends on classifying, characterising and presenting information clearly and concisely; jargon and unstructured notes work against it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-14", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Hasan, an analyst, takes the cost, useful life and method from Pelham Co's notes and recalculates its depreciation charge, getting the figure reported. What has Hasan carried out?",
      options: ["Direct verification", "Indirect verification", "A test of timeliness", "A test of materiality"],
      answer: 1,
      wrong: { 0: "Depreciation cannot be observed directly.", 2: "Timeliness is about when information is available.", 3: "Materiality is about whether the item could influence users." },
      why: "Checking the inputs to a formula and recalculating the output with the same method is indirect verification.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-01", o: "a1e", type: "num", marks: 2, diff: 2,
      stem: "In 20X6 Lisle Co changes its inventory cost formula from FIFO to weighted average, giving more relevant information. Its 20X6 statements show 20X5 comparatives. By how much must retained earnings at 1 January 20X5 be reduced? Ignore tax. Give your answer to the nearest $.",
      table: {
        caption: "Inventory at each date",
        head: ["Date", "FIFO $", "Weighted average $"],
        rows: [["31 December 20X4", 268000, 251000], ["31 December 20X5", 312000, 284000]]
      },
      answer: { value: 17000, dp: 0, unit: "$" },
      steps: ["A change of cost formula is a change of accounting policy, applied retrospectively.", "The opening balance of equity of the earliest period presented (1 January 20X5) is restated.", "Profit up to 31 December 20X4 falls by the fall in closing inventory at that date.", "Reduction = $268,000 - $251,000 = $17,000."],
      why: "Retrospective application adjusts the opening retained earnings of the earliest period presented for the cumulative effect of the new policy on earlier periods.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-02", o: "a1e", type: "mc", marks: 2, diff: 3,
      stem: "In 20X6 Tarrant Co changes its inventory cost formula from FIFO to weighted average, giving more relevant information. Its 20X6 statements show 20X5 comparatives. Profit for 20X5 was first reported as $710,000 under FIFO. What is the restated profit for 20X5? Ignore tax.",
      table: {
        caption: "Inventory at each date",
        head: ["Date", "FIFO $", "Weighted average $"],
        rows: [["31 December 20X4", 194000, 205000], ["31 December 20X5", 236000, 222000]]
      },
      options: ["$696,000", "$685,000", "$707,000", "$699,000"],
      answer: 1,
      wrong: { 0: "This adjusts only for the fall in closing inventory ($14,000), forgetting that higher opening inventory raises cost of sales by $11,000.", 2: "This treats the higher opening inventory as raising profit, but a higher opening inventory raises cost of sales.", 3: "This adjusts only for the higher opening inventory and ignores the fall in closing inventory." },
      why: "Higher opening inventory raises 20X5 cost of sales by $11,000; lower closing inventory raises it by $14,000. Profit falls by $25,000: $710,000 - $25,000 = $685,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-03", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Kinross Co bought a machine on 1 January 20X3 for $120,000, depreciated straight line over 10 years with no residual value. On 1 January 20X7 it decides the machine has only three years of life left. What is the depreciation charge for 20X7?",
      options: ["$12,000", "$40,000", "$24,000", "$18,000"],
      answer: 2,
      wrong: { 0: "This keeps the old charge; a change in estimate takes effect from the date of change.", 1: "This spreads the original cost over three years, ignoring four years of depreciation already charged.", 3: "This spreads the remaining carrying amount over four years instead of three." },
      why: "A change in useful life is a change in estimate, applied prospectively. Carrying amount = $120,000 - 4 x $12,000 = $72,000; over three years = $24,000 a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-04", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "Under IAS 8 and IAS 16, is each change a change of accounting policy or a change in accounting estimate?",
      rows: ["Changing the inventory cost formula from FIFO to weighted average", "Revising the useful life of a fleet of vans", "Changing depreciation from straight line to reducing balance", "Moving investment property from the cost model to the fair value model"],
      cols: ["Accounting policy", "Accounting estimate"],
      answer: [0, 1, 1, 0],
      why: "Cost formulas and the IAS 40 model are policies, so a change is retrospective. IAS 16 treats a change in useful life or in depreciation method as a change in estimate, applied prospectively.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-05", o: "a1e", type: "num", marks: 2, diff: 3,
      stem: "Hollin Co bought an investment property on 1 January 20X4 for $2,000,000 and used the cost model, depreciating it over 40 years. In 20X6 it changes to the fair value model and restates 20X5. Fair values: $2,300,000 at 31 December 20X4 and $2,450,000 at 31 December 20X5. By how much does restated profit for 20X5 differ from the profit first reported? Ignore tax. Give your answer to the nearest $.",
      answer: { value: 200000, dp: 0, unit: "$" },
      steps: ["Under the cost model 20X5 had depreciation of $2,000,000 / 40 = $50,000.", "Under the fair value model there is no depreciation, so add back $50,000.", "The fair value gain for 20X5 = $2,450,000 - $2,300,000 = $150,000, recognised in profit.", "Restated profit is higher by $50,000 + $150,000 = $200,000."],
      why: "Moving from the cost to the fair value model under IAS 40 is a change of policy applied retrospectively: depreciation is removed and fair value changes go to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-06", o: "a1e", type: "mc", marks: 2, diff: 3,
      stem: "Corbel Co bought an investment property on 1 January 20X3 for $1,500,000 and used the cost model, depreciating it over 50 years. In 20X6 it changes to the fair value model and restates 20X5. The property's fair value was $1,720,000 at 31 December 20X4. By how much do retained earnings at 1 January 20X5 increase on restatement? Ignore tax.",
      options: ["$220,000", "$250,000", "$280,000", "$310,000"],
      answer: 2,
      wrong: { 0: "This compares fair value with the original cost and forgets that depreciation charged under the cost model is reversed.", 1: "This adds back only one year of depreciation; 20X3 and 20X4 both fall before 1 January 20X5.", 3: "This adds back three years of depreciation, but 20X5 is restated in its own year, not in opening retained earnings." },
      why: "Depreciation was $1,500,000 / 50 = $30,000 a year. At 31 December 20X4 the cost model gave $1,500,000 - $60,000 = $1,440,000 against a fair value of $1,720,000, so opening retained earnings rise by $280,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-07", o: "a1e", type: "num", marks: 2, diff: 2,
      stem: "In 20X6 Pardoe Co finds that its closing inventory at 31 December 20X5 was overstated by $36,000 through a counting error. The 20X5 profit was first reported as $510,000. What is the restated profit for 20X5 in the 20X6 comparatives? Ignore tax. Give your answer to the nearest $.",
      answer: { value: 474000, dp: 0, unit: "$" },
      steps: ["A material prior period error is corrected retrospectively by restating the comparatives.", "Overstated closing inventory understated 20X5 cost of sales by $36,000.", "Restated 20X5 profit = $510,000 - $36,000 = $474,000."],
      why: "IAS 8 corrects material prior period errors retrospectively, restating the comparative amounts for the period in which the error occurred.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-08", o: "a1e", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 8, when may an entity change an accounting policy voluntarily?",
      options: ["When the change raises reported profit", "When the new policy is easier to apply", "When the change gives reliable and more relevant information", "When a major competitor in the same industry has adopted it too"],
      answer: 2,
      wrong: { 0: "The effect on profit is no ground for changing a policy.", 1: "Ease of application is not a ground in IAS 8.", 3: "Other entities' choices do not justify a change on their own." },
      why: "IAS 8 allows a change only if a standard requires it or if the change results in reliable and more relevant information about the entity's position, performance or cash flows.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-09", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Consistency is the same thing as comparability.\n2. Comparability means that different items should be made to look alike.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Consistency helps achieve comparability but is not the same thing.", 1: "Comparability is not uniformity: unlike things must look different.", 2: "Neither statement is correct." },
      why: "Consistency means using the same methods; comparability is the goal it serves. Comparability is not uniformity: like things should look alike and different things different.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-10", o: "a1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are NOT changes of accounting policy under IAS 8?",
      options: ["Applying a policy to a new kind of transaction not met before", "Changing the inventory cost formula", "Changing from the cost to the fair value model for investment property", "Applying a policy to an item that was immaterial before", "Changing the measurement basis of a class of assets voluntarily"],
      answer: [0, 3],
      wrong: { 1: "A new cost formula is a change of policy.", 2: "Changing the IAS 40 model is a change of policy.", 4: "A voluntary change of measurement basis is a change of policy." },
      why: "IAS 8 excludes a policy for transactions that differ in substance from those before, and a new policy for transactions that did not occur before or were immaterial.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-11", o: "a1e", type: "mc", marks: 2, diff: 1,
      stem: "Information available to decision-makers in time to influence their decisions is said to have which quality?",
      options: ["Verifiability", "Timeliness", "Relevance", "Consistency"],
      answer: 1,
      wrong: { 0: "Verifiability concerns whether information can be checked.", 2: "Relevance is wider: timeliness enhances relevant information.", 3: "Consistency is using the same methods over time." },
      why: "Timeliness means having information available to decision-makers in time to be capable of influencing their decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-12", o: "a1e", type: "mc", marks: 2, diff: 3,
      stem: "Selby Co adopts the revaluation model for its land for the first time. How does IAS 8 apply to this change?",
      options: ["It is treated as a revaluation under IAS 16, not restated", "It is a change of estimate, applied prospectively", "It is applied retrospectively and the comparatives restated", "It is a prior period error, corrected retrospectively"],
      answer: 0,
      wrong: { 1: "The revaluation model is a policy choice, not an estimate.", 2: "IAS 8 excludes the first adoption of revaluation; it is dealt with by IAS 16.", 3: "Nothing was wrong with the earlier statements." },
      why: "IAS 8 says the initial application of a policy to revalue assets under IAS 16 or IAS 38 is a change of policy dealt with as a revaluation under those standards, not retrospectively.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-13", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about timeliness and comparability true or false?",
      rows: ["Older information is never useful.", "Comparability needs at least two items to compare.", "Restating comparatives after a policy change helps comparability.", "Consistency of methods helps achieve comparability."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Older information is usually less useful but can stay useful for trends. Comparability needs two or more items. Restated comparatives use the same policy for both years. Consistency is a means to comparability.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-14", o: "a1e", type: "num", marks: 2, diff: 2,
      stem: "Wenlock Co changes its inventory cost formula in 20X6 and restates 20X5. Inventory at 31 December 20X5 was $186,000 under the old formula and $201,000 under the new. Inventory at 31 December 20X4 was $150,000 under both. By how much does the restated profit for 20X5 rise? Ignore tax. Give your answer to the nearest $.",
      answer: { value: 15000, dp: 0, unit: "$" },
      steps: ["Opening inventory for 20X5 is the same under both formulas, so it has no effect.", "Closing inventory rises by $201,000 - $186,000 = $15,000.", "Higher closing inventory lowers cost of sales, so 20X5 profit rises by $15,000."],
      why: "Under retrospective application the new formula is applied to both opening and closing inventory. Only closing inventory differs, so profit rises by the increase in closing inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-15", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "When may an entity skip retrospective application of a new accounting policy under IAS 8?",
      options: ["When the change reduces profit", "When it is impracticable to determine the effects", "When the entity has changed its auditor", "When the comparative figures have already been audited"],
      answer: 1,
      wrong: { 0: "The direction of the effect is irrelevant.", 2: "A change of auditor has no bearing on how a policy change is applied.", 3: "Audited comparatives are still restated." },
      why: "Retrospective application is required except to the extent that it is impracticable to determine the period-specific or cumulative effects of the change.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: cases in the specimen's style, and a grid whose rows share one answer
    {
      id: "a1a-16", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Tomas Ferreira is the finance director of Quillon Co, which reports under its country's national rules. Those rules are a long list of detailed requirements with no statement of the principles behind them. Quillon has started selling a new kind of loyalty token, and no rule covers it. Tomas says the country should adopt a conceptual framework. Which of the following is the main benefit a framework would give him in this situation?",
      options: [
        "Principles from which a treatment for the new token can be reasoned",
        "A binding rule for the token that overrides every national standard",
        "An end to the need for any further standards to be written",
        "The same treatment for the token in every country that uses it"
      ],
      answer: 0,
      wrong: { 1: "A conceptual framework is not a standard and does not override standards; it guides where no standard applies.", 2: "Standards are still needed; the framework is the base on which they are written.", 3: "A framework in one country cannot make other countries account the same way." },
      why: "A conceptual framework sets out the principles (objective, qualitative characteristics, elements, recognition and measurement) from which a consistent treatment can be worked out when no rule covers a transaction.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-15", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Priya Nandakumar is reviewing the draft financial statements of Halvard Co. The directors have left out a note on a complex derivative because they fear readers will not understand it. Separately, two independent valuers given the same data valued Halvard's investment property within 2% of each other. Consider these statements. 1: Leaving out the derivative note makes the statements more understandable as the Conceptual Framework means it. 2: The valuers' close agreement is evidence that the valuation is verifiable. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Complex matters must not be left out to make the statements easier to read: that would make them incomplete and possibly misleading.", 2: "Statement 1 is wrong: understandability does not allow complex but relevant information to be omitted.", 3: "Statement 2 is right: different knowledgeable, independent observers reaching close agreement is what verifiability means." },
      why: "Understandability assumes users with reasonable knowledge who study the information with care; complex items are explained, not left out. Verifiability means independent, knowledgeable observers could reach consensus, though not necessarily complete agreement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-16", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Is each of these an enhancing qualitative characteristic of useful financial information under the Conceptual Framework?",
      rows: ["Comparability", "Verifiability", "Timeliness", "Understandability"],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 0],
      why: "The Conceptual Framework names exactly four enhancing qualitative characteristics: comparability, verifiability, timeliness and understandability. Relevance and faithful representation are the two fundamental ones.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a1-01", area: "a",
      o: ["a1a", "a1b", "a1c", "a1e"],
      scenario: "Harrowgate Co prepares its financial statements to 31 December under IFRS Accounting Standards. At a board meeting in January 20X7 the directors discuss four matters. First, the chief executive wants the statements to 'show what the company is worth'. Second, a director asks whether a small payment to a company owned by her husband needs to be disclosed. Third, the finance director proposes to change the inventory cost formula from FIFO to weighted average for 20X6, saying it gives more relevant information; 20X5 will be shown as comparatives. Fourth, the sales director wants to report a year-end 'sale' of goods to a finance house, which Harrowgate must buy back next year at a higher price, as revenue.",
      table: {
        caption: "Closing inventory under each cost formula",
        head: ["Formula", "20X5 $'000", "20X4 $'000"],
        rows: [
          ["FIFO", 640, 590],
          ["Weighted average", 612, 575]
        ]
      },
      items: [
        {
          id: "mtq-a1-01-1", type: "mc", marks: 2, diff: 1,
          stem: "What does the Conceptual Framework say about the chief executive's wish?",
          options: ["Financial statements are designed to show the value of the entity", "They help users estimate value but are not designed to show it", "They show value if all assets are at fair value", "They show value only for listed companies"],
          answer: 1,
          wrong: { 0: "The Framework says general purpose reports are not designed to show the value of the entity.", 2: "Even fair values of individual assets do not add up to the value of the entity.", 3: "Listing makes no difference to the objective." },
          why: "General purpose financial reports give information that helps users estimate the value of the entity, but they are not designed to show that value.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Which concept explains why the small payment to the director's husband's company may need disclosure?",
          options: ["Materiality judged by the item's nature", "Prudence when judging an uncertain matter", "Timeliness of the information", "Verifiability of the payment"],
          answer: 0,
          wrong: { 1: "Prudence concerns caution in judgements, not whether an item should be disclosed.", 2: "Timeliness concerns when information is available.", 3: "The payment can be checked; that does not decide whether it is disclosed." },
          why: "Materiality is judged by size, nature or both. A small related party payment may influence users because of its nature, so it can be material.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-3", type: "num", marks: 2, diff: 2,
          stem: "By how much should retained earnings at 1 January 20X5 be reduced when the new cost formula is applied? Give your answer in $'000.",
          answer: { value: 15, dp: 0, unit: "$'000" },
          steps: ["The change is applied retrospectively to the earliest period presented, 20X5.", "Retained earnings at 1 January 20X5 reflect inventory at 31 December 20X4.", "Reduction = $590,000 - $575,000 = $15,000, so 15 in $'000."],
          why: "A voluntary change of policy adjusts the opening balance of equity of the earliest period presented for its cumulative effect on earlier periods.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-4", type: "mc", marks: 2, diff: 3,
          stem: "By how much are retained earnings at 31 December 20X5, shown as the comparative in the 20X6 statements, reduced by the change of cost formula?",
          options: ["$13,000", "$15,000", "$28,000", "$43,000"],
          answer: 2,
          wrong: { 0: "This is only the effect on 20X5 profit; the cumulative effect of earlier years is also in retained earnings.", 1: "This is the effect on retained earnings at 1 January 20X5, before 20X5's own effect.", 3: "This adds the opening and closing differences, but the opening difference reverses through 20X5 cost of sales." },
          why: "Retained earnings at a date carry the cumulative effect of the policy up to that date, which equals the difference in inventory then: $640,000 - $612,000 = $28,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the sales director's proposal are correct?",
          options: ["Reporting revenue would follow the legal form, not the substance", "The goods should stay in inventory and the cash be shown as a loan", "The sale is acceptable if it is disclosed in the notes", "Revenue should be recognised but the profit deferred", "The goods should be written off as sold"],
          answer: [0, 1],
          wrong: { 2: "Disclosure does not rectify an inappropriate treatment.", 3: "There is no sale, so no revenue at all.", 4: "Harrowgate keeps control of the goods, so they remain its inventory." },
          why: "A sale with a duty to buy back at a higher price is a financing arrangement under IFRS 15. Faithful representation keeps the goods in inventory and shows the cash received as a liability.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
