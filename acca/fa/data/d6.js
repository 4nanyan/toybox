// ACCA FA part D6: Intangible assets and amortisation. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d6 = {
  lessons: {
    d6a: {
      cap: "Intangible assets",
      tldr: "An intangible asset is identifiable and non-monetary with no physical substance: patents, licences, brands bought, development costs.",
      icon: "layers",
      points: [
        { h: "Tangible or intangible", t: "Both are non-current assets used over more than one period. **Tangible** assets (property, plant and equipment) have physical substance; **intangible** assets do not: their value lies in rights or knowledge." },
        { h: "The definition", t: "IAS 38: an intangible asset is an **identifiable non-monetary asset without physical substance**. Like any asset, the business must **control** it and expect **future economic benefits** from it." },
        { h: "Identifiable", t: "An item is identifiable if it is **separable** (could be sold, licensed or rented on its own) **or** arises from **contractual or legal rights**, whether or not those rights can be separated." },
        { h: "Main kinds", t: "**Patents**, **trademarks** and **copyrights** bought, **licences** and **franchises**, application **software**, capitalised **development costs** and **purchased goodwill** (paid when a business is bought, above the fair value of its net assets)." },
        { h: "Never recognised", t: "**Internally generated goodwill**, and brands, mastheads, publishing titles and customer lists built up inside the business, are never recognised: their cost cannot be told apart from the cost of running the business." },
        { h: "Spending that is an expense", t: "Advertising, staff training, start-up costs and research are **expensed** as incurred. Skilled staff are not an asset either: the business cannot control them, as they may leave." },
        { h: "Software", t: "An operating system the machine cannot run without is part of the machine's cost in **property, plant and equipment**. Separate application software bought or licensed is an **intangible asset**." },
        { h: "In the statements", t: "Intangible assets are recognised at **cost** and shown under **non-current assets**, separately from property, plant and equipment, at cost less accumulated amortisation." }
      ],
      visual: {
        kind: "compare", title: "Tangible and intangible non-current assets",
        cols: ["Tangible", "Intangible"],
        rows: [
          { h: "Physical substance", cells: ["Yes", "No"] },
          { h: "Examples", cells: ["Buildings, machinery, vehicles", "Patents, licences, development costs, goodwill"] },
          { h: "Standard", cells: ["IAS 16", "IAS 38 (goodwill: IFRS 3)"] },
          { h: "Cost spread by", cells: ["Depreciation", "Amortisation"] },
          { h: "Shown under", cells: ["Non-current assets", "Non-current assets, as a separate line"] }
        ]
      },
      terms: [
        { t: "Intangible asset", d: "An identifiable non-monetary asset without physical substance." },
        { t: "Identifiable", d: "Separable from the business, or arising from contractual or legal rights." },
        { t: "Non-monetary asset", d: "An asset that is not money held or a right to receive a fixed or determinable amount of money." },
        { t: "Purchased goodwill", d: "The amount paid for a business above the fair value of its separable net assets." },
        { t: "Internally generated goodwill", d: "Goodwill a business builds up itself; it is never recognised as an asset." },
        { t: "Franchise", d: "A right, bought under contract, to run a business using another's name and methods." }
      ],
      example: {
        scenario: "Pembury Foods lists five items at its year end: a recipe patent bought for $30,000; a bakery oven; a five-year franchise fee of $20,000; a brand it built up through its own advertising; and $8,000 spent training bakers.",
        steps: [
          "Patent bought: identifiable (legal right), no physical substance: intangible asset.",
          "Bakery oven: physical substance: property, plant and equipment.",
          "Franchise fee: a contractual right with no physical substance: intangible asset.",
          "Brand built up inside the business: internally generated, so never recognised.",
          "Training: the business cannot control its staff's skills, so it is an expense."
        ],
        answer: "Two intangible assets (patent $30,000, franchise $20,000), one tangible asset (the oven); the brand and the training are not assets."
      },
      traps: [
        { wrong: "A valuable home-grown brand is an intangible asset.", right: "Internally generated brands are never recognised under IAS 38." },
        { wrong: "All goodwill is recognised.", right: "Only purchased goodwill is; internally generated goodwill is not." },
        { wrong: "Identifiable means it can be sold separately.", right: "Separable, or arising from legal or contractual rights: either is enough." },
        { wrong: "All software is intangible.", right: "Software integral to a machine is part of that machine's cost." }
      ],
      check: {
        q: "Which of these is an intangible non-current asset?",
        options: ["A forklift truck", "A licence bought to use a design", "Goods held for resale"],
        answer: 1,
        why: "A licence is an identifiable right with no physical substance, used over more than one period: an intangible asset."
      }
    },
    d6b: {
      cap: "Treating R&D",
      tldr: "Research is always an expense; development is capitalised as an intangible asset once every IAS 38 condition is met, and expensed before.",
      icon: "bulb",
      points: [
        { h: "Research", t: "Original and planned investigation to gain **new scientific or technical knowledge**. At this stage no one can show that future benefits will flow, so research is **always an expense** when incurred." },
        { h: "Development", t: "Applying research findings or other knowledge to a **plan or design** for new or substantially improved products, materials or processes, **before commercial production or use** begins." },
        { h: "The conditions", t: "Development is capitalised only when the business can show all of: **P**robable future economic benefits, **I**ntention to complete, **R**esources to complete, **A**bility to use or sell, **T**echnical feasibility, **E**xpenditure measured reliably (PIRATE)." },
        { h: "Must, not may", t: "Once every condition is met, development costs **must** be capitalised as an intangible asset. Development costs incurred **before** that are an expense, and are **never reinstated** later." },
        { h: "Cannot tell them apart", t: "If the research phase cannot be distinguished from the development phase of a project, **all** its spending is treated as **research** and expensed." },
        { h: "Why capitalise", t: "The **accruals** concept: costs that will earn revenue in later years are carried forward and matched with that revenue through **amortisation**, from when commercial production or use begins." },
        { h: "If things change", t: "If a capitalised project fails a condition later (the market collapses, the project is abandoned), its **carrying amount is written off** to profit or loss." }
      ],
      visual: {
        kind: "flow", title: "Research or development?",
        steps: [
          { h: "Research phase", t: "Seeking new knowledge: expense as incurred" },
          { h: "Development phase", t: "Applying knowledge to a design before commercial production" },
          { h: "All six conditions met?", t: "Probable benefits, intention, resources, ability, feasibility, reliable measurement" },
          { h: "No: expense", t: "Charged to profit or loss; never reinstated later" },
          { h: "Yes: capitalise", t: "Intangible non-current asset, amortised once production starts" }
        ]
      },
      terms: [
        { t: "Research", d: "Original and planned investigation undertaken to gain new scientific or technical knowledge and understanding." },
        { t: "Development", d: "Applying research findings or other knowledge to a plan or design for new or improved products or processes before commercial production." },
        { t: "Capitalise", d: "Record spending as an asset in the statement of financial position instead of as an expense." },
        { t: "Technical feasibility", d: "Evidence that the project can be completed so the result is available for use or sale." },
        { t: "Commercial production", d: "The point at which the developed product or process starts to be made or used to earn revenue." }
      ],
      example: {
        scenario: "Aldwick Audio works on a noise-cancelling earpiece. Months 1-4: lab work on how sound waves cancel. Months 5-7: a prototype is built, but it is not yet clear it can work. From month 8: it is proven to work, finance is in place, a market exists and costs are tracked by project.",
        steps: [
          "Months 1-4 seek new knowledge: research, expensed.",
          "Months 5-7 apply knowledge to a design: development, but technical feasibility is not yet shown.",
          "So months 5-7 are expensed, even though they are development.",
          "From month 8 all six conditions are met: development costs are capitalised.",
          "Amortisation starts only when the earpiece goes into commercial production."
        ],
        answer: "Only spending from month 8 becomes an intangible asset; everything before it is an expense and stays one."
      },
      traps: [
        { wrong: "Research may be capitalised if the project looks promising.", right: "Research is always expensed, however promising." },
        { wrong: "Capitalising development is a choice.", right: "When every condition is met, capitalisation is required." },
        { wrong: "Costs expensed earlier are added back once the conditions are met.", right: "Only costs from the date all conditions are met are capitalised." },
        { wrong: "Mixed research and development is treated as development.", right: "If the phases cannot be told apart, all of it is research." }
      ],
      check: {
        q: "How is research expenditure treated under IAS 38?",
        options: ["Capitalised and amortised", "Expensed when incurred", "Capitalised once a product is sold"],
        answer: 1,
        why: "Research cannot show probable future benefits when it is incurred, so it is always charged to profit or loss."
      }
    },
    d6c: {
      cap: "Capitalise or expense",
      tldr: "Capitalise the directly attributable development costs from the date every condition is met; expense research and all earlier costs.",
      icon: "coins",
      points: [
        { h: "Split by date", t: "Find the date on which **all six conditions** were first met. Development costs **from that date** are capitalised; research costs and development costs **before** it are expenses." },
        { h: "Time-apportion", t: "If costs accrue evenly, split them by **months**: a project costing $4,000 a month whose conditions were met on 1 June capitalises June to December only." },
        { h: "What cost includes", t: "Directly attributable costs: **materials and services** used, **pay of staff working on the project**, **fees to register a legal right** such as a patent, and amortisation of licences used to create it." },
        { h: "What it leaves out", t: "**Selling, administration and general overheads**, **training staff** to use the result, and **losses** made while production gets going are expenses, not part of the asset." },
        { h: "The journals", t: "Capitalised: **Dr Development costs (intangible asset), Cr Bank or Payables**. Expensed: **Dr Research and development expense, Cr Bank or Payables**." },
        { h: "Correcting a misposting", t: "Qualifying costs posted to the expense account are moved with **Dr Development costs, Cr R&D expense**: profit rises and assets rise by the same amount." },
        { h: "Projects at the year end", t: "Closing development costs = opening balance + costs capitalised this year - write-offs of failed projects - amortisation of projects in production." }
      ],
      visual: {
        kind: "flow", title: "One project, one year",
        steps: [
          { h: "Research phase", t: "Expense" },
          { h: "Development, conditions not all met", t: "Expense; never reinstated" },
          { h: "Date all six met", t: "The cut-off for capitalising" },
          { h: "Development after that date", t: "Directly attributable costs: Dr Development costs" },
          { h: "Commercial production", t: "Capitalising stops; amortisation starts" }
        ]
      },
      terms: [
        { t: "Directly attributable cost", d: "A cost needed to create and prepare the asset, such as its materials and the pay of staff working on it." },
        { t: "Development costs account", d: "The intangible non-current asset account holding capitalised development spending." },
        { t: "Research and development expense", d: "The expense account charged with research and with development that does not qualify." },
        { t: "Write-off", d: "Removing an asset's carrying amount and charging it to profit or loss when it no longer gives benefits." }
      ],
      example: {
        scenario: "Corran Medical's year ends 31 December. It spent $14,000 on research and $5,000 a month on developing a new splint all year. All six conditions were met on 1 August. Of the development costs after 1 August, $3,000 was a share of head-office administration.",
        steps: [
          "Research: $14,000, an expense.",
          "Development before 1 August: 7 months x $5,000 = $35,000, an expense.",
          "Development from 1 August: 5 months x $5,000 = $25,000.",
          "Less the administration share, which is never capitalised: $25,000 - $3,000 = $22,000.",
          "Capitalised: Dr Development costs $22,000, Cr Bank $22,000.",
          "Expensed: $14,000 + $35,000 + $3,000 = $52,000 to profit or loss."
        ],
        answer: "$22,000 becomes an intangible asset; $52,000 is charged to profit or loss."
      },
      traps: [
        { wrong: "Capitalise the whole year once the conditions are met.", right: "Only costs from the date they were met." },
        { wrong: "Overheads spent on the project are part of its cost.", right: "General administration and selling overheads are expenses." },
        { wrong: "Training staff for the new process is development.", right: "Training is always an expense." },
        { wrong: "A failed project stays as an asset until fully amortised.", right: "Its carrying amount is written off at once." }
      ],
      check: {
        q: "A project's conditions are all met on 1 October; it costs $2,000 a month and the year ends 31 December. How much is capitalised this year?",
        options: ["$6,000", "$18,000", "$24,000"],
        answer: 0,
        why: "Only October to December qualify: 3 x $2,000 = $6,000. The nine earlier months are expenses."
      }
    },
    d6d: {
      cap: "Amortisation",
      tldr: "Spread an intangible's cost over its useful life from when it is in use: Dr Amortisation expense, Cr Accumulated amortisation.",
      icon: "cycle",
      points: [
        { h: "Why amortise", t: "An intangible with a **finite useful life** gives benefits over several years. The **accruals** concept spreads its cost over those years, matching cost with the revenue it helps earn. It is not a valuation." },
        { h: "How", t: "Annual charge = (cost - residual value) ÷ useful life. Residual value is normally **nil**. **Straight line** is used unless another pattern (such as units sold) better reflects how benefits are used." },
        { h: "When it starts", t: "From when the asset is **available for use**. For development costs, that is when **commercial production** or use begins, not when costs were first capitalised. Part years are **time-apportioned**." },
        { h: "Useful life", t: "The period the business expects to benefit, which may be **shorter** than a legal life: a 20-year patent on a product expected to sell for 8 years is amortised over 8 years." },
        { h: "Not amortised", t: "**Purchased goodwill** and intangibles with an **indefinite useful life** are not amortised; they are tested for impairment every year. Development not yet in production is not amortised yet." },
        { h: "The journal", t: "**Dr Amortisation expense** (profit or loss), **Cr Accumulated amortisation** (deducted from cost under non-current assets). Carrying amount = cost - accumulated amortisation." },
        { h: "Changing estimates", t: "Useful life is reviewed at least every year end. If it changes, the **carrying amount** is spread over the **remaining** life from then on; earlier years are not changed." }
      ],
      visual: {
        kind: "compare", title: "Which intangibles are amortised",
        cols: ["Amortised?", "Treatment"],
        rows: [
          { h: "Patent, licence, franchise", cells: ["Yes", "Over the shorter of legal and useful life"] },
          { h: "Development in production", cells: ["Yes", "From the start of commercial production"] },
          { h: "Development not yet launched", cells: ["Not yet", "Carried at cost; tested for impairment"] },
          { h: "Purchased goodwill", cells: ["No", "Tested for impairment each year"] },
          { h: "Indefinite useful life", cells: ["No", "Tested for impairment each year"] }
        ]
      },
      terms: [
        { t: "Amortisation", d: "The systematic allocation of an intangible asset's cost, less residual value, over its useful life." },
        { t: "Useful life", d: "The period over which the business expects to use the asset and gain its benefits." },
        { t: "Accumulated amortisation", d: "The total amortisation charged on an asset so far, deducted from its cost." },
        { t: "Carrying amount", d: "Cost less accumulated amortisation (and any impairment), as shown in the statement of financial position." },
        { t: "Impairment test", d: "A check that an asset's carrying amount is not more than it can recover." }
      ],
      example: {
        scenario: "Dunmore Instruments has capitalised $180,000 of development costs on a sensor. Commercial production starts on 1 April 20X5 and the sensor is expected to sell for 5 years. The year ends 31 December.",
        steps: [
          "Annual amortisation = $180,000 ÷ 5 = $36,000.",
          "20X5 is a part year from 1 April: 9 months.",
          "Charge for 20X5 = $36,000 x 9/12 = $27,000.",
          "Journal: Dr Amortisation expense $27,000, Cr Accumulated amortisation $27,000.",
          "Carrying amount at 31 December 20X5 = $180,000 - $27,000 = $153,000.",
          "Charge for 20X6 (a full year) = $36,000; carrying amount then $117,000."
        ],
        answer: "Amortisation is $27,000 in 20X5 and $36,000 a year after; the sensor's carrying amount is $153,000 at the end of 20X5."
      },
      traps: [
        { wrong: "Amortisation starts when development is capitalised.", right: "It starts when commercial production or use begins." },
        { wrong: "Purchased goodwill is amortised over its life.", right: "Under IFRS it is not amortised; it is tested for impairment each year." },
        { wrong: "Use the legal life of a patent.", right: "Use the useful life if shorter." },
        { wrong: "A change of useful life is applied to past years.", right: "The remaining carrying amount is spread over the new remaining life." }
      ],
      check: {
        q: "A licence costing $40,000 with a useful life of 4 years and nil residual value is used for a full year. What is that year's amortisation?",
        options: ["$4,000", "$10,000", "$40,000"],
        answer: 1,
        why: "Straight-line amortisation: $40,000 ÷ 4 years = $10,000 a year."
      }
    }
  },
  questions: [
    // d6a: tangible and intangible assets, kinds of intangible
    {
      id: "d6a-01", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an intangible non-current asset of Harrowgate Printers?",
      options: ["A delivery van used for deliveries", "Boxes of software discs held for resale", "A patent bought from an inventor", "An amount owed by a credit customer"],
      answer: 2,
      wrong: { 0: "A van has physical substance: it is property, plant and equipment.", 1: "Goods held for resale are inventory, a current asset, whatever they contain.", 3: "A receivable is a monetary current asset, not an intangible asset." },
      why: "A patent bought is an identifiable legal right with no physical substance, used over more than one period: an intangible non-current asset under IAS 38.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-02", o: "d6a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are part of the IAS 38 definition of an intangible asset?",
      options: ["It is identifiable", "It is monetary", "It has an active market", "It has no physical substance", "It was generated internally"],
      answer: [0, 3],
      wrong: { 1: "An intangible asset is non-monetary; money and amounts receivable are financial assets.", 2: "An active market matters only for revaluation; most intangibles have none.", 4: "Intangibles may be bought or generated internally; many internally generated ones are not recognised at all." },
      why: "IAS 38 defines an intangible asset as an identifiable non-monetary asset without physical substance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-03", o: "d6a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about goodwill and other intangibles true or false?",
      rows: [
        "Goodwill a business has built up itself is recognised as an asset.",
        "Goodwill paid for on buying another business is recognised as an asset.",
        "A trademark bought from another company can be an intangible asset.",
        "A customer list built up by a company's own sales staff is recognised as an asset."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Purchased goodwill and bought trademarks have a cost that can be measured, so they are recognised. Internally generated goodwill and customer lists cannot be costed apart from running the business, so IAS 38 forbids recognising them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-04", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "An intangible asset is an identifiable ________ asset without physical substance. Which word correctly completes this sentence?",
      options: ["current", "monetary", "financial", "non-monetary"],
      answer: 3,
      wrong: { 0: "Intangible assets are used over more than one period, so they are non-current.", 1: "Monetary assets are money or rights to fixed amounts of money, such as receivables.", 2: "Financial assets such as shares and loans are covered by other standards, not IAS 38." },
      why: "IAS 38 defines an intangible asset as an identifiable non-monetary asset without physical substance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-05", o: "d6a", type: "match", marks: 2, diff: 2,
      stem: "How should Ostler Radio classify each of these items at its year end?",
      rows: ["A five-year licence to broadcast on a radio frequency", "Transmitters at its broadcasting station", "Spare parts held for sale to other stations", "Copyright in a jingle bought from its composer"],
      cols: ["Tangible non-current asset", "Intangible non-current asset", "Current asset"],
      answer: [1, 0, 2, 1],
      why: "The licence and the copyright are legal rights without physical substance used over several years: intangible. Transmitters are physical equipment: tangible. Goods held for sale are inventory: current.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-06", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT recognised as an intangible asset under IAS 38?",
      options: ["A licence bought to use accounting software", "A brand name built up by the company itself", "A patent bought for cash", "Development costs meeting every condition"],
      answer: 1,
      wrong: { 0: "A bought software licence is a legal right with a measurable cost: an intangible asset.", 2: "A bought patent is identifiable and has a cost: an intangible asset.", 3: "Development costs that meet all six conditions must be capitalised as an intangible asset." },
      why: "Internally generated brands cannot be costed apart from the cost of developing the business as a whole, so IAS 38 forbids recognising them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-07", o: "d6a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about when an asset is identifiable. 1: An asset is identifiable if it could be sold, licensed or rented separately from the business. 2: An asset arising from a legal right is identifiable only if the right can be separated from the business. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: a contractual or legal right makes an asset identifiable even if it cannot be separated.", 2: "Statement 2 is false: separability is not needed when the asset arises from legal rights.", 3: "Statement 1 is true: separability is one of the two ways an asset is identifiable." },
      why: "IAS 38 treats an asset as identifiable if it is separable or if it arises from contractual or legal rights, whether or not those rights are separable. So statement 1 is true and statement 2 is false.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-08", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Petra owns Vellacourt Media. This year she spent $40,000 on advertising, which she believes has made the business's name far better known. She wants to show the $40,000 as an intangible asset because the benefit will last for years. How should the $40,000 be treated?",
      options: ["As an intangible asset of $40,000, amortised", "As an expense in profit or loss for the year", "As an intangible asset at the brand's value", "As a prepayment in current assets"],
      answer: 1,
      wrong: { 0: "Advertising builds internally generated goodwill and brands, which IAS 38 forbids recognising.", 2: "A home-grown brand is never recognised, at cost or at any valuation.", 3: "The advertising has already appeared; a prepayment is only for services not yet received." },
      why: "IAS 38 requires advertising to be expensed when incurred: its cost cannot be told apart from the cost of developing the business as a whole.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-09", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Kestle Engineering buys a cutting machine. The price includes the operating software without which the machine cannot run. How is the software accounted for?",
      options: ["As a separate intangible asset", "As an expense when the machine is first used", "As part of the machine's cost in property, plant and equipment", "As inventory until the machine is installed"],
      answer: 2,
      wrong: { 0: "Software integral to a machine is not separated from it.", 1: "The software is used for the machine's whole life, so it is capitalised, not expensed.", 3: "The machine is held for use, not for sale, so neither it nor its software is inventory." },
      why: "Software that is an integral part of the related hardware is treated as part of that item of property, plant and equipment; only separate software is an intangible asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-10", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Lanyon Ltd buys a sole trader's catering business for $250,000. The fair value of the separable net assets it takes over is $210,000. What amount of goodwill does Lanyon recognise?",
      options: ["$210,000", "$40,000", "$250,000", "$460,000"],
      answer: 1,
      wrong: { 0: "$210,000 is the fair value of the net assets bought, not the goodwill.", 2: "$250,000 is the price paid; part of it buys the separable net assets.", 3: "$460,000 adds the price and the net assets instead of taking one from the other." },
      why: "Purchased goodwill = price paid - fair value of the separable net assets acquired = $250,000 - $210,000 = $40,000, recognised as an intangible non-current asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-11", o: "d6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would Brightwater Ltd show as intangible non-current assets?",
      options: ["A ten-year franchise to run a coffee shop", "A loan made to one of its suppliers", "Shares held in another company", "A delivery lorry", "A three-year licence to use design software"],
      answer: [0, 4],
      wrong: { 1: "A loan made is a monetary asset: a right to receive a fixed amount of money.", 2: "Shares held are a financial asset, outside IAS 38.", 3: "A lorry has physical substance: property, plant and equipment." },
      why: "The franchise and the software licence are contractual rights without physical substance, used over more than one year: intangible non-current assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-12", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Why is internally generated goodwill not recognised as an asset?",
      options: ["Its cost cannot be told apart from the cost of running the business", "It never gives any future economic benefits", "It is a liability owed to the owners", "Prudence forbids recognising any intangible asset"],
      answer: 0,
      wrong: { 1: "Goodwill does give benefits; the problem is measuring a cost for it.", 2: "Goodwill is not an obligation to anyone; it is not a liability.", 3: "Many intangibles, such as bought patents, are recognised; prudence does not ban them." },
      why: "Internally generated goodwill is not an identifiable resource with a cost that can be measured reliably, so IAS 38 forbids recognising it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-13", o: "d6a", type: "match", marks: 2, diff: 2,
      stem: "For each item of spending by Calder Optics, should it be recognised as an intangible asset or charged as an expense?",
      rows: ["Price paid for a patent bought from a rival", "Cost of training staff to use new equipment", "Costs of a customer list compiled by its own staff", "Fee paid for a five-year operating licence"],
      cols: ["Intangible asset", "Expense"],
      answer: [0, 1, 1, 0],
      why: "Bought patents and licences are identifiable rights with a measurable cost. Training cannot be recognised because staff skills are not controlled, and internally built customer lists are specifically excluded by IAS 38.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-14", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Thornbury Analytics employs a team of highly skilled data scientists who bring in most of its fees. Why are these skills not recognised as an intangible asset?",
      options: ["Skills have physical substance", "The skills give no future benefits", "Staff are shown under liabilities", "The company does not control them"],
      answer: 3,
      wrong: { 0: "Skills have no physical substance; that is not the reason they are excluded.", 1: "The skills clearly earn fees; the problem is control.", 2: "Staff are not liabilities; wages owed are, but skills are neither." },
      why: "An asset must be controlled by the business. Staff can leave and take their skills with them, so the business does not control the benefits.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-15", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "Non-current assets with physical substance are ________; non-current assets with no physical substance, such as patents, are ________. Which words correctly complete this sentence?",
      options: ["intangible assets; property, plant and equipment", "property, plant and equipment; intangible assets", "current assets; intangible assets", "property, plant and equipment; financial assets"],
      answer: 1,
      wrong: { 0: "The two are swapped: physical items are tangible.", 2: "Non-current assets are used over more than one period, so they are not current assets.", 3: "Patents are not financial assets; they are intangible assets under IAS 38." },
      why: "Tangible non-current assets (with physical substance) are property, plant and equipment under IAS 16; those without physical substance are intangible assets under IAS 38.",
      rev: ["solve", "fact"]
    },

    // d6b: research and development under IAS 38
    {
      id: "d6b-01", o: "d6b", type: "match", marks: 2, diff: 2,
      stem: "Is each of these activities at Sennen Materials research or development?",
      rows: [
        "Testing whether a newly found alloy carries heat better than copper",
        "Building and testing a pre-production prototype of a new kettle",
        "Searching for possible uses for a new chemical compound",
        "Designing the moulds for a new product before production starts"
      ],
      cols: ["Research", "Development"],
      answer: [0, 1, 0, 1],
      why: "Seeking new knowledge or possible uses of a discovery is research. Applying knowledge to a specific design, prototype or tooling before commercial production is development.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-02", o: "d6b", type: "mc", marks: 2, diff: 1,
      stem: "How does IAS 38 require research expenditure to be treated?",
      options: ["Capitalise it and amortise it over five years", "Capitalise it if the research succeeds", "Charge it as an expense when incurred", "Carry it forward until the project ends"],
      answer: 2,
      wrong: { 0: "Research is never capitalised, so there is nothing to amortise.", 1: "Even successful research is expensed; only qualifying development is capitalised.", 3: "Carrying research forward would make it an asset, which IAS 38 forbids." },
      why: "At the research stage no business can show that future economic benefits will flow, so research is always expensed as incurred.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-03", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are conditions IAS 38 sets for capitalising development expenditure?",
      options: ["The project can be finished within twelve months", "Completing the project is technically feasible", "A patent has been granted for the product", "Adequate technical and financial resources are available to complete it", "The product has already been sold at a profit"],
      answer: [1, 3],
      wrong: { 0: "IAS 38 sets no time limit for completing a project.", 2: "A patent is not required; the conditions concern benefits, intention, resources, ability, feasibility and measurement.", 4: "Development is capitalised before sales begin; past profits are not a condition." },
      why: "The six conditions are probable future benefits, intention to complete, adequate resources, ability to use or sell, technical feasibility and reliable measurement of the costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-04", o: "d6b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about research and development true or false?",
      rows: [
        "Development costs that meet every condition must be capitalised.",
        "A company may expense qualifying development costs to be prudent.",
        "Development costs expensed in an earlier year are reinstated once the conditions are met.",
        "Research costs are never capitalised."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "IAS 38 makes capitalisation of qualifying development compulsory, so there is no choice to expense it. Costs expensed before the conditions were met stay expensed, and research is always an expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-05", o: "d6b", type: "mc", marks: 2, diff: 1,
      stem: "Research is original and planned investigation undertaken to gain new ________. Which words correctly complete this sentence?",
      options: ["products ready for sale", "customers in new markets", "scientific or technical knowledge", "designs for commercial production"],
      answer: 2,
      wrong: { 0: "Products ready for sale come after development, not research.", 1: "Finding new customers is marketing, not research.", 3: "Applying knowledge to designs before production is development." },
      why: "IAS 38 describes research as original, planned investigation to gain new scientific or technical knowledge and understanding.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-06", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements. 1: When the research phase of a project cannot be told apart from its development phase, all of its costs are treated as development. 2: Capitalised development costs are amortised from when commercial production or use begins. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: such costs are all treated as research.", 2: "Statement 1 is false: mixed costs are expensed as research.", 3: "Statement 2 is true: amortisation starts when the asset is available for use." },
      why: "IAS 38 treats all costs as research when the phases cannot be distinguished, so statement 1 is false. Development costs are amortised from when commercial production or use begins, so statement 2 is true.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-07", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Dmitri, finance director of Holloway Optics, reviews a lens project. It is technically feasible, finance is in place, the company means to finish it and its costs are tracked closely. But new market research shows that almost no one would buy the lens. How should this year's development spending be treated?",
      options: ["Capitalised, as five of the six conditions are met", "Expensed, as future economic benefits are not probable", "Capitalised and written off when sales fail", "Expensed, as development is never capitalised"],
      answer: 1,
      wrong: { 0: "All six conditions must be met; one failing is enough to stop capitalisation.", 2: "Costs are capitalised only when every condition is met at the time; here one already fails.", 3: "Development is capitalised when all conditions are met; it is not always an expense." },
      why: "Without a market, the business cannot show probable future economic benefits, so the development costs are expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-08", o: "d6b", type: "mc", marks: 2, diff: 1,
      stem: "Why does IAS 38 require all research costs to be expensed?",
      options: ["Research costs are usually small", "Tax rules do not allow research to be capitalised", "Research cannot show that future benefits are probable", "Research is paid in cash, not on credit"],
      answer: 2,
      wrong: { 0: "Research can be very large; size is not the reason.", 1: "IFRS treatment does not depend on tax rules.", 3: "How a cost is paid does not decide whether it is an asset." },
      why: "An asset must be expected to give future economic benefits. At the research stage no business can show that benefits are probable, so research is an expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-09", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the conditions for capitalising development costs under IAS 38?",
      options: ["The intention to complete the asset and use or sell it", "Approval of the project by shareholders in a general meeting", "The ability to measure the costs reliably", "A market for the output, or usefulness if used internally"],
      answer: 1,
      wrong: { 0: "Intention to complete and use or sell is one of the six conditions.", 2: "Reliable measurement of the expenditure is one of the six conditions.", 3: "Probable future benefits are shown by a market or by usefulness inside the business." },
      why: "Shareholder approval plays no part. The conditions are probable benefits, intention, resources, ability to use or sell, technical feasibility and reliable measurement.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-10", o: "d6b", type: "mc", marks: 2, diff: 1,
      stem: "Capitalising qualifying development costs applies the ________ concept, matching the costs with the revenue they help to earn in later years. Which word correctly completes this sentence?",
      options: ["going concern", "accruals", "consistency", "business entity"],
      answer: 1,
      wrong: { 0: "Going concern assumes the business will continue; it is not about matching costs with revenue.", 2: "Consistency means using the same policies each year; it does not explain carrying costs forward.", 3: "The business entity concept separates the business from its owner." },
      why: "The accruals concept matches costs with the revenue they earn, so qualifying development costs are carried forward and amortised over the years of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-11", o: "d6b", type: "match", marks: 2, diff: 2,
      stem: "In which financial statement does each of these items of Rushmere Pharma appear?",
      rows: ["Research costs incurred in the year", "Development costs that meet every condition", "Development costs incurred before the conditions were met", "The year's amortisation expense on development costs"],
      cols: ["Statement of profit or loss", "Statement of financial position"],
      answer: [0, 1, 0, 0],
      why: "Research, non-qualifying development and amortisation are expenses in profit or loss. Qualifying development costs are an intangible non-current asset in the statement of financial position.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-12", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Tarrant Foods abandons a recipe project whose development costs had been capitalised, because a competitor has launched a cheaper product. What happens to the capitalised costs?",
      options: ["They stay as an asset and are amortised", "They are moved to research costs and kept", "Past amortisation on them is reversed", "Their carrying amount is written off to profit or loss"],
      answer: 3,
      wrong: { 0: "An abandoned project gives no future benefits, so it cannot stay an asset.", 1: "Research costs are never assets, so moving them there changes nothing useful.", 2: "There is nothing to reverse; the remaining amount is written off." },
      why: "Once a project no longer meets the conditions, the asset gives no future benefits, so its carrying amount is charged to profit or loss at once.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-13", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are development activities, as opposed to research?",
      options: ["Building a pilot plant too small for commercial production", "Laboratory work to learn why a polymer breaks down", "Designing and testing a pre-production model of a scooter", "Advertising a product before its launch", "Routine quality checks on goods already in production"],
      answer: [0, 2],
      wrong: { 1: "Seeking to understand why something happens is gaining new knowledge: research.", 3: "Advertising is a selling cost, neither research nor development.", 4: "Checks on goods in commercial production come after development ends." },
      why: "A pilot plant and a pre-production model apply knowledge to a specific design before commercial production: development.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-14", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Eastfield Diagnostics cannot separate the costs of its new test kit project from the costs of its other laboratory work. Which condition for capitalisation does the project fail?",
      options: ["Technical feasibility", "Reliable measurement of the expenditure", "Intention to complete", "Adequate resources"],
      answer: 1,
      wrong: { 0: "Nothing suggests the kit cannot be made to work.", 2: "Nothing suggests the company does not mean to finish the kit.", 3: "Nothing suggests a lack of finance or skills." },
      why: "If the project's costs cannot be separated from other costs, the expenditure attributable to it cannot be measured reliably, so it is expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-15", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "Lindqvist Robotics has a project that is technically feasible. It intends to finish and sell the product, a market exists and the costs are tracked by project. It has run out of money to finish it, and no lender will help. How should its development costs be treated?",
      options: ["Capitalise them: five of the six conditions are met", "Capitalise them and disclose the funding gap", "Expense them: resources to complete are lacking", "Expense them: development is never capitalised"],
      answer: 2,
      wrong: { 0: "Every one of the six conditions must be met; one failing is enough.", 1: "Disclosure cannot make up for a failed condition.", 3: "Development that meets every condition must be capitalised; here one fails." },
      why: "IAS 38 requires adequate technical, financial and other resources to complete the project. Without finance this condition fails, so the costs are expensed.",
      rev: ["solve", "fact"]
    },

    // d6c: how much development is capitalised, and the entries
    {
      id: "d6c-01", o: "d6c", type: "num", marks: 2, diff: 1,
      stem: "Marlowe Ceramics' year ended 31 December 20X5. It met every IAS 38 condition for its glaze project on 1 April 20X5. Its costs are given below. How much should be capitalised as development costs for 20X5? Give your answer to the nearest $.",
      table: { caption: "Marlowe Ceramics: costs for 20X5", head: ["Cost", "$"], rows: [["Research into new clay materials", "30,000"], ["Glaze project, 1 January to 31 March", "24,000"], ["Glaze project, 1 April to 31 December", "81,000"]] },
      answer: { value: 81000, dp: 0, unit: "$" },
      steps: [
        "Research is always an expense: $30,000 is not capitalised.",
        "Development before 1 April, when the conditions were not all met, is an expense: $24,000.",
        "Development from 1 April, when all conditions were met, is capitalised: $81,000."
      ],
      why: "Only development costs incurred from the date every condition is met are capitalised; research and earlier development are expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-02", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Ferncastle Ltd's year ended 30 June 20X6. It spent $18,000 on research and $9,000 a month on developing a new pump all year. Every IAS 38 condition was met on 1 March 20X6. What is the total charged to profit or loss for research and development for the year?",
      options: ["$72,000", "$90,000", "$54,000", "$126,000"],
      answer: 1,
      wrong: { 0: "$72,000 is the eight months of development before 1 March, but leaves out the $18,000 of research.", 2: "$54,000 swaps the periods: it expenses the four qualifying months ($36,000) plus research.", 3: "$126,000 expenses everything, including the four months that must be capitalised." },
      why: "July to February is 8 months before the conditions were met: 8 x $9,000 = $72,000, plus research $18,000 = $90,000. March to June (4 x $9,000 = $36,000) is capitalised.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-03", o: "d6c", type: "num", marks: 2, diff: 2,
      stem: "Every IAS 38 condition was met for Brack Instruments' sensor project before any of the costs below were incurred. How much should be capitalised as development costs? Give your answer to the nearest $.",
      table: { caption: "Brack Instruments: sensor project costs", head: ["Cost", "$"], rows: [["Materials used in prototypes", "14,000"], ["Salaries of engineers working on the project", "46,000"], ["Share of general administration overheads", "8,000"], ["Training sales staff for the launch", "5,000"], ["Legal fees to register a patent on the sensor", "3,000"]] },
      answer: { value: 63000, dp: 0, unit: "$" },
      steps: [
        "Directly attributable costs are capitalised: materials $14,000, engineers' salaries $46,000, patent registration fees $3,000.",
        "General administration overheads and staff training are expenses.",
        "Capitalised = $14,000 + $46,000 + $3,000 = $63,000."
      ],
      why: "IAS 38 capitalises the directly attributable costs of creating the asset (materials, staff working on it, fees to register legal rights) and excludes general overheads and training.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-04", o: "d6c", type: "mc", marks: 2, diff: 1,
      stem: "Pellow Games paid $45,000 by bank transfer for development work on a new game, after every IAS 38 condition had been met. Which journal records this?",
      options: ["Dr Research and development expense $45,000, Cr Bank $45,000", "Dr Inventory $45,000, Cr Bank $45,000", "Dr Bank $45,000, Cr Development costs $45,000", "Dr Development costs $45,000, Cr Bank $45,000"],
      answer: 3,
      wrong: { 0: "Qualifying development is capitalised, not expensed.", 1: "The game is being developed, not held for sale; development costs are an intangible non-current asset.", 2: "Debit and credit are swapped: the asset rises and the bank balance falls." },
      why: "Qualifying development spending is capitalised as an intangible non-current asset (debit Development costs) and the payment reduces the bank balance (credit Bank).",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-05", o: "d6c", type: "match", marks: 2, diff: 1,
      stem: "Westray Chemicals pays $12,000 by bank transfer for laboratory research into a new compound. How is each account affected?",
      rows: ["Research and development expense", "Development costs (intangible asset)", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 2, 1],
      why: "Research is always an expense: Dr Research and development expense $12,000, Cr Bank $12,000. Nothing is capitalised.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-06", o: "d6c", type: "num", marks: 2, diff: 3,
      stem: "Halston Tech's development projects are below. No project is yet in commercial production. What is the balance on development costs in the statement of financial position at the year end? Give your answer to the nearest $.",
      table: { caption: "Halston Tech: development projects", head: ["Project", "Brought forward $", "Spent this year $", "Position at year end"], rows: [["Lark", "60,000", "25,000", "All conditions still met"], ["Wren", "0", "30,000", "Technical feasibility not yet shown"], ["Finch", "40,000", "10,000", "Abandoned: its market collapsed"]] },
      answer: { value: 85000, dp: 0, unit: "$" },
      steps: [
        "Lark: all conditions met, so $60,000 + $25,000 = $85,000 stays capitalised.",
        "Wren: feasibility not shown, so the $30,000 is expensed.",
        "Finch: abandoned, so its $40,000 brought forward is written off and the $10,000 is expensed.",
        "No project is in production, so there is no amortisation.",
        "Balance = $85,000."
      ],
      why: "Only projects meeting every condition stay as assets; spending that fails a condition is expensed, and an abandoned project's carrying amount is written off.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-07", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Adaeze runs Oyelaran Labs, whose year ends 31 December. Its new filter cost $6,000 a month to develop throughout the year. Every IAS 38 condition was first met on 1 September. How much is capitalised as development costs for the year?",
      options: ["$24,000", "$48,000", "$72,000", "$30,000"],
      answer: 0,
      wrong: { 1: "$48,000 is the eight months before 1 September, which are expensed.", 2: "$72,000 capitalises the whole year, including months before the conditions were met.", 3: "$30,000 counts five months, starting in August instead of September." },
      why: "Only September to December qualify: 4 x $6,000 = $24,000. The $48,000 spent earlier is an expense and is never reinstated.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-08", o: "d6c", type: "mr", marks: 2, diff: 2,
      stem: "Every IAS 38 condition has been met for a project. Which TWO of these costs may be included in the capitalised development costs?",
      options: ["Pay of the technicians working on the project", "A share of general administration overheads", "Advertising for the product's launch", "Materials used in building the prototype", "Training factory staff to make the product"],
      answer: [0, 3],
      wrong: { 1: "General administration overheads are not directly attributable, so they are expensed.", 2: "Advertising is a selling cost and is always expensed.", 4: "Training staff is an expense under IAS 38." },
      why: "Directly attributable costs, such as the pay of staff working on the project and the materials used, form the cost of the development asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-09", o: "d6c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about capitalising development costs true or false?",
      rows: [
        "Costs incurred before every condition was met are expensed, even if the project later succeeds.",
        "Costs of selling the product at its launch are added to development costs.",
        "Capitalised development costs are shown under non-current assets.",
        "The amount capitalised may include the profit the product is expected to make."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Earlier costs stay expensed, and capitalised development is an intangible non-current asset. Selling costs are expenses, and an asset is recorded at cost, never with expected profit added.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-10", o: "d6c", type: "num", marks: 2, diff: 2,
      stem: "Cresswell Power's year ended 31 March 20X6. Its battery project's costs are below. Every IAS 38 condition was met on 1 October 20X5, and the battery was not yet ready for use at the year end. What is the total charged to profit or loss for the year for these costs? Give your answer to the nearest $.",
      table: { caption: "Cresswell Power: battery project, year to 31 March 20X6", head: ["Cost", "$"], rows: [["Research into battery chemistry, April to June", "33,000"], ["Development, July to September", "27,000"], ["Development, October to March", "66,000"], ["Advertising campaign for the product's launch", "8,000"]] },
      answer: { value: 68000, dp: 0, unit: "$" },
      steps: [
        "Research: $33,000, an expense.",
        "Development before 1 October, when the conditions were not all met: $27,000, an expense.",
        "Development from 1 October: $66,000, capitalised.",
        "The launch advertising is a selling cost: $8,000, an expense.",
        "Total expense = $33,000 + $27,000 + $8,000 = $68,000."
      ],
      why: "Research, development before the conditions are met and selling costs are expensed; only qualifying development costs from 1 October are capitalised.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-11", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Dunkeld Ltd's bookkeeper posted $38,000 of development costs, all meeting every IAS 38 condition, to the research and development expense account. Which journal corrects this?",
      options: ["Dr Research and development expense $38,000, Cr Development costs $38,000", "Dr Development costs $38,000, Cr Research and development expense $38,000", "Dr Development costs $38,000, Cr Bank $38,000", "Dr Development costs $38,000, Cr Retained earnings $38,000"],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: the asset must rise and the expense fall.", 2: "The bank was already credited when the costs were paid; crediting it again records the payment twice.", 3: "The error is in this year's expense account, which must be credited, not retained earnings." },
      why: "The costs must move from the expense account to the intangible asset: debit Development costs and credit Research and development expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-12", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Hebden Audio's draft profit is $112,000. It then finds that $38,000 of development costs meeting every IAS 38 condition were charged as an expense. What is the profit after correcting this?",
      options: ["$74,000", "$112,000", "$150,000", "$188,000"],
      answer: 2,
      wrong: { 0: "$74,000 deducts the $38,000 instead of adding it back.", 1: "The correction moves the cost out of expenses, so profit does change.", 3: "$188,000 adds the $38,000 twice." },
      why: "Moving the costs from expenses to an intangible asset reduces expenses by $38,000, so profit rises: $112,000 + $38,000 = $150,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-13", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Development costs are capitalised only from the date every IAS 38 condition is first met. 2: The cost of training staff to run a newly developed process is part of the development asset. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: training is always an expense; statement 1 is true.", 2: "Statement 2 is false: training staff is not a directly attributable development cost.", 3: "Statement 1 is true: the date all conditions are met is the cut-off." },
      why: "IAS 38 capitalises development costs only from when all conditions are met, so statement 1 is true. It names staff training as an expense, so statement 2 is false.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-14", o: "d6c", type: "num", marks: 2, diff: 2,
      stem: "Quill & Hart spent $96,000 evenly over its year to 31 December 20X5 developing a new pen. On 1 August 20X5 the pen was shown to be technically feasible, and every other IAS 38 condition was already met. How much is capitalised as development costs for 20X5? Give your answer to the nearest $.",
      answer: { value: 40000, dp: 0, unit: "$" },
      steps: [
        "Monthly cost = $96,000 ÷ 12 = $8,000.",
        "All conditions were met from 1 August: August to December is 5 months.",
        "Capitalised = 5 x $8,000 = $40,000."
      ],
      why: "Capitalisation starts on the date the last condition (technical feasibility) is met; the 7 months before are expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-15", o: "d6c", type: "match", marks: 2, diff: 2,
      stem: "Should each of these costs of Garrow Medical be capitalised as development costs or charged as an expense?",
      rows: ["Materials for the pre-production model, after every condition was met", "Laboratory search for alternative materials", "Losses made in the first months of production", "Fees to register a patent on the new design"],
      cols: ["Capitalise", "Expense"],
      answer: [0, 1, 1, 0],
      why: "Materials used after the conditions are met and fees to register a legal right are directly attributable development costs. Searching for alternatives is research, and early operating losses are expenses.",
      rev: ["solve", "fact"]
    },

    // d6d: amortisation
    {
      id: "d6d-01", o: "d6d", type: "num", marks: 2, diff: 1,
      stem: "On 1 January 20X5 Ruthin Valves bought a patent for $60,000. The patent has 10 years of legal life left, but Ruthin expects the valve it protects to sell for only 6 years. Residual value is nil. What is the amortisation charge for the year to 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 10000, dp: 0, unit: "$" },
      steps: [
        "Use the useful life, the period of expected benefit: 6 years, shorter than the 10-year legal life.",
        "Amortisation = $60,000 ÷ 6 = $10,000 a year.",
        "A full year is owned in 20X5, so the charge is $10,000."
      ],
      why: "An intangible is amortised over its useful life, which may be shorter than its legal life.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-02", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Carnell Optics has capitalised $240,000 of development costs on a new lens. Commercial production began on 1 October 20X6 and the lens is expected to sell for 4 years. What is the amortisation charge for the year ended 31 December 20X6?",
      options: ["$60,000", "$15,000", "$45,000", "$nil"],
      answer: 1,
      wrong: { 0: "$60,000 charges a full year, but production ran for only 3 months of 20X6.", 2: "$45,000 charges 9 months, the part of the year before production began.", 3: "Production has begun, so amortisation starts in 20X6." },
      why: "Annual amortisation = $240,000 ÷ 4 = $60,000; from 1 October, 3 months: $60,000 x 3/12 = $15,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-03", o: "d6d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about amortisation under IFRS true or false?",
      rows: [
        "Purchased goodwill is amortised over its useful life.",
        "An intangible with an indefinite useful life is tested for impairment each year instead of being amortised.",
        "Amortisation of development costs starts as soon as they are capitalised.",
        "An intangible asset's residual value is normally taken to be nil."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Goodwill and indefinite-life intangibles are not amortised but tested for impairment each year. Development is amortised from when commercial production begins, and residual value is normally nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-04", o: "d6d", type: "mc", marks: 2, diff: 1,
      stem: "Amortisation of $7,500 on Selby Ltd's capitalised development costs is due for the year. Which journal records it?",
      options: ["Dr Accumulated amortisation $7,500, Cr Amortisation expense $7,500", "Dr Amortisation expense $7,500, Cr Bank $7,500", "Dr Amortisation expense $7,500, Cr Accumulated amortisation $7,500", "Dr Development costs $7,500, Cr Accumulated amortisation $7,500"],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: the expense is a debit and accumulated amortisation a credit.", 1: "Amortisation involves no cash; the bank is not touched.", 3: "Amortisation is an expense in profit or loss; debiting the asset would increase its cost." },
      why: "Amortisation is an expense (debit) and builds up accumulated amortisation (credit), which is deducted from the asset's cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-05", o: "d6d", type: "num", marks: 2, diff: 2,
      stem: "Arnside Media bought a five-year broadcasting licence for $90,000 on 1 July 20X4. Its year ends 30 June, and residual value is nil. What is the licence's carrying amount at 30 June 20X7? Give your answer to the nearest $.",
      answer: { value: 36000, dp: 0, unit: "$" },
      steps: [
        "Annual amortisation = $90,000 ÷ 5 = $18,000.",
        "Years ended 30 June 20X5, 20X6 and 20X7: 3 full years.",
        "Accumulated amortisation = 3 x $18,000 = $54,000.",
        "Carrying amount = $90,000 - $54,000 = $36,000."
      ],
      why: "Carrying amount is cost less accumulated amortisation; three full years have been charged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-06", o: "d6d", type: "mc", marks: 2, diff: 1,
      stem: "Amortisation allocates the ________ of an intangible asset over its useful life. Which words correctly complete this sentence?",
      options: ["market value", "depreciable amount", "replacement cost", "year-end fair value"],
      answer: 1,
      wrong: { 0: "Amortisation is not a way of valuing the asset at what it would sell for.", 2: "Replacement cost is not used; amortisation spreads what the asset cost.", 3: "Amortisation spreads cost, not a value measured at the year end." },
      why: "The depreciable amount, cost less residual value, is allocated systematically over the asset's useful life, applying the accruals concept.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-07", o: "d6d", type: "mc", marks: 2, diff: 3,
      stem: "Ellery Cafes bought an eight-year franchise for $72,000 on 1 April 20X2. Its year ends 31 December, and residual value is nil. What is the franchise's carrying amount at 31 December 20X3?",
      options: ["$54,000", "$60,750", "$63,000", "$56,250"],
      answer: 3,
      wrong: { 0: "$54,000 charges a full year in 20X2, though the franchise was held for only 9 months.", 1: "$60,750 charges 3 months in 20X2, the months before it was bought.", 2: "$63,000 charges only one year in total, leaving out 20X2 or 20X3." },
      why: "Annual amortisation = $72,000 ÷ 8 = $9,000. 20X2: 9/12 x $9,000 = $6,750; 20X3: $9,000. Carrying amount = $72,000 - $15,750 = $56,250.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-08", o: "d6d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following intangible assets are amortised?",
      options: ["A five-year licence to sell a product", "Goodwill bought with another business", "Development costs of a product now on sale", "Development costs of a product not yet in production", "A brand with an indefinite useful life"],
      answer: [0, 2],
      wrong: { 1: "Purchased goodwill is not amortised under IFRS; it is tested for impairment each year.", 3: "Amortisation starts only when commercial production begins.", 4: "Indefinite-life intangibles are not amortised; they are tested for impairment each year." },
      why: "Intangibles with a finite useful life that are available for use are amortised: the licence, and development costs once the product is on sale.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-09", o: "d6d", type: "num", marks: 2, diff: 2,
      stem: "Morvah Tools capitalised $150,000 of development costs on a drill, which it expects to sell 60,000 units of over its life. It amortises in line with units sold, as this best reflects how the benefits are used. In the first year of production it sold 18,000 drills. What is the amortisation charge for that year? Give your answer to the nearest $.",
      answer: { value: 45000, dp: 0, unit: "$" },
      steps: [
        "Amortisation per unit = $150,000 ÷ 60,000 = $2.50.",
        "Charge = 18,000 x $2.50 = $45,000."
      ],
      why: "IAS 38 asks for a method that reflects the pattern in which benefits are used; a units basis charges cost in line with sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-10", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about amortisation. 1: Amortisation shows intangible assets at what they could be sold for. 2: Amortisation applies the accruals concept by charging part of the cost to each period that benefits. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: amortisation spreads cost and is not a valuation; statement 2 is true.", 2: "Statement 1 is false: the carrying amount is not a selling value.", 3: "Statement 2 is true: amortisation matches cost with the periods of benefit." },
      why: "Amortisation allocates cost over the useful life to match it with the revenue earned; it is not meant to show market value. So only statement 2 is correct.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-11", o: "d6d", type: "num", marks: 2, diff: 3,
      stem: "Ashby Labs bought a patent for $120,000 on 1 January 20X1 and amortised it over 10 years on a straight-line basis, with nil residual value. On 1 January 20X4 it decided that the patent would give benefits for only 4 more years. What is the amortisation charge for the year ended 31 December 20X4? Give your answer to the nearest $.",
      answer: { value: 21000, dp: 0, unit: "$" },
      steps: [
        "Annual amortisation for 20X1-20X3 = $120,000 ÷ 10 = $12,000.",
        "Accumulated amortisation at 1 January 20X4 = 3 x $12,000 = $36,000.",
        "Carrying amount at 1 January 20X4 = $120,000 - $36,000 = $84,000.",
        "Spread over the 4 years left: $84,000 ÷ 4 = $21,000."
      ],
      why: "A change in useful life is a change of estimate: the carrying amount at the date of change is spread over the remaining life, and earlier years are left as they were.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-12", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Saoirse is preparing Kilbride Sound's accounts for the year ended 31 December 20X5. Development costs of $96,000 on a speaker were first capitalised in February 20X5; commercial production began on 1 November 20X5, and the speaker should sell for 4 years. She plans to amortise from February. What is the correct amortisation charge for 20X5?",
      options: ["$22,000", "$24,000", "$4,000", "$nil"],
      answer: 2,
      wrong: { 0: "$22,000 amortises from February, when costs were first capitalised, not from the start of production.", 1: "$24,000 charges a full year, though production ran for only 2 months.", 3: "Production began in November, so amortisation starts in 20X5." },
      why: "Development costs are amortised from when commercial production starts: $96,000 ÷ 4 = $24,000 a year, x 2/12 for November and December = $4,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-13", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about intangible assets under IFRS is NOT true?",
      options: ["Straight line is used if the pattern of benefits cannot be found reliably", "Useful lives are reviewed at least at each year end", "Purchased goodwill is amortised over no more than 20 years", "Amortisation is normally charged to profit or loss"],
      answer: 2,
      wrong: { 0: "This is true: IAS 38 uses straight line when the pattern of use cannot be determined reliably.", 1: "This is true: the useful life and method are reviewed at least at each year end.", 3: "This is true: amortisation is an expense in profit or loss." },
      why: "Under IFRS purchased goodwill is not amortised at all; it is tested for impairment every year.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-14", o: "d6d", type: "num", marks: 2, diff: 3,
      stem: "Rossall Pharma's year ended 31 December 20X6. Its research and development items for the year are below. What is the total charged to profit or loss for research, development and amortisation? Give your answer to the nearest $.",
      table: { caption: "Rossall Pharma: year ended 31 December 20X6", head: ["Item", "$"], rows: [["Research costs paid", "25,000"], ["Development spending that did not meet every condition", "15,000"], ["Development spending that met every condition (product not yet launched)", "34,000"], ["Development costs of a product in production all year: cost", "200,000"], ["Useful life of that product (straight line, nil residual value)", "5 years"]] },
      answer: { value: 80000, dp: 0, unit: "$" },
      steps: [
        "Research is expensed: $25,000.",
        "Development that does not qualify is expensed: $15,000.",
        "Qualifying spending on the unlaunched product is capitalised and not yet amortised: $0.",
        "Amortisation of the product in production = $200,000 ÷ 5 = $40,000.",
        "Total = $25,000 + $15,000 + $40,000 = $80,000."
      ],
      why: "Research and non-qualifying development are expenses; capitalised costs are charged only through amortisation, which starts when production begins.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-15", o: "d6d", type: "match", marks: 2, diff: 1,
      stem: "Tewin Ltd records amortisation of $12,000 on its capitalised development costs. How is each account affected?",
      rows: ["Amortisation expense", "Accumulated amortisation", "Development costs (at cost)", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "Dr Amortisation expense $12,000, Cr Accumulated amortisation $12,000. The cost account stays at cost, and no cash moves.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-16", o: "d6d", type: "mc", marks: 2, diff: 1,
      stem: "Why are intangible assets with a finite useful life amortised?",
      options: ["To build up cash to replace them", "To match their cost with the periods that benefit", "To show them at their market value", "To reduce the tax the business pays"],
      answer: 1,
      wrong: { 0: "Amortisation moves no cash and sets none aside.", 2: "Amortisation spreads cost; it is not a valuation.", 3: "Accounting amortisation follows IFRS, not tax rules." },
      why: "Under the accruals concept, the cost of an asset that earns revenue over several years is charged to those years through amortisation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-16", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about research and development costs under IAS 38 are correct?",
      options: [
        "Research costs are always recognised as an expense",
        "Development costs that meet the criteria are always expensed",
        "Development costs meeting all the criteria must be capitalised",
        "Research costs may be capitalised if a profit is probable"
      ],
      answer: [0,2],
      wrong: { 1: "Development costs that meet all the criteria must be recognised as an intangible asset.", 3: "Research can never be capitalised, as future economic benefits cannot be shown at that stage." },
      why: "IAS 38 expenses all research. Development is capitalised once every criterion is met (technical feasibility, intention, ability to use or sell, future benefits, resources and reliable measurement); it is not a choice.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-17", o: "d6b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about research and development costs under IAS 38 true or false?",
      rows: [
        "Research costs are capitalised when future benefits are probable",
        "Development costs are always charged as an expense",
        "Capitalised development costs are never amortised",
        "Research expensed in an earlier year can be reinstated as an asset"
      ],
      cols: ["True","False"],
      answer: [1,1,1,1],
      why: "All four are false. Research is always an expense; development meeting the criteria must be capitalised and amortised from when the product is available for use; and costs once expensed are never reinstated.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
