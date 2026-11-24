// ACCA FA part D9: Provisions and contingencies (IAS 37). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d9 = {
  lessons: {
    d9a: {
      cap: "Provisions defined",
      tldr: "A provision is a liability of uncertain timing or amount; contingent items are possible obligations or assets that wait on future events.",
      icon: "shield",
      points: [
        { h: "What a liability is", t: "A **liability** is a present obligation of the entity, arising from **past events**, to transfer economic resources (usually cash) to someone else." },
        { h: "Provision", t: "A **provision** is a liability whose **timing or amount is uncertain**: a warranty, a damages claim, a duty to restore a site. It is still a liability, recognised in the statement of financial position." },
        { h: "Not an accrual", t: "An **accrual** (electricity used, not yet billed) is a liability too, but its amount is far more certain. Provisions are the liabilities where an **estimate** does real work." },
        { h: "Legal or constructive", t: "An obligation may be **legal** (from a contract or the law) or **constructive**: the entity's published policy or established practice has led others to expect, validly, that it will pay." },
        { h: "The obligating event", t: "The **past event** must leave the entity no realistic way to avoid paying. A plan, a budget or an unannounced board decision is not one: the entity can still change its mind." },
        { h: "Contingent liability", t: "A **possible obligation** from past events, confirmed only by uncertain future events the entity does not wholly control; or a **present obligation** where an outflow is not probable or cannot be measured reliably." },
        { h: "Contingent asset", t: "A **possible asset** from past events, confirmed only by uncertain future events the entity does not wholly control, such as a claim it is pursuing in court." }
      ],
      visual: {
        kind: "compare", title: "Three items under IAS 37",
        cols: ["What it is", "From past events?", "In the statements"],
        rows: [
          { h: "Provision", cells: ["Present obligation, uncertain timing or amount", "Yes", "Recognised as a liability"] },
          { h: "Contingent liability", cells: ["Possible obligation, or outflow not probable", "Yes", "Note, unless remote"] },
          { h: "Contingent asset", cells: ["Possible asset awaiting future events", "Yes", "Note, only if probable"] }
        ]
      },
      terms: [
        { t: "Provision", d: "A liability of uncertain timing or amount." },
        { t: "Liability", d: "A present obligation, arising from past events, to transfer economic resources." },
        { t: "Constructive obligation", d: "An obligation created by an entity's own policy, statement or past practice that others validly rely on." },
        { t: "Obligating event", d: "A past event that leaves the entity no realistic alternative to settling the obligation." },
        { t: "Contingent liability", d: "A possible obligation awaiting uncertain future events, or a present obligation whose outflow is not probable or not measurable reliably." },
        { t: "Contingent asset", d: "A possible asset from past events whose existence awaits uncertain future events outside the entity's full control." }
      ],
      example: {
        scenario: "At its year end Wrenfield Ltd has four matters: a customer's injury claim its lawyers expect it to lose, a claim it is making against a supplier that it will probably win, a guarantee it gave for another company's loan (a call on it is possible, not probable), and a plan to repaint its stores next spring.",
        steps: [
          "Injury claim: a present obligation from a past event (the injury), outflow probable: a provision.",
          "Claim against the supplier: a possible inflow from a past event that awaits the court: a contingent asset.",
          "Guarantee: whether Wrenfield must pay depends on a future default: a contingent liability.",
          "Repainting: no past event obliges Wrenfield; it can cancel the plan: none of the three."
        ],
        answer: "One provision, one contingent asset, one contingent liability, and the repainting plan is not an IAS 37 item at all."
      },
      traps: [
        { wrong: "A provision is a reserve set aside from profits.", right: "It is a liability owed to someone else, not a part of equity." },
        { wrong: "Only a legal duty creates an obligation.", right: "A constructive obligation from policy or past practice counts too." },
        { wrong: "A decision to spend money next year is an obligation.", right: "Without a past obligating event the entity can still avoid the spending." },
        { wrong: "A contingent liability is a small provision.", right: "It is not recognised at all; it is at most disclosed in a note." }
      ],
      check: {
        q: "Which term describes a liability of uncertain timing or amount?",
        options: ["Provision", "Contingent asset", "Accrual"],
        answer: 0,
        why: "IAS 37 calls a liability whose timing or amount is uncertain a provision; an accrual is far more certain."
      }
    },
    d9b: {
      cap: "Recognise or disclose",
      tldr: "Provide when an outflow is probable and measurable; disclose contingent liabilities unless remote, contingent assets if probable.",
      icon: "scale",
      points: [
        { h: "Three tests", t: "Recognise a provision only when all three hold: a **present obligation** from a past event, an outflow of resources is **probable**, and a **reliable estimate** can be made." },
        { h: "Probable", t: "**Probable** means more likely than not. It is a lower bar than virtually certain, which is close to certainty." },
        { h: "Liabilities by likelihood", t: "Outflow **probable**: recognise a provision. **Possible**: disclose a contingent liability in a note. **Remote**: neither recognise nor disclose." },
        { h: "Assets by likelihood", t: "Inflow **virtually certain**: no longer contingent, recognise the asset. **Probable**: disclose a contingent asset in a note. **Possible or remote**: nothing." },
        { h: "Why the asymmetry", t: "Losses are recognised once probable, gains only once virtually certain: recognising a gain that may never arrive would overstate assets and profit." },
        { h: "No provision for these", t: "**Future operating losses**, planned repairs or refurbishment and training next year: no past event obliges the entity, so no provision is made." },
        { h: "Review every year end", t: "Contingent items are reassessed at each year end. A contingent liability that becomes probable (and measurable) becomes a provision, charged to profit or loss in that year." }
      ],
      visual: {
        kind: "compare", title: "Treatment by likelihood",
        cols: ["Liability (outflow)", "Asset (inflow)"],
        rows: [
          { h: "Virtually certain", cells: ["Recognise a provision", "Recognise the asset"] },
          { h: "Probable", cells: ["Recognise a provision", "Disclose a contingent asset"] },
          { h: "Possible", cells: ["Disclose a contingent liability", "No recognition or disclosure"] },
          { h: "Remote", cells: ["No recognition or disclosure", "No recognition or disclosure"] }
        ]
      },
      terms: [
        { t: "Probable", d: "More likely than not to happen." },
        { t: "Possible", d: "Could happen, but not more likely than not, and not remote." },
        { t: "Remote", d: "So unlikely that it needs no mention at all." },
        { t: "Virtually certain", d: "So likely that the item is treated as certain; for a gain, the point at which an asset is recognised." },
        { t: "Reliable estimate", d: "An amount that can be measured well enough to recognise; IAS 37 expects this to be possible in all but very rare cases." }
      ],
      example: {
        scenario: "At 31 December 20X6 Pellow Ltd faces two court cases. Case A: a former tenant claims $90,000 and Pellow's lawyers think Pellow will probably lose. Case B: Pellow claims $35,000 from a contractor and its lawyers think Pellow will probably win.",
        steps: [
          "Case A: a present obligation from a past event, outflow probable, amount estimable.",
          "So Case A is recognised as a provision of $90,000 (Dr Expense, Cr Provision).",
          "Case B: an inflow that is probable but not virtually certain.",
          "So Case B is a contingent asset: described in a note, not recognised."
        ],
        answer: "Pellow recognises a $90,000 provision and discloses the $35,000 claim in a note."
      },
      traps: [
        { wrong: "A probable gain is recognised, like a probable loss.", right: "A gain is recognised only when virtually certain; if probable it is only disclosed." },
        { wrong: "Every contingent liability is disclosed.", right: "One whose outflow is remote is not even disclosed." },
        { wrong: "A provision needs the exact amount.", right: "A reliable estimate is enough." },
        { wrong: "Expected trading losses next year need a provision.", right: "No past event creates an obligation, so no provision is made." }
      ],
      check: {
        q: "A company's lawyers say it will possibly, but not probably, lose a court case. How is the case treated?",
        options: ["Disclosed as a contingent liability", "Recognised as a provision", "Neither recognised nor disclosed"],
        answer: 0,
        why: "A possible outflow is a contingent liability: disclosed in a note, not recognised."
      }
    },
    d9c: {
      cap: "Measuring provisions",
      tldr: "Measure at the best estimate (expected value for many items, most likely outcome for one); charge or credit only the change in the year.",
      icon: "coins",
      points: [
        { h: "Best estimate", t: "A provision is measured at the **best estimate** of what it would take to settle the obligation at the year end." },
        { h: "Many similar items", t: "For a large population, such as warranties on thousands of goods, use the **expected value**: each outcome's cost times its probability, added up." },
        { h: "A single obligation", t: "For one obligation, such as one court case, the **most likely outcome** is usually the best estimate." },
        { h: "First recognition", t: "**Dr Expense** (profit or loss), **Cr Provision** (liability) with the full amount." },
        { h: "Only the change", t: "Each later year end, compare the required closing balance with the balance already held. An **increase** is Dr Expense, Cr Provision; a **decrease** is Dr Provision, Cr profit or loss." },
        { h: "Using the provision", t: "Costs the provision was made for are charged against it when paid: **Dr Provision, Cr Bank**. They are not charged to profit or loss a second time." },
        { h: "Settled for more or less", t: "If settlement differs from the balance, the difference goes to profit or loss: an extra charge if more is paid, a credit if less." }
      ],
      visual: {
        kind: "flow", title: "Moving a provision through the year",
        steps: [
          { h: "Opening balance", t: "Liability brought forward" },
          { h: "Less: used", t: "Dr Provision, Cr Bank" },
          { h: "Required closing", t: "Best estimate at the year end" },
          { h: "Charge or credit", t: "The gap goes to profit or loss" }
        ]
      },
      terms: [
        { t: "Best estimate", d: "The amount the entity would rationally pay to settle the obligation at the year end." },
        { t: "Expected value", d: "The sum of each possible outcome multiplied by its probability." },
        { t: "Most likely outcome", d: "The single result with the highest probability." },
        { t: "Unused amount reversed", d: "Part of a provision no longer needed, credited back to profit or loss." }
      ],
      example: {
        scenario: "Tamsin Appliances sold 3,000 toasters with a one-year warranty. Past experience: 90% need no repair, 8% need a minor repair costing $25 and 2% a replacement costing $60. The warranty provision brought forward was $9,000, and $4,600 of repairs were paid during the year and charged to the provision.",
        steps: [
          "Minor repairs: 3,000 × 8% × $25 = $6,000.",
          "Replacements: 3,000 × 2% × $60 = $3,600.",
          "Required closing provision (expected value): $6,000 + $3,600 = $9,600.",
          "Balance left before adjusting: $9,000 − $4,600 = $4,400.",
          "Increase needed: $9,600 − $4,400 = $5,200.",
          "Journal: Dr Warranty expense $5,200, Cr Warranty provision $5,200."
        ],
        answer: "The provision is $9,600 at the year end and profit or loss is charged $5,200 for the year."
      },
      traps: [
        { wrong: "Charge the whole closing provision to profit or loss.", right: "Only the movement in the year is charged; the opening balance was charged before." },
        { wrong: "Warranty repairs paid are an expense when paid.", right: "Repairs covered by the provision are debited to the provision." },
        { wrong: "A fall in a provision is Dr Expense.", right: "A decrease is Dr Provision and a credit to profit or loss." },
        { wrong: "A single court case uses the expected value.", right: "One obligation is usually measured at its most likely outcome." }
      ],
      check: {
        q: "A provision of $10,000 must rise to $13,000 at the year end. What is the journal?",
        options: ["Dr Expense $3,000, Cr Provision $3,000", "Dr Provision $3,000, Cr Expense $3,000", "Dr Expense $13,000, Cr Provision $13,000"],
        answer: 0,
        why: "Only the increase of $3,000 is charged: a debit to the expense and a credit to the liability."
      }
    },
    d9d: {
      cap: "Reporting provisions",
      tldr: "Provisions are liabilities, split into current and non-current; the notes reconcile each class and describe contingencies.",
      icon: "book",
      points: [
        { h: "On the face", t: "Provisions are shown as a separate line in **liabilities**: **current** if expected to be settled within 12 months of the year end, **non-current** if later." },
        { h: "In profit or loss", t: "New provisions and increases are **expenses**; unused amounts reversed are **credits**. The net movement sits within the related expense line." },
        { h: "Movement note", t: "For each class of provision the notes show the **opening and closing** carrying amounts, **new provisions** made, amounts **used** and unused amounts **reversed**." },
        { h: "Describing provisions", t: "Each class is also described: the **nature** of the obligation, the expected **timing** of the outflows and the main **uncertainties** about amount or timing." },
        { h: "Contingent liabilities", t: "Unless remote, the notes give a brief **description** of the nature and, where practicable, an **estimate** of the financial effect and the uncertainties." },
        { h: "Contingent assets", t: "When an inflow is probable, the notes give a brief description and, where practicable, an estimate, worded so as not to suggest the gain is certain." },
        { h: "News after the year end", t: "A court ruling after the year end, before the statements are authorised, that settles the amount of an obligation existing at the year end is an **adjusting event**: the provision is updated." }
      ],
      visual: {
        kind: "compare", title: "Where each item is reported",
        cols: ["Financial position", "Profit or loss", "Notes"],
        rows: [
          { h: "Provision", cells: ["Liability, current or non-current", "Charge or credit for movement", "Movement and description"] },
          { h: "Contingent liability", cells: ["Not shown", "Not shown", "Disclosed unless remote"] },
          { h: "Contingent asset", cells: ["Not shown", "Not shown", "Disclosed if probable"] }
        ]
      },
      terms: [
        { t: "Class of provision", d: "A group of similar provisions reported together, such as warranties or legal claims." },
        { t: "Current liability", d: "A liability expected to be settled within 12 months of the reporting date." },
        { t: "Non-current liability", d: "A liability expected to be settled more than 12 months after the reporting date." },
        { t: "Movement note", d: "A note reconciling a provision's opening and closing balances." }
      ],
      example: {
        scenario: "Brookmere Ltd's legal claims provision was $42,000 on 1 January 20X7. During 20X7 it paid $15,000 against claims provided for, reversed $5,000 no longer needed and made new provisions of $21,000. Of the closing balance, $30,000 is expected to be paid in 20X8.",
        steps: [
          "Closing balance: $42,000 − $15,000 − $5,000 + $21,000 = $43,000.",
          "Profit or loss: new provisions $21,000 less reversal $5,000 = net charge $16,000.",
          "The $15,000 paid was charged against the provision, not to profit or loss.",
          "Statement of financial position: current $30,000, non-current $43,000 − $30,000 = $13,000.",
          "The note shows the four movements and describes the claims and their timing."
        ],
        answer: "Liabilities include provisions of $43,000 ($30,000 current, $13,000 non-current) and profit or loss bears a net charge of $16,000."
      },
      traps: [
        { wrong: "All provisions are current liabilities.", right: "Those expected to be settled after 12 months are non-current." },
        { wrong: "A contingent liability is listed under liabilities.", right: "It never appears on the face; it is at most a note." },
        { wrong: "Amounts used are charged to profit or loss.", right: "They reduce the provision; profit or loss was charged when the provision was made." }
      ],
      check: {
        q: "A provision is expected to be settled in three years' time. Where is it shown?",
        options: ["Non-current liabilities", "Current liabilities", "Equity"],
        answer: 0,
        why: "A liability settled more than 12 months after the year end is non-current."
      }
    }
  },
  questions: [
    // d9a: definitions and classification
    {
      id: "d9a-01", o: "d9a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a provision under IAS 37 Provisions, Contingent Liabilities and Contingent Assets?",
      options: [
        "A liability of uncertain timing or amount",
        "A possible obligation that awaits future events",
        "An amount of profit set aside as a reserve",
        "A reduction made in the value of an asset"
      ],
      answer: 0,
      wrong: { 1: "That describes a contingent liability, which is not recognised.", 2: "A reserve is part of equity; a provision is a liability owed to another party.", 3: "Write-downs of assets, such as depreciation or an allowance for receivables, are not IAS 37 provisions." },
      why: "IAS 37 defines a provision as a liability whose timing or amount is uncertain. It is a present obligation recognised in liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-02", o: "d9a", type: "match", marks: 2, diff: 2,
      stem: "Haldane Ltd has the following matters at its year end. How is each classified under IAS 37?",
      rows: [
        "A customer is suing Haldane; its lawyers expect it to lose and can estimate the damages",
        "Haldane is suing a supplier and its lawyers expect it to win, though the case is not yet decided",
        "Haldane guaranteed another company's bank loan; a call on the guarantee is possible but not probable",
        "Haldane plans to refurbish its offices next year"
      ],
      cols: ["Provision", "Contingent liability", "Contingent asset", "None of these"],
      answer: [0, 2, 1, 3],
      why: "A probable outflow from a past event is a provision. A claim the entity is pursuing awaits the court: a contingent asset. A guarantee depends on a future default: a contingent liability. A refurbishment plan creates no obligation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-03", o: "d9a", type: "mc", marks: 2, diff: 1,
      stem: "An obligation that may or may not exist, and whose existence will be settled only by future events the entity does not wholly control, is a ________. Which word(s) correctly complete this sentence?",
      options: ["provision", "contingent asset", "contingent liability", "accrual"],
      answer: 2,
      wrong: { 0: "A provision is a present obligation, not one whose existence is still in doubt.", 1: "A contingent asset is a possible asset, not a possible obligation.", 3: "An accrual is a present obligation whose amount is fairly certain." },
      why: "A possible obligation from past events, awaiting uncertain future events outside the entity's full control, is a contingent liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-04", o: "d9a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following create a constructive obligation?",
      options: [
        "A board decision, not yet announced, to close a factory",
        "A shop's well-known practice of refunding unwanted goods, beyond what the law requires",
        "A plan to replace the roof of the head office next year",
        "A signed contract to pay for goods already delivered",
        "A published promise to clean up any land the company pollutes, though no law requires it"
      ],
      answer: [1, 4],
      wrong: { 0: "An unannounced decision can still be reversed; no one has been led to expect it.", 2: "The company can avoid the cost by changing its plan, so there is no obligation.", 3: "A contract creates a legal obligation, not a constructive one." },
      why: "A constructive obligation arises when an entity's established practice or published statement leads others to expect, validly, that it will act, as with a known refund practice or a published clean-up promise.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-05", o: "d9a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a contingent asset?",
      options: [
        "A trade receivable from a customer who always pays within the agreed 30 days",
        "Sales a regular customer has promised to place with the company next year",
        "Inventory of finished goods held in the warehouse at the year end",
        "A claim on an insurer for last year's fire, likely but not yet certain"
      ],
      answer: 3,
      wrong: { 0: "A receivable is an ordinary asset; its existence is not in doubt.", 1: "No past event has created any asset: the orders have not been placed.", 2: "Inventory exists and is an ordinary asset." },
      why: "A contingent asset is a possible asset arising from a past event (the fire) whose existence awaits an uncertain future event (the insurer's decision).",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-06", o: "d9a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about IAS 37 true or false?",
      rows: [
        "A provision is a liability.",
        "A contingent liability is recognised in the statement of financial position.",
        "An obligation can arise from an entity's established pattern of past practice.",
        "A contingent asset is an asset whose amount is known but whose timing is uncertain."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A provision is a liability, and an established practice can create a constructive obligation. A contingent liability is never recognised, and a contingent asset is one whose very existence is still uncertain.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-07", o: "d9a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: The past event that creates a present obligation is called an obligating event. 2: A company has a present obligation for repairs it intends to carry out next year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: an intention can be changed, so no obligation exists.", 2: "Statement 2 is false: planned repairs create no present obligation.", 3: "Statement 1 is true: IAS 37 calls that past event the obligating event." },
      why: "An obligating event is the past event that leaves no realistic alternative to settling. Repairs the company merely intends to carry out can be avoided, so there is no present obligation and no provision.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-08", o: "d9a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a provision under IAS 37?",
      options: [
        "A liability for warranty repairs on goods already sold",
        "A liability for damages in a case the company will probably lose",
        "An amount owed for electricity used but not yet billed",
        "A duty to restore a quarry for digging already done"
      ],
      answer: 2,
      wrong: { 0: "Warranty claims are uncertain in timing and amount: a provision.", 1: "A probable loss in a court case, from a past event, is a provision.", 3: "Damage already done under a restoration duty creates a provision of uncertain amount." },
      why: "Electricity used but unbilled is an accrual: a liability whose amount is far more certain than a provision's.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-09", o: "d9a", type: "mc", marks: 2, diff: 2,
      stem: "Priya prepares the accounts of Tallis Ltd for the year to 31 December 20X5. In November a customer was injured by a heater Tallis sold and has started a claim in court. At the year end Tallis's lawyers say it is possible, but not probable, that Tallis will be found liable. How is the claim classified?",
      options: ["Provision", "Contingent liability", "Contingent asset", "Not an IAS 37 item"],
      answer: 1,
      wrong: { 0: "A provision needs an outflow that is probable; here it is only possible.", 2: "The claim may lead to a payment by Tallis, not a receipt.", 3: "It arises from a past event (the injury) and may lead to a payment, so IAS 37 covers it; it would be left out only if remote." },
      why: "A claim whose outflow is possible but not probable is a contingent liability under IAS 37: disclosed in a note but not recognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-10", o: "d9a", type: "mc", marks: 2, diff: 3,
      stem: "Ostwick Mining's licence requires it to restore any land it digs. By its year end it has dug two of the five hectares it plans to mine. What is the obligating event for the restoration provision at the year end?",
      options: [
        "The restoration work to be done later",
        "The board's approval of a restoration budget",
        "The digging already done on two hectares",
        "The planned digging of all five hectares"
      ],
      answer: 2,
      wrong: { 0: "The work to come is the settlement of the obligation, not its cause.", 1: "A budget is an internal decision and creates no obligation.", 3: "Land not yet dug creates no obligation: Ostwick could stop mining." },
      why: "The obligating event is the damage already done: the dug land must be restored whatever Ostwick does next, so it has no realistic alternative.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-11", o: "d9a", type: "mc", marks: 2, diff: 1,
      stem: "An obligation that comes from a contract or from law is a ________ obligation; one that comes from an entity's own published policy or past practice is a ________ obligation. Which words correctly complete this sentence?",
      options: ["constructive; legal", "legal; constructive", "present; possible", "contingent; legal"],
      answer: 1,
      wrong: { 0: "The two are swapped: contracts and law give legal obligations.", 2: "Both kinds can be present obligations; possible obligations are contingent liabilities.", 3: "An obligation from contract or law is legal, and policy or practice gives a constructive one." },
      why: "IAS 37 recognises two sources of obligation: legal (contract or law) and constructive (the entity's own policy or practice relied on by others).",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-12", o: "d9a", type: "match", marks: 2, diff: 2,
      stem: "Does each of these leave the company with a present obligation at its year end?",
      rows: [
        "Goods sold during the year with a one-year warranty",
        "Trading losses expected next year",
        "Oil spilt onto a neighbour's land where the law requires it to be cleaned up",
        "Staff training planned for next year"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Selling goods under warranty and spilling oil under a clean-up law are past events that oblige the company. Future losses and planned training arise from no past event and can be avoided.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-13", o: "d9a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following describe a contingent liability?",
      options: [
        "A present obligation whose outflow is probable and can be estimated",
        "A possible obligation that will be confirmed only by uncertain future events",
        "A possible inflow arising from past events",
        "A present obligation whose outflow is not probable",
        "A liability whose amount and due date are fixed"
      ],
      answer: [1, 3],
      wrong: { 0: "With a probable, measurable outflow the obligation is a provision.", 2: "A possible inflow is a contingent asset.", 4: "A liability fixed in amount and date is an ordinary liability, such as a payable." },
      why: "IAS 37 covers two kinds of contingent liability: a possible obligation awaiting future events, and a present obligation whose outflow is not probable or cannot be measured reliably.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9a-14", o: "d9a", type: "mc", marks: 2, diff: 3,
      stem: "Kenlow Ltd has sued a former agent. Its lawyers say Kenlow is virtually certain to receive $18,000, as the agent has agreed the amount in writing but not yet paid. How should Kenlow classify the $18,000?",
      options: [
        "As an asset, no longer contingent",
        "As a contingent asset, disclosed in a note",
        "As a contingent liability",
        "As a provision"
      ],
      answer: 0,
      wrong: { 1: "Once the inflow is virtually certain the asset is no longer contingent.", 2: "A receipt is not a liability.", 3: "A provision is a liability, not a sum to be received." },
      why: "When the inflow is virtually certain, the related asset is not a contingent asset: it is recognised in the statement of financial position.",
      rev: ['solve', 'fact']
    },

    // d9b: recognition criteria and treatment
    {
      id: "d9b-01", o: "d9b", type: "match", marks: 2, diff: 1,
      stem: "How should each of these matters be treated in the financial statements?",
      rows: [
        "A loss that is probable and can be estimated reliably",
        "A loss that is possible but not probable",
        "A loss that is remote",
        "A gain that is probable but not virtually certain"
      ],
      cols: ["Recognise", "Disclose in a note only", "Neither"],
      answer: [0, 1, 2, 1],
      why: "A probable, measurable loss is a provision and is recognised. A possible loss (contingent liability) and a probable gain (contingent asset) are disclosed only. A remote loss is not even disclosed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-02", o: "d9b", type: "match", marks: 2, diff: 2,
      stem: "A company expects money from a claim it has made. How is the claim treated at each level of likelihood?",
      rows: ["Inflow virtually certain", "Inflow probable", "Inflow possible"],
      cols: ["Recognise an asset", "Disclose in a note only", "Neither"],
      answer: [0, 1, 2],
      why: "A virtually certain inflow is an asset and is recognised. A probable inflow is a contingent asset, disclosed only. A merely possible inflow is neither recognised nor disclosed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-03", o: "d9b", type: "mr", marks: 2, diff: 1,
      stem: "Besides a present obligation arising from a past event, which TWO conditions must be met before a provision is recognised?",
      options: [
        "The outflow of resources is virtually certain",
        "An outflow of resources is probable",
        "The amount is known exactly",
        "A reliable estimate of the amount can be made",
        "The obligation is imposed by law"
      ],
      answer: [1, 3],
      wrong: { 0: "Virtually certain is too strict: probable is enough for a liability.", 2: "An estimate is enough; uncertainty of amount is what makes it a provision.", 4: "A constructive obligation qualifies as well as a legal one." },
      why: "IAS 37 recognises a provision when there is a present obligation from a past event, an outflow is probable and a reliable estimate can be made.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-04", o: "d9b", type: "mc", marks: 2, diff: 1,
      stem: "For recognising a provision, what does IAS 37 mean by an outflow being 'probable'?",
      options: ["Virtually certain to happen", "At least a one-in-four chance", "More likely than not", "Certain within 12 months"],
      answer: 2,
      wrong: { 0: "Virtually certain is the test for recognising an asset, a much higher bar.", 1: "A one-in-four chance is less likely than not, so it is not probable.", 3: "Probability is about whether the outflow happens, not when." },
      why: "Probable means more likely than not, that is more than a 50% chance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-05", o: "d9b", type: "mc", marks: 2, diff: 1,
      stem: "Corliss Ltd is being sued by a former employee. At the year end its lawyers say Corliss will probably lose, and the best estimate of the damages is $40,000. How should Corliss treat the claim?",
      options: [
        "Disclose a contingent liability of $40,000 in a note",
        "Take no action until the court decides",
        "Recognise a contingent asset of $40,000",
        "Recognise a provision of $40,000"
      ],
      answer: 3,
      wrong: { 0: "Disclosure alone is for an outflow that is possible, not probable.", 1: "IAS 37 requires recognition once the three tests are met; the court ruling need not be awaited.", 2: "The claim is against Corliss, so it may pay money, not receive it." },
      why: "There is a present obligation from a past event, the outflow is probable and the amount can be estimated, so a provision of $40,000 is recognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-06", o: "d9b", type: "mc", marks: 2, diff: 2,
      stem: "Melford Ltd has claimed $25,000 from its insurer for storm damage. At the year end its advisers think the claim will probably succeed, but the insurer has not accepted it. How should Melford treat the claim?",
      options: [
        "Disclose a contingent asset in a note",
        "Recognise a receivable of $25,000",
        "Neither recognise it nor disclose it in the notes",
        "Recognise a receivable of $12,500"
      ],
      answer: 0,
      wrong: { 1: "A gain is recognised only when virtually certain; probable is not enough.", 2: "A probable inflow must be disclosed; only a possible or remote one is left out.", 3: "IAS 37 has no rule for recognising part of a probable gain." },
      why: "A probable but not virtually certain inflow is a contingent asset: it is described in the notes but not recognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-07", o: "d9b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following treatments is NOT correct under IAS 37?",
      options: [
        "A contingent liability whose outflow is remote is not disclosed",
        "A contingent asset whose inflow is probable is disclosed in a note",
        "A contingent asset whose inflow is probable is recognised as an asset",
        "A contingent liability whose outflow is possible is disclosed in a note"
      ],
      answer: 2,
      wrong: { 0: "This is correct: remote contingent liabilities need no disclosure.", 1: "This is correct: probable contingent assets are disclosed.", 3: "This is correct: possible contingent liabilities are disclosed." },
      why: "A contingent asset is never recognised; only when an inflow becomes virtually certain is the asset recognised, as it is then no longer contingent.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-08", o: "d9b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about provisions true or false?",
      rows: [
        "No provision is made for operating losses expected next year.",
        "A contingent liability whose outflow becomes probable, and can be measured, becomes a provision.",
        "Contingent assets are reassessed only when the matter is settled.",
        "A provision may be made for staff training planned for next year."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Future losses create no obligation, and a contingent liability turns into a provision once the tests are met. Contingent items are reviewed at every year end, and planned training can be avoided, so it gets no provision.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-09", o: "d9b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A contingent liability is disclosed unless the chance of an outflow is remote. 2: A contingent asset is disclosed only when an inflow is probable. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: possible contingent assets are not disclosed.", 1: "Statement 1 is also true: only remote contingent liabilities are left out.", 3: "Both statements match IAS 37's treatment table." },
      why: "Contingent liabilities are disclosed unless remote; contingent assets are disclosed only when probable. The rules differ so that gains are not overstated.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-10", o: "d9b", type: "mc", marks: 2, diff: 2,
      stem: "In December 20X6 the board of Ashbury Ltd decided to close a division in 20X7. At the 31 December 20X6 year end the decision has not been announced and no steps have been taken. What should Ashbury do about the closure costs?",
      options: [
        "Make no provision, as no obligation exists yet",
        "Make a provision for the full closure costs",
        "Make a provision for the division's losses in 20X7",
        "Recognise a provision for half the closure costs"
      ],
      answer: 0,
      wrong: { 1: "An unannounced decision can still be reversed, so there is no obligating event.", 2: "Future operating losses are never provided for.", 3: "There is no basis for providing part of the costs; there is no obligation at all." },
      why: "Without an announcement or steps taken, no one has a valid expectation that Ashbury will close the division, so there is no present obligation and no provision.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-11", o: "d9b", type: "mc", marks: 2, diff: 2,
      stem: "Fernhill Ltd guaranteed a $200,000 bank loan of another company. At the year end Fernhill's directors judge that a call on the guarantee is possible but not probable. How should Fernhill treat the guarantee?",
      options: [
        "Recognise a provision of $200,000",
        "Neither recognise it nor mention it in the notes",
        "Disclose it as a contingent liability",
        "Recognise a provision of $100,000"
      ],
      answer: 2,
      wrong: { 0: "A provision needs a probable outflow; here it is only possible.", 1: "Only a remote outflow is left undisclosed.", 3: "No provision is made for an outflow that is not probable, whatever the amount." },
      why: "An outflow that is possible but not probable makes the guarantee a contingent liability: described in a note with an estimate of its effect.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-12", o: "d9b", type: "mc", marks: 2, diff: 3,
      stem: "Last year Glaven Ltd disclosed a court claim as a contingent liability. At this year end its lawyers say Glaven will probably lose, with damages best estimated at $60,000. What should Glaven do?",
      options: [
        "Recognise a $60,000 provision, charged to this year's profit or loss",
        "Restate last year's figures to include a $60,000 provision",
        "Keep disclosing it as a contingent liability until the court decides",
        "Charge $60,000 directly to retained earnings"
      ],
      answer: 0,
      wrong: { 1: "Last year's treatment was right on the facts then; a change in judgement is dealt with now, not by restating.", 2: "Once the outflow is probable and measurable, disclosure alone is no longer enough.", 3: "A provision's charge goes through profit or loss, not straight to equity." },
      why: "Contingent liabilities are reassessed each year end. Once the outflow is probable and can be estimated, a provision is recognised and charged to profit or loss in the year the judgement changes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-13", o: "d9b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are disclosed in the notes but NOT recognised in the statements?",
      options: [
        "A court case the company will possibly lose",
        "A court case the company will probably lose, with a reliable estimate",
        "An insurance claim the company will probably win",
        "A court case the company is very unlikely to lose",
        "A refund agreed in writing that is virtually certain to be received"
      ],
      answer: [0, 2],
      wrong: { 1: "A probable, measurable loss is recognised as a provision.", 3: "A remote loss is neither recognised nor disclosed.", 4: "A virtually certain receipt is recognised as an asset." },
      why: "A possible loss is a contingent liability and a probable gain a contingent asset: both are disclosed only.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-14", o: "d9b", type: "mc", marks: 2, diff: 1,
      stem: "An asset arising from a claim is recognised in the statement of financial position only when the inflow of benefits is ________. Which word(s) correctly complete this sentence?",
      options: ["probable", "virtually certain", "possible", "more likely than not"],
      answer: 1,
      wrong: { 0: "A probable inflow is only disclosed, as a contingent asset.", 2: "A possible inflow is neither recognised nor disclosed.", 3: "This is what probable means: enough to disclose, not to recognise." },
      why: "IAS 37 recognises an asset from a claim only when the inflow is virtually certain; until then it is at most a contingent asset in the notes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-15", o: "d9b", type: "mc", marks: 2, diff: 3,
      stem: "Kestrel Chemicals has contaminated land in a country with no law requiring clean-up. Kestrel has a widely published policy of cleaning up all contamination it causes and has always honoured it. The cost can be estimated. How should Kestrel treat the clean-up cost?",
      options: [
        "Disclose it as a contingent liability",
        "Make no provision, as there is no legal duty",
        "Recognise a provision for the cost",
        "Make a provision only once a law is passed"
      ],
      answer: 2,
      wrong: { 0: "There is a present obligation and the outflow is probable, so disclosure alone is not enough.", 1: "A constructive obligation is enough; no legal duty is needed.", 3: "The published policy already creates the obligation." },
      why: "Kestrel's published policy and practice create a constructive obligation from a past event (the contamination). The outflow is probable and estimable, so a provision is recognised.",
      rev: ['solve', 'fact']
    },

    // d9c: measuring a provision and its movement
    {
      id: "d9c-01", o: "d9c", type: "num", marks: 2, diff: 2,
      stem: "Larkspur Ltd sold 4,000 kettles in the year with a one-year warranty. Past records for faults are given below. What warranty provision should Larkspur make at the year end? Give your answer to the nearest $.",
      table: { caption: "Larkspur Ltd: expected warranty claims", head: ["Outcome", "Share of kettles", "Cost per kettle"], rows: [["No fault", "85%", "$0"], ["Minor repair", "10%", "$30"], ["Replacement", "5%", "$90"]] },
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "A large population of items is measured at expected value.",
        "Minor repairs: 4,000 × 10% × $30 = $12,000.",
        "Replacements: 4,000 × 5% × $90 = $18,000.",
        "Provision: $12,000 + $18,000 = $30,000."
      ],
      why: "For many similar obligations IAS 37's best estimate is the expected value: each outcome's cost weighted by its probability, then added up.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-02", o: "d9c", type: "mc", marks: 2, diff: 1,
      stem: "Copley Ltd's warranty provision was $18,000 at the start of the year. At the year end the provision needed is $25,500. No claims were charged against the provision in the year. What is charged to profit or loss for the year?",
      options: ["$25,500", "$7,500", "$43,500", "$18,000"],
      answer: 1,
      wrong: { 0: "This charges the whole closing balance, though $18,000 was charged in earlier years.", 2: "This adds the opening and closing balances instead of taking the difference.", 3: "This is the opening balance, already charged in an earlier year." },
      why: "Only the movement is charged: $25,500 − $18,000 = $7,500 increase, debited to the expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-03", o: "d9c", type: "mc", marks: 2, diff: 1,
      stem: "Copley Ltd must increase its warranty provision by $7,500 at the year end. What is the journal?",
      options: [
        "Dr Warranty provision $7,500, Cr Warranty expense $7,500",
        "Dr Warranty provision $7,500, Cr Bank $7,500",
        "Dr Warranty expense $7,500, Cr Warranty provision $7,500",
        "Dr Warranty expense $7,500, Cr Bank $7,500"
      ],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: this would reduce the provision.", 1: "This records a payment covered by the provision, not an increase in it.", 3: "No cash is paid when a provision is increased; the liability rises instead." },
      why: "An increase in a provision is an expense (debit, profit or loss) and an increase in a liability (credit, provision).",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-04", o: "d9c", type: "num", marks: 2, diff: 2,
      stem: "Rudge Ltd's warranty provision and the year's events are shown below. What is the charge to profit or loss for the year for warranties? Give your answer to the nearest $.",
      table: { caption: "Rudge Ltd: warranty provision", head: ["Item", "$"], rows: [["Provision at 1 January", "40,000"], ["Repairs paid in the year and debited to the provision", "15,000"], ["Provision needed at 31 December", "32,000"]] },
      answer: { value: 7000, dp: 0, unit: "$" },
      steps: [
        "Balance left after repairs: $40,000 − $15,000 = $25,000.",
        "Increase needed: $32,000 − $25,000 = $7,000.",
        "Journal: Dr Warranty expense $7,000, Cr Warranty provision $7,000."
      ],
      why: "Repairs covered by the provision reduce it. The year's charge is what is needed to bring the remaining balance up to the required closing provision.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-05", o: "d9c", type: "mc", marks: 2, diff: 2,
      stem: "Hesketh Ltd's restoration provision was $50,000 at the start of the year. Nothing was charged against it in the year, and a new estimate shows $36,000 is needed at the year end. What is the journal?",
      options: [
        "Dr Expense $14,000, Cr Provision $14,000",
        "Dr Provision $36,000, Cr Profit or loss $36,000",
        "Dr Provision $14,000, Cr Bank $14,000",
        "Dr Provision $14,000, Cr Profit or loss $14,000"
      ],
      answer: 3,
      wrong: { 0: "This increases the provision; it needs to fall by $14,000.", 1: "This releases the closing balance instead of the $14,000 no longer needed.", 2: "No cash moves when an estimate falls; the release goes to profit or loss." },
      why: "The provision falls by $50,000 − $36,000 = $14,000. A decrease reduces the liability (debit) and is credited to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-06", o: "d9c", type: "mc", marks: 2, diff: 3,
      stem: "Bexley Ltd is defending one court case. Its lawyers give the outcomes below. At what amount should Bexley measure the provision?",
      table: { caption: "Bexley Ltd: possible damages", head: ["Damages", "Probability"], rows: [["$100,000", "20%"], ["$150,000", "60%"], ["$250,000", "20%"]] },
      options: ["$160,000", "$250,000", "$150,000", "$90,000"],
      answer: 2,
      wrong: { 0: "This is the expected value, the measure for a large population of similar items, not for one case.", 1: "This is the worst case, not the best estimate.", 3: "This is only the most likely outcome multiplied by its probability, not a full estimate." },
      why: "A single obligation is usually measured at its most likely outcome, $150,000. The other outcomes are equally likely to be lower or higher, so no adjustment is needed. Expected value ($160,000) is for large populations.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-07", o: "d9c", type: "mc", marks: 2, diff: 2,
      stem: "Thornbury Ltd sold 1,200 machines with a warranty. It expects 70% to need no repair, 20% a minor repair costing $50 and 10% a major repair costing $400. What warranty provision should it make?",
      options: ["$81,000", "$48,000", "$540,000", "$60,000"],
      answer: 3,
      wrong: { 0: "This applies the simple average repair cost of $225 to the 30% with faults instead of weighting each cost.", 1: "This leaves out the minor repairs: 1,200 × 10% × $400.", 2: "This ignores the probabilities, as if every machine needed both repairs." },
      why: "Expected value: 1,200 × 20% × $50 = $12,000, plus 1,200 × 10% × $400 = $48,000, gives $60,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-08", o: "d9c", type: "mc", marks: 2, diff: 3,
      stem: "Mardale Ltd's warranty provision was $22,000 at the start of the year. Repairs of $9,000 were paid in the year and debited to the provision. At the year end the provision needed is $16,000. What is the effect on profit or loss for the year?",
      options: ["$6,000 credit", "$16,000 expense", "$3,000 expense", "$25,000 expense"],
      answer: 2,
      wrong: { 0: "This compares opening and closing balances but forgets the $9,000 already used.", 1: "This charges the whole closing balance instead of the movement.", 3: "This adds the repairs paid to the closing balance; the repairs were charged to the provision, not profit or loss." },
      why: "After repairs the provision stands at $22,000 − $9,000 = $13,000. Raising it to $16,000 needs a charge of $3,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-09", o: "d9c", type: "match", marks: 2, diff: 2,
      stem: "Selwood Ltd paid $8,000 by bank transfer for repairs covered by its warranty provision. What is the journal for the payment?",
      rows: ["Warranty provision", "Bank", "Warranty expense"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2],
      why: "The repair settles part of the obligation already provided for: Dr Warranty provision, Cr Bank. The expense was charged when the provision was made, so it is not charged again.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-10", o: "d9c", type: "num", marks: 2, diff: 2,
      stem: "Fenby Ltd's warranty provision account for the year is shown below. What is the balance carried down at the year end? Give its size to the nearest $.",
      table: { caption: "Warranty provision account", head: ["Item", "Debit $", "Credit $"], rows: [["Balance brought down", "", "12,000"], ["Bank: repairs paid", "5,000", ""], ["Profit or loss: increase for the year", "", "7,800"]] },
      answer: { value: 14800, dp: 0, unit: "$" },
      steps: [
        "Credits: $12,000 + $7,800 = $19,800.",
        "Debits: $5,000.",
        "Balance: $19,800 − $5,000 = $14,800 (a credit balance, a liability)."
      ],
      why: "The provision is a liability: credits increase it and amounts used are debited. The balance is the difference between the two sides.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-11", o: "d9c", type: "mc", marks: 2, diff: 1,
      stem: "Which measure does IAS 37 normally use for a provision covering a large number of similar warranty claims?",
      options: ["The most likely outcome", "The expected value", "The highest possible cost", "The lowest possible cost"],
      answer: 1,
      wrong: { 0: "The most likely outcome is used for a single obligation, such as one court case.", 2: "The highest cost would overstate the provision; IAS 37 wants a best estimate.", 3: "The lowest cost would understate the obligation." },
      why: "For a large population of items, weighting each outcome by its probability gives the best estimate: the expected value.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-12", o: "d9c", type: "num", marks: 2, diff: 3,
      stem: "Last year Hollins Ltd provided $75,000 for a court claim. This year the claim was settled and Hollins paid $68,000. What amount is credited to profit or loss this year? Give your answer to the nearest $.",
      answer: { value: 7000, dp: 0, unit: "$" },
      steps: [
        "Settlement: Dr Provision $75,000, Cr Bank $68,000.",
        "Provision not needed: $75,000 − $68,000 = $7,000.",
        "The $7,000 is credited to profit or loss: Cr Profit or loss $7,000."
      ],
      why: "The whole provision is removed on settlement. The cash paid is less than the provision, so the unused $7,000 is reversed to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-13", o: "d9c", type: "mc", marks: 2, diff: 3,
      stem: "Waverton Ltd had a provision of $40,000 for a court claim. During the year the claim was settled for $46,000, paid from the bank. What is the journal for the settlement?",
      options: [
        "Dr Expense $46,000, Cr Bank $46,000",
        "Dr Provision $40,000, Dr Expense $6,000, Cr Bank $46,000",
        "Dr Provision $46,000, Cr Bank $46,000",
        "Dr Provision $40,000, Cr Bank $40,000"
      ],
      answer: 1,
      wrong: { 0: "This charges $40,000 a second time and leaves the provision in the books.", 2: "This takes more out of the provision than it holds, leaving a $6,000 debit balance.", 3: "This records only $40,000 of a $46,000 payment." },
      why: "The provision is used in full ($40,000) and the extra $6,000 paid is an expense of this year; the bank pays $46,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9c-14", o: "d9c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about recording provisions true or false?",
      rows: [
        "An increase in a provision is charged to profit or loss.",
        "A decrease in a provision is credited to profit or loss.",
        "Costs paid that a provision was made for are charged to profit or loss when paid.",
        "The opening balance of a provision is charged to profit or loss again each year."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Increases are expenses and decreases are credits to profit or loss. Costs covered by a provision are debited to it, and the opening balance was charged in the year it arose.",
      rev: ['solve', 'fact']
    },

    // d9d: reporting provisions
    {
      id: "d9d-01", o: "d9d", type: "mc", marks: 2, diff: 1,
      stem: "Oakmere Ltd has a provision for damages it expects to pay within six months of its year end. Where is it shown in the statement of financial position?",
      options: ["Current liabilities", "Non-current liabilities", "Equity, as a reserve", "Deducted from receivables"],
      answer: 0,
      wrong: { 1: "Non-current is for amounts settled more than 12 months after the year end.", 2: "A provision is owed to someone else, so it is a liability, not equity.", 3: "A liability is shown in its own right, not netted against an asset." },
      why: "A liability expected to be settled within 12 months of the year end is current.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-02", o: "d9d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following must be disclosed for each class of provision?",
      options: [
        "The carrying amount at the start and at the end of the year",
        "The other party's own estimate of a claim",
        "Amounts used (charged against the provision) in the year",
        "A forecast of the provision for the next five years"
      ],
      answer: [0, 2],
      wrong: { 1: "The entity discloses its own estimate and uncertainties, not the other party's figure.", 3: "IAS 37 asks for the year's movements, not forecasts of future balances." },
      why: "The movement note for each class shows the opening and closing carrying amounts, new provisions, amounts used and unused amounts reversed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-03", o: "d9d", type: "match", marks: 2, diff: 2,
      stem: "Where does each item appear in Penrith Ltd's financial statements?",
      rows: [
        "The increase in the warranty provision for the year",
        "The warranty provision at the year end",
        "A claim against Penrith it will possibly lose",
        "A claim by Penrith against an insurer it will probably win"
      ],
      cols: ["Statement of profit or loss", "Statement of financial position", "Notes only"],
      answer: [0, 1, 2, 2],
      why: "The increase is an expense and the provision a liability. A possible loss (contingent liability) and a probable gain (contingent asset) are described in the notes only.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-04", o: "d9d", type: "num", marks: 2, diff: 2,
      stem: "Halsey Ltd's movements on its legal claims provision are shown below. What is the provision in the statement of financial position at the year end? Give your answer to the nearest $.",
      table: { caption: "Halsey Ltd: legal claims provision", head: ["Item", "$"], rows: [["At 1 January", "26,000"], ["Used in the year", "11,000"], ["Unused amounts reversed", "3,000"], ["New provisions made", "14,500"]] },
      answer: { value: 26500, dp: 0, unit: "$" },
      steps: [
        "Start: $26,000.",
        "Less used: $26,000 − $11,000 = $15,000.",
        "Less reversed: $15,000 − $3,000 = $12,000.",
        "Add new provisions: $12,000 + $14,500 = $26,500."
      ],
      why: "The closing provision is the opening balance less amounts used and reversed, plus new provisions: the reconciliation IAS 37 requires in the notes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-05", o: "d9d", type: "mc", marks: 2, diff: 3,
      stem: "Ripley Ltd's warranty provision note for the year is shown below. What is the net charge to profit or loss for warranties?",
      table: { caption: "Ripley Ltd: warranty provision", head: ["Item", "$"], rows: [["At 1 January", "30,000"], ["New provisions made", "9,000"], ["Used in the year", "12,000"], ["Unused amounts reversed", "4,000"]] },
      options: ["$9,000", "$5,000", "$17,000", "$13,000"],
      answer: 1,
      wrong: { 0: "This ignores the $4,000 reversed, which is credited to profit or loss.", 2: "This adds the $12,000 used, which was charged against the provision, then deducts the reversal.", 3: "This adds the reversal instead of deducting it." },
      why: "New provisions are charged ($9,000) and unused amounts reversed are credited ($4,000): net charge $5,000. Amounts used do not affect profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-06", o: "d9d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is disclosed for a contingent liability whose outflow is possible?",
      options: [
        "The amount, shown under current liabilities",
        "A description of its nature and, where practicable, an estimate of its effect",
        "Nothing until the matter is settled",
        "A charge to profit or loss for the estimated amount, with a note explaining it"
      ],
      answer: 1,
      wrong: { 0: "A contingent liability is not recognised, so it is not in liabilities.", 2: "Only a remote contingent liability is left out.", 3: "Nothing is charged to profit or loss for a contingent liability." },
      why: "Unless remote, a contingent liability is disclosed: its nature and, where practicable, an estimate of its financial effect and the uncertainties.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-07", o: "d9d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A provision expected to be settled more than 12 months after the year end is shown as a non-current liability. 2: A contingent liability is shown under liabilities in the statement of financial position, marked as contingent. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: contingent liabilities are never recognised.", 2: "Statement 2 is false: a contingent liability appears in the notes only.", 3: "Statement 1 is true: settlement after 12 months makes a liability non-current." },
      why: "Provisions are split between current and non-current liabilities by when they will be settled. Contingent liabilities are not recognised; they are described in the notes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-08", o: "d9d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about reporting provisions true or false?",
      rows: [
        "Provisions are shown as a separate line from trade payables.",
        "A provision is deducted from the asset it relates to.",
        "The charge for a new provision appears in profit or loss for the year.",
        "A contingent liability whose outflow is remote is disclosed in a note."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Provisions are a separate liability line and new provisions are charged to profit or loss. A provision is not netted against an asset, and remote contingent liabilities are not disclosed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-09", o: "d9d", type: "mc", marks: 2, diff: 2,
      stem: "Dunmore Ltd's warranty provision at 31 March 20X6 is $48,000. Of this, $30,000 is expected to be paid by 31 March 20X7 and the rest later. How is the provision shown in the statement of financial position?",
      options: [
        "Current $48,000",
        "Current $18,000, non-current $30,000",
        "Non-current $48,000",
        "Current $30,000, non-current $18,000"
      ],
      answer: 3,
      wrong: { 0: "Only the part due within 12 months is current.", 1: "The two parts are swapped: $30,000 falls due within 12 months.", 2: "Part of the provision falls due within 12 months and is current." },
      why: "The $30,000 to be paid within 12 months is current; the remaining $48,000 − $30,000 = $18,000 is non-current.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-10", o: "d9d", type: "mc", marks: 2, diff: 1,
      stem: "The reconciliation of each class of provision from its opening to its closing balance is given in the ________. Which word(s) correctly complete this sentence?",
      options: [
        "statement of changes in equity",
        "notes to the financial statements",
        "statement of cash flows",
        "statement of profit or loss"
      ],
      answer: 1,
      wrong: { 0: "Provisions are liabilities, not equity, so their movements are not shown there.", 2: "Only the cash paid shows in cash flows, not the whole movement.", 3: "Profit or loss shows only the net charge, not the full reconciliation." },
      why: "IAS 37 requires the movement on each class of provision to be disclosed in the notes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-11", o: "d9d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following appear in the notes only, and NOT on the face of the financial statements?",
      options: [
        "A contingent asset whose inflow is probable",
        "The closing balance of a warranty provision",
        "A contingent liability whose outflow is possible",
        "A contingent liability whose outflow is remote"
      ],
      answer: [0, 2],
      wrong: { 1: "A provision is recognised, so its balance is on the face of the statement of financial position.", 3: "A remote contingent liability is not even disclosed." },
      why: "A probable contingent asset and a possible contingent liability are disclosed in the notes but never recognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-12", o: "d9d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT required to be disclosed about a class of provision?",
      options: [
        "The nature of the obligation",
        "The expected timing of the outflows",
        "A five-year history of the provisions made",
        "The main uncertainties about the amount or timing"
      ],
      answer: 2,
      wrong: { 0: "The nature of each class must be described.", 1: "The expected timing of outflows must be given.", 3: "The uncertainties about amount or timing must be described." },
      why: "IAS 37 asks for the nature, expected timing and uncertainties of each class, with the year's movements; it does not ask for a five-year history.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-13", o: "d9d", type: "num", marks: 2, diff: 2,
      stem: "At its year end Corbridge Ltd has the items below. What total for provisions is shown in its statement of financial position? Give your answer to the nearest $.",
      table: { caption: "Corbridge Ltd: matters at the year end", head: ["Item", "$"], rows: [["Warranty claims, probable outflow", "14,000"], ["Legal claim it will probably lose", "22,000"], ["Legal claim it will possibly lose", "9,000"], ["Site restoration for damage already done", "31,000"]] },
      answer: { value: 67000, dp: 0, unit: "$" },
      steps: [
        "Recognise the items with a probable outflow: warranty $14,000, probable legal claim $22,000, restoration $31,000.",
        "The possible legal claim ($9,000) is a contingent liability: disclosed, not recognised.",
        "Total: $14,000 + $22,000 + $31,000 = $67,000."
      ],
      why: "Only provisions are recognised as liabilities. The possible claim is a contingent liability, so it is left out of the statement of financial position.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9d-14", o: "d9d", type: "mc", marks: 2, diff: 3,
      stem: "At its 31 December 20X6 year end Ellery Ltd provided $50,000 for a court case it expected to lose. In February 20X7, before the financial statements were authorised for issue, the court ordered it to pay $65,000. What provision should the 20X6 statement of financial position show?",
      options: [
        "$50,000, with the ruling described in a note",
        "$65,000",
        "$50,000, with $15,000 charged in 20X7",
        "Nil, with $65,000 disclosed as a contingent liability"
      ],
      answer: 1,
      wrong: { 0: "The ruling gives better evidence of a condition at the year end, so the figure is adjusted, not just noted.", 2: "The extra $15,000 relates to the obligation at the year end and belongs in 20X6.", 3: "The outflow is certain and measured, so it must be recognised." },
      why: "The court ruling is an adjusting event after the reporting period: it confirms the amount of an obligation that existed at the year end, so the provision is updated to $65,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d9b-16", o: "d9b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about IAS 37 Provisions, Contingent Liabilities and Contingent Assets true or false?",
      rows: [
        "A provision is recognised when a past event creates a present obligation, an outflow is probable and the amount can be reliably estimated",
        "A contingent liability is disclosed unless the outflow is remote",
        "A provision is reviewed and adjusted at each reporting date",
        "A contingent asset is disclosed when an inflow is probable"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. A provision needs a present obligation, a probable outflow and a reliable estimate; contingent liabilities are disclosed unless remote; provisions are reviewed at each reporting date; contingent assets are disclosed when an inflow is probable.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
