// ACCA FR part B7: Provisions, contingencies (IAS 37) and events after the reporting period (IAS 10). Original content
// (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b7 = {
  lessons: {
    b7a: {
      cap: "Why IAS 37",
      tldr: "IAS 37 allows a provision only for a present obligation, legal or constructive, so provisions cannot be used to smooth profit.",
      icon: "law",
      points: [
        { h: "The old problem", t: "Before IAS 37, companies could set up provisions in good years and release them in bad ones, **smoothing profit**, or take a 'big bath' of provisions in one year." },
        { h: "The fix", t: "A provision is a **liability**, so it needs a **present obligation** from a past event. Management's intention or a board decision is not enough." },
        { h: "What a provision is", t: "A liability of **uncertain timing or amount**. That uncertainty is what sets it apart from trade payables and accruals." },
        { h: "Legal obligation", t: "Arises from a **contract**, from **legislation** or from other operation of law." },
        { h: "Constructive obligation", t: "Arises from the entity's own conduct: an **established pattern of past practice**, published policies or a specific current statement that create a **valid expectation** in others." },
        { h: "Obligating event", t: "The past event that leaves the entity **no realistic alternative** to settling the obligation. An obligation that future actions could avoid is not a present obligation." }
      ],
      visual: {
        kind: "compare", title: "Is there an obligation?",
        cols: ["Legal", "Constructive", "None"],
        rows: [
          { h: "Source", cells: ["Contract or law", "The entity's conduct", "Intention only"] },
          { h: "Example", cells: ["Warranty in a sales contract", "Published refund policy", "Board minute, not announced"] },
          { h: "Can it be avoided?", cells: ["No", "No, others rely on it", "Yes, by changing plans"] },
          { h: "Provision possible?", cells: ["Yes", "Yes", "No"] }
        ]
      },
      terms: [
        { t: "Provision", d: "A liability of uncertain timing or amount." },
        { t: "Legal obligation", d: "An obligation arising from a contract, legislation or other operation of law." },
        { t: "Constructive obligation", d: "An obligation arising from an entity's past practice, published policies or statements that create a valid expectation it will act." },
        { t: "Obligating event", d: "An event that creates an obligation the entity has no realistic alternative to settling." },
        { t: "Profit smoothing", d: "Moving profit between years with provisions or other choices to show a steadier trend than the real one." }
      ],
      example: {
        scenario: "Wexcombe Co, a retailer, has for many years refunded any customer who is unhappy with a purchase, though the law does not require it. The policy is printed on every receipt. Its board also minuted a plan to refurbish its shops next year, which it has told no one about.",
        steps: [
          "Refunds: no law requires them, so there is no legal obligation.",
          "The long practice and the printed policy create a valid expectation in customers: a constructive obligation.",
          "The obligating event is the sale of goods covered by the policy, so a provision for expected refunds is needed.",
          "Refurbishment: a board minute only. Wexcombe could change its mind, so there is no obligation and no provision."
        ],
        answer: "Provide for expected refunds (constructive obligation); make no provision for the refurbishment."
      },
      traps: [
        { wrong: "A board decision creates an obligation.", right: "Only if it is communicated in a way that leaves others relying on it." },
        { wrong: "No law means no obligation.", right: "A constructive obligation can come from the entity's own practice and policies." },
        { wrong: "Provisions can be made for future losses in good years.", right: "There is no present obligation, so IAS 37 forbids it." },
        { wrong: "Expected refunds are only an IAS 37 matter.", right: "IFRS 15 records them too: revenue is cut by the refunds expected, shown as a refund liability, with an asset for goods that come back to be resold." }
      ],
      check: {
        q: "Which creates a constructive obligation?",
        options: ["A clause in a sales contract", "A published policy the company has always followed", "A board decision kept within the company"],
        answer: 1,
        why: "A published policy, followed in practice, creates a valid expectation in others. A contract clause gives a legal obligation; a private decision gives none."
      }
    },
    b7b: {
      cap: "Recognise and measure",
      tldr: "Provide for a present obligation with a probable, estimable outflow, at the best estimate, discounted if material.",
      icon: "scale",
      points: [
        { h: "Three tests", t: "Recognise a provision only when there is a **present obligation** from a past event, an outflow is **probable** (more likely than not) and a **reliable estimate** can be made." },
        { h: "Best estimate", t: "What the entity would rationally pay to settle the obligation, or transfer it, at the reporting date." },
        { h: "One obligation", t: "For a single obligation such as a court case, the **most likely outcome** is usually the best estimate." },
        { h: "Many items", t: "For a large population, such as warranties, use the **expected value**: each outcome times its probability. With a range of equally likely amounts, use the **midpoint**." },
        { h: "Discounting", t: "If the time value of money is material, provide the **present value** at a pre-tax rate. Each year the discount **unwinds**: a finance cost (financing category) that increases the provision." },
        { h: "Recording", t: "Normally Dr expense, Cr provision. A provision is used **only** for the spending it was made for and reviewed at each reporting date." },
        { h: "Reimbursements", t: "An amount expected from an insurer is a **separate asset**, only when **virtually certain**, and never more than the provision. Profit or loss may show the net expense." },
        { h: "What to ignore", t: "Gains on the expected disposal of assets are not deducted. Future events, such as new technology, count only if there is objective evidence they will happen." }
      ],
      visual: {
        kind: "flow", title: "Deciding on a provision",
        steps: [
          { h: "Present obligation?", t: "From a past event, legal or constructive" },
          { h: "Outflow probable?", t: "More likely than not" },
          { h: "Reliable estimate?", t: "Almost always possible" },
          { h: "Measure", t: "Best estimate: most likely or expected value" },
          { h: "Discount", t: "Present value if material; unwind as finance cost" }
        ]
      },
      terms: [
        { t: "Probable", d: "More likely than not to happen." },
        { t: "Best estimate", d: "The amount an entity would rationally pay to settle or transfer an obligation at the reporting date." },
        { t: "Expected value", d: "The total of each possible outcome multiplied by its probability." },
        { t: "Unwinding of the discount", d: "The yearly increase in a discounted provision as the settlement date gets closer, charged as a finance cost." },
        { t: "Virtually certain", d: "So likely that any doubt is negligible." }
      ],
      example: {
        scenario: "On 1 January 20X2 Thorne Co is found liable for damage to a neighbour's land. The court will set the damages, expected to be $600,000, payable on 31 December 20X4. The pre-tax discount rate is 5%; the 3-year discount factor is 0.864.",
        steps: [
          "There is a present obligation from a past event and an outflow is probable; the amount can be estimated: provide.",
          "Present value = $600,000 x 0.864 = $518,400. Dr expense, Cr provision $518,400.",
          "Unwinding in 20X2 = $518,400 x 5% = $25,920. Dr finance cost, Cr provision.",
          "Provision at 31 December 20X2 = $518,400 + $25,920 = $544,320."
        ],
        answer: "20X2: expense $518,400, finance cost $25,920, provision $544,320."
      },
      traps: [
        { wrong: "Probable means almost certain.", right: "Probable means more likely than not, over 50%." },
        { wrong: "Expected value is used for a single court case.", right: "For one obligation the most likely outcome is normally the best estimate." },
        { wrong: "An expected insurance refund reduces the provision.", right: "It is a separate asset, and only if virtually certain." },
        { wrong: "The unwinding is part of the original expense.", right: "It is a finance cost each year." }
      ],
      check: {
        q: "How is the best estimate of a provision for a large number of warranty claims found?",
        options: ["The most likely outcome", "The expected value", "The highest possible cost"],
        answer: 1,
        why: "For a large population of similar items, IAS 37 weights each outcome by its probability."
      }
    },
    b7c: {
      cap: "Contingencies",
      tldr: "Contingent liabilities are disclosed unless remote; contingent assets are disclosed only when probable; neither is recognised.",
      icon: "warning",
      points: [
        { h: "Contingent liability", t: "A **possible** obligation whose existence depends on uncertain future events outside the entity's control, or a present obligation not recognised because an outflow is **not probable** or cannot be **reliably measured**." },
        { h: "Its treatment", t: "**Never recognised**. Disclosed in a note, unless an outflow is **remote**." },
        { h: "Contingent asset", t: "A **possible asset** from past events, confirmed only by uncertain future events outside the entity's control, such as a claim against another party." },
        { h: "Its treatment", t: "**Not recognised**. Disclosed only when an inflow is **probable**. When it becomes **virtually certain**, it is no longer contingent and is recognised as an asset." },
        { h: "Why the difference", t: "Prudence: liabilities are shown more readily than assets, so that income is not anticipated." },
        { h: "What to disclose", t: "The nature of the item and, where practicable, an estimate of its financial effect, the uncertainties, and any possible reimbursement." },
        { h: "Keep reviewing", t: "A contingent liability becomes a **provision** once an outflow becomes probable." }
      ],
      visual: {
        kind: "compare", title: "Likelihood decides",
        cols: ["Obligation (liability)", "Asset"],
        rows: [
          { h: "Virtually certain", cells: ["Provision", "Recognise the asset"] },
          { h: "Probable", cells: ["Provision", "Disclose"] },
          { h: "Possible", cells: ["Disclose", "Nothing"] },
          { h: "Remote", cells: ["Nothing", "Nothing"] }
        ]
      },
      terms: [
        { t: "Contingent liability", d: "A possible obligation depending on uncertain future events, or a present obligation not recognised because an outflow is not probable or cannot be measured reliably." },
        { t: "Contingent asset", d: "A possible asset from past events whose existence depends on uncertain future events outside the entity's control." },
        { t: "Remote", d: "So unlikely that it can be ignored." },
        { t: "Possible", d: "Could happen, but less likely than not." }
      ],
      example: {
        scenario: "At its year end Brenley Co is defending a claim from a customer; its lawyers say Brenley will possibly, but not probably, lose $300,000. Brenley is also suing a supplier for $120,000, and its lawyers think it will probably win.",
        steps: [
          "Customer claim: an outflow is possible, not probable: a contingent liability.",
          "It is not remote, so Brenley discloses its nature and the estimated $300,000 effect.",
          "Supplier claim: an inflow is probable, not virtually certain: a contingent asset.",
          "A probable contingent asset is disclosed, not recognised."
        ],
        answer: "No amounts in the statements; a note describing both claims."
      },
      traps: [
        { wrong: "A probable outflow is a contingent liability.", right: "A probable outflow from a present obligation is a provision." },
        { wrong: "A probable inflow is recognised as an asset.", right: "Only a virtually certain inflow is recognised; a probable one is disclosed." },
        { wrong: "Every contingent liability is disclosed.", right: "Not if the outflow is remote." }
      ],
      check: {
        q: "An outflow from a possible obligation is possible but not probable. What is done?",
        options: ["Recognise a provision", "Disclose a contingent liability", "Nothing at all"],
        answer: 1,
        why: "A possible outflow is a contingent liability: disclosed in a note, not recognised, unless it is remote."
      }
    },
    b7d: {
      cap: "Warranties, contracts",
      tldr: "Provide for warranties at expected value when goods are sold; provide for an onerous contract's least net cost of getting out of it.",
      icon: "shield",
      points: [
        { h: "Warranties", t: "The **sale** of goods with a warranty is the obligating event. The provision is the **expected value** of the repair or replacement costs." },
        { h: "Updating it", t: "Claims paid are set against the provision. At the year end it is brought to the new estimate; the change goes to profit or loss." },
        { h: "Guarantees", t: "A guarantee of another party's debt is an obligation: **provide** if a call on it is **probable**, **disclose** it if possible, and do nothing if remote." },
        { h: "Onerous contracts", t: "A contract where the **unavoidable costs** of meeting it exceed the **economic benefits** expected from it." },
        { h: "Measuring it", t: "Provide for the **lower** of the net cost of fulfilling the contract and the compensation or penalties for leaving it." },
        { h: "Assets first", t: "Before providing, recognise any **impairment** of assets dedicated to the contract." },
        { h: "Not onerous", t: "**Future operating losses** are never provided for: they come from future trading, not a present obligation." }
      ],
      visual: {
        kind: "compare", title: "Onerous contract: fulfil or exit?",
        cols: ["Fulfil", "Exit"],
        rows: [
          { h: "Cost", cells: ["Unavoidable costs less benefits", "Penalty or compensation"] },
          { h: "Provision", cells: ["If this is lower", "If this is lower"] },
          { h: "Example", cells: ["Loss $35,000", "Penalty $28,000: provide this"] }
        ]
      },
      terms: [
        { t: "Warranty", d: "A promise by a seller to repair or replace goods that prove faulty within a stated period." },
        { t: "Onerous contract", d: "A contract in which the unavoidable costs of meeting its obligations exceed the economic benefits expected under it." },
        { t: "Unavoidable costs", d: "The lower of the net cost of fulfilling a contract and the penalty or compensation for not fulfilling it." },
        { t: "Guarantee", d: "A promise to pay another party's debt if that party fails to pay." }
      ],
      example: {
        scenario: "In 20X5 Marlow Co sold 10,000 heaters with a one-year warranty. Experience shows 5% need minor repairs costing $40 each and 2% need major repairs costing $200 each. Marlow also has a contract to supply goods for $150,000 that will cost $185,000 to make; it can cancel by paying a penalty of $28,000.",
        steps: [
          "Warranty: the sales are the obligating event; use expected value.",
          "Expected cost per heater = 5% x $40 + 2% x $200 = $2 + $4 = $6.",
          "Warranty provision = 10,000 x $6 = $60,000.",
          "Contract: fulfilling it loses $185,000 - $150,000 = $35,000; leaving it costs $28,000.",
          "The contract is onerous; provide the lower amount, $28,000."
        ],
        answer: "Warranty provision $60,000 and onerous contract provision $28,000."
      },
      traps: [
        { wrong: "A warranty provision waits for claims.", right: "The sale is the obligating event, so provide when the goods are sold." },
        { wrong: "Provide for the full loss on an onerous contract.", right: "Provide the lower of the net cost of fulfilling and the cost of exiting." },
        { wrong: "Expected losses on a weak product line can be provided.", right: "Future operating losses are not a present obligation." }
      ],
      check: {
        q: "What is the obligating event for a warranty provision?",
        options: ["The customer's claim", "The sale of the goods", "The repair of the goods"],
        answer: 1,
        why: "Selling goods with a warranty creates the obligation, so the provision is made at the time of sale."
      }
    },
    b7e: {
      cap: "Clean-up, restructure",
      tldr: "Provide clean-up when damage is done (decommissioning goes into the asset); restructuring only once announced or begun.",
      icon: "leaf",
      points: [
        { h: "Environmental damage", t: "Provide for cleaning up damage already done only if there is a **legal** obligation (a law in force or virtually certain) or a **constructive** one (a published policy the entity keeps)." },
        { h: "Decommissioning", t: "When installing an asset creates a duty to remove it, the obligation arises **at once**. Provide the **present value** of the cost." },
        { h: "Dr asset, not expense", t: "The decommissioning provision is **added to the cost of the asset** and depreciated with it. The discount unwinds as a **finance cost** in the financing category." },
        { h: "Damage as you go", t: "Damage caused later by production (such as extra land disturbed) is provided as it arises and charged to profit or loss." },
        { h: "Restructuring", t: "A sale or closure of a line of business, closing a location, or a basic change in management structure." },
        { h: "When to provide", t: "Only with a **detailed formal plan** and a **valid expectation** in those affected: implementation has begun or the main features have been **announced**. A board decision alone is not enough." },
        { h: "What to include", t: "Only **direct** costs necessarily entailed and not linked to ongoing activities: redundancies, contract termination costs. **Not** retraining or relocating staff, marketing, new systems or future operating losses." }
      ],
      visual: {
        kind: "compare", title: "Restructuring provision",
        cols: ["Include", "Leave out"],
        rows: [
          { h: "Staff", cells: ["Redundancy payments", "Retraining and relocating staff kept"] },
          { h: "Contracts", cells: ["Penalties for ending contracts", "Costs of contracts kept"] },
          { h: "The future", cells: ["Nothing", "Marketing, new systems, operating losses"] },
          { h: "Asset sales", cells: ["Nothing", "Expected gains are not deducted"] }
        ]
      },
      terms: [
        { t: "Decommissioning", d: "Dismantling and removing an asset and restoring its site at the end of its life." },
        { t: "Restructuring", d: "A programme planned and controlled by management that materially changes the scope of a business or the way it is run." },
        { t: "Detailed formal plan", d: "A plan naming the business affected, locations, staff numbers, costs and timing of a restructuring." }
      ],
      example: {
        scenario: "On 1 January 20X6 Heron Co installs a wind turbine costing $10m. A licence requires it to be removed in 10 years at an estimated cost of $5m. The discount rate is 5%; the 10-year discount factor is 0.614. Heron depreciates the turbine straight-line.",
        steps: [
          "The obligation arises on installation: provision = $5m x 0.614 = $3.07m.",
          "Dr turbine, Cr provision $3.07m: cost = $10m + $3.07m = $13.07m.",
          "Depreciation 20X6 = $13.07m / 10 = $1.307m.",
          "Unwinding 20X6 = $3.07m x 5% = $0.1535m, a finance cost.",
          "Provision at 31 December 20X6 = $3.07m + $0.1535m = $3.2235m."
        ],
        answer: "Profit or loss bears depreciation of $1.307m and a finance cost of $0.154m; the provision is $3.224m."
      },
      traps: [
        { wrong: "Decommissioning is provided over the asset's life.", right: "The full present value is provided at installation and added to the asset." },
        { wrong: "A board decision to restructure is enough.", right: "The plan must be announced or under way so that those affected expect it." },
        { wrong: "Retraining staff is a restructuring cost.", right: "It relates to the ongoing business, so it is left out." },
        { wrong: "Contamination always needs a provision.", right: "Only with a legal or constructive obligation to clean it up." }
      ],
      check: {
        q: "Where is the debit for a decommissioning provision made at installation?",
        options: ["Operating expenses", "The cost of the asset", "Finance costs"],
        answer: 1,
        why: "The present value of the decommissioning cost is part of the asset's cost under IAS 16 and is depreciated."
      }
    },
    b7f: {
      cap: "After the year end",
      tldr: "Events after the year end that show conditions at the year end are adjusted for; new conditions are disclosed if material.",
      icon: "flag",
      points: [
        { h: "The period", t: "From the **end of the reporting period** to the date the statements are **authorised for issue**. That date, and who authorised it, is disclosed." },
        { h: "Adjusting events", t: "Give evidence of **conditions that existed** at the reporting date: the figures are changed." },
        { h: "Examples of adjusting", t: "A court case **settled**; a customer found **insolvent**; inventory sold below cost (NRV); the final cost of an asset bought before the year end; **fraud or errors** found." },
        { h: "Non-adjusting events", t: "Show conditions that **arose after** the reporting date: the figures are **not** changed." },
        { h: "Examples of non-adjusting", t: "A **fire** or flood after the year end; a fall in market values; a major **acquisition**; a share issue; announcing a restructuring." },
        { h: "Disclosure", t: "For each **material** non-adjusting event: its **nature** and an **estimate** of its financial effect, or a statement that no estimate can be made." },
        { h: "Dividends", t: "Dividends declared after the reporting date are **not a liability** at that date; they are disclosed in the notes." },
        { h: "Going concern", t: "If after the year end management decides to **liquidate** or has no realistic alternative, the statements are not prepared on a going concern basis." }
      ],
      visual: {
        kind: "compare", title: "Adjusting or not?",
        cols: ["Adjusting", "Non-adjusting"],
        rows: [
          { h: "What it shows", cells: ["Conditions at the year end", "New conditions after it"] },
          { h: "Customers", cells: ["Insolvent, debt owed at year end", "New customer lost after it"] },
          { h: "Assets", cells: ["Inventory sold below cost", "Warehouse destroyed by fire"] },
          { h: "Legal", cells: ["Year-end court case settled", "New claim for a later event"] },
          { h: "Equity", cells: ["None", "Share issue, dividend declared"] }
        ]
      },
      terms: [
        { t: "Events after the reporting period", d: "Favourable and unfavourable events between the end of the reporting period and the date the statements are authorised for issue." },
        { t: "Adjusting event", d: "An event after the reporting period that gives evidence of conditions that existed at the end of the period." },
        { t: "Non-adjusting event", d: "An event after the reporting period that shows conditions arising after the end of the period." },
        { t: "Date of authorisation", d: "The date the board approves the financial statements for issue." }
      ],
      example: {
        scenario: "Dorne Co's year ended 30 June 20X7; draft profit is $1,800,000 and the statements are authorised on 15 September. In August a customer owing $40,000 at 30 June went into liquidation; the liquidator expects to pay 25% of the debt. Inventory that cost $50,000 was sold in July for $42,000, with no selling costs. In August a fire destroyed plant with a carrying amount of $250,000.",
        steps: [
          "Customer: the debt was already impaired at 30 June: adjusting. Write off 75% x $40,000 = $30,000.",
          "Inventory: the sale shows its net realisable value at 30 June was $42,000: adjusting. Write down $8,000.",
          "Fire: a new condition in August: non-adjusting. Disclose its nature and the $250,000 effect.",
          "Adjusted profit = $1,800,000 - $30,000 - $8,000 = $1,762,000."
        ],
        answer: "Profit becomes $1,762,000; the fire is disclosed in a note."
      },
      traps: [
        { wrong: "Every event after the year end is disclosed only.", right: "Events that show year-end conditions change the figures." },
        { wrong: "A dividend declared after the year end is a liability.", right: "There was no obligation at the reporting date: disclose only." },
        { wrong: "A loss after the year end is always non-adjusting.", right: "A loss that reveals a year-end condition, such as insolvency, is adjusting." }
      ],
      check: {
        q: "A customer that owed money at the year end goes bankrupt a month later. What kind of event is this?",
        options: ["Adjusting", "Non-adjusting", "Not an event after the reporting period"],
        answer: 0,
        why: "The bankruptcy gives evidence that the debt was already doubtful at the reporting date, so the receivable is written down."
      }
    }
  },
  questions: [
    {
      id: "b7a-01", o: "b7a", type: "mc", marks: 2, diff: 1,
      stem: "How does IAS 37 define a provision?",
      options: [
        "A liability of uncertain timing or amount",
        "An amount set aside from profit for future losses",
        "Any expense accrued at the reporting date",
        "A possible obligation disclosed in the notes"
      ],
      answer: 0,
      wrong: { 1: "Setting profit aside for future losses is what IAS 37 was written to stop.", 2: "An accrual is a liability, but usually of known timing and amount, so it is not a provision.", 3: "A possible obligation is a contingent liability, not a provision." },
      why: "A provision is a liability, so it needs a present obligation, and it differs from other liabilities through the uncertainty about its timing or amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-02", o: "b7a", type: "mc", marks: 2, diff: 1,
      stem: "What was the main problem that IAS 37 was issued to deal with?",
      options: [
        "Companies disclosing far too much detail about the legal claims against them",
        "Provisions being made without an obligation, to smooth profits",
        "Provisions being discounted at too high a rate",
        "Companies failing to accrue for unpaid invoices"
      ],
      answer: 1,
      wrong: { 0: "Over-disclosure was not the concern; provisions themselves were being misused.", 2: "Discounting is part of measurement, not the reason for the standard.", 3: "Accruals for invoices are routine and not what IAS 37 addresses." },
      why: "Without a standard, provisions were set up and released at will, moving profit between years. IAS 37 ties them to a present obligation.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-03", o: "b7a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following create a constructive obligation?",
      options: [
        "A published environmental policy that the company has always honoured",
        "A long-standing practice of refunding unhappy customers, though the law does not require it",
        "A board decision to close a factory, not yet communicated to anyone",
        "A new law requiring companies to clean up land they have polluted",
        "Management's intention to repaint its offices next year"
      ],
      answer: [0, 1],
      wrong: { 2: "A decision kept inside the company creates no expectation in others, so no obligation.", 3: "A law creates a legal obligation, not a constructive one.", 4: "An intention can be changed, so it creates no obligation." },
      why: "A constructive obligation comes from the entity's own published policies or established practice, which create a valid expectation in others that it will act.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-04", o: "b7a", type: "match", marks: 2, diff: 2,
      stem: "What kind of obligation, if any, does each item create at the reporting date?",
      rows: [
        "A one-year warranty written into each sales contract",
        "A retailer's well-known practice of exchanging goods beyond what the law requires",
        "A board minute agreeing to close a branch, not yet announced",
        "A law in force that requires the company to clean up land it has already polluted"
      ],
      cols: ["Legal obligation", "Constructive obligation", "No obligation"],
      answer: [0, 1, 2, 0],
      why: "Contracts and laws create legal obligations; an established practice creates a constructive one; an unannounced decision can still be reversed, so it creates none.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-05", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A constructive obligation arises as soon as the board decides on a course of action. 2: An entity can have an obligation even when it does not know who the party owed is. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: a decision must be communicated so that others rely on it.", 2: "Statement 1 is false: a board decision alone can be reversed.", 3: "Statement 2 is true: an obligation may be owed to the public at large." },
      why: "An obligation always involves another party, but that party may be the public at large. A board decision alone creates no obligation until it raises a valid expectation in others.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-06", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "In a very profitable year, the finance director of Halbury Co proposes a provision of $2m 'for possible future trading losses'. No event has yet occurred that would cause losses. What is the correct treatment under IAS 37?",
      options: [
        "Provide $2m, as a prudent estimate",
        "Provide $2m and disclose the reason for it in the notes",
        "Disclose a contingent liability of $2m",
        "Make no provision and no disclosure for it"
      ],
      answer: 3,
      wrong: { 0: "Prudence does not allow a liability with no present obligation.", 1: "Disclosure does not make an invalid provision acceptable.", 2: "A contingent liability needs a possible obligation from a past event; future trading losses are not one." },
      why: "Future operating losses arise from future trading, not from a past event, so there is no present obligation. A provision would only smooth profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-07", o: "b7a", type: "mc", marks: 2, diff: 1,
      stem: "A ________ obligation arises from an entity's established pattern of past practice, published policies or a specific current statement that creates a valid expectation in others. Which word correctly completes this sentence?",
      options: ["legal", "contingent", "constructive", "contractual"],
      answer: 2,
      wrong: { 0: "A legal obligation comes from a contract or law.", 1: "Contingent describes a possible obligation, not where an obligation comes from.", 3: "A contractual obligation is a kind of legal obligation." },
      why: "IAS 37 calls an obligation arising from the entity's own conduct, which others rely on, a constructive obligation.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-08", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "What is an obligating event?",
      options: [
        "An event that creates an obligation the entity has no realistic alternative to settling",
        "An event after the reporting period that confirms the amount of a liability already recognised",
        "A decision by management to spend money in the future",
        "An event that makes an outflow of resources possible"
      ],
      answer: 0,
      wrong: { 1: "An obligating event happens before the reporting date; events after it are covered by IAS 10.", 2: "A decision can be reversed, so it leaves a realistic alternative.", 3: "A possible outflow alone describes a contingent liability, not an obligating event." },
      why: "IAS 37 requires a past event that leaves no realistic alternative to settlement, because settlement can be enforced by law or others validly expect it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-09", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why a standard on provisions was needed?",
      options: [
        "To allow companies to build up reserves in good years for bad years",
        "To stop provisions being used to move profit between years",
        "To require a present obligation before a provision is made",
        "To set a consistent basis for measuring provisions once they are recognised"
      ],
      answer: 0,
      wrong: { 1: "This is a reason: profit smoothing was the main abuse.", 2: "This is a reason: tying provisions to obligations is the core of IAS 37.", 3: "This is a reason: IAS 37 sets out how to make a best estimate." },
      why: "Building up reserves in good years is the profit smoothing IAS 37 stops: provisions must reflect obligations, not management's wishes.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-10", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Anya Ross is the finance director of Linfield Co, a clothing retailer. For many years Linfield has refunded any customer who returns goods within 60 days, though the law requires refunds only for faulty goods. The policy is shown in every shop. Which describes Linfield's position at its year end?",
      options: [
        "A legal obligation for all expected refunds",
        "No obligation, as the law does not require refunds",
        "A contingent liability for expected refunds",
        "A constructive obligation for expected refunds"
      ],
      answer: 3,
      wrong: { 0: "The law covers only faulty goods; the wider refunds come from Linfield's own policy.", 1: "An obligation can arise without a law, from the entity's conduct.", 2: "Refunds are probable and estimable from experience, so this is a provision, not a contingency." },
      why: "Linfield's displayed, long-followed policy creates a valid expectation in customers, a constructive obligation; the sales are the obligating event.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-11", o: "b7a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO features must an obligation have for an entity to have a liability?",
      options: [
        "It is a present obligation",
        "It arises from a past event",
        "It is set out in a contract",
        "It has been approved by the board",
        "Its amount is known exactly"
      ],
      answer: [0, 1],
      wrong: { 2: "Obligations can also come from law or from the entity's conduct.", 3: "Board approval is not needed; an obligation exists whatever the board decides.", 4: "A provision is a liability whose amount is uncertain." },
      why: "A liability is a present obligation arising from past events, whose settlement is expected to lead to an outflow of resources.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-12", o: "b7a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about obligations under IAS 37 true or false?",
      rows: [
        "A constructive obligation can exist without any law or contract.",
        "An obligation must be owed to a party the entity can name.",
        "Management's intention to incur a cost creates an obligation.",
        "A legal obligation can arise from legislation."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Constructive obligations come from conduct; legal ones from contracts and law. The party owed may be the public at large, and an intention alone is not an obligation.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-13", o: "b7a", type: "mc", marks: 2, diff: 3,
      stem: "Corwen Co runs river ferries. A new regulation says that any ferry carrying passengers after 1 March 20X9 must have a low-emission engine. At its year end of 31 December 20X8 Corwen has replaced no engines; it could instead sell its older ferries or take them out of service. Should Corwen provide for the cost of new engines at 31 December 20X8?",
      options: [
        "Yes, because the regulation has been passed",
        "Yes, because Corwen intends to keep using the ferries",
        "No, but it must provide now for penalties for running ferries with old engines after 1 March 20X9",
        "No, because Corwen could avoid the cost by its future actions"
      ],
      answer: 3,
      wrong: { 0: "The regulation creates no present obligation to buy engines: Corwen could still sell or withdraw the ferries.", 1: "An intention is not an obligation.", 2: "No breach has happened by the year end, so there is no obligation to pay penalties to provide for." },
      why: "An obligation that depends on the entity's future conduct is not a present obligation. Corwen could avoid the cost by selling or withdrawing the ferries, so there is no obligating event at the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7a-14", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "A new chief executive records very large provisions in her first year, making that year's loss bigger so that later years look stronger. This is known as ________. Which words correctly complete this sentence?",
      options: ["a big bath", "window dressing", "creative disclosure", "a contingent provision"],
      answer: 0,
      wrong: { 1: "Window dressing arranges transactions around a year end to flatter it, not to inflate one year's loss.", 2: "This is not a recognised term for the practice.", 3: "A provision is never contingent: contingent items are not recognised." },
      why: "A 'big bath' loads provisions into one bad year so that their later release flatters future profits, one of the abuses IAS 37 stops.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7a-15", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes when an announcement by an entity creates a constructive obligation?",
      options: [
        "When it is specific enough to create a valid expectation in those affected",
        "When it is made to the entity's own board",
        "When it is recorded in the board minutes",
        "When it has been reviewed and approved by the entity's external auditors"
      ],
      answer: 0,
      wrong: { 1: "Telling the board keeps the matter inside the entity; no one outside relies on it.", 2: "Minutes record a decision but tell no one outside the entity.", 3: "Auditors do not approve announcements, and their view does not create obligations." },
      why: "A constructive obligation needs those affected to have a valid expectation that the entity will act, which a specific public statement can create.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-01", o: "b7b", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X2 Thurlow Co becomes liable to pay $500,000 on 31 December 20X4. The pre-tax discount rate is 6% and the 3-year discount factor is 0.840. Using that factor to measure the provision at 1 January 20X2 and then unwinding the discount at 6%, what is the provision at 31 December 20X2? Give your answer to the nearest $.",
      answer: { value: 445200, dp: 0, unit: "$" },
      steps: [
        "Provision at 1 January 20X2 = $500,000 x 0.840 = $420,000.",
        "Unwinding of the discount for 20X2 = $420,000 x 6% = $25,200.",
        "Provision at 31 December 20X2 = $420,000 + $25,200 = $445,200."
      ],
      why: "A provision is measured at present value when the time value of money is material, and the discount unwinds each year as a finance cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-02", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "At its year end Ludlow Co is being sued by a former customer. Its lawyers say there is a 70% chance that Ludlow will lose and pay damages of $800,000, and a 30% chance that it will win and pay nothing. What provision should Ludlow make?",
      options: ["$560,000", "$800,000", "Nothing: disclose a contingent liability", "$240,000"],
      answer: 1,
      wrong: { 0: "This is an expected value, used for a large population of items, not for a single obligation.", 2: "A loss is probable (70%), so a provision is needed, not just disclosure.", 3: "This weights the damages by the chance of winning." },
      why: "An outflow is probable, so a provision is made. For a single obligation the best estimate is usually the most likely outcome: $800,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-03", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "Morton Co must pay compensation that its lawyers estimate at between $300,000 and $500,000, with every amount in the range as likely as any other. What provision should Morton make?",
      options: ["$300,000", "$500,000", "Nothing, as no reliable estimate can be made", "$400,000"],
      answer: 3,
      wrong: { 0: "The lowest amount understates the obligation when all amounts are equally likely.", 1: "The highest amount is not the best estimate; IAS 37 does not require the most cautious figure.", 2: "A range of outcomes is enough for a reliable estimate." },
      why: "Where a continuous range of outcomes is equally likely, IAS 37 uses the midpoint of the range: ($300,000 + $500,000) / 2 = $400,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-04", o: "b7b", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X1 Quenby Co recognised a provision at the present value of $2,000,000 payable in five years. The pre-tax discount rate is 7% and the 5-year discount factor is 0.713. What is the finance cost for the unwinding of the discount in 20X1? Give your answer to the nearest $.",
      answer: { value: 99820, dp: 0, unit: "$" },
      steps: [
        "Provision at 1 January 20X1 = $2,000,000 x 0.713 = $1,426,000.",
        "Finance cost for 20X1 = $1,426,000 x 7% = $99,820."
      ],
      why: "The unwinding is the discount rate applied to the opening present value; it increases the provision and is shown as a finance cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-05", o: "b7b", type: "match", marks: 2, diff: 2,
      stem: "Should a provision be recognised at the reporting date in each case?",
      rows: [
        "A court has ruled against the company; damages of about $200,000 will be paid next month",
        "The company expects to lose money on a product line next year",
        "Lawyers say a claim against the company has a 20% chance of succeeding",
        "Goods sold this year carry a warranty, and claims are expected from past experience"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "The court ruling and the warranties are present obligations from past events with probable outflows. Future losses are not an obligation, and a 20% chance is not probable.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-06", o: "b7b", type: "mc", marks: 2, diff: 3,
      stem: "Nesbit Co has a provision of $600,000 for damage its product caused. Its insurer has accepted the claim and will pay $450,000; the payment is virtually certain. How is this shown in Nesbit's statement of financial position?",
      options: [
        "A provision of $600,000 and a separate asset of $450,000",
        "A provision of $150,000",
        "A provision of $600,000, with the reimbursement disclosed only",
        "A provision of $450,000"
      ],
      answer: 0,
      wrong: { 1: "IAS 37 does not allow the reimbursement to be netted against the provision in the statement of financial position.", 2: "A virtually certain reimbursement is recognised as an asset, not only disclosed.", 3: "The provision is the full obligation; the insurer's payment is separate." },
      why: "A reimbursement is a separate asset, recognised only when virtually certain and no larger than the provision. Profit or loss may show the expense net of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-07", o: "b7b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are conditions that IAS 37 sets for recognising a provision?",
      options: [
        "An outflow of resources is probable",
        "The amount is known with certainty",
        "A reliable estimate of the amount can be made",
        "The board has approved the expenditure",
        "The payment will be made within 12 months"
      ],
      answer: [0, 2],
      wrong: { 1: "A provision is by definition uncertain in amount; only a reliable estimate is needed.", 3: "Board approval is not a condition; the obligation is what matters.", 4: "Timing does not matter; long-term provisions are discounted." },
      why: "A provision is recognised when there is a present obligation from a past event, an outflow is probable and the amount can be reliably estimated.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-08", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A provision may be used for any expenditure the entity chooses. 2: Provisions are reviewed at each reporting date and adjusted to the current best estimate. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: a provision is used only for the spending it was made for.", 2: "Statement 1 is false: using a provision for other costs would hide them.", 3: "Statement 2 is true: IAS 37 requires a review each reporting date." },
      why: "IAS 37 allows a provision to be used only for the expenditure it was recognised for, and requires every provision to be reviewed and adjusted at each reporting date.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-09", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "Orrin Co has a provision for site clearance of $900,000. It expects to sell old equipment from the site for a gain of $100,000. What provision should Orrin show?",
      options: ["$800,000", "$1,000,000", "$900,000", "$900,000 less the equipment's carrying amount"],
      answer: 2,
      wrong: { 0: "Gains on the expected disposal of assets are not deducted in measuring a provision.", 1: "The gain is not added either; it is simply ignored until it arises.", 3: "The carrying amount of the equipment has nothing to do with the obligation." },
      why: "IAS 37 says gains from the expected disposal of assets are not taken into account in measuring a provision; they are recognised when the asset is sold.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-10", o: "b7b", type: "mc", marks: 2, diff: 3,
      stem: "Pelham Co's legal claims provision was $300,000 at the start of the year. During the year it paid $70,000 of claims and charged them to the provision. At the year end the best estimate of the remaining claims is $260,000. What is the effect on profit or loss for the year?",
      options: ["A charge of $30,000", "A credit of $40,000", "A charge of $100,000", "A charge of $260,000"],
      answer: 0,
      wrong: { 1: "This compares the closing estimate with the opening balance and forgets that $70,000 was used.", 2: "The $70,000 paid was charged to the provision, not to profit or loss.", 3: "Only the increase needed is charged; most of the provision was already made." },
      why: "Provision after payments = $300,000 - $70,000 = $230,000. Raising it to $260,000 needs a charge of $30,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-11", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "Which rate does IAS 37 require when a provision is discounted?",
      options: [
        "The entity's post-tax weighted average cost of capital across all its activities",
        "The rate on the entity's existing borrowings",
        "A pre-tax rate reflecting the time value of money and the risks of the liability",
        "The rate set by the tax authority"
      ],
      answer: 2,
      wrong: { 0: "IAS 37 requires a pre-tax rate specific to the liability, not the entity's overall cost of capital.", 1: "The rate on existing debt need not reflect the risks of this liability.", 3: "Tax authority rates are not used in measuring provisions." },
      why: "The discount rate is pre-tax and reflects current market views of the time value of money and the risks specific to the liability, unless those risks are already in the cash flows.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-12", o: "b7b", type: "mc", marks: 2, diff: 1,
      stem: "In IAS 37, an outflow of resources is 'probable' when it is ________. Which words correctly complete this sentence?",
      options: ["more likely than not", "virtually certain", "possible but unlikely", "at least 90% likely"],
      answer: 0,
      wrong: { 1: "Virtually certain is the test for recognising contingent assets and reimbursements.", 2: "Possible but unlikely describes a contingent liability.", 3: "IAS 37 sets no 90% threshold." },
      why: "IAS 37 treats an event as probable when it is more likely than not to occur, a probability above 50%.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-13", o: "b7b", type: "num", marks: 2, diff: 3,
      stem: "At 31 December 20X3 Rendle Co's provision for a payment due on 31 December 20X5 stands at $356,000, measured at a pre-tax discount rate of 5%. Nothing is paid in 20X4 and the estimate of the payment does not change. What is the provision at 31 December 20X4? Give your answer to the nearest $.",
      answer: { value: 373800, dp: 0, unit: "$" },
      steps: [
        "Unwinding of the discount for 20X4 = $356,000 x 5% = $17,800.",
        "Provision at 31 December 20X4 = $356,000 + $17,800 = $373,800."
      ],
      why: "As the payment date gets closer, the present value rises by the discount rate on the opening balance each year; the increase is a finance cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7b-14", o: "b7b", type: "mc", marks: 2, diff: 1,
      stem: "Before its year end a court found Sallow Co liable to a claimant. The court will set the damages next year; Sallow's lawyers expect them to be about $150,000. Which entry does Sallow make at its year end?",
      options: [
        "Dr Provision $150,000, Cr Profit or loss $150,000",
        "Dr Profit or loss $150,000, Cr Provision $150,000",
        "Dr Retained earnings $150,000, Cr Provision $150,000",
        "No entry; disclose the damages in a note"
      ],
      answer: 1,
      wrong: { 0: "This reverses the entry: it would release a provision and increase profit.", 2: "The expense goes through profit or loss, not straight to retained earnings.", 3: "The obligation is present and an outflow probable, and the amount can be estimated, so a provision is recognised." },
      why: "Recognising a provision for damages is an expense in profit or loss and a liability in the statement of financial position.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-15", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about measuring provisions is FALSE?",
      options: [
        "The expected value is used for a large population of similar items",
        "The discount unwinds each year as a finance cost",
        "The most cautious possible amount must always be provided",
        "A reimbursement is recognised only if virtually certain"
      ],
      answer: 2,
      wrong: { 0: "True: expected value suits warranties and similar large populations.", 1: "True: the increase in a discounted provision is a finance cost.", 3: "True: a reimbursement asset needs virtual certainty." },
      why: "IAS 37 requires the best estimate, not the most cautious amount; prudence does not justify overstating liabilities.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-01", o: "b7c", type: "mc", marks: 2, diff: 1,
      stem: "How does IAS 37 require a contingent liability to be treated, unless the outflow is remote?",
      options: [
        "Disclosed in the notes, not recognised",
        "Recognised as a liability at the best estimate",
        "Recognised at the expected value",
        "Ignored until it is settled"
      ],
      answer: 0,
      wrong: { 1: "Recognition is for provisions, where an outflow is probable.", 2: "Contingent liabilities are never recognised, whatever measure is used.", 3: "Unless remote, it must be disclosed so that users know of it." },
      why: "Contingent liabilities are not recognised. They are disclosed, unless the possibility of an outflow is remote.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-02", o: "b7c", type: "match", marks: 2, diff: 2,
      stem: "Varley Co is the defendant in four unrelated claims. How should each be treated?",
      rows: [
        "Lawyers say an outflow is probable and can be estimated",
        "Lawyers say an outflow is possible but not probable",
        "Lawyers say an outflow is remote",
        "An outflow is probable but no reliable estimate can be made"
      ],
      cols: ["Provision", "Disclose a contingent liability", "Nothing"],
      answer: [0, 1, 2, 1],
      why: "A probable, estimable outflow is a provision; a possible one is disclosed; a remote one is ignored. A present obligation that cannot be measured reliably is a contingent liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-03", o: "b7c", type: "match", marks: 2, diff: 2,
      stem: "Wedmore Co has four claims against other parties. How should each be treated?",
      rows: [
        "An inflow is virtually certain",
        "An inflow is probable",
        "An inflow is possible but not probable",
        "An inflow is remote"
      ],
      cols: ["Recognise an asset", "Disclose a contingent asset", "Nothing"],
      answer: [0, 1, 2, 2],
      why: "A virtually certain inflow is no longer contingent and is recognised. A probable contingent asset is disclosed; a less likely one is not mentioned.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-04", o: "b7c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the best description of a contingent asset?",
      options: [
        "An asset recognised at an amount that is uncertain because its market value changes often",
        "An asset held as security for a loan",
        "A possible asset from past events, confirmed only by uncertain future events outside the entity's control",
        "An asset that will be received in more than one year"
      ],
      answer: 2,
      wrong: { 0: "Many recognised assets have uncertain values; a contingent asset is one whose existence is uncertain.", 1: "An asset given as security is a recognised asset with a charge on it.", 3: "A long-term receivable is a recognised asset." },
      why: "A contingent asset is a possible asset: whether it exists depends on future events the entity does not control, such as the outcome of a court case.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-05", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A contingent asset is disclosed when an inflow of economic benefits is probable. 2: A contingent liability is disclosed when an outflow is possible, unless remote. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: possible outflows are disclosed unless remote.", 1: "Statement 1 is also true: a probable inflow is disclosed.", 3: "Both statements set out IAS 37's disclosure rules." },
      why: "IAS 37 discloses contingent assets when an inflow is probable and contingent liabilities unless an outflow is remote.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-06", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Yarrow Co is suing a competitor for $250,000 for breach of patent. Its lawyers say it will probably win, but the case has not been decided. How should Yarrow treat the claim?",
      options: [
        "Recognise a receivable of $250,000",
        "Recognise income of $250,000 and disclose the uncertainty",
        "Disclose it in a note, without recognising it",
        "Make no mention of it until the money is received"
      ],
      answer: 2,
      wrong: { 0: "A receivable needs the inflow to be virtually certain; probable is not enough.", 1: "Recognising income would anticipate a gain that is not yet virtually certain.", 3: "A probable contingent asset must be disclosed." },
      why: "A probable inflow from a contingent asset is disclosed, not recognised; only when it becomes virtually certain is an asset recognised.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-07", o: "b7c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would be contingent liabilities of Zennor Co?",
      options: [
        "A claim against Zennor that lawyers say it will possibly lose",
        "A present obligation that cannot be measured with sufficient reliability",
        "A court judgment against Zennor for $40,000, unpaid at the year end",
        "A claim against Zennor that lawyers say is very unlikely to succeed",
        "Trade payables whose invoices have not yet been checked"
      ],
      answer: [0, 1],
      wrong: { 2: "A judgment is a present obligation with a known amount: a liability is recognised.", 3: "A remote claim is not disclosed at all.", 4: "Trade payables are ordinary liabilities, recognised in full." },
      why: "A contingent liability is a possible obligation, or a present obligation not recognised because the outflow is not probable or cannot be measured reliably.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-08", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Why does IAS 37 require a probable outflow to be provided for but allow a probable inflow only to be disclosed?",
      options: [
        "To avoid recognising income that may never be realised",
        "Because liabilities are easier to measure than assets",
        "Because assets are always measured at cost",
        "Because users of financial statements are not interested in contingent assets"
      ],
      answer: 0,
      wrong: { 1: "Both may be hard to measure; measurement is not the reason for the difference.", 2: "The measurement basis of other assets is not relevant to contingent assets.", 3: "Probable contingent assets are disclosed precisely because users find them relevant." },
      why: "The asymmetry is prudence: income is not recognised until it is virtually certain, while probable obligations are provided for.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-09", o: "b7c", type: "mc", marks: 2, diff: 1,
      stem: "When the inflow from a contingent asset becomes ________, the asset is no longer contingent and is recognised. Which words correctly complete this sentence?",
      options: ["probable", "virtually certain", "possible", "more likely than not"],
      answer: 1,
      wrong: { 0: "A probable inflow is disclosed only.", 2: "A possible inflow is not even disclosed.", 3: "More likely than not means probable, which leads only to disclosure." },
      why: "IAS 37 recognises an asset only when the inflow is virtually certain; at that point it is not a contingent asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-10", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT required to be disclosed for a contingent liability, where practicable?",
      options: [
        "A brief description of its nature",
        "An estimate of its financial effect",
        "The uncertainties about the amount or timing",
        "The journal entry for it"
      ],
      answer: 3,
      wrong: { 0: "Required: users need to know what the item is.", 1: "Required where practicable: an estimate of the financial effect.", 2: "Required where practicable: the uncertainties about amount or timing." },
      why: "IAS 37 asks for the nature of the item and, where practicable, its estimated effect, the uncertainties and any reimbursement. Journal entries are not disclosed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-11", o: "b7c", type: "mc", marks: 2, diff: 3,
      stem: "Ashby Co disclosed a contingent liability for a customer's claim of $180,000 last year. This year, new evidence means its lawyers now think it will probably lose and pay about $180,000. What should Ashby do?",
      options: [
        "Keep disclosing the contingent liability",
        "Remove the disclosure, as the case continues",
        "Disclose the claim and recognise $180,000 as a contingent asset",
        "Recognise a provision of $180,000 in the current year"
      ],
      answer: 3,
      wrong: { 0: "Once the outflow is probable, disclosure alone is no longer enough.", 1: "The claim has become more serious, not less.", 2: "A claim against Ashby cannot be its asset." },
      why: "Contingencies are reassessed continually. When an outflow becomes probable and can be estimated, a provision is recognised in the period of the change.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-12", o: "b7c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about contingencies true or false?",
      rows: [
        "Contingent liabilities are recognised in the statement of financial position.",
        "A remote contingent liability need not be disclosed.",
        "A probable contingent asset is disclosed in the notes.",
        "A contingent asset is recognised when its inflow is probable."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Contingent items are never recognised. Contingent liabilities are disclosed unless remote; contingent assets only when probable. Recognition of an asset needs virtual certainty.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-13", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Bella Moreno, the financial controller of Calder Co, is told by the lawyers that a supplier's claim against Calder is very unlikely to succeed: they regard the chance of any payment as remote. Which treatment should she apply?",
      options: [
        "Provide for 10% of the claim",
        "Disclose the claim as a contingent liability",
        "Provide for the full claim",
        "Neither provide for nor disclose it"
      ],
      answer: 3,
      wrong: { 0: "A provision needs a probable outflow, and IAS 37 does not provide a fraction of a single claim.", 1: "A remote outflow is not disclosed as a contingent liability.", 2: "The outflow is far from probable, so no provision is made." },
      why: "Where the possibility of an outflow is remote, IAS 37 requires neither a provision nor disclosure.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-14", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following describes a contingent liability rather than a provision?",
      options: [
        "A possible obligation to be confirmed by a court ruling",
        "A present obligation where an outflow is probable",
        "A warranty obligation for goods sold this year",
        "Damages awarded by a court before the year end"
      ],
      answer: 0,
      wrong: { 1: "A probable outflow from a present obligation is a provision.", 2: "Warranties give a present obligation and probable outflows, so a provision is made.", 3: "An award before the year end is a present obligation, recognised as a liability." },
      why: "A possible obligation whose existence will be confirmed only by uncertain future events is a contingent liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7c-15", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about contingent assets is FALSE?",
      options: [
        "They are not recognised in the statement of financial position",
        "They are disclosed when an inflow is probable",
        "They are recognised as income when an inflow is more likely than not",
        "They can arise from claims the entity is pursuing through the courts"
      ],
      answer: 2,
      wrong: { 0: "True: contingent assets are never recognised.", 1: "True: a probable inflow is disclosed.", 3: "True: legal claims are the classic contingent asset." },
      why: "More likely than not is probable, which gives disclosure only. Income is recognised only when the inflow is virtually certain.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-01", o: "b7d", type: "mc", marks: 2, diff: 1,
      stem: "When is a provision for warranty costs on goods sold first recognised?",
      options: [
        "When the goods are sold",
        "When customers make claims",
        "When the repairs are carried out",
        "When the warranty period ends"
      ],
      answer: 0,
      wrong: { 1: "The obligation already exists before any claim: it arose when the goods were sold.", 2: "Repairs settle the obligation; they do not create it.", 3: "At the end of the warranty period the obligation lapses." },
      why: "Selling goods under warranty is the obligating event, so the expected cost of claims is provided for in the period of sale.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-02", o: "b7d", type: "num", marks: 2, diff: 2,
      stem: "In 20X6 Dunham Co sold 12,000 kettles with a one-year warranty. Experience shows that 6% need minor repairs costing $50 each and 2% need replacing at a cost of $300 each. What warranty provision should Dunham make at 31 December 20X6? Give your answer to the nearest $.",
      answer: { value: 108000, dp: 0, unit: "$" },
      steps: [
        "Minor repairs = 12,000 x 6% x $50 = $36,000.",
        "Replacements = 12,000 x 2% x $300 = $72,000.",
        "Provision = $36,000 + $72,000 = $108,000."
      ],
      why: "For a large population of similar items the best estimate is the expected value: each outcome weighted by its probability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-03", o: "b7d", type: "mc", marks: 2, diff: 2,
      stem: "Ely Co sold 5,000 machines this year with a warranty. Past experience is in the table. What warranty provision should Ely make?",
      table: { caption: "Ely Co: expected warranty claims per machine", head: ["Outcome", "Probability", "Cost per machine"], rows: [["No fault", "75%", "$0"], ["Minor fault", "20%", "$80"], ["Major fault", "5%", "$400"]] },
      options: ["$0", "$100,000", "$2,400,000", "$180,000"],
      answer: 3,
      wrong: { 0: "This uses the most likely outcome for each machine (no fault), which suits a single obligation, not a large population.", 1: "This leaves out the minor faults.", 2: "This charges both repair costs on every machine, ignoring the probabilities." },
      why: "Expected cost per machine = 20% x $80 + 5% x $400 = $16 + $20 = $36. Provision = 5,000 x $36 = $180,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-04", o: "b7d", type: "mc", marks: 2, diff: 2,
      stem: "Fenwick Co must supply goods under a contract for $200,000. Making them will now cost $260,000. Fenwick can cancel the contract by paying a penalty of $45,000. What provision is needed?",
      options: ["$45,000", "$60,000", "$260,000", "$105,000"],
      answer: 0,
      wrong: { 1: "This is the loss on fulfilling the contract, but leaving it costs less.", 2: "The cost of fulfilling ignores the $200,000 that would be received.", 3: "This adds the loss and the penalty; Fenwick would bear only one of them." },
      why: "The contract is onerous. The provision is the lower of the net cost of fulfilling ($60,000) and the penalty for leaving ($45,000): $45,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-05", o: "b7d", type: "mc", marks: 2, diff: 2,
      stem: "Garnet Co has a contract to deliver services for $500,000. Fulfilling it will cost $530,000. Cancelling it would cost a penalty of $80,000. What provision is needed?",
      options: ["$80,000", "$530,000", "$30,000", "Nothing, as the contract is still profitable overall"],
      answer: 2,
      wrong: { 0: "The penalty is higher than the loss on fulfilling, so Garnet would fulfil the contract.", 1: "The cost of fulfilling must be set against the $500,000 that will be received.", 3: "Costs exceed the benefits by $30,000, so the contract is onerous." },
      why: "The unavoidable cost is the lower of the net cost of fulfilling ($530,000 - $500,000 = $30,000) and the $80,000 penalty: $30,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-06", o: "b7d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about onerous contracts are correct?",
      options: [
        "The provision is based on the least net cost of leaving the contract",
        "Any impairment of assets dedicated to the contract is recognised before the provision",
        "Expected losses from future trading are provided for as onerous contracts",
        "A contract is onerous if it is less profitable than expected",
        "The provision is the total cost of fulfilling the contract"
      ],
      answer: [0, 1],
      wrong: { 2: "Future operating losses are not provided for: they are not a present obligation.", 3: "A contract is onerous only when unavoidable costs exceed the benefits, not when profit is merely lower.", 4: "Benefits receivable are set against the costs, and exit may be cheaper." },
      why: "An onerous contract is provided for at the lower of the net cost of fulfilling it and the cost of leaving it, after first recognising any impairment of assets dedicated to it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-07", o: "b7d", type: "mc", marks: 2, diff: 3,
      stem: "Hadley Co's warranty provision was $40,000 at 1 January 20X7. Claims paid in 20X7 of $28,000 were charged against it. The required provision at 31 December 20X7 is $45,000. What is the warranty expense in profit or loss for 20X7?",
      options: ["$5,000", "$45,000", "$73,000", "$33,000"],
      answer: 3,
      wrong: { 0: "This is the change in the balance, ignoring the $28,000 of claims used.", 1: "This is the closing balance; most of it was already provided last year.", 2: "This adds the claims and the closing provision, double counting the $28,000." },
      why: "Provision after claims = $40,000 - $28,000 = $12,000. Raising it to $45,000 needs an expense of $33,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-08", o: "b7d", type: "match", marks: 2, diff: 2,
      stem: "Iona Co has guaranteed the bank loans of three other companies and is reviewing a warranty. How should each be treated?",
      rows: [
        "Guaranteed company A is in good health; a call on the guarantee is remote",
        "Guaranteed company B has missed payments; a call is probable and can be estimated",
        "Guaranteed company C has cash-flow problems; a call is possible but not probable",
        "Goods sold with a warranty; claims are probable and estimable"
      ],
      cols: ["Provision", "Disclose only", "Nothing"],
      answer: [2, 0, 1, 0],
      why: "Under IAS 37 a probable, estimable outflow is provided for; a possible one is disclosed as a contingent liability; a remote one needs nothing.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-09", o: "b7d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following defines an onerous contract?",
      options: [
        "A contract whose unavoidable costs exceed the economic benefits expected under it",
        "A contract that has been cancelled by the customer",
        "A contract on which the customer may default and leave invoices unpaid",
        "A contract that runs for more than one year"
      ],
      answer: 0,
      wrong: { 1: "A cancelled contract no longer has unavoidable costs of being fulfilled.", 2: "Credit risk on a customer is an impairment matter, not an onerous contract.", 3: "Length does not make a contract onerous." },
      why: "IAS 37 defines an onerous contract as one where the unavoidable costs of meeting its obligations exceed the economic benefits expected to be received.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-10", o: "b7d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A warranty provision for a large number of items is measured at the most likely outcome. 2: A manufacturer that has always repaired faults free of charge after its formal warranty ends has a constructive obligation to do so. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: a large population is measured at expected value.", 2: "Statement 1 is false: the most likely outcome suits a single obligation.", 3: "Statement 2 is true: an established practice creates a valid expectation in customers." },
      why: "Warranty provisions for many items use expected value. A long practice of free repairs creates a constructive obligation, which is provided for too.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-11", o: "b7d", type: "num", marks: 2, diff: 3,
      stem: "Jarrow Co sold 8,000 bicycles in 20X8 with a two-year warranty. It expects 10% to need a repair costing $60 in the first year after sale and 5% to need a repair costing $120 in the second year. Jarrow ignores discounting as immaterial. What warranty provision is needed at 31 December 20X8 for these bicycles? Give your answer to the nearest $.",
      answer: { value: 96000, dp: 0, unit: "$" },
      steps: [
        "First-year repairs = 8,000 x 10% x $60 = $48,000.",
        "Second-year repairs = 8,000 x 5% x $120 = $48,000.",
        "Provision = $48,000 + $48,000 = $96,000."
      ],
      why: "The sales create the obligation for the whole warranty period, so the expected cost of both years' repairs is provided at the year of sale.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-12", o: "b7d", type: "mc", marks: 2, diff: 2,
      stem: "Kenton Co expects one of its divisions to make losses of $400,000 next year. The finance director wants to provide for them now. What is the correct treatment?",
      options: [
        "Provide $400,000 as an onerous contract",
        "Disclose $400,000 as a contingent liability",
        "Provide the present value of $400,000",
        "Make no provision; test the division's assets for impairment"
      ],
      answer: 3,
      wrong: { 0: "Future operating losses are not a contract; there is no present obligation.", 1: "Future losses are not a possible obligation from a past event.", 2: "Discounting does not make a non-existent obligation a provision." },
      why: "IAS 37 forbids provisions for future operating losses. Expected losses are a sign that the division's assets may be impaired, which IAS 36 deals with.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-13", o: "b7d", type: "mc", marks: 2, diff: 2,
      stem: "Under an onerous contract, the provision is the ________ of the net cost of fulfilling the contract and the compensation or penalties for failing to fulfil it. Which word correctly completes this sentence?",
      options: ["total", "higher", "average", "lower"],
      answer: 3,
      wrong: { 0: "The entity would either fulfil or leave the contract, not both.", 1: "A rational entity takes the cheaper way out.", 2: "IAS 37 does not average the two." },
      why: "The unavoidable cost is the least net cost of exiting: the lower of fulfilling the contract and paying to leave it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-14", o: "b7d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about warranty provisions is FALSE?",
      options: [
        "The provision covers goods sold before the reporting date",
        "Claims paid in the year are charged against the provision",
        "The provision is made only when a customer makes a claim",
        "Past claims experience is used to estimate it"
      ],
      answer: 2,
      wrong: { 0: "True: the sale is the obligating event.", 1: "True: a provision is used for the spending it was made for.", 3: "True: experience gives the probabilities for the expected value." },
      why: "The obligation arises when the goods are sold, so the provision is made then, before any claim.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7d-15", o: "b7d", type: "mc", marks: 2, diff: 3,
      stem: "Lomond Co must deliver goods for $320,000 under a fixed-price contract. A machine used only for this contract has a carrying amount of $20,000 and no other use or value. The other costs to complete the contract are now $350,000; they include no charge for the machine. Leaving the contract would cost a penalty of $40,000. After the machine is written off, what onerous contract provision is needed?",
      options: ["$30,000", "$40,000", "$10,000", "$50,000"],
      answer: 0,
      wrong: { 1: "Fulfilling costs a net $30,000, less than the $40,000 penalty, so Lomond would fulfil.", 2: "This deducts the machine's carrying amount from the loss; the impairment is a separate write-off, not part of the provision.", 3: "This adds the machine's carrying amount; the machine is written off first as an impairment." },
      why: "First impair the dedicated machine ($20,000). Then provide the lower of the net cost of fulfilling ($350,000 - $320,000 = $30,000) and the penalty ($40,000): $30,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7e-01", o: "b7e", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X6 Kestrel Co installed an offshore platform for $30m. It must remove it in 10 years at an estimated cost of $8m. The discount rate is 8% and the 10-year discount factor is 0.463. What is the cost of the platform recognised on 1 January 20X6? Give your answer in $'000.",
      answer: { value: 33704, dp: 0, unit: "$'000" },
      steps: [
        "Decommissioning provision = $8,000,000 x 0.463 = $3,704,000.",
        "The provision is added to the asset: cost = $30,000,000 + $3,704,000 = $33,704,000, that is $33,704k."
      ],
      why: "Installing the platform creates the obligation to remove it, so the present value of that cost is part of the asset's cost under IAS 16.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-02", o: "b7e", type: "mc", marks: 2, diff: 3,
      stem: "On 1 January 20X6 Linton Co installed a gas rig costing $20m. Its licence requires the rig to be removed after 10 years; the present value of the removal cost at 1 January 20X6, at a 6% discount rate, is $2.5m. The rig is depreciated straight-line over 10 years. What is the total charge to profit or loss for 20X6 for the rig and its removal?",
      options: ["$2,400,000", "$2,000,000", "$2,250,000", "$3,600,000"],
      answer: 0,
      wrong: { 1: "This depreciates only the $20m and leaves out both the capitalised removal cost and the unwinding of the discount.", 2: "This is the depreciation only; the unwinding of $150,000 is also a charge.", 3: "This charges the 6% unwinding on the whole cost of the rig instead of on the provision." },
      why: "Cost = $20m + $2.5m = $22.5m; depreciation = $2,250,000. Unwinding = $2,500,000 x 6% = $150,000, a finance cost. Total = $2,400,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7e-03", o: "b7e", type: "mc", marks: 2, diff: 2,
      stem: "Where is the unwinding of the discount on a decommissioning provision shown?",
      options: ["As part of depreciation", "As a finance cost", "In other comprehensive income", "As an addition to the asset's cost each year"],
      answer: 1,
      wrong: { 0: "Depreciation spreads the asset's cost; the unwinding is a separate charge.", 2: "The unwinding goes through profit or loss, not other comprehensive income.", 3: "Only the initial present value (and later changes in estimate) adjust the asset; the unwinding is expensed." },
      why: "As the settlement date gets closer the provision grows; IAS 37 treats that increase as a borrowing cost, so it is a finance cost, in the financing category under IFRS 18.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-04", o: "b7e", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X4 Malden Co began quarrying under a licence that requires it to restore the land in 20 years at a cost of $5m. The obligation arose when the site was prepared. The discount rate is 5% and the 20-year discount factor is 0.377. What is the provision at 31 December 20X4? Give your answer in $'000.",
      answer: { value: 1979, dp: 0, unit: "$'000" },
      steps: [
        "Provision at 1 January 20X4 = $5,000,000 x 0.377 = $1,885,000.",
        "Unwinding for 20X4 = $1,885,000 x 5% = $94,250.",
        "Provision at 31 December 20X4 = $1,885,000 + $94,250 = $1,979,250, that is $1,979k."
      ],
      why: "The provision starts at present value and grows by the discount rate each year as the restoration date approaches.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-05", o: "b7e", type: "mc", marks: 2, diff: 2,
      stem: "Norley Co operates in a country with no environmental laws. It has contaminated land around its plant. Norley has a widely published policy of cleaning up all contamination it causes, and has always done so. What should Norley do?",
      options: [
        "Nothing, as there is no legal obligation",
        "Disclose a contingent liability for the clean-up",
        "Provide for the clean-up, as it has a constructive obligation",
        "Provide only when a law requiring clean-up of the land is passed"
      ],
      answer: 2,
      wrong: { 0: "A constructive obligation can exist without a law.", 1: "The obligation is present and the outflow probable, so a provision is needed.", 3: "The published policy already creates the obligation." },
      why: "The published, honoured policy creates a valid expectation that Norley will clean up: a constructive obligation from the past contamination, so it provides.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-06", o: "b7e", type: "mc", marks: 2, diff: 2,
      stem: "On 15 December 20X5 the board of Oakham Co decided to close a factory. At its year end, 31 December 20X5, nothing has been announced and no steps have been taken. Should a restructuring provision be made?",
      options: [
        "Yes, because the board has made a formal decision",
        "Yes, because the costs can be estimated reliably",
        "No, because a closure is never a restructuring",
        "No, because no valid expectation has been raised in those affected"
      ],
      answer: 3,
      wrong: { 0: "A decision alone can still be reversed; there is no constructive obligation.", 1: "Being able to estimate costs does not create an obligation.", 2: "Closing a location is one of the kinds of restructuring IAS 37 lists." },
      why: "A constructive obligation to restructure needs a detailed formal plan and a valid expectation, from starting the plan or announcing its main features. Neither has happened by the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-07", o: "b7e", type: "mc", marks: 2, diff: 3,
      stem: "Penrith Co has announced the closure of a division, and has a detailed formal plan. Which costs, from the table, should be in the restructuring provision?",
      table: { caption: "Penrith Co: costs of closing the division", head: ["Cost", "$'000"], rows: [["Redundancy payments to staff of the division", 800], ["Retraining staff moving to other divisions", 150], ["Relocating staff kept by the group", 90], ["Marketing the group's new image", 60], ["Penalty for ending a supply contract of the division", 120], ["Expected operating losses until closure", 300]] },
      options: ["$920,000", "$1,220,000", "$1,160,000", "$800,000"],
      answer: 0,
      wrong: { 1: "This includes the future operating losses, which IAS 37 does not allow.", 2: "This includes retraining, relocation and marketing, which relate to ongoing activities.", 3: "This leaves out the contract penalty, a direct cost of the closure." },
      why: "Only direct costs necessarily entailed and not linked to ongoing activities: redundancies $800,000 + contract penalty $120,000 = $920,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-08", o: "b7e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following costs can be included in a restructuring provision?",
      options: [
        "Redundancy payments to staff whose jobs end",
        "Costs of terminating a lease of premises being vacated",
        "Investment in new computer systems",
        "Retraining staff who are staying",
        "Expected future operating losses of the business closing"
      ],
      answer: [0, 1],
      wrong: { 2: "New systems are for the ongoing business, not the restructuring.", 3: "Retraining continuing staff relates to ongoing activities.", 4: "Future operating losses are never provided for." },
      why: "A restructuring provision holds only direct expenditure that is necessarily entailed and not associated with the entity's ongoing activities.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-09", o: "b7e", type: "match", marks: 2, diff: 2,
      stem: "Should a provision be recognised for each of these at the reporting date?",
      rows: [
        "Costs of removing a wind turbine at the end of its life, required by the licence granted when it was installed",
        "A board decision, not communicated, to relocate head office next year",
        "Clean-up of land the company has polluted, where a law requiring clean-up has been enacted",
        "Clean-up of land the company has polluted, where no law applies and the company has no policy"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "The licence and the enacted law create legal obligations from past events. An uncommunicated decision and contamination with no law or policy create no obligation.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-10", o: "b7e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: The cost of a decommissioning provision recognised on installation is charged to profit or loss straight away. 2: A restructuring provision may include the costs of retraining staff who stay with the business. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: the cost is added to the asset and depreciated.", 1: "Statement 2 is false: retraining continuing staff relates to ongoing activities.", 2: "Both statements are false." },
      why: "A decommissioning cost is capitalised as part of the asset. A restructuring provision excludes costs linked to the ongoing business, such as retraining.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-11", o: "b7e", type: "mc", marks: 2, diff: 2,
      stem: "Quinton Co has decided to sell one of its divisions and has announced this, but no buyer has yet been found. Under IAS 37, when does Quinton have an obligation for the sale?",
      options: [
        "When the board decided to sell",
        "When the planned sale was announced to staff and the public",
        "When a buyer expresses interest",
        "When there is a binding sale agreement"
      ],
      answer: 3,
      wrong: { 0: "A decision alone creates no obligation.", 1: "For a sale, an announcement is not enough: Quinton could still change its mind if no buyer is found.", 2: "Interest from a buyer does not bind either party." },
      why: "IAS 37 says no obligation arises for the sale of an operation until the entity is committed to the sale, that is, until there is a binding sale agreement.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-12", o: "b7e", type: "mc", marks: 2, diff: 1,
      stem: "When the obligation to dismantle an asset arises on its installation, the present value of the cost is debited to ________. Which words correctly complete this sentence?",
      options: ["operating expenses", "the cost of the asset", "finance costs", "retained earnings"],
      answer: 1,
      wrong: { 0: "Expensing it at once would ignore that the cost relates to the asset's whole life.", 2: "Finance costs carry only the unwinding of the discount.", 3: "Retained earnings are not debited directly for a provision." },
      why: "IAS 16 includes the initial estimate of dismantling and restoration costs in the cost of the asset, so the cost is depreciated over the asset's life.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-13", o: "b7e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a restructuring as IAS 37 describes it?",
      options: [
        "Selling a line of business",
        "Closing business locations in a country",
        "Removing a layer of management",
        "Replacing worn-out machines in the normal course of business"
      ],
      answer: 3,
      wrong: { 0: "The sale or ending of a line of business is a restructuring.", 1: "Closing locations in a country is a restructuring.", 2: "A basic change in management structure is a restructuring." },
      why: "Restructuring materially changes the scope of a business or how it is run; routine replacement of assets is ordinary operations.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-14", o: "b7e", type: "mc", marks: 2, diff: 3,
      stem: "Rydal Co installed a mine shaft on 1 January 20X2, recognising a provision of $1,200,000 for restoring the site in 15 years. During 20X2 mining disturbed more land, adding a further restoration obligation with a present value of $90,000 at 31 December 20X2. The discount rate is 6%. What is the total provision at 31 December 20X2?",
      options: ["$1,290,000", "$1,272,000", "$1,362,000", "$1,200,000"],
      answer: 2,
      wrong: { 0: "This leaves out the unwinding of the discount on the original provision.", 1: "This leaves out the new obligation for land disturbed in 20X2.", 3: "This leaves out both the unwinding and the new obligation." },
      why: "Original provision $1,200,000 + unwinding 6% ($72,000) + new obligation from 20X2 mining $90,000 = $1,362,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7e-15", o: "b7e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about decommissioning provisions is FALSE?",
      options: [
        "The full present value is provided when the obligation arises",
        "The provision increases each year as the discount unwinds",
        "The provision is built up evenly over the asset's life",
        "The asset's depreciation includes the capitalised decommissioning cost"
      ],
      answer: 2,
      wrong: { 0: "True: the obligation exists in full once the asset is installed.", 1: "True: the unwinding raises the provision towards the final cost.", 3: "True: the cost added to the asset is depreciated with it." },
      why: "IAS 37 provides the whole obligation at once, at present value; building it up over the asset's life would understate the liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-01", o: "b7f", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 10, events after the reporting period are events between the end of the reporting period and ________. Which words correctly complete this sentence?",
      options: [
        "the date of the annual general meeting at which they are presented",
        "the date the statements are authorised for issue",
        "the date the statements are filed",
        "three months after the reporting date"
      ],
      answer: 1,
      wrong: { 0: "The general meeting is usually after authorisation, so it is too late.", 2: "Filing comes after authorisation.", 3: "IAS 10 sets no fixed length; the period ends at authorisation." },
      why: "IAS 10 covers events, favourable and unfavourable, up to the date the financial statements are authorised for issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-02", o: "b7f", type: "match", marks: 2, diff: 2,
      stem: "Are these events after the reporting period adjusting or non-adjusting?",
      rows: [
        "A court case running at the year end is settled for more than was provided",
        "A warehouse is destroyed by fire a month after the year end",
        "Inventory held at the year end is sold below cost",
        "The company issues new shares after the year end"
      ],
      cols: ["Adjusting", "Non-adjusting"],
      answer: [0, 1, 0, 1],
      why: "The settlement and the sale give evidence of conditions at the year end. The fire and the share issue are new events after it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-03", o: "b7f", type: "num", marks: 2, diff: 2,
      stem: "Ravel Co's draft profit for the year ended 31 March 20X7 is $2,400,000; the statements are authorised on 20 June. In May a customer that owed $60,000 at 31 March went into liquidation, with nothing to be paid. In April inventory that cost $90,000 was sold for $70,000, with no selling costs. In May a fire destroyed a warehouse with a carrying amount of $300,000. What is the adjusted profit? Give your answer to the nearest $.",
      answer: { value: 2320000, dp: 0, unit: "$" },
      steps: [
        "The liquidation shows the debt was bad at 31 March: adjusting, deduct $60,000.",
        "The sale shows net realisable value at 31 March was $70,000: adjusting, deduct $90,000 - $70,000 = $20,000.",
        "The fire arose after the year end: non-adjusting, disclosed only.",
        "Adjusted profit = $2,400,000 - $60,000 - $20,000 = $2,320,000."
      ],
      why: "Adjusting events give evidence of conditions at the reporting date and change the figures; non-adjusting events are disclosed if material.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-04", o: "b7f", type: "mc", marks: 2, diff: 1,
      stem: "What is an adjusting event after the reporting period?",
      options: [
        "Any event large enough to be material",
        "An event that gives evidence of conditions that existed at the reporting date",
        "An event that the directors choose to adjust for",
        "An event that occurs within one month of the reporting date"
      ],
      answer: 1,
      wrong: { 0: "Size decides whether a non-adjusting event is disclosed, not whether it is adjusting.", 2: "IAS 10 sets the rule; it is not a choice.", 3: "Timing within the period does not matter; what the event shows does." },
      why: "IAS 10 adjusts for events that give evidence of conditions at the end of the reporting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-05", o: "b7f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following events after the reporting period are adjusting events?",
      options: [
        "Discovery of a fraud that inflated revenue during the year",
        "A fall in the market value of investments after the year end",
        "The final price agreed for a machine bought before the year end",
        "The purchase of a competitor after the year end",
        "A flood that damages inventory after the year end"
      ],
      answer: [0, 2],
      wrong: { 1: "A fall in market value usually reflects conditions after the year end.", 3: "An acquisition is a new event after the year end.", 4: "The flood happened after the year end; the inventory was undamaged at the reporting date." },
      why: "Discovering a fraud and fixing the cost of an asset bought before the year end both give evidence of conditions at the reporting date.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-06", o: "b7f", type: "mc", marks: 2, diff: 2,
      stem: "On 15 February 20X8, after its year end of 31 December 20X7 but before the statements were authorised, the board of Selby Co declared a final dividend of $500,000. How should the dividend be treated in the 20X7 statements?",
      options: [
        "As a liability at 31 December 20X7",
        "As a deduction from retained earnings in 20X7",
        "As a provision at 31 December 20X7",
        "Disclosed in the notes, not recognised"
      ],
      answer: 3,
      wrong: { 0: "There was no obligation at 31 December 20X7: the dividend was declared later.", 1: "The dividend is deducted from equity in 20X8, when it is declared.", 2: "With no obligation at the year end there can be no provision." },
      why: "IAS 10 says dividends declared after the reporting period are not a liability at the reporting date; they are disclosed in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-07", o: "b7f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: The date the financial statements were authorised for issue, and who gave the authorisation, must be disclosed. 2: Material non-adjusting events must be disclosed, with an estimate of their financial effect or a statement that one cannot be made. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: material non-adjusting events are disclosed.", 1: "Statement 1 is also true: users need to know up to when events were considered.", 3: "Both statements are disclosure requirements of IAS 10." },
      why: "IAS 10 requires the authorisation date and who authorised the statements, and for each material non-adjusting event its nature and an estimate of its effect.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-08", o: "b7f", type: "mc", marks: 2, diff: 3,
      stem: "After the year end, but before the statements are authorised, the directors of Tarrant Co decide that the company has no realistic alternative but to cease trading. How does this affect the statements for the year?",
      options: [
        "It is a non-adjusting event, disclosed in the notes",
        "The statements are prepared on the going concern basis and the decision is disclosed",
        "The decision is reflected only in next year's statements",
        "The statements are not prepared on the going concern basis"
      ],
      answer: 3,
      wrong: { 0: "Going concern is an exception: a failure of it after the year end changes the basis of preparation.", 1: "IAS 10 forbids the going concern basis once there is no realistic alternative to ceasing trade.", 2: "The basis of the current statements is affected, not only next year's." },
      why: "IAS 10 says statements are not prepared on a going concern basis if, after the reporting date, management determines it intends to liquidate or cease trading or has no realistic alternative.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-09", o: "b7f", type: "mc", marks: 2, diff: 2,
      stem: "Uffington Co's year ended 30 September 20X6. A customer owing $45,000 at that date went into liquidation on 10 November 20X6, and the liquidator says nothing will be paid. The statements were authorised on 1 December 20X6. What should Uffington do?",
      options: [
        "Disclose the liquidation in a note only",
        "Write off the receivable of $45,000 in the 20X6 statements",
        "Write off the receivable in the 20X7 statements",
        "Make an allowance of half the debt"
      ],
      answer: 1,
      wrong: { 0: "The liquidation gives evidence of the customer's state at the year end, so the figures change.", 2: "The receivable was already irrecoverable at 30 September 20X6, so it is written off in 20X6.", 3: "The liquidator says nothing will be paid, so the whole debt is written off." },
      why: "A customer's insolvency soon after the year end usually confirms that the debt was impaired at the reporting date: an adjusting event.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-10", o: "b7f", type: "mc", marks: 2, diff: 3,
      stem: "Vane Co's year ended 31 December 20X7. Its inventory includes goods that cost $120,000. In January 20X8 they were sold for $105,000, with selling costs of $6,000. By how much should the inventory be written down at 31 December 20X7?",
      options: ["$15,000", "$21,000", "$6,000", "$0, as the sale was after the year end"],
      answer: 1,
      wrong: { 0: "This ignores the selling costs, which reduce net realisable value.", 2: "This is only the selling costs.", 3: "The sale gives evidence of net realisable value at the year end: an adjusting event." },
      why: "Net realisable value = $105,000 - $6,000 = $99,000. Inventory is measured at the lower of cost and NRV: write down $120,000 - $99,000 = $21,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-11", o: "b7f", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about IAS 10 true or false?",
      rows: [
        "A non-adjusting event changes the amounts in the statements.",
        "A dividend declared after the year end is a liability at the year end.",
        "An adjusting event can be one that is unfavourable to the entity.",
        "Events after the authorisation date are outside IAS 10."
      ],
      cols: ["True", "False"],
      answer: [1, 1, 0, 0],
      why: "Non-adjusting events are disclosed, not adjusted for, and dividends declared later are not liabilities. Events may be favourable or unfavourable; IAS 10 stops at the authorisation date.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-12", o: "b7f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following events after the reporting period is NOT an adjusting event?",
      options: [
        "Evidence that a customer was insolvent at the year end",
        "The settlement of a court case running at the year end",
        "An announcement of a major restructuring",
        "The discovery of an error in the year's figures"
      ],
      answer: 2,
      wrong: { 0: "Adjusting: it shows the receivable was impaired at the year end.", 1: "Adjusting: it confirms an obligation that existed at the year end.", 3: "Adjusting: errors show the figures were wrong at the year end." },
      why: "Announcing a restructuring after the year end is a new event; IAS 10 lists it as non-adjusting, disclosed if material.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-13", o: "b7f", type: "mc", marks: 2, diff: 2,
      stem: "Wenna Tal is preparing the statements of Ystrad Co for the year ended 31 March 20X8. On 20 April 20X8 a flood destroyed inventory with a carrying amount of $800,000, which is material; the loss is uninsured. What should she do?",
      options: [
        "Write the inventory down by $800,000 at 31 March 20X8",
        "Make a provision of $800,000 at 31 March 20X8",
        "Do nothing, as the flood happened after the year end",
        "Disclose the nature of the flood and an estimate of its effect"
      ],
      answer: 3,
      wrong: { 0: "The inventory was undamaged at 31 March; the flood is a later condition.", 1: "There was no obligation at the year end, so no provision.", 2: "A material non-adjusting event must be disclosed." },
      why: "The flood is a non-adjusting event. As it is material, IAS 10 requires disclosure of its nature and an estimate of its financial effect.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-14", o: "b7f", type: "mc", marks: 2, diff: 2,
      stem: "Xanthe Co was being sued at its year end and had provided $200,000. After the year end, before authorisation, the court ordered it to pay $260,000. What should Xanthe do?",
      options: [
        "Increase the provision to $260,000",
        "Keep the provision at $200,000 and disclose the ruling",
        "Release the provision and disclose $260,000",
        "Record the extra $60,000 in the next year"
      ],
      answer: 0,
      wrong: { 1: "The ruling gives evidence of the obligation at the year end, so the figures are adjusted.", 2: "The obligation is now confirmed; releasing the provision would understate it.", 3: "The ruling relates to an obligation at the year end, so this year's figures change." },
      why: "Settling a court case after the year end confirms the amount of an obligation that existed at the reporting date: an adjusting event.",
      rev: ["solve", "fact"]
    },
    {
      id: "b7f-15", o: "b7f", type: "mc", marks: 2, diff: 2,
      stem: "After the year end, the market value of Yelland Co's listed investments, measured at fair value, falls by 30%. The fall reflects news after the year end. What should Yelland do?",
      options: [
        "Restate the investments at the lower value",
        "Make a provision for the fall",
        "Disclose the fall if material, without changing the figures",
        "Nothing, as investments are outside IAS 10"
      ],
      answer: 2,
      wrong: { 0: "The fall reflects conditions after the year end, so the year-end value stands.", 1: "A fall in an asset's value is not an obligation.", 3: "IAS 10 covers every event in the period, including changes in investment values." },
      why: "A fall in market value after the year end usually reflects circumstances that arose later: a non-adjusting event, disclosed if material.",
      rev: ["solve", "fact"]
    },
    // Added 2026-11-24: a published returns policy and a probable insurance claim (examiner's report, Mar/Jun 2026),
    // calculation cases, and a grid whose rows share one answer
    {
      id: "b7a-16", o: "b7a", type: "mc", marks: 2, diff: 2,
      stem: "Wendover Co, a homeware retailer, states on its website and on a sign at every till that it will refund any item returned within 30 days, for any reason. The law of its country requires refunds only for faulty goods. Customers regularly use the policy, and Wendover has always honoured it. How should Wendover treat expected refunds on goods sold before its year end?",
      options: [
        "As a legal obligation, because every sale is a contract",
        "As a contingent liability, because it is not known which customers will return goods",
        "As no obligation, because the law does not require refunds on goods that are not faulty",
        "As a constructive obligation, with a provision for the refunds expected"
      ],
      answer: 3,
      wrong: { 0: "The sale contract and the law cover faulty goods only; the wider refunds come from Wendover's own published policy.", 1: "Uncertainty over which customers return goods affects the amount, not whether there is an obligation; across many sales the outflow is probable.", 2: "An obligation need not come from law: Wendover's published policy and practice create a valid expectation in customers." },
      why: "A published policy that Wendover has always honoured creates a valid expectation in customers: a constructive obligation from the past event of the sale. An outflow is probable and can be estimated, so a provision is needed (IFRS 15 shows it as a refund liability).",
      rev: ['solve', 'fact']
    },
    {
      id: "b7b-16", o: "b7b", type: "mc", marks: 2, diff: 2,
      stem: "On 31 December 20X5 a court ordered Abbotsford Co to pay a former supplier $1,210,000 on 31 December 20X7. Abbotsford recognised a provision at the present value of the payment, using a pre-tax discount rate of 10% a year, which reflects the time value of money and the risks of the liability. Nothing else has changed. What is the provision in Abbotsford's statement of financial position at 31 December 20X6?",
      options: ["$1,000,000", "$1,210,000", "$1,100,000", "$900,000"],
      answer: 2,
      wrong: { 0: "This is the provision at 31 December 20X5; a year's discount has since unwound.", 1: "This is the undiscounted payment, due only in a year's time.", 3: "This deducts the unwinding instead of adding it." },
      why: "Initial provision = $1,210,000 / 1.10 / 1.10 = $1,000,000. In 20X6 the discount unwinds by 10%, a finance cost of $100,000, so the provision is $1,100,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7c-16", o: "b7c", type: "mc", marks: 2, diff: 2,
      stem: "In November 20X6 water escaping from Yarrow Co's factory damaged a neighbour's warehouse. Before Yarrow's year end, 31 December 20X6, a court found Yarrow liable, and the damages are expected to be $350,000. Yarrow has claimed on its insurance, but the insurer has not yet accepted the claim; Yarrow's lawyers say it is probable, though not virtually certain, that $300,000 will be recovered. What should Yarrow recognise at 31 December 20X6?",
      options: [
        "A provision of $350,000, with the insurance claim disclosed as a contingent asset",
        "A provision of $50,000, the expected cost net of the insurance",
        "A provision of $350,000 and an asset of $300,000 for the insurance claim",
        "No provision, with the claim disclosed as a contingent liability"
      ],
      answer: 0,
      wrong: { 1: "A reimbursement is never netted against the provision; it is a separate asset, and only when virtually certain.", 2: "A reimbursement is recognised as an asset only when virtually certain; a probable one is a contingent asset.", 3: "The court has found Yarrow liable, so there is a present obligation with a probable outflow: a provision, not a contingent liability." },
      why: "The court ruling gives a present obligation, so a provision of $350,000 is made. The insurance recovery is probable but not virtually certain, so it is a contingent asset, disclosed but not recognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7d-16", o: "b7d", type: "num", marks: 2, diff: 2,
      stem: "In the year ended 30 June 20X7 Sedbergh Co sold 8,000 kettles with a one-year warranty. From past experience, 85% of kettles will need no work under the warranty, 10% will need a minor repair costing $20 each, and 5% will have to be replaced at a cost of $60 each. No claims have yet been made on these sales, and discounting is not material. What warranty provision should Sedbergh recognise at 30 June 20X7? Give your answer to the nearest $.",
      answer: { value: 40000, dp: 0, unit: "$" },
      steps: [
        "Expected cost per kettle = 85% x $0 + 10% x $20 + 5% x $60 = $0 + $2 + $3 = $5.",
        "Provision = 8,000 x $5 = $40,000.",
        "Check by group: 800 repairs x $20 = $16,000 and 400 replacements x $60 = $24,000, total $40,000."
      ],
      why: "For a large population of items IAS 37 measures the provision at the expected value: each possible outcome weighted by its probability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7e-16", o: "b7e", type: "mc", marks: 2, diff: 3,
      stem: "On 1 January 20X6 Thirsk Co brought into use an offshore platform costing $20,000,000. Its licence requires it to remove the platform at the end of its 10-year life, at an expected cost of $8,000,000. The pre-tax discount rate is 8%, and the 10-year discount factor at 8% is 0.463. The platform is depreciated straight-line. What is the total charged to profit or loss for the platform in the year ended 31 December 20X6?",
      options: ["$2,666,720", "$2,370,400", "$2,296,320", "$2,800,000"],
      answer: 0,
      wrong: { 1: "This is the depreciation alone and leaves out the unwinding of the discount.", 2: "This depreciates only the $20,000,000 cost, leaving the removal cost out of the asset.", 3: "This adds the undiscounted removal cost to the asset and ignores discounting." },
      why: "Provision = $8,000,000 x 0.463 = $3,704,000, added to the asset's cost. Depreciation = $23,704,000 / 10 = $2,370,400; unwinding = $3,704,000 x 8% = $296,320; total $2,666,720.",
      rev: ['solve', 'fact']
    },
    {
      id: "b7f-16", o: "b7f", type: "match", marks: 2, diff: 2,
      stem: "Kenmore Co's year ended on 31 December 20X6 and its statements will be authorised in March 20X7. Is each event in January or February 20X7 an adjusting event?",
      rows: [
        "A customer that owed $90,000 at the year end goes into liquidation and will pay nothing",
        "Inventory held at the year end is sold for less than its cost",
        "A court settles a case, confirming that Kenmore had an obligation at the year end",
        "A fraud is found that shows the year's revenue was overstated"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 0],
      why: "Each gives evidence of conditions at the reporting date: the debt was already bad, the inventory's NRV was already below cost, the obligation existed, and the statements were already wrong. All four are adjusting events.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b7-01", area: "b", o: ["b7a", "b7b", "b7c", "b7d"],
      scenario: "Zelda Ortiz is preparing the statements of Brantwood Co for the year ended 31 December 20X5. (1) A customer is suing Brantwood for injuries from a faulty product; the lawyers put the chance of losing at 60%, with damages of $900,000 payable in about one year (discounting is immaterial). (2) Brantwood is suing a supplier for $150,000; its lawyers think it will probably win. (3) In 20X5 Brantwood sold 20,000 toasters with a one-year warranty; 4% are expected to need repairs costing $25 and 1% to be replaced at $90. (4) Brantwood must supply goods for $300,000 that will now cost $340,000 to make; it could cancel by paying $55,000. (5) For years Brantwood has given free repairs for six months after any warranty ends, though no contract requires it.",
      items: [
        {
          id: "mtq-b7-01-1", type: "mc", marks: 2, diff: 1,
          stem: "What amount should Brantwood recognise for the customer's injury claim (1)?",
          options: ["$540,000", "$900,000", "Nothing: disclose a contingent liability", "$360,000"],
          answer: 1,
          wrong: { 0: "This weights the damages by the 60% chance; for a single obligation the most likely outcome is used.", 2: "A 60% chance of losing is probable, so a provision is needed.", 3: "This weights the damages by the 40% chance of winning." },
          why: "A loss is more likely than not, so a provision is made; for a single obligation the best estimate is the most likely outcome, $900,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b7-01-2", type: "mc", marks: 2, diff: 1,
          stem: "How should Brantwood treat its claim against the supplier (2)?",
          options: [
            "Recognise a receivable of $150,000",
            "Disclose it as a contingent asset",
            "Set it against the provision for the injury claim",
            "Neither recognise nor disclose it"
          ],
          answer: 1,
          wrong: { 0: "Recognition needs the inflow to be virtually certain, not just probable.", 2: "An unrelated claim cannot be offset against a provision.", 3: "A probable contingent asset must be disclosed." },
          why: "A probable inflow from a claim is a contingent asset: disclosed in the notes, not recognised until virtually certain.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b7-01-3", type: "num", marks: 2, diff: 2,
          stem: "What provision should Brantwood make at 31 December 20X5 for repairs and replacements under the one-year warranty on the toasters sold in 20X5 (3)? Leave out the free repairs after the warranty ends (5). Give your answer to the nearest $.",
          answer: { value: 38000, dp: 0, unit: "$" },
          steps: [
            "Repairs = 20,000 x 4% x $25 = $20,000.",
            "Replacements = 20,000 x 1% x $90 = $18,000.",
            "Provision = $20,000 + $18,000 = $38,000."
          ],
          why: "Selling under warranty is the obligating event, and a large population is measured at expected value.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b7-01-4", type: "mc", marks: 2, diff: 2,
          stem: "What provision is needed for the supply contract (4)?",
          options: ["$55,000", "$340,000", "$95,000", "$40,000"],
          answer: 3,
          wrong: { 0: "The penalty is more than the net cost of fulfilling, so Brantwood would fulfil the contract.", 1: "The $300,000 to be received must be set against the cost.", 2: "This adds the loss and the penalty; only one of them would be borne." },
          why: "The contract is onerous. Provision = lower of the net cost of fulfilling ($340,000 - $300,000 = $40,000) and the $55,000 penalty: $40,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b7-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What is Brantwood's position on the free repairs after warranties end (5)?",
          options: [
            "A legal obligation, provided for",
            "A constructive obligation, provided for",
            "A contingent liability, disclosed",
            "No obligation, as no contract requires it"
          ],
          answer: 1,
          wrong: { 0: "No contract or law requires the extra repairs, so the obligation is not legal.", 2: "The practice makes outflows probable and estimable, so they are provided for.", 3: "An obligation can arise from established practice without a contract." },
          why: "Years of free repairs create a valid expectation in customers: a constructive obligation, with the sales as the obligating event.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-b7-02", area: "b", o: ["b7e", "b7f"],
      scenario: "Corrie Holt is finalising the statements of Laxton Co for the year ended 31 March 20X9, which will be authorised on 30 June 20X9. (1) On 1 April 20X8 Laxton installed a processing plant costing $12m; its permit requires it to be dismantled in 8 years at a cost of $5m. The discount rate is 7% (8-year discount factor 0.582) and the plant is depreciated straight-line over 8 years. (2) On 10 March 20X9 the board approved a detailed plan to close a depot, and on 25 March it told the staff and customers affected. (3) In April 20X9 a customer owing $70,000 at 31 March was declared bankrupt; nothing will be received. (4) In May 20X9 Laxton issued 2m new shares. (5) On 1 June 20X9 the board declared a final dividend of $400,000.",
      items: [
        {
          id: "mtq-b7-02-1", type: "num", marks: 2, diff: 2,
          stem: "What is the decommissioning provision at 31 March 20X9 (1)? Give your answer in $'000 to the nearest $'000.",
          answer: { value: 3114, dp: 0, unit: "$'000" },
          steps: [
            "Provision at 1 April 20X8 = $5,000,000 x 0.582 = $2,910,000.",
            "Unwinding for the year = $2,910,000 x 7% = $203,700.",
            "Provision at 31 March 20X9 = $2,910,000 + $203,700 = $3,113,700, that is $3,114k."
          ],
          why: "The obligation arose on installation, at present value, and grows by the discount rate each year.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b7-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the depreciation of the processing plant for the year ended 31 March 20X9 (1)?",
          options: ["$1,500,000", "$2,125,000", "$1,863,750", "$1,889,213"],
          answer: 2,
          wrong: { 0: "This leaves out the decommissioning cost added to the plant.", 1: "This adds the undiscounted $5m to the plant's cost.", 3: "This adds the year-end provision, after unwinding, to the cost; only the initial present value is capitalised." },
          why: "Cost = $12,000,000 + $2,910,000 = $14,910,000. Depreciation over 8 years = $1,863,750.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b7-02-3", type: "mc", marks: 2, diff: 2,
          stem: "Should Laxton recognise a restructuring provision for the depot closure (2) at 31 March 20X9?",
          options: [
            "No, because the closure has not started",
            "No, because the board approved it less than a month before the year end",
            "Yes, because a detailed plan exists and its main features were announced to those affected",
            "Yes, because the board approved a plan, whether or not it was announced"
          ],
          answer: 2,
          wrong: { 0: "Starting the plan is one way to raise a valid expectation; announcing it is another.", 1: "How long before the year end the plan was approved does not matter.", 3: "Approval alone is not enough; the announcement is what creates the obligation." },
          why: "A constructive obligation to restructure exists once there is a detailed formal plan and its main features have been announced to those affected, as here by 25 March.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b7-02-4", type: "match", marks: 2, diff: 2,
          stem: "How should Laxton treat events (3) to (5)?",
          rows: [
            "The customer's bankruptcy in April 20X9",
            "The issue of new shares in May 20X9",
            "The final dividend declared on 1 June 20X9"
          ],
          cols: ["Adjust the 20X9 figures", "Disclose only"],
          answer: [0, 1, 1],
          why: "The bankruptcy shows the debt was bad at 31 March: adjusting. The share issue is a new event, and a dividend declared after the year end is not a liability: both are disclosed.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b7-02-5", type: "mc", marks: 2, diff: 3,
          stem: "Laxton's draft profit of $4,500,000 already includes correct charges for the plant and for matters (1) to (5). Before the statements are authorised Laxton also learns that: inventory that cost $150,000 at 31 March 20X9 was sold in May 20X9 for $118,000, with selling costs of $8,000; a court case running at 31 March, provided at $90,000, was settled in May for $125,000; and in June a fire destroyed goods bought in April 20X9 for $60,000. What is the profit after accounting correctly for these three matters?",
          options: ["$4,425,000", "$4,365,000", "$4,433,000", "$4,460,000"],
          answer: 0,
          wrong: { 1: "This also deducts the fire loss, a non-adjusting event on goods bought after the year end.", 2: "This ignores the selling costs, which reduce net realisable value.", 3: "This leaves out the extra $35,000 for the court case, which confirms an obligation at the year end." },
          why: "Inventory: NRV $118,000 - $8,000 = $110,000, write down $40,000. Court case: adjusting, increase the provision by $35,000. Fire: non-adjusting. Profit = $4,500,000 - $40,000 - $35,000 = $4,425,000.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b7-03", area: "b", o: ["b7a", "b7b", "b7c", "b7e", "b7f"],
      scenario: "Owen Pryce is finalising the statements of Kirkham Co, a homeware retailer, for the year ended 31 March 20X8. They will be authorised on 20 June 20X8. (1) Kirkham's website and till receipts promise a full refund on any item returned within 60 days, for any reason; the law requires refunds only for faulty goods. Sales in the 60 days to 31 March 20X8 were $3,000,000, and experience shows that 4% of sales are returned for a refund. Returned goods cannot be resold and are scrapped. (2) In January 20X8 a customer was injured in a Kirkham store and has sued for $500,000. The lawyers think it 75% likely that Kirkham will lose and pay the full amount, and otherwise it will pay nothing. Kirkham's insurer will probably, though not virtually certainly, pay $400,000 towards any damages. (3) On 15 March 20X8 the board decided to close a warehouse; the plan was first announced to staff and suppliers on 10 April 20X8. (4) The law requires a safety inspection of every store every three years; the next, due in June 20X9, will cost $120,000. (5) On 5 May 20X8 a fire destroyed uninsured inventory costing $250,000. (6) On 31 March 20X8 a court ordered Kirkham to pay a former supplier $800,000 on 31 March 20Y0. The pre-tax discount rate is 5% and the 2-year discount factor is 0.907.",
      items: [
        {
          id: "mtq-b7-03-1", type: "mc", marks: 2, diff: 2,
          stem: "How should Kirkham account for the refunds on goods sold before 31 March 20X8 (1)?",
          options: [
            "As a legal obligation, with a provision of $120,000",
            "As a constructive obligation, with a provision of $120,000",
            "As a constructive obligation, with nothing recognised until goods are returned",
            "As no obligation, so the policy is disclosed only"
          ],
          answer: 1,
          wrong: { 0: "The law covers only faulty goods; the wider promise comes from Kirkham's published policy, a constructive obligation.", 2: "The obligating event is the sale, which has happened, so the expected refunds are provided for now.", 3: "A published policy that customers rely on creates an obligation even though no law requires it." },
          why: "The published refund policy creates a valid expectation in customers, a constructive obligation from past sales. Expected refunds = 4% x $3,000,000 = $120,000; under IFRS 15 a refund liability, with no asset as returns are scrapped.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b7-03-2", type: "mc", marks: 2, diff: 2,
          stem: "How should Kirkham account for the customer's injury claim and the insurance (2) at 31 March 20X8?",
          options: [
            "A provision of $375,000, the expected value of the claim",
            "A provision of $100,000, the claim net of the insurance",
            "A provision of $500,000 and an asset of $400,000",
            "A provision of $500,000, with the insurance shown as a contingent asset"
          ],
          answer: 3,
          wrong: { 0: "For a single obligation the most likely outcome, paying $500,000, is the best estimate, not an expected value.", 1: "An expected reimbursement is never deducted from the provision.", 2: "A reimbursement is recognised as an asset only when it is virtually certain." },
          why: "A loss is probable (75%), so a provision is made at the most likely outcome, $500,000. The insurance recovery is probable but not virtually certain: a contingent asset, disclosed but not recognised.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b7-03-3", type: "mc", marks: 2, diff: 2,
          stem: "How should Kirkham treat the warehouse closure (3) in its statements for the year ended 31 March 20X8?",
          options: [
            "A provision, because the board decided on the closure before the year end",
            "No provision; the April announcement may be disclosed as a non-adjusting event",
            "A provision, because the plan was announced before the statements were authorised",
            "A contingent liability disclosed at 31 March 20X8"
          ],
          answer: 1,
          wrong: { 0: "A board decision alone creates no obligation: nobody outside the board could rely on it at the year end.", 2: "An announcement after the year end is a non-adjusting event; it does not create an obligation at the reporting date.", 3: "There was no obligation, possible or present, at the year end, as Kirkham could still change its mind." },
          why: "A restructuring provision needs a detailed plan and a valid expectation in those affected, raised before the reporting date. The plan was announced only in April, so there is no provision; the closure is disclosed if material.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b7-03-4", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about items (4) and (5) true or false?",
          rows: [
            "No provision is made at 31 March 20X8 for the safety inspection (4)",
            "The fire (5) is an adjusting event",
            "The loss from the fire (5) is disclosed in a note if it is material",
            "The inspection (4) is provided for over the three years before it is due"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Kirkham could avoid the inspection by its own future actions (closing the stores), so there is no present obligation and no provision, now or built up over time. The fire happened after the year end: a non-adjusting event, disclosed if material.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b7-03-5", type: "num", marks: 2, diff: 2,
          stem: "What provision is recognised for the court order (6) at 31 March 20X8? Give your answer to the nearest $.",
          answer: { value: 725600, dp: 0, unit: "$" },
          steps: [
            "The payment of $800,000 is due in two years and the time value of money is material.",
            "Present value = $800,000 x 0.907 = $725,600."
          ],
          why: "When the effect of the time value of money is material, IAS 37 measures a provision at the present value of the expected payment, using a pre-tax rate. The discount then unwinds as a finance cost.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
