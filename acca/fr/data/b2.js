// ACCA FR part B2: Intangible assets (IAS 38, goodwill under IFRS 3). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b2 = {
  lessons: {
    b2a: {
      cap: "Bought or home-grown",
      tldr: "Bought intangibles are recognised at cost; most home-grown ones are not; goodwill is never separable and is recognised only when bought.",
      icon: "lock",
      points: [
        { h: "Bought separately", t: "An intangible bought on its own, such as a patent, licence or brand, is **recognised at cost**: the price shows the benefits are probable and the cost is reliable." },
        { h: "Bought in a business combination", t: "An identifiable intangible of a subsidiary is recognised by the group at **fair value** at acquisition, even if the subsidiary never recorded it." },
        { h: "Made in-house", t: "Internally generated **brands, mastheads, publishing titles, customer lists** and similar items are **never** recognised: their cost cannot be told apart from the cost of running the business." },
        { h: "Internal development", t: "Of everything made in-house, only **development** spending that meets strict criteria becomes an asset. Research never does." },
        { h: "What goodwill is", t: "**Goodwill** is the future benefit from assets that cannot be identified and recognised separately: reputation, staff skills, customer loyalty, synergies." },
        { h: "How goodwill differs", t: "It is **not identifiable**: it cannot be sold apart from the business and gives no legal rights. So it is **not** an intangible asset under IAS 38 and has its own rules." },
        { h: "Goodwill in the accounts", t: "**Purchased goodwill** arises only in a business combination, is **not amortised** and is **tested for impairment every year**. **Internally generated goodwill** is never recognised." },
        { h: "Negative goodwill", t: "If net assets at fair value exceed what is paid, the figures are checked again; any **bargain purchase** gain left goes to **profit or loss** at once." }
      ],
      visual: {
        kind: "compare", title: "Is it recognised?",
        cols: ["Bought", "Made in-house"],
        rows: [
          { h: "Brand or customer list", cells: ["Yes, at cost or fair value", "Never"] },
          { h: "Patent or licence", cells: ["Yes, at cost", "Yes, if development criteria met"] },
          { h: "Research", cells: ["Yes, if bought as a project", "Never: always an expense"] },
          { h: "Goodwill", cells: ["Yes, in a business combination", "Never"] }
        ]
      },
      terms: [
        { t: "Intangible asset", d: "An identifiable non-monetary asset without physical substance." },
        { t: "Identifiable", d: "Able to be separated from the business and sold, or arising from contractual or legal rights." },
        { t: "Goodwill", d: "Future economic benefits from assets acquired in a business combination that cannot be identified and recognised separately." },
        { t: "Internally generated goodwill", d: "Goodwill a business builds up itself, which is never recognised as an asset." },
        { t: "Bargain purchase", d: "An acquisition in which the fair value of the net assets exceeds the consideration and any non-controlling interest." }
      ],
      example: {
        scenario: "Feskira Co bought 100% of Gildira Co for $9,000,000. Gildira's recorded net assets were worth $6,500,000. Gildira has a brand it built itself, never recorded, with a reliable fair value of $1,200,000. Feskira's own famous brand, also home-grown, is worth $5,000,000.",
        steps: [
          "In Gildira's own books the brand cannot be recognised: it was generated internally.",
          "In the group statements it is an identifiable intangible acquired in a business combination: recognised at $1,200,000.",
          "Net assets at fair value = $6,500,000 + $1,200,000 = $7,700,000.",
          "Goodwill = $9,000,000 − $7,700,000 = $1,300,000, tested for impairment yearly.",
          "Feskira's own brand stays unrecognised: it was never bought."
        ],
        answer: "The group shows Gildira's brand at $1,200,000 and goodwill of $1,300,000; Feskira's own brand is not shown."
      },
      traps: [
        { wrong: "A valuable home-grown brand can be recognised at its value.", right: "Internally generated brands are never recognised under IAS 38." },
        { wrong: "Goodwill is amortised over its useful life.", right: "Under IFRS 3 it is not amortised; it is tested for impairment annually." },
        { wrong: "A subsidiary's unrecorded brand is part of goodwill.", right: "If identifiable with a reliable fair value, it is recognised separately." },
        { wrong: "Negative goodwill is a liability.", right: "After checking the figures, it is a gain in profit or loss." }
      ],
      check: { q: "Can a company recognise goodwill it has built up itself?", options: ["Yes, at its fair value", "No, never", "Yes, if it is valued by an expert"], answer: 1, why: "Internally generated goodwill is never recognised, because it cannot be measured reliably or separated from the business." }
    },
    b2b: {
      cap: "Recognise and measure",
      tldr: "An intangible is recognised if identifiable, controlled, with probable benefits and reliable cost; it is amortised over a finite life.",
      icon: "book",
      points: [
        { h: "The definition", t: "An **intangible asset** is an **identifiable**, **non-monetary** asset **without physical substance**, which the entity **controls** and from which it expects **future economic benefits**." },
        { h: "Recognition", t: "Recognise it when future economic benefits are **probable** and its **cost can be measured reliably**. Otherwise the spending is an expense." },
        { h: "Initial measurement", t: "At **cost**: purchase price, import duties and non-refundable taxes, less trade discounts, plus **directly attributable** costs such as legal fees and testing. Not advertising, training or general overheads." },
        { h: "Cost model", t: "After recognition: cost less **accumulated amortisation** and impairment losses." },
        { h: "Revaluation model", t: "Allowed only where there is an **active market** for the asset, which is rare: tradable licences, quotas, taxi permits. Never for brands or patents, which are unique." },
        { h: "Finite useful life", t: "**Amortise** the cost less residual value (usually nil) over the useful life, from when the asset is **available for use**. Life is the shorter of the legal life and the expected period of use." },
        { h: "Indefinite useful life", t: "No foreseeable limit to the benefits: **not amortised**, but **tested for impairment every year**, and the indefinite life reviewed." },
        { h: "Later spending", t: "Spending on an intangible after purchase is rarely capitalised; spending on brands, mastheads and customer lists is always an **expense**." }
      ],
      visual: {
        kind: "flow", title: "From spending to asset",
        steps: [
          { h: "Meets the definition?", t: "Identifiable, controlled, future benefits" },
          { h: "Recognition test", t: "Benefits probable, cost reliable" },
          { h: "Measure at cost", t: "Price plus directly attributable costs" },
          { h: "Choose a model", t: "Cost, or revaluation if an active market" },
          { h: "Useful life", t: "Finite: amortise; indefinite: test yearly" }
        ]
      },
      terms: [
        { t: "Amortisation", d: "The systematic allocation of an intangible asset's depreciable amount over its useful life." },
        { t: "Active market", d: "A market in which the asset is traded often enough, in enough volume, to give prices on a continuing basis." },
        { t: "Indefinite useful life", d: "A life with no foreseeable limit to the period over which an asset gives benefits." },
        { t: "Control of an intangible", d: "The power to obtain its benefits and to restrict others' access to them, usually through legal rights." }
      ],
      example: {
        scenario: "On 1 April Helvira Co bought a licence to make a patented valve for $900,000, plus legal fees of $36,000. The licence runs for eight years, but Helvira expects to use it for six. Its year ends on 31 December.",
        steps: [
          "Cost = $900,000 + $36,000 = $936,000.",
          "Useful life = the shorter of the legal life (8 years) and expected use (6 years) = 6 years.",
          "Annual amortisation = $936,000 ÷ 6 = $156,000.",
          "For April to December: $156,000 x 9/12 = $117,000.",
          "Carrying amount at 31 December = $936,000 − $117,000 = $819,000."
        ],
        answer: "Amortisation of $117,000 for the year and a carrying amount of $819,000."
      },
      traps: [
        { wrong: "Any intangible may be revalued.", right: "Only where an active market exists, which is rare." },
        { wrong: "Amortise over the legal life.", right: "Use the shorter of the legal life and the expected period of use." },
        { wrong: "An indefinite life means no accounting after recognition.", right: "It is tested for impairment every year and its life reviewed." },
        { wrong: "Staff skills are an intangible asset.", right: "The entity does not control its staff, so their skills are not an asset." }
      ],
      check: { q: "When may an intangible asset be carried under the revaluation model?", options: ["Whenever it has risen in value", "Only when an active market exists for it", "Only if it has an indefinite life"], answer: 1, why: "IAS 38 allows revaluation only by reference to an active market, which few intangibles have." }
    },
    b2c: {
      cap: "Research, development",
      tldr: "Research is always an expense; development becomes an asset only from the date every one of six criteria is met, and is then amortised.",
      icon: "bulb",
      points: [
        { h: "Research", t: "Original investigation to gain **new knowledge**, such as testing materials or searching for alternatives. Future benefits cannot be shown, so research is **always an expense**." },
        { h: "Development", t: "Applying knowledge to a **plan or design** for new or substantially improved products or processes **before** commercial production, such as building and testing prototypes." },
        { h: "The six criteria", t: "Development is capitalised **only** if the entity can show all of: **technical feasibility**, the **intention** to complete it, the **ability** to use or sell it, **probable future benefits** (a market), adequate **resources**, and **reliable measurement** of its cost." },
        { h: "From when", t: "Capitalise only costs incurred **after** all the criteria are met. Costs already expensed are **never reinstated** later." },
        { h: "What may be capitalised", t: "Materials, staff costs, fees and amortisation of patents used, all **directly attributable**. Not selling costs, general overheads or training." },
        { h: "Amortisation", t: "Starts when the product or process is **available for use** or sale, over its expected life or pattern of sales. Unfinished development is tested for impairment yearly." },
        { h: "Unclear which phase", t: "If research cannot be told apart from development, the spending is treated as **research**." }
      ],
      visual: {
        kind: "flow", title: "From idea to asset",
        steps: [
          { h: "Research", t: "New knowledge: always an expense" },
          { h: "Development, criteria not met", t: "Expense; never reinstated" },
          { h: "All six criteria met", t: "Capitalise directly attributable costs from now" },
          { h: "Available for use", t: "Amortise over the expected life" }
        ]
      },
      terms: [
        { t: "Research", d: "Original and planned investigation undertaken to gain new scientific or technical knowledge and understanding." },
        { t: "Development", d: "Applying research findings to a plan or design for new or substantially improved products or processes before commercial production." },
        { t: "Technical feasibility", d: "Being able to show that the product or process can be completed so that it works as intended." }
      ],
      example: {
        scenario: "Lirtel Co spent $50,000 a month on a new sensor from 1 January 20X5. On 1 April it became clear that all six criteria were met. The sensor went on sale on 1 October 20X5 and is expected to sell for five years. Costs stopped when sales began.",
        steps: [
          "January to March: criteria not met, so 3 x $50,000 = $150,000 is an expense.",
          "April to September: 6 x $50,000 = $300,000 is capitalised as development.",
          "Amortisation starts on 1 October: $300,000 ÷ 5 = $60,000 a year.",
          "For October to December: $60,000 x 3/12 = $15,000.",
          "Carrying amount at 31 December = $300,000 − $15,000 = $285,000."
        ],
        answer: "Expense $150,000 plus $15,000 amortisation in 20X5; development asset $285,000 at the year end."
      },
      traps: [
        { wrong: "Research with promising results may be capitalised.", right: "Research is always an expense." },
        { wrong: "Once the criteria are met, earlier costs are capitalised too.", right: "Only costs after that date; earlier ones stay expensed." },
        { wrong: "Development is amortised from the date it is capitalised.", right: "From when the product is available for use or sale." },
        { wrong: "Capitalising development is a choice.", right: "If all six criteria are met, IAS 38 requires it." }
      ],
      check: { q: "How is spending on research treated under IAS 38?", options: ["Capitalised if likely to succeed", "Always an expense", "Capitalised and amortised over five years"], answer: 1, why: "In the research phase future benefits cannot be shown, so research is always expensed." }
    }
  },
  questions: [
    {
      id: "b2a-01", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Malbari Co has built up a well-known brand over 20 years. An independent valuer says it is worth $8,000,000. How should Malbari treat the brand in its own financial statements?",
      options: ["Recognise it at $8,000,000", "Not recognise it", "Recognise it at the advertising spent on it", "Recognise it at $8,000,000 and amortise it"],
      answer: 1,
      wrong: { 0: "A valuation does not allow a home-grown brand to be recognised.", 2: "Advertising costs cannot be told apart from the cost of running the business, so they are not a brand's cost.", 3: "The brand is not recognised at all, so nothing is amortised." },
      why: "IAS 38 forbids recognising internally generated brands, mastheads, publishing titles and customer lists, because their cost cannot be separated from developing the business as a whole.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-02", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Ninken Co bought a customer list from a competitor for $250,000. The list gives Ninken the legal right to contact those customers and can be sold on. How is it treated?",
      options: ["As an intangible asset at $250,000", "As part of goodwill", "As an expense, as customer lists are never recognised", "As inventory"],
      answer: 0,
      wrong: { 1: "Goodwill arises only in a business combination; this is a separate purchase of an identifiable asset.", 2: "Only internally generated customer lists are banned; a bought one is recognised.", 3: "The list is not held for sale in the ordinary course of business." },
      why: "An intangible bought separately is recognised at cost: the price paid shows that benefits are probable and that the cost is reliable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-03", o: "b2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following explain why goodwill is not an intangible asset under IAS 38?",
      options: ["It cannot be separated from the business and sold on its own", "It does not arise from contractual or other legal rights", "It has no physical substance", "It is non-monetary", "It is expected to bring future economic benefits"],
      answer: [0, 1],
      wrong: { 2: "Having no physical substance is part of the definition of an intangible asset, so it does not exclude goodwill.", 3: "Intangible assets are non-monetary too.", 4: "Expected benefits are a feature of every asset, not a reason to exclude goodwill." },
      why: "An intangible asset must be identifiable: separable, or arising from contractual or legal rights. Goodwill is neither, so IFRS 3 treats it separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-04", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Is each item recognised as an asset in Pervira Co's own financial statements?",
      rows: ["A publishing title Pervira launched itself", "A franchise bought from another company", "Goodwill Pervira has built up over many years", "A patent bought from an inventor"],
      cols: ["Recognised", "Not recognised"],
      answer: [1, 0, 1, 0],
      why: "Bought intangibles, such as a franchise or patent, are recognised at cost. Internally generated publishing titles and goodwill are never recognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-05", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "How is purchased goodwill accounted for after it is first recognised?",
      options: ["Amortised over a maximum of 20 years", "Revalued each year to fair value", "Written off against retained earnings at once on acquisition", "Not amortised, but tested for impairment every year"],
      answer: 3,
      wrong: { 0: "IFRS 3 does not allow goodwill to be amortised.", 1: "Goodwill cannot be revalued; it can only be impaired.", 2: "Writing goodwill off against reserves is not allowed." },
      why: "IFRS 3 and IAS 36 require goodwill to be carried at cost less impairment, with an impairment test at least once a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-06", o: "b2a", type: "num", marks: 2, diff: 2,
      stem: "Rermix Co bought all of the shares of Sentix Co for $4,800,000. At acquisition Sentix's recorded net assets had a fair value of $3,900,000. Sentix also had a customer contract, not recorded in its books, with a reliable fair value of $350,000. What goodwill arises? Give your answer to the nearest $.",
      answer: { value: 550000, dp: 0, unit: "$" },
      steps: [
        "The contract arises from legal rights, so it is identifiable: recognise it at $350,000.",
        "Net assets at fair value = $3,900,000 + $350,000 = $4,250,000.",
        "Goodwill = $4,800,000 − $4,250,000 = $550,000."
      ],
      why: "Identifiable intangibles of a subsidiary are recognised separately at fair value, even if the subsidiary never recorded them; goodwill is only what is left.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-07", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Goodwill that a business builds up itself, through its reputation and customer loyalty, is called ________ goodwill. Which words correctly complete this sentence?",
      options: ["internally generated", "negative", "purchased", "identifiable"],
      answer: 0,
      wrong: { 1: "Negative goodwill arises from a bargain purchase.", 2: "Purchased goodwill arises when a business is acquired.", 3: "Goodwill is by its nature not identifiable." },
      why: "Internally generated goodwill is never recognised, because it is not an identifiable resource whose cost can be measured reliably.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-08", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. A brand acquired as part of a subsidiary may be recognised in the group statements even if the subsidiary created it itself. 2. A brand a company creates itself may be recognised once it is profitable. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: internally generated brands are never recognised, however profitable.", 2: "Statement 2 is wrong: profitability does not change the ban on home-grown brands.", 3: "Statement 1 is correct: in a business combination the group has in effect bought the brand." },
      why: "In a business combination the group acquires the subsidiary's identifiable intangibles at fair value. In the creator's own books the brand stays unrecognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-09", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Tamban Co paid $2,000,000 for all of Umbona Co, whose identifiable net assets had a fair value of $2,300,000. After checking every figure again, the values are confirmed. How is the difference treated?",
      options: ["As negative goodwill in non-current assets", "As a gain of $300,000 in profit or loss", "As a liability released over five years", "As a reduction in the fair value of Umbona's assets"],
      answer: 1,
      wrong: { 0: "IFRS 3 does not allow negative goodwill to be shown as an asset.", 2: "A bargain purchase gain is not deferred.", 3: "Once confirmed, the fair values stand; they are not reduced to remove the gain." },
      why: "Where the net assets at fair value exceed the consideration after reassessment, the bargain purchase gain is recognised in profit or loss at the acquisition date.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-10", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about goodwill true or false?",
      rows: ["Purchased goodwill is recognised only in a business combination", "Goodwill can be sold separately from the business", "Goodwill is tested for impairment at least once a year", "Internally generated goodwill may be recognised if reliably valued"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Goodwill arises only when a business is acquired, cannot be separated from it, is tested yearly for impairment, and is never recognised when built up internally.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-11", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT recognised as an asset in Varnesk Co's own financial statements?",
      options: ["Software bought from a supplier", "A trademark bought from another company", "Its customer list, built up by its own sales team", "A fishing quota it bought from the government agency"],
      answer: 2,
      wrong: { 0: "Software bought separately is an intangible asset at cost.", 1: "A bought trademark is recognised at cost.", 3: "A bought quota is an identifiable intangible at cost." },
      why: "IAS 38 forbids recognising internally generated customer lists; spending on them cannot be told apart from developing the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-12", o: "b2a", type: "mr", marks: 2, diff: 3,
      stem: "When Wondano Co acquired Yondeth Co, which TWO of the following were recognised separately from goodwill in the group statements?",
      options: ["Yondeth's internally developed brand name, with a reliable fair value", "A licence Yondeth holds under a legal agreement", "The experience of Yondeth's workforce", "The expected savings from combining the two businesses", "Yondeth's good reputation with suppliers"],
      answer: [0, 1],
      wrong: { 2: "An assembled workforce is not controlled and not separable, so its value is part of goodwill.", 3: "Synergies cannot be separated from the combination; they are part of goodwill.", 4: "Reputation cannot be separated or tied to legal rights, so it is part of goodwill." },
      why: "Identifiable intangibles, separable or from legal rights, are recognised at fair value in a business combination. Workforce, synergies and reputation form goodwill.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-13", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Tirvane Co paid $3,000,000 for all of Altari Co. The fair value of Altari's recorded net assets was $2,700,000. Altari also had a brand it built itself, never recorded, with a reliable fair value of $500,000. All the figures have been checked again and confirmed. What does Tirvane recognise for the acquisition in its consolidated statements?",
      options: ["Goodwill of $300,000", "A gain of $200,000 in profit or loss", "Negative goodwill of $200,000 within non-current assets", "A gain of $200,000 in other comprehensive income"],
      answer: 1,
      wrong: { 0: "This leaves the brand out of the net assets; in a business combination an identifiable brand is recognised separately at fair value.", 2: "IFRS 3 does not allow negative goodwill to be carried as an asset.", 3: "A bargain purchase gain is recognised in profit or loss, not other comprehensive income." },
      why: "Net assets at fair value = $2,700,000 + $500,000 = $3,200,000, more than the $3,000,000 paid. Once the figures are confirmed, the $200,000 bargain purchase gain goes to profit or loss at the acquisition date.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-14", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Why does IAS 38 forbid recognising internally generated brands?",
      options: ["Brands always lose value over time", "Their cost cannot be separated from building the business", "Brands are tangible assets", "Only listed companies are allowed to hold brands as assets"],
      answer: 1,
      wrong: { 0: "Many brands keep or grow their value; the problem is measuring their cost.", 2: "Brands have no physical substance, so they are intangible.", 3: "Any company can own a brand." },
      why: "Spending on building a brand, such as advertising, also builds the whole business, so the brand's own cost cannot be measured reliably.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-01", o: "b2b", type: "num", marks: 2, diff: 2,
      stem: "On 1 April Bartett Co bought a licence to use a production process for $600,000, paying legal fees of $24,000 to register it. The licence runs for 10 years, but Bartett expects to use the process for only 8 years. Bartett's year ends on 31 December. What is the amortisation charge for the year? Give your answer to the nearest $.",
      answer: { value: 58500, dp: 0, unit: "$" },
      steps: [
        "Cost = $600,000 + $24,000 = $624,000.",
        "Useful life = the shorter of 10 years and 8 years = 8 years.",
        "Annual amortisation = $624,000 ÷ 8 = $78,000.",
        "For April to December: $78,000 x 9/12 = $58,500."
      ],
      why: "An intangible's cost includes directly attributable costs such as legal fees, and is amortised from when it is available for use over the shorter of its legal life and its expected period of use.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-02", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Cindan Co bought accounting software. The list price was $200,000, less a 10% trade discount. Installation and testing cost $20,000 and training the finance team $15,000. Sales tax of $36,000 was charged and can be recovered. At what cost is the software recognised?",
      options: ["$215,000", "$200,000", "$220,000", "$236,000"],
      answer: 1,
      wrong: { 0: "This adds the training, which is an expense.", 2: "This ignores the trade discount: $200,000 + $20,000.", 3: "This adds the recoverable sales tax, which is reclaimed." },
      why: "Cost = $200,000 − $20,000 discount + $20,000 installation and testing = $200,000. Training and recoverable tax are excluded.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-03", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Diltov Co bought a well-known drinks brand. It expects to keep selling under the brand with no foreseeable end, and the brand needs no unusual spending to keep it. How is the brand accounted for after purchase?",
      options: ["Amortised over 20 years", "Amortised over 10 years", "Not amortised, but tested for impairment every year", "Written off in full as an expense in the year it is bought"],
      answer: 2,
      wrong: { 0: "IAS 38 sets no default life; an asset with an indefinite life is not amortised.", 1: "There is no foreseeable end to the benefits, so no life to amortise over.", 3: "A bought brand is recognised as an asset at cost." },
      why: "An intangible with an indefinite useful life is not amortised; it is tested for impairment each year, and the indefinite life is reviewed each period.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-04", o: "b2b", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X3 Elvon Co bought a patent for $450,000. It has 15 years of legal protection left, but Elvon expects the product to be overtaken in 9 years. What is the patent's carrying amount at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 300000, dp: 0, unit: "$" },
      steps: [
        "Useful life = the shorter of 15 and 9 years = 9 years.",
        "Annual amortisation = $450,000 ÷ 9 = $50,000.",
        "Three years to 31 December 20X5: $450,000 − 3 x $50,000 = $300,000."
      ],
      why: "An intangible with a finite life is amortised over the period it is expected to bring benefits, which may be shorter than its legal life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-05", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "For which of the following intangible assets could the revaluation model be used?",
      options: ["A patent for a unique medicine", "A famous brand name bought from a rival drinks company", "Taxi licences traded often at published prices", "Development costs of a new product"],
      answer: 2,
      wrong: { 0: "A patent is unique, so there is no active market for it.", 1: "Each brand is unique; brands are not traded in an active market.", 3: "Development costs of a particular product have no active market." },
      why: "IAS 38 allows revaluation only by reference to an active market, with homogeneous items traded often at available prices, as for some licences and quotas.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-06", o: "b2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following must hold for an item meeting the definition of an intangible asset to be recognised?",
      options: ["It is probable that future economic benefits will flow to the entity", "Its cost can be measured reliably", "It has a useful life of more than five years", "It is protected by a patent", "It has been bought from another company"],
      answer: [0, 1],
      wrong: { 2: "IAS 38 sets no minimum life for recognition.", 3: "Legal protection helps show control but is not required.", 4: "Some internally generated items, such as qualifying development, are recognised." },
      why: "IAS 38 recognises an intangible asset when it is probable that the expected future economic benefits will flow to the entity and its cost can be measured reliably.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-07", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the definition of an intangible asset true or false?",
      rows: ["It must be identifiable", "It must have physical substance", "The entity must control it", "It must be a monetary asset"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "An intangible asset is an identifiable, non-monetary asset without physical substance, controlled by the entity and expected to bring future economic benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-08", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Fastano Co bought a tradable milk quota for $500,000, amortised at $50,000 a year. After two years it adopted the revaluation model for quotas, which trade in an active market; the quota's market value was then $520,000. How is the revaluation recorded?",
      options: ["A gain of $120,000 in other comprehensive income", "A gain of $120,000 in profit or loss", "A gain of $20,000 in other comprehensive income", "No entry, as intangibles cannot be revalued"],
      answer: 0,
      wrong: { 1: "IAS 38 revaluation gains go to other comprehensive income, as under IAS 16.", 2: "This compares the value with cost; the gain is measured from the carrying amount.", 3: "Revaluation is allowed where an active market exists, as here." },
      why: "Carrying amount = $500,000 − 2 x $50,000 = $400,000; gain = $520,000 − $400,000 = $120,000, recognised in other comprehensive income and the revaluation surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-09", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. An intangible asset with a finite life is amortised from when it is available for use. 2. The residual value of an intangible asset with a finite life is normally assumed to be nil. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: a residual value is used only with a buyer's commitment or an active market.", 1: "Statement 1 is also correct: amortisation starts when the asset is ready for use.", 3: "Both follow IAS 38." },
      why: "IAS 38 starts amortisation when the asset is available for use and assumes a nil residual value unless a third party has committed to buy it or an active market exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-10", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "The systematic allocation of the depreciable amount of an intangible asset over its useful life is called ________. Which word correctly completes this sentence?",
      options: ["impairment", "revaluation", "derecognition", "amortisation"],
      answer: 3,
      wrong: { 0: "Impairment writes an asset down to its recoverable amount when its value falls.", 1: "Revaluation remeasures an asset at fair value.", 2: "Derecognition removes an asset from the statements." },
      why: "Amortisation is the intangible equivalent of depreciation: spreading cost less residual value over the asset's useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-11", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT recognised as an intangible asset by Gervari Co?",
      options: ["The skills of its highly trained staff", "A licence to broadcast on a radio frequency", "A copyright it bought for a film", "Software it bought for its warehouse"],
      answer: 0,
      wrong: { 1: "A licence arises from legal rights and is controlled.", 2: "A bought copyright is identifiable and controlled.", 3: "Bought software is an intangible asset." },
      why: "Gervari does not control its staff: they can leave and take their skills with them, so staff skills fail the control test.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-12", o: "b2b", type: "num", marks: 2, diff: 3,
      stem: "Hondix Co bought a four-year licence for $300,000. Another company has signed a binding agreement to buy the licence from Hondix for $60,000 at the end of the four years. What is the annual amortisation charge? Give your answer to the nearest $.",
      answer: { value: 60000, dp: 0, unit: "$" },
      steps: [
        "A third party has committed to buy the licence, so the residual value is $60,000, not nil.",
        "Depreciable amount = $300,000 − $60,000 = $240,000.",
        "Annual amortisation = $240,000 ÷ 4 = $60,000."
      ],
      why: "IAS 38 assumes a nil residual value unless a third party has committed to buy the asset at the end of its life or an active market exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-13", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Ilvari Co bought a licence on 1 March but could not use it until its new equipment was installed on 1 August. When does amortisation of the licence begin?",
      options: ["1 March", "1 August", "At the next year end", "When the licence starts to earn a profit"],
      answer: 1,
      wrong: { 0: "The licence was not available for use until the equipment was installed.", 2: "Amortisation is not tied to the year end.", 3: "Profitability has nothing to do with when amortisation begins." },
      why: "Amortisation begins when the asset is available for use, that is, in the location and condition needed to operate as management intends.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-14", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Joldano Co bought a brand for $2,000,000 and judges its life to be indefinite. At the year end the brand's recoverable amount is $1,700,000. What is charged to profit or loss for the brand this year?",
      options: ["$200,000", "Nil", "$300,000", "$2,000,000"],
      answer: 2,
      wrong: { 0: "This amortises the brand over 10 years; an indefinite-life brand is not amortised.", 1: "The annual impairment test shows a loss that must be recognised.", 3: "This writes off the whole brand; it is reduced only to its recoverable amount." },
      why: "An indefinite-life intangible is tested for impairment each year. It is written down to its recoverable amount: $2,000,000 − $1,700,000 = $300,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-15", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about intangible assets after recognition true or false?",
      rows: ["Spending to maintain a bought brand is added to its cost", "An indefinite useful life is reviewed each period", "The revaluation model needs an active market", "A finite-life intangible in use is tested for impairment when there is a sign of a loss"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Spending on brands after purchase is an expense. Indefinite lives are reviewed, revaluation needs an active market, and finite-life intangibles in use are tested when there is an indication of impairment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-01", o: "b2c", type: "num", marks: 2, diff: 2,
      stem: "Kilbux Co began work on a new battery on 1 January 20X6. Research ran from January to March at a cost of $90,000. Development ran from April to December at $30,000 a month, and all the criteria for capitalising development were first met on 1 July 20X6. The battery was not yet on sale at the year end, 31 December 20X6. What amount is capitalised as development for 20X6? Give your answer to the nearest $.",
      answer: { value: 180000, dp: 0, unit: "$" },
      steps: [
        "Research of $90,000 is an expense.",
        "Development from April to June, before the criteria were met: 3 x $30,000 = $90,000, an expense.",
        "Development from July to December: 6 x $30,000 = $180,000, capitalised.",
        "No amortisation: the battery is not yet available for use."
      ],
      why: "IAS 38 capitalises development only from the date all the criteria are met; earlier development and all research are expensed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-02", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "During the year Lendano Co spent $120,000 on research, $75,000 on development before the criteria for capitalising it were met, and $210,000 on development afterwards. What is charged to profit or loss for these costs in the year, before any amortisation?",
      options: ["$195,000", "$120,000", "$405,000", "$285,000"],
      answer: 0,
      wrong: { 1: "This expenses only the research; development before the criteria were met is also an expense.", 2: "This expenses everything, including development that meets the criteria and must be capitalised.", 3: "This expenses all the development and capitalises the research, the wrong way round." },
      why: "Research ($120,000) and development before the criteria are met ($75,000) are expensed: $195,000. The $210,000 is capitalised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-03", o: "b2c", type: "num", marks: 2, diff: 2,
      stem: "Maspett Co has capitalised development costs of $600,000 for a new product. The product went on sale on 1 October, and is expected to sell for four years. Maspett amortises development straight-line. Its year ends on 31 December. What is the amortisation charge for the year? Give your answer to the nearest $.",
      answer: { value: 37500, dp: 0, unit: "$" },
      steps: [
        "Annual amortisation = $600,000 ÷ 4 = $150,000.",
        "Amortisation starts when the product is available, 1 October: 3 months.",
        "Charge = $150,000 x 3/12 = $37,500."
      ],
      why: "Capitalised development is amortised from when the product is available for use or sale, over the period it is expected to bring benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-04", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Last year Nenkano Co expensed $140,000 of development costs because it could not yet show a market for the product. This year a large order proves the market, and all criteria are now met. What happens to last year's $140,000?",
      options: ["It is reinstated as an asset this year", "It is restated as an asset in last year's figures", "It is credited to profit or loss this year", "It stays as an expense; it is never reinstated"],
      answer: 3,
      wrong: { 0: "IAS 38 forbids reinstating costs already recognised as an expense.", 1: "Last year's treatment was correct on the facts then, so there is nothing to restate.", 2: "Crediting profit would in effect reinstate the cost, which is not allowed." },
      why: "Only development costs incurred after all the criteria are met may be capitalised; spending already expensed is never later added to an asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-05", o: "b2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are among the criteria for capitalising development costs under IAS 38?",
      options: ["The technical feasibility of completing the asset", "The availability of adequate resources to complete it", "Expected profits within the first year of sales", "Approval of the project by the shareholders", "A patent granted for the product"],
      answer: [0, 1],
      wrong: { 2: "The entity must show probable future benefits, not profits in the first year.", 3: "Shareholder approval is not required; management's intention is.", 4: "A patent is not one of the criteria." },
      why: "The criteria are technical feasibility, intention to complete, ability to use or sell, probable future benefits, adequate resources and reliable measurement of cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-06", o: "b2c", type: "match", marks: 2, diff: 2,
      stem: "Is each activity of Paskent Co research or development?",
      rows: ["Searching for new materials that might conduct heat better", "Building and testing a prototype of a new boiler", "Studying how a new chemical behaves at high pressure", "Designing tools and moulds for a new product's production line"],
      cols: ["Research", "Development"],
      answer: [0, 1, 0, 1],
      why: "Research seeks new knowledge. Development applies knowledge to a plan or design before commercial production, as with prototypes and the tools for a new product.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-07", o: "b2c", type: "mc", marks: 2, diff: 3,
      stem: "Reskon Co capitalised development costs of $800,000 for a new pump, which went on sale at the start of the year. It amortises development on the basis of units sold, expecting to sell 400,000 pumps in all, over about four years. In the first year it sold 60,000. What is the amortisation charge for the year?",
      options: ["$200,000", "$120,000", "$160,000", "$60,000"],
      answer: 1,
      wrong: { 0: "This is the straight-line charge over four years, not Reskon's units-sold method.", 2: "This divides by five years instead of following the units sold.", 3: "This reads the 60,000 units as dollars of amortisation." },
      why: "Charge = $800,000 x 60,000 ÷ 400,000 = $120,000, matching amortisation to the pattern in which the benefits are used.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-08", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. When development meets all the criteria in IAS 38, the entity may choose whether to capitalise it. 2. Capitalised development not yet in use is tested for impairment every year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: capitalisation is required once the criteria are met.", 2: "Statement 1 is wrong: there is no choice.", 3: "Statement 2 is correct: an intangible not yet available for use is tested yearly." },
      why: "IAS 38 requires development meeting all the criteria to be capitalised, and IAS 36 tests intangibles not yet available for use for impairment at least annually.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-09", o: "b2c", type: "mc", marks: 2, diff: 1,
      stem: "To capitalise development costs, an entity must show the ________ of completing the asset so that it will be available for use or sale. Which words correctly complete this sentence?",
      options: ["technical feasibility", "legal ownership", "market value", "tax deductibility"],
      answer: 0,
      wrong: { 1: "Legal rights may help show control but are not this criterion.", 2: "A market must exist, but its value is not what this criterion tests.", 3: "Tax treatment has no part in the IAS 38 criteria." },
      why: "Technical feasibility, showing that the product can be completed and will work, is one of the six criteria for capitalising development.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-10", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Once its development criteria are met, which of the following costs of Sombon Co's new product may be capitalised?",
      options: ["An advertising campaign before launch", "Training sales staff on the product", "A share of head office rent", "Salaries of engineers designing the product"],
      answer: 3,
      wrong: { 0: "Advertising is a selling cost, not a cost of developing the product.", 1: "Training staff to sell the product is not a development cost.", 2: "General overheads are not directly attributable to the development." },
      why: "Only directly attributable costs of creating and preparing the asset, such as the staff costs of the engineers doing the work, are capitalised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-11", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Tavrell Co cannot tell which of its project costs belong to the research phase and which to the development phase. How are the costs treated?",
      options: ["All capitalised as development", "Split equally between research and development", "All treated as research and expensed", "Held as a prepayment until the phases are clear"],
      answer: 2,
      wrong: { 0: "Capitalising needs proof the criteria are met, which is impossible without knowing the phase.", 1: "IAS 38 gives no arbitrary split.", 3: "IAS 38 does not allow such a deferral." },
      why: "If an entity cannot distinguish the research phase from the development phase, IAS 38 treats all the spending as research.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-12", o: "b2c", type: "num", marks: 2, diff: 3,
      stem: "Voltux Co spent $25,000 a month on developing a product from 1 January to 30 June 20X8. All the criteria for capitalising it were met on 1 March. The product went on sale on 1 July 20X8, with an expected life of five years, amortised straight-line. What is the carrying amount of the development asset at 31 December 20X8? Give your answer to the nearest $.",
      answer: { value: 90000, dp: 0, unit: "$" },
      steps: [
        "Capitalised from March to June: 4 x $25,000 = $100,000.",
        "Annual amortisation = $100,000 ÷ 5 = $20,000.",
        "For July to December: $20,000 x 6/12 = $10,000.",
        "Carrying amount = $100,000 − $10,000 = $90,000."
      ],
      why: "Only spending after the criteria are met is capitalised, and amortisation starts when the product is available for sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-13", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Wilbano Co has capitalised development costs of $400,000 for a product. A rival has now launched a better product, and Wilbano expects no sales. What should it do?",
      options: ["Keep the asset and carry on amortising it as planned", "Transfer it to the revaluation surplus", "Write it off to profit or loss as an impairment", "Reclassify it as research"],
      answer: 2,
      wrong: { 0: "With no expected benefits, the asset's recoverable amount is nil.", 1: "Losses on an asset with no surplus go to profit or loss, and development is not revalued.", 3: "Costs are not moved back to research; the asset is impaired." },
      why: "With no future economic benefits expected, the asset's recoverable amount is nil, so it is written off as an impairment loss in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-14", o: "b2c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about research and development true or false?",
      rows: ["Research costs can be capitalised if the project looks likely to succeed", "Development costs are amortised from the date they are first capitalised", "Development costs before the criteria are met are expensed", "Directly attributable staff costs can be capitalised once the criteria are met"],
      cols: ["True", "False"],
      answer: [1, 1, 0, 0],
      why: "Research is always an expense. Development is capitalised only after all criteria are met, from directly attributable costs, and amortised from when the product is available for use, not from when it is capitalised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-15", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "After the criteria for capitalisation were met, Zorvane Co's development project incurred the costs below. What amount is capitalised?",
      table: { caption: "Costs after the criteria were met", head: ["Cost", "$"], rows: [["Materials used in prototypes", 60000], ["Engineers' salaries for the project", 90000], ["Amortisation of a patent used in the project", 10000], ["Share of general administration", 15000], ["Advertising ahead of the launch", 25000]] },
      options: ["$175,000", "$185,000", "$150,000", "$160,000"],
      answer: 3,
      wrong: { 0: "This includes general administration, which is not directly attributable.", 1: "This includes the advertising, a selling cost.", 2: "This leaves out the patent amortisation, a directly attributable cost of the project." },
      why: "Directly attributable costs, including amortisation of patents used, are capitalised: $60,000 + $90,000 + $10,000 = $160,000.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: a calculation case in the specimen's style
    {
      id: "b2c-16", o: "b2c", type: "num", marks: 2, diff: 2,
      stem: "Kelso Co is developing a new water filter. From January to March 20X6 it spent $120,000 on research into possible materials. On 1 April 20X6 every IAS 38 criterion for capitalising development costs was met, and from April to September it spent $40,000 a month on development. Production began on 1 October 20X6, and Kelso amortises development costs straight-line over 5 years from the start of production. What is the total charged to profit or loss for the project in the year ended 31 December 20X6? Give your answer to the nearest $.",
      answer: { value: 132000, dp: 0, unit: "$" },
      steps: [
        "Research costs are expensed as incurred: $120,000.",
        "Development costs capitalised from 1 April: 6 months x $40,000 = $240,000.",
        "Amortisation from 1 October: $240,000 / 5 x 3/12 = $12,000.",
        "Total charge = $120,000 + $12,000 = $132,000."
      ],
      why: "IAS 38 expenses research; development is capitalised only from the date all criteria are met, and amortised from when the product is available for use.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b2-01", area: "b", o: ["b2a", "b2b", "b2c"],
      scenario: "Pelmora Co prepares statements to 31 December 20X7. It is developing a new water filter: the costs for 20X7 are shown below. All the criteria for capitalising development were first met on 1 July 20X7, and the filter is expected to go on sale on 1 March 20X8. On 1 April 20X7 Pelmora bought a licence to use a patented membrane for $480,000, paying legal fees of $30,000 to register it; the licence has 10 years to run, but Pelmora expects to use it for 5 years. On 1 October 20X7 Pelmora bought all of Teltov Co for $5,200,000, when Teltov's recorded net assets had a fair value of $3,900,000. Teltov owns a brand it built up itself, never recorded, with a reliable fair value of $700,000. Pelmora's own brand, also built up over many years, has been valued at $2,000,000.",
      table: { caption: "Water filter project costs, 20X7", head: ["Period", "Activity", "$"], rows: [["January to March", "Research into membrane materials", 140000], ["April to June", "Development", 180000], ["July to December", "Development", 360000]] },
      items: [
        {
          id: "mtq-b2-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is charged to profit or loss for the water filter project in 20X7? Give your answer to the nearest $.",
          answer: { value: 320000, dp: 0, unit: "$" },
          steps: [
            "Research is an expense: $140,000.",
            "Development before 1 July, when the criteria were met, is an expense: $180,000.",
            "Total = $140,000 + $180,000 = $320,000.",
            "The filter is not yet on sale, so there is no amortisation in 20X7."
          ],
          why: "Research is always expensed, and development is capitalised only from the date all the criteria are met.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the carrying amount of the development asset at 31 December 20X7?",
          options: ["$540,000", "$300,000", "$680,000", "$360,000"],
          answer: 3,
          wrong: { 0: "This capitalises April to June too, before the criteria were met.", 1: "This amortises the asset, though the filter is not yet available for sale.", 2: "This capitalises the whole project, research included." },
          why: "Only development from 1 July is capitalised: $360,000. Amortisation will start on 1 March 20X8, when the filter goes on sale.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the amortisation charge for the licence for 20X7? Give your answer to the nearest $.",
          answer: { value: 76500, dp: 0, unit: "$" },
          steps: [
            "Cost = $480,000 + $30,000 = $510,000.",
            "Useful life = the shorter of 10 and 5 years = 5 years: $102,000 a year.",
            "April to December: $102,000 x 9/12 = $76,500."
          ],
          why: "A bought intangible is measured at cost including directly attributable legal fees, and amortised over the shorter of its legal life and its expected use.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-4", type: "match", marks: 2, diff: 2,
          stem: "Is each item recognised as an asset in the statements named?",
          rows: ["Teltov's brand, at $700,000, in Pelmora's consolidated statements", "Pelmora's own brand, at $2,000,000, in Pelmora's statements", "Teltov's brand in Teltov's own statements", "Goodwill on the acquisition of Teltov, in Pelmora's consolidated statements"],
          cols: ["Yes", "No"],
          answer: [0, 1, 1, 0],
          why: "In a business combination the group recognises the subsidiary's identifiable intangibles at fair value, and goodwill. Internally generated brands are never recognised by the business that built them.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Pelmora plans further spending on the filter in 20X8. Which TWO of these costs will be capitalised as development, assuming the criteria are still met?",
          options: ["Testing the final prototype in January 20X8", "A television campaign to launch the filter", "Training the sales team", "Legal fees to register a patent on the filter's design", "A share of head office running costs"],
          answer: [0, 3],
          wrong: { 1: "Advertising is a selling cost, not part of developing the product.", 2: "Training staff is an expense under IAS 38.", 4: "General overheads are not directly attributable." },
          why: "Directly attributable costs of creating the asset, such as testing and fees to register a legal right, are capitalised; selling, training and general overheads are expensed.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
