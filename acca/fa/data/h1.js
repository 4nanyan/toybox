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
      cap: "Goodwill at acquisition",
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
      cap: "Group financial position",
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
      tldr: "Add parent and subsidiary income and expenses from acquisition, remove intra-group sales, add unrealised profit to cost of sales, split the profit.",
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
QUESTIONS_HERE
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
          rev: []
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
          rev: []
        },
        {
          id: "mtq-h1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the non-controlling interest in the consolidated statement of financial position at 31 December 20X6?",
          options: ["$110,000", "$156,000", "$126,000", "$96,000"],
          answer: 2,
          wrong: { 0: "This is the non-controlling interest at acquisition, without its 20% share of the post-acquisition profits.", 1: "This adds 20% of all Ostrey's retained earnings ($230,000), including the pre-acquisition $150,000.", 3: "This is 20% of Ostrey's net assets at the reporting date ($480,000), the share-of-net-assets method, but the scenario uses fair value." },
          why: "Non-controlling interest = fair value at acquisition $110,000 + 20% of post-acquisition retained earnings ($230,000 - $150,000 = $80,000) = $110,000 + $16,000 = $126,000.",
          rev: []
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
          rev: []
        },
        {
          id: "mtq-h1-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What is inventory in the consolidated statement of financial position at 31 December 20X6?",
          options: ["$152,500", "$154,000", "$160,000", "$148,000"],
          answer: 1,
          wrong: { 0: "This takes 25% of the $30,000 as the profit, treating the mark-up on cost as a margin on selling price.", 2: "This adds the two inventories without removing the unrealised profit.", 3: "This removes the profit on all $60,000 of intra-group sales, though half of the goods have been sold outside the group." },
          why: "Only the goods still in the group carry unrealised profit: $30,000 x 25/125 = $6,000. Inventory = $90,000 + $70,000 - $6,000 = $154,000.",
          rev: []
        },
        {
          id: "mtq-h1-01-6", type: "mc", marks: 2, diff: 2,
          stem: "What is property, plant and equipment in the consolidated statement of financial position at 31 December 20X6?",
          options: ["$1,110,000", "$1,150,000", "$1,072,000", "$1,160,000"],
          answer: 3,
          wrong: { 0: "This leaves out the $50,000 fair value uplift on Ostrey's land, which the group still holds.", 1: "This adds only 80% of the land uplift; the subsidiary's assets, uplift included, are consolidated in full.", 2: "This adds only 80% of Ostrey's assets and uplift; consolidation adds 100% and shows the other 20% as the non-controlling interest." },
          why: "Consolidation adds all of the subsidiary's assets at their fair value: $720,000 + $390,000 + $50,000 land uplift = $1,160,000.",
          rev: []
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
          rev: []
        }
      ],
      rev: []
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
          rev: []
        },
        {
          id: "mtq-h1-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the unrealised profit in Selbourne's inventory at 31 December 20X7?",
          options: ["$2,500", "$9,600", "$15,000", "$3,000"],
          answer: 3,
          wrong: { 0: "This treats the 20% as a mark-up on cost ($15,000 x 20/120), but it is a margin on the selling price.", 1: "This takes 20% of all $48,000 of intra-group sales, though most of the goods have been sold outside the group.", 2: "This is the whole transfer price of the goods still held, not the profit in it." },
          why: "Unrealised profit is the profit in goods still held within the group: $15,000 x 20% margin = $3,000.",
          rev: []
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
          rev: []
        },
        {
          id: "mtq-h1-02-4", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about Brackwell's consolidated statement of profit or loss true or false?",
          rows: ["Selbourne's income and expenses are included only from 1 April 20X7", "The unrealised profit reduces the profit attributable to the non-controlling interest", "The intra-group sales are removed from both revenue and cost of sales", "Selbourne's profit for January to March is part of the group's profit for the year"],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "A subsidiary's results are consolidated from the date control passes, so profit before 1 April is pre-acquisition. The unrealised profit arose in Brackwell, the seller, so it falls wholly on the parent's owners, not on the non-controlling interest.",
          rev: []
        },
        {
          id: "mtq-h1-02-5", type: "mc", marks: 2, diff: 2,
          stem: "What is the profit for the year attributable to the non-controlling interest?",
          options: ["$24,000", "$17,250", "$54,000", "$18,000"],
          answer: 3,
          wrong: { 0: "This takes 25% of Selbourne's profit for all twelve months, including the pre-acquisition three.", 1: "This deducts the unrealised profit from Selbourne's profit, but Brackwell made the sale, so it falls on the parent.", 2: "This is the parent's 75% share of Selbourne's post-acquisition profit, not the non-controlling 25%." },
          why: "Selbourne's post-acquisition profit = $96,000 x 9/12 = $72,000; the non-controlling interest's share = 25% x $72,000 = $18,000.",
          rev: []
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
          rev: []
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
          rev: []
        }
      ],
      rev: []
    }
  ]
};
