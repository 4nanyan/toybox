// ACCA FR part B3: Impairment of assets (IAS 36). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b3 = {
  lessons: {
    b3a: {
      cap: "Signs of impairment",
      tldr: "At each reporting date, look for signs inside and outside the business that an asset may be worth less than its carrying amount.",
      icon: "search",
      points: [
        { h: "Look every year end", t: "At the end of each reporting period an entity asks whether there is **any indication** that an asset may be impaired. Only if there is must it estimate the recoverable amount." },
        { h: "Tested every year anyway", t: "**Goodwill**, intangible assets with an indefinite useful life and intangibles not yet available for use are tested each year, whether or not there is any sign." },
        { h: "Outside signs: markets", t: "The asset's market value has fallen **significantly more** than time and normal use explain, or the technology, market, economy or law around the business has turned against it." },
        { h: "Outside signs: rates", t: "Market **interest rates** have risen, raising the discount rate used for value in use and so lowering it." },
        { h: "Outside signs: share price", t: "The carrying amount of the entity's net assets is **more than its market capitalisation**: investors value the business at less than its books." },
        { h: "Inside signs", t: "**Obsolescence or physical damage**; the asset is idle, part of a restructuring or to be sold early; internal reports show it performing **worse than expected**." },
        { h: "A sign is not a loss", t: "An indication only triggers a test. The asset is written down only if its **recoverable amount** turns out lower than its carrying amount." }
      ],
      visual: {
        kind: "compare", title: "Where the signs come from",
        cols: ["Outside the business", "Inside the business"],
        rows: [
          { h: "Value", cells: ["Market value fell much more than expected", "Physical damage or obsolescence"] },
          { h: "Environment", cells: ["Adverse technology, market, economic, legal change", "Plans to stop using or sell early"] },
          { h: "Finance", cells: ["Higher market interest rates", "Cash flows well below budget"] },
          { h: "Investors", cells: ["Net assets above market capitalisation", "Reports show worse performance"] }
        ]
      },
      terms: [
        { t: "Impairment", d: "A fall in an asset's value below its carrying amount, so that the carrying amount cannot be recovered by using or selling it." },
        { t: "Indication of impairment", d: "An event or change, inside or outside the business, suggesting that an asset may be impaired, which triggers an impairment test." },
        { t: "Market capitalisation", d: "The total market value of a company's shares: the share price times the number of shares." },
        { t: "Indefinite useful life", d: "No foreseeable limit to the period over which an intangible asset is expected to bring in cash." }
      ],
      example: {
        scenario: "At 31 December 20X5 Thornbury Co notes: a new rival product has cut demand for its main line; a press was damaged in a fire; its shares trade at a total of $22m while its net assets are $27m; it paid a larger dividend than last year.",
        steps: [
          "The rival product is an adverse market change outside the business: an external sign.",
          "The fire damage is physical damage: an internal sign.",
          "Net assets of $27m above a market capitalisation of $22m: an external sign.",
          "The dividend says nothing about the value of the assets: not a sign.",
          "With signs present, Thornbury must estimate the recoverable amount of the assets affected."
        ],
        answer: "Three of the four facts are indications of impairment, so Thornbury must carry out impairment tests."
      },
      traps: [
        { wrong: "Every asset is tested for impairment every year.", right: "Only goodwill and some intangibles are; other assets are tested only when there is an indication." },
        { wrong: "An indication means the asset must be written down.", right: "It triggers a test; a loss arises only if recoverable amount is below carrying amount." },
        { wrong: "Only physical damage counts.", right: "Market, technology, legal and interest-rate changes outside the business count too." },
        { wrong: "A normal fall in value with use is a sign.", right: "Depreciation covers expected wear; the sign is a fall significantly more than expected." }
      ],
      check: {
        q: "Which asset must be tested for impairment every year even with no sign of impairment?",
        options: ["A delivery van", "Goodwill from a business combination", "A freehold office"],
        answer: 1,
        why: "IAS 36 requires an annual test of goodwill; other tangible assets are tested only when there is an indication."
      }
    },
    b3b: {
      cap: "Measure the loss",
      tldr: "Loss = carrying amount less recoverable amount, the higher of fair value less costs of disposal and value in use; usually in profit or loss.",
      icon: "warning",
      points: [
        { h: "Impairment loss", t: "The amount by which an asset's **carrying amount exceeds its recoverable amount**. If recoverable amount is higher, there is no loss." },
        { h: "Recoverable amount", t: "The **higher** of fair value less costs of disposal and value in use: a business would either sell the asset or keep using it, whichever brings in more." },
        { h: "Fair value less costs of disposal", t: "The price from selling the asset in an orderly sale, less the direct costs of selling: legal fees, transfer taxes, removal. **Not** finance costs or income tax." },
        { h: "Value in use", t: "The **present value** of the cash flows from using the asset and selling it at the end, in its current condition, at a pre-tax rate reflecting its risks." },
        { h: "Recording the loss", t: "Under the cost model: Dr **profit or loss**, Cr the asset. Under the revaluation model: first against that asset's **revaluation surplus** (in OCI), any excess in profit or loss." },
        { h: "After the loss", t: "Depreciation is charged on the **new carrying amount** over the remaining useful life." },
        { h: "Goodwill", t: "Tested **at least every year**, within the cash-generating units it belongs to; a goodwill impairment is charged to profit or loss and reduces goodwill." }
      ],
      visual: {
        kind: "flow", title: "Is there a loss?",
        steps: [
          { h: "Fair value less costs", t: "Sale price less direct selling costs" },
          { h: "Value in use", t: "Present value of future cash flows" },
          { h: "Recoverable amount", t: "The higher of the two" },
          { h: "Compare", t: "Carrying amount less recoverable amount" },
          { h: "Record", t: "Profit or loss, or revaluation surplus first" }
        ]
      },
      terms: [
        { t: "Recoverable amount", d: "The higher of an asset's fair value less costs of disposal and its value in use." },
        { t: "Fair value less costs of disposal", d: "The price for selling an asset to a market participant, less the direct incremental costs of the sale." },
        { t: "Value in use", d: "The present value of the future cash flows expected from using an asset and from disposing of it at the end of its life." },
        { t: "Impairment loss", d: "The amount by which the carrying amount of an asset or cash-generating unit exceeds its recoverable amount." },
        { t: "Costs of disposal", d: "Direct extra costs of selling an asset, such as legal fees and transfer taxes, excluding finance costs and income tax." }
      ],
      example: {
        scenario: "Harlow Co's machine has a carrying amount of $260,000 and a remaining life of 4 years. It could be sold for $215,000 with selling costs of $7,000. Its value in use is $224,000. It is held under the cost model.",
        steps: [
          "Fair value less costs of disposal = $215,000 - $7,000 = $208,000.",
          "Value in use = $224,000.",
          "Recoverable amount = the higher = $224,000.",
          "Impairment loss = $260,000 - $224,000 = $36,000.",
          "Journal: Dr Profit or loss $36,000, Cr Machine $36,000.",
          "Depreciation from now = $224,000 / 4 years = $56,000 a year."
        ],
        answer: "An impairment loss of $36,000 is charged to profit or loss, and future depreciation is $56,000 a year."
      },
      traps: [
        { wrong: "Recoverable amount is the lower of the two measures.", right: "It is the higher: the business would choose the better of selling and using." },
        { wrong: "Every impairment loss goes to profit or loss.", right: "On a revalued asset the loss is first set against its revaluation surplus, through OCI." },
        { wrong: "Interest on the asset's loan is a cost of disposal.", right: "Finance costs and income tax are excluded." },
        { wrong: "Value in use includes a planned upgrade.", right: "It uses the asset in its current condition; future improvements are left out." }
      ],
      check: {
        q: "An asset has a carrying amount of $100, a fair value less costs of disposal of $70 and a value in use of $85. What is the impairment loss?",
        options: ["$15", "$30", "Nil"],
        answer: 0,
        why: "Recoverable amount is the higher, $85, so the loss is $100 - $85 = $15."
      }
    },
    b3c: {
      cap: "Cash-generating units",
      tldr: "Assets that earn cash only together are tested as a unit; its loss goes to damaged assets, then goodwill, then the rest pro rata.",
      icon: "layers",
      points: [
        { h: "Why units", t: "Many assets bring in no cash on their own, so their recoverable amount cannot be found. They are tested together in a **cash-generating unit** (CGU)." },
        { h: "What a CGU is", t: "The **smallest identifiable group** of assets whose cash inflows are largely independent of the inflows from other assets or groups, such as one shop or one factory line." },
        { h: "Goodwill", t: "Goodwill brings in no cash by itself, so it is **allocated to the CGUs** expected to benefit from the business combination and tested with them each year." },
        { h: "Step 1: damaged assets", t: "Any asset that is **obviously impaired** (destroyed, scrapped) is written down first." },
        { h: "Step 2: goodwill", t: "The loss is next set against the **goodwill** of the unit, until goodwill is nil." },
        { h: "Step 3: the rest pro rata", t: "Any loss left is spread over the unit's other assets **in proportion to their carrying amounts**." },
        { h: "The floor", t: "No asset goes below the highest of its fair value less costs of disposal, its value in use and **zero**. The part blocked by the floor is spread over the other assets." },
        { h: "Assets at their value", t: "Assets already carried at recoverable amount, such as **inventory** at the lower of cost and NRV, **receivables** and cash, are not written down." }
      ],
      visual: {
        kind: "flow", title: "Sharing a unit's loss",
        steps: [
          { h: "Find the loss", t: "Unit's carrying amount less its recoverable amount" },
          { h: "Damaged assets", t: "Write off what is obviously impaired" },
          { h: "Goodwill", t: "Next, down to nil" },
          { h: "Other assets", t: "Pro rata to carrying amounts" },
          { h: "Respect the floor", t: "No asset below its own recoverable amount" }
        ]
      },
      terms: [
        { t: "Cash-generating unit", d: "The smallest identifiable group of assets that generates cash inflows largely independent of the cash inflows from other assets." },
        { t: "Pro rata", d: "In proportion: shared out according to the relative size of each asset's carrying amount." },
        { t: "Corporate assets", d: "Assets such as a head office that help several cash-generating units but bring in no cash on their own." }
      ],
      example: {
        scenario: "Kenmore Co's bottling unit holds ($'000): goodwill 60, building 500, plant 300 (including a machine with a carrying amount of 40 destroyed by a flood), receivables 90 at their recoverable amount. Total 950. The unit's recoverable amount is 690.",
        steps: [
          "Loss = 950 - 690 = 260.",
          "Write off the destroyed machine first: 40. Loss left 220.",
          "Write off goodwill: 60. Loss left 160.",
          "Receivables are at recoverable amount, so the 160 is shared by the building (500) and the rest of the plant (260): total 760.",
          "Building: 160 x 500/760 = 105.3; plant: 160 x 260/760 = 54.7.",
          "After: goodwill 0, building 394.7, plant 205.3, receivables 90: total 690."
        ],
        answer: "The loss of 260 goes 40 to the destroyed machine, 60 to goodwill, 105.3 to the building and 54.7 to the plant."
      },
      traps: [
        { wrong: "Spread the whole loss pro rata over every asset.", right: "Damaged assets first, then goodwill, and only then pro rata." },
        { wrong: "Receivables and inventory share the loss.", right: "They are already carried at what they will bring in, so they are not reduced." },
        { wrong: "An asset can be cut below its own sale value.", right: "No asset goes below the highest of its fair value less costs of disposal, value in use and zero." },
        { wrong: "Goodwill is tested on its own.", right: "It is allocated to cash-generating units and tested with them." }
      ],
      check: {
        q: "A unit with goodwill of $50 has an impairment loss of $30 and no damaged assets. Where does the loss go?",
        options: ["All to goodwill", "Pro rata to every asset", "To the largest asset"],
        answer: 0,
        why: "After specifically damaged assets, the loss goes to goodwill first; $30 is less than the goodwill of $50."
      }
    },
    b3d: {
      cap: "Reversing a loss",
      tldr: "If an asset's recoverable amount rises again, reverse the loss, but only up to the carrying amount it would have had. Goodwill never.",
      icon: "cycle",
      points: [
        { h: "Look for a reversal", t: "At each reporting date the entity asks whether there is any sign that a loss recognised before has **decreased or no longer exists**, such as the market that caused it recovering." },
        { h: "The cap", t: "The carrying amount after a reversal may not exceed what it **would have been** (net of depreciation) had no impairment been recognised." },
        { h: "Cost model", t: "A reversal on an asset under the cost model is a credit to **profit or loss**." },
        { h: "Revaluation model", t: "On a revalued asset the reversal goes to the **revaluation surplus** (OCI), except that it is credited to profit or loss up to the loss charged there before." },
        { h: "Depreciation after", t: "Depreciation is charged on the **new carrying amount** over the remaining useful life." },
        { h: "Goodwill", t: "An impairment of goodwill is **never reversed**: a later rise would be internally generated goodwill, which may not be recognised." },
        { h: "In a unit", t: "A reversal on a cash-generating unit goes to its assets **other than goodwill**, pro rata, each within its own cap." }
      ],
      visual: {
        kind: "compare", title: "Where a reversal goes",
        cols: ["Cost model", "Revaluation model", "Goodwill"],
        rows: [
          { h: "Credit", cells: ["Profit or loss", "OCI, P/L up to old charge", "Not allowed"] },
          { h: "Limit", cells: ["Depreciated carrying amount without loss", "Depreciated carrying amount without loss", "Never reversed"] },
          { h: "Afterwards", cells: ["Depreciate new amount", "Depreciate new amount", "Stays written down"] }
        ]
      },
      terms: [
        { t: "Reversal of an impairment loss", d: "An increase in an asset's carrying amount when its recoverable amount has risen since an impairment loss was recognised." },
        { t: "Internally generated goodwill", d: "Goodwill built up by a business itself rather than bought; it is never recognised as an asset." }
      ],
      example: {
        scenario: "Linsey Co bought a machine for $400,000 on 1 January 20X1, life 10 years, nil residual value, cost model. At 31 December 20X2 (carrying amount $320,000) it was written down to $240,000. At 31 December 20X4 the market recovers and recoverable amount is $290,000.",
        steps: [
          "After the loss, depreciation = $240,000 / 8 years = $30,000 a year.",
          "Carrying amount at 31 December 20X4 = $240,000 - 2 x $30,000 = $180,000.",
          "Without the loss it would be $400,000 - 4 x $40,000 = $240,000: the cap.",
          "Recoverable amount $290,000 is above the cap, so the machine goes to $240,000.",
          "Reversal = $240,000 - $180,000 = $60,000, credited to profit or loss.",
          "Depreciation from 20X5 = $240,000 / 6 years = $40,000 a year."
        ],
        answer: "Linsey reverses $60,000 to profit or loss, not the $110,000 that recoverable amount alone would suggest."
      },
      traps: [
        { wrong: "Raise the asset to its new recoverable amount.", right: "Only up to the depreciated carrying amount it would have had without the loss." },
        { wrong: "A goodwill impairment is reversed when the unit recovers.", right: "Goodwill impairments are never reversed." },
        { wrong: "The reversal equals the original loss.", right: "The cap is the original loss less the extra depreciation it saved, and recoverable amount may limit it further." },
        { wrong: "Every reversal goes to OCI.", right: "Under the cost model it is credited to profit or loss." }
      ],
      check: {
        q: "Which impairment loss may never be reversed?",
        options: ["A loss on a machine", "A loss on goodwill", "A loss on a building"],
        answer: 1,
        why: "IAS 36 forbids reversing an impairment of goodwill."
      }
    }
  },
  questions: [
    {
      id: "b3a-01", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an external indication that an asset may be impaired?",
      options: ["The asset has been badly damaged in a fire", "Management plans to stop using the asset next year", "A sharp fall in the asset's market value, beyond normal use", "Internal reports show the asset earning far less than was budgeted"],
      answer: 2,
      wrong: { 0: "Physical damage is an internal indication.", 1: "Plans to stop using an asset are an internal indication.", 3: "Evidence from internal reporting is an internal indication." },
      why: "IAS 36 lists a significant fall in market value, more than the passage of time or normal use would explain, among the external sources of information.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-02", o: "b3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are internal indications that an asset may be impaired?",
      options: ["A rise in market interest rates", "Evidence that the asset has become obsolete", "A new law restricting the use of the product the asset makes", "Plans to dispose of the asset well before the expected date", "The entity's net assets exceeding its market capitalisation"],
      answer: [1, 3],
      wrong: { 0: "Market interest rates come from outside the entity: an external indication.", 2: "A change in the legal environment is an external indication.", 4: "Market capitalisation is set by investors outside the entity: an external indication." },
      why: "Internal indications come from within the entity: obsolescence or physical damage, adverse changes in how the asset is used (such as an early disposal) and internal reports of poor performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-03", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Rowan Co is reviewing four facts at its year end. Classify each one.",
      rows: ["A competitor has launched a cheaper and faster version of Rowan's main product", "A machine has stood idle for six months and will not be used again", "Rowan's share price rose by 12% in the year", "Actual cash flows from a factory line are far below those budgeted"],
      cols: ["External indication", "Internal indication", "Not an indication"],
      answer: [0, 1, 2, 1],
      why: "A rival's new technology is an adverse market change outside Rowan. An idle machine and poor internal results are internal signs. A rising share price points to higher, not lower, value.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-04", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following assets must be tested for impairment every year, whether or not there is an indication of impairment?",
      options: ["A factory building depreciated over 30 years", "A trademark with an indefinite useful life", "A fleet of delivery vehicles", "A patent with eight years to run"],
      answer: 1,
      wrong: { 0: "A depreciated tangible asset is tested only when there is an indication.", 2: "Vehicles are tested only when there is an indication.", 3: "An intangible with a finite life that is in use is tested only when there is an indication." },
      why: "IAS 36 requires an annual test of intangible assets with indefinite useful lives (and of goodwill and intangibles not yet available for use), as they are not amortised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-05", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about IAS 36. 1. An entity must estimate the recoverable amount of every item of property, plant and equipment at each year end. 2. If there is an indication that an asset may be impaired, its recoverable amount must be estimated. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a full estimate is needed only where there is an indication, apart from goodwill and some intangibles.", 2: "Statement 1 is wrong: IAS 36 asks for a review for indications each year, not an estimate for every asset.", 3: "Statement 2 is correct: an indication triggers the estimate of recoverable amount." },
      why: "Each year the entity looks for indications. Only where one exists (or for goodwill and certain intangibles) is recoverable amount estimated.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-06", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Why can a rise in market interest rates be an indication that an asset is impaired?",
      options: ["It raises the asset's depreciation charge", "It raises the asset's expected sale price", "It raises the entity's finance costs in profit or loss", "It raises the discount rate, so value in use falls"],
      answer: 3,
      wrong: { 0: "Depreciation depends on cost, life and residual value, not on interest rates.", 1: "Higher rates do not raise an asset's sale price; if anything they lower it.", 2: "Finance costs affect profit, but impairment is about the value of the asset." },
      why: "Value in use discounts future cash flows. A higher market rate raises the discount rate, which lowers the present value and may take recoverable amount below carrying amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-07", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "At 31 March 20X6 the carrying amount of Quillan Co's net assets is $54 million. Quillan has 30 million shares in issue, trading at $1.50 each. Nothing else suggests impairment. What should Quillan do?",
      options: ["Nothing, as the share price is not an asset value", "Write its assets down by $9 million at once", "Estimate the recoverable amount of its assets", "Disclose the share price and wait for a year"],
      answer: 2,
      wrong: { 0: "IAS 36 names net assets above market capitalisation as an external indication.", 1: "An indication triggers a test; it does not fix the size of a loss.", 3: "IAS 36 requires a test when an indication exists, not a delay." },
      why: "Market capitalisation is 30m x $1.50 = $45m, below net assets of $54m. That is an external indication, so recoverable amounts must be estimated; a loss arises only if they are below carrying amounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-08", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about indications of impairment true or false?",
      rows: ["Goodwill is tested for impairment every year even when there is no indication", "A fall in value that normal use of the asset explains is an indication", "An indication of impairment means a loss must be recognised", "Plans to restructure the part of the business that uses an asset are an indication"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Goodwill is tested annually. Normal wear is covered by depreciation; the sign is a fall significantly beyond it. An indication triggers a test, not a loss. Restructuring plans are an internal indication.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-09", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an indication that Selwood Co's printing press may be impaired?",
      options: ["The press has been damaged by a flood", "Demand for printed catalogues has collapsed", "The market price of similar presses has risen", "The press will be sold three years earlier than planned"],
      answer: 2,
      wrong: { 0: "Physical damage is an internal indication.", 1: "An adverse market change is an external indication.", 3: "An early disposal is an adverse change in use: an internal indication." },
      why: "A rise in the price of similar assets suggests the press is worth more, not less, so it is not a sign of impairment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-10", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following must be tested for impairment at least once a year, whatever the indications?",
      options: ["Goodwill acquired in a business combination", "A computer system depreciated over five years", "Development costs capitalised for a product not yet launched", "A licence with three years to run", "Investment property measured at fair value"],
      answer: [0, 2],
      wrong: { 1: "A depreciated tangible asset is tested only when there is an indication.", 3: "A finite-life intangible in use is tested only when there is an indication.", 4: "Investment property at fair value is outside IAS 36: it is remeasured to fair value each year anyway." },
      why: "IAS 36 requires an annual test of goodwill, of intangible assets with indefinite lives and of intangible assets not yet available for use, such as development of a product not yet launched.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-11", o: "b3a", type: "mc", marks: 2, diff: 3,
      stem: "Wenlow Co makes film cameras. A rival has launched a digital model, and Wenlow forecasts that sales of its cameras will fall by 40% next year. The production line is carried at $3.2 million. What does IAS 36 require Wenlow to do?",
      options: ["Write the line down by 40% to $1.92 million", "Increase the line's depreciation and run no test", "Estimate the recoverable amount of the line", "Wait until the line makes actual losses"],
      answer: 2,
      wrong: { 0: "A fall in sales does not fix the loss; the loss is carrying amount less recoverable amount.", 1: "Changing depreciation does not replace the impairment test when an indication exists.", 3: "IAS 36 looks forward: the indication exists now, so the test is needed now." },
      why: "An adverse change in technology and the market is an indication of impairment, so Wenlow must estimate the line's recoverable amount and compare it with $3.2 million.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-12", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "When must an entity assess whether there is any indication that an asset may be impaired?",
      options: ["At the end of each reporting period", "Only when the asset is revalued", "Once every three years", "Only when the external auditors request it"],
      answer: 0,
      wrong: { 1: "Revaluation is a separate policy; the review for indications applies to all assets in scope.", 2: "IAS 36 sets no three-year cycle; the review is every reporting date.", 3: "The duty is the entity's own and is set by IAS 36, not by the auditors." },
      why: "IAS 36 requires the review for indications at the end of each reporting period.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-13", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an indication of impairment that comes from the entity's internal reporting?",
      options: ["A rise in market interest rates", "Actual net cash flows from the asset far below budget", "A competitor launching a cheaper and faster rival product", "A fall in the entity's share price"],
      answer: 1,
      wrong: { 0: "Interest rates are set in the market: an external source.", 2: "A rival's launch is an external market change.", 3: "The share price is set by investors: an external source." },
      why: "IAS 36 treats evidence from internal reports that an asset's economic performance is, or will be, worse than expected as an internal indication.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-01", o: "b3b", type: "num", marks: 2, diff: 1,
      stem: "Brigham Co's machine is held under the cost model. What is the impairment loss? Give your answer to the nearest $.",
      table: { caption: "Brigham Co: the machine at 31 December 20X4", head: ["Item", "$"], rows: [["Carrying amount", "480,000"], ["Fair value", "425,000"], ["Costs of disposal", "15,000"], ["Value in use", "436,000"]] },
      answer: { value: 44000, dp: 0, unit: "$" },
      steps: [
        "Fair value less costs of disposal = $425,000 - $15,000 = $410,000.",
        "Value in use = $436,000.",
        "Recoverable amount = the higher = $436,000.",
        "Impairment loss = $480,000 - $436,000 = $44,000."
      ],
      why: "The loss is the carrying amount less the recoverable amount, which is the higher of fair value less costs of disposal and value in use.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-02", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "An asset has a carrying amount of $900,000. It could be sold for $780,000 with costs of disposal of $20,000, and its value in use is $740,000. What is the impairment loss?",
      options: ["$120,000", "$160,000", "$140,000", "$180,000"],
      answer: 2,
      wrong: { 0: "This uses the fair value of $780,000 without deducting the costs of disposal.", 1: "This uses value in use, the lower of the two measures; recoverable amount is the higher.", 3: "This deducts the disposal costs from value in use as well ($720,000); value in use is a separate measure." },
      why: "Fair value less costs of disposal = $760,000, above value in use of $740,000, so recoverable amount is $760,000 and the loss is $900,000 - $760,000 = $140,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-03", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "How does IAS 36 define the recoverable amount of an asset?",
      options: ["The lower of fair value less costs of disposal and of value in use", "The higher of fair value less costs of disposal and value in use", "The higher of carrying amount and value in use", "Fair value less costs of disposal, whatever the value in use"],
      answer: 1,
      wrong: { 0: "Recoverable amount is the higher: a business would choose the better of selling and keeping the asset.", 2: "Carrying amount is what recoverable amount is compared with, not part of it.", 3: "Value in use counts too: the higher of the two is taken." },
      why: "Recoverable amount is the higher of fair value less costs of disposal and value in use.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-04", o: "b3b", type: "num", marks: 2, diff: 2,
      stem: "Draycott Co's specialised machine has a carrying amount of $110,000 and a fair value less costs of disposal of $95,000. Its expected net cash inflows, and the discount factors at the pre-tax rate of 10%, are shown. What is the impairment loss? Give your answer to the nearest $.",
      table: { caption: "Draycott Co: expected cash flows from the machine", head: ["Year", "Net cash inflow $", "Discount factor at 10%"], rows: [["1", "50,000", "0.909"], ["2", "40,000", "0.826"], ["3", "30,000", "0.751"]] },
      answer: { value: 8980, dp: 0, unit: "$" },
      steps: [
        "Year 1: $50,000 x 0.909 = $45,450.",
        "Year 2: $40,000 x 0.826 = $33,040.",
        "Year 3: $30,000 x 0.751 = $22,530.",
        "Value in use = $45,450 + $33,040 + $22,530 = $101,020.",
        "Recoverable amount = higher of $95,000 and $101,020 = $101,020.",
        "Impairment loss = $110,000 - $101,020 = $8,980."
      ],
      why: "Value in use is the present value of the asset's future cash flows. It is higher than fair value less costs of disposal, so it is the recoverable amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-05", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Where is an impairment loss on a machine held under the cost model recognised?",
      options: ["In other comprehensive income", "Directly in retained earnings", "As a provision in liabilities", "In profit or loss"],
      answer: 3,
      wrong: { 0: "OCI is used only to the extent a revalued asset has a revaluation surplus.", 1: "The loss passes through profit or loss; it is not taken straight to reserves.", 2: "The asset itself is written down; no liability is created." },
      why: "Under the cost model an impairment loss is an expense: Dr profit or loss, Cr the asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-06", o: "b3b", type: "num", marks: 2, diff: 2,
      stem: "Pelling Co holds an office building under the revaluation model. At 30 June 20X5 its carrying amount is $2,400,000 and its revaluation surplus is $300,000. An impairment review finds a recoverable amount of $1,900,000. How much of the impairment loss is charged to profit or loss? Give your answer to the nearest $.",
      answer: { value: 200000, dp: 0, unit: "$" },
      steps: [
        "Impairment loss = $2,400,000 - $1,900,000 = $500,000.",
        "First set against the building's revaluation surplus, through OCI: $300,000.",
        "Charged to profit or loss: $500,000 - $300,000 = $200,000."
      ],
      why: "A loss on a revalued asset is a revaluation decrease: it uses up that asset's revaluation surplus first, and only the excess is an expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-07", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Arlen Co's warehouse is carried at a revalued amount of $1,500,000, with a revaluation surplus of $180,000 relating to it. Its recoverable amount is now $1,260,000. How is the impairment loss recognised?",
      options: ["$240,000 in profit or loss", "$240,000 in other comprehensive income", "$60,000 in OCI and $180,000 in profit or loss", "$180,000 in OCI and $60,000 in profit or loss"],
      answer: 3,
      wrong: { 0: "This ignores the surplus that a revalued asset's loss is set against first.", 1: "Only $180,000 of surplus exists to absorb the loss; the rest must be an expense.", 2: "This reverses the split: the surplus of $180,000 is used first." },
      why: "Loss = $1,500,000 - $1,260,000 = $240,000. The first $180,000 reduces the revaluation surplus through OCI; the remaining $60,000 is charged to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-08", o: "b3b", type: "num", marks: 2, diff: 2,
      stem: "Cosgrove Co bought a machine on 1 January 20X1 for $600,000, with a useful life of 10 years and no residual value. At 31 December 20X3 its recoverable amount was $350,000, and its remaining life is unchanged. What is the depreciation charge for 20X4? Give your answer to the nearest $.",
      answer: { value: 50000, dp: 0, unit: "$" },
      steps: [
        "Carrying amount at 31 December 20X3 = $600,000 - 3 x $60,000 = $420,000.",
        "Recoverable amount $350,000 is lower, so the machine is written down to $350,000 (loss $70,000).",
        "Remaining life = 10 - 3 = 7 years.",
        "Depreciation for 20X4 = $350,000 / 7 = $50,000."
      ],
      why: "After an impairment, depreciation is based on the new carrying amount spread over the remaining useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-09", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the impairment of goodwill true or false?",
      rows: ["Goodwill is tested for impairment at least once a year", "Goodwill is tested within the cash-generating units it was allocated to", "An impairment of goodwill is charged to other comprehensive income", "Goodwill is amortised over a period of up to 20 years"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Goodwill is not amortised. It is tested every year within the cash-generating units that benefit from it, and any impairment is an expense in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-10", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Goodwill of $250,000 arose when Fennick Co bought its subsidiary. Annual tests found impairments of 10% of the original goodwill last year and 20% of the original goodwill this year. What is goodwill in this year's consolidated statement of financial position?",
      options: ["$200,000", "$180,000", "$225,000", "$175,000"],
      answer: 3,
      wrong: { 0: "This deducts only this year's impairment and leaves out last year's.", 1: "This takes 20% of the reduced balance of $225,000; both impairments are given as shares of the original goodwill.", 2: "This deducts only last year's impairment." },
      why: "Impairments are never reversed and they add up: 10% + 20% = 30% of $250,000 = $75,000, leaving $175,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-11", o: "b3b", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO statements about value in use under IAS 36 are correct?",
      options: ["It includes cash flows from a planned upgrade not yet committed to", "It is based on the asset in its current condition", "It includes the interest paid on the loan used to buy the asset", "It uses a pre-tax discount rate reflecting the asset's risks", "It uses the entity's after-tax borrowing rate"],
      answer: [1, 3],
      wrong: { 0: "Future cash flows from improving or enhancing the asset are left out.", 2: "Financing cash flows are left out; the discount rate deals with the time value of money.", 4: "IAS 36 uses a pre-tax rate reflecting the risks of the asset, not the entity's borrowing rate after tax." },
      why: "Value in use is the present value of the cash flows from the asset as it is now, discounted at a pre-tax rate that reflects the time value of money and the asset's own risks.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-12", o: "b3b", type: "num", marks: 2, diff: 1,
      stem: "Larkin Co's crane could be sold for $64,000. Selling it would mean legal costs of $1,800 and dismantling and removal costs of $2,200. Its value in use is $57,500. What is the crane's recoverable amount? Give your answer to the nearest $.",
      answer: { value: 60000, dp: 0, unit: "$" },
      steps: [
        "Costs of disposal = $1,800 + $2,200 = $4,000.",
        "Fair value less costs of disposal = $64,000 - $4,000 = $60,000.",
        "Value in use = $57,500.",
        "Recoverable amount = the higher = $60,000."
      ],
      why: "Legal and removal costs are direct costs of disposal, so they are deducted from fair value. Recoverable amount is then the higher of that and value in use.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-13", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a cost of disposal deducted in arriving at fair value less costs of disposal?",
      options: ["Interest on the loan secured on the asset", "Legal fees for drawing up the sale contract", "Income tax on the expected gain on sale", "Redundancy pay for staff after the sale"],
      answer: 1,
      wrong: { 0: "IAS 36 excludes finance costs from costs of disposal.", 2: "Income tax expense is excluded from costs of disposal.", 3: "Termination benefits and reorganisation costs after a sale are not costs of disposal." },
      why: "Costs of disposal are the direct extra costs of selling the asset, such as legal costs, transfer taxes and removal costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-14", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "A machine has a carrying amount of $340,000, a fair value of $310,000, costs of disposal of $12,000 and a value in use of $352,000. What impairment loss is recognised?",
      options: ["$42,000", "$30,000", "$12,000", "Nil"],
      answer: 3,
      wrong: { 0: "This compares carrying amount with fair value less costs of disposal ($298,000), ignoring the higher value in use.", 1: "This compares carrying amount with fair value alone.", 2: "The costs of disposal are part of one measure, not a loss in themselves." },
      why: "Recoverable amount is the higher of $298,000 and $352,000, so $352,000. It is above the carrying amount of $340,000, so there is no impairment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-15", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "An impairment loss is the amount by which an asset's ________ exceeds its recoverable amount. Which words correctly complete this sentence?",
      options: ["fair value", "carrying amount", "value in use", "original purchase cost"],
      answer: 1,
      wrong: { 0: "Fair value is one input to recoverable amount, not what it is compared with.", 2: "Value in use is one of the two measures that make up recoverable amount.", 3: "Original cost ignores the depreciation already charged." },
      why: "IAS 36 compares the carrying amount with the recoverable amount; any excess is the impairment loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-01", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following describes a cash-generating unit?",
      options: ["Any group of assets that the directors decide to test together for convenience", "All the assets in one legal entity", "The smallest identifiable group of assets with largely independent cash inflows", "The assets bought with the same loan"],
      answer: 2,
      wrong: { 0: "The unit is set by how cash inflows arise, not by the directors' choice.", 1: "A company is usually made up of several units, each with independent cash inflows.", 3: "How assets are financed has nothing to do with the cash they bring in." },
      why: "IAS 36 defines a cash-generating unit as the smallest identifiable group of assets that generates cash inflows largely independent of those from other assets or groups.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-02", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "In what order is an impairment loss on a cash-generating unit allocated?",
      options: ["Damaged assets, then goodwill, then the others pro rata", "Goodwill, then damaged assets, then the others pro rata", "All assets pro rata to carrying amount", "The largest asset first, then goodwill"],
      answer: 0,
      wrong: { 1: "An asset that is obviously impaired is written down before goodwill.", 2: "IAS 36 sets an order; a flat pro rata share ignores goodwill's priority.", 3: "Size does not decide the order; goodwill comes before the other assets." },
      why: "Any asset that is specifically impaired is written down first; goodwill next; any loss left is spread over the other assets in proportion to their carrying amounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-03", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "Marsden Co's retail unit is a cash-generating unit. Its recoverable amount is $520,000. Inventory is carried at cost, which is below its net realisable value. No asset is specifically damaged. What is the carrying amount of the building after the impairment? Give your answer in $'000.",
      table: { caption: "Marsden Co: the unit's assets", head: ["Asset", "Carrying amount $'000"], rows: [["Goodwill", "50"], ["Building", "400"], ["Fixtures and plant", "200"], ["Inventory", "70"], ["Total", "720"]] },
      answer: { value: 300, dp: 0, unit: "$'000" },
      steps: [
        "Impairment loss = 720 - 520 = 200.",
        "Goodwill first: 50. Loss left = 150.",
        "Inventory is at its recoverable amount, so the 150 is shared by the building (400) and the fixtures (200): total 600.",
        "Building's share = 150 x 400/600 = 100.",
        "Building after = 400 - 100 = 300."
      ],
      why: "Goodwill takes the loss first; the rest is shared pro rata over the assets that can be impaired. Inventory already at the lower of cost and NRV is not written down.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-04", o: "b3c", type: "num", marks: 2, diff: 3,
      stem: "Oakhurst Co's packing unit has a recoverable amount of $700,000. Plant includes a machine with a carrying amount of $40,000 that was destroyed in a fire and is worthless. Receivables are carried at their recoverable amount. What is the carrying amount of plant after the impairment? Give your answer in $'000.",
      table: { caption: "Oakhurst Co: the unit's assets", head: ["Asset", "Carrying amount $'000"], rows: [["Goodwill", "80"], ["Property", "500"], ["Plant (including the destroyed machine)", "340"], ["Receivables", "60"], ["Total", "980"]] },
      answer: { value: 240, dp: 0, unit: "$'000" },
      steps: [
        "Impairment loss = 980 - 700 = 280.",
        "Destroyed machine first: 40. Loss left = 240.",
        "Goodwill next: 80. Loss left = 160.",
        "Shared by property (500) and the rest of the plant (340 - 40 = 300): total 800.",
        "Plant's share = 160 x 300/800 = 60.",
        "Plant after = 340 - 40 - 60 = 240."
      ],
      why: "An asset that is obviously impaired is written off first, then goodwill, then the remaining loss is spread pro rata over the other assets that can be impaired.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-05", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "Why does IAS 36 test some assets as part of a cash-generating unit?",
      options: ["Testing a unit always gives a smaller loss", "Many assets earn no cash alone, so they cannot be valued alone", "Units are easier to depreciate than single assets", "It lets goodwill be amortised along with the unit's other assets"],
      answer: 1,
      wrong: { 0: "The unit is used because single values cannot be found, not to shrink losses.", 2: "Depreciation is still charged asset by asset.", 3: "Goodwill is not amortised under IFRS." },
      why: "Value in use needs cash flows. Where an asset's cash inflows depend on other assets, its recoverable amount is found for the smallest group that does earn independent cash inflows.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-06", o: "b3c", type: "num", marks: 2, diff: 3,
      stem: "Tilsley Co's haulage unit has a recoverable amount of $480,000. No asset is specifically damaged. The vehicles could be sold for $100,000 net of selling costs. What is the carrying amount of the building after the impairment? Give your answer to the nearest $.",
      table: { caption: "Tilsley Co: the unit's assets", head: ["Asset", "Carrying amount $"], rows: [["Goodwill", "30,000"], ["Building", "360,000"], ["Plant", "120,000"], ["Vehicles", "120,000"], ["Total", "630,000"]] },
      answer: { value: 285000, dp: 0, unit: "$" },
      steps: [
        "Impairment loss = $630,000 - $480,000 = $150,000.",
        "Goodwill first: $30,000. Loss left = $120,000.",
        "Pro rata over building, plant and vehicles ($600,000): building $72,000, plant $24,000, vehicles $24,000.",
        "Vehicles cannot go below $100,000, so they take only $20,000; $4,000 is left to share.",
        "Share $4,000 over building and plant ($360,000 : $120,000): building $3,000, plant $1,000.",
        "Building after = $360,000 - $72,000 - $3,000 = $285,000."
      ],
      why: "No asset may go below the highest of its fair value less costs of disposal, value in use and zero; the part of the loss it cannot take is spread over the other assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-07", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "A cash-generating unit carries goodwill of $120,000 and other assets of $880,000. Its recoverable amount is $950,000 and no asset is specifically damaged. What is the carrying amount of goodwill after the impairment?",
      options: ["$70,000", "$114,000", "$120,000", "Nil"],
      answer: 0,
      wrong: { 1: "This spreads the $50,000 loss pro rata over all assets, goodwill included ($6,000 to goodwill); goodwill takes the loss first.", 2: "This puts the loss on the other assets; goodwill is reduced first.", 3: "Goodwill is reduced only by the loss, $50,000, not written off in full." },
      why: "Loss = $1,000,000 - $950,000 = $50,000, less than the goodwill, so it all goes to goodwill: $120,000 - $50,000 = $70,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-08", o: "b3c", type: "match", marks: 2, diff: 2,
      stem: "Pryor Co's factory unit has an impairment loss of $500,000. It carries goodwill of $100,000, a machine destroyed in a flood (carrying amount $50,000), cash of $30,000 and a factory building of $900,000 with no recoverable amount of its own. Is each asset reduced by the loss?",
      rows: ["Goodwill", "The destroyed machine", "Cash held by the unit", "The factory building"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "The destroyed machine is written off first, then goodwill, leaving $350,000 to share pro rata. Cash is already at its value and is not reduced; the building takes its share.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-09", o: "b3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about allocating an impairment loss within a cash-generating unit are correct?",
      options: ["Goodwill allocated to the unit is reduced before its other assets", "The loss is shared equally between the unit's assets", "No asset is reduced below the highest of its fair value less costs of disposal, value in use and zero", "Receivables are reduced in proportion to their carrying amount", "Goodwill can only be reduced by half of the loss"],
      answer: [0, 2],
      wrong: { 1: "The share is in proportion to carrying amounts, not equal.", 3: "Receivables are already at recoverable amount and are not reduced.", 4: "Goodwill takes the loss until it reaches nil; there is no limit of half." },
      why: "After specifically damaged assets, the loss reduces goodwill, then the other assets pro rata, but never below each asset's own floor.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-10", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "Welby Co's print unit has a recoverable amount of $640,000 and no specifically damaged assets. What is the carrying amount of plant after the impairment? Give your answer in $'000.",
      table: { caption: "Welby Co: the unit's assets", head: ["Asset", "Carrying amount $'000"], rows: [["Goodwill", "40"], ["Patent", "100"], ["Plant", "300"], ["Property", "400"], ["Total", "840"]] },
      answer: { value: 240, dp: 0, unit: "$'000" },
      steps: [
        "Impairment loss = 840 - 640 = 200.",
        "Goodwill first: 40. Loss left = 160.",
        "Other assets total = 100 + 300 + 400 = 800.",
        "Plant's share = 160 x 300/800 = 60.",
        "Plant after = 300 - 60 = 240."
      ],
      why: "Goodwill takes the loss first; the remaining 160 is shared in proportion to the carrying amounts of the patent, plant and property.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-11", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "A cash-generating unit has goodwill of $60,000, a brand of $90,000 and property, plant and equipment of $450,000. Its recoverable amount is $420,000 and no asset is specifically damaged. What is the carrying amount of the brand after the impairment?",
      options: ["$63,000", "$60,000", "$90,000", "$70,000"],
      answer: 3,
      wrong: { 0: "This spreads the $180,000 loss pro rata over all assets, goodwill included.", 1: "This spreads the whole $180,000 over the brand and PPE without taking goodwill first.", 2: "The brand must take its share of the loss left after goodwill." },
      why: "Loss = $600,000 - $420,000 = $180,000. Goodwill takes $60,000; the $120,000 left is shared $90,000 : $450,000, so the brand takes $20,000 and falls to $70,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-12", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. When no asset is specifically damaged, a cash-generating unit's impairment loss is set against its goodwill first. 2. Any loss left after goodwill is shared equally between the unit's remaining assets. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the share is in proportion to carrying amounts, not equal.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: goodwill comes first when nothing is specifically damaged." },
      why: "IAS 36 puts the loss on goodwill first and then on the other assets pro rata to their carrying amounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-13", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Halcombe Co runs 14 restaurants. Each restaurant sets its own menu prices, and its takings can be measured separately from the others. What is the cash-generating unit for an impairment test of the kitchen equipment in one restaurant?",
      options: ["The restaurant the equipment is in", "The kitchen equipment alone", "The whole chain of 14 restaurants", "All the kitchen equipment in the chain"],
      answer: 0,
      wrong: { 1: "Kitchen equipment earns no cash on its own; it earns with the rest of the restaurant.", 2: "Each restaurant's inflows are largely independent, so the chain is larger than the smallest unit.", 3: "Grouping like assets across sites ignores where the cash inflows arise." },
      why: "The smallest group of assets with largely independent cash inflows is the single restaurant, so that is the unit the equipment is tested in.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-14", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "A cash-generating unit carries goodwill of $150,000 and other assets of $1,100,000, none specifically damaged. Its value in use is $1,030,000 and its fair value less costs of disposal is $980,000. What is the total carrying amount of the unit's other assets after the impairment? Give your answer in $'000.",
      answer: { value: 1030, dp: 0, unit: "$'000" },
      steps: [
        "Recoverable amount = higher of $1,030,000 and $980,000 = $1,030,000.",
        "Impairment loss = $1,250,000 - $1,030,000 = $220,000.",
        "Goodwill takes $150,000 and falls to nil; $70,000 is left.",
        "Other assets after = $1,100,000 - $70,000 = $1,030,000, that is $1,030 thousand."
      ],
      why: "Once goodwill is used up, the rest of the loss falls on the other assets, which then carry the whole recoverable amount of the unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-01", o: "b3d", type: "mc", marks: 2, diff: 1,
      stem: "When may an impairment loss on goodwill be reversed?",
      options: ["When the unit's recoverable amount rises above its carrying amount", "When the reason for the impairment no longer applies", "In the year after it was recognised", "Never"],
      answer: 3,
      wrong: { 0: "A later rise in the unit's value would be internally generated goodwill, which may not be recognised.", 1: "Even if the cause goes away, IAS 36 forbids reversing goodwill impairments.", 2: "There is no waiting period that allows a reversal of goodwill." },
      why: "IAS 36 prohibits the reversal of an impairment loss on goodwill: any increase would be internally generated goodwill.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-02", o: "b3d", type: "num", marks: 2, diff: 3,
      stem: "Ellwood Co bought a machine for $500,000 on 1 January 20X1, life 10 years, nil residual value, cost model. At 31 December 20X2 it was written down from $400,000 to its recoverable amount of $320,000, with the remaining life unchanged. At 31 December 20X4 its recoverable amount has risen to $330,000. What is the reversal of the impairment loss? Give your answer to the nearest $.",
      answer: { value: 60000, dp: 0, unit: "$" },
      steps: [
        "Depreciation after the loss = $320,000 / 8 years = $40,000 a year.",
        "Carrying amount at 31 December 20X4 = $320,000 - 2 x $40,000 = $240,000.",
        "Carrying amount had there been no loss = $500,000 - 4 x $50,000 = $300,000.",
        "The asset may rise to the lower of $330,000 and $300,000, so $300,000.",
        "Reversal = $300,000 - $240,000 = $60,000."
      ],
      why: "A reversal may not take the asset above the depreciated carrying amount it would have had without the impairment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-03", o: "b3d", type: "mc", marks: 2, diff: 3,
      stem: "Farrant Co bought plant for $800,000 on 1 January 20X1, life 8 years, nil residual value, cost model. At 31 December 20X1 it was written down from $700,000 to $560,000, with the remaining life unchanged. At 31 December 20X3 its recoverable amount is $520,000. What reversal is recognised at 31 December 20X3?",
      options: ["$120,000", "$100,000", "$140,000", "Nil, as a reversal is not allowed"],
      answer: 1,
      wrong: { 0: "This takes the asset to its recoverable amount and ignores the cap.", 2: "This reverses the whole original loss, ignoring the extra depreciation since.", 3: "Reversals are allowed for assets other than goodwill." },
      why: "Carrying amount = $560,000 - 2 x $80,000 = $400,000. Without the loss it would be $800,000 - 3 x $100,000 = $500,000, the cap. Reversal = $500,000 - $400,000 = $100,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-04", o: "b3d", type: "mc", marks: 2, diff: 1,
      stem: "Where is the reversal of an impairment loss on an asset held under the cost model recognised?",
      options: ["In profit or loss", "In other comprehensive income", "As a revaluation surplus", "As an adjustment to opening retained earnings"],
      answer: 0,
      wrong: { 1: "OCI is used for reversals on revalued assets.", 2: "An asset under the cost model has no revaluation surplus.", 3: "A reversal is a change in estimate this year, not a prior period adjustment." },
      why: "Under the cost model the original loss was an expense, so its reversal is income in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-05", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Under the revaluation model, how is the reversal of an impairment loss recognised?",
      options: ["Always in profit or loss", "Always in the revaluation surplus", "In profit or loss up to the loss charged there before, the rest in the revaluation surplus", "In the revaluation surplus up to its old balance, the rest in profit or loss"],
      answer: 2,
      wrong: { 0: "Only the part that reverses a loss once charged to profit or loss is income.", 1: "A part that reverses an earlier expense goes back through profit or loss.", 3: "This reverses the order: profit or loss is credited first, up to the earlier expense." },
      why: "A reversal on a revalued asset is a revaluation increase: it goes to the revaluation surplus, except that it is credited to profit or loss to the extent it reverses a loss charged there before.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-06", o: "b3d", type: "num", marks: 2, diff: 2,
      stem: "Gilbey Co holds land under the revaluation model. Two years ago an impairment of $150,000 was recognised: $100,000 against the land's revaluation surplus and $50,000 in profit or loss. This year the land's recoverable amount has risen, and a reversal of $120,000 is allowed. How much of the reversal is credited to profit or loss? Give your answer to the nearest $.",
      answer: { value: 50000, dp: 0, unit: "$" },
      steps: [
        "The loss charged to profit or loss before was $50,000.",
        "The reversal is credited to profit or loss up to that amount: $50,000.",
        "The remaining $70,000 goes to the revaluation surplus through OCI."
      ],
      why: "The part of a reversal that undoes an earlier expense is income; the rest is a revaluation increase in OCI.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-07", o: "b3d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the reversal of impairment losses true or false?",
      rows: ["A reversal may take an asset above the carrying amount it would have had without the loss", "Depreciation after a reversal is based on the new carrying amount", "An entity looks for signs that a past loss has decreased at each reporting date", "A reversal on a unit is shared by all its assets, goodwill included"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The cap is the depreciated carrying amount without the loss. Depreciation then follows the new carrying amount. Signs of a reversal are sought each reporting date. Goodwill never takes a reversal.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-08", o: "b3d", type: "num", marks: 2, diff: 3,
      stem: "Harwood Co bought equipment for $240,000 on 1 January 20X1, life 12 years, nil residual value, cost model. At 31 December 20X3 it was written down from $180,000 to $135,000, with the remaining life unchanged. At 31 December 20X5 its recoverable amount is $150,000 and the loss is reversed as far as IAS 36 allows. What is the depreciation charge for 20X6? Give your answer to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Depreciation after the loss = $135,000 / 9 years = $15,000 a year.",
        "Carrying amount at 31 December 20X5 = $135,000 - 2 x $15,000 = $105,000.",
        "Cap: carrying amount without the loss = $240,000 - 5 x $20,000 = $140,000.",
        "New carrying amount = lower of $150,000 and $140,000 = $140,000.",
        "Remaining life = 12 - 5 = 7 years, so 20X6 depreciation = $140,000 / 7 = $20,000."
      ],
      why: "The reversal is capped at the depreciated carrying amount without the loss, and depreciation is then based on the new carrying amount over the remaining life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-09", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Kestle Co wrote down a moulding machine last year because a rival's product had cut demand. This year the rival has withdrawn its product and demand has recovered. The machine is held under the cost model. What should Kestle do?",
      options: ["Reverse the loss in profit or loss, within the cap", "Leave the machine at its written-down amount", "Credit the whole of the original loss to profit or loss", "Revalue the machine to fair value through OCI"],
      answer: 0,
      wrong: { 1: "A sign that the loss has decreased requires a fresh estimate of recoverable amount.", 2: "The reversal is limited by recoverable amount and by the depreciated amount without the loss.", 3: "A cost-model asset is not revalued; a reversal under the cost model goes to profit or loss." },
      why: "The recovery is a sign that the loss may have decreased, so Kestle estimates recoverable amount and reverses the loss, within the cap, as income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-10", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about reversing an impairment loss is NOT correct?",
      options: ["A reversal is allowed for property, plant and equipment", "A reversal may raise an asset above the depreciated carrying amount it would have had without the loss", "A reversal under the cost model is credited to profit or loss", "A goodwill impairment is not reversed"],
      answer: 1,
      wrong: { 0: "This is correct: assets other than goodwill may have losses reversed.", 2: "This is correct: the original loss was an expense.", 3: "This is correct: IAS 36 forbids it." },
      why: "The cap is the depreciated carrying amount without the impairment; any increase above it would be a revaluation, not a reversal.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-11", o: "b3d", type: "mr", marks: 2, diff: 3,
      stem: "A cash-generating unit was impaired two years ago, and the loss was set against its goodwill and its plant. Its recoverable amount has now risen. Which TWO statements are correct?",
      options: ["The reversal is shared by the unit's assets other than goodwill", "Goodwill is restored first, as it took the loss first", "Each asset's increase is limited to its own depreciated carrying amount without the loss", "The reversal is taken to the revaluation surplus", "The unit is raised to its new recoverable amount in every case"],
      answer: [0, 2],
      wrong: { 1: "Goodwill impairments are never reversed.", 3: "Under the cost model a reversal goes to profit or loss.", 4: "The caps on each asset may stop the unit reaching its recoverable amount." },
      why: "A reversal on a unit is allocated pro rata to its assets other than goodwill, and no asset may exceed its depreciated carrying amount had no loss been recognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-12", o: "b3d", type: "mc", marks: 2, diff: 1,
      stem: "The carrying amount of an asset after the reversal of an impairment loss must not exceed the carrying amount that would have been determined, net of ________, had no impairment loss been recognised. Which word correctly completes this sentence?",
      options: ["depreciation", "revaluation gains", "tax", "goodwill"],
      answer: 0,
      wrong: { 1: "The cap is based on the asset's normal accounting without the loss, not on a revaluation.", 2: "Tax plays no part in the cap.", 3: "Goodwill is a separate asset and never takes a reversal." },
      why: "The cap is the carrying amount the asset would have had, after normal depreciation or amortisation, if no impairment had been recognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-13", o: "b3d", type: "num", marks: 2, diff: 2,
      stem: "Imber Co bought land for $600,000 and holds it under the cost model. Last year the land was written down to its recoverable amount of $450,000. At this year end its recoverable amount is $640,000. What is the carrying amount of the land after the reversal? Give your answer to the nearest $.",
      answer: { value: 600000, dp: 0, unit: "$" },
      steps: [
        "Land is not depreciated, so without the loss it would be carried at its cost of $600,000: the cap.",
        "Recoverable amount of $640,000 is above the cap.",
        "Carrying amount after the reversal = $600,000 (a reversal of $150,000 in profit or loss)."
      ],
      why: "Under the cost model a reversal cannot take the land above the amount it would have had with no impairment, here its cost.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: calculation cases in the specimen's style
    {
      id: "b3b-16", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "At 31 December 20X6 Larch Co reviews a cutting machine for impairment after a fall in demand for its products. The machine's carrying amount is $480,000. A dealer would pay $400,000 for it, and removing and selling it would cost $15,000. Larch's directors estimate that the present value of the cash flows from continuing to use the machine is $430,000. What impairment loss should Larch recognise?",
      options: ["$95,000", "$80,000", "$50,000", "$65,000"],
      answer: 2,
      wrong: { 0: "This compares the carrying amount with fair value less costs of disposal ($385,000), the lower of the two measures; recoverable amount is the higher.", 1: "This uses fair value without deducting the costs of disposal, and ignores value in use.", 3: "This adds the costs of disposal to fair value instead of deducting them." },
      why: "Recoverable amount is the higher of fair value less costs of disposal ($385,000) and value in use ($430,000), so $430,000. The impairment loss is $480,000 - $430,000 = $50,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-15", o: "b3c", type: "num", marks: 2, diff: 3,
      stem: "Marlow Co's bottling plant is a cash-generating unit. At 31 December 20X7 its assets are carried at: goodwill $200,000, property, plant and equipment $600,000, a patent $150,000 and receivables $50,000, which are stated at their recoverable amount. After a key customer left, the unit's recoverable amount is estimated at $700,000, and no single asset has a recoverable amount of its own. What is the carrying amount of the property, plant and equipment after the impairment loss is allocated? Give your answer in $'000.",
      answer: { value: 520, dp: 0, unit: "$'000" },
      steps: [
        "Carrying amount of the unit = $200,000 + $600,000 + $150,000 + $50,000 = $1,000,000.",
        "Impairment loss = $1,000,000 - $700,000 = $300,000.",
        "Goodwill is written off first: $200,000, leaving $100,000.",
        "The rest goes to the other assets in scope pro rata (receivables are already at recoverable amount): PPE $100,000 x 600/750 = $80,000; patent $20,000.",
        "PPE = $600,000 - $80,000 = $520,000, or 520 in $'000."
      ],
      why: "IAS 36 allocates a unit's impairment loss first to goodwill, then to the other assets pro rata to their carrying amounts; an asset already at its recoverable amount, such as receivables, is not written down.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b3-01", area: "b", o: ["b3a", "b3b", "b3c", "b3d"],
      scenario: "Corvale Co makes soft drinks. At 31 December 20X5 it reviews its Lakeside bottling plant, a cash-generating unit held under the cost model. During the year a rival opened a larger plant nearby and cut its prices, and a flood destroyed a filling line, now worth nothing. The unit could be sold for $1,500,000 with costs of disposal of $40,000; its value in use is $1,500,000. Inventory is carried at cost, below its net realisable value. Separately, a labelling machine elsewhere cost $480,000 on 1 January 20X1 (life 8 years, nil residual value). At 31 December 20X2 it was written down from $360,000 to $270,000, its remaining life unchanged. Its recoverable amount at 31 December 20X5 is $200,000.",
      table: { caption: "Lakeside unit at 31 December 20X5, before any impairment", head: ["Asset", "Carrying amount $'000"], rows: [["Goodwill", "200"], ["Building", "1,000"], ["Plant (including the destroyed filling line of 100)", "700"], ["Inventory", "140"], ["Total", "2,040"]] },
      items: [
        {
          id: "mtq-b3-01-1", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of the following events in Corvale's year are indications that its assets may be impaired?",
          options: ["The rival's new plant and price cuts", "Corvale paid a higher dividend than last year", "The flood that destroyed the filling line", "Corvale's inventory turnover improved", "Market interest rates fell during the year"],
          answer: [0, 2],
          wrong: { 1: "A dividend says nothing about the value of the assets.", 3: "Faster inventory turnover is a sign of better, not worse, performance.", 4: "Falling rates lower the discount rate and raise value in use: not a sign of impairment." },
          why: "An adverse change in the market is an external indication; physical damage is an internal indication.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the impairment loss on the Lakeside unit? Give your answer in $'000.",
          answer: { value: 540, dp: 0, unit: "$'000" },
          steps: [
            "Fair value less costs of disposal = 1,500 - 40 = 1,460.",
            "Value in use = 1,500.",
            "Recoverable amount = the higher = 1,500.",
            "Impairment loss = 2,040 - 1,500 = 540."
          ],
          why: "A unit's loss is its carrying amount less its recoverable amount, the higher of fair value less costs of disposal and value in use.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-3", type: "mc", marks: 2, diff: 3,
          stem: "The impairment loss on the Lakeside unit is $540,000. What is the carrying amount of the building after the loss is allocated?",
          options: ["$800,000", "$725,000", "$850,000", "$760,000"],
          answer: 2,
          wrong: { 0: "This skips the destroyed filling line and shares the loss after goodwill over all the building and plant.", 1: "This writes off the filling line but then shares the rest over the building and plant without reducing goodwill first.", 3: "This charges the whole loss left after goodwill and the filling line to the building alone." },
          why: "Loss 540: filling line 100, goodwill 200, leaving 240 for the building (1,000) and the rest of the plant (600). Building's share = 240 x 1,000/1,600 = 150, so it falls to 850.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are these statements about Corvale's impairment of the Lakeside unit true or false?",
          rows: ["The unit's goodwill must be tested every year, even without these events", "The inventory is written down as part of the unit's loss", "The loss is charged to profit or loss", "The destroyed filling line is written off before goodwill is reduced"],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "Goodwill is tested annually. Inventory is already at the lower of cost and NRV, so it is not reduced. Under the cost model the loss is an expense. An obviously impaired asset is written down first.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-5", type: "mc", marks: 2, diff: 3,
          stem: "What reversal of impairment is recognised on the labelling machine at 31 December 20X5?",
          options: ["$65,000", "$45,000", "$90,000", "Nil, as reversals under the cost model are not allowed"],
          answer: 1,
          wrong: { 0: "This raises the machine to its recoverable amount of $200,000 and ignores the cap.", 2: "This reverses the whole original loss, ignoring the depreciation since.", 3: "Reversals are allowed for assets other than goodwill and are credited to profit or loss." },
          why: "After the loss, depreciation is $270,000 / 6 = $45,000 a year, so the carrying amount is $270,000 - 3 x $45,000 = $135,000. Without the loss it would be $480,000 - 5 x $60,000 = $180,000. Reversal = $180,000 - $135,000 = $45,000.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
