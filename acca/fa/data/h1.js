(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).h1 = {
  lessons: {
    h1a: {
      cap: "Groups and control",
      tldr: "A parent controls its subsidiaries, and consolidated statements show them as one economic entity, with the outside owners' share as the NCI.",
      icon: "building",
      points: [
        { h: "Parent and subsidiary", t: "A **parent** is an entity that controls one or more other entities; each entity it controls is a **subsidiary**. The parent and all its subsidiaries form a **group**." },
        { h: "What control means", t: "An investor controls an investee when it has **power** over it, is **exposed to variable returns** from it, and can **use its power to affect those returns**. All three must be present." },
        { h: "One economic entity", t: "**Consolidated financial statements** present the parent and its subsidiaries as if they were a single business: their assets, liabilities, income and expenses are added together line by line, in full." },
        { h: "Non-controlling interest", t: "When the parent owns less than 100%, the rest of the subsidiary's equity belongs to outside owners: the **non-controlling interest (NCI)**. It is shown within equity, apart from the parent's owners' equity." },
        { h: "Trade investment", t: "A holding of shares that gives neither control nor **significant influence** is a **trade investment**: it is shown as an investment (a financial asset), not consolidated." },
        { h: "Associates are different", t: "Significant influence (often 20% to 50% of the votes) makes an **associate**, accounted for by the equity method, not added line by line." },
        { h: "The group has no ledger", t: "Each company keeps its own records and its own statements. The consolidated statements are built from them with **workings**; there is no separate group ledger." }
      ],
      visual: {
        kind: "compare", title: "How a holding appears in the group statements",
        cols: ["Relationship", "Typical sign", "Treatment"],
        rows: [
          { h: "Subsidiary", cells: ["Control", "Over 50% of the votes", "Consolidated line by line"] },
          { h: "Associate", cells: ["Significant influence", "20% to 50% of the votes", "Equity method"] },
          { h: "Trade investment", cells: ["Neither", "Small holding, no influence", "Shown as an investment"] }
        ]
      },
      terms: [
        { t: "Parent", d: "An entity that controls one or more subsidiaries." },
        { t: "Subsidiary", d: "An entity controlled by another entity, its parent." },
        { t: "Control", d: "Power over an investee, exposure to its variable returns and the ability to use that power to affect them." },
        { t: "Consolidated financial statements", d: "The statements of a group, presented as those of a single economic entity." },
        { t: "Non-controlling interest", d: "The equity in a subsidiary that does not belong to the parent." },
        { t: "Trade investment", d: "A shareholding that gives neither control nor significant influence." }
      ],
      example: {
        scenario: "Corvane Co owns 70% of the voting shares of Delby Co and 10% of the shares of Erith Co, with no seat on Erith's board. How does each appear in Corvane's consolidated statements?",
        steps: [
          "Delby: 70% of the votes gives Corvane power over Delby, so Delby is a subsidiary.",
          "Add all of Delby's assets, liabilities, income and expenses to Corvane's, line by line.",
          "The 30% of Delby owned by others is the non-controlling interest, shown within equity.",
          "Erith: 10% with no board seat gives neither control nor significant influence.",
          "Erith is a trade investment: shown as an investment, not consolidated."
        ],
        answer: "Delby is consolidated in full with a 30% NCI; Erith is a trade investment shown as an asset."
      },
      traps: [
        { wrong: "Only the parent's share of a subsidiary's assets is added.", right: "All 100% is added; the outside owners' share is shown as the NCI in equity." },
        { wrong: "The NCI is a liability of the group.", right: "The NCI is part of equity: the outside owners own part of the group's net assets." },
        { wrong: "Any shareholding is consolidated.", right: "Only subsidiaries are consolidated; a trade investment stays an investment." }
      ],
      check: { q: "Where is the non-controlling interest shown in a consolidated statement of financial position?", options: ["In non-current liabilities", "Within equity", "As a deduction from goodwill"], answer: 1, why: "The NCI is the outside owners' share of the subsidiary's equity, so it is part of group equity." }
    },
    h1b: {
      cap: "Spotting subsidiaries",
      tldr: "A subsidiary is any entity the parent controls: usually through over half the votes, sometimes through board rights or agreements.",
      icon: "search",
      points: [
        { h: "Votes, not shares", t: "Control is judged on **voting power**. Non-voting shares, such as most preference shares, give no votes and count for nothing when testing control." },
        { h: "Over half the votes", t: "Holding **more than 50%** of the voting shares normally gives control, so the investee is a subsidiary." },
        { h: "Control with less", t: "An investor with half the votes or fewer can still control: for example through the **right to appoint or remove most of the board**, or an agreement giving it most of the votes." },
        { h: "Influence is not control", t: "About **20% to 50%** of the votes, or a seat on the board, usually means **significant influence**: an associate, not a subsidiary." },
        { h: "Every subsidiary consolidated", t: "A subsidiary is consolidated even if its business is quite different from the parent's. There is no exclusion for dissimilar activities." },
        { h: "From the date of control", t: "A subsidiary bought during the year is consolidated only from the **date control passes** to the parent." },
        { h: "NCI percentage", t: "The NCI's share is the subsidiary's voting shares not held by the parent, divided by its total voting shares. Work in **numbers of shares**, not dollars of share capital." }
      ],
      visual: {
        kind: "flow", title: "Is it a subsidiary?",
        steps: [
          { h: "Count voting rights", t: "Ignore non-voting shares" },
          { h: "Over 50% held?", t: "Yes: normally control" },
          { h: "Other rights?", t: "Board majority or vote agreements give control" },
          { h: "Control found", t: "Subsidiary: consolidate from that date" }
        ]
      },
      terms: [
        { t: "Voting shares", d: "Shares that carry votes at general meetings, usually ordinary shares." },
        { t: "Significant influence", d: "The power to take part in an investee's policy decisions without controlling them." },
        { t: "Date of acquisition", d: "The date on which the parent obtains control of the subsidiary." }
      ],
      example: {
        scenario: "Faring Co owns 450,000 of the 600,000 $0.50 ordinary shares of Gaskell Co, and 80% of Hume Co's non-voting preference shares but none of its ordinary shares.",
        steps: [
          "Gaskell: 450,000 ÷ 600,000 = 75% of the votes, more than half, so Gaskell is a subsidiary.",
          "The NCI in Gaskell holds 150,000 ÷ 600,000 = 25%.",
          "Hume: preference shares carry no votes, so Faring has no voting power in Hume.",
          "With no other rights given, Faring does not control Hume."
        ],
        answer: "Gaskell is a subsidiary with a 25% NCI; Hume is not a subsidiary."
      },
      traps: [
        { wrong: "Owning 80% of any class of shares gives control.", right: "Only voting rights count; non-voting preference shares give none." },
        { wrong: "A holding of 50% or less can never be a subsidiary.", right: "Board appointment rights or vote agreements can give control with less." },
        { wrong: "A subsidiary in a very different business is left out.", right: "Every subsidiary is consolidated." }
      ],
      check: { q: "Jarrow Co owns 65% of the ordinary shares of Kemble Co. What is Kemble to Jarrow?", options: ["An associate", "A trade investment", "A subsidiary"], answer: 2, why: "More than half of the votes normally gives control, so Kemble is a subsidiary." }
    },
    h1c: {
      cap: "Goodwill",
      tldr: "Goodwill is the consideration plus the NCI at fair value, less the subsidiary's net assets at fair value on the acquisition date.",
      icon: "coins",
      points: [
        { h: "The goodwill working", t: "Goodwill = **consideration** + **NCI at fair value** − **net assets of the subsidiary at fair value**, all measured at the **date of acquisition**." },
        { h: "Cash consideration", t: "Cash paid at acquisition is taken at the amount paid." },
        { h: "Shares as consideration", t: "Shares the parent issues are measured at their **market value** on the acquisition date, not their nominal value. The excess over nominal goes to share premium." },
        { h: "NCI at fair value", t: "The NCI is measured at its **fair value at acquisition**, often the number of NCI shares × the subsidiary's share price then. This is the full goodwill method used in FA." },
        { h: "Net assets at acquisition", t: "Share capital + share premium + retained earnings **at acquisition** + **fair value adjustments**. Profits earned after acquisition are not part of it." },
        { h: "Bought part-way through a year", t: "If profits arise evenly, retained earnings at acquisition = opening retained earnings + the profit for the months **before** acquisition." },
        { h: "Shown as an asset", t: "Goodwill is an **intangible non-current asset** in the consolidated statement of financial position; it never appears in the parent's own statements." }
      ],
      visual: {
        kind: "compare", title: "The goodwill working",
        cols: ["Item", "Measured at"],
        rows: [
          { h: "+ Cash paid", cells: ["Consideration", "Amount paid"] },
          { h: "+ Shares issued", cells: ["Consideration", "Market value at acquisition"] },
          { h: "+ NCI", cells: ["Outside owners' share", "Fair value at acquisition"] },
          { h: "− Net assets", cells: ["Subsidiary's equity plus adjustments", "Fair value at acquisition"] },
          { h: "= Goodwill", cells: ["Intangible non-current asset", "Consolidated statements only"] }
        ]
      },
      terms: [
        { t: "Consideration", d: "What the parent gives to buy its holding: cash and shares at fair value." },
        { t: "Fair value", d: "The price that would be received to sell an asset in an orderly sale between market participants." },
        { t: "Fair value adjustment", d: "The difference between an asset's fair value and its carrying amount in the subsidiary's books at acquisition." },
        { t: "Pre-acquisition reserves", d: "The subsidiary's reserves at the date of acquisition, which form part of the net assets acquired." }
      ],
      example: {
        scenario: "Lantry Co bought 240,000 of Moss Co's 300,000 $1 shares, paying $150,000 cash and issuing 100,000 $1 shares worth $2.50 each. The NCI's fair value was $90,000. Moss's retained earnings were $110,000 and its land was worth $40,000 above carrying amount.",
        steps: [
          "Consideration = $150,000 + 100,000 x $2.50 = $400,000.",
          "Add the NCI at fair value: $400,000 + $90,000 = $490,000.",
          "Net assets at acquisition = $300,000 + $110,000 + $40,000 = $450,000.",
          "Goodwill = $490,000 − $450,000 = $40,000."
        ],
        answer: "Goodwill of $40,000, an intangible asset in the consolidated statement of financial position."
      },
      traps: [
        { wrong: "Shares issued are valued at nominal value.", right: "They are valued at market value at the acquisition date." },
        { wrong: "Use the subsidiary's net assets at the reporting date.", right: "Goodwill uses net assets at the acquisition date." },
        { wrong: "Use carrying amounts for the subsidiary's assets.", right: "Use fair values: add the fair value adjustments." }
      ],
      check: { q: "A higher fair value of the subsidiary's land at acquisition, all else equal, makes goodwill:", options: ["Lower", "Higher", "No different"], answer: 0, why: "Higher net assets at fair value are deducted in the working, so goodwill falls." }
    },
    h1d: {
      cap: "Group balance sheet",
      tldr: "Add parent and subsidiary in full, replace the investment with goodwill, then remove intra-group balances and unrealised profit.",
      icon: "layers",
      points: [
        { h: "Add everything", t: "Add the parent's and the subsidiary's **assets and liabilities in full**, line by line, with the subsidiary's at fair value (carrying amount + fair value adjustments)." },
        { h: "Replace the investment", t: "The parent's **investment in the subsidiary** is removed and replaced by **goodwill**." },
        { h: "Equity is the parent's", t: "Share capital and share premium are the **parent's only**. Then group retained earnings and the **NCI**." },
        { h: "Group retained earnings", t: "Parent's retained earnings + the parent's % of the subsidiary's **post-acquisition** retained earnings − unrealised profit on the parent's sales." },
        { h: "NCI at the reporting date", t: "NCI at fair value at acquisition + the NCI's % of the subsidiary's post-acquisition retained earnings." },
        { h: "Intra-group balances", t: "Amounts the companies owe each other are removed: **Dr payables, Cr receivables**. The group cannot owe itself." },
        { h: "Unrealised profit", t: "Profit on goods sold within the group and still held is removed: **Dr retained earnings, Cr inventory**. If the subsidiary was the seller, the NCI bears its share." },
        { h: "Mark-up or margin", t: "Mark-up is on cost: profit = price x mark-up ÷ (100 + mark-up). Margin is on price: profit = price x margin." }
      ],
      visual: {
        kind: "flow", title: "The standard workings",
        steps: [
          { h: "1 Group structure", t: "Parent's % and NCI %, date of acquisition" },
          { h: "2 Net assets", t: "At acquisition and at the reporting date, at fair value" },
          { h: "3 Goodwill", t: "Consideration + NCI − net assets at acquisition" },
          { h: "4 NCI", t: "Fair value at acquisition + share of post-acquisition" },
          { h: "5 Retained earnings", t: "Parent + share of post-acquisition − unrealised profit" }
        ]
      },
      terms: [
        { t: "Post-acquisition retained earnings", d: "The subsidiary's retained earnings at the reporting date less those at acquisition." },
        { t: "Intra-group balance", d: "An amount owed between companies in the same group." },
        { t: "Unrealised profit", d: "Profit on a sale within the group where the goods are still held by the group." },
        { t: "Mark-up", d: "Profit as a percentage of cost." },
        { t: "Margin", d: "Profit as a percentage of the selling price." }
      ],
      example: {
        scenario: "Norcott Co owns 75% of Penn Co. Penn's retained earnings: $80,000 at acquisition, $140,000 now. Norcott's retained earnings are $500,000. NCI at fair value at acquisition was $70,000. Norcott sold Penn goods at cost plus 25%; Penn holds $20,000 of them.",
        steps: [
          "Post-acquisition retained earnings of Penn = $140,000 − $80,000 = $60,000.",
          "Unrealised profit = $20,000 x 25/125 = $4,000 (Norcott was the seller).",
          "Group retained earnings = $500,000 + 75% x $60,000 − $4,000 = $541,000.",
          "NCI = $70,000 + 25% x $60,000 = $85,000.",
          "Inventory: add both companies' and deduct $4,000."
        ],
        answer: "Group retained earnings $541,000; NCI $85,000; inventory reduced by $4,000."
      },
      traps: [
        { wrong: "Add the subsidiary's share capital to the parent's.", right: "Only the parent's share capital appears; the subsidiary's goes into the net assets working." },
        { wrong: "Take the parent's % of all the subsidiary's retained earnings.", right: "Only post-acquisition retained earnings go to the group." },
        { wrong: "Take the unrealised profit on all intra-group sales.", right: "Only on goods still held in the group at the reporting date." }
      ],
      check: { q: "Which journal removes an amount of $9,000 that a subsidiary owes its parent?", options: ["Dr Receivables $9,000, Cr Payables $9,000", "Dr Payables $9,000, Cr Receivables $9,000", "Dr Retained earnings $9,000, Cr Receivables $9,000"], answer: 1, why: "The payable (a credit balance) is debited and the receivable (a debit balance) credited, removing both." }
    },
    h1e: {
      cap: "Group profit or loss",
      tldr: "Add both from acquisition, remove intra-group sales, add unrealised profit to cost of sales, then split the profit with the NCI.",
      icon: "chart",
      points: [
        { h: "Add line by line", t: "Add 100% of the parent's and the subsidiary's revenue, costs and tax, down to **profit for the year**." },
        { h: "Only after acquisition", t: "A subsidiary bought during the year is included only from the **date of acquisition**: if items arise evenly, time-apportion each line (for example x 9/12)." },
        { h: "Intra-group sales", t: "Remove the intra-group sales from **revenue** and the same amount from **cost of sales**. Gross profit is unchanged by this step." },
        { h: "Unrealised profit", t: "Add the unrealised profit in closing inventory to **cost of sales**: it lowers the group's closing inventory, so it lowers gross profit." },
        { h: "Other intra-group items", t: "Interest or dividends paid within the group are income of one company and a cost or distribution of the other: remove them too." },
        { h: "Split the profit", t: "Profit for the year is split between the **owners of the parent** and the **NCI**. The NCI gets its % of the subsidiary's post-acquisition profit for the year." },
        { h: "Who bears the unrealised profit", t: "If the parent sold the goods, the owners of the parent bear it all. If the subsidiary sold them, deduct it from the subsidiary's profit before taking the NCI's share." }
      ],
      visual: {
        kind: "compare", title: "From two statements to one",
        cols: ["Line", "Adjustment"],
        rows: [
          { h: "Revenue", cells: ["P + S from acquisition", "Less intra-group sales"] },
          { h: "Cost of sales", cells: ["P + S from acquisition", "Less intra-group sales, plus unrealised profit"] },
          { h: "Expenses and tax", cells: ["P + S from acquisition", "Remove intra-group charges"] },
          { h: "Profit for the year", cells: ["Total for the group", "Split: parent's owners and NCI"] }
        ]
      },
      terms: [
        { t: "Time-apportionment", d: "Including only the months of the subsidiary's results after acquisition, when items arise evenly." },
        { t: "Intra-group sale", d: "A sale by one group company to another, removed from group revenue and cost of sales." },
        { t: "Profit attributable to the NCI", d: "The NCI's share of the subsidiary's post-acquisition profit for the year." }
      ],
      example: {
        scenario: "Quenby Co bought 80% of Rowan Co on 1 July. Year-end 31 December. Revenue: Quenby $600,000, Rowan $400,000 for the year, earned evenly. After acquisition Quenby sold Rowan goods for $30,000 at a 20% margin; Rowan holds $10,000. Rowan's profit for the year: $60,000.",
        steps: [
          "Rowan's revenue for six months = $400,000 x 6/12 = $200,000.",
          "Group revenue = $600,000 + $200,000 − $30,000 = $770,000.",
          "Cost of sales: remove $30,000 and add unrealised profit $10,000 x 20% = $2,000.",
          "Rowan's post-acquisition profit = $60,000 x 6/12 = $30,000.",
          "NCI share = 20% x $30,000 = $6,000 (Quenby was the seller, so no deduction)."
        ],
        answer: "Revenue $770,000; cost of sales up $2,000 net of the $30,000 removed; NCI $6,000."
      },
      traps: [
        { wrong: "Include the subsidiary's results for the whole year.", right: "Only from the date of acquisition." },
        { wrong: "Remove intra-group sales from revenue only.", right: "Remove them from cost of sales as well." },
        { wrong: "The NCI always bears part of the unrealised profit.", right: "Only when the subsidiary made the sale." }
      ],
      check: { q: "Where is unrealised profit in closing inventory added in the consolidated statement of profit or loss?", options: ["Revenue", "Cost of sales", "Tax"], answer: 1, why: "It reduces closing inventory, which increases cost of sales." }
    }
  },
  questions: [
    {
      id: "h1a-01", o: "h1a", type: "mc", marks: 2, diff: 1,
      stem: "Under IFRS 10, when does an investor control an investee?",
      options: ["When it holds more than 20% of the voting shares and a seat on the board", "When it has power over the investee, exposure to variable returns and the ability to use its power to affect those returns", "When it holds legal title to most of the investee's assets", "When it holds most of the investee's non-voting preference shares"],
      answer: 1,
      wrong: { 0: "Over 20% with a board seat usually signals significant influence, which makes an associate, not control.", 2: "Control is over the investee itself, through power and returns, not ownership of its assets.", 3: "Non-voting shares give no power over the investee's decisions." },
      why: "IFRS 10 sets three elements of control: power over the investee, exposure or rights to variable returns from it, and the ability to use that power to affect the returns. All three must be present.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-02", o: "h1a", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about consolidated financial statements true or false?",
      rows: ["They present a parent and its subsidiaries as a single economic entity", "The non-controlling interest is shown within equity", "The non-controlling interest is a liability of the group", "Only the parent's share of each subsidiary asset is included"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Consolidation treats the group as one entity and adds 100% of each subsidiary's assets and liabilities. The outside owners' share is equity, the non-controlling interest, not a liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-03", o: "h1a", type: "mc", marks: 2, diff: 1,
      stem: "The part of a subsidiary's equity that does not belong to the parent is shown in the group statements as ________. Which words correctly complete this sentence?",
      options: ["goodwill", "a trade investment", "the non-controlling interest", "pre-acquisition reserves"],
      answer: 2,
      wrong: { 0: "Goodwill is the excess of consideration and NCI over net assets at acquisition, an asset.", 1: "A trade investment is a shareholding without control or significant influence.", 3: "Pre-acquisition reserves are the subsidiary's reserves at acquisition, part of the goodwill working." },
      why: "The non-controlling interest is the equity in a subsidiary owned by shareholders other than the parent.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-04", o: "h1a", type: "mc", marks: 2, diff: 1,
      stem: "A shareholding that gives the holder neither control nor significant influence over the company is ________. Which words correctly complete this sentence?",
      options: ["a trade investment", "a subsidiary", "an associate", "a non-controlling interest"],
      answer: 0,
      wrong: { 1: "A subsidiary is controlled by the holder.", 2: "An associate is one over which the holder has significant influence.", 3: "The non-controlling interest is the outside owners' share of a subsidiary, seen from the group." },
      why: "A trade investment is a simple investment in shares, held for its return, without control or significant influence. It is shown as an investment, not consolidated or equity accounted.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-05", o: "h1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are features of consolidated financial statements?",
      options: ["The investment in each subsidiary is shown as a non-current asset", "Amounts owed between group companies are removed", "The subsidiary's share capital is added to the parent's", "The subsidiary's assets and liabilities are added in full", "Only the parent's share of the subsidiary's revenue is included"],
      answer: [1, 3],
      wrong: { 0: "The investment is replaced by goodwill and the subsidiary's net assets.", 2: "Only the parent's share capital appears; the subsidiary's is used in the net assets working.", 4: "Revenue is added in full from acquisition; the NCI's share is shown only in the split of profit." },
      why: "Consolidation adds 100% of the subsidiary line by line and removes transactions and balances within the group, which cannot owe itself.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-06", o: "h1a", type: "mc", marks: 2, diff: 1,
      stem: "Why does a parent prepare consolidated financial statements?",
      options: ["To replace the subsidiary's own statements, which are no longer needed", "To report the profit of the parent alone on its investments", "To show the resources and results under the parent's control as one business", "To work out the tax payable by the group as a single entity"],
      answer: 2,
      wrong: { 0: "Each subsidiary still keeps its own records and prepares its own statements.", 1: "The parent's own statements show its investments and dividends; the group statements look through them.", 3: "Each company is usually taxed separately; consolidation is about reporting, not tax." },
      why: "The parent's shareholders invest in a business that includes the subsidiaries it controls. Consolidated statements show that whole economic entity as if it were one business.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-07", o: "h1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. A subsidiary keeps its own accounting records and prepares its own financial statements. 2. A group keeps a separate set of ledgers from which the consolidated statements are drawn. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: there is no group ledger; the consolidated statements are built with workings.", 2: "Statement 2 is wrong: the group is not a separate company with its own books.", 3: "Statement 1 is correct: each subsidiary is a separate legal entity with its own records." },
      why: "Each company in the group is a separate legal entity with its own books. The consolidated statements are prepared by combining their statements with consolidation workings.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-08", o: "h1a", type: "mc", marks: 2, diff: 2,
      stem: "How does the non-controlling interest appear in a consolidated statement of profit or loss?",
      options: ["As an expense deducted before profit before tax", "As a share of the profit for the year, shown below it", "As a deduction from revenue", "It does not appear in the statement of profit or loss"],
      answer: 1,
      wrong: { 0: "The NCI is an ownership interest, not an expense of the group.", 2: "Revenue is included in full; nothing is deducted from it for the NCI.", 3: "The statement shows how the profit for the year is split, including the NCI's share." },
      why: "Profit for the year is shown in full, then split between the owners of the parent and the non-controlling interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-09", o: "h1a", type: "match", marks: 2, diff: 1,
      stem: "Match each term to its description.",
      rows: ["Subsidiary", "Parent", "Trade investment", "Non-controlling interest"],
      cols: ["Controls one or more entities", "Holding with neither control nor influence", "Owners of the rest of a subsidiary", "An entity that is controlled"],
      answer: [3, 0, 1, 2],
      why: "A parent controls its subsidiaries; the NCI owns the part of a subsidiary the parent does not; a trade investment gives neither control nor significant influence.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-10", o: "h1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the elements of control in IFRS 10?",
      options: ["Power over the investee", "Ownership of at least 75% of the investee's shares", "Exposure, or rights, to variable returns from the investee", "The ability to use power to affect the investor's returns"],
      answer: 1,
      wrong: { 0: "Power over the investee is one of the three elements.", 2: "Exposure or rights to variable returns is one of the three elements.", 3: "Linking power to returns is the third element." },
      why: "IFRS 10 does not set a percentage. Control comes from power, variable returns and the link between them; more than half of the votes usually gives power.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-11", o: "h1a", type: "mc", marks: 2, diff: 1,
      stem: "Where is the non-controlling interest shown in a consolidated statement of financial position?",
      options: ["Within equity, apart from the equity of the parent's owners", "In non-current liabilities", "As a deduction from goodwill", "In current liabilities"],
      answer: 0,
      wrong: { 1: "The group has no obligation to pay out the NCI; it is an ownership interest.", 2: "Goodwill is an asset; the NCI is part of the funding side.", 3: "The NCI is not owed to anyone within a year; it is equity." },
      why: "The NCI owns part of the group's net assets through the subsidiary, so it is equity, shown separately from the equity attributable to the owners of the parent.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-12", o: "h1a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about control true or false?",
      rows: ["Holding more than half of the voting shares normally gives control", "A parent must own all of a subsidiary's shares", "Control can exist with half of the votes or fewer", "Significant influence and control mean the same"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A majority of votes normally gives control, but rights such as appointing most of the board can give it with fewer. A subsidiary need not be wholly owned. Significant influence is less than control.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-13", o: "h1a", type: "mc", marks: 2, diff: 1,
      stem: "A group is a parent and all its ________. Which word correctly completes this sentence?",
      options: ["associates", "subsidiaries", "trade investments", "shareholders"],
      answer: 1,
      wrong: { 0: "Associates are equity accounted in group statements but are not group members.", 2: "Trade investments are only investments held by the group.", 3: "Shareholders own the parent; they are not part of the group." },
      why: "A group consists of a parent and the subsidiaries it controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-14", o: "h1a", type: "mc", marks: 2, diff: 2,
      stem: "Rennick Co owns 100% of the shares of Sallow Co. What is the non-controlling interest in Rennick's consolidated statements?",
      options: ["Equal to Sallow's share capital", "Equal to Sallow's retained earnings", "Equal to the goodwill on acquiring Sallow", "Nil, as no one else owns Sallow's shares"],
      answer: 3,
      wrong: { 0: "Sallow's share capital is all owned by Rennick and goes into the net assets working.", 1: "Sallow's retained earnings belong to Rennick's owners: pre-acquisition ones in the goodwill working, the rest in group retained earnings.", 2: "Goodwill is an asset, not an ownership interest." },
      why: "The NCI is the equity in a subsidiary owned by others. A wholly owned subsidiary has none.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-15", o: "h1a", type: "mc", marks: 2, diff: 2,
      stem: "Lindqvist Co holds 8% of the ordinary shares of Ferrand Co as a long-term investment, with no seat on the board and no say in its policies. How is Ferrand shown in Lindqvist's consolidated statements?",
      options: ["Consolidated line by line", "By the equity method", "As an investment, a financial asset", "Not shown at all"],
      answer: 2,
      wrong: { 0: "Line by line consolidation is for subsidiaries, which Lindqvist must control.", 1: "The equity method is for associates, where the investor has significant influence.", 3: "The shares are an asset of the group and must be shown." },
      why: "With neither control nor significant influence, Ferrand is a trade investment, shown as an investment in the consolidated statement of financial position.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-01", o: "h1b", type: "mc", marks: 2, diff: 1,
      stem: "Pelham Co holds shares in four companies, as below. Which is a subsidiary of Pelham?",
      options: ["Astell Co: 45% of the ordinary shares, with no other rights", "Brinley Co: 80% of the non-voting preference shares and none of the ordinary shares", "Cardew Co: 60% of the ordinary shares", "Denholm Co: 30% of the ordinary shares and two of nine directors"],
      answer: 2,
      wrong: { 0: "45% of the votes with no other rights does not give control; it suggests significant influence.", 1: "Non-voting shares give no power over Brinley.", 3: "30% with board seats gives significant influence: an associate." },
      why: "More than half of the voting shares normally gives control, so Cardew is a subsidiary.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-02", o: "h1b", type: "match", marks: 2, diff: 2,
      stem: "Morland Co holds shares in four companies. How should each be treated in Morland's consolidated statements?",
      rows: ["Ebbw Co: 52% of the ordinary shares", "Fenner Co: 25% of the ordinary shares and one of five directors", "Gilroy Co: 6% of the ordinary shares, no board seat", "Hextall Co: 35% of the ordinary shares and the right to appoint most of the board"],
      cols: ["Subsidiary", "Associate", "Trade investment"],
      answer: [0, 1, 2, 0],
      why: "Over half the votes or the right to appoint most of the board gives control: a subsidiary. 25% with a director gives significant influence: an associate. A small holding with no influence is a trade investment.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-03", o: "h1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would give Ingram Co control of Juno Co?",
      options: ["Holding 35% of Juno's voting shares and appointing one director", "Holding 70% of Juno's non-voting preference shares", "Holding 55% of Juno's voting shares", "A long-term contract to buy most of Juno's output", "The right to appoint or remove most of Juno's board"],
      answer: [2, 4],
      wrong: { 0: "35% with one director suggests significant influence, not control.", 1: "Preference shares without votes give no power.", 3: "A normal trading contract does not give power over Juno's decisions." },
      why: "Control comes from power over the investee: a majority of the votes, or the right to appoint or remove most of the board, gives it.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-04", o: "h1b", type: "match", marks: 2, diff: 2,
      stem: "Is each company a subsidiary of Kirkby Co?",
      rows: ["Larch Co: Kirkby holds 75% of its ordinary shares", "Mabry Co: Kirkby holds 40% of its ordinary shares; one other investor holds 60%", "Nettle Co: Kirkby holds 48% of its ordinary shares and, by agreement with other shareholders, controls a further 10% of the votes", "Orwin Co: Kirkby holds all of its non-voting preference shares"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Larch: 75% of the votes. Nettle: 58% of the votes through the agreement. Mabry is controlled by the 60% holder, not Kirkby. Non-voting shares give Kirkby no power over Orwin.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-05", o: "h1b", type: "mc", marks: 2, diff: 2,
      stem: "Ansell Co holds 40% of the voting shares of Bexley Co and appoints two of its six directors. Another company holds the other 60% and appoints the rest of the board. What is Bexley to Ansell?",
      options: ["A subsidiary", "An associate", "A trade investment", "A parent"],
      answer: 1,
      wrong: { 0: "The other investor has the majority of votes and the board, so Ansell cannot control Bexley.", 2: "40% with two directors is more than a trade investment: Ansell takes part in policy decisions.", 3: "Bexley holds no shares in Ansell." },
      why: "Ansell has significant influence (a large holding and board seats) but not control, so Bexley is its associate.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-06", o: "h1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. A subsidiary must be consolidated even if its business is very different from the parent's. 2. A subsidiary bought during the year is consolidated only from the date control passes. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: results before acquisition belong to the previous owners.", 1: "Statement 1 is also correct: there is no exclusion for dissimilar activities.", 3: "Both statements describe IFRS 10 correctly." },
      why: "Every subsidiary is consolidated, whatever its business, and it enters the group on the date the parent obtains control.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-07", o: "h1b", type: "mc", marks: 2, diff: 1,
      stem: "Quarry Co holds 90,000 of the 120,000 ordinary shares of Ruthin Co. What percentage of Ruthin is held by the non-controlling interest?",
      options: ["75%", "33.3%", "25%", "30%"],
      answer: 2,
      wrong: { 0: "This is Quarry's own holding, 90,000 ÷ 120,000.", 1: "This divides the NCI's 30,000 shares by Quarry's 90,000 instead of by all 120,000 shares.", 3: "This reads the NCI's 30,000 shares as 30%, ignoring that Ruthin has 120,000 shares in all." },
      why: "The NCI holds 120,000 − 90,000 = 30,000 shares; 30,000 ÷ 120,000 = 25%.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-08", o: "h1b", type: "num", marks: 2, diff: 2,
      stem: "Saxby Co's share capital is $2,400,000 in $0.50 ordinary shares. Tolland Co owns 3,000,000 of these shares. What percentage of Saxby is held by the non-controlling interest? Give your answer to one decimal place.",
      answer: { value: 37.5, dp: 1, unit: "%" },
      steps: [
        "Number of Saxby shares = $2,400,000 ÷ $0.50 = 4,800,000.",
        "Tolland's holding = 3,000,000 ÷ 4,800,000 = 62.5%.",
        "NCI = 100% − 62.5% = 37.5%."
      ],
      why: "Holdings are worked out in numbers of shares, so share capital in dollars is first turned into shares at the $0.50 nominal value.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-09", o: "h1b", type: "mc", marks: 2, diff: 2,
      stem: "Ellery Co holds 45% of the voting shares of Fosse Co. Under an agreement with other shareholders, Ellery also directs how a further 10% of the votes are cast. No other investor holds more than 20%. What is Fosse to Ellery?",
      options: ["A subsidiary", "An associate", "A trade investment", "Not part of Ellery's group statements"],
      answer: 0,
      wrong: { 1: "With 55% of the votes under its direction, Ellery has more than significant influence.", 2: "Ellery directs a majority of the votes, far more than a passive holding.", 3: "Fosse is controlled by Ellery and so must be consolidated." },
      why: "Control is judged on the voting power the investor can direct: 45% plus 10% by agreement gives Ellery 55%, a majority, so Fosse is a subsidiary.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-10", o: "h1b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about identifying subsidiaries true or false?",
      rows: ["Non-voting preference shares count towards control", "Control is judged on voting power, not on shares of every class", "A holding of 20% or more of the votes is presumed to give significant influence", "A company with 51% of the votes is presumed to have only significant influence"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Only votes give power, so non-voting shares are ignored. 20% or more of the votes is presumed to give significant influence; over 50% normally gives control, which is more than significant influence.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-11", o: "h1b", type: "mc", marks: 2, diff: 1,
      stem: "Ulverston Co owns 70% of the voting shares of Varley Co and 15% of the voting shares of Wardle Co, with no board seat at Wardle. Which companies are consolidated line by line in Ulverston's group statements?",
      options: ["Ulverston only", "Ulverston, Varley and Wardle", "Ulverston and Wardle", "Ulverston and Varley"],
      answer: 3,
      wrong: { 0: "Varley is controlled, so it must be consolidated with its parent.", 1: "Wardle is not controlled: 15% with no board seat is a trade investment.", 2: "This swaps the two: Varley is the subsidiary, Wardle the trade investment." },
      why: "The parent and its subsidiary Varley are consolidated; Wardle is a trade investment, shown as an investment.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-12", o: "h1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT suggest that Hartigan Co controls Lume Co?",
      options: ["Hartigan holds 62% of Lume's voting shares", "Hartigan can appoint or remove most of Lume's directors", "Hartigan buys most of Lume's output under a normal trading contract", "Hartigan directs the votes of a majority of Lume's shares by agreement"],
      answer: 2,
      wrong: { 0: "A majority of the votes normally gives control.", 1: "Control of the board gives power over Lume's decisions.", 3: "Directing most of the votes by agreement gives power." },
      why: "Being a large customer may make Lume depend on Hartigan, but a normal trading contract gives no power to direct Lume's activities, so it does not create control.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-13", o: "h1b", type: "mc", marks: 2, diff: 1,
      stem: "Corby Co bought 75% of the ordinary shares of Dane Co on 1 October 20X5. Corby's year ends on 31 December. From which date is Dane consolidated?",
      options: ["1 January 20X5", "1 October 20X5", "31 December 20X5", "1 January 20X6"],
      answer: 1,
      wrong: { 0: "Corby did not control Dane at the start of the year.", 2: "Dane is part of the group from the moment of acquisition, not only at the year end.", 3: "Dane's results from October to December 20X5 are already the group's." },
      why: "A subsidiary is consolidated from the date its parent obtains control.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-14", o: "h1b", type: "mc", marks: 2, diff: 1,
      stem: "Nyland Co holds 25% of the voting shares of Orme Co and appoints two of its seven directors. Nyland therefore has ________ over Orme. Which words correctly complete this sentence?",
      options: ["control", "significant influence", "no influence", "joint ownership"],
      answer: 1,
      wrong: { 0: "Two of seven directors and 25% of the votes are not enough to direct Orme.", 2: "Board seats and 25% of the votes let Nyland take part in policy decisions.", 3: "Joint ownership is not a category of investment used here." },
      why: "Significant influence is the power to take part in policy decisions without controlling them, shown here by 25% of the votes and board seats.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1b-15", o: "h1b", type: "mc", marks: 2, diff: 3,
      stem: "Prior Co owns 200,000 of Quill Co's 500,000 ordinary shares, and all of Quill's 400,000 non-voting preference shares. It has no other rights. What is Quill to Prior?",
      options: ["A subsidiary, as Prior holds 600,000 of 900,000 shares", "An associate, as Prior holds 40% of the votes", "A subsidiary, as Prior holds all of one class of shares", "A trade investment, as preference shares are debt"],
      answer: 1,
      wrong: { 0: "This counts the non-voting preference shares; control is judged on votes only.", 2: "Holding every preference share gives no votes and so no power.", 3: "Prior's 40% of the ordinary votes gives significant influence, whatever the preference shares are." },
      why: "Only the 500,000 voting shares count: 200,000 ÷ 500,000 = 40% of the votes, which normally gives significant influence but not control.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-01", o: "h1c", type: "num", marks: 2, diff: 1,
      stem: "Arlott Co paid $500,000 in cash for 80% of Benning Co. At acquisition, the non-controlling interest had a fair value of $120,000, and Benning's net assets (share capital $300,000 and retained earnings $180,000) were at fair value. What is the goodwill on acquisition? Give your answer to the nearest $.",
      answer: { value: 140000, dp: 0, unit: "$" },
      steps: [
        "Consideration + NCI = $500,000 + $120,000 = $620,000.",
        "Net assets at acquisition = $300,000 + $180,000 = $480,000.",
        "Goodwill = $620,000 − $480,000 = $140,000."
      ],
      why: "Goodwill = consideration + NCI at fair value − the subsidiary's net assets at fair value at acquisition.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-02", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "To buy its subsidiary, Calder Co paid $150,000 in cash and issued 200,000 of its own $1 ordinary shares, which had a market value of $2.40 each at the acquisition date. What is the consideration for the goodwill working?",
      options: ["$350,000", "$630,000", "$480,000", "$430,000"],
      answer: 1,
      wrong: { 0: "This values the shares at their $1 nominal value instead of their market value.", 2: "This is the shares' market value alone, leaving out the cash.", 3: "This values the shares at the premium over nominal only ($1.40 each)." },
      why: "Shares issued as consideration are measured at market value at acquisition: 200,000 x $2.40 = $480,000, plus $150,000 cash = $630,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-03", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Drayton Co bought 300,000 of Eskdale Co's 400,000 $1 ordinary shares for $700,000 in cash. Eskdale's shares were trading at $1.80 each at the acquisition date, and its net assets at fair value were $720,000. The NCI is measured at fair value. What is the goodwill?",
      options: ["$80,000", "$160,000", "$700,000", "$520,000"],
      answer: 1,
      wrong: { 0: "This values the NCI's 100,000 shares at their $1 nominal value instead of fair value.", 2: "This values the NCI as all 400,000 shares at $1.80 ($720,000).", 3: "This values the NCI using Drayton's 300,000 shares at $1.80 ($540,000)." },
      why: "NCI at fair value = 100,000 x $1.80 = $180,000. Goodwill = $700,000 + $180,000 − $720,000 = $160,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-04", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Fairlie Co bought 80% of Garth Co for $520,000. The NCI's fair value at acquisition was $130,000. Garth's net assets had a carrying amount of $500,000, including land at $200,000 whose fair value was $260,000. What is the goodwill?",
      options: ["$150,000", "$102,000", "$30,000", "$90,000"],
      answer: 3,
      wrong: { 0: "This ignores the fair value adjustment on the land.", 1: "This adds only 80% of the land uplift; net assets are taken in full at fair value.", 2: "This adds the $60,000 uplift twice." },
      why: "Net assets at fair value = $500,000 + ($260,000 − $200,000) = $560,000. Goodwill = $520,000 + $130,000 − $560,000 = $90,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-05", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT part of a subsidiary's net assets at acquisition in the goodwill working?",
      options: ["The subsidiary's share capital", "The subsidiary's retained earnings at the acquisition date", "The fair value uplift on the subsidiary's land at acquisition", "Profit the subsidiary earned after the acquisition date"],
      answer: 3,
      wrong: { 0: "Share capital is part of the subsidiary's equity, and so of its net assets, at acquisition.", 1: "Retained earnings at acquisition are pre-acquisition reserves, part of net assets acquired.", 2: "Net assets are measured at fair value, so the uplift is included." },
      why: "Goodwill is measured once, at acquisition. Profits earned later are post-acquisition: they go to group retained earnings and the NCI, not into goodwill.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-06", o: "h1c", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about goodwill on acquisition true or false?",
      rows: ["Goodwill is an intangible non-current asset in the consolidated statement of financial position", "Goodwill appears in the parent's own statement of financial position", "Shares given as consideration are measured at their nominal value", "The NCI's fair value at acquisition is added to the consideration"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Goodwill arises only on consolidation, as an intangible asset. Shares issued are at market value, and the full goodwill method adds the NCI at fair value.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-07", o: "h1c", type: "mc", marks: 2, diff: 1,
      stem: "Goodwill = consideration + non-controlling interest at fair value − ________. Which words correctly complete this formula?",
      options: ["the subsidiary's net assets at fair value at the reporting date", "the subsidiary's net assets at carrying amount at acquisition", "the subsidiary's net assets at fair value at acquisition", "the parent's net assets at fair value at acquisition"],
      answer: 2,
      wrong: { 0: "Goodwill is fixed at acquisition; later changes in net assets do not affect it.", 1: "Net assets are taken at fair value, with fair value adjustments added.", 3: "It is the subsidiary's net assets that are bought, not the parent's." },
      why: "Goodwill compares what was given for the subsidiary, with the NCI, against the fair value of the subsidiary's net assets on the acquisition date.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-08", o: "h1c", type: "num", marks: 2, diff: 3,
      stem: "Hamble Co bought 70% of Irvine Co on 1 July 20X4 for $450,000 in cash. The NCI's fair value then was $140,000. Irvine's share capital is $200,000; its retained earnings were $240,000 on 1 January 20X4, and its profit for 20X4 of $80,000 arose evenly. There were no fair value adjustments. What is the goodwill? Give your answer to the nearest $.",
      answer: { value: 110000, dp: 0, unit: "$" },
      steps: [
        "Profit before acquisition = $80,000 x 6/12 = $40,000.",
        "Retained earnings at acquisition = $240,000 + $40,000 = $280,000.",
        "Net assets at acquisition = $200,000 + $280,000 = $480,000.",
        "Goodwill = $450,000 + $140,000 − $480,000 = $110,000."
      ],
      why: "For a mid-year acquisition, retained earnings at acquisition include the profit earned in the months before acquisition, here January to June.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-09", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Jessop Co bought its subsidiary on 1 October 20X5. The subsidiary's retained earnings were $300,000 on 1 January 20X5 and $420,000 on 31 December 20X5; its profit of $120,000 for 20X5 arose evenly. What were its retained earnings at acquisition?",
      options: ["$330,000", "$300,000", "$390,000", "$420,000"],
      answer: 2,
      wrong: { 0: "This adds the profit for the three months after acquisition instead of the nine before.", 1: "This leaves out the profit for January to September, earned before acquisition.", 3: "This is the year-end figure, which includes post-acquisition profit." },
      why: "Retained earnings at acquisition = $300,000 + $120,000 x 9/12 = $390,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-10", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Keswick Co bought 80% of the 500,000 ordinary shares of Lydd Co. At acquisition, Lydd's shares were trading at $2.10 each. The NCI is measured at fair value using this price. What is the NCI at acquisition?",
      options: ["$840,000", "$100,000", "$1,050,000", "$210,000"],
      answer: 3,
      wrong: { 0: "This values Keswick's 400,000 shares, not the NCI's.", 1: "This is the NCI's 100,000 shares at a nominal value of $1, not fair value.", 2: "This values all 500,000 shares." },
      why: "The NCI holds 20% x 500,000 = 100,000 shares, worth 100,000 x $2.10 = $210,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-11", o: "h1c", type: "num", marks: 2, diff: 3,
      stem: "Malvern Co bought 600,000 of the 800,000 $1 ordinary shares of Nantle Co. It paid $300,000 in cash and issued one Malvern share for every four Nantle shares acquired; Malvern's shares were worth $3.20 each. The NCI's fair value was $230,000 and Nantle's net assets at fair value were $890,000. What is the goodwill? Give your answer to the nearest $.",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: [
        "Malvern shares issued = 600,000 ÷ 4 = 150,000.",
        "Value of shares = 150,000 x $3.20 = $480,000.",
        "Consideration = $300,000 + $480,000 = $780,000.",
        "Goodwill = $780,000 + $230,000 − $890,000 = $120,000."
      ],
      why: "Share consideration is the number of parent shares issued, at their market value at acquisition, added to the cash paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-12", o: "h1c", type: "mr", marks: 2, diff: 2,
      stem: "All else being equal, which TWO of the following would make the goodwill on acquisition higher?",
      options: ["A higher fair value of the subsidiary's land at acquisition", "A higher fair value of the NCI at acquisition", "Higher subsidiary retained earnings at acquisition", "A higher market value of the parent's shares issued as consideration", "Higher subsidiary profits after acquisition"],
      answer: [1, 3],
      wrong: { 0: "Higher net assets at fair value are deducted, so goodwill falls.", 2: "Higher pre-acquisition reserves raise the net assets deducted, so goodwill falls.", 4: "Post-acquisition profits do not enter the goodwill working." },
      why: "Goodwill = consideration + NCI − net assets. Raising the consideration (higher share value) or the NCI raises goodwill.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-13", o: "h1c", type: "mc", marks: 2, diff: 1,
      stem: "At acquisition, a subsidiary's land had a fair value $50,000 above its carrying amount. Compared with using carrying amounts, what is the effect of this on goodwill?",
      options: ["Goodwill is $50,000 higher", "Goodwill is unchanged", "Goodwill falls by the parent's share of $50,000 only", "Goodwill is $50,000 lower"],
      answer: 3,
      wrong: { 0: "The uplift raises the net assets deducted, so goodwill goes down, not up.", 1: "Net assets are measured at fair value, so the uplift changes goodwill.", 2: "Net assets are taken in full, so the whole uplift reduces goodwill." },
      why: "The fair value uplift increases the subsidiary's net assets at acquisition by $50,000, which are deducted in full, so goodwill is $50,000 lower.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-14", o: "h1c", type: "match", marks: 2, diff: 2,
      stem: "In the goodwill working, is each item added, deducted or not used?",
      rows: ["Cash paid by the parent at acquisition", "Fair value of the NCI at acquisition", "Subsidiary's retained earnings at acquisition", "Subsidiary's profit for the years after acquisition"],
      cols: ["Added", "Deducted", "Not used"],
      answer: [0, 0, 1, 2],
      why: "Consideration and NCI are added; the subsidiary's net assets at acquisition, including its retained earnings then, are deducted. Later profits are post-acquisition and not used.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1c-15", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "As part of the consideration for a subsidiary, Oakham Co issued 120,000 of its $1 ordinary shares, worth $4.00 each at acquisition. By how much does Oakham's share premium increase?",
      options: ["$120,000", "$480,000", "$360,000", "Nil"],
      answer: 2,
      wrong: { 0: "This is the increase in share capital: 120,000 shares at $1 nominal.", 1: "This is the total value of the shares, split between share capital and share premium.", 3: "Shares issued above nominal value create a premium." },
      why: "The shares are recorded at $480,000: share capital at nominal value, $120,000, and the excess, 120,000 x $3.00 = $360,000, in share premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-01", o: "h1d", type: "num", marks: 2, diff: 2,
      stem: "Pardoe Co owns 70% of Quorn Co. Pardoe's retained earnings are $900,000. Quorn's retained earnings are $350,000, of which $200,000 existed at acquisition. Unrealised profit on goods Pardoe sold to Quorn is $4,000. What are the consolidated retained earnings? Give your answer to the nearest $.",
      answer: { value: 1001000, dp: 0, unit: "$" },
      steps: [
        "Quorn's post-acquisition retained earnings = $350,000 − $200,000 = $150,000.",
        "Group share = 70% x $150,000 = $105,000.",
        "Pardoe was the seller, so the whole $4,000 unrealised profit is deducted.",
        "Consolidated retained earnings = $900,000 + $105,000 − $4,000 = $1,001,000."
      ],
      why: "Group retained earnings are the parent's own plus its share of the subsidiary's post-acquisition retained earnings, less unrealised profit on the parent's sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-02", o: "h1d", type: "mc", marks: 2, diff: 2,
      stem: "Rudge Co owns 70% of Stroud Co. The NCI's fair value at acquisition was $150,000. Stroud's retained earnings were $200,000 at acquisition and are $350,000 now. What is the NCI in the consolidated statement of financial position?",
      options: ["$195,000", "$150,000", "$255,000", "$105,000"],
      answer: 0,
      wrong: { 1: "This is the NCI at acquisition, without its share of post-acquisition retained earnings.", 2: "This adds 30% of all Stroud's retained earnings, including pre-acquisition ones.", 3: "This is 30% of Stroud's retained earnings alone, leaving out the NCI at acquisition." },
      why: "NCI = $150,000 + 30% x ($350,000 − $200,000) = $150,000 + $45,000 = $195,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-03", o: "h1d", type: "mc", marks: 2, diff: 1,
      stem: "Tarleton Co's receivables are $140,000, including $25,000 owed by its subsidiary Usk Co. Usk's receivables are $60,000 and its payables include $25,000 owed to Tarleton. What are consolidated receivables?",
      options: ["$200,000", "$150,000", "$225,000", "$175,000"],
      answer: 3,
      wrong: { 0: "This leaves in the intra-group balance.", 1: "This removes the $25,000 twice.", 2: "This adds the $25,000 again instead of removing it." },
      why: "The intra-group receivable is cancelled against the matching payable: $140,000 + $60,000 − $25,000 = $175,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-04", o: "h1d", type: "match", marks: 2, diff: 2,
      stem: "A subsidiary owes its parent $12,000 at the reporting date, and both records agree. Which entries remove this balance on consolidation?",
      rows: ["Receivables", "Payables", "Retained earnings"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [1, 0, 2],
      why: "Dr Payables $12,000, Cr Receivables $12,000 cancels the amount the group owes itself. Profit is not affected, so retained earnings need no entry.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-05", o: "h1d", type: "num", marks: 2, diff: 2,
      stem: "During the year Varden Co sold goods to its subsidiary for $50,000, at a gross margin of 30% on the selling price. At the year end the subsidiary still holds goods bought from Varden for $20,000. What unrealised profit is removed on consolidation? Give your answer to the nearest $.",
      answer: { value: 6000, dp: 0, unit: "$" },
      steps: [
        "Only the goods still held carry unrealised profit: $20,000 at transfer price.",
        "Profit at a 30% margin = $20,000 x 30% = $6,000."
      ],
      why: "A margin is a percentage of the selling price, so the unrealised profit is the transfer price of goods still held times the margin.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-06", o: "h1d", type: "mc", marks: 2, diff: 2,
      stem: "Wetherby Co sells goods to its subsidiary at cost plus one third. At the year end the subsidiary holds $24,000 of such goods, at transfer price. What is the unrealised profit?",
      options: ["$8,000", "$6,000", "$24,000", "$18,000"],
      answer: 1,
      wrong: { 0: "This takes one third of the transfer price, treating the mark-up as a margin.", 2: "This is the whole transfer price, not the profit in it.", 3: "This is the cost of the goods, not the profit." },
      why: "A mark-up of 1/3 on cost means the price is 4/3 of cost, so profit is 1/4 of price: $24,000 x 1/4 = $6,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-07", o: "h1d", type: "match", marks: 2, diff: 2,
      stem: "A parent sold goods to its 80% subsidiary, which still holds them; the unrealised profit is $5,000. Which entries does the consolidation adjustment make?",
      rows: ["Inventory", "Group retained earnings", "Non-controlling interest"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [1, 0, 2],
      why: "Dr Group retained earnings $5,000, Cr Inventory $5,000. The parent made the profit, so the NCI is not affected.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-08", o: "h1d", type: "mc", marks: 2, diff: 2,
      stem: "Yarrow Co's land is carried at $500,000 and its 80% subsidiary's at $300,000. At acquisition the subsidiary's land had a fair value $80,000 above its carrying amount, and it is still held. What is land in the consolidated statement of financial position?",
      options: ["$800,000", "$864,000", "$880,000", "$1,180,000"],
      answer: 2,
      wrong: { 0: "This leaves out the fair value uplift.", 1: "This adds only 80% of the uplift; the subsidiary's assets are added in full at fair value.", 3: "This adds the land's whole fair value ($380,000) on top of its carrying amount." },
      why: "The subsidiary's land is consolidated in full at fair value: $500,000 + $300,000 + $80,000 = $880,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-09", o: "h1d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following appear in the equity section of a consolidated statement of financial position?",
      options: ["The parent's share capital", "The subsidiary's share capital", "The subsidiary's pre-acquisition retained earnings", "The non-controlling interest", "The parent's investment in the subsidiary"],
      answer: [0, 3],
      wrong: { 1: "The subsidiary's share capital is used in the net assets working and cancelled.", 2: "Pre-acquisition reserves are part of the net assets bought, used in the goodwill working.", 4: "The investment is an asset of the parent, replaced by goodwill on consolidation." },
      why: "Group equity is the parent's share capital and reserves, including group retained earnings, plus the non-controlling interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-10", o: "h1d", type: "mc", marks: 2, diff: 1,
      stem: "On consolidation, the parent's investment in its subsidiary is ________. Which words correctly complete this sentence?",
      options: ["added to the subsidiary's share capital", "shown as a non-current asset at cost", "replaced by goodwill and the subsidiary's net assets", "deducted from group retained earnings"],
      answer: 2,
      wrong: { 0: "The investment is an asset, cancelled in the goodwill working, not added to equity.", 1: "Showing it as well as the subsidiary's net assets would count them twice.", 3: "The investment is cancelled through goodwill, not against retained earnings." },
      why: "The consolidated statement shows what the investment bought: the subsidiary's individual assets and liabilities, and goodwill.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-11", o: "h1d", type: "num", marks: 2, diff: 3,
      stem: "Ambler Co bought 80% of Brough Co on 1 May 20X8. Ambler's retained earnings at 31 December 20X8 are $640,000. Brough's retained earnings were $150,000 on 1 January 20X8 and $240,000 on 31 December 20X8; its profit of $90,000 arose evenly. There is no unrealised profit. What are the consolidated retained earnings at 31 December 20X8? Give your answer to the nearest $.",
      answer: { value: 688000, dp: 0, unit: "$" },
      steps: [
        "Profit before acquisition = $90,000 x 4/12 = $30,000.",
        "Retained earnings at acquisition = $150,000 + $30,000 = $180,000.",
        "Post-acquisition retained earnings = $240,000 − $180,000 = $60,000.",
        "Group retained earnings = $640,000 + 80% x $60,000 = $688,000."
      ],
      why: "Only profit earned after 1 May (eight months, $60,000) is post-acquisition; the group takes its 80% share of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-12", o: "h1d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the consolidated statement of financial position true or false?",
      rows: ["Group share capital is the parent's share capital only", "Goodwill is worked out again at each reporting date from current net assets", "Unrealised profit on the parent's sales to its subsidiary reduces the NCI", "The subsidiary's share premium at acquisition is part of its net assets at acquisition"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Only the parent's share capital is shown. Goodwill is fixed at acquisition. When the parent is the seller, the parent's owners bear all the unrealised profit. Share premium is part of the subsidiary's equity bought.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-13", o: "h1d", type: "mc", marks: 2, diff: 3,
      stem: "Colby Co owns 80% of Dunster Co. The NCI's fair value at acquisition was $100,000, and Dunster's post-acquisition retained earnings, before any adjustment for unrealised profit, are $60,000. Dunster sold goods to Colby, and Colby still holds some; the unrealised profit in them is $5,000. What is the NCI in the consolidated statement of financial position?",
      options: ["$112,000", "$107,000", "$111,000", "$100,000"],
      answer: 2,
      wrong: { 0: "This ignores the unrealised profit, which arose in Dunster and so is shared with the NCI.", 1: "This charges the whole $5,000 to the NCI instead of its 20% share.", 3: "This leaves out the NCI's share of post-acquisition retained earnings." },
      why: "Dunster was the seller, so its post-acquisition profit is cut by the unrealised profit: NCI = $100,000 + 20% x ($60,000 − $5,000) = $111,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-14", o: "h1d", type: "num", marks: 2, diff: 2,
      stem: "Eskham Co's inventory is $80,000 and its subsidiary's is $45,000. The subsidiary's inventory includes goods bought from Eskham for $15,000, on which Eskham earned a 20% margin on the selling price. What is inventory in the consolidated statement of financial position? Give your answer to the nearest $.",
      answer: { value: 122000, dp: 0, unit: "$" },
      steps: [
        "Unrealised profit = $15,000 x 20% = $3,000.",
        "Inventory = $80,000 + $45,000 − $3,000 = $122,000."
      ],
      why: "Group inventory is held at cost to the group, so the profit Eskham made on goods still held by the subsidiary is removed.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-15", o: "h1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about group retained earnings. 1. The subsidiary's retained earnings at acquisition are left out of group retained earnings. 2. All of the subsidiary's post-acquisition retained earnings are included in group retained earnings, even when there is an NCI. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is wrong: the NCI's share goes to the NCI.", 2: "Statement 2 is wrong: the group takes only the parent's share of post-acquisition retained earnings.", 3: "Statement 1 is correct: pre-acquisition reserves go into the goodwill working." },
      why: "Pre-acquisition reserves are bought with the shares and go into goodwill. Post-acquisition retained earnings are split: the parent's share to group retained earnings, the rest to the NCI.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-01", o: "h1e", type: "mc", marks: 2, diff: 2,
      stem: "Farrant Co bought 80% of Gedney Co on 1 October 20X6; both have a 31 December year end. Revenue for 20X6: Farrant $1,200,000, Gedney $600,000, earned evenly. After acquisition Farrant sold goods to Gedney for $30,000. What is consolidated revenue for 20X6?",
      options: ["$1,770,000", "$1,320,000", "$1,350,000", "$1,290,000"],
      answer: 1,
      wrong: { 0: "This includes Gedney's revenue for the whole year, not just the three months after acquisition.", 2: "This leaves in the $30,000 of intra-group sales.", 3: "This removes the intra-group sales twice." },
      why: "Gedney's revenue from acquisition = $600,000 x 3/12 = $150,000. Revenue = $1,200,000 + $150,000 − $30,000 = $1,320,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-02", o: "h1e", type: "num", marks: 2, diff: 2,
      stem: "Hadleigh Co has owned 75% of Ilkley Co for several years. This year's cost of sales: Hadleigh $700,000, Ilkley $400,000. Hadleigh sold goods to Ilkley for $60,000 during the year, and unrealised profit in Ilkley's closing inventory is $4,000. What is consolidated cost of sales? Give your answer to the nearest $.",
      answer: { value: 1044000, dp: 0, unit: "$" },
      steps: [
        "Add both: $700,000 + $400,000 = $1,100,000.",
        "Remove intra-group purchases: $1,100,000 − $60,000 = $1,040,000.",
        "Add unrealised profit: $1,040,000 + $4,000 = $1,044,000."
      ],
      why: "Intra-group sales are removed from cost of sales as well as revenue, and unrealised profit is added because it reduces closing inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-03", o: "h1e", type: "match", marks: 2, diff: 2,
      stem: "A parent sold goods for $50,000 to its subsidiary during the year, and the subsidiary sold them all on to outside customers before the year end. Which entries remove the intra-group sale in the consolidated statement of profit or loss?",
      rows: ["Revenue", "Cost of sales", "Inventory"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2],
      why: "Dr Revenue $50,000, Cr Cost of sales $50,000. All the goods have left the group, so no unrealised profit remains in inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-04", o: "h1e", type: "mc", marks: 2, diff: 2,
      stem: "What is the effect of the unrealised profit adjustment in a consolidated statement of profit or loss?",
      options: ["It increases revenue and closing inventory", "It reduces revenue and cost of sales by the same amount", "It reduces tax and leaves gross profit unchanged", "It increases cost of sales and reduces gross profit"],
      answer: 3,
      wrong: { 0: "The adjustment lowers inventory; it does not touch revenue.", 1: "That describes removing the intra-group sale, a separate step.", 2: "The adjustment is made in cost of sales and does change gross profit." },
      why: "Unrealised profit lowers closing inventory to cost to the group; lower closing inventory means higher cost of sales and lower gross profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-05", o: "h1e", type: "num", marks: 2, diff: 2,
      stem: "Jaywick Co bought 70% of Kelso Co on 1 April 20X7. Kelso's profit for the year to 31 December 20X7 was $160,000, earned evenly. There were no intra-group transactions. What is the profit for the year attributable to the non-controlling interest? Give your answer to the nearest $.",
      answer: { value: 36000, dp: 0, unit: "$" },
      steps: [
        "Kelso's post-acquisition profit = $160,000 x 9/12 = $120,000.",
        "NCI share = 30% x $120,000 = $36,000."
      ],
      why: "The NCI shares only in the subsidiary's profit for the months it was part of the group.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-06", o: "h1e", type: "mc", marks: 2, diff: 3,
      stem: "Lorton Co has owned 75% of Mosley Co for some years. Mosley's profit for the year is $200,000. During the year Mosley sold goods to Lorton, and $8,000 of unrealised profit remains in Lorton's inventory. What is the profit attributable to the non-controlling interest?",
      options: ["$48,000", "$50,000", "$42,000", "$144,000"],
      answer: 0,
      wrong: { 1: "This ignores the unrealised profit, which arose in Mosley and so is shared with the NCI.", 2: "This charges the whole $8,000 to the NCI.", 3: "This is the parent's 75% share of Mosley's adjusted profit." },
      why: "Mosley made the sale, so its profit is reduced by the unrealised profit first: 25% x ($200,000 − $8,000) = $48,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-07", o: "h1e", type: "mc", marks: 2, diff: 3,
      stem: "Nayland Co owns 80% of Oxted Co. Oxted paid a dividend of $40,000 during the year. Nayland's investment income of $45,000 includes its dividend from Oxted. What investment income is shown in the consolidated statement of profit or loss?",
      options: ["$45,000", "$13,000", "$5,000", "$37,000"],
      answer: 1,
      wrong: { 0: "This leaves in the intra-group dividend.", 2: "This deducts Oxted's whole dividend, but Nayland received only 80% of it.", 3: "This deducts only the NCI's $8,000 share, which Nayland never received." },
      why: "Nayland's dividend from Oxted, 80% x $40,000 = $32,000, is intra-group and removed: $45,000 − $32,000 = $13,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-08", o: "h1e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the consolidated statement of profit or loss true or false?",
      rows: ["The subsidiary's tax expense from acquisition is added in full", "Only the parent's share of the subsidiary's revenue is included", "Intra-group sales are removed even if the goods were all sold on outside the group", "Unrealised profit arises on goods already sold outside the group"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Every line is added in full from acquisition. All intra-group sales are removed from revenue and cost of sales; unrealised profit arises only on goods still held in the group.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-09", o: "h1e", type: "mc", marks: 2, diff: 1,
      stem: "Wenlow Co bought 60% of Yateley Co on 1 July 20X5; both have a 31 December year end. In the consolidated statement of profit or loss for 20X5, the profit attributable to the non-controlling interest is 40% of Yateley's ________. Which words correctly complete this sentence?",
      options: ["profit for the whole of 20X5", "profit for July to December 20X5", "retained earnings at 31 December 20X5", "revenue for July to December 20X5"],
      answer: 1,
      wrong: { 0: "Yateley's profit for January to June was earned before acquisition and is not part of the group's profit.", 2: "Retained earnings include past years' profits; this is a share of one year's profit.", 3: "The NCI shares in profit, not in revenue." },
      why: "The NCI's share of profit is its percentage of the subsidiary's profit from the date of acquisition, here the six months from 1 July, adjusted for unrealised profit when the subsidiary sold the goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-10", o: "h1e", type: "num", marks: 2, diff: 3,
      stem: "Pentre Co has owned 90% of Rydal Co for several years. Revenue: Pentre $800,000, Rydal $300,000. Cost of sales: Pentre $500,000, Rydal $180,000. Pentre sold goods to Rydal for $40,000 at cost plus 25%, and Rydal still holds a quarter of them. What is consolidated gross profit? Give your answer to the nearest $.",
      answer: { value: 418000, dp: 0, unit: "$" },
      steps: [
        "Revenue = $800,000 + $300,000 − $40,000 = $1,060,000.",
        "Goods still held = $40,000 x 1/4 = $10,000; unrealised profit = $10,000 x 25/125 = $2,000.",
        "Cost of sales = $500,000 + $180,000 − $40,000 + $2,000 = $642,000.",
        "Gross profit = $1,060,000 − $642,000 = $418,000."
      ],
      why: "Removing intra-group sales leaves gross profit as it was; the unrealised profit on goods still held then reduces it.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-11", o: "h1e", type: "mc", marks: 2, diff: 2,
      stem: "Sandon Co bought 75% of Tilbury Co on 1 September 20X5. Operating expenses for the year to 31 December 20X5: Sandon $200,000, Tilbury $120,000, arising evenly. What are consolidated operating expenses?",
      options: ["$240,000", "$320,000", "$280,000", "$230,000"],
      answer: 0,
      wrong: { 1: "This includes Tilbury's expenses for the whole year.", 2: "This takes eight months, the months before acquisition, instead of the four after.", 3: "This takes only 75% of Tilbury's post-acquisition expenses; lines are added in full." },
      why: "Tilbury is included for four months: $120,000 x 4/12 = $40,000. Expenses = $200,000 + $40,000 = $240,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-12", o: "h1e", type: "mr", marks: 2, diff: 2,
      stem: "A parent sold goods to its subsidiary during the year, and some remain in the subsidiary's inventory. Which TWO adjustments are made in the consolidated statement of profit or loss?",
      options: ["Reduce revenue by the intra-group sales", "Reduce the NCI's share of profit by part of the unrealised profit", "Reduce revenue by the unrealised profit", "Increase cost of sales by the unrealised profit", "Increase revenue by the intra-group sales"],
      answer: [0, 3],
      wrong: { 1: "The parent made the profit, so the NCI is not affected.", 2: "Unrealised profit is adjusted through cost of sales, not revenue.", 4: "Intra-group sales are removed, not added." },
      why: "The intra-group sale comes out of revenue (and cost of sales), and unrealised profit in closing inventory is added to cost of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-13", o: "h1e", type: "mc", marks: 2, diff: 3,
      stem: "Upton Co has owned 70% of Vauxby Co for several years. Profits for the year: Upton $180,000, Vauxby $80,000. Unrealised profit on goods Upton sold to Vauxby is $3,000. There are no other adjustments. What is the profit for the year attributable to the owners of Upton?",
      options: ["$236,000", "$257,000", "$233,000", "$233,900"],
      answer: 2,
      wrong: { 0: "This ignores the unrealised profit.", 1: "This is the whole group profit, before the NCI's share is taken out.", 3: "This shares the unrealised profit with the NCI, but Upton made the sale, so its owners bear all of it." },
      why: "Group profit = $180,000 + $80,000 − $3,000 = $257,000. NCI = 30% x $80,000 = $24,000. Owners of Upton = $257,000 − $24,000 = $233,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-14", o: "h1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT removed in a consolidated statement of profit or loss?",
      options: ["The subsidiary's sales to customers outside the group", "Sales from the parent to the subsidiary", "Dividends the parent receives from the subsidiary", "Interest the parent charges the subsidiary on a loan"],
      answer: 0,
      wrong: { 1: "Intra-group sales are removed from revenue and cost of sales.", 2: "Dividends within the group are removed from investment income.", 3: "Intra-group interest is income of one company and a cost of the other, so both are removed." },
      why: "Only transactions within the group are removed. Sales to outside customers are the group's real revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-15", o: "h1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. Removing intra-group sales from revenue and cost of sales leaves gross profit unchanged. 2. The unrealised profit adjustment reduces group gross profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: unrealised profit increases cost of sales.", 1: "Statement 1 is also correct: equal amounts come off revenue and cost of sales.", 3: "Both statements are correct." },
      why: "The same amount leaves revenue and cost of sales, so gross profit is unchanged by that step; the unrealised profit then raises cost of sales and lowers gross profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-16", o: "h1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a group are correct?",
      options: [
        "A subsidiary is an entity controlled by another entity",
        "Consolidated statements show the parent's own legal results",
        "Non-controlling interest is the subsidiary's equity not owned by the parent",
        "A subsidiary must be at least 75% owned by the parent"
      ],
      answer: [0,2],
      wrong: { 1: "Consolidated statements show the group as one economic entity, not the parent's own legal results.", 3: "Control, usually more than half of the voting rights, makes a subsidiary; 75% is not required." },
      why: "A parent controls its subsidiaries; consolidated statements present them as a single economic entity, and the part of a subsidiary's equity the parent does not own is the non-controlling interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1d-16", o: "h1d", type: "mc", marks: 2, diff: 1,
      stem: "Ardent Co owns 75% of Bexley Co and 30% of Cray Co, an associate. All three have a 31 December year end. Ardent's accountant, Femi, is drafting the statement that shows the group's assets, liabilities and equity at 31 December 20X8. Which heading should the statement carry?",
      options: [
        "Consolidated statement of financial position as at 31 December 20X8",
        "Consolidated statement of financial position for the year ended 31 December 20X8",
        "Statement of financial position of Ardent Co as at 31 December 20X8",
        "Consolidated statement of profit or loss as at 31 December 20X8"
      ],
      answer: 0,
      wrong: { 1: "A statement of financial position is a snapshot at one date: 'as at', not 'for the year ended'.", 2: "This is Ardent's own statement; the group's statement, including Bexley, is consolidated.", 3: "Assets, liabilities and equity are in the statement of financial position; and a profit or loss statement covers a year." },
      why: "A parent with a subsidiary presents consolidated statements. The one showing assets, liabilities and equity is the consolidated statement of financial position, as at the reporting date.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1e-16", o: "h1e", type: "match", marks: 2, diff: 2,
      stem: "Mardale Co and its subsidiaries have a reporting date of 31 December 20X8. Which ending completes the title of each statement?",
      rows: [
        "Consolidated statement of financial position",
        "Consolidated statement of profit or loss",
        "Consolidated statement of profit or loss and other comprehensive income",
        "Mardale Co's own statement of financial position"
      ],
      cols: ["as at 31 December 20X8","for the year ended 31 December 20X8"],
      answer: [0,1,1,0],
      why: "Statements of financial position, the group's or the parent's own, show one date: 'as at'. Statements of performance cover the year: 'for the year ended'. The word 'consolidated' marks the group's statements.",
      rev: ["solve", "fact"]
    },
    {
      id: "h1a-17", o: "h1a", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about groups true or false?",
      rows: [
        "A subsidiary is an entity controlled by another entity",
        "Consolidated statements present the group as a single economic entity",
        "Non-controlling interest is the equity in a subsidiary not owned by the parent",
        "Control can exist with less than half of the voting shares"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. Control defines a subsidiary and usually comes with more than half the votes, but can come from other rights; the group is presented as one economic entity, with the outside owners' share shown as non-controlling interest.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-h1-01", area: "h", o: ["h1a", "h1b", "h1c", "h1d"],
      scenario: "On 1 January 20X6 Halvern Co bought 160,000 of the 200,000 $1 ordinary shares of Ostrey Co. It paid $200,000 in cash and issued 80,000 of its own $1 shares, worth $3.00 each on that day; both are recorded in the investment below. The non-controlling interest is measured at fair value, which was $110,000 at acquisition. Ostrey's retained earnings were $150,000 at acquisition, and its land was then worth $50,000 more than its carrying amount; the land is still held. During 20X6 Halvern sold goods to Ostrey for $60,000 at cost plus 25%; Ostrey still holds half of them. At 31 December 20X6 Ostrey owes Halvern $18,000, and both companies' records agree.",
      table: { caption: "Statements of financial position at 31 December 20X6", head: ["Item", "Halvern Co $", "Ostrey Co $"], rows: [["Investment in Ostrey", 440000, "-"], ["Property, plant and equipment", 720000, 390000], ["Inventory", 90000, 70000], ["Trade receivables", 85000, 47000], ["Cash", 40000, 25000], ["Share capital ($1 shares)", 500000, 200000], ["Share premium", 160000, "-"], ["Retained earnings", 610000, 230000], ["Trade payables", 105000, 102000]] },
      items: [
        {
          id: "mtq-h1-01-1", type: "match", marks: 2, diff: 1,
          stem: "Halvern Co also holds shares in three other companies. How should each of the four companies appear in Halvern's consolidated financial statements?",
          rows: ["Ostrey Co: 80% of the ordinary shares", "Pembury Co: 12% of the ordinary shares, no seat on the board", "Tallis Co: 30% of the ordinary shares, two of eight directors", "Wexford Co: 40% of the ordinary shares and the right to appoint most of the board"],
          cols: ["Subsidiary", "Associate", "Trade investment"],
          answer: [0, 2, 1, 0],
          why: "Control (power over the investee, here through most of the votes or the right to appoint most of the board) makes a subsidiary. Significant influence, such as 30% with board seats, makes an associate. A small holding with no influence is a trade investment.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-01-2", type: "num", marks: 3, diff: 2,
          stem: "What is the goodwill arising on the acquisition of Ostrey Co? Give your answer to the nearest $.",
          answer: { value: 150000, dp: 0, unit: "$" },
          steps: [
            "Consideration: cash $200,000 + shares 80,000 x $3.00 = $240,000, total $440,000.",
            "Add the non-controlling interest at fair value: $110,000. Total $550,000.",
            "Net assets at acquisition at fair value = share capital $200,000 + retained earnings $150,000 + land uplift $50,000 = $400,000.",
            "Goodwill = $550,000 - $400,000 = $150,000."
          ],
          why: "Goodwill is the consideration plus the non-controlling interest at fair value, less the subsidiary's net assets at fair value at the acquisition date, so the land uplift is part of the net assets acquired.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the non-controlling interest in the consolidated statement of financial position at 31 December 20X6?",
          options: ["$110,000", "$156,000", "$126,000", "$96,000"],
          answer: 2,
          wrong: { 0: "This is the non-controlling interest at acquisition, without its 20% share of the post-acquisition profits.", 1: "This adds 20% of all Ostrey's retained earnings ($230,000), including the pre-acquisition $150,000.", 3: "This is 20% of Ostrey's net assets at the reporting date ($480,000), the share-of-net-assets method, but the scenario uses fair value." },
          why: "Non-controlling interest = fair value at acquisition $110,000 + 20% of post-acquisition retained earnings ($230,000 - $150,000 = $80,000) = $110,000 + $16,000 = $126,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-01-4", type: "num", marks: 3, diff: 3,
          stem: "What are the consolidated retained earnings at 31 December 20X6? Give your answer to the nearest $.",
          answer: { value: 668000, dp: 0, unit: "$" },
          steps: [
            "Ostrey's post-acquisition retained earnings = $230,000 - $150,000 = $80,000.",
            "Group share = 80% x $80,000 = $64,000.",
            "Unrealised profit: goods held at transfer price = $60,000 x 1/2 = $30,000; profit in them = $30,000 x 25/125 = $6,000.",
            "Halvern is the seller, so the $6,000 comes off the group's retained earnings in full.",
            "Consolidated retained earnings = $610,000 + $64,000 - $6,000 = $668,000."
          ],
          why: "Group retained earnings are the parent's own, plus its share of the subsidiary's post-acquisition retained earnings, less the unrealised profit on goods the parent sold within the group.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What is inventory in the consolidated statement of financial position at 31 December 20X6?",
          options: ["$152,500", "$154,000", "$160,000", "$148,000"],
          answer: 1,
          wrong: { 0: "This takes 25% of the $30,000 as the profit, treating the mark-up on cost as a margin on selling price.", 2: "This adds the two inventories without removing the unrealised profit.", 3: "This removes the profit on all $60,000 of intra-group sales, though half of the goods have been sold outside the group." },
          why: "Only the goods still in the group carry unrealised profit: $30,000 x 25/125 = $6,000. Inventory = $90,000 + $70,000 - $6,000 = $154,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-01-6", type: "mc", marks: 2, diff: 2,
          stem: "What is property, plant and equipment in the consolidated statement of financial position at 31 December 20X6?",
          options: ["$1,110,000", "$1,150,000", "$1,072,000", "$1,160,000"],
          answer: 3,
          wrong: { 0: "This leaves out the $50,000 fair value uplift on Ostrey's land, which the group still holds.", 1: "This adds only 80% of the land uplift; the subsidiary's assets, uplift included, are consolidated in full.", 2: "This adds only 80% of Ostrey's assets and uplift; consolidation adds 100% and shows the other 20% as the non-controlling interest." },
          why: "Consolidation adds all of the subsidiary's assets at their fair value: $720,000 + $390,000 + $50,000 land uplift = $1,160,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-01-7", type: "num", marks: 1, diff: 1,
          stem: "What are trade receivables in the consolidated statement of financial position at 31 December 20X6? Give your answer to the nearest $.",
          answer: { value: 114000, dp: 0, unit: "$" },
          steps: [
            "Total of both companies = $85,000 + $47,000 = $132,000.",
            "Remove the $18,000 Ostrey owes Halvern, an amount owed within the group.",
            "Consolidated trade receivables = $132,000 - $18,000 = $114,000."
          ],
          why: "The group cannot owe itself money, so the intra-group receivable and the matching payable are both removed.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-h1-02", area: "h", o: ["h1e", "i2a"],
      scenario: "Brackwell Co bought 75% of the ordinary shares of Selbourne Co on 1 April 20X7. Both companies prepare statements to 31 December, and Selbourne's revenue, expenses and tax arise evenly through the year. After the acquisition Brackwell sold goods to Selbourne for $48,000, earning a gross margin of 20% on the selling price. At 31 December 20X7 Selbourne still held $15,000 of these goods, at their transfer price. There were no other intra-group transactions, and goodwill has not been impaired. The statements of profit or loss for the year are below.",
      table: { caption: "Statements of profit or loss for the year to 31 December 20X7", head: ["Item", "Brackwell Co $", "Selbourne Co $"], rows: [["Revenue", 900000, 480000], ["Cost of sales", "(540,000)", "(288,000)"], ["Gross profit", 360000, 192000], ["Operating expenses", "(150,000)", "(72,000)"], ["Profit before tax", 210000, 120000], ["Tax", "(50,000)", "(24,000)"], ["Profit for the year", 160000, 96000]] },
      items: [
        {
          id: "mtq-h1-02-1", type: "mc", marks: 2, diff: 2,
          stem: "What is revenue in the consolidated statement of profit or loss for the year to 31 December 20X7?",
          options: ["$1,260,000", "$1,212,000", "$1,332,000", "$1,122,000"],
          answer: 1,
          wrong: { 0: "This includes nine months of Selbourne's revenue but leaves in the $48,000 of intra-group sales.", 2: "This includes all twelve months of Selbourne's revenue, though it was a subsidiary for only nine.", 3: "This adds only 75% of Selbourne's post-acquisition revenue; consolidation adds 100% of each line." },
          why: "Selbourne is included from 1 April: $480,000 x 9/12 = $360,000. Revenue = $900,000 + $360,000 - $48,000 intra-group sales = $1,212,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the unrealised profit in Selbourne's inventory at 31 December 20X7?",
          options: ["$2,500", "$9,600", "$15,000", "$3,000"],
          answer: 3,
          wrong: { 0: "This treats the 20% as a mark-up on cost ($15,000 x 20/120), but it is a margin on the selling price.", 1: "This takes 20% of all $48,000 of intra-group sales, though most of the goods have been sold outside the group.", 2: "This is the whole transfer price of the goods still held, not the profit in it." },
          why: "Unrealised profit is the profit in goods still held within the group: $15,000 x 20% margin = $3,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-02-3", type: "num", marks: 3, diff: 3,
          stem: "What is cost of sales in the consolidated statement of profit or loss for the year to 31 December 20X7? Give your answer to the nearest $.",
          answer: { value: 711000, dp: 0, unit: "$" },
          steps: [
            "Selbourne for nine months: $288,000 x 9/12 = $216,000.",
            "Add Brackwell: $540,000 + $216,000 = $756,000.",
            "Remove the intra-group purchases: $756,000 - $48,000 = $708,000.",
            "Add the unrealised profit, which reduces closing inventory: $708,000 + $3,000 = $711,000."
          ],
          why: "Intra-group sales come out of cost of sales as well as revenue, and the unrealised profit is added to cost of sales because it lowers the group's closing inventory.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-02-4", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about Brackwell's consolidated statement of profit or loss true or false?",
          rows: ["Selbourne's income and expenses are included only from 1 April 20X7", "The unrealised profit reduces the profit attributable to the non-controlling interest", "The intra-group sales are removed from both revenue and cost of sales", "Selbourne's profit for January to March is part of the group's profit for the year"],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "A subsidiary's results are consolidated from the date control passes, so profit before 1 April is pre-acquisition. The unrealised profit arose in Brackwell, the seller, so it falls wholly on the parent's owners, not on the non-controlling interest.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-02-5", type: "mc", marks: 2, diff: 2,
          stem: "What is the profit for the year attributable to the non-controlling interest?",
          options: ["$24,000", "$17,250", "$54,000", "$18,000"],
          answer: 3,
          wrong: { 0: "This takes 25% of Selbourne's profit for all twelve months, including the pre-acquisition three.", 1: "This deducts the unrealised profit from Selbourne's profit, but Brackwell made the sale, so it falls on the parent.", 2: "This is the parent's 75% share of Selbourne's post-acquisition profit, not the non-controlling 25%." },
          why: "Selbourne's post-acquisition profit = $96,000 x 9/12 = $72,000; the non-controlling interest's share = 25% x $72,000 = $18,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-02-6", type: "num", marks: 2, diff: 3,
          stem: "What is the consolidated profit for the year attributable to the owners of Brackwell Co? Give your answer to the nearest $.",
          answer: { value: 211000, dp: 0, unit: "$" },
          steps: [
            "Consolidated gross profit = $1,212,000 - $711,000 = $501,000.",
            "Operating expenses = $150,000 + $72,000 x 9/12 = $204,000; tax = $50,000 + $24,000 x 9/12 = $68,000.",
            "Consolidated profit for the year = $501,000 - $204,000 - $68,000 = $229,000.",
            "Attributable to the owners of Brackwell = $229,000 - $18,000 non-controlling interest = $211,000.",
            "Check: $160,000 - $3,000 unrealised profit + 75% x $72,000 = $211,000."
          ],
          why: "The consolidated profit for the year is split between the non-controlling interest (its share of the subsidiary's post-acquisition profit) and the owners of the parent, who bear the whole unrealised profit on the parent's sales.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-02-7", type: "num", marks: 2, diff: 2,
          stem: "Brackwell's own gross profit margin for the year is 40.0%. What is the group's gross profit margin in the consolidated statement of profit or loss? Give your answer as a percentage to one decimal place.",
          answer: { value: 41.3, dp: 1, unit: "%" },
          steps: [
            "Consolidated gross profit = $1,212,000 - $711,000 = $501,000.",
            "Gross profit margin = $501,000 ÷ $1,212,000 x 100 = 41.34%.",
            "To one decimal place: 41.3%."
          ],
          why: "Gross profit margin is gross profit as a percentage of revenue. Removing the same $48,000 from revenue and cost of sales leaves gross profit unchanged but shrinks revenue, so the group margin is a little above the companies' own 40%.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-h1-03", area: "h", o: ["h1c", "h1d"],
      scenario: "On 1 January 20X5 Ardley Co bought 800,000 of the 1,000,000 $1 ordinary shares of Brenton Co for $2,600,000 in cash, shown as the investment below. The non-controlling interest is measured at fair value, which was $600,000 at acquisition. Brenton's retained earnings were then $900,000, and its land was worth $300,000 more than its carrying amount; the land is still held and Brenton has not recorded the uplift. Goodwill has been impaired by $100,000 in total since acquisition. During 20X8 Brenton sold goods to Ardley for $200,000 at cost plus 25%; at 31 December 20X8 Ardley still holds $100,000 of them, at their transfer price. At that date Ardley's receivables include $70,000 due from Brenton, and Brenton's payables include $50,000 due to Ardley: Brenton sent Ardley $20,000 in cash on 30 December, which Ardley received on 2 January 20X9.",
      table: { caption: "Statements of financial position at 31 December 20X8", head: ["Item", "Ardley Co $'000", "Brenton Co $'000"], rows: [["Investment in Brenton", 2600, "-"], ["Property, plant and equipment", 4200, 2100], ["Inventory", 640, 380], ["Trade receivables", 520, 310], ["Cash", 180, 90], ["Share capital ($1 shares)", 2000, 1000], ["Retained earnings", 4700, 1400], ["Trade payables", 1440, 480]] },
      items: [
        {
          id: "mtq-h1-03-1", type: "fill", marks: 11, diff: 3, unit: "$'000",
          stem: "Complete the goodwill working and the consolidated statement of financial position of the Ardley group at 31 December 20X8.",
          lines: [
            { t: "Goodwill", head: true },
            { t: "Consideration paid in cash", v: 2600 },
            { t: "Non-controlling interest at acquisition, at fair value", gap: { value: 600, dp: 0 } },
            { t: "Brenton's net assets at acquisition: share capital", gap: { value: 1000, dp: 0 } },
            { t: "Brenton's net assets at acquisition: retained earnings", gap: { value: 900, dp: 0 } },
            { t: "Brenton's net assets at acquisition: fair value adjustment to land", gap: { value: 300, dp: 0 } },
            { t: "The net assets at acquisition are", gap: { choose: ["Added", "Deducted"], answer: 1 } },
            { t: "Goodwill at acquisition", gap: { value: 1000, dp: 0 }, total: true },
            { t: "Impairment to 31 December 20X8", gap: { value: 100, dp: 0 } },
            { t: "Consolidated statement of financial position at 31 December 20X8", head: true },
            { t: "Goodwill", gap: { value: 900, dp: 0 } },
            { t: "Property, plant and equipment", gap: { value: 6600, dp: 0 } },
            { t: "Inventory", gap: { value: 1000, dp: 0 } },
            { t: "Trade receivables", gap: { value: 760, dp: 0 } },
            { t: "Cash", gap: { value: 290, dp: 0 } },
            { t: "Total assets", gap: { value: 9550, dp: 0 }, total: true },
            { t: "Share capital", v: 2000 },
            { t: "Retained earnings", gap: { value: 5004, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 676, dp: 0 } },
            { t: "Total equity", gap: { value: 7680, dp: 0 }, total: true },
            { t: "Trade payables", gap: { value: 1870, dp: 0 } },
            { t: "Total equity and liabilities", gap: { value: 9550, dp: 0 }, total: true }
          ],
          steps: [
            "Goodwill: consideration 2,600 + non-controlling interest 600 = 3,200, less net assets at acquisition (1,000 + 900 + 300 = 2,200) = 1,000; less impairment 100 = 900.",
            "Property, plant and equipment = 4,200 + 2,100 + 300 land uplift = 6,600.",
            "Unrealised profit: goods held 100 x 25/125 = 20. Brenton made the sale, so it comes off Brenton's post-acquisition profit. Inventory = 640 + 380 - 20 = 1,000.",
            "Cash in transit: Ardley's receivable falls by 20 to 50 and group cash rises by 20; the matching 50 then cancels. Receivables = 520 + 310 - 70 = 760; cash = 180 + 90 + 20 = 290; payables = 1,440 + 480 - 50 = 1,870.",
            "Brenton's post-acquisition retained earnings = 1,400 - 900 - 20 = 480.",
            "Retained earnings = 4,700 + 80% x 480 (384) - 80% x 100 impairment (80) = 5,004.",
            "Non-controlling interest = 600 + 20% x 480 (96) - 20% x 100 impairment (20) = 676.",
            "Total assets = 900 + 6,600 + 1,000 + 760 + 290 = 9,550. Equity = 2,000 + 5,004 + 676 = 7,680; plus payables 1,870 = 9,550, so the statement balances."
          ],
          why: "Goodwill is consideration plus the non-controlling interest less the fair value of net assets acquired. The subsidiary's assets are added in full, intra-group balances cancel once the cash in transit is put into cash, and the unrealised profit, made by the subsidiary, and the impairment under the fair value method are shared 80:20.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-03-2", type: "mc", marks: 2, diff: 3,
          stem: "Suppose Ardley had chosen to measure the non-controlling interest at its share of Brenton's net assets instead. What would the non-controlling interest have been at 31 December 20X8?",
          options: ["$536,000", "$540,000", "$476,000", "$516,000"],
          answer: 0,
          wrong: { 1: "This leaves out the $20,000 unrealised profit, which Brenton made and which reduces its net assets.", 2: "This leaves out the $300,000 fair value uplift on Brenton's land.", 3: "This also charges 20% of the goodwill impairment; under this method goodwill is the parent's alone, so its impairment falls only on the parent." },
          why: "Under the share-of-net-assets method the non-controlling interest is 20% of Brenton's net assets at fair value at the reporting date: 20% x (1,000,000 + 1,400,000 + 300,000 - 20,000) = 20% x $2,680,000 = $536,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-03-3", type: "match", marks: 2, diff: 2,
          stem: "Is each of these a correct step in preparing the Ardley group's consolidated statement of financial position?",
          rows: ["Add the $20,000 cash in transit to the group's cash", "Charge all of the unrealised profit in Ardley's closing inventory to Ardley's retained earnings", "Include all of Brenton's property, plant and equipment, not 80% of it", "Show Ardley's investment in Brenton as a non-current asset of the group"],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "Cash in transit is group cash. Brenton made the unrealised profit, so the non-controlling interest bears 20% of it. A subsidiary's assets are added in full. The investment is replaced by goodwill and never appears in the group statement.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-h1-04", area: "h", o: ["h1b", "h1c", "h1d"],
      scenario: "On 1 April 20X7 Corwen Co bought 480,000 of the 800,000 $1 ordinary shares of Dunmere Co. It paid $900,000 in cash, which is the investment shown below, and issued one new Corwen $1 share for every two Dunmere shares bought, when a Corwen share was worth $4.50; the share issue has not yet been recorded. The non-controlling interest is measured at its share of net assets. Dunmere made a profit of $480,000 in the year to 31 December 20X7, earned evenly. At acquisition Dunmere's plant was worth $200,000 more than its carrying amount, with a remaining life of five years. After the acquisition Corwen sold goods to Dunmere for $150,000 at a gross margin of 20%; Dunmere holds $60,000 of them at their transfer price at 31 December 20X7, when it owes Corwen $45,000, as both companies' records show.",
      table: { caption: "Statements of financial position at 31 December 20X7", head: ["Item", "Corwen Co $'000", "Dunmere Co $'000"], rows: [["Investment in Dunmere", 900, "-"], ["Property, plant and equipment", 3500, 2040], ["Inventory", 420, 310], ["Trade receivables", 380, 250], ["Cash", 260, 120], ["Share capital ($1 shares)", 2000, 800], ["Share premium", 500, "-"], ["Retained earnings", 2280, 1560], ["Trade payables", 680, 360]] },
      items: [
        {
          id: "mtq-h1-04-1", type: "fill", marks: 11, diff: 3, unit: "$'000",
          stem: "Complete the workings and the consolidated statement of financial position of the Corwen group at 31 December 20X7.",
          lines: [
            { t: "Workings", head: true },
            { t: "Dunmere's retained earnings at 1 April 20X7", gap: { value: 1200, dp: 0 } },
            { t: "Extra depreciation on the plant's fair value adjustment to 31 December 20X7", gap: { value: 30, dp: 0 } },
            { t: "The shares Corwen issued are measured at", gap: { choose: ["Their nominal value", "Their fair value on 1 April 20X7"], answer: 1 } },
            { t: "Consolidated statement of financial position at 31 December 20X7", head: true },
            { t: "Goodwill", gap: { value: 660, dp: 0 } },
            { t: "Property, plant and equipment", gap: { value: 5710, dp: 0 } },
            { t: "Inventory", gap: { value: 718, dp: 0 } },
            { t: "Trade receivables", gap: { value: 585, dp: 0 } },
            { t: "Cash", gap: { value: 380, dp: 0 } },
            { t: "Total assets", gap: { value: 8053, dp: 0 }, total: true },
            { t: "Share capital", gap: { value: 2240, dp: 0 } },
            { t: "Share premium", gap: { value: 1340, dp: 0 } },
            { t: "Retained earnings", gap: { value: 2466, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 1012, dp: 0 } },
            { t: "Total equity", gap: { value: 7058, dp: 0 }, total: true },
            { t: "Trade payables", gap: { value: 995, dp: 0 } },
            { t: "Total equity and liabilities", gap: { value: 8053, dp: 0 }, total: true }
          ],
          steps: [
            "Retained earnings at acquisition = 1,560 - 480 x 9/12 (360) = 1,200.",
            "Extra depreciation = 200 / 5 years x 9/12 = 30.",
            "Share issue: 480,000 / 2 = 240,000 shares x $4.50 = 1,080: share capital 240, share premium 840. Consideration = 900 + 1,080 = 1,980.",
            "Net assets at acquisition = 800 + 1,200 + 200 = 2,200; non-controlling interest at acquisition = 40% x 2,200 = 880.",
            "Goodwill = 1,980 + 880 - 2,200 = 660.",
            "Property, plant and equipment = 3,500 + 2,040 + 200 - 30 = 5,710.",
            "Unrealised profit = 60 x 20% = 12 (Corwen sold). Inventory = 420 + 310 - 12 = 718.",
            "Receivables = 380 + 250 - 45 = 585; cash = 260 + 120 = 380; payables = 680 + 360 - 45 = 995.",
            "Dunmere's post-acquisition profit = 360 - 30 = 330. Retained earnings = 2,280 + 60% x 330 (198) - 12 = 2,466.",
            "Non-controlling interest = 880 + 40% x 330 = 1,012 (check: 40% x (800 + 1,560 + 200 - 30) = 40% x 2,530 = 1,012).",
            "Share capital = 2,000 + 240 = 2,240; share premium = 500 + 840 = 1,340.",
            "Total assets = 660 + 5,710 + 718 + 585 + 380 = 8,053. Equity = 2,240 + 1,340 + 2,466 + 1,012 = 7,058; plus payables 995 = 8,053, so the statement balances."
          ],
          why: "Only Dunmere's profit after 1 April is post-acquisition. Shares given as consideration are measured at fair value, split between share capital and share premium. The plant uplift is depreciated from acquisition and shared with the non-controlling interest; the unrealised profit, made by Corwen, falls on the group alone.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-04-2", type: "mc", marks: 2, diff: 1,
          stem: "Corwen Co also holds shares in four other companies. Which of them is a subsidiary of Corwen?",
          options: ["Rendle Co: 45% of the votes, with the other 55% held by one other investor", "Stoke Co: 30% of the votes and two of the nine seats on its board", "Tarrant Co: 15% of the shares, held to earn dividends", "Ulvery Co: 40% of the votes and the right to appoint most of its board"],
          answer: 3,
          wrong: { 0: "Another investor holds most of the votes, so Corwen does not control Rendle; it may have significant influence.", 1: "30% with a minority of board seats gives significant influence, which makes Stoke an associate, not a subsidiary.", 2: "A small holding with no influence is a trade investment." },
          why: "A subsidiary is an entity the parent controls. The right to appoint most of the board gives Corwen power over Ulvery, even with under half of the votes.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-04-3", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about the Corwen group's consolidated statement of financial position at 31 December 20X7 true?",
          rows: ["Dunmere's profit for January to March 20X7 is part of the group's retained earnings", "The extra depreciation on the plant's fair value adjustment is shared with the non-controlling interest", "The unrealised profit in Dunmere's closing inventory reduces the non-controlling interest", "The $45,000 Dunmere owes Corwen is removed from both receivables and payables"],
          cols: ["Yes", "No"],
          answer: [1, 0, 1, 0],
          why: "Profit before 1 April is pre-acquisition and sits in the net assets acquired. The extra depreciation reduces Dunmere's post-acquisition profit, which is shared 60:40. Corwen made the unrealised profit, so the group bears it alone. Intra-group balances cancel on both sides.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-h1-05", area: "h", o: ["h1c", "h1d"],
      scenario: "On 1 January 20X4 Elmstead Co bought 900,000 of the 1,200,000 $1 ordinary shares of Farrow Co. It paid $1,500,000 in cash and issued 300,000 of its own $1 shares, worth $5.00 each; both are recorded in the investment below. The non-controlling interest is measured at fair value, $900,000 at acquisition. Farrow's retained earnings were then $1,000,000, and a building was worth $400,000 more than its carrying amount, with 20 years of life left; Farrow has not recorded the uplift. Goodwill has been impaired by $200,000 in total. In 20X6 Elmstead sold goods to Farrow for $240,000 at cost plus 20%, and Farrow holds half of them at 31 December 20X6. At that date Elmstead's receivables include $95,000 due from Farrow; Farrow's payables show $65,000 due to Elmstead, because Farrow's payment of $30,000 on 31 December reached Elmstead in January.",
      table: { caption: "Statements of financial position at 31 December 20X6", head: ["Item", "Elmstead Co $'000", "Farrow Co $'000"], rows: [["Investment in Farrow", 3000, "-"], ["Property, plant and equipment", 5200, 3100], ["Inventory", 860, 540], ["Trade receivables", 740, 420], ["Cash", 150, 60], ["Share capital ($1 shares)", 3000, 1200], ["Share premium", 1800, "-"], ["Retained earnings", 3950, 1800], ["Trade payables", 1200, 1120]] },
      items: [
        {
          id: "mtq-h1-05-1", type: "fill", marks: 6, diff: 2, unit: "$'000",
          stem: "Complete the workings for goodwill and for the non-controlling interest at 31 December 20X6.",
          lines: [
            { t: "Goodwill", head: true },
            { t: "Consideration: cash", v: 1500 },
            { t: "Consideration: shares", gap: { value: 1500, dp: 0 } },
            { t: "Non-controlling interest at acquisition", gap: { value: 900, dp: 0 } },
            { t: "Farrow's share capital", gap: { value: 1200, dp: 0 } },
            { t: "Farrow's retained earnings at acquisition", gap: { value: 1000, dp: 0 } },
            { t: "Fair value adjustment to the building", gap: { value: 400, dp: 0 } },
            { t: "The net assets at acquisition are", gap: { choose: ["Added", "Deducted"], answer: 1 } },
            { t: "Goodwill at acquisition", gap: { value: 1300, dp: 0 }, total: true },
            { t: "Impairment to date", gap: { value: 200, dp: 0 } },
            { t: "Goodwill at 31 December 20X6", gap: { value: 1100, dp: 0 }, total: true },
            { t: "Non-controlling interest", head: true },
            { t: "At acquisition", v: 900 },
            { t: "Share of Farrow's post-acquisition retained earnings, after the extra depreciation on the building", gap: { value: 185, dp: 0 } },
            { t: "Share of the goodwill impairment", gap: { value: 50, dp: 0 } },
            { t: "Non-controlling interest at 31 December 20X6", gap: { value: 1035, dp: 0 }, total: true }
          ],
          steps: [
            "Shares issued = 300,000 x $5.00 = 1,500.",
            "Net assets at acquisition = 1,200 + 1,000 + 400 = 2,600.",
            "Goodwill = 1,500 + 1,500 + 900 - 2,600 = 1,300; less impairment 200 = 1,100.",
            "Extra depreciation on the building = 400 / 20 = 20 a year x 3 years (20X4 to 20X6) = 60.",
            "Farrow's post-acquisition retained earnings = 1,800 - 1,000 - 60 = 740 (the unrealised profit is Elmstead's, so it is not deducted here).",
            "Share = 25% x 740 = 185; share of impairment = 25% x 200 = 50.",
            "Non-controlling interest = 900 + 185 - 50 = 1,035."
          ],
          why: "Under the fair value method the non-controlling interest starts at its fair value, takes its share of the subsidiary's post-acquisition profit, after the extra depreciation on the fair value uplift, and bears its share of the goodwill impairment.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-05-2", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Complete these lines of the consolidated statement of financial position at 31 December 20X6.",
          lines: [
            { t: "Property, plant and equipment", gap: { value: 8640, dp: 0 } },
            { t: "Unrealised profit deducted from inventory", gap: { value: 20, dp: 0 } },
            { t: "Inventory", gap: { value: 1380, dp: 0 } },
            { t: "Intra-group receivable removed", gap: { value: 95, dp: 0 } },
            { t: "Trade receivables", gap: { value: 1065, dp: 0 } },
            { t: "Cash", gap: { value: 240, dp: 0 } },
            { t: "Total current assets", gap: { value: 2685, dp: 0 }, total: true },
            { t: "Trade payables", gap: { value: 2255, dp: 0 } }
          ],
          steps: [
            "Property, plant and equipment = 5,200 + 3,100 + 400 uplift - 60 depreciation on it = 8,640.",
            "Goods Farrow still holds = 240 / 2 = 120 at transfer price; profit in them = 120 x 20/120 = 20.",
            "Inventory = 860 + 540 - 20 = 1,380.",
            "Cash in transit 30 goes to group cash, leaving Elmstead's receivable at 65 to cancel against Farrow's payable: receivables = 740 + 420 - 95 = 1,065.",
            "Cash = 150 + 60 + 30 = 240. Total current assets = 1,380 + 1,065 + 240 = 2,685.",
            "Trade payables = 1,200 + 1,120 - 65 = 2,255.",
            "Check the whole statement: retained earnings 3,950 + 75% x 740 - 75% x 200 - 20 = 4,335; assets 1,100 + 8,640 + 2,685 = 12,425 = equity 3,000 + 1,800 + 4,335 + 1,035 + payables 2,255."
          ],
          why: "Unrealised profit on a mark-up of 20% on cost is 20/120 of the goods' transfer price. Cash in transit is moved into cash first; the intra-group receivable and payable then agree and both are removed.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-05-3", type: "mc", marks: 2, diff: 3,
          stem: "In 20X7 Farrow sells goods to Elmstead for $150,000 at cost plus 25%, and at 31 December 20X7 Elmstead still holds all of them. By how much does the unrealised profit on these goods reduce the consolidated retained earnings at 31 December 20X7?",
          options: ["$30,000", "$37,500", "$22,500", "$28,125"],
          answer: 2,
          wrong: { 0: "This is the whole unrealised profit. Farrow, the subsidiary, made the sale, so the non-controlling interest bears 25% of it.", 1: "This treats the 25% mark-up on cost as a margin on the selling price and charges all of it to the group.", 3: "This takes the group's 75% share, but of 25% of the selling price; a mark-up of 25% on cost is 25/125 of the selling price." },
          why: "Unrealised profit = $150,000 x 25/125 = $30,000. Farrow made the sale, so it reduces Farrow's post-acquisition profit, which is shared 75:25: consolidated retained earnings fall by 75% x $30,000 = $22,500.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h1-05-4", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about the Elmstead group's consolidated statement of financial position true?",
          rows: ["Farrow's share capital of $1,200,000 is part of consolidated equity", "Consolidated share capital includes the 300,000 shares Elmstead issued to buy Farrow", "The extra depreciation on the building reduces the non-controlling interest", "The unrealised profit in Farrow's closing inventory reduces the non-controlling interest"],
          cols: ["Yes", "No"],
          answer: [1, 0, 0, 1],
          why: "A subsidiary's share capital is cancelled against the investment in the goodwill working; the parent's shares, including those issued for the acquisition, are group equity. The extra depreciation lowers Farrow's post-acquisition profit, which the non-controlling interest shares; Elmstead's unrealised profit does not touch it.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-h1-06", area: "h", o: ["h1c", "h1d"],
      scenario: "On 1 April 20X8 Grantley Co bought 1,600,000 of the 2,000,000 $1 ordinary shares of Hollins Co. It paid $2,000,000 in cash and issued 400,000 of its own $1 shares, worth $3.50 each; both are recorded in the investment below. The non-controlling interest is measured at fair value, $1,000,000 at acquisition. Hollins made a profit of $720,000 in the year to 30 September 20X8, earned evenly. At acquisition Hollins' land was worth $300,000 more than its carrying amount; it is still held and the uplift is not recorded. Goodwill has not been impaired. After the acquisition Hollins sold goods to Grantley for $400,000 at a gross margin of 25%; at 30 September 20X8 Grantley holds $160,000 of them, at their transfer price, and owes Hollins $85,000, as both companies' records show.",
      table: { caption: "Statements of financial position at 30 September 20X8", head: ["Item", "Grantley Co $'000", "Hollins Co $'000"], rows: [["Investment in Hollins", 3400, "-"], ["Property, plant and equipment", 6100, 3600], ["Inventory", 720, 480], ["Trade receivables", 560, 390], ["Cash", 220, 150], ["Share capital ($1 shares)", 4000, 2000], ["Share premium", 1800, "-"], ["Retained earnings", 3900, 2160], ["Trade payables", 1300, 460]] },
      items: [
        {
          id: "mtq-h1-06-1", type: "fill", marks: 11, diff: 3, unit: "$'000",
          stem: "Complete the workings and the consolidated statement of financial position of the Grantley group at 30 September 20X8.",
          lines: [
            { t: "Workings", head: true },
            { t: "Hollins' retained earnings at 1 April 20X8", gap: { value: 1800, dp: 0 } },
            { t: "Hollins' net assets at acquisition, at fair value", gap: { value: 4100, dp: 0 } },
            { t: "Unrealised profit in Grantley's inventory", gap: { value: 40, dp: 0 } },
            { t: "Hollins' post-acquisition profit, after the unrealised profit", gap: { value: 320, dp: 0 } },
            { t: "The unrealised profit is shared with the non-controlling interest, because the seller is", gap: { choose: ["Grantley Co, the parent", "Hollins Co, the subsidiary"], answer: 1 } },
            { t: "Consolidated statement of financial position at 30 September 20X8", head: true },
            { t: "Goodwill", gap: { value: 300, dp: 0 } },
            { t: "Property, plant and equipment", gap: { value: 10000, dp: 0 } },
            { t: "Inventory", gap: { value: 1160, dp: 0 } },
            { t: "Trade receivables", gap: { value: 865, dp: 0 } },
            { t: "Cash", gap: { value: 370, dp: 0 } },
            { t: "Total assets", gap: { value: 12695, dp: 0 }, total: true },
            { t: "Share capital", v: 4000 },
            { t: "Share premium", v: 1800 },
            { t: "Retained earnings", gap: { value: 4156, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 1064, dp: 0 } },
            { t: "Total equity", gap: { value: 11020, dp: 0 }, total: true },
            { t: "Trade payables", gap: { value: 1675, dp: 0 } },
            { t: "Total equity and liabilities", gap: { value: 12695, dp: 0 }, total: true }
          ],
          steps: [
            "Retained earnings at acquisition = 2,160 - 720 x 6/12 (360) = 1,800.",
            "Net assets at acquisition = 2,000 + 1,800 + 300 = 4,100.",
            "Consideration = 2,000 + 400,000 x $3.50 (1,400) = 3,400. Goodwill = 3,400 + 1,000 - 4,100 = 300.",
            "Unrealised profit = 160 x 25% margin = 40. Hollins sold, so post-acquisition profit = 360 - 40 = 320.",
            "Property, plant and equipment = 6,100 + 3,600 + 300 = 10,000. Inventory = 720 + 480 - 40 = 1,160.",
            "Receivables = 560 + 390 - 85 = 865; cash = 220 + 150 = 370; payables = 1,300 + 460 - 85 = 1,675.",
            "Retained earnings = 3,900 + 80% x 320 (256) = 4,156. Non-controlling interest = 1,000 + 20% x 320 (64) = 1,064.",
            "Total assets = 300 + 10,000 + 1,160 + 865 + 370 = 12,695. Equity = 4,000 + 1,800 + 4,156 + 1,064 = 11,020; plus payables 1,675 = 12,695, so the statement balances."
          ],
          why: "Hollins joined the group half way through the year, so half its profit is pre-acquisition and sits in the net assets acquired. The unrealised profit arose in Hollins, the seller, so it reduces Hollins' post-acquisition profit, which is shared 80:20.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-06-2", type: "mc", marks: 2, diff: 3,
          stem: "Suppose Grantley, not Hollins, had made the same intra-group sales at the same margin, with the same goods still held. What would the consolidated retained earnings have been at 30 September 20X8?",
          options: ["$4,148,000", "$4,188,000", "$4,436,000", "$4,220,000"],
          answer: 0,
          wrong: { 1: "This leaves out the $40,000 unrealised profit, which must still be removed whichever company sold.", 2: "This takes 80% of Hollins' profit for the whole year, including the six months before acquisition.", 3: "This adds all of Hollins' post-acquisition profit; the group takes only its 80% share." },
          why: "With the parent as seller the unrealised profit falls on the group alone: 3,900,000 + 80% x 360,000 post-acquisition profit - 40,000 = 3,900,000 + 288,000 - 40,000 = $4,148,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-06-3", type: "match", marks: 2, diff: 2,
          stem: "Is each of these part of the Grantley group's consolidated statement of financial position at 30 September 20X8?",
          rows: ["The $300,000 fair value uplift on Hollins' land", "Hollins' profit for October 20X7 to March 20X8, within group retained earnings", "The $85,000 Grantley owes Hollins, within trade payables", "The 400,000 shares Grantley issued to buy Hollins, within share capital"],
          cols: ["Yes", "No"],
          answer: [0, 1, 1, 0],
          why: "The land is consolidated at its fair value at acquisition. Profit before 1 April is pre-acquisition. A balance between group companies cancels. The parent's shares issued as consideration are group share capital.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-h1-07", area: "h", o: ["h1e"],
      scenario: "Kestle Co bought 70% of the ordinary shares of Lanmore Co on 1 May 20X9. Both prepare statements to 31 December, and Lanmore's income and expenses arise evenly through the year. At acquisition Lanmore's plant was worth $120,000 more than its carrying amount, with four years of life left; the extra depreciation is charged to operating expenses. The non-controlling interest is measured at fair value, and goodwill was impaired by $25,000 in 20X9, also charged to operating expenses. After the acquisition Lanmore sold goods to Kestle for $240,000 at cost plus 20%; Kestle still holds $90,000 of them at their transfer price at 31 December 20X9. There were no other intra-group transactions.",
      table: { caption: "Statements of profit or loss for the year to 31 December 20X9", head: ["Item", "Kestle Co $'000", "Lanmore Co $'000"], rows: [["Revenue", 4200, 1800], ["Cost of sales", "(2,520)", "(1,080)"], ["Gross profit", 1680, 720], ["Operating expenses", "(720)", "(300)"], ["Profit before tax", 960, 420], ["Tax", "(230)", "(90)"], ["Profit for the year", 730, 330]] },
      items: [
        {
          id: "mtq-h1-07-1", type: "fill", marks: 11, diff: 3, unit: "$'000",
          stem: "Complete the workings and the consolidated statement of profit or loss of the Kestle group for the year to 31 December 20X9.",
          lines: [
            { t: "Workings", head: true },
            { t: "Lanmore's revenue included", gap: { value: 1200, dp: 0 } },
            { t: "Intra-group sales removed", gap: { value: 240, dp: 0 } },
            { t: "Unrealised profit in Kestle's closing inventory", gap: { value: 15, dp: 0 } },
            { t: "Unrealised profit: added to or deducted from cost of sales", gap: { choose: ["Added", "Deducted"], answer: 0 } },
            { t: "Extra depreciation on the plant's fair value adjustment", gap: { value: 20, dp: 0 } },
            { t: "Lanmore's post-acquisition profit after every adjustment the non-controlling interest shares, the goodwill impairment included", gap: { value: 160, dp: 0 } },
            { t: "Consolidated statement of profit or loss for the year to 31 December 20X9", head: true },
            { t: "Revenue", gap: { value: 5160, dp: 0 } },
            { t: "Cost of sales (deducted)", gap: { value: 3015, dp: 0 } },
            { t: "Gross profit", gap: { value: 2145, dp: 0 }, total: true },
            { t: "Operating expenses (deducted)", gap: { value: 965, dp: 0 } },
            { t: "Profit before tax", gap: { value: 1180, dp: 0 }, total: true },
            { t: "Tax (deducted)", gap: { value: 290, dp: 0 } },
            { t: "Profit for the year", gap: { value: 890, dp: 0 }, total: true },
            { t: "Profit for the year attributable to", head: true },
            { t: "Owners of Kestle Co", gap: { value: 842, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 48, dp: 0 } }
          ],
          steps: [
            "Lanmore is a subsidiary for 8 months (May to December): revenue 1,800 x 8/12 = 1,200; cost of sales 1,080 x 8/12 = 720; operating expenses 300 x 8/12 = 200; tax 90 x 8/12 = 60; profit 330 x 8/12 = 220.",
            "Unrealised profit = 90 x 20/120 = 15.",
            "Extra depreciation = 120 / 4 years x 8/12 = 20.",
            "Revenue = 4,200 + 1,200 - 240 = 5,160. Cost of sales = 2,520 + 720 - 240 + 15 = 3,015. Gross profit = 2,145.",
            "Operating expenses = 720 + 200 + 20 + 25 = 965. Profit before tax = 2,145 - 965 = 1,180. Tax = 230 + 60 = 290. Profit for the year = 890.",
            "Lanmore's adjusted profit = 220 - 15 unrealised profit - 20 depreciation - 25 impairment (shared under the fair value method) = 160; non-controlling interest = 30% x 160 = 48.",
            "Owners of Kestle = 890 - 48 = 842. Check: 730 + 70% x 160 (112) = 842."
          ],
          why: "Lanmore's results are added from 1 May only. Intra-group sales leave revenue and cost of sales; the unrealised profit raises cost of sales. Lanmore made that profit, and with the extra depreciation and, under the fair value method, the impairment it reduces the profit shared with the non-controlling interest.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-07-2", type: "mc", marks: 2, diff: 3,
          stem: "Suppose Kestle, not Lanmore, had made the same intra-group sales at the same mark-up, with the same goods still held. What would the profit for the year attributable to the non-controlling interest have been?",
          options: ["$60,000", "$66,000", "$52,500", "$99,000"],
          answer: 2,
          wrong: { 0: "This leaves out the non-controlling interest's 30% share of the $25,000 goodwill impairment, which it bears under the fair value method.", 1: "This is 30% of Lanmore's eight months' profit with no adjustments for the extra depreciation or the impairment.", 3: "This is 30% of Lanmore's profit for the whole year, including the four months before acquisition." },
          why: "With the parent as seller the unrealised profit falls on the owners of Kestle only. Non-controlling interest = 30% x (220,000 - 20,000 extra depreciation - 25,000 impairment) = 30% x 175,000 = $52,500.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-07-3", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about the Kestle group's consolidated statement of profit or loss for 20X9 true?",
          rows: ["The $240,000 intra-group sales are removed from both revenue and cost of sales", "Lanmore's tax for January to April 20X9 is part of the group's tax charge", "Part of the goodwill impairment is borne by the non-controlling interest", "The unrealised profit falls wholly on the owners of Kestle"],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "Equal amounts come out of revenue and cost of sales. Lanmore's results before 1 May are pre-acquisition, its tax included. Under the fair value method the impairment is shared. Lanmore, the seller, made the unrealised profit, so the non-controlling interest bears 30% of it.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-h1-08", area: "h", o: ["h1c", "h1e"],
      scenario: "Mabry Co bought 600,000 of the 1,000,000 $1 ordinary shares of Netherby Co on 1 October 20X8 for $2,000,000 in cash. Both prepare statements to 31 March, and Netherby's income and expenses arise evenly through the year. The non-controlling interest is measured at its share of net assets. Netherby's retained earnings were $1,600,000 at 31 March 20X9, and at acquisition its land was worth $100,000 more than its carrying amount; the land is still held. All year Mabry sold goods to Netherby at $30,000 a month, at a gross margin of 25%. At 31 March 20X9 Netherby holds $80,000 of goods bought from Mabry since 1 October, at their transfer price. There were no other intra-group transactions.",
      table: { caption: "Statements of profit or loss for the year to 31 March 20X9", head: ["Item", "Mabry Co $'000", "Netherby Co $'000"], rows: [["Revenue", 5600, 2400], ["Cost of sales", "(3,360)", "(1,440)"], ["Gross profit", 2240, 960], ["Operating expenses", "(980)", "(400)"], ["Profit before tax", 1260, 560], ["Tax", "(300)", "(120)"], ["Profit for the year", 960, 440]] },
      items: [
        {
          id: "mtq-h1-08-1", type: "fill", marks: 11, diff: 3, unit: "$'000",
          stem: "Complete the workings and the consolidated statement of profit or loss of the Mabry group for the year to 31 March 20X9.",
          lines: [
            { t: "Workings", head: true },
            { t: "Netherby's revenue included", gap: { value: 1200, dp: 0 } },
            { t: "Netherby's cost of sales included", gap: { value: 720, dp: 0 } },
            { t: "Netherby's operating expenses included", gap: { value: 200, dp: 0 } },
            { t: "Intra-group sales removed", gap: { value: 180, dp: 0 } },
            { t: "Unrealised profit in Netherby's closing inventory", gap: { value: 20, dp: 0 } },
            { t: "The unrealised profit is borne by", gap: { choose: ["The owners of Mabry only", "The owners of Mabry and the non-controlling interest"], answer: 0 } },
            { t: "Consolidated statement of profit or loss for the year to 31 March 20X9", head: true },
            { t: "Revenue", gap: { value: 6620, dp: 0 } },
            { t: "Cost of sales (deducted)", gap: { value: 3920, dp: 0 } },
            { t: "Gross profit", gap: { value: 2700, dp: 0 }, total: true },
            { t: "Operating expenses (deducted)", gap: { value: 1180, dp: 0 } },
            { t: "Profit before tax", gap: { value: 1520, dp: 0 }, total: true },
            { t: "Tax (deducted)", gap: { value: 360, dp: 0 } },
            { t: "Profit for the year", gap: { value: 1160, dp: 0 }, total: true },
            { t: "Profit for the year attributable to", head: true },
            { t: "Owners of Mabry Co", gap: { value: 1072, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 88, dp: 0 } }
          ],
          steps: [
            "Netherby is a subsidiary for 6 months (October to March): revenue 2,400 x 6/12 = 1,200; cost of sales 1,440 x 6/12 = 720; operating expenses 400 x 6/12 = 200; tax 120 x 6/12 = 60; profit 440 x 6/12 = 220.",
            "Only sales made after 1 October are intra-group: 30 x 6 months = 180. Sales before then were to a company outside the group and stay in.",
            "Unrealised profit = 80 x 25% margin = 20. Mabry sold, so it falls on the owners of Mabry only.",
            "Revenue = 5,600 + 1,200 - 180 = 6,620. Cost of sales = 3,360 + 720 - 180 + 20 = 3,920. Gross profit = 2,700.",
            "Operating expenses = 980 + 200 = 1,180. Profit before tax = 2,700 - 1,180 = 1,520. Tax = 300 + 60 = 360. Profit for the year = 1,160.",
            "Non-controlling interest = 40% x 220 = 88. Owners of Mabry = 1,160 - 88 = 1,072. Check: 960 - 20 + 60% x 220 (132) = 1,072."
          ],
          why: "Netherby's results are added from 1 October only, and only sales made after that date are intra-group. The unrealised profit raises cost of sales; Mabry made it, so the non-controlling interest's share is of Netherby's own post-acquisition profit, unadjusted.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-08-2", type: "mc", marks: 2, diff: 3,
          stem: "What is the goodwill arising on Mabry's acquisition of Netherby?",
          options: ["$572,000", "$380,000", "$644,000", "$512,000"],
          answer: 3,
          wrong: { 0: "This leaves out the $100,000 fair value uplift on Netherby's land.", 1: "This uses Netherby's retained earnings at 31 March 20X9, after the acquisition, not at 1 October 20X8.", 2: "This uses Netherby's retained earnings at 1 April 20X8, the start of the year, not at the acquisition date." },
          why: "Retained earnings at acquisition = 1,600,000 - 440,000 x 6/12 = 1,380,000; net assets = 1,000,000 + 1,380,000 + 100,000 = 2,480,000. Goodwill = 2,000,000 + 40% x 2,480,000 (992,000) - 2,480,000 = $512,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-08-3", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about the Mabry group's consolidated statement of financial position at 31 March 20X9 true?",
          rows: ["The land's $100,000 fair value uplift is included in property, plant and equipment", "Netherby's share capital is shown within consolidated equity", "The unrealised profit reduces consolidated inventory", "Netherby's retained earnings at acquisition are part of group retained earnings"],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "The subsidiary's assets are consolidated at fair value. Its share capital and pre-acquisition retained earnings are part of the net assets acquired, cancelled in the goodwill working. The unrealised profit comes off the group's inventory.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-h1-09", area: "h", o: ["h1e","h1a"],
      scenario: "Tanat Co bought 80% of the ordinary shares of Vyrnwy Co on 1 April 20X8. Both companies prepare financial statements to 31 December, and their statements of profit or loss for the year to 31 December 20X8 are shown below. Vyrnwy's revenue, expenses and profit arose evenly over the year. After the acquisition Tanat sold goods to Vyrnwy for $60,000, at a gross margin of 25% on the selling price; one third of these goods were still in Vyrnwy's inventory at 31 December 20X8. There were no other transactions between the two companies, and goodwill has not been impaired.",
      table: { caption: "Statements of profit or loss for the year to 31 December 20X8", head: ["","Tanat Co $","Vyrnwy Co $"], rows: [
        ["Revenue",900000,480000],
        ["Cost of sales","(540,000)","(288,000)"],
        ["Gross profit",360000,192000],
        ["Operating expenses","(180,000)","(96,000)"],
        ["Profit before tax",180000,96000],
        ["Income tax","(36,000)","(19,200)"],
        ["Profit for the year",144000,76800]
      ] },
      items: [
        {
          id: "mtq-h1-09-1", type: "mc", marks: 1, diff: 1,
          stem: "Which is the correct title for the statement that combines the results of Tanat Co and Vyrnwy Co?",
          options: [
            "Consolidated statement of profit or loss for the year ended 31 December 20X8",
            "Consolidated statement of profit or loss as at 31 December 20X8",
            "Statement of profit or loss of Tanat Co for the year ended 31 December 20X8",
            "Consolidated statement of financial position for the year ended 31 December 20X8"
          ],
          answer: 0,
          wrong: { 1: "Results build up over a period, so the title is 'for the year ended', not 'as at'.", 2: "This is Tanat's own statement; combining a parent and its subsidiary gives a consolidated statement.", 3: "Results are in the statement of profit or loss; a statement of financial position is 'as at' a date." },
          why: "A group's statement of its results is consolidated and covers the year: 'Consolidated statement of profit or loss for the year ended 31 December 20X8'.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-09-2", type: "num", marks: 3, diff: 2,
          stem: "What is revenue in the consolidated statement of profit or loss for the year ended 31 December 20X8? Give your answer to the nearest $.",
          answer: { value: 1200000, dp: 0, unit: "$" },
          steps: [
            "Vyrnwy's revenue since acquisition = $480,000 x 9/12 = $360,000.",
            "Tanat + Vyrnwy = $900,000 + $360,000 = $1,260,000.",
            "Less intra-group sales: $1,260,000 - $60,000 = $1,200,000."
          ],
          why: "A subsidiary's results are included only from the date of acquisition, time-apportioned here as they arose evenly, and sales within the group are removed.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-09-3", type: "num", marks: 3, diff: 3,
          stem: "What is cost of sales in the consolidated statement of profit or loss for the year ended 31 December 20X8? Give your answer to the nearest $.",
          answer: { value: 701000, dp: 0, unit: "$" },
          steps: [
            "Vyrnwy's cost of sales since acquisition = $288,000 x 9/12 = $216,000.",
            "Tanat + Vyrnwy = $540,000 + $216,000 = $756,000.",
            "Less intra-group purchases: $756,000 - $60,000 = $696,000.",
            "Unrealised profit = $60,000 x 1/3 x 25% = $5,000, added to cost of sales: $696,000 + $5,000 = $701,000."
          ],
          why: "Intra-group purchases come out of cost of sales along with the sales. The profit on goods still held in the group is unrealised, so it is removed by raising cost of sales (lowering closing inventory).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-09-4", type: "mc", marks: 2, diff: 3,
          stem: "What is the profit for the year attributable to the non-controlling interest?",
          options: [
            "$15,360",
            "$11,520",
            "$10,520",
            "$46,080"
          ],
          answer: 1,
          wrong: { 0: "This takes 20% of Vyrnwy's profit for the whole year; only the nine months since acquisition belong to the group.", 2: "This deducts the unrealised profit from Vyrnwy's profit, but Tanat made the sale, so the adjustment falls on the parent.", 3: "This is the parent's 80% share; the non-controlling interest is the other 20%." },
          why: "NCI = 20% x Vyrnwy's post-acquisition profit = 20% x ($76,800 x 9/12) = 20% x $57,600 = $11,520. The unrealised profit arose on the parent's sale, so it does not reduce the NCI's share.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-09-5", type: "mc", marks: 2, diff: 2,
          stem: "What are operating expenses in the consolidated statement of profit or loss?",
          options: [
            "$204,000",
            "$276,000",
            "$247,000",
            "$252,000"
          ],
          answer: 3,
          wrong: { 0: "This adds Vyrnwy's expenses for the three months before the acquisition instead of the nine months after it.", 1: "This adds a full year of Vyrnwy's expenses; only the nine months after acquisition are included.", 2: "This takes the unrealised profit off operating expenses; it is adjusted through cost of sales." },
          why: "Operating expenses = $180,000 + $96,000 x 9/12 = $180,000 + $72,000 = $252,000. The intra-group trading affects revenue and cost of sales only.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-09-6", type: "match", marks: 2, diff: 2,
          stem: "Are these statements about Tanat Co's consolidated statement of profit or loss true or false?",
          rows: [
            "Vyrnwy's revenue is included only from 1 April 20X8",
            "The unrealised profit is taken off Vyrnwy's profit when working out the NCI's share",
            "The $60,000 of intra-group sales is removed from both revenue and cost of sales",
            "A dividend Vyrnwy paid to Tanat would be included in group revenue"
          ],
          cols: ["True","False"],
          answer: [0,1,0,1],
          why: "A subsidiary is consolidated from acquisition; intra-group sales leave both revenue and cost of sales. The parent sold the goods, so the unrealised profit is not charged to the NCI, and dividends within the group cancel out.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h1-09-7", type: "mc", marks: 2, diff: 2,
          stem: "What is the income tax expense in the consolidated statement of profit or loss?",
          options: [
            "$50,400",
            "$55,200",
            "$40,800",
            "$36,000"
          ],
          answer: 0,
          wrong: { 1: "This includes a full year of Vyrnwy's tax; only the nine months after acquisition belong to the group.", 2: "This includes Vyrnwy's tax for the three months before acquisition instead of the nine after.", 3: "This leaves out Vyrnwy altogether; the subsidiary's post-acquisition tax is added in full." },
          why: "Income tax = $36,000 + $19,200 x 9/12 = $36,000 + $14,400 = $50,400. Each line of the subsidiary is added in full (not 80%) from the date of acquisition.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
