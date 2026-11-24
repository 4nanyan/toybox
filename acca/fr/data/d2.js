(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).d2 = {
  lessons: {
    d2a: {
      cap: "Goodwill",
      tldr: "Goodwill is consideration plus NCI, less the subsidiary's net assets at fair value; tested for impairment yearly, never amortised.",
      icon: "coins",
      points: [
        { h: "The working", t: "Goodwill = **consideration transferred** + **non-controlling interest (NCI)** − the subsidiary's **identifiable net assets at fair value**, all at the acquisition date (IFRS 3)." },
        { h: "Consideration at fair value", t: "Cash paid now at its amount; shares issued at their **market price** on the acquisition date; cash payable later at its **present value**; contingent consideration at its **fair value** at acquisition." },
        { h: "Costs of the deal", t: "Legal, due diligence and adviser fees are **expensed** in profit or loss. Costs of issuing the shares used as consideration are deducted from share premium." },
        { h: "NCI at fair value", t: "Often the NCI's shares × the subsidiary's share price at acquisition. Goodwill then includes the NCI's share: **full goodwill**." },
        { h: "NCI at share of net assets", t: "NCI% × net assets at fair value at acquisition. Goodwill is then the **parent's goodwill only**, lower by the NCI's goodwill. The choice is made acquisition by acquisition." },
        { h: "Bought part-way through a year", t: "Retained earnings at acquisition = opening retained earnings + profit for the months **before** control passed, if profit arises evenly." },
        { h: "Net assets at acquisition", t: "The subsidiary's **share capital + reserves** at acquisition **+ fair value adjustments**: its equity at fair value. Share capital is counted once, inside net assets." },
        { h: "After acquisition", t: "Goodwill is an intangible asset of the group, **not amortised**, tested for impairment **at least once a year**; an impairment of goodwill is **never reversed**." }
      ],
      visual: {
        kind: "compare", title: "Two ways to measure the NCI at acquisition",
        cols: ["NCI at fair value", "NCI at share of net assets"],
        rows: [
          { h: "NCI at acquisition", cells: ["Fair value, often from share price", "NCI% × net assets at fair value"] },
          { h: "Goodwill shown", cells: ["Parent's and NCI's (full)", "Parent's only (partial)"] },
          { h: "Impairment borne by", cells: ["Parent and NCI by holdings", "Parent only"] },
          { h: "Choice made", cells: ["For each acquisition", "For each acquisition"] }
        ]
      },
      terms: [
        { t: "Goodwill", d: "An asset standing for future benefits from parts of a business that cannot be identified and recognised separately, such as its workforce or expected synergies." },
        { t: "Consideration transferred", d: "The fair value at acquisition of the cash, shares and other amounts the parent gives for control." },
        { t: "Deferred consideration", d: "Cash payable on a later date, measured at its present value at acquisition; the discount unwinds as a finance cost." },
        { t: "Contingent consideration", d: "An amount payable only if a future event happens, measured at its fair value at the acquisition date." },
        { t: "Full goodwill", d: "Goodwill when the NCI is measured at fair value, so it includes the NCI's share." }
      ],
      example: {
        scenario: "Arvena Co bought 800,000 of Bexmoor Co's 1,000,000 $1 shares. It paid $1,500,000 now, will pay $1,210,000 in two years (discount rate 10%), and issued 320,000 shares worth $4.00 each. Legal fees were $50,000. The NCI's fair value was $700,000. Bexmoor's retained earnings were $1,600,000 and its land was worth $300,000 above carrying amount. Figures in $'000.",
        steps: [
          "Deferred cash at present value = 1,210 ÷ 1.10² = 1,000.",
          "Shares at market price = 320 × $4.00 = 1,280.",
          "Consideration = 1,500 + 1,000 + 1,280 = 3,780; the legal fees of 50 are an expense, not consideration.",
          "Net assets at fair value = 1,000 + 1,600 + 300 = 2,900.",
          "Goodwill, NCI at fair value = 3,780 + 700 − 2,900 = 1,580.",
          "Goodwill, NCI at share of net assets = 3,780 + 20% × 2,900 (580) − 2,900 = 1,460."
        ],
        answer: "Goodwill is $1,580,000 with the NCI at fair value, or $1,460,000 with the NCI at its share of net assets; the $120,000 difference is the NCI's goodwill."
      },
      traps: [
        { wrong: "Legal fees on the deal are added to goodwill.", right: "IFRS 3 charges them to profit or loss when incurred." },
        { wrong: "Cash payable in two years is taken at the amount payable.", right: "It is taken at its present value at the acquisition date." },
        { wrong: "Goodwill is amortised over ten years.", right: "It is not amortised: it is tested for impairment every year." },
        { wrong: "Net assets = share capital + reserves, plus share capital again.", right: "Share capital is part of equity: net assets are share capital plus reserves plus fair value adjustments, counted once." }
      ],
      check: { q: "Shares a parent issues to buy a subsidiary are measured at:", options: ["Their nominal value", "Their market price at the acquisition date", "Their market price at the reporting date"], answer: 1, why: "Consideration is measured at fair value at the acquisition date, so shares issued are taken at their market price then." }
    },
    d2b: {
      cap: "The group SFP",
      tldr: "The group SFP adds subsidiaries line by line, shows goodwill and one associate line, and splits post-acquisition equity with the NCI.",
      icon: "layers",
      points: [
        { h: "Add line by line", t: "Add **100%** of each subsidiary's assets and liabilities to the parent's, at fair value, after removing intra-group balances and unrealised profit." },
        { h: "Equity is the parent's", t: "Group **share capital and share premium are the parent's only**. The subsidiary's share capital and its reserves at acquisition are used up in the goodwill working." },
        { h: "Post-acquisition reserves", t: "Each subsidiary's reserves since acquisition, after adjustments (extra depreciation on fair value uplifts, unrealised profit it made), are split: the group's % to group reserves, the rest to the NCI." },
        { h: "Group retained earnings", t: "Parent's retained earnings + group share of each subsidiary's adjusted post-acquisition retained earnings + share of the associate's − group share of goodwill impairment − the parent's own adjustments." },
        { h: "NCI at the year end", t: "NCI at acquisition + NCI% of adjusted post-acquisition reserves − NCI's share of goodwill impairment (fair value method only). One NCI line covers every subsidiary." },
        { h: "Other parts of equity", t: "A subsidiary's revaluation surplus is split the same way: the part at acquisition is pre-acquisition; only the **rise since** is shared between group revaluation surplus and NCI." },
        { h: "The associate", t: "One line: **cost + group share of post-acquisition reserves − impairment**. Its assets are not added, and there is no NCI in it." }
      ],
      visual: {
        kind: "flow", title: "The workings, in order",
        steps: [
          { h: "1 Group structure", t: "Holdings, dates, NCI %" },
          { h: "2 Net assets", t: "At acquisition and at the year end, at fair value" },
          { h: "3 Goodwill", t: "Consideration + NCI − net assets, less impairment" },
          { h: "4 NCI", t: "At acquisition + share of post-acquisition change" },
          { h: "5 Group reserves", t: "Parent's + shares of subsidiaries and associate" }
        ]
      },
      terms: [
        { t: "Post-acquisition reserves", d: "The part of a subsidiary's or associate's reserves earned or arising after the group bought it." },
        { t: "Associate", d: "An entity over which the investor has significant influence but not control, often 20% to 50% of the votes." },
        { t: "Equity method", d: "Showing an associate as one asset: cost plus the investor's share of its post-acquisition reserves, less impairment." },
        { t: "Group retained earnings", d: "The parent's retained earnings plus its share of the post-acquisition retained earnings of its subsidiaries and associates, after adjustments." }
      ],
      example: {
        scenario: "Pelbury Co owns 75% of Sorvane Co, bought when Sorvane's retained earnings were 400, and 30% of Abrecht Co, bought for 450 when Abrecht's retained earnings were 200. Now Pelbury's retained earnings are 3,000, Sorvane's 1,000 and Abrecht's 500. A plant uplift of 200 at acquisition has been depreciated by 80 since. The NCI was 600 at fair value at acquisition, and goodwill is impaired by 40. Figures in $'000.",
        steps: [
          "Sorvane's adjusted post-acquisition retained earnings = 1,000 − 400 − 80 = 520.",
          "Group retained earnings = 3,000 + 75% × 520 (390) − 75% × 40 (30) + 30% × (500 − 200) (90) = 3,450.",
          "NCI = 600 + 25% × 520 (130) − 25% × 40 (10) = 720.",
          "Investment in associate = 450 + 90 = 540."
        ],
        answer: "Group retained earnings 3,450; NCI 720; investment in associate 540."
      },
      traps: [
        { wrong: "Group share capital includes the subsidiary's.", right: "Only the parent's share capital is shown; the subsidiary's is cancelled in goodwill." },
        { wrong: "Add the subsidiary's whole retained earnings.", right: "Only post-acquisition retained earnings, and only the group's share, reach group retained earnings." },
        { wrong: "Add the associate's assets line by line.", right: "An associate is one line, the investment in associate." },
        { wrong: "Only the final figures earn marks.", right: "Show each working (goodwill, NCI, reserves): marks follow a correct method even on your own wrong earlier figure." }
      ],
      check: { q: "In the consolidated statement of financial position, the subsidiary's share capital is:", options: ["Added to the parent's share capital", "Cancelled in the goodwill working", "Added to the non-controlling interest in full"], answer: 1, why: "It is part of the net assets bought, so it goes into the goodwill working and is not shown in group equity." }
    },
    d2c: {
      cap: "The group SPLOCI",
      tldr: "The group SPLOCI adds subsidiaries' results from the date of control and splits profit and comprehensive income between owners and NCI.",
      icon: "chart",
      points: [
        { h: "Add line by line", t: "Revenue to tax: parent's + 100% of each subsidiary's for the period it was a subsidiary, less intra-group items and plus consolidation adjustments." },
        { h: "From the date of control", t: "A subsidiary bought in the year is included **only from acquisition**: if it earns evenly, time-apportion each line. Profit before then is pre-acquisition." },
        { h: "Sold in the year", t: "A subsidiary sold is included **up to the date control is lost**; it may then be shown as a discontinued operation (see the disposal lesson)." },
        { h: "Adjustments", t: "Remove intra-group sales and dividends; add unrealised profit and extra depreciation to costs; charge goodwill impairment and deal costs (operating) and the unwinding of deferred consideration (financing)." },
        { h: "The associate", t: "One line in the **investing category** (IFRS 18), after operating profit: **share of profit of associate** = group % × its profit after tax **since acquisition** (time-apportioned if bought in the year), less any impairment." },
        { h: "NCI share of profit", t: "NCI% × the subsidiary's post-acquisition profit after tax, less extra depreciation, unrealised profit it made as seller and (fair value method) goodwill impairment." },
        { h: "Other comprehensive income", t: "A subsidiary's revaluation gains after acquisition go in OCI; total comprehensive income is split between owners of the parent and the NCI the same way." }
      ],
      visual: {
        kind: "compare", title: "What goes where",
        cols: ["Line", "Treatment"],
        rows: [
          { h: "Subsidiary's results", cells: ["Each line", "100%, from acquisition date"] },
          { h: "Intra-group sales", cells: ["Revenue and cost of sales", "Removed from both"] },
          { h: "Unrealised profit", cells: ["Cost of sales", "Added"] },
          { h: "Goodwill impairment", cells: ["Operating expenses", "Charged in the year"] },
          { h: "Associate", cells: ["Investing category", "Group % × profit after tax"] },
          { h: "Dividends from group", cells: ["Investment income (investing)", "Removed"] }
        ]
      },
      terms: [
        { t: "Time-apportion", d: "Include only the share of a year's figure for the months the subsidiary was in the group, assuming it arose evenly." },
        { t: "Share of profit of associate", d: "The investor's percentage of an associate's profit after tax, shown as one line in the consolidated statement of profit or loss." },
        { t: "Total comprehensive income", d: "Profit for the year plus other comprehensive income, such as revaluation gains." }
      ],
      example: {
        scenario: "Raskell Co bought 80% of Talmere Co on 1 July 20X5. For the year to 31 December 20X5 Raskell's revenue was 3,000 and Talmere's 1,200, earned evenly; Talmere's profit after tax was 240. After acquisition Raskell sold Talmere goods for 100. Figures in $'000.",
        steps: [
          "Talmere was a subsidiary for 6 months: revenue 1,200 × 6/12 = 600.",
          "Revenue = 3,000 + 600 − 100 intra-group = 3,500.",
          "Talmere's post-acquisition profit = 240 × 6/12 = 120.",
          "NCI share of profit = 20% × 120 = 24 (Raskell made the intra-group sale, so any unrealised profit falls on the parent)."
        ],
        answer: "Consolidated revenue 3,500; profit attributable to the NCI 24."
      },
      traps: [
        { wrong: "Include the full year of a subsidiary bought in July.", right: "Include it only from the date control passed." },
        { wrong: "Add the group's share of the associate's revenue.", right: "Only one line: the share of its profit after tax." },
        { wrong: "Deduct the NCI as an expense before tax.", right: "The NCI is a split of profit after tax, shown below profit for the year." },
        { wrong: "Multiply the subsidiary's lines by the group's %.", right: "Add 100% of every line; the NCI's share appears only in the split of profit and of total comprehensive income." }
      ],
      check: { q: "A subsidiary is bought three months into the year. How much of its revenue is consolidated, if it arises evenly?", options: ["None of it", "Nine months' worth", "All twelve months"], answer: 1, why: "A subsidiary is consolidated from the date of control: nine of the twelve months." }
    },
    d2d: {
      cap: "Intra-group items",
      tldr: "Trading, balances, asset sales and dividends inside the group are removed, with any profit still held in the group taken out.",
      icon: "arrows",
      points: [
        { h: "Sales of goods", t: "Remove intra-group sales from **revenue and cost of sales** by the same amount: the group cannot sell to itself." },
        { h: "Unrealised profit", t: "Profit on goods **still held** in the group is removed: Dr cost of sales (group retained earnings), Cr inventory." },
        { h: "Margin or mark-up", t: "A margin is profit ÷ selling price (25% margin: price × 25%). A mark-up is profit ÷ cost (25% mark-up: price × 25/125)." },
        { h: "Who sold?", t: "Parent sells: all the unrealised profit is the parent's. Subsidiary sells: it cuts the subsidiary's post-acquisition profit, shared with the NCI." },
        { h: "Balances", t: "Cancel intra-group receivables and payables. First bring in **cash or goods in transit** at the year end, so the two agree." },
        { h: "Sales of non-current assets", t: "Remove the profit on transfer less the **extra depreciation** since, so the asset returns to its cost to the group. If the **subsidiary sold**, both change its post-acquisition profit, shared with the NCI." },
        { h: "Dividends", t: "A dividend from a subsidiary or associate is removed from investment income. The dividend paid to the NCI reduces the NCI." },
        { h: "Associates", t: "Trading with an associate is not removed, and balances stay; only the **group's share** of unrealised profit comes out." }
      ],
      visual: {
        kind: "compare", title: "Unrealised profit: who bears it",
        cols: ["Parent sold", "Subsidiary sold"],
        rows: [
          { h: "Inventory", cells: ["Reduced by all of it", "Reduced by all of it"] },
          { h: "Group retained earnings", cells: ["Reduced by all of it", "Reduced by the group's %"] },
          { h: "NCI", cells: ["No effect", "Reduced by the NCI's %"] },
          { h: "NCI share of profit", cells: ["No effect", "Reduced by the NCI's %"] }
        ]
      },
      terms: [
        { t: "Unrealised profit", d: "Profit on a sale inside the group on goods or assets the group still holds, so not yet earned from outsiders." },
        { t: "Mark-up", d: "Profit as a percentage of cost." },
        { t: "Margin", d: "Profit as a percentage of selling price." },
        { t: "Cash in transit", d: "Cash sent by one group company before the year end and received by the other after it." }
      ],
      example: {
        scenario: "Kelvary Co owns 80% of Lumbrel Co. Lumbrel sold Kelvary goods for 60 at a mark-up of 25% on cost; Kelvary holds a third. At the start of the year Kelvary sold Lumbrel a machine for 50 that had a carrying amount of 40 and 5 years of life left. Lumbrel paid a dividend of 100. Figures in $'000.",
        steps: [
          "Goods held = 60 × 1/3 = 20; unrealised profit = 20 × 25/125 = 4. Lumbrel sold, so the NCI bears 20% (0.8).",
          "Machine: profit on transfer 10; extra depreciation 10 ÷ 5 = 2; unrealised at year end 8, all the parent's.",
          "Dividend: Kelvary's income of 80% × 100 = 80 is removed; the 20 paid to the NCI reduces the NCI."
        ],
        answer: "Inventory down 4, property, plant and equipment down 8, and the 80 dividend removed from investment income."
      },
      traps: [
        { wrong: "Take the profit on all intra-group sales.", right: "Only goods still held in the group carry unrealised profit." },
        { wrong: "A 25% mark-up means price × 25%.", right: "Mark-up is on cost: price × 25/125." },
        { wrong: "Cancel sales to an associate.", right: "An associate is outside the group: only the group's share of the unrealised profit is removed." },
        { wrong: "A machine's transfer profit always falls on the parent.", right: "If the subsidiary sold it, the profit and the depreciation added back adjust its post-acquisition profit, so the NCI shares both." }
      ],
      check: { q: "The parent sold goods to its subsidiary, which still holds them. Who bears the unrealised profit?", options: ["The parent's owners only", "The NCI only", "Both, by holdings"], answer: 0, why: "The profit was made by the parent, so removing it falls wholly on the parent's owners." }
    },
    d2e: {
      cap: "Fair value adjustments",
      tldr: "The subsidiary's net assets enter at fair value, even items it never recorded; the uplifts then depreciate or reverse in the group.",
      icon: "scale",
      points: [
        { h: "Fair value at acquisition", t: "IFRS 3 measures the subsidiary's **identifiable** assets and liabilities at **fair value** at the acquisition date. The difference from carrying amount is a fair value adjustment." },
        { h: "Effect on goodwill", t: "An uplift raises net assets acquired, so goodwill falls; a write-down or an extra liability raises goodwill." },
        { h: "Items not recorded", t: "Recognise **intangibles** the subsidiary never recorded (brands, customer lists) if identifiable, and **contingent liabilities** that are present obligations with a reliable fair value." },
        { h: "Items not recognised", t: "No liability for the buyer's **planned restructuring** or **expected future losses**: they are not obligations at acquisition. The subsidiary's own goodwill is replaced by the new goodwill." },
        { h: "After acquisition", t: "An uplift on a depreciable asset adds **extra depreciation** each year; an uplift on inventory adds to cost of sales when it is sold. These cut post-acquisition profit." },
        { h: "Shared with the NCI", t: "The extra depreciation reduces the subsidiary's post-acquisition reserves, so both the group and the NCI bear it by holdings." },
        { h: "Measurement period", t: "Provisional fair values may be corrected, with goodwill adjusted, within **12 months** of acquisition for facts that existed at that date." }
      ],
      visual: {
        kind: "compare", title: "Common fair value adjustments",
        cols: ["At acquisition", "Afterwards"],
        rows: [
          { h: "Land uplift", cells: ["Adds to net assets", "Stays while land is held"] },
          { h: "Building or plant uplift", cells: ["Adds to net assets", "Extra depreciation each year"] },
          { h: "Inventory uplift", cells: ["Adds to net assets", "To cost of sales when sold"] },
          { h: "Brand not recorded", cells: ["Adds to net assets", "Amortised over its life"] },
          { h: "Contingent liability", cells: ["Cuts net assets", "Carried until settled"] }
        ]
      },
      terms: [
        { t: "Identifiable asset", d: "An asset that can be sold separately or comes from a contract or legal right." },
        { t: "Contingent liability", d: "A possible obligation, or a present one that is not probable or cannot be measured reliably; in an acquisition, a present one is recognised at fair value." },
        { t: "Measurement period", d: "Up to 12 months after acquisition, when provisional fair values may be corrected against goodwill." }
      ],
      example: {
        scenario: "At acquisition, Ulvern Co's land was worth 200 above carrying amount, a building 300 above (10 years left), inventory 40 above (all sold within the year), it had an unrecorded brand worth 150 (5 years' life) and a contingent liability with a fair value of 60 (present obligation). Figures in $'000.",
        steps: [
          "Total adjustment at acquisition = 200 + 300 + 40 + 150 − 60 = 630.",
          "First-year charges: building 300 ÷ 10 = 30; inventory 40; brand 150 ÷ 5 = 30. Total 100.",
          "Post-acquisition profit falls by 100, shared between group and NCI.",
          "Adjustment left at the year end = 200 + 270 + 0 + 120 − 60 = 530."
        ],
        answer: "Net assets at acquisition rise by 630; after a year 530 remains, and 100 has cut post-acquisition profit."
      },
      traps: [
        { wrong: "Provide for the parent's planned redundancies at acquisition.", right: "They are not an obligation of the subsidiary then: no liability." },
        { wrong: "Ignore a brand the subsidiary never recorded.", right: "It is recognised if identifiable and its fair value can be measured." },
        { wrong: "Extra depreciation is charged to the parent only.", right: "It reduces the subsidiary's post-acquisition profit, shared with the NCI." }
      ],
      check: { q: "At acquisition, the subsidiary's land is worth more than its carrying amount. Goodwill is therefore:", options: ["Higher", "Lower", "Unaffected"], answer: 1, why: "The uplift increases the net assets acquired, which are deducted in the goodwill working." }
    },
    d2f: {
      cap: "Goodwill impairment",
      tldr: "Goodwill impairment is shared by holdings with the NCI at fair value; with the NCI at share of net assets the parent bears it all.",
      icon: "warning",
      points: [
        { h: "Annual test", t: "IAS 36 requires goodwill to be tested for impairment **every year**, as part of the cash-generating unit it belongs to." },
        { h: "Order of write-down", t: "An impairment of a unit is charged **first to its goodwill**, then to its other assets in proportion to their carrying amounts." },
        { h: "Never reversed", t: "A goodwill impairment loss is **never reversed**, even if the subsidiary's value recovers later." },
        { h: "NCI at fair value", t: "Goodwill includes the NCI's share, so the loss is split by holdings: group retained earnings bear the group's %, the NCI bears its %." },
        { h: "NCI at share of net assets", t: "Goodwill is the parent's only, so the **whole loss** falls on group retained earnings; the NCI is unaffected." },
        { h: "In profit or loss", t: "The year's loss is an operating expense. With the NCI at fair value, the NCI's share of profit is reduced by its share of the loss." },
        { h: "Associates", t: "An impairment of an investment in associate reduces the investment and is charged in full against the group's share of profit and retained earnings." }
      ],
      visual: {
        kind: "compare", title: "An impairment of 100 with a 40% NCI",
        cols: ["NCI at fair value", "NCI at share of net assets"],
        rows: [
          { h: "Goodwill", cells: ["Down 100", "Down 100"] },
          { h: "Group retained earnings", cells: ["Down 60", "Down 100"] },
          { h: "NCI", cells: ["Down 40", "No change"] },
          { h: "NCI share of profit", cells: ["Down 40", "No change"] }
        ]
      },
      terms: [
        { t: "Impairment loss", d: "The amount by which an asset's carrying amount is above its recoverable amount." },
        { t: "Recoverable amount", d: "The higher of an asset's fair value less costs of disposal and its value in use." },
        { t: "Cash-generating unit", d: "The smallest group of assets that produces cash inflows largely separate from those of other assets." }
      ],
      example: {
        scenario: "Harbeck Co owns 70% of Morwick Co. Goodwill on Morwick was 500, the NCI measured at fair value. This year goodwill is impaired by 80. Morwick's profit after tax for the year is 300. Figures in $'000.",
        steps: [
          "Goodwill falls to 500 − 80 = 420.",
          "Group retained earnings bear 70% × 80 = 56; the NCI bears 30% × 80 = 24.",
          "The consolidated statement of profit or loss charges 80 in operating expenses.",
          "NCI share of profit = 30% × (300 − 80) = 66."
        ],
        answer: "Goodwill 420; group retained earnings down 56; NCI down 24; NCI share of profit 66."
      },
      traps: [
        { wrong: "Under the fair value method the parent bears all of the loss.", right: "The goodwill includes the NCI's share, so the loss is shared by holdings." },
        { wrong: "Reverse the loss when the subsidiary recovers.", right: "IAS 36 forbids reversing a goodwill impairment." },
        { wrong: "Under the share-of-net-assets method the NCI bears its share.", right: "No goodwill belongs to the NCI then, so the parent bears it all." }
      ],
      check: { q: "The NCI is measured at its share of net assets. Who bears an impairment of goodwill?", options: ["The parent's owners only", "The parent and NCI by holdings", "The NCI only"], answer: 0, why: "Only the parent's goodwill is recognised under that method, so the whole loss falls on the parent." }
    },
    d2g: {
      cap: "Bargain purchase",
      tldr: "If consideration plus NCI is below net assets at fair value, check the figures again, then take the gain to profit or loss.",
      icon: "money",
      points: [
        { h: "Negative goodwill", t: "A **bargain purchase** arises when consideration + NCI is **less than** the identifiable net assets at fair value." },
        { h: "Why it happens", t: "A **forced sale** by a seller needing cash quickly, or **expected losses or costs** after acquisition that cannot be recognised as liabilities, lower the price." },
        { h: "Check first", t: "It is rare, so IFRS 3 requires a **reassessment**: are all assets and liabilities identified, and the net assets, the NCI and the consideration measured correctly?" },
        { h: "Then a gain", t: "Any excess left is a **gain in profit or loss** on the acquisition date, never shown as a negative asset." },
        { h: "Belongs to the parent", t: "The gain is attributed wholly to the **owners of the parent**, so it goes to group retained earnings; the NCI gets none of it." },
        { h: "Group statements only", t: "The parent's own statements carry the investment at cost; the gain appears only in the consolidated statements." }
      ],
      visual: {
        kind: "flow", title: "Handling a bargain purchase",
        steps: [
          { h: "Working is negative", t: "Consideration + NCI below net assets at fair value" },
          { h: "Reassess", t: "Identification and measurement of every element" },
          { h: "Still negative", t: "The bargain is real" },
          { h: "Gain in profit or loss", t: "On acquisition date, to the parent's owners" }
        ]
      },
      terms: [
        { t: "Bargain purchase", d: "An acquisition in which consideration plus the NCI is less than the fair value of the net assets acquired." },
        { t: "Reassessment", d: "Checking again that every asset, liability and amount in the goodwill working is identified and measured correctly." }
      ],
      example: {
        scenario: "Skelvane Co paid 2,000 for 80% of Dunmere Co, whose net assets at fair value were 3,000. The NCI is measured at its share of net assets. A review confirms the figures. Figures in $'000.",
        steps: [
          "NCI = 20% × 3,000 = 600.",
          "Working: 2,000 + 600 − 3,000 = (400).",
          "The figures stand after review, so this is a bargain purchase.",
          "A gain of 400 goes to the consolidated statement of profit or loss, all for the owners of Skelvane."
        ],
        answer: "A gain of $400,000 in profit or loss, credited to group retained earnings."
      },
      traps: [
        { wrong: "Show negative goodwill as a deduction from assets.", right: "After reassessment, it is a gain in profit or loss." },
        { wrong: "Share the gain with the NCI.", right: "It is attributed wholly to the parent's owners." },
        { wrong: "Recognise the gain at once without checking.", right: "IFRS 3 requires the figures to be reassessed first." }
      ],
      check: { q: "After reassessment, a gain on a bargain purchase is shown:", options: ["In other comprehensive income", "In profit or loss", "As negative goodwill"], answer: 1, why: "IFRS 3 recognises the gain in profit or loss on the acquisition date." }
    },
    d2h: {
      cap: "Selling a subsidiary",
      tldr: "Selling a whole holding removes the subsidiary's net assets, goodwill and NCI; the group gain differs from the parent's own gain.",
      icon: "flag",
      points: [
        { h: "Parent's own statements", t: "Gain = **proceeds − carrying amount of the investment** (usually its cost)." },
        { h: "Group's statements", t: "Gain = proceeds − (subsidiary's **net assets at disposal** + **goodwill not yet impaired** − **NCI at disposal**)." },
        { h: "Why they differ", t: "The group carries the subsidiary's net assets and goodwill, which include its post-acquisition profits, not the cost of the shares." },
        { h: "Results to the date of sale", t: "The subsidiary's income and expenses are consolidated **up to the date control is lost**, with the NCI's share of that profit." },
        { h: "Year-end position", t: "Its assets, liabilities, goodwill and NCI are **removed** from the consolidated statement of financial position." },
        { h: "Discontinued operation", t: "If it is a **separate major line of business or area**, IFRS 5 shows one amount: its profit after tax to disposal + the gain on disposal, with comparatives re-presented." },
        { h: "Not discontinued", t: "Otherwise its results to the date of sale are consolidated line by line and the gain is shown separately in profit or loss." }
      ],
      visual: {
        kind: "compare", title: "The two gains",
        cols: ["Parent's own", "Consolidated"],
        rows: [
          { h: "Proceeds", cells: ["Sale price", "Sale price"] },
          { h: "Less", cells: ["Cost of the investment", "Net assets + goodwill − NCI"] },
          { h: "Profits since acquisition", cells: ["In the gain", "Already in group reserves"] },
          { h: "Presentation", cells: ["Profit or loss", "Often discontinued operation"] }
        ]
      },
      terms: [
        { t: "Discontinued operation", d: "A part of an entity that has been sold or is held for sale and is a separate major line of business or geographical area." },
        { t: "Date of disposal", d: "The date on which the parent loses control of the subsidiary." },
        { t: "Gain on disposal", d: "The proceeds of a sale less what is given up, measured differently in the parent's and the group's statements." }
      ],
      example: {
        scenario: "Selvidge Co sold its 80% holding in Nalden Co on 30 September for 3,000. It had cost 2,000. At that date Nalden's net assets were 2,500, goodwill (NCI at fair value) 600 and the NCI 550. Figures in $'000.",
        steps: [
          "Parent's own gain = 3,000 − 2,000 = 1,000.",
          "Group gives up net assets 2,500 + goodwill 600 − NCI 550 = 2,550.",
          "Group gain = 3,000 − 2,550 = 450.",
          "Nalden's results for nine months are consolidated; if a separate major line, they and the 450 are one line in discontinued operations."
        ],
        answer: "Parent's own gain 1,000; group gain 450, the difference being Nalden's post-acquisition profits already counted by the group."
      },
      traps: [
        { wrong: "The group gain equals the parent's gain.", right: "The group compares proceeds with net assets, goodwill and NCI, not with cost." },
        { wrong: "Leave the subsidiary out for the whole year.", right: "Its results are consolidated up to the date of disposal." },
        { wrong: "Show its year-end net assets in the group.", right: "They have left the group: nothing remains at the year end." }
      ],
      check: { q: "A subsidiary is sold on 31 March. Its results for January to March are:", options: ["Left out of the group", "Consolidated", "Shown in OCI"], answer: 1, why: "A subsidiary is consolidated until the date control is lost." }
    }
  },
  questions: [
    {
      id: "d2a-01", o: "d2a", type: "num", marks: 2, diff: 1,
      stem: "Arkwen Co bought 600,000 of the 800,000 $1 ordinary shares of Bolvane Co for $1,900,000 in cash. The non-controlling interest is measured at fair value, $560,000 at acquisition. Bolvane's net assets at acquisition are in the table. What is the goodwill arising? Give your answer in $'000.",
      table: { caption: "Bolvane Co at acquisition", head: ["Item", "$'000"], rows: [["Share capital ($1 shares)", 800], ["Retained earnings", 1050], ["Plant: fair value above carrying amount", 150]] },
      answer: { value: 460, dp: 0, unit: "$'000" },
      steps: [
        "Net assets at fair value = 800 + 1,050 + 150 = 2,000.",
        "Goodwill = consideration 1,900 + NCI 560 − net assets 2,000 = 460."
      ],
      why: "IFRS 3: goodwill is consideration plus the NCI at fair value, less the identifiable net assets at fair value at the acquisition date, so the plant uplift is part of the net assets acquired.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-02", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Caltrix Co paid $3,200,000 for 75% of Delvane Co. At acquisition Delvane's net assets had a carrying amount of $3,400,000 and a fair value of $3,600,000. The fair value of the non-controlling interest was $1,000,000, but Caltrix measures the NCI at its share of net assets. What is the goodwill?",
      options: ["$600,000", "$450,000", "$500,000", "Gain of $400,000"],
      answer: 2,
      wrong: { 0: "This uses the NCI at fair value ($1,000,000), not the share-of-net-assets method Caltrix uses.", 1: "This takes the NCI as 25% of the carrying amount ($850,000) instead of the fair value of the net assets.", 3: "This leaves the NCI out of the working: $3,200,000 − $3,600,000." },
      why: "NCI = 25% × $3,600,000 = $900,000. Goodwill = $3,200,000 + $900,000 − $3,600,000 = $500,000. Both the NCI and the net assets use fair values.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-03", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "Fennick Co paid lawyers and valuers $120,000 for their work on its acquisition of a subsidiary. How are these fees treated in the consolidated financial statements?",
      options: ["Added to the cost of the investment in the goodwill working", "Charged as an expense in profit or loss", "Deducted from the parent's share premium", "Capitalised and amortised over five years"],
      answer: 1,
      wrong: { 0: "IFRS 3 does not allow acquisition-related costs to be part of consideration, so they never reach goodwill.", 2: "Only the costs of issuing shares are deducted from share premium; these are advisers' fees on the deal.", 3: "There is no asset to amortise: the fees are expensed as incurred." },
      why: "IFRS 3 treats acquisition-related costs, such as legal, valuation and advisory fees, as expenses of the period in which they are incurred.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-04", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Galtrow Co acquired 2,400,000 of the 3,000,000 $1 shares of Hollinder Co by issuing two of its own $1 shares for every three Hollinder shares acquired. On the acquisition date Galtrow's shares were quoted at $5.40 and Hollinder's at $3.80. What is the share consideration? Give your answer in $'000.",
      answer: { value: 8640, dp: 0, unit: "$'000" },
      steps: [
        "Shares issued = 2,400,000 × 2/3 = 1,600,000.",
        "Value at Galtrow's market price = 1,600,000 × $5.40 = $8,640,000 = 8,640 in $'000."
      ],
      why: "Shares given as consideration are measured at the parent's own share price on the acquisition date, not at nominal value and not at the subsidiary's share price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-05", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Istrel Co bought 70% of Kestwick Co for $2,000,000 paid at once and $1,331,000 payable three years after acquisition. Istrel's cost of capital is 10% a year. What is the total consideration for the goodwill working? Give your answer in $'000.",
      answer: { value: 3000, dp: 0, unit: "$'000" },
      steps: [
        "Present value of the deferred cash = 1,331 ÷ 1.10³ = 1,331 ÷ 1.331 = 1,000.",
        "Total consideration = 2,000 + 1,000 = 3,000."
      ],
      why: "Deferred consideration is measured at its present value at the acquisition date; the discount then unwinds as a finance cost until payment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-06", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Lavrent Co will pay the sellers of its new subsidiary a further $500,000 if the subsidiary's profit reaches a target in two years' time. How is this contingent consideration measured in the goodwill working?",
      options: ["At nothing until the target is met", "At $500,000, the most that could be paid", "At its fair value at the acquisition date", "At $500,000 only if payment is probable"],
      answer: 2,
      wrong: { 0: "IFRS 3 recognises contingent consideration at acquisition; it does not wait for the outcome.", 1: "The maximum ignores the chance that the target is missed and the time value of money.", 3: "IFRS 3 uses fair value, which reflects the probability, not a probable-or-nothing test." },
      why: "IFRS 3 measures contingent consideration at its acquisition-date fair value, which allows for both the likelihood and the timing of payment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-07", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are included, at the amount stated, in the consideration in a goodwill working?",
      options: ["Shares issued, at their nominal value", "Cash payable in two years, at its present value", "Fees paid to lawyers for the deal", "Shares issued, at their market price at acquisition", "Cash payable in two years, at the amount payable"],
      answer: [1, 3],
      wrong: { 0: "Shares are measured at fair value, their market price, not nominal value.", 2: "Acquisition-related costs are expensed under IFRS 3.", 4: "Deferred cash is discounted to its present value at acquisition." },
      why: "Consideration is measured at fair value at the acquisition date: shares at market price and deferred cash at present value.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-08", o: "d2a", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about goodwill in consolidated financial statements true or false?",
      rows: ["Goodwill is amortised over its useful life", "Goodwill is shown as an intangible non-current asset of the group", "Goodwill is recalculated each year from the subsidiary's net assets at the reporting date", "Goodwill appears in the parent's own statement of financial position"],
      cols: ["True", "False"],
      answer: [1, 0, 1, 1],
      why: "Goodwill is an intangible asset of the group, measured once, at the acquisition date, and then not amortised but tested for impairment. It arises only on consolidation; the parent's own statements show the investment.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-09", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Lustren Co bought 70% of the 5,000,000 shares of Marbeck Co for $8,000,000. The NCI is measured at fair value, using Marbeck's share price of $2.20 at acquisition. Marbeck's net assets at fair value were $9,500,000. What is the goodwill? Give your answer in $'000.",
      answer: { value: 1800, dp: 0, unit: "$'000" },
      steps: [
        "NCI shares = 30% × 5,000,000 = 1,500,000; fair value = 1,500,000 × $2.20 = 3,300.",
        "Goodwill = 8,000 + 3,300 − 9,500 = 1,800."
      ],
      why: "With the NCI at fair value, a quoted share price for the shares the parent did not buy gives the NCI's value, and goodwill includes the NCI's share.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-10", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "For Norvell Co's acquisition of a subsidiary, goodwill with the NCI at fair value is $2,100,000. The NCI's fair value at acquisition was $900,000 and its share of the net assets at fair value was $750,000. What would goodwill be with the NCI at its share of net assets?",
      options: ["$1,950,000", "$2,250,000", "$1,350,000", "$1,200,000"],
      answer: 0,
      wrong: { 1: "This adds the $150,000 difference instead of taking it away; the share-of-net-assets method gives the lower goodwill.", 2: "This deducts the NCI's whole share of net assets, not just the difference between the two NCI figures.", 3: "This deducts the whole NCI fair value, leaving no NCI in the working at all." },
      why: "Only the NCI figure changes between the methods: goodwill falls by $900,000 − $750,000 = $150,000, the NCI's goodwill, to $1,950,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-11", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Oxbury Co bought 80% of Pembrel Co on 1 April 20X5 for $1,000,000; the NCI's fair value then was $260,000. Pembrel's share capital is $500,000, its retained earnings were $400,000 on 1 January 20X5, and its profit for 20X5 of $240,000 arose evenly. What is the goodwill?",
      options: ["$120,000", "$360,000", "$180,000", "$300,000"],
      answer: 3,
      wrong: { 0: "This adds the whole year's profit to the net assets at acquisition, though only three months came before 1 April.", 1: "This uses retained earnings at 1 January, leaving out the three months' profit before acquisition.", 2: "This adds nine months' profit, the post-acquisition months, to the net assets at acquisition." },
      why: "Net assets at 1 April = $500,000 + $400,000 + $240,000 × 3/12 = $960,000. Goodwill = $1,000,000 + $260,000 − $960,000 = $300,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-12", o: "d2a", type: "num", marks: 2, diff: 3,
      stem: "Quintor Co bought 90% of the 1,000,000 $1 shares of Rosmar Co, paying $600,000 in cash and one Quintor share for every two Rosmar shares acquired, when a Quintor share was worth $3.00. The NCI is measured at its share of net assets. What is the goodwill? Give your answer in $'000.",
      table: { caption: "Rosmar Co at acquisition", head: ["Item", "$'000"], rows: [["Share capital", 1000], ["Share premium", 200], ["Retained earnings", 750], ["Land: fair value above carrying amount", 150]] },
      answer: { value: 60, dp: 0, unit: "$'000" },
      steps: [
        "Shares issued = 900,000 ÷ 2 = 450,000 × $3.00 = 1,350; consideration = 600 + 1,350 = 1,950.",
        "Net assets at fair value = 1,000 + 200 + 750 + 150 = 2,100; NCI = 10% × 2,100 = 210.",
        "Goodwill = 1,950 + 210 − 2,100 = 60."
      ],
      why: "Share premium is part of the subsidiary's equity bought, and the NCI is 10% of the net assets at fair value, uplift included.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-13", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about measuring the non-controlling interest at acquisition is NOT correct?",
      options: ["The fair value method recognises goodwill that belongs to the NCI", "A group may choose the method separately for each acquisition", "Under the fair value method, goodwill impairment falls on the parent only", "The share-of-net-assets method uses net assets at fair value"],
      answer: 2,
      wrong: { 0: "This is correct: full goodwill includes the NCI's share.", 1: "This is correct: IFRS 3 lets the choice be made acquisition by acquisition.", 3: "This is correct: the NCI's share is of the identifiable net assets at fair value." },
      why: "With the NCI at fair value, goodwill includes the NCI's share, so an impairment is shared between the parent and the NCI by holdings.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-14", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "What does goodwill arising on an acquisition represent?",
      options: ["The total market value of the subsidiary's shares", "Future benefits from items that cannot be identified and recognised separately", "The excess of the fair value of the subsidiary's assets over their carrying amount", "A reserve created when the parent pays more than nominal value"],
      answer: 1,
      wrong: { 0: "Market value of the shares is a measure of the whole company, not of what is left after the identifiable net assets.", 2: "That difference is a fair value adjustment, which is part of the net assets, not goodwill.", 3: "Paying more than nominal value for shares creates share premium for the issuer, not goodwill." },
      why: "IFRS 3 describes goodwill as an asset for future economic benefits from assets that are not individually identified and recognised, such as a skilled workforce or synergies.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-15", o: "d2a", type: "num", marks: 2, diff: 3,
      stem: "Sarrow Co bought 80% of the 2,000,000 $1 shares of Tolvane Co. It paid $3,000,000 at once and will pay $1,452,000 two years later; its cost of capital is 10%. The NCI is measured at fair value using Tolvane's share price of $3.50. Tolvane's retained earnings at acquisition were $2,600,000, and its buildings were worth $400,000 more than carrying amount. What is the goodwill? Give your answer in $'000.",
      answer: { value: 600, dp: 0, unit: "$'000" },
      steps: [
        "Deferred cash at present value = 1,452 ÷ 1.21 = 1,200; consideration = 3,000 + 1,200 = 4,200.",
        "NCI = 400,000 shares × $3.50 = 1,400.",
        "Net assets = 2,000 + 2,600 + 400 = 5,000.",
        "Goodwill = 4,200 + 1,400 − 5,000 = 600."
      ],
      why: "Every element is at fair value at the acquisition date: deferred cash discounted, the NCI at share price, and the subsidiary's net assets including the uplift.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-01", o: "d2b", type: "num", marks: 2, diff: 1,
      stem: "Quorvel Co owns 80% of Ravelin Co, bought when Ravelin's retained earnings were $900,000. At the reporting date Quorvel's retained earnings are $4,200,000 and Ravelin's $1,500,000. There are no other adjustments. What are the consolidated retained earnings? Give your answer in $'000.",
      answer: { value: 4680, dp: 0, unit: "$'000" },
      steps: [
        "Ravelin's post-acquisition retained earnings = 1,500 − 900 = 600.",
        "Consolidated retained earnings = 4,200 + 80% × 600 = 4,680."
      ],
      why: "Group retained earnings are the parent's own plus its share of the subsidiary's retained earnings since acquisition; the pre-acquisition $900,000 was bought, not earned by the group.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-02", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Saxbury Co owns 70% of Tennick Co. The NCI, measured at fair value, was $700,000 at acquisition, when Tennick's retained earnings were $900,000. At the reporting date Tennick has share capital of $1,600,000 and retained earnings of $1,400,000. There are no other adjustments. What is the NCI in the consolidated statement of financial position?",
      options: ["$700,000", "$1,120,000", "$900,000", "$850,000"],
      answer: 3,
      wrong: { 0: "This is the NCI at acquisition, without its share of the profits since.", 1: "This adds 30% of all Tennick's retained earnings, including the $900,000 before acquisition.", 2: "This is 30% of Tennick's net assets at the reporting date, the share-of-net-assets method, which Saxbury does not use." },
      why: "NCI = fair value at acquisition $700,000 + 30% × post-acquisition retained earnings ($1,400,000 − $900,000) = $700,000 + $150,000 = $850,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-03", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Umbrel Co paid $1,200,000 for 25% of Sabrel Co, giving it significant influence. Since then Sabrel's retained earnings have risen by $800,000, and Umbrel has written its investment down by an impairment of $50,000. What is the investment in associate in Umbrel's consolidated statement of financial position?",
      options: ["$1,400,000", "$1,350,000", "$1,950,000", "$1,150,000"],
      answer: 1,
      wrong: { 0: "This leaves out the impairment of $50,000.", 2: "This adds all of Sabrel's post-acquisition profit, not Umbrel's 25% share.", 3: "This deducts the impairment but leaves out the share of post-acquisition profit." },
      why: "Equity method (IAS 28): cost $1,200,000 + 25% × $800,000 − impairment $50,000 = $1,350,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-04", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Vantry Co has a subsidiary and an associate. How is each item treated in Vantry's consolidated statement of financial position?",
      rows: ["The subsidiary's trade receivables", "The associate's property", "The subsidiary's share capital", "Vantry's investment in the subsidiary"],
      cols: ["Added line by line", "Within the investment in associate", "Cancelled on consolidation"],
      answer: [0, 1, 2, 2],
      why: "A subsidiary's assets and liabilities are added in full. An associate is one line under the equity method. The parent's investment and the subsidiary's share capital cancel in the goodwill working.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-05", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Wenlow Co has a revaluation surplus of $300,000. It owns 75% of Yarnick Co, whose revaluation surplus was $100,000 at acquisition and is $260,000 now. What is the revaluation surplus in the consolidated statement of financial position? Give your answer in $'000.",
      answer: { value: 420, dp: 0, unit: "$'000" },
      steps: [
        "Yarnick's post-acquisition surplus = 260 − 100 = 160.",
        "Group revaluation surplus = 300 + 75% × 160 = 420."
      ],
      why: "Other reserves are split like retained earnings: the surplus at acquisition is part of the net assets bought, and only the group's share of the rise since is added.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-06", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "Zelbrook Co's share capital of $2,000,000 includes 400,000 $1 shares it issued to buy 75% of Abvent Co, whose own share capital is $800,000. What is share capital in the consolidated statement of financial position?",
      options: ["$2,000,000", "$2,800,000", "$2,400,000", "$2,600,000"],
      answer: 0,
      wrong: { 1: "This adds the subsidiary's share capital, which is cancelled in the goodwill working.", 2: "This adds the 400,000 new shares again, though they are already in the $2,000,000.", 3: "This adds 75% of the subsidiary's share capital; none of it is group share capital." },
      why: "Group share capital is the parent's only, including shares issued as consideration. The subsidiary's share capital is part of the net assets acquired.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-07", o: "d2b", type: "mr", marks: 2, diff: 2,
      stem: "Brannoc Co has two subsidiaries and an associate. Which TWO statements about its consolidated statement of financial position are correct?",
      options: ["Each subsidiary has its own goodwill working", "The NCIs in both subsidiaries are shown together as one line", "Goodwill on the associate is shown with the subsidiaries' goodwill", "The associate's receivables are added to group receivables", "Group retained earnings include all of each subsidiary's post-acquisition profit"],
      answer: [0, 1],
      wrong: { 2: "Any goodwill on an associate stays inside the investment in associate.", 3: "An associate is not added line by line; it is one investment line.", 4: "Only the group's share is included; the rest belongs to the NCI." },
      why: "Each acquisition is worked separately, and the statement shows one non-controlling interest line within equity. The associate appears only as the investment in associate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-08", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Corrisk Co owns 80% of Dunholt Co and 60% of Elstow Co, measuring both NCIs at fair value. What is the NCI in the consolidated statement of financial position? Give your answer in $'000.",
      table: { caption: "Non-controlling interests ($'000)", head: ["Item", "Dunholt Co", "Elstow Co"], rows: [["NCI at fair value at acquisition", 400, 900], ["Post-acquisition retained earnings", 250, 400]] },
      answer: { value: 1510, dp: 0, unit: "$'000" },
      steps: [
        "Dunholt: 400 + 20% × 250 = 450.",
        "Elstow: 900 + 40% × 400 = 1,060.",
        "Total NCI = 450 + 1,060 = 1,510."
      ],
      why: "Each NCI is its value at acquisition plus its share of that subsidiary's post-acquisition profits; the statement shows the total as one line.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-09", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Farnhold Co's property, plant and equipment is $5,000,000 and that of its 80% subsidiary Glenmire Co $2,200,000. Two years ago, at acquisition, Glenmire's plant was worth $400,000 more than its carrying amount, with four years of life left. What is property, plant and equipment in the consolidated statement of financial position?",
      options: ["$7,600,000", "$7,200,000", "$7,400,000", "$7,360,000"],
      answer: 2,
      wrong: { 0: "This adds the uplift but none of the two years' extra depreciation of $100,000 a year.", 1: "This leaves out the fair value uplift altogether.", 3: "This adds only 80% of the remaining uplift; the subsidiary's assets are consolidated in full." },
      why: "PPE = $5,000,000 + $2,200,000 + uplift $400,000 − two years' extra depreciation ($400,000 ÷ 4 × 2 = $200,000) = $7,400,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-10", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Hesbury Co bought 60% of Ilvane Co on 1 October 20X4. Ilvane's retained earnings were $1,000,000 at 1 April 20X4 and its profit for the year to 31 March 20X5 was $360,000, arising evenly. Hesbury's retained earnings at 31 March 20X5 are $2,500,000. What are the consolidated retained earnings at 31 March 20X5?",
      options: ["$2,716,000", "$2,608,000", "$2,554,000", "$3,316,000"],
      answer: 1,
      wrong: { 0: "This takes 60% of the whole year's profit, though Ilvane was a subsidiary for only six months.", 2: "This takes only three months of profit as post-acquisition.", 3: "This adds 60% of all Ilvane's retained earnings, including those before acquisition." },
      why: "Post-acquisition profit = $360,000 × 6/12 = $180,000. Consolidated retained earnings = $2,500,000 + 60% × $180,000 = $2,608,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-11", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Jorvane Co bought 30% of Kilbride Co for $900,000, giving it significant influence. Since then Kilbride has made profits of $600,000 and paid dividends of $200,000. There has been no impairment. What is the investment in associate? Give your answer in $'000.",
      answer: { value: 1020, dp: 0, unit: "$'000" },
      steps: [
        "Kilbride's post-acquisition retained earnings = 600 − 200 = 400.",
        "Investment in associate = 900 + 30% × 400 = 1,020."
      ],
      why: "Under the equity method the investment rises by the investor's share of profit and falls by the dividends it receives, so it follows the investor's share of post-acquisition retained earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-12", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about an associate in the consolidated statement of financial position true or false?",
      rows: ["The group's share of its post-acquisition profit is added to group retained earnings", "Dividends received from it are added to the investment in associate", "The non-controlling interest includes a share of the associate", "Any goodwill on buying the associate is part of the investment in associate"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Under IAS 28 the investor's share of post-acquisition profit goes to group reserves; dividends received reduce the investment; the NCI relates only to subsidiaries; goodwill on an associate is part of its carrying amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-13", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following does NOT appear in a consolidated statement of financial position?",
      options: ["Goodwill, less any impairment", "The non-controlling interest", "The investment in associate", "The subsidiary's retained earnings at acquisition"],
      answer: 3,
      wrong: { 0: "Goodwill less impairment is shown as an intangible non-current asset.", 1: "The NCI is shown within equity.", 2: "An associate is shown as one non-current asset line." },
      why: "The subsidiary's retained earnings at acquisition are part of the net assets bought: they are used up in the goodwill working and do not appear in group equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-14", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Lenmore Co owns 70% of Marrick Co and measures the NCI at its share of net assets. At the reporting date Marrick's net assets in its own books are $2,400,000; a fair value uplift on land of $100,000 made at acquisition is still in place. What is the NCI in the consolidated statement of financial position? Give your answer in $'000.",
      answer: { value: 750, dp: 0, unit: "$'000" },
      steps: [
        "Marrick's net assets at fair value at the reporting date = 2,400 + 100 = 2,500.",
        "NCI = 30% × 2,500 = 750."
      ],
      why: "With the share-of-net-assets method the NCI at any date is its percentage of the subsidiary's net assets at fair value at that date, adjustments included.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-15", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Nerrin Co's retained earnings are $6,000,000. It owns 90% of Oskell Co, whose adjusted post-acquisition retained earnings are $800,000; goodwill on Oskell, with the NCI at fair value, has been impaired by $100,000. It also owns 40% of Pandry Co, whose post-acquisition retained earnings are $300,000. What are the consolidated retained earnings?",
      options: ["$6,740,000", "$6,840,000", "$6,630,000", "$6,750,000"],
      answer: 3,
      wrong: { 0: "This charges all the impairment to the group, but with the NCI at fair value the NCI bears 10%.", 1: "This leaves out the goodwill impairment.", 2: "This leaves out the group's share of the associate's post-acquisition profit." },
      why: "Consolidated retained earnings = $6,000,000 + 90% × $800,000 − 90% × $100,000 + 40% × $300,000 = $6,000,000 + $720,000 − $90,000 + $120,000 = $6,750,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-01", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Quellan Co bought 75% of Ravenor Co on 1 September 20X5. For the year to 31 December 20X5 Quellan's revenue was $8,000,000 and Ravenor's $2,400,000, earned evenly. After the acquisition Ravenor sold goods to Quellan for $150,000. What is consolidated revenue for 20X5?",
      options: ["$10,250,000", "$8,800,000", "$9,450,000", "$8,650,000"],
      answer: 3,
      wrong: { 0: "This includes all twelve months of Ravenor's revenue, though it was a subsidiary for only four.", 1: "This leaves in the $150,000 of intra-group sales.", 2: "This includes eight months of Ravenor's revenue, the months before acquisition." },
      why: "Ravenor is consolidated from 1 September: $2,400,000 × 4/12 = $800,000. Revenue = $8,000,000 + $800,000 − $150,000 = $8,650,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-02", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Selvost Co has owned 80% of Thurvane Co for several years, measuring the NCI at fair value. Thurvane's profit after tax for the year is $600,000. Extra depreciation on a fair value uplift is $40,000 for the year, and goodwill was impaired by $30,000 in the year. What is the profit attributable to the NCI? Give your answer in $'000.",
      answer: { value: 106, dp: 0, unit: "$'000" },
      steps: [
        "Thurvane's adjusted profit = 600 − 40 − 30 = 530 (with the NCI at fair value, it bears its share of the impairment).",
        "NCI share = 20% × 530 = 106."
      ],
      why: "The NCI takes its share of the subsidiary's profit after the consolidation adjustments that arise in the subsidiary, including goodwill impairment under the fair value method.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-03", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Ulvantis Co owns 70% of Varnish Co and measures the NCI at its share of net assets. Varnish's profit after tax for the year is $900,000; extra depreciation on a fair value uplift is $60,000, and goodwill was impaired by $50,000 in the year. What is the profit attributable to the NCI?",
      options: ["$237,000", "$252,000", "$270,000", "$255,000"],
      answer: 1,
      wrong: { 0: "This deducts the impairment, but with the NCI at its share of net assets the goodwill is the parent's only.", 2: "This leaves out the extra depreciation, which reduces the subsidiary's profit for the group.", 3: "This deducts the impairment instead of the extra depreciation." },
      why: "NCI = 30% × ($900,000 − $60,000) = $252,000. Under the share-of-net-assets method, goodwill impairment falls wholly on the parent's owners.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-04", o: "d2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are left out of the consolidated statement of profit or loss?",
      options: ["A dividend the parent received from its subsidiary", "The group's share of an associate's profit", "The subsidiary's profit for the months before acquisition", "The goodwill impairment loss for the year", "Legal fees on buying the subsidiary"],
      answer: [0, 2],
      wrong: { 1: "The share of profit of associate is shown as one line.", 3: "The year's goodwill impairment is charged as an operating expense.", 4: "IFRS 3 expenses acquisition costs, so they are charged in profit or loss." },
      why: "A dividend within the group is not income of the group, and profit before acquisition was bought as part of the net assets, not earned by the group.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-05", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Wexmoor Co has held 30% of Yelvant Co, an associate, for several years. Yelvant's profit after tax for the year is $900,000 and it paid a dividend of $200,000. Wexmoor's investment in Yelvant was impaired by $20,000 in the year. What is the share of profit of associate in the consolidated statement of profit or loss? Give your answer in $'000.",
      answer: { value: 250, dp: 0, unit: "$'000" },
      steps: [
        "Share of profit after tax = 30% × 900 = 270.",
        "Less the impairment of the year: 270 − 20 = 250. The dividend is not used: the share of profit replaces it."
      ],
      why: "IAS 28: the investor shows its share of the associate's profit after tax, less any impairment in the year; dividends received are removed from investment income.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-06", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Zorrel Co has owned 75% of Abernel Co all year. Abernel's profit for the year is $400,000, and it made a revaluation gain of $200,000 on its land in the year. There are no consolidation adjustments. What is the total comprehensive income attributable to the NCI?",
      options: ["$100,000", "$150,000", "$50,000", "$450,000"],
      answer: 1,
      wrong: { 0: "This is the NCI's share of profit only, leaving out its share of other comprehensive income.", 2: "This is the NCI's share of the revaluation gain only.", 3: "This is the parent's 75% share of total comprehensive income." },
      why: "Total comprehensive income of Abernel = $400,000 + $200,000 = $600,000; the NCI's 25% share is $150,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-07", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Where is each item shown in a consolidated statement of profit or loss?",
      rows: ["Unwinding of the discount on deferred consideration", "Goodwill impairment loss for the year", "Group share of an associate's profit after tax", "Dividend received from a 5% holding in a listed company"],
      cols: ["Operating expenses", "Investment income", "Finance costs", "Share of profit of associate"],
      answer: [2, 0, 3, 1],
      why: "Impairment is an operating expense; a dividend from an investment outside the group is investment income; the unwinding of a discount is a finance cost; an associate's result is one line of its own.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-08", o: "d2c", type: "num", marks: 2, diff: 3,
      stem: "Bradmoor Co has owned 80% of Carnvel Co for years, NCI at fair value. Bradmoor's profit after tax of $1,600,000 includes a dividend of $120,000 from Carnvel; Carnvel's profit after tax is $500,000. Unrealised profit on Bradmoor's sales to Carnvel is $20,000, and goodwill was impaired by $30,000 in the year. What is the consolidated profit attributable to the owners of Bradmoor? Give your answer in $'000.",
      answer: { value: 1836, dp: 0, unit: "$'000" },
      steps: [
        "Consolidated profit = 1,600 − 120 + 500 − 20 − 30 = 1,930.",
        "NCI = 20% × (500 − 30) = 94; Bradmoor sold the goods, so the unrealised profit is not the NCI's.",
        "Owners of Bradmoor = 1,930 − 94 = 1,836."
      ],
      why: "The dividend is removed as intra-group, the parent bears all of the unrealised profit on its own sales, and the impairment is shared 80:20 because the NCI is at fair value.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-09", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Dorvale Co bought 60% of Elmvoss Co on 1 April 20X6. For the year to 31 December 20X6 cost of sales was $4,000,000 for Dorvale and $1,800,000 for Elmvoss, arising evenly. After acquisition Dorvale sold goods to Elmvoss for $300,000, and unrealised profit on those still held is $15,000. What is consolidated cost of sales?",
      options: ["$5,035,000", "$5,515,000", "$5,065,000", "$5,365,000"],
      answer: 2,
      wrong: { 0: "This deducts the unrealised profit, but removing it lowers closing inventory and so raises cost of sales.", 1: "This includes all twelve months of Elmvoss's cost of sales.", 3: "This leaves in the $300,000 of intra-group purchases." },
      why: "Cost of sales = $4,000,000 + $1,800,000 × 9/12 − $300,000 + $15,000 = $5,065,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-10", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "In the consolidated statement of profit or loss, the non-controlling interest is ________. Which words correctly complete this sentence?",
      options: ["deducted as an expense before tax", "added to revenue for the year", "shown as a share of the profit for the year", "shown only in the statement of financial position"],
      answer: 2,
      wrong: { 0: "The NCI is not an expense; it is a share of the group's profit after tax.", 1: "Revenue is the group's sales to outsiders and has nothing to do with the NCI.", 3: "IFRS 10 requires profit and total comprehensive income to be split between owners and NCI." },
      why: "Profit for the year, and total comprehensive income, are shown as attributable to the owners of the parent and to the non-controlling interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-11", o: "d2c", type: "num", marks: 2, diff: 1,
      stem: "Fosvane Co bought 90% of Gadrel Co on 1 May 20X7. For the year to 31 December 20X7 Fosvane's tax charge is $400,000 and Gadrel's $240,000, arising evenly. What is the tax charge in the consolidated statement of profit or loss? Give your answer in $'000.",
      answer: { value: 560, dp: 0, unit: "$'000" },
      steps: [
        "Gadrel for eight months = 240 × 8/12 = 160.",
        "Consolidated tax = 400 + 160 = 560."
      ],
      why: "Every line of a subsidiary bought in the year, down to tax, is included in full only for the months after acquisition.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-12", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Halsmere Co's investment income of $250,000 is made up of a $90,000 dividend from its 75% subsidiary, $40,000 from its associate and $120,000 from small holdings in listed companies. What is investment income in the consolidated statement of profit or loss?",
      options: ["$120,000", "$160,000", "$210,000", "$250,000"],
      answer: 0,
      wrong: { 1: "This keeps the associate's dividend, which the share of profit of associate replaces.", 2: "This keeps the subsidiary's dividend, which is intra-group.", 3: "This removes nothing." },
      why: "Dividends from a subsidiary are intra-group and those from an associate are replaced by the share of its profit; only income from investments outside the group remains.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-13", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the consolidated statement of profit or loss true or false?",
      rows: ["A subsidiary bought in the year is included only from the acquisition date", "The NCI's share of profit is reduced by unrealised profit on the parent's sales to the subsidiary", "Costs of advisers on an acquisition are charged as an expense", "The group's share of an associate's revenue is added to revenue"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Results count from the date of control, and deal costs are expensed. Unrealised profit made by the parent falls on the parent alone. An associate is one line, its share of profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-14", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Ickvane Co has owned 85% of Jesrel Co all year. Operating expenses are $900,000 for Ickvane and $480,000 for Jesrel. Extra depreciation on a fair value uplift on Jesrel's equipment is $25,000 for the year, and goodwill was impaired by $40,000; both are charged to operating expenses. What are consolidated operating expenses? Give your answer in $'000.",
      answer: { value: 1445, dp: 0, unit: "$'000" },
      steps: [
        "Add both companies: 900 + 480 = 1,380.",
        "Add the extra depreciation and the impairment: 1,380 + 25 + 40 = 1,445."
      ],
      why: "Consolidation adjustments that are expenses of the group are added to the line they belong to; the whole impairment is charged, whichever way the NCI is measured.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-15", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT shown in a consolidated statement of profit or loss and other comprehensive income?",
      options: ["Profit attributable to the non-controlling interest", "Total comprehensive income attributable to owners of the parent", "Dividends paid by the parent in the year", "Share of other comprehensive income of associates"],
      answer: 2,
      wrong: { 0: "Profit is split between owners and NCI on the face of the statement.", 1: "Total comprehensive income is split in the same way.", 3: "An associate's other comprehensive income is shown as a share, like its profit." },
      why: "Dividends paid are distributions to owners, shown in the statement of changes in equity, not income or expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-01", o: "d2d", type: "num", marks: 2, diff: 1,
      stem: "Kesvant Co sold goods to its parent, Lamberly Co, for $80,000 at a gross margin of 25% on the selling price. At the year end Lamberly still holds 40% of these goods. What unrealised profit is removed on consolidation? Give your answer to the nearest $.",
      answer: { value: 8000, dp: 0, unit: "$" },
      steps: [
        "Goods still held = $80,000 × 40% = $32,000 at transfer price.",
        "Unrealised profit = $32,000 × 25% = $8,000."
      ],
      why: "Only goods still in the group carry unrealised profit, and a margin is a percentage of the selling price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-02", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Medrin Co sold goods to its subsidiary for $240,000 at cost plus 20%. At the year end the subsidiary holds a quarter of them. What is the unrealised profit?",
      options: ["$12,000", "$10,000", "$40,000", "$48,000"],
      answer: 1,
      wrong: { 0: "This takes 20% of the $60,000 still held, treating the mark-up on cost as a margin on price.", 2: "This is the profit on all $240,000 of sales, though three quarters have been sold outside the group.", 3: "This takes 20% of all the sales, mixing both mistakes." },
      why: "Goods held = $240,000 × 1/4 = $60,000. With a 20% mark-up, profit is 20/120 of price: $60,000 × 20/120 = $10,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-03", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "Norvant Co owns 70% of Otterlin Co, measuring the NCI at fair value: $500,000 at acquisition. Otterlin's post-acquisition retained earnings are $600,000 before adjustments. Otterlin has sold goods to Norvant, and the unrealised profit in those Norvant still holds is $30,000. What is the NCI in the consolidated statement of financial position? Give your answer in $'000.",
      answer: { value: 671, dp: 0, unit: "$'000" },
      steps: [
        "Otterlin made the sale, so its post-acquisition profit is reduced: 600 − 30 = 570.",
        "NCI = 500 + 30% × 570 = 500 + 171 = 671."
      ],
      why: "When the subsidiary is the seller, removing the unrealised profit cuts its post-acquisition profit, which the NCI shares.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-04", o: "d2d", type: "match", marks: 2, diff: 2,
      stem: "A subsidiary sold goods to its parent, which still holds them, and the unrealised profit is $20,000. The NCI holds 25%. Which entries does the consolidation adjustment make in the statement of financial position?",
      rows: ["Group retained earnings", "Inventory", "Non-controlling interest"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 0],
      why: "Cr Inventory $20,000; Dr group retained earnings $15,000 and Dr NCI $5,000, because the profit removed was the subsidiary's and is shared by holdings.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-05", o: "d2d", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X4 Pinvost Co sold plant to its subsidiary for $300,000. The plant's carrying amount in Pinvost's books was $240,000, and it had four years of life left. What unrealised profit remains to be removed at 31 December 20X4? Give your answer in $'000.",
      answer: { value: 45, dp: 0, unit: "$'000" },
      steps: [
        "Profit on transfer = 300 − 240 = 60.",
        "Extra depreciation the subsidiary charged in 20X4 = 60 ÷ 4 = 15.",
        "Unrealised profit at 31 December 20X4 = 60 − 15 = 45."
      ],
      why: "The plant goes back to its carrying amount to the group; the extra depreciation on the profit element has already reversed part of the profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-06", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Quenvar Co's trade receivables of $400,000 include $50,000 owed by its subsidiary Rushmere Co. Rushmere's payables show only $35,000 owed to Quenvar, because it sent $15,000 in cash that Quenvar received after the year end. Rushmere's trade receivables are $220,000. What are trade receivables in the consolidated statement of financial position?",
      options: ["$585,000", "$620,000", "$570,000", "$555,000"],
      answer: 2,
      wrong: { 0: "This removes only Rushmere's $35,000 payable from receivables; Quenvar's whole $50,000 receivable must go once the cash in transit is added to cash.", 1: "This removes no intra-group balance.", 3: "This takes the $15,000 in transit off receivables as well as the $50,000; it belongs in cash." },
      why: "Bring in the cash in transit (cash up $15,000), so both balances are $50,000, then cancel: $400,000 − $50,000 + $220,000 = $570,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-07", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Sutravel Co's 80% subsidiary paid a dividend of $200,000, and Sutravel recorded $160,000 as investment income. How is the $160,000 treated in the consolidated statement of profit or loss?",
      options: ["It is included in group revenue", "It is deducted from the NCI's share of profit", "It is removed from investment income", "It is added to the share of profit of associate"],
      answer: 2,
      wrong: { 0: "A dividend is not a sale, and within the group it is not income at all.", 1: "The NCI's share of profit is based on the subsidiary's profit, not on dividends.", 3: "The dividend comes from a subsidiary, not an associate." },
      why: "A dividend from a subsidiary moves cash inside the group; the group's income is the subsidiary's profit, already consolidated line by line. The $40,000 paid to the NCI reduces the NCI.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-08", o: "d2d", type: "num", marks: 2, diff: 1,
      stem: "Revenue for the year is $6,000,000 for Tetvane Co and $3,500,000 for its subsidiary, held all year. Tetvane sold goods to the subsidiary for $400,000 during the year. What is consolidated revenue? Give your answer in $'000.",
      answer: { value: 9100, dp: 0, unit: "$'000" },
      steps: [
        "Add both companies: 6,000 + 3,500 = 9,500.",
        "Remove the intra-group sales: 9,500 − 400 = 9,100."
      ],
      why: "The group's revenue is its sales to outsiders, so sales between group companies are taken out (and the same amount from cost of sales).",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-09", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Uffrel Co owns 75% of Warvost Co. Warvost sold goods to Uffrel, and the unrealised profit in those still held is $20,000. By how much does this adjustment reduce consolidated retained earnings?",
      options: ["$15,000", "$20,000", "$5,000", "Nothing"],
      answer: 0,
      wrong: { 1: "The whole $20,000 comes off inventory, but the NCI bears 25% because the subsidiary made the profit.", 2: "This is the NCI's share, not the group's.", 3: "The unrealised profit must be removed, and the group bears its 75% share." },
      why: "Warvost was the seller, so its post-acquisition profit falls by $20,000; the group's 75% share, $15,000, comes off consolidated retained earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-10", o: "d2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about intra-group trading are correct?",
      options: ["Intra-group sales are removed from revenue and cost of sales by the same amount", "Removing unrealised profit increases consolidated cost of sales", "Intra-group balances are cancelled only if both companies' records agree", "Unrealised profit is removed only from the parent's inventory", "Only the profit element of intra-group sales is removed from revenue"],
      answer: [0, 1],
      wrong: { 2: "Items in transit are brought in first so the balances agree; they are always cancelled.", 3: "Unrealised profit is removed from whichever group company holds the goods.", 4: "The whole intra-group sale is removed from revenue, and from cost of sales." },
      why: "The group did not buy or sell the goods, so both revenue and cost of sales fall by the sale; the unrealised profit lowers closing inventory, which raises cost of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-11", o: "d2d", type: "num", marks: 2, diff: 2,
      stem: "Inventory is $700,000 for Varlune Co and $450,000 for its subsidiary. The subsidiary's inventory includes goods it bought from Varlune for $120,000, on which Varlune earned a margin of 30% on the selling price. What is inventory in the consolidated statement of financial position? Give your answer in $'000.",
      answer: { value: 1114, dp: 0, unit: "$'000" },
      steps: [
        "Unrealised profit = 120 × 30% = 36.",
        "Inventory = 700 + 450 − 36 = 1,114."
      ],
      why: "Inventory goes back to its cost to the group: the profit Varlune made on goods still held is removed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-12", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Two years before the reporting date Wickvane Co sold a building to its subsidiary for $500,000. Its carrying amount in Wickvane's books was then $400,000, and it had ten years of life left. What unrealised profit is removed at the reporting date?",
      options: ["$100,000", "$90,000", "$80,000", "$20,000"],
      answer: 2,
      wrong: { 0: "This ignores the extra depreciation charged on the profit element since the transfer.", 1: "This allows for only one year of extra depreciation.", 3: "This is the two years of extra depreciation, not the profit still unrealised." },
      why: "Profit on transfer $100,000, less extra depreciation of $10,000 a year for two years = $80,000 still to remove.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-13", o: "d2d", type: "match", marks: 2, diff: 2,
      stem: "Yatrel Co sells goods to its 30% associate. Are these statements about Yatrel's consolidated statements true or false?",
      rows: ["Yatrel's sales to the associate stay in group revenue", "Amounts the associate owes Yatrel are cancelled", "Only 30% of the unrealised profit on goods the associate holds is removed", "Unrealised profit on sales to a subsidiary is removed only in part, by holdings"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "An associate is outside the group: its trading and balances stay, and only the investor's share of unrealised profit is removed. With a subsidiary, all of the unrealised profit is removed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-14", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "Abinvar Co owns 30% of Brixmere Co, an associate. During the year Abinvar sold goods to Brixmere for $200,000 at a margin of 25% on the selling price, and Brixmere still holds half of them. What unrealised profit is removed in Abinvar's consolidated statements? Give your answer to the nearest $.",
      answer: { value: 7500, dp: 0, unit: "$" },
      steps: [
        "Goods held = $200,000 × 1/2 = $100,000; profit in them = $100,000 × 25% = $25,000.",
        "Group share = 30% × $25,000 = $7,500."
      ],
      why: "IAS 28 removes only the investor's share of unrealised profit on trading with an associate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-15", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT removed on consolidation of Cotvale Co and its subsidiary?",
      options: ["Goods the subsidiary sold to a company in which it holds 5% of the shares", "A loan from Cotvale to the subsidiary", "Interest the subsidiary paid Cotvale on that loan", "A management charge Cotvale made to the subsidiary"],
      answer: 0,
      wrong: { 1: "A loan inside the group is an asset of one company and a liability of the other: both cancel.", 2: "Interest within the group is income of one and expense of the other: both cancel.", 3: "A charge within the group is cancelled against the matching expense." },
      why: "A 5% holding is a simple investment outside the group, so sales to it are real sales to an outsider. Every balance and transaction between group companies is cancelled.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-01", o: "d2e", type: "num", marks: 2, diff: 2,
      stem: "Drelwin Co bought 80% of Emberlay Co. At acquisition Emberlay's share capital was $1,000,000 and its retained earnings $1,400,000. Its land was worth $300,000 more than carrying amount, its plant $50,000 less, and it had a contingent liability, a present obligation, with a fair value of $80,000 that it had not recorded. What are Emberlay's net assets at fair value at acquisition? Give your answer in $'000.",
      answer: { value: 2570, dp: 0, unit: "$'000" },
      steps: [
        "Book net assets = 1,000 + 1,400 = 2,400.",
        "Add the land uplift 300, deduct the plant write-down 50 and the contingent liability 80.",
        "Net assets at fair value = 2,400 + 300 − 50 − 80 = 2,570."
      ],
      why: "IFRS 3 measures identifiable assets and liabilities at fair value, and recognises a contingent liability that is a present obligation with a reliable fair value, even if the subsidiary did not record it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-02", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Three years ago, at acquisition, a building of Fentrow Co's subsidiary was worth $600,000 more than its carrying amount, with 20 years of life left. How much of the uplift is included in property, plant and equipment in the consolidated statement of financial position now?",
      options: ["$510,000", "$600,000", "$90,000", "$570,000"],
      answer: 0,
      wrong: { 1: "This ignores the extra depreciation of $30,000 a year since acquisition.", 2: "This is the extra depreciation charged so far, not the uplift left.", 3: "This allows for only one year of extra depreciation." },
      why: "Extra depreciation = $600,000 ÷ 20 = $30,000 a year; after three years $90,000 has been charged, leaving $510,000 of the uplift.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-03", o: "d2e", type: "mr", marks: 2, diff: 2,
      stem: "Galbrook Co has acquired a subsidiary. Which TWO of the following are recognised as part of the subsidiary's identifiable net assets at acquisition, although the subsidiary had not recorded them?",
      options: ["A brand that could be sold separately, with a reliably measured fair value", "Redundancy costs Galbrook plans to incur next year", "A contingent liability that is a present obligation with a reliable fair value", "The subsidiary's own internally generated goodwill", "Losses the subsidiary is expected to make next year"],
      answer: [0, 2],
      wrong: { 1: "A plan of the buyer is not an obligation of the subsidiary at acquisition.", 3: "The subsidiary's own goodwill is not identifiable; it is replaced by the goodwill on acquisition.", 4: "Future operating losses are not a present obligation, so no liability is recognised." },
      why: "IFRS 3 recognises every identifiable asset, including intangibles never recorded, and contingent liabilities that are present obligations whose fair value can be measured reliably.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-04", o: "d2e", type: "num", marks: 2, diff: 3,
      stem: "Harrowel Co bought 75% of Istmoor Co a year ago, when Istmoor's retained earnings were $800,000; they are now $1,100,000. At acquisition Istmoor's inventory was worth $50,000 above cost, and it has all been sold since. Its plant was worth $200,000 above carrying amount, with five years of life left. What are Istmoor's post-acquisition retained earnings for consolidation? Give your answer in $'000.",
      answer: { value: 210, dp: 0, unit: "$'000" },
      steps: [
        "Post-acquisition retained earnings in Istmoor's books = 1,100 − 800 = 300.",
        "Less the inventory uplift, now sold through cost of sales: 50.",
        "Less one year's extra depreciation on plant: 200 ÷ 5 = 40.",
        "Adjusted post-acquisition retained earnings = 300 − 50 − 40 = 210."
      ],
      why: "Fair value uplifts are pre-acquisition, but their release afterwards, as the inventory is sold and the plant depreciated, reduces the profit earned since acquisition.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-05", o: "d2e", type: "mc", marks: 2, diff: 1,
      stem: "At acquisition, land owned by Jandrel Co's new subsidiary had a carrying amount of $800,000 and a fair value of $1,100,000. How is the $300,000 difference treated on consolidation?",
      options: ["It is credited to group revaluation surplus", "It is added to net assets at acquisition and to group land", "It is credited to group retained earnings", "It is deducted from goodwill and from no other figure"],
      answer: 1,
      wrong: { 0: "The uplift is a pre-acquisition fair value adjustment, not a revaluation by the group.", 2: "It is not profit earned by the group; it is part of the net assets bought.", 3: "Goodwill does fall, but the land must also be shown at its fair value to the group." },
      why: "The subsidiary's land enters the group at fair value: the uplift is part of the net assets acquired, lowering goodwill, and is added to land in the consolidated statement of financial position.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-06", o: "d2e", type: "num", marks: 2, diff: 3,
      stem: "Kelbury Co's property, plant and equipment is $3,000,000 and its subsidiary's $1,500,000. A year ago, at acquisition, the subsidiary's plant was worth $60,000 less than its carrying amount, with three years of life left. What is property, plant and equipment in the consolidated statement of financial position? Give your answer in $'000.",
      answer: { value: 4460, dp: 0, unit: "$'000" },
      steps: [
        "Write-down at acquisition = −60; depreciation is lower by 60 ÷ 3 = 20 a year.",
        "Adjustment left after one year = −60 + 20 = −40.",
        "PPE = 3,000 + 1,500 − 40 = 4,460."
      ],
      why: "A fair value below carrying amount reduces the asset and the depreciation charged on it; after a year two thirds of the write-down remains.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-07", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "How does each finding in Lorvant Co's acquisition review change the goodwill on its new subsidiary?",
      rows: ["Land is worth more than its carrying amount", "A contingent liability that is a present obligation is recognised", "A customer list the subsidiary never recorded is valued", "Lorvant plans to close one of the subsidiary's sites"],
      cols: ["Goodwill higher", "Goodwill lower", "No effect"],
      answer: [1, 0, 1, 2],
      why: "Net assets at fair value are deducted in the goodwill working: more assets lower goodwill, an extra liability raises it. The buyer's own plan creates no liability at acquisition, so it has no effect.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-08", o: "d2e", type: "num", marks: 2, diff: 2,
      stem: "Merrow Co owns 75% of Nantley Co and measures the NCI at its share of net assets. Nantley's net assets in its own books at the reporting date are $3,000,000, and fair value adjustments still in place add $400,000. What is the NCI in the consolidated statement of financial position? Give your answer in $'000.",
      answer: { value: 850, dp: 0, unit: "$'000" },
      steps: [
        "Net assets at fair value = 3,000 + 400 = 3,400.",
        "NCI = 25% × 3,400 = 850."
      ],
      why: "The NCI's share of net assets is measured at fair value, so the fair value adjustments still in place are included.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-09", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Orsley Co owns 60% of Pendrick Co. Pendrick's profit after tax for the year is $700,000, and extra depreciation on a fair value uplift is $50,000 for the year. There are no other adjustments. What is the profit attributable to the NCI?",
      options: ["$280,000", "$420,000", "$230,000", "$260,000"],
      answer: 3,
      wrong: { 0: "This leaves out the extra depreciation, which reduces Pendrick's profit for the group.", 1: "This is the parent's 60% share of the unadjusted profit.", 2: "This charges all the extra depreciation to the NCI; it is shared by holdings." },
      why: "NCI share of profit = 40% × ($700,000 − $50,000) = $260,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-10", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "IFRS 3 allows provisional fair values of a subsidiary's net assets to be corrected, with goodwill adjusted, for up to ________ from the acquisition date. Which words correctly complete this sentence?",
      options: ["three months", "six months", "twelve months", "two years"],
      answer: 2,
      wrong: { 0: "The measurement period is longer than three months.", 1: "Six months is too short; IFRS 3 allows one year.", 3: "The measurement period may not exceed one year." },
      why: "The measurement period ends when the information is obtained and lasts at most one year from the acquisition date; it covers facts that existed at acquisition.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-11", o: "d2e", type: "num", marks: 2, diff: 3,
      stem: "Quarley Co bought 80% of Rothwen Co for $4,000,000; the NCI's fair value was $1,000,000. Rothwen's net assets had a carrying amount of $3,600,000. Its property was worth $300,000 more than carrying amount, it had an unrecorded customer list with a fair value of $250,000, and a contingent liability (a present obligation) had a fair value of $150,000. What is the goodwill? Give your answer in $'000.",
      answer: { value: 1000, dp: 0, unit: "$'000" },
      steps: [
        "Net assets at fair value = 3,600 + 300 + 250 − 150 = 4,000.",
        "Goodwill = 4,000 + 1,000 − 4,000 = 1,000."
      ],
      why: "The customer list is an identifiable intangible, and the contingent liability a present obligation, so both are part of the net assets at fair value.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-12", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about fair value adjustments true or false?",
      rows: ["They must be recorded in the subsidiary's own accounting records", "Extra depreciation on an uplift reduces the NCI under both ways of measuring it", "An uplift on inventory affects group profit in the period the inventory is sold", "An adjustment is part of the subsidiary's pre-acquisition net assets"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Adjustments are usually made only in the consolidation workings. Their release reduces post-acquisition profit, which the NCI shares either way. They form part of the net assets acquired.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-13", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a subsidiary's net assets at acquisition. 1: Operating losses the subsidiary is expected to make next year are recognised as a liability. 2: A brand the subsidiary built up itself is recognised if it is identifiable and its fair value can be measured. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Expected future losses are not a present obligation, so no liability is recognised.", 2: "Statement 1 is wrong: future losses are not recognised.", 3: "Statement 2 is right: IFRS 3 recognises identifiable intangibles even if the subsidiary could not." },
      why: "IFRS 3 recognises identifiable intangibles the subsidiary never recorded, but not liabilities for future losses, which are not obligations at the acquisition date.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-14", o: "d2e", type: "num", marks: 2, diff: 2,
      stem: "Selwray Co has owned its subsidiary for several years. This year's depreciation is $500,000 for Selwray and $300,000 for the subsidiary. At acquisition, the subsidiary's buildings were worth $400,000 more than carrying amount, with eight years of life left then and three still remaining now. What is consolidated depreciation for the year? Give your answer in $'000.",
      answer: { value: 850, dp: 0, unit: "$'000" },
      steps: [
        "Extra depreciation = 400 ÷ 8 = 50 a year.",
        "Consolidated depreciation = 500 + 300 + 50 = 850."
      ],
      why: "The group depreciates the subsidiary's buildings on their fair value at acquisition, so each year of the remaining life carries the extra charge.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-15", o: "d2e", type: "mc", marks: 2, diff: 3,
      stem: "Tarnbrook Co bought its subsidiary on 1 July 20X3. The subsidiary's plant was then worth $240,000 more than carrying amount, with four years of life left. How much of the uplift remains in consolidated property, plant and equipment at 31 December 20X4?",
      options: ["$180,000", "$150,000", "$120,000", "$240,000"],
      answer: 1,
      wrong: { 0: "This allows for only one year of extra depreciation; 18 months have passed.", 2: "This allows for two full years of extra depreciation.", 3: "This ignores the extra depreciation since acquisition." },
      why: "Extra depreciation is $60,000 a year; from 1 July 20X3 to 31 December 20X4 is 18 months, $90,000, leaving $150,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-01", o: "d2f", type: "num", marks: 2, diff: 1,
      stem: "Ulgrave Co owns 75% of Vessington Co and measures the NCI at fair value. Goodwill on Vessington is impaired by $160,000 this year. By how much does the impairment reduce consolidated retained earnings? Give your answer in $'000.",
      answer: { value: 120, dp: 0, unit: "$'000" },
      steps: [
        "With the NCI at fair value, the loss is shared by holdings.",
        "Group share = 75% × 160 = 120; the NCI bears the other 40."
      ],
      why: "Full goodwill includes the NCI's share, so an impairment of it falls on the parent's owners and the NCI in proportion to their holdings.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2f-02", o: "d2f", type: "mc", marks: 2, diff: 1,
      stem: "Walbury Co owns 70% of Ashtree Co and measures the NCI at its share of net assets. Goodwill on Ashtree is impaired by $120,000. By how much does this reduce consolidated retained earnings?",
      options: ["$84,000", "$36,000", "$120,000", "Nothing"],
      answer: 2,
      wrong: { 0: "Sharing the loss 70:30 applies when the NCI is at fair value.", 1: "This is the 30% share an NCI at fair value would bear.", 3: "The loss reduces group profit and so consolidated retained earnings." },
      why: "Under the share-of-net-assets method only the parent's goodwill is recognised, so the whole impairment falls on the parent's owners.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-03", o: "d2f", type: "num", marks: 2, diff: 2,
      stem: "Bramwick Co paid $3,000,000 for 75% of Cellany Co, whose net assets at fair value were $3,300,000; the NCI's fair value was $900,000. Goodwill has since been impaired by 15% of its value at acquisition. What is goodwill in the consolidated statement of financial position? Give your answer in $'000.",
      answer: { value: 510, dp: 0, unit: "$'000" },
      steps: [
        "Goodwill at acquisition = 3,000 + 900 − 3,300 = 600.",
        "Impairment = 15% × 600 = 90.",
        "Goodwill now = 600 − 90 = 510."
      ],
      why: "The whole goodwill, including the NCI's share, is shown and written down by the full impairment; the split of the loss affects only equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-04", o: "d2f", type: "mc", marks: 2, diff: 2,
      stem: "Dorrington Co owns 75% of Esklow Co. The NCI was $900,000 at fair value at acquisition; Esklow's post-acquisition retained earnings are $400,000, and goodwill has been impaired by $80,000. What is the NCI in the consolidated statement of financial position?",
      options: ["$1,000,000", "$980,000", "$920,000", "$1,020,000"],
      answer: 1,
      wrong: { 0: "This leaves out the NCI's 25% share of the impairment.", 2: "This charges the whole $80,000 impairment to the NCI.", 3: "This adds the NCI's share of the impairment instead of deducting it." },
      why: "NCI = $900,000 + 25% × $400,000 − 25% × $80,000 = $900,000 + $100,000 − $20,000 = $980,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-05", o: "d2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about goodwill impairment in consolidated financial statements are correct?",
      options: ["Goodwill is tested for impairment at least once a year", "An impairment of goodwill is reversed if the subsidiary's value recovers", "With the NCI at fair value, the loss is shared between parent and NCI by holdings", "With the NCI at share of net assets, the NCI bears its share of the loss", "A goodwill impairment loss is charged to other comprehensive income"],
      answer: [0, 2],
      wrong: { 1: "IAS 36 forbids reversing an impairment of goodwill.", 3: "No goodwill belongs to the NCI under that method, so the parent bears the whole loss.", 4: "It is an expense in profit or loss." },
      why: "IAS 36 requires an annual test of goodwill; with full goodwill, the NCI's share of goodwill is impaired along with the parent's.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-06", o: "d2f", type: "num", marks: 2, diff: 2,
      stem: "Fellbrigg Co has owned 80% of Garthley Co for some years, NCI at fair value. Garthley's profit after tax for the year is $450,000, and goodwill was impaired by $60,000 in the year. What is the profit attributable to the NCI? Give your answer in $'000.",
      answer: { value: 78, dp: 0, unit: "$'000" },
      steps: [
        "Garthley's profit after the impairment = 450 − 60 = 390.",
        "NCI share = 20% × 390 = 78."
      ],
      why: "Under the fair value method the NCI shares the impairment, so its share of profit is based on the subsidiary's profit less the impairment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-07", o: "d2f", type: "mc", marks: 2, diff: 2,
      stem: "Halvery Co's investment in its 30% associate is carried at $1,400,000 under the equity method. Its recoverable amount is now $1,250,000. By how much is consolidated retained earnings reduced?",
      options: ["$45,000", "$105,000", "Nothing", "$150,000"],
      answer: 3,
      wrong: { 0: "The carrying amount is already the investor's share, so the loss is not cut to 30%.", 1: "There is no NCI in an associate; the investor bears the whole loss.", 2: "The investment is written down to its recoverable amount and the loss is charged." },
      why: "The investment of $1,400,000 is written down to $1,250,000; the full $150,000 loss reduces the group's share of profit and retained earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-08", o: "d2f", type: "match", marks: 2, diff: 3,
      stem: "Inglebar Co owns 60% of a subsidiary, and goodwill on it is impaired by $100,000. What is the effect under each way of measuring the NCI?",
      rows: ["Fall in consolidated retained earnings, NCI at fair value", "Fall in the NCI, NCI at fair value", "Fall in consolidated retained earnings, NCI at share of net assets", "Fall in the NCI, NCI at share of net assets"],
      cols: ["$0", "$40,000", "$60,000", "$100,000"],
      answer: [2, 1, 3, 0],
      why: "With full goodwill the $100,000 is shared 60:40. With the NCI at share of net assets the goodwill is the parent's only, so the parent bears it all and the NCI is unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-09", o: "d2f", type: "num", marks: 2, diff: 3,
      stem: "Before goodwill impairment, the Jessamy group's consolidated profit for the year is $2,000,000, including all of the $600,000 profit after tax of its 80% subsidiary. Goodwill on the subsidiary, with the NCI at fair value, is impaired by $50,000 in the year. There are no other adjustments. What is the profit attributable to the owners of Jessamy Co? Give your answer in $'000.",
      answer: { value: 1840, dp: 0, unit: "$'000" },
      steps: [
        "Profit for the year after the impairment = 2,000 − 50 = 1,950.",
        "NCI = 20% × (600 − 50) = 110.",
        "Owners of Jessamy = 1,950 − 110 = 1,840."
      ],
      why: "The whole impairment is an expense of the group; with the NCI at fair value, the NCI's share of profit bears 20% of it, so the owners bear $40,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-10", o: "d2f", type: "mc", marks: 2, diff: 3,
      stem: "A subsidiary, whose NCI is measured at fair value, is a cash-generating unit carrying goodwill of $200,000, property, plant and equipment of $600,000 and other intangible assets of $200,000. Its recoverable amount is $720,000. What is the property, plant and equipment after the impairment?",
      options: ["$432,000", "$540,000", "$520,000", "$600,000"],
      answer: 1,
      wrong: { 0: "This spreads the whole loss over every asset, but goodwill must be written off first.", 2: "This puts all of the remaining $80,000 on the plant; it is shared with the other intangibles.", 3: "The loss of $280,000 is more than the goodwill, so other assets must bear $80,000." },
      why: "IAS 36: loss = $1,000,000 − $720,000 = $280,000; goodwill takes $200,000, and the other $80,000 is shared pro rata: $80,000 × 600/800 = $60,000 off PPE, leaving $540,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-11", o: "d2f", type: "num", marks: 2, diff: 2,
      stem: "Kilmorey Co owns 65% of Lathkin Co and measures the NCI at its share of net assets. Lathkin's net assets at fair value at the reporting date are $2,800,000. Goodwill on Lathkin has been impaired by $150,000. What is the NCI in the consolidated statement of financial position? Give your answer in $'000.",
      answer: { value: 980, dp: 0, unit: "$'000" },
      steps: [
        "Under this method the NCI does not bear goodwill impairment.",
        "NCI = 35% × 2,800 = 980."
      ],
      why: "With the NCI at share of net assets, the NCI is its percentage of the subsidiary's net assets at fair value; the impairment falls on the parent.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-12", o: "d2f", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about goodwill impairment true or false?",
      rows: ["With the NCI at fair value, the full impairment is charged in the consolidated statement of profit or loss", "With the NCI at share of net assets, the NCI's share of profit is not reduced by the impairment", "A goodwill impairment reduces the parent's retained earnings in its own financial statements", "The parent's own investment in the subsidiary is written down by the same amount automatically"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Goodwill exists only on consolidation, so its impairment is charged in the group statements, shared with the NCI only under the fair value method. The parent's own investment is tested separately.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-13", o: "d2f", type: "mc", marks: 2, diff: 2,
      stem: "Marlowe Co's retained earnings are $5,000,000. It owns 70% of Nethercott Co, whose post-acquisition retained earnings are $1,000,000. Goodwill on Nethercott, with the NCI at fair value, has been impaired by $200,000 to date. What are the consolidated retained earnings?",
      options: ["$5,500,000", "$5,700,000", "$5,640,000", "$5,560,000"],
      answer: 3,
      wrong: { 0: "This charges all the impairment to the group, though the NCI bears 30%.", 1: "This leaves out the impairment.", 2: "This deducts the NCI's 30% share of the impairment instead of the group's 70%." },
      why: "Consolidated retained earnings = $5,000,000 + 70% × $1,000,000 − 70% × $200,000 = $5,560,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-14", o: "d2f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: When the NCI is measured at its share of net assets, the goodwill recognised belongs wholly to the parent. 2: When the NCI is measured at fair value, the impairment charged in profit or loss is only the parent's share. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the whole loss is charged in profit or loss, then split in the attribution of profit.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is right: the share-of-net-assets method recognises the parent's goodwill only." },
      why: "Partial goodwill is the parent's alone. With full goodwill, the full impairment is an expense, and the NCI's share is then taken out of the profit attributable to it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2f-15", o: "d2f", type: "num", marks: 2, diff: 2,
      stem: "Orwin Co paid $2,600,000 for 75% of Pilsdon Co, whose net assets at fair value were $2,800,000, and measures the NCI at its share of net assets. Goodwill has since been impaired by 20%. What is goodwill in the consolidated statement of financial position? Give your answer in $'000.",
      answer: { value: 400, dp: 0, unit: "$'000" },
      steps: [
        "NCI = 25% × 2,800 = 700.",
        "Goodwill at acquisition = 2,600 + 700 − 2,800 = 500.",
        "After a 20% impairment: 500 − 100 = 400."
      ],
      why: "Under this method goodwill is the parent's only; the impairment is deducted from it in full and charged to the parent's owners.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-01", o: "d2g", type: "num", marks: 2, diff: 2,
      stem: "Quantock Co paid $1,800,000 for 80% of Reyburn Co, whose identifiable net assets at fair value were $2,500,000. The NCI is measured at its share of net assets. A review confirms all the figures. What gain on a bargain purchase is recognised? Give your answer in $'000.",
      answer: { value: 200, dp: 0, unit: "$'000" },
      steps: [
        "NCI = 20% × 2,500 = 500.",
        "Working: 1,800 + 500 − 2,500 = (200).",
        "Negative after review: a gain of 200 in profit or loss."
      ],
      why: "When consideration plus the NCI is below the net assets at fair value and the figures survive reassessment, IFRS 3 recognises the excess as a gain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-02", o: "d2g", type: "mc", marks: 2, diff: 1,
      stem: "After reassessing all the figures, Sallowby Co confirms a gain on a bargain purchase. How is the gain treated in the consolidated financial statements?",
      options: ["Shown as negative goodwill under non-current assets", "Credited to the non-controlling interest", "Spread over the useful lives of the subsidiary's assets", "Recognised in profit or loss, attributed to the parent"],
      answer: 3,
      wrong: { 0: "IFRS 3 does not allow negative goodwill to be shown as an asset or a deduction from assets.", 1: "The gain is attributed wholly to the owners of the parent.", 2: "The gain is recognised at once on the acquisition date, not spread." },
      why: "IFRS 3 recognises a bargain purchase gain in profit or loss on the acquisition date; it belongs to the acquirer, the parent.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-03", o: "d2g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could explain why a parent paid less than the fair value of the net assets it acquired?",
      options: ["The seller had to sell quickly to raise cash", "The parent paid for the subsidiary's goodwill", "The NCI was measured at fair value", "The subsidiary is expected to make losses that cannot be recognised as liabilities", "The parent paid in shares, not cash"],
      answer: [0, 3],
      wrong: { 1: "Paying for goodwill makes goodwill positive, the opposite of a bargain.", 2: "The NCI method changes the size of goodwill but is not a reason for a low price.", 4: "Shares are measured at fair value, so the form of payment does not make the price low." },
      why: "A forced sale weakens the seller's position, and losses or costs expected after acquisition lower the price a buyer will pay without being recognised as liabilities.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-04", o: "d2g", type: "mc", marks: 2, diff: 2,
      stem: "Tavistow Co's goodwill working for a new subsidiary gives a negative figure. What must Tavistow do before recognising a gain?",
      options: ["Reassess whether all assets and liabilities are identified and measured correctly", "Obtain the approval of the non-controlling shareholders", "Wait until the end of the measurement period", "Recalculate the working using the NCI at fair value"],
      answer: 0,
      wrong: { 1: "No approval is needed; the gain is a matter of measurement.", 2: "The gain is recognised on the acquisition date once the review is done, not later.", 3: "The NCI method is a policy choice; changing it is not the review IFRS 3 requires." },
      why: "Bargain purchases are rare, so IFRS 3 requires the acquirer to check again the identification and measurement of the net assets, the NCI and the consideration before recognising a gain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-05", o: "d2g", type: "num", marks: 2, diff: 2,
      stem: "Ullsby Co bought 80% of Vantworth Co during the year and made a gain on a bargain purchase of $150,000, which it has not yet recorded. Ullsby's own retained earnings at the year end are $3,000,000, and Vantworth's post-acquisition retained earnings are $200,000. What are the consolidated retained earnings? Give your answer in $'000.",
      answer: { value: 3310, dp: 0, unit: "$'000" },
      steps: [
        "Group share of Vantworth's post-acquisition retained earnings = 80% × 200 = 160.",
        "Add the whole bargain purchase gain, which belongs to the parent: 150.",
        "Consolidated retained earnings = 3,000 + 160 + 150 = 3,310."
      ],
      why: "The bargain purchase gain is recognised in consolidated profit or loss and attributed entirely to the owners of the parent, so it goes in full to group retained earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-06", o: "d2g", type: "mc", marks: 2, diff: 2,
      stem: "Wardle Co paid $2,000,000 for 75% of Yelverton Co, whose net assets at fair value were $2,900,000. The NCI is measured at fair value, $600,000. The figures are confirmed on review. What arises on the acquisition?",
      options: ["Goodwill of $300,000", "A gain of $300,000", "A gain of $175,000", "A gain of $900,000"],
      answer: 1,
      wrong: { 0: "The working is negative, so there is no goodwill asset.", 2: "This measures the NCI at 25% of net assets, but Wardle uses fair value.", 3: "This leaves the NCI out of the working." },
      why: "Working: $2,000,000 + $600,000 − $2,900,000 = ($300,000), a gain on a bargain purchase in profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-07", o: "d2g", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about a gain on a bargain purchase true or false?",
      rows: ["It is shown in other comprehensive income", "It belongs wholly to the owners of the parent", "It is recognised only after the fair values have been reviewed again", "It is deducted from the non-controlling interest"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "IFRS 3 recognises the gain in profit or loss, after a reassessment, and attributes it to the acquirer; the NCI is not affected.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-08", o: "d2g", type: "num", marks: 2, diff: 3,
      stem: "Abrington Co bought 70% of Belmarsh Co, paying $3,000,000 in cash and issuing 500,000 shares worth $4.00 each. The NCI's fair value was $1,300,000. Belmarsh's net assets had a carrying amount of $6,000,000; its land was worth $600,000 more, and it had an unrecorded contingent liability, a present obligation, with a fair value of $200,000. The figures are confirmed on review. What gain on a bargain purchase arises? Give your answer in $'000.",
      answer: { value: 100, dp: 0, unit: "$'000" },
      steps: [
        "Consideration = 3,000 + 500 × $4.00 = 5,000.",
        "Net assets at fair value = 6,000 + 600 − 200 = 6,400.",
        "Working: 5,000 + 1,300 − 6,400 = (100): a gain of 100."
      ],
      why: "The fair value adjustments are made first; only if the working is still negative after them, and after review, is there a gain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-09", o: "d2g", type: "mc", marks: 2, diff: 1,
      stem: "A bargain purchase arises when ________. Which words correctly complete this sentence?",
      options: ["the parent pays less than the nominal value of the shares bought", "consideration plus the NCI is less than the net assets at fair value", "the parent pays less than the carrying amount of the net assets", "the subsidiary's share price falls after the acquisition"],
      answer: 1,
      wrong: { 0: "Nominal value is not a measure of what the net assets are worth.", 2: "The comparison is with fair values, and it includes the NCI.", 3: "Later share price movements do not change the goodwill working." },
      why: "IFRS 3 compares consideration plus the NCI with the identifiable net assets at fair value at the acquisition date; a shortfall is a bargain purchase.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-10", o: "d2g", type: "num", marks: 2, diff: 3,
      stem: "Calbourne Co bought 60% of Densley Co on 1 July 20X6. A gain on the bargain purchase of $90,000 has been confirmed but not yet recorded. For the year to 31 December 20X6 Calbourne's profit after tax is $1,100,000 and Densley's $360,000, arising evenly. There are no other adjustments. What is the consolidated profit for the year? Give your answer in $'000.",
      answer: { value: 1370, dp: 0, unit: "$'000" },
      steps: [
        "Densley for six months = 360 × 6/12 = 180.",
        "Consolidated profit for the year = 1,100 + 180 + 90 = 1,370."
      ],
      why: "The subsidiary's profit counts from acquisition, and the bargain purchase gain is income in profit or loss for the year of acquisition.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-11", o: "d2g", type: "mc", marks: 2, diff: 3,
      stem: "Elmbridge Co's first goodwill working showed a gain on a bargain purchase of $200,000. The NCI is measured at fair value, and that figure is confirmed. On review it finds that the subsidiary's land, taken at $1,000,000, was in fact worth $750,000 at acquisition. What arises once the working is corrected?",
      options: ["A gain of $450,000", "A gain of $200,000", "Goodwill of $250,000", "Goodwill of $50,000"],
      answer: 3,
      wrong: { 0: "This adds the $250,000 to the gain; a lower land value lowers the net assets and so reduces the gain.", 1: "This ignores the correction found on review.", 2: "This is the size of the correction, not the corrected result." },
      why: "Net assets fall by $250,000 and, with the NCI at its confirmed fair value, nothing else changes, so the working moves from ($200,000) to +$50,000: goodwill of $50,000, and no gain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-12", o: "d2g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A gain on a bargain purchase may be a sign that the net assets acquired have been overstated. 2: A gain on a bargain purchase is credited to a reserve in the parent's own statement of financial position. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the parent's own statements show the investment at cost; the gain is a group figure.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is right: that is why IFRS 3 requires a reassessment." },
      why: "A bargain is rare, so a negative working is first treated as a possible error. The gain arises only on consolidation, in group profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2g-13", o: "d2g", type: "num", marks: 2, diff: 3,
      stem: "Fernleigh Co bought 70% of Grisdale Co for $1,000,000 in cash now and $605,000 payable in two years; its cost of capital is 10%. Grisdale's net assets at fair value were $2,400,000, and the NCI is measured at its share of net assets. The figures are confirmed on review. What gain on a bargain purchase arises? Give your answer in $'000.",
      answer: { value: 180, dp: 0, unit: "$'000" },
      steps: [
        "Deferred cash at present value = 605 ÷ 1.21 = 500; consideration = 1,000 + 500 = 1,500.",
        "NCI = 30% × 2,400 = 720.",
        "Working: 1,500 + 720 − 2,400 = (180): a gain of 180."
      ],
      why: "Consideration is measured at fair value, with deferred cash discounted; the negative working that remains after review is a gain.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-01", o: "d2h", type: "num", marks: 2, diff: 1,
      stem: "Hallowby Co sold its whole 75% holding in Ivercote Co for $4,000,000. The holding is carried at its cost of $2,600,000 in Hallowby's own statements. Ignoring tax, what gain on disposal does Hallowby show in its own statement of profit or loss? Give your answer in $'000.",
      answer: { value: 1400, dp: 0, unit: "$'000" },
      steps: [
        "Parent's own gain = proceeds − carrying amount of the investment.",
        "= 4,000 − 2,600 = 1,400."
      ],
      why: "The parent's own statements hold the subsidiary as an investment at cost, so its gain compares the proceeds with that cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-02", o: "d2h", type: "num", marks: 2, diff: 2,
      stem: "Jentwood Co sold its whole 75% holding in Kesterby Co for $4,000,000. At the date of disposal Kesterby's net assets were $3,500,000, goodwill on Kesterby (NCI at fair value) was $500,000, and the NCI was $900,000. Ignoring tax, what is the gain on disposal in the consolidated statement of profit or loss? Give your answer in $'000.",
      answer: { value: 900, dp: 0, unit: "$'000" },
      steps: [
        "Carrying amount given up = net assets 3,500 + goodwill 500 − NCI 900 = 3,100.",
        "Group gain = 4,000 − 3,100 = 900."
      ],
      why: "The group gives up its share of the subsidiary's net assets and goodwill; the NCI's part was never the group's, so it is deducted from what leaves.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-03", o: "d2h", type: "mc", marks: 2, diff: 2,
      stem: "Lanthorn Co sold its whole holding in a subsidiary that is a separate major line of business. How does IFRS 5 present it in the consolidated statement of profit or loss?",
      options: ["Its results to disposal line by line, and the gain in other comprehensive income", "One amount: its profit after tax to disposal plus the gain on disposal", "Only the gain on disposal, with its results to disposal left out", "Its results for the whole year line by line, and the gain as income"],
      answer: 1,
      wrong: { 0: "A gain on disposal of a subsidiary is in profit or loss, and a discontinued operation is one amount.", 2: "Its results up to disposal are still part of the group's profit for the year.", 3: "Results after disposal are not the group's, and a discontinued operation is not shown line by line." },
      why: "IFRS 5 shows a discontinued operation as a single amount on the face of the statement: its post-tax profit and the post-tax gain on disposal, analysed in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-04", o: "d2h", type: "mc", marks: 2, diff: 3,
      stem: "Morvalle Co sold its 80% holding in Nettleby Co for $6,000,000. At the date of disposal Nettleby's net assets were $5,000,000, goodwill on it was $800,000, and the NCI, measured at its share of net assets, was $1,000,000. What is the group's gain on disposal?",
      options: ["$200,000", "$1,200,000", "$2,000,000", "$1,000,000"],
      answer: 1,
      wrong: { 0: "This leaves the NCI out: the NCI's share of the net assets was not the group's to sell.", 2: "This leaves out the goodwill, which the group also gives up.", 3: "This leaves out both the goodwill and the NCI." },
      why: "Group gain = $6,000,000 − ($5,000,000 + $800,000 − $1,000,000) = $6,000,000 − $4,800,000 = $1,200,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-05", o: "d2h", type: "mr", marks: 2, diff: 2,
      stem: "Orpington Co sold its whole holding in a subsidiary part-way through the year. Which TWO statements about its consolidated statements are correct?",
      options: ["The subsidiary's results up to the date of disposal are consolidated", "At the year end the subsidiary's assets and liabilities are left out", "The NCI's share of the subsidiary's profit for the whole year is shown", "The gain is the same as in Orpington's own statements", "Goodwill on the subsidiary remains in the statement of financial position"],
      answer: [0, 1],
      wrong: { 2: "The NCI shares only in profit up to the date of disposal.", 3: "The group gain is based on net assets, goodwill and NCI, not on cost.", 4: "Goodwill is given up with the subsidiary and is part of the disposal working." },
      why: "A subsidiary is consolidated until control is lost; after that, nothing of it remains in the group's statement of financial position.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-06", o: "d2h", type: "num", marks: 2, diff: 2,
      stem: "Pellbrook Co sold its whole 70% holding in Quedley Co. The NCI was $700,000 at fair value at acquisition, and Quedley's retained earnings rose by $600,000 from acquisition to the date of disposal. There was no impairment. What was the NCI at the date of disposal? Give your answer in $'000.",
      answer: { value: 880, dp: 0, unit: "$'000" },
      steps: [
        "NCI share of the post-acquisition rise = 30% × 600 = 180.",
        "NCI at disposal = 700 + 180 = 880."
      ],
      why: "The NCI at disposal is built the same way as at a year end: its value at acquisition plus its share of post-acquisition reserves to that date.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-07", o: "d2h", type: "mc", marks: 2, diff: 2,
      stem: "Rendcombe Co sold its subsidiary on 31 March; the year ends on 31 December. The subsidiary's revenue of $1,200,000 for the year arose evenly, and it is a separate major line of business. How much of its revenue is included in the consolidated revenue of continuing operations?",
      options: ["$300,000", "Nothing", "$900,000", "$1,200,000"],
      answer: 1,
      wrong: { 0: "Its three months' revenue is part of the discontinued operation, not of continuing operations.", 2: "This is the revenue after the sale, which is never the group's.", 3: "Revenue after disposal is not the group's, and none of it is continuing." },
      why: "A discontinued operation is shown as one amount below continuing operations; its revenue and expenses are analysed in the notes, not in the continuing lines.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-08", o: "d2h", type: "num", marks: 2, diff: 2,
      stem: "Stanbury Co sold its subsidiary Thornick Co on 30 June 20X7; Thornick is a separate major line of business. Thornick's profit after tax for 20X7 was $480,000, arising evenly, and the group's gain on disposal was $350,000. What is the profit from discontinued operations in the consolidated statement of profit or loss? Give your answer in $'000.",
      answer: { value: 590, dp: 0, unit: "$'000" },
      steps: [
        "Thornick's profit to disposal = 480 × 6/12 = 240.",
        "Profit from discontinued operations = 240 + 350 = 590."
      ],
      why: "IFRS 5 combines the discontinued operation's post-tax profit for the period it was held with the gain on disposal into one amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-09", o: "d2h", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about a subsidiary sold during the year true or false?",
      rows: ["To be a discontinued operation it must be a separate major line of business or area", "The comparative figures are re-presented to show it as discontinued", "The gain on its disposal is shown in other comprehensive income", "The group stops consolidating it at the year end, not at the date of disposal"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "IFRS 5 defines discontinued operations by their size and re-presents comparatives. The gain is in profit or loss, and consolidation stops when control is lost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-10", o: "d2h", type: "mc", marks: 2, diff: 3,
      stem: "Ullenwood Co sold its 75% holding in Varbridge Co for $3,000,000. At disposal Varbridge's net assets were $2,200,000 and the NCI was $400,000. Goodwill on Varbridge was $900,000 at acquisition and has been impaired by $150,000 since. What is the group's gain on disposal?",
      options: ["$300,000", "$50,000", "$1,200,000", "$450,000"],
      answer: 3,
      wrong: { 0: "This uses goodwill before impairment; only the $750,000 left is given up.", 1: "This leaves out the NCI.", 2: "This leaves out the goodwill." },
      why: "Group gain = $3,000,000 − ($2,200,000 + $750,000 − $400,000) = $3,000,000 − $2,550,000 = $450,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-11", o: "d2h", type: "num", marks: 2, diff: 3,
      stem: "Wintermere Co sold its 80% holding in Yaxford Co on 30 September 20X8 for $3,500,000. Yaxford's net assets were $2,000,000 on 1 January 20X8, and its profit for 20X8 of $400,000 arose evenly; it paid no dividends. Goodwill on Yaxford was $400,000, unimpaired, and the NCI is measured at its share of net assets. What is the group's gain on disposal? Give your answer in $'000.",
      answer: { value: 1260, dp: 0, unit: "$'000" },
      steps: [
        "Net assets at disposal = 2,000 + 400 × 9/12 = 2,300.",
        "NCI at disposal = 20% × 2,300 = 460.",
        "Group gain = 3,500 − (2,300 + 400 − 460) = 3,500 − 2,240 = 1,260."
      ],
      why: "Net assets at the date of disposal include the profit earned to that date; the NCI's share of them is deducted along with adding the goodwill given up.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-12", o: "d2h", type: "mc", marks: 2, diff: 2,
      stem: "Zennor Co sold its 75% holding in Ambrey Co four months into the year. Ambrey's profit after tax for the year was $600,000, arising evenly. What profit is attributable to the NCI in Ambrey for the year?",
      options: ["$50,000", "$150,000", "$100,000", "Nothing"],
      answer: 0,
      wrong: { 1: "This takes the NCI's share of the whole year's profit, though Ambrey left the group after four months.", 2: "This takes eight months, the months after the sale.", 3: "The NCI shares in Ambrey's profit up to the date of disposal." },
      why: "Ambrey's profit to disposal = $600,000 × 4/12 = $200,000; the NCI's 25% share is $50,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-13", o: "d2h", type: "mc", marks: 2, diff: 1,
      stem: "When a parent sells its whole holding in a subsidiary, the subsidiary's net assets, goodwill and NCI are ________ at the date of disposal. Which words correctly complete this sentence?",
      options: ["remeasured at fair value and kept", "removed from the group's statements", "moved into the investment in associate", "kept until the end of the year"],
      answer: 1,
      wrong: { 0: "With no holding left, nothing of the subsidiary remains to be measured.", 2: "No interest remains, so there is no associate.", 3: "Consolidation stops when control is lost, not at the year end." },
      why: "On loss of control the group derecognises the subsidiary's assets, liabilities, goodwill and NCI and recognises the proceeds, with the difference as the gain or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2h-14", o: "d2h", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the sale of a whole holding in a subsidiary. 1: In the parent's own statements the gain is the proceeds less the carrying amount of the investment. 2: The group's gain is usually different, because the group carries the subsidiary's net assets and goodwill instead of the cost of the shares. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: the group compares the proceeds with what it carries.", 1: "Statement 1 is also right: the parent holds the investment at cost.", 3: "Both statements describe the two gains correctly." },
      why: "The two gains differ by the post-acquisition profits, less impairment, that the group has already counted in its reserves.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-16", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "On 1 July 20X6 Garwick Co bought 3,000,000 of the 4,000,000 $1 shares of Hesketh Co for $9,500,000 in cash. At that date Hesketh's statement of financial position showed share capital of $4,000,000, share premium of $1,000,000 and retained earnings of $3,600,000, and its land was worth $800,000 more than its carrying amount. The non-controlling interest is measured at its share of net assets. What is the goodwill arising on the acquisition? Give your answer in $'000.",
      answer: { value: 2450, dp: 0, unit: "$'000" },
      steps: [
        "Net assets at acquisition = share capital 4,000 + share premium 1,000 + retained earnings 3,600 + land uplift 800 = 9,400.",
        "NCI = 25% x 9,400 = 2,350.",
        "Goodwill = 9,500 + 2,350 - 9,400 = 2,450."
      ],
      why: "Net assets at acquisition are the subsidiary's equity, share capital plus reserves, plus fair value adjustments. Share capital is counted once; adding it again overstates net assets and understates goodwill.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-16", o: "d2b", type: "num", marks: 2, diff: 3,
      stem: "On 1 April 20X7 Lyndon Co bought 30% of the shares of Merrick Co for $3,000,000, giving it significant influence. Merrick's profit for the year ended 31 December 20X7 was $1,600,000, earned evenly through the year, and on 30 November 20X7 Merrick paid a dividend of $400,000. There has been no impairment. At what amount is the investment in associate shown in Lyndon's consolidated statement of financial position at 31 December 20X7? Give your answer in $'000.",
      answer: { value: 3240, dp: 0, unit: "$'000" },
      steps: [
        "Share of profit since acquisition = 30% x 1,600 x 9/12 = 360.",
        "Dividend received = 30% x 400 = 120, which reduces the investment.",
        "Investment in associate = 3,000 + 360 - 120 = 3,240."
      ],
      why: "Under the equity method the investment is cost plus the group's share of the associate's profit since acquisition, time-apportioned in the year of purchase, less dividends received from it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-17", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Treloar Co bought 80% of Venn Co on 1 January 20X4, when Venn's revaluation surplus was $600,000. Both companies revalue their land. At 31 December 20X7 Treloar's own revaluation surplus is $2,000,000 and Venn's is $1,500,000. No fair value adjustments were made at acquisition. What is the revaluation surplus in the consolidated statement of financial position at 31 December 20X7? Give your answer in $'000.",
      answer: { value: 2720, dp: 0, unit: "$'000" },
      steps: [
        "Venn's post-acquisition revaluation surplus = 1,500 - 600 = 900.",
        "Group share = 80% x 900 = 720.",
        "Group revaluation surplus = 2,000 + 720 = 2,720."
      ],
      why: "The subsidiary's surplus at acquisition is pre-acquisition and goes into the goodwill working; only the rise since acquisition is shared, the group's 80% to the group surplus and 20% to the NCI.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-18", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Ambrose Co bought 70% of Belling Co on 1 January 20X6, measuring the non-controlling interest at its fair value of $3,000,000. Belling's retained earnings were then $2,500,000 and it had no revaluation surplus. At 31 December 20X7 Belling's retained earnings are $4,100,000, and it has a revaluation surplus of $500,000 from revaluing its land in 20X7. Goodwill has been impaired by $200,000 to date. What is the non-controlling interest at 31 December 20X7?",
      options: ["$3,420,000", "$3,570,000", "$3,630,000", "$3,430,000"],
      answer: 1,
      wrong: { 0: "This leaves out the NCI's 30% of the post-acquisition revaluation surplus.", 2: "This leaves out the NCI's 30% share of the goodwill impairment, borne by it under the fair value method.", 3: "This charges the whole impairment to the NCI instead of its 30% share." },
      why: "NCI = 3,000 + 30% x (retained earnings 1,600 + revaluation surplus 500) - 30% x 200 = 3,000 + 630 - 60 = $3,570,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-16", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "On 1 October 20X6 Penhallow Co bought 40% of Rosco Co and gained significant influence. For the year ended 31 March 20X7 Rosco's profit after tax was $2,400,000, earned evenly, and on 31 March 20X7 it paid a dividend of $500,000. Penhallow recorded its share of the dividend in investment income. What is shown as the share of profit of associate in Penhallow's consolidated statement of profit or loss for the year ended 31 March 20X7?",
      options: ["$480,000", "$960,000", "$280,000", "$680,000"],
      answer: 0,
      wrong: { 1: "This takes 40% of the whole year's profit; only the six months since acquisition count.", 2: "This deducts the dividend received; dividends reduce the investment, not the share of profit.", 3: "This adds the dividend received, which is removed from investment income and not added to the share of profit." },
      why: "Share of profit = 40% x $2,400,000 x 6/12 = $480,000, in the investing category. The $200,000 dividend is taken out of investment income, as the share of profit replaces it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-17", o: "d2c", type: "num", marks: 2, diff: 3,
      stem: "Corbin Co has owned 60% of Dalby Co for several years. For the year ended 31 December 20X7 Dalby's profit for the year was $1,500,000, and it recognised a revaluation gain on its land of $400,000 in other comprehensive income. During the year Dalby sold goods to Corbin for $1,000,000 at a mark-up of 25% on cost, and Corbin still held half of them at the year end. What is the total comprehensive income attributable to the non-controlling interest? Give your answer in $'000.",
      answer: { value: 720, dp: 0, unit: "$'000" },
      steps: [
        "Unrealised profit = 500 x 25/125 = 100; Dalby sold the goods, so it reduces Dalby's profit.",
        "Dalby's adjusted total comprehensive income = 1,500 - 100 + 400 = 1,800.",
        "NCI = 40% x 1,800 = 720 (profit 560 and other comprehensive income 160)."
      ],
      why: "Total comprehensive income is split between owners of the parent and the NCI. The NCI takes its share of the subsidiary's adjusted profit and of its other comprehensive income.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-18", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "Fenmore Co has owned 75% of Gale Co for several years. For the year ended 30 June 20X7 Fenmore's revenue was $40m and Gale's was $16m. During the year Gale sold goods to Fenmore for $2m. A trainee proposes to include 75% of Gale's revenue in the consolidated figure, because Fenmore owns only 75% of Gale. What is the consolidated revenue for the year?",
      options: ["$50.0m", "$56.0m", "$54.0m", "$50.5m"],
      answer: 2,
      wrong: { 0: "This is the trainee's method: a subsidiary's lines are added in full, never at the group's share.", 1: "This leaves in the $2m of intra-group sales, which the group cannot make to itself.", 3: "This takes 75% of both Gale's revenue and the intra-group sales; both are taken in full." },
      why: "Revenue = $40m + 100% of $16m - $2m intra-group = $54m. The 25% owned outside the group is shown only as the NCI's share of profit, never by scaling down the lines.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-16", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "Hartland Co has owned 80% of Iford Co for several years. On 1 January 20X7 Iford sold Hartland a machine for $900,000; its carrying amount in Iford's books was $600,000 and its remaining useful life was five years, unchanged by the sale. At 31 December 20X7 Hartland's retained earnings are $10,000,000 and Iford's post-acquisition retained earnings, before any adjustment for the machine, are $2,000,000. There are no other adjustments. What are the consolidated retained earnings at 31 December 20X7? Give your answer in $'000.",
      answer: { value: 11408, dp: 0, unit: "$'000" },
      steps: [
        "Profit on transfer = 900 - 600 = 300; depreciation added back = 300 / 5 = 60; unrealised at the year end = 240.",
        "Iford sold, so its adjusted post-acquisition retained earnings = 2,000 - 240 = 1,760.",
        "Consolidated retained earnings = 10,000 + 80% x 1,760 = 10,000 + 1,408 = 11,408."
      ],
      why: "When the subsidiary is the seller, the profit on transfer, less the extra depreciation added back, adjusts its post-acquisition profit, so the group bears only 80% and the NCI the rest.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-17", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Jasper Co owns 70% of Kemble Co; the non-controlling interest was measured at its fair value of $2,400,000 at acquisition. At 31 March 20X8 Kemble's post-acquisition retained earnings are $1,500,000, before the following. On 1 April 20X7 Kemble sold plant to Jasper for $1,000,000; its carrying amount was $800,000 and it had four years of life left. There is no goodwill impairment. What is the non-controlling interest at 31 March 20X8?",
      options: ["$2,850,000", "$2,790,000", "$2,700,000", "$2,805,000"],
      answer: 3,
      wrong: { 0: "This makes no adjustment for the profit on the plant, which Kemble made as seller.", 1: "This removes the $200,000 profit but not the $50,000 of excess depreciation added back.", 2: "This charges the whole net adjustment of $150,000 to the NCI instead of its 30% share." },
      why: "Unrealised profit = 200 - 200 / 4 = 150, made by Kemble. NCI = 2,400 + 30% x (1,500 - 150) = 2,400 + 405 = $2,805,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-18", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Lowther Co owns 75% of Morland Co. On 1 October 20X6 Morland sold Lowther a delivery vehicle for $260,000; its carrying amount was $200,000 and it had three years of life left from that date. The group's year ends on 31 March, and depreciation is charged monthly. Which adjustments are made in the consolidated statement of profit or loss for the year ended 31 March 20X7?",
      options: [
        "Remove the $60,000 gain, cut depreciation by $10,000, cut the NCI's profit by $12,500",
        "Remove the $60,000 gain, cut depreciation by $20,000, cut the NCI's profit by $10,000",
        "Remove the $60,000 gain, cut depreciation by $10,000, leave the NCI's profit unchanged",
        "Remove $45,000 of the gain, the group's 75%, and leave depreciation unchanged"
      ],
      answer: 0,
      wrong: { 1: "This takes a full year's excess depreciation; the vehicle has been in the group's use for six months.", 2: "Morland sold the vehicle, so the net adjustment cuts its profit and the NCI shares it.", 3: "The whole gain is removed: a sale within the group creates no profit for the group." },
      why: "Excess depreciation = $60,000 / 3 x 6/12 = $10,000. The net $50,000 reduces Morland's profit, so the NCI's share falls by 25% x $50,000 = $12,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-16", o: "d2e", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X7 Northam Co bought 80% of Otterly Co. At that date Otterly's inventory was worth $150,000 more than its cost, and all of it was sold by 30 June 20X7; its buildings were worth $900,000 more than their carrying amount, with 15 years of life left. Otterly's profit for the year ended 31 December 20X7 was $2,000,000. What profit for the year is attributable to the non-controlling interest in the consolidated statement of profit or loss? Give your answer in $'000.",
      answer: { value: 358, dp: 0, unit: "$'000" },
      steps: [
        "Inventory uplift charged to cost of sales when sold = 150.",
        "Extra depreciation on buildings = 900 / 15 = 60.",
        "Adjusted profit = 2,000 - 150 - 60 = 1,790; NCI = 20% x 1,790 = 358."
      ],
      why: "Fair value uplifts reverse through the subsidiary's post-acquisition profit, as cost of sales when the inventory is sold and as extra depreciation, so the NCI shares them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2f-16", o: "d2f", type: "mc", marks: 2, diff: 2,
      stem: "Polwin Co bought 60% of Quarne Co and measured the non-controlling interest at its fair value of $4,000,000 at acquisition. Goodwill was $3,000,000. At 31 December 20X7 goodwill is impaired by $500,000, and Quarne's post-acquisition retained earnings are $1,000,000; there are no other adjustments. What is the non-controlling interest in the consolidated statement of financial position at 31 December 20X7?",
      options: ["$4,400,000", "$4,100,000", "$4,200,000", "$3,900,000"],
      answer: 2,
      wrong: { 0: "This leaves out the NCI's share of the impairment, which it bears under the fair value method.", 1: "This charges the NCI with 60% of the impairment, the parent's share, not its own 40%.", 3: "This charges the whole impairment to the NCI." },
      why: "NCI = 4,000 + 40% x 1,000 - 40% x 500 = 4,000 + 400 - 200 = $4,200,000. With the NCI at fair value, the impairment is shared by holdings.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2h-15", o: "d2h", type: "num", marks: 2, diff: 2,
      stem: "On 30 June 20X7 Rexford Co sold its whole 80% holding in Selby Co for $12,000,000 in cash. Goodwill on Selby, with the non-controlling interest at fair value, was $2,000,000 and has not been impaired. At 30 June 20X7 Selby's net assets in the consolidated statements were $10,500,000 and the non-controlling interest in Selby was $2,500,000. What is the gain on disposal in the consolidated statement of profit or loss? Give your answer in $'000.",
      answer: { value: 2000, dp: 0, unit: "$'000" },
      steps: [
        "Carrying amount given up by the group = net assets 10,500 + goodwill 2,000 - NCI 2,500 = 10,000.",
        "Gain = proceeds 12,000 - 10,000 = 2,000."
      ],
      why: "The group's gain compares the proceeds with the group's share of what leaves the group: the subsidiary's net assets and goodwill, less the part owned by the NCI.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d2-01", area: "d", o: ["d2a", "d2b", "d2d", "d2e", "d2f"],
      scenario: "On 1 January 20X5 Astrel Co bought 800,000 of the 1,000,000 $1 ordinary shares of Brontel Co. It paid $1,500,000 in cash and issued one Astrel share for every four Brontel shares bought, when an Astrel share was worth $6.00; both are recorded in the investment below. The non-controlling interest is measured at fair value, using Brontel's share price of $3.10 at acquisition. Brontel's retained earnings were $1,100,000 at acquisition, and its plant was then worth $200,000 more than carrying amount, with five years of life left. Goodwill has been impaired by $120,000 to 31 December 20X6. During 20X6 Brontel sold goods to Astrel for $300,000 at a margin of 25% on the selling price; Astrel still holds a third of them.",
      table: { caption: "Extracts from the statements of financial position at 31 December 20X6", head: ["Item", "Astrel Co $'000", "Brontel Co $'000"], rows: [["Investment in Brontel", 2700, "-"], ["Property, plant and equipment", 4000, 1800], ["Inventory", 900, 400], ["Share capital ($1 shares)", 3000, 1000], ["Retained earnings", 5000, 1600]] },
      items: [
        {
          id: "mtq-d2-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the goodwill arising on the acquisition of Brontel Co, before impairment? Give your answer in $'000.",
          answer: { value: 1020, dp: 0, unit: "$'000" },
          steps: [
            "Consideration = cash 1,500 + 200,000 shares × $6.00 (1,200) = 2,700.",
            "NCI at fair value = 200,000 × $3.10 = 620.",
            "Net assets at acquisition = 1,000 + 1,100 + 200 = 2,300.",
            "Goodwill = 2,700 + 620 − 2,300 = 1,020."
          ],
          why: "Goodwill is consideration plus the NCI at fair value, less the net assets at fair value at the acquisition date, including the plant uplift.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-2", type: "mc", marks: 2, diff: 3,
          stem: "What is the non-controlling interest in the consolidated statement of financial position at 31 December 20X6?",
          options: ["$675,000", "$699,000", "$680,000", "$579,000"],
          answer: 0,
          wrong: { 1: "This leaves out the NCI's 20% share of the goodwill impairment.", 2: "This leaves out the unrealised profit, which Brontel made as seller and so is shared with the NCI.", 3: "This charges the whole impairment to the NCI." },
          why: "Brontel's adjusted post-acquisition retained earnings = 1,600 − 1,100 − 80 extra depreciation − 25 unrealised profit = 395. NCI = 620 + 20% × 395 − 20% × 120 = $675,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-3", type: "num", marks: 2, diff: 3,
          stem: "What are the consolidated retained earnings at 31 December 20X6? Give your answer in $'000.",
          answer: { value: 5220, dp: 0, unit: "$'000" },
          steps: [
            "Extra depreciation for two years = 200 ÷ 5 × 2 = 80.",
            "Unrealised profit = 300 × 1/3 × 25% = 25, made by Brontel.",
            "Adjusted post-acquisition retained earnings = 1,600 − 1,100 − 80 − 25 = 395.",
            "Consolidated retained earnings = 5,000 + 80% × 395 (316) − 80% × 120 (96) = 5,220."
          ],
          why: "The parent's retained earnings plus its share of the subsidiary's adjusted post-acquisition profit, less its share of goodwill impairment under the fair value method.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-4", type: "match", marks: 2, diff: 2,
          stem: "Suppose Astrel had measured the NCI at its share of net assets instead. Is each statement true or false?",
          rows: ["Goodwill at acquisition would be lower", "Any goodwill impairment would fall on Astrel's owners alone", "The NCI at acquisition would be $540,000", "Consolidated property, plant and equipment would be lower"],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "The NCI would be 20% × $2,300,000 = $460,000, lower than $620,000, so goodwill falls and belongs to the parent only. The subsidiary's assets are consolidated at fair value either way.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What is property, plant and equipment in the consolidated statement of financial position at 31 December 20X6?",
          options: ["$6,000,000", "$5,800,000", "$5,920,000", "$5,960,000"],
          answer: 2,
          wrong: { 0: "This adds the uplift but none of the extra depreciation since acquisition.", 1: "This leaves out the fair value uplift.", 3: "This allows for only one year of extra depreciation; two have passed." },
          why: "PPE = $4,000,000 + $1,800,000 + $200,000 uplift − two years' extra depreciation of $40,000 = $5,920,000.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d2-02", area: "d", o: ["d2c", "d2d", "d2e", "d2f"],
      scenario: "Cardova Co bought 60% of Dentrix Co on 1 April 20X6; the NCI is measured at fair value. Dentrix's income and expenses arise evenly. At acquisition Dentrix's plant was worth $160,000 more than its carrying amount, with four years of life left; depreciation is charged to cost of sales. After the acquisition Cardova sold goods to Dentrix for $200,000 at a mark-up of 25% on cost; Dentrix still holds $40,000 of them at transfer price. Goodwill was impaired by $20,000 at 31 December 20X6. Dentrix paid a dividend of $100,000 in October 20X6. Cardova has also owned 30% of Elmaris Co, an associate, for several years; Elmaris's profit after tax for 20X6 was $300,000. Cardova's investment income includes $60,000 from Dentrix and $30,000 from Elmaris.",
      table: { caption: "Statements of profit or loss for the year to 31 December 20X6", head: ["Item", "Cardova Co $'000", "Dentrix Co $'000"], rows: [["Revenue", 6000, 2400], ["Cost of sales", "(3,600)", "(1,440)"], ["Operating expenses", "(900)", "(360)"], ["Investment income", 150, "-"], ["Income tax", "(400)", "(120)"], ["Profit for the year", 1250, 480]] },
      items: [
        {
          id: "mtq-d2-02-1", type: "mc", marks: 2, diff: 2,
          stem: "What is revenue in the consolidated statement of profit or loss for 20X6?",
          options: ["$8,200,000", "$7,800,000", "$6,880,000", "$7,600,000"],
          answer: 3,
          wrong: { 0: "This includes twelve months of Dentrix's revenue, though it was a subsidiary for nine.", 1: "This leaves in the $200,000 of intra-group sales.", 2: "This adds only 60% of Dentrix's post-acquisition revenue; each line is consolidated in full." },
          why: "Revenue = $6,000,000 + $2,400,000 × 9/12 − $200,000 = $7,600,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-02-2", type: "num", marks: 2, diff: 3,
          stem: "What is cost of sales in the consolidated statement of profit or loss for 20X6? Give your answer in $'000.",
          answer: { value: 4518, dp: 0, unit: "$'000" },
          steps: [
            "Dentrix for nine months = 1,440 × 9/12 = 1,080.",
            "Less the intra-group purchases: 3,600 + 1,080 − 200 = 4,480.",
            "Unrealised profit = 40 × 25/125 = 8.",
            "Extra depreciation for nine months = 160 ÷ 4 × 9/12 = 30.",
            "Cost of sales = 4,480 + 8 + 30 = 4,518."
          ],
          why: "Intra-group purchases come out of cost of sales; the unrealised profit (lower closing inventory) and the extra depreciation on the uplift are added.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-02-3", type: "num", marks: 2, diff: 3,
          stem: "What is the profit for the year attributable to the non-controlling interest? Give your answer in $'000.",
          answer: { value: 124, dp: 0, unit: "$'000" },
          steps: [
            "Dentrix's post-acquisition profit = 480 × 9/12 = 360.",
            "Less extra depreciation 30 and goodwill impairment 20 (NCI at fair value): 310.",
            "Cardova made the intra-group sale, so the unrealised profit is not deducted.",
            "NCI = 40% × 310 = 124."
          ],
          why: "The NCI shares the subsidiary's post-acquisition profit after the adjustments that arise in the subsidiary, including impairment under the fair value method.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-02-4", type: "mc", marks: 2, diff: 1,
          stem: "What is the share of profit of associate for 20X6? Under IFRS 18 it is shown in the investing category.",
          options: ["$30,000", "$90,000", "$300,000", "$210,000"],
          answer: 1,
          wrong: { 0: "This is the dividend Cardova received, which the share of profit replaces.", 2: "This is all of Elmaris's profit, not Cardova's 30% share.", 3: "This is the 70% belonging to Elmaris's other shareholders." },
          why: "Equity method: 30% × $300,000 = $90,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-02-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the $100,000 dividend paid by Dentrix are correct?",
          options: ["Cardova's $60,000 is removed from consolidated investment income", "Cardova's $60,000 is added to consolidated revenue", "The $40,000 paid to the NCI reduces the NCI in the statement of financial position", "Cardova's $60,000 is deducted from goodwill", "Cardova's $60,000 is added to the share of profit of associate"],
          answer: [0, 2],
          wrong: { 1: "A dividend is not a sale, and within the group it is not income.", 3: "A dividend paid out of post-acquisition profit does not change goodwill.", 4: "Dentrix is a subsidiary, not an associate." },
          why: "A dividend from a subsidiary moves cash within the group, so the parent's income is removed. The part paid to outside shareholders leaves the group and reduces the NCI.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d2-03", area: "d", o: ["d2a", "d2b", "d2d", "d2e"],
      scenario: "On 1 January 20X6 Ashwick Co bought 80% of the 4,000,000 $1 equity shares of Brantley Co for $9,000,000 in cash. The non-controlling interest was measured at its fair value of $2,100,000. At that date Brantley's retained earnings were $3,500,000 and its revaluation surplus $500,000, and its plant was worth $400,000 more than its carrying amount, with four years of life left. On 1 January 20X7 Brantley sold Ashwick a machine for $1,500,000; its carrying amount in Brantley's books was then $1,100,000 and its remaining useful life of four years did not change. On 1 July 20X7 Ashwick bought 25% of the equity shares of Corrin Co for $2,000,000, gaining significant influence. Corrin's profit for the year ended 31 December 20X7 was $1,200,000, earned evenly, and on 31 December 20X7 it paid a dividend of $160,000; Ashwick recorded its $40,000 share in investment income, and so in its retained earnings. Neither the goodwill on Brantley nor the investment in Corrin has been impaired. Extracts from the two companies' statements of financial position at 31 December 20X7 are below.",
      table: { caption: "Extracts at 31 December 20X7 ($'000)", head: ["Item", "Ashwick Co", "Brantley Co"], rows: [["Equity shares of $1 each", 10000, 4000], ["Revaluation surplus", 1000, 900], ["Retained earnings", 12000, 5300]] },
      items: [
        {
          id: "mtq-d2-03-1", type: "num", marks: 2, diff: 2,
          stem: "What is the goodwill arising on the acquisition of Brantley Co? Give your answer in $'000.",
          answer: { value: 2700, dp: 0, unit: "$'000" },
          steps: [
            "Net assets at acquisition = share capital 4,000 + retained earnings 3,500 + revaluation surplus 500 + plant uplift 400 = 8,400.",
            "Goodwill = consideration 9,000 + NCI 2,100 − 8,400 = 2,700."
          ],
          why: "Net assets at acquisition are the subsidiary's whole equity then, including its revaluation surplus, plus fair value adjustments, with share capital counted once.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-03-2", type: "mc", marks: 2, diff: 2,
          stem: "By how much is property, plant and equipment reduced in the consolidated statement of financial position at 31 December 20X7 for the machine Brantley sold to Ashwick?",
          options: ["$400,000", "$300,000", "$240,000", "$100,000"],
          answer: 1,
          wrong: { 0: "This removes the profit on transfer but not the excess depreciation charged on it since.", 2: "The asset is reduced in full; only the effect on reserves is shared with the NCI.", 3: "This is the excess depreciation, which is added back, not the unrealised profit left." },
          why: "Profit on transfer = 1,500 − 1,100 = 400; excess depreciation for 20X7 = 400 ÷ 4 = 100; unrealised profit left in the asset = 300.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-03-3", type: "num", marks: 2, diff: 3,
          stem: "What is the non-controlling interest in the consolidated statement of financial position at 31 December 20X7? Give your answer in $'000.",
          answer: { value: 2440, dp: 0, unit: "$'000" },
          steps: [
            "Brantley's post-acquisition retained earnings = 5,300 − 3,500 = 1,800; less extra depreciation on the plant uplift 400 ÷ 4 x 2 years (200) and the unrealised profit on the machine (300): 1,300.",
            "Post-acquisition revaluation surplus = 900 − 500 = 400.",
            "NCI = 2,100 + 20% x (1,300 + 400) = 2,100 + 340 = 2,440."
          ],
          why: "Brantley made the machine sale, so the unrealised profit cuts its post-acquisition profit and the NCI shares it. The NCI also takes 20% of the rise in Brantley's revaluation surplus since acquisition.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-03-4", type: "mc", marks: 2, diff: 2,
          stem: "At what amount is the investment in Corrin Co shown in the consolidated statement of financial position at 31 December 20X7?",
          options: ["$2,260,000", "$2,150,000", "$2,300,000", "$2,110,000"],
          answer: 3,
          wrong: { 0: "This takes 25% of the whole year's profit; Corrin has been an associate for six months.", 1: "This leaves the dividend received in; a dividend from an associate reduces the investment.", 2: "This takes a full year's profit and ignores the dividend received." },
          why: "Investment = cost 2,000 + 25% x 1,200 x 6/12 (150) − dividend received 40 = $2,110,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-03-5", type: "mc", marks: 2, diff: 3,
          stem: "What are the consolidated retained earnings at 31 December 20X7?",
          options: ["$13,150,000", "$13,190,000", "$13,390,000", "$13,090,000"],
          answer: 0,
          wrong: { 1: "This leaves in the $40,000 dividend from Corrin, which the share of its profit replaces.", 2: "This leaves out the unrealised profit on the machine.", 3: "This charges the whole unrealised profit to the parent; Brantley made the sale, so the group bears 80%." },
          why: "12,000 − dividend from Corrin 40 + share of Corrin's profit 150 + 80% x Brantley's adjusted post-acquisition retained earnings 1,300 (1,040) = $13,150,000.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-d2-01", area: "d", o: ["d2a", "d2b", "d2d", "d2e", "d2f"],
      scenario: "On 1 April 20X5 Halvex Co bought 4,800,000 of the 6,000,000 $1 ordinary shares of Ivoric Co. It paid $3,000,000 in cash and issued one Halvex share for every three Ivoric shares bought, when a Halvex share was worth $5.00; the cash and the share issue are recorded (investment in Ivoric, share capital and share premium). Halvex also agreed to pay $2,420,000 on 1 April 20X7; it has recorded nothing for this, and its cost of capital is 10% a year. The NCI is measured at fair value: Ivoric's share price was $3.75 at acquisition. Ivoric's retained earnings were $6,000,000 at acquisition. Its land was then worth $1,000,000 more than carrying amount (still held) and its plant $600,000 more, with five years of life left. Goodwill is impaired by $600,000 at 31 March 20X7. Ivoric sells goods to Halvex at a margin of 20%; Halvex's inventory includes $1,500,000 of them at transfer price. At 31 March 20X7 Ivoric's receivables include $900,000 owed by Halvex, while Halvex's payables show $700,000 owed to Ivoric: Halvex sent $200,000 on 30 March that Ivoric received on 3 April. On 1 October 20X5 Halvex bought 30% of Jarrel Co, an associate, for $2,400,000; Jarrel's retained earnings have risen by $1,800,000 since then. Halvex sold goods to Jarrel during the year, and the unrealised profit in Jarrel's inventory is $100,000. Figures in $'000.",
      table: { caption: "Statements of financial position at 31 March 20X7 ($'000)", head: ["Item", "Halvex Co", "Ivoric Co"], rows: [["Property, plant and equipment", 18000, 12500], ["Investment in Ivoric", 11000, "-"], ["Investment in Jarrel", 2400, "-"], ["Inventory", 3200, 2100], ["Trade receivables", 2600, 1900], ["Cash", 500, 300], ["Share capital ($1 shares)", 10000, 6000], ["Share premium", 6400, "-"], ["Retained earnings", 13200, 8200], ["Loan (non-current)", 5000, "-"], ["Trade payables", 3100, 2600]] },
      items: [
        {
          id: "cr-d2-01-1", type: "fill", marks: 15, diff: 3, unit: "$'000",
          stem: "Complete the consolidated statement of financial position of the Halvex group at 31 March 20X7.",
          lines: [
            { t: "Non-current assets", head: true },
            { t: "Goodwill", gap: { value: 3300, dp: 0 } },
            { t: "Property, plant and equipment", gap: { value: 31860, dp: 0 } },
            { t: "Investment in associate", gap: { value: 2910, dp: 0 } },
            { t: "Current assets", head: true },
            { t: "Inventory", gap: { value: 5000, dp: 0 } },
            { t: "Trade receivables", gap: { value: 3600, dp: 0 } },
            { t: "Cash", gap: { value: 1000, dp: 0 } },
            { t: "Total assets", gap: { value: 47670, dp: 0 }, total: true },
            { t: "Equity", head: true },
            { t: "Share capital", v: 10000 },
            { t: "Share premium", v: 6400 },
            { t: "Retained earnings", gap: { value: 14138, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 4712, dp: 0 } },
            { t: "Total equity", gap: { value: 35250, dp: 0 }, total: true },
            { t: "Non-current liabilities: loan", v: 5000 },
            { t: "Current liabilities", head: true },
            { t: "Deferred consideration", gap: { value: 2420, dp: 0 } },
            { t: "Trade payables", gap: { value: 5000, dp: 0 } },
            { t: "Total equity and liabilities", gap: { value: 47670, dp: 0 }, total: true }
          ],
          steps: [
            "All figures in $'000.",
            "Consideration: cash 3,000 + 1,600 shares × $5.00 (8,000) + deferred 2,420 ÷ 1.21 (2,000) = 13,000.",
            "NCI at acquisition = 1,200 shares × $3.75 = 4,500. Net assets at acquisition = 6,000 + 6,000 + 1,000 + 600 = 13,600.",
            "Goodwill = 13,000 + 4,500 − 13,600 = 3,900, less impairment 600 = 3,300.",
            "PPE = 18,000 + 12,500 + 1,000 + 600 − extra depreciation 600 ÷ 5 × 2 (240) = 31,860.",
            "Unrealised profit = 1,500 × 20% = 300, made by Ivoric. Inventory = 3,200 + 2,100 − 300 = 5,000.",
            "Cash in transit: cash = 500 + 300 + 200 = 1,000; receivables = 2,600 + 1,900 − 900 = 3,600; payables = 3,100 + 2,600 − 700 = 5,000.",
            "Associate = 2,400 + 30% × 1,800 (540) − 30% × 100 unrealised profit (30) = 2,910.",
            "Deferred consideration now = 2,000 × 1.10 × 1.10 = 2,420; unwinding to date 420 charged to retained earnings.",
            "Ivoric's adjusted post-acquisition retained earnings = 8,200 − 6,000 − 240 − 300 = 1,660.",
            "Retained earnings = 13,200 + 80% × 1,660 (1,328) − 80% × 600 (480) + 540 − 30 − 420 = 14,138.",
            "NCI = 4,500 + 20% × 1,660 (332) − 20% × 600 (120) = 4,712.",
            "Total equity = 10,000 + 6,400 + 14,138 + 4,712 = 35,250; plus liabilities 5,000 + 2,420 + 5,000 = 47,670, equal to total assets."
          ],
          why: "Assets are added in full at fair value after removing intra-group items; goodwill is net of impairment shared 80:20 under the fair value method; the associate is one line; the parent bears the unwinding of the discount and the unrealised profit on its sales to the associate.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d2-01-2", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Halvex's finance director asks what the figures would have been had the NCI in Ivoric been measured at its share of net assets. Complete the working.",
          lines: [
            { t: "Goodwill at acquisition, NCI at share of net assets", head: true },
            { t: "Consideration", gap: { value: 13000, dp: 0 } },
            { t: "NCI at its share of net assets at acquisition", gap: { value: 2720, dp: 0 } },
            { t: "Less net assets of Ivoric at fair value at acquisition", gap: { value: 13600, dp: 0 } },
            { t: "Goodwill at acquisition", gap: { value: 2120, dp: 0 }, total: true },
            { t: "NCI at 31 March 20X7, at its share of net assets", gap: { value: 3052, dp: 0 } },
            { t: "Under this method an impairment of goodwill is borne by", gap: { choose: ["The owners of Halvex only", "Halvex's owners and the NCI, 80:20"], answer: 0 } }
          ],
          steps: [
            "All figures in $'000.",
            "Consideration = 3,000 + 8,000 + 2,000 = 13,000.",
            "Net assets at acquisition = 6,000 + 6,000 + 1,000 + 600 = 13,600; NCI = 20% × 13,600 = 2,720.",
            "Goodwill = 13,000 + 2,720 − 13,600 = 2,120.",
            "Net assets at 31 March 20X7 at fair value = 13,600 + adjusted post-acquisition profit 1,660 = 15,260; NCI = 20% × 15,260 = 3,052.",
            "Only the parent's goodwill is recognised, so the parent's owners bear any impairment."
          ],
          why: "The share-of-net-assets method values the NCI at its percentage of net assets at fair value, at acquisition and later, so goodwill is the parent's alone.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-d2-02", area: "d", o: ["d2a", "d2c", "d2d", "d2e", "d2f"],
      scenario: "On 1 April 20X6 Kelmont Co bought 3,000,000 of the 4,000,000 $1 shares of Lanvery Co for $5,000,000 in cash and a further $3,630,000 payable on 1 April 20X8; Kelmont's cost of capital is 10% a year and it has recorded only the cash. The NCI is measured at fair value: Lanvery's share price was $2.40 at acquisition. Lanvery's retained earnings were $2,800,000 on 1 January 20X6, and its income and expenses arise evenly. At acquisition Lanvery's plant was worth $480,000 more than carrying amount, with four years of life left; depreciation is charged to cost of sales. After the acquisition Lanvery sold goods to Kelmont for $1,600,000 at a mark-up of 25% on cost; Kelmont still holds a quarter of them. Goodwill was impaired by $250,000 at 31 December 20X6 (an administrative expense). Lanvery paid a dividend of $400,000 on 30 November 20X6. Kelmont has held 30% of Mardrel Co, an associate, for years; Mardrel's profit after tax for 20X6 was $600,000. Kelmont's investment income is $300,000 from Lanvery, $60,000 from Mardrel and $90,000 of interest on deposits.",
      table: { caption: "Statements of profit or loss for the year to 31 December 20X6 ($'000)", head: ["Item", "Kelmont Co", "Lanvery Co"], rows: [["Revenue", 24000, 9600], ["Cost of sales", "(15,000)", "(6,000)"], ["Gross profit", 9000, 3600], ["Distribution costs", "(1,400)", "(800)"], ["Administrative expenses", "(2,200)", "(640)"], ["Operating profit", 5400, 2160], ["Investment income", 450, "-"], ["Profit before financing and income taxes", 5850, 2160], ["Finance costs", "(300)", "(160)"], ["Profit before tax", 5550, 2000], ["Income tax", "(1,250)", "(800)"], ["Profit for the year", 4300, 1200]] },
      items: [
        {
          id: "cr-d2-02-1", type: "fill", marks: 15, diff: 3, unit: "$'000",
          stem: "Complete the consolidated statement of profit or loss of the Kelmont group for the year to 31 December 20X6, in the IFRS 18 layout.",
          lines: [
            { t: "Revenue", gap: { value: 29600, dp: 0 } },
            { t: "Less cost of sales", gap: { value: 18070, dp: 0 } },
            { t: "Gross profit", gap: { value: 11530, dp: 0 }, total: true },
            { t: "Less distribution costs", gap: { value: 2000, dp: 0 } },
            { t: "Less administrative expenses", gap: { value: 2930, dp: 0 } },
            { t: "Operating profit", gap: { value: 6600, dp: 0 }, total: true },
            { t: "Investment income", gap: { value: 90, dp: 0 } },
            { t: "Share of profit of associate", gap: { value: 180, dp: 0 } },
            { t: "Profit before financing and income taxes", gap: { value: 6870, dp: 0 }, total: true },
            { t: "Less finance costs (financing category, including any unwinding of a discount)", gap: { value: 645, dp: 0 } },
            { t: "Profit before tax", gap: { value: 6225, dp: 0 }, total: true },
            { t: "Less income tax", gap: { value: 1850, dp: 0 } },
            { t: "Profit for the year", gap: { value: 4375, dp: 0 }, total: true },
            { t: "Attributable to", head: true },
            { t: "Owners of Kelmont Co", gap: { value: 4255, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 120, dp: 0 } }
          ],
          steps: [
            "All figures in $'000. Lanvery is included for nine months (9/12).",
            "Revenue = 24,000 + 7,200 − 1,600 intra-group = 29,600.",
            "Unrealised profit = 1,600 × 1/4 × 25/125 = 80; extra depreciation = 480 ÷ 4 × 9/12 = 90.",
            "Cost of sales = 15,000 + 4,500 − 1,600 + 80 + 90 = 18,070; gross profit 11,530.",
            "Distribution = 1,400 + 600 = 2,000; administrative = 2,200 + 480 + 250 impairment = 2,930; operating profit = 6,600.",
            "Investing category: investment income = 450 − 300 − 60 = 90; share of profit of associate = 30% × 600 = 180; profit before financing and income taxes = 6,870.",
            "Deferred consideration at present value = 3,630 ÷ 1.21 = 3,000; unwinding = 3,000 × 10% × 9/12 = 225.",
            "Finance costs = 300 + 120 + 225 unwinding of the discount on the deferred consideration (financing under IFRS 18) = 645; profit before tax = 6,225.",
            "Tax = 1,250 + 600 = 1,850; profit for the year = 4,375.",
            "NCI = 25% × (900 − 90 − 80 − 250) = 25% × 480 = 120 (Lanvery sold the goods; NCI at fair value bears impairment).",
            "Owners = 4,375 − 120 = 4,255. Check: 4,300 − 300 − 60 − 225 + 75% × 480 + 180 = 4,255."
          ],
          why: "Under IFRS 18 the associate's result and investment income sit in the investing category and the unwinding of the discount in financing. Intra-group sales and dividends are removed; Lanvery's adjustments, as seller and at fair value, are shared with the NCI.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d2-02-2", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Complete the working for goodwill on the acquisition of Lanvery Co.",
          lines: [
            { t: "Cash paid at acquisition", v: 5000 },
            { t: "Deferred consideration at present value", gap: { value: 3000, dp: 0 } },
            { t: "Non-controlling interest at fair value", gap: { value: 2400, dp: 0 } },
            { t: "Less net assets of Lanvery at fair value at acquisition", gap: { value: 7580, dp: 0 } },
            { t: "Goodwill at acquisition", gap: { value: 2820, dp: 0 }, total: true },
            { t: "Goodwill at 31 December 20X6", gap: { value: 2570, dp: 0 }, total: true }
          ],
          steps: [
            "All figures in $'000.",
            "Deferred consideration = 3,630 ÷ 1.10² = 3,000.",
            "NCI = 1,000 shares × $2.40 = 2,400.",
            "Retained earnings at acquisition = 2,800 + 1,200 × 3/12 = 3,100; net assets = 4,000 + 3,100 + 480 = 7,580.",
            "Goodwill = 5,000 + 3,000 + 2,400 − 7,580 = 2,820; less impairment 250 = 2,570."
          ],
          why: "Consideration includes deferred cash at its present value; the net assets at acquisition include the three months' profit before 1 April and the plant uplift.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-d2-03", area: "d", o: ["d2c", "d2d", "d2f", "d2h"],
      scenario: "Nethris Co has two subsidiaries. It has owned 80% of Orvant Co for many years. A fair value uplift on Orvant's buildings at acquisition adds depreciation of $60,000 a year, and goodwill on Orvant (NCI at fair value) was impaired by $100,000 in 20X7; both are operating expenses. During 20X7 Nethris sold goods to Orvant for $800,000 at a margin of 25% on the selling price; Orvant still holds $200,000 of them. Orvant paid a dividend of $300,000 in 20X7, and Nethris recorded its share in investment income. Nethris bought 70% of Pavlen Co on 1 January 20X3 for $4,200,000, when the NCI's fair value was $1,500,000 and Pavlen's net assets were $4,500,000 (no fair value adjustments); goodwill on Pavlen was never impaired. On 30 September 20X7 Nethris sold its whole holding in Pavlen for $6,000,000. Pavlen, a separate major line of business, had net assets of $6,000,000 on 1 January 20X7, paid no dividends, and earned its profit evenly. Nethris has put the proceeds in a suspense account, so no gain is in its statement below. Ignore tax on the disposal.",
      table: { caption: "Statements of profit or loss for the year to 31 December 20X7 ($'000)", head: ["Item", "Nethris Co", "Orvant Co", "Pavlen Co (whole year)"], rows: [["Revenue", 18000, 7200, 4800], ["Cost of sales", "(11,000)", "(4,300)", "(3,000)"], ["Gross profit", 7000, 2900, 1800], ["Operating expenses", "(2,600)", "(1,100)", "(840)"], ["Operating profit", 4400, 1800, 960], ["Investment income", 330, "-", "-"], ["Profit before financing and income taxes", 4730, 1800, 960], ["Finance costs", "(400)", "(100)", "-"], ["Profit before tax", 4330, 1700, 960], ["Income tax", "(1,000)", "(400)", "(240)"], ["Profit for the year", 3330, 1300, 720]] },
      items: [
        {
          id: "cr-d2-03-1", type: "fill", marks: 15, diff: 3, unit: "$'000",
          stem: "Complete the consolidated statement of profit or loss of the Nethris group for the year to 31 December 20X7, showing Pavlen as a discontinued operation.",
          lines: [
            { t: "Continuing operations", head: true },
            { t: "Revenue", gap: { value: 24400, dp: 0 } },
            { t: "Less cost of sales", gap: { value: 14550, dp: 0 } },
            { t: "Gross profit", gap: { value: 9850, dp: 0 }, total: true },
            { t: "Less operating expenses", gap: { value: 3860, dp: 0 } },
            { t: "Operating profit", gap: { value: 5990, dp: 0 }, total: true },
            { t: "Investment income", gap: { value: 90, dp: 0 } },
            { t: "Profit before financing and income taxes", gap: { value: 6080, dp: 0 }, total: true },
            { t: "Less finance costs", gap: { value: 500, dp: 0 } },
            { t: "Profit before tax", gap: { value: 5580, dp: 0 }, total: true },
            { t: "Less income tax", gap: { value: 1400, dp: 0 } },
            { t: "Profit for the year from continuing operations", gap: { value: 4180, dp: 0 }, total: true },
            { t: "Discontinued operation", head: true },
            { t: "Profit for the year from the discontinued operation", gap: { value: 912, dp: 0 } },
            { t: "Profit for the year", gap: { value: 5092, dp: 0 }, total: true },
            { t: "Attributable to", head: true },
            { t: "Owners of Nethris Co", gap: { value: 4702, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 390, dp: 0 } }
          ],
          steps: [
            "All figures in $'000. Continuing operations are Nethris and Orvant for the whole year.",
            "Revenue = 18,000 + 7,200 − 800 = 24,400. Unrealised profit = 200 × 25% = 50.",
            "Cost of sales = 11,000 + 4,300 − 800 + 50 = 14,550; gross profit 9,850.",
            "Operating expenses = 2,600 + 1,100 + 60 + 100 = 3,860; operating profit 5,990.",
            "Investment income = 330 − 80% × 300 dividend from Orvant (240) = 90; profit before financing and income taxes 6,080.",
            "Finance costs = 400 + 100 = 500; profit before tax 5,580; tax = 1,000 + 400 = 1,400; continuing profit 4,180.",
            "Pavlen's profit to 30 September = 720 × 9/12 = 540; net assets at disposal = 6,000 + 540 = 6,540.",
            "Goodwill on Pavlen = 4,200 + 1,500 − 4,500 = 1,200; NCI at disposal = 1,500 + 30% × (6,540 − 4,500) = 2,112.",
            "Group gain = 6,000 − (6,540 + 1,200 − 2,112) = 372; discontinued operation = 540 + 372 = 912.",
            "Profit for the year = 4,180 + 912 = 5,092.",
            "NCI = 20% × (1,300 − 60 − 100) (228) + 30% × 540 (162) = 390; owners = 4,702.",
            "Check: 3,330 − 240 − 50 + 80% × 1,140 + 70% × 540 + 372 = 4,702."
          ],
          why: "Pavlen is consolidated to the date of sale and, as a separate major line, shown as one amount: its profit to disposal plus the group gain. The NCI shares Orvant's adjusted profit and Pavlen's profit to disposal; the gain belongs to the parent.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d2-03-2", type: "write", marks: 5, diff: 2,
          stem: "Nethris's own statements will show a gain of $1,800,000 on the sale of Pavlen. Explain to Nethris's directors why the gain in the consolidated statements differs from this, and why the sale is presented as it is in the consolidated statement of profit or loss.",
          guide: [
            { p: "Nethris's own gain compares the proceeds of $6,000,000 with the cost of its investment, $4,200,000", m: 1 },
            { p: "The group's gain compares the proceeds with what the group gives up: Pavlen's net assets at disposal plus goodwill, less the NCI", m: 1 },
            { p: "The difference is the group's 70% share of Pavlen's profits since 1 January 20X3 (70% × $2,040,000 = $1,428,000), already counted in group retained earnings, so counting it again would double count", m: 2 },
            { p: "Pavlen is consolidated only up to 30 September 20X7, when control was lost; its assets, liabilities, goodwill and NCI then leave the group, giving a group gain of $372,000", m: 1 },
            { p: "Pavlen is a separate major line of business, so it is a discontinued operation under IFRS 5", m: 1 },
            { p: "Its nine months' profit and the gain are shown as one amount after continuing operations, and the comparatives are re-presented", m: 1 },
            { p: "This lets users judge the profit the remaining group can be expected to earn in future", m: 1 }
          ],
          model: "In its own statements Nethris holds Pavlen as an investment at cost, $4,200,000, so its gain is the $6,000,000 proceeds less that cost: $1,800,000. The group instead carries Pavlen's net assets and goodwill, and the group's gain compares the proceeds with what leaves the group: net assets at disposal of $6,540,000 plus goodwill of $1,200,000, less the non-controlling interest of $2,112,000, a gain of $372,000. Pavlen's results are consolidated up to 30 September 20X7, when control was lost, and its assets, liabilities, goodwill and NCI then leave the group. Since acquisition Pavlen has earned $2,040,000, and the group's 70% share, $1,428,000, has already been included in consolidated profit year by year. Counting it again in the gain would count it twice, which is why the group gain is $1,428,000 lower. Pavlen is a separate major line of business, so IFRS 5 treats it as a discontinued operation. Its profit for the nine months to 30 September and the group's gain on the sale are shown as a single amount after the profit from continuing operations, with the comparatives re-presented. This separates the results that will not recur from those of the businesses Nethris keeps, so users can better judge the group's future profit.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-d2-04", area: "d", o: ["d2b", "d2c", "d2d", "d2e", "d2f"],
      scenario: "On 1 April 20X7 Quillan Co bought 75% of the equity shares of Rendle Co. The non-controlling interest is measured at fair value. At the acquisition date Rendle's plant was worth $1,600,000 more than its carrying amount, with four years of life left; depreciation is charged to cost of sales. Goodwill on Rendle was impaired by $180,000 at 31 December 20X7, charged to administrative expenses. After the acquisition Rendle sold goods to Quillan for $2,000,000 at a mark-up of 25% on cost; Quillan still held 40% of them at 31 December 20X7. On 30 November 20X7 Rendle paid a dividend of $400,000. On 1 July 20X7 Quillan bought 30% of the equity shares of Sallow Co, gaining significant influence. Sallow's profit for 20X7 was $1,400,000, earned evenly, and on 31 December 20X7 it paid a dividend of $200,000. Quillan's investment income is its share of both dividends and $140,000 of interest on a bank deposit. Rendle's income and expenses arise evenly through the year. On 31 December 20X7 Quillan revalued its head office and Rendle its land, both upwards; neither had been revalued before. Rendle's revaluation is after acquisition. Ignore deferred tax.",
      table: { caption: "Statements of profit or loss and other comprehensive income, year ended 31 December 20X7 ($'000)", head: ["Item", "Quillan Co", "Rendle Co"], rows: [["Revenue", 40000, 16000], ["Cost of sales", "(26,000)", "(9,600)"], ["Distribution costs", "(2,500)", "(800)"], ["Administrative expenses", "(3,700)", "(1,600)"], ["Operating profit", 7800, 4000], ["Investment income", 500, "-"], ["Profit before financing and income taxes", 8300, 4000], ["Finance costs", "(700)", "(200)"], ["Profit before tax", 7600, 3800], ["Income tax", "(1,800)", "(1,000)"], ["Profit for the year", 5800, 2800], ["Other comprehensive income: gain on revaluation", 1000, 600], ["Total comprehensive income", 6800, 3400]] },
      items: [
        {
          id: "cr-d2-04-1", type: "fill", marks: 15, diff: 3, unit: "$'000",
          stem: "Complete the consolidated statement of profit or loss and other comprehensive income of the Quillan group for the year ended 31 December 20X7, in the IFRS 18 layout. Enter every figure as a positive number; the labels say which lines are deducted. Show your workings: marks follow a correct method on your own figures.",
          lines: [
            { t: "Revenue", gap: { value: 50000, dp: 0 } },
            { t: "Cost of sales (deducted)", gap: { value: 31660, dp: 0 } },
            { t: "Gross profit", gap: { value: 18340, dp: 0 }, total: true },
            { t: "Distribution costs (deducted)", gap: { value: 3100, dp: 0 } },
            { t: "Administrative expenses (deducted)", gap: { value: 5080, dp: 0 } },
            { t: "Operating profit", gap: { value: 10160, dp: 0 }, total: true },
            { t: "Investment income", gap: { value: 140, dp: 0 } },
            { t: "Share of profit of associate", gap: { value: 210, dp: 0 } },
            { t: "Profit before financing and income taxes", gap: { value: 10510, dp: 0 }, total: true },
            { t: "Finance costs (deducted)", gap: { value: 850, dp: 0 } },
            { t: "Income tax (deducted)", gap: { value: 2550, dp: 0 } },
            { t: "Profit for the year", gap: { value: 7110, dp: 0 }, total: true },
            { t: "Other comprehensive income: gains on revaluation", gap: { value: 1600, dp: 0 } },
            { t: "Total comprehensive income for the year", gap: { value: 8710, dp: 0 }, total: true },
            { t: "Profit for the year attributable to", head: true },
            { t: "Owners of Quillan Co", gap: { value: 6745, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 365, dp: 0 } },
            { t: "Total comprehensive income attributable to", head: true },
            { t: "Owners of Quillan Co", gap: { value: 8195, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 515, dp: 0 } }
          ],
          steps: [
            "Rendle is consolidated for nine months (9/12), each line added in full, never scaled to 75%.",
            "Revenue = 40,000 + 16,000 × 9/12 (12,000) − 2,000 intra-group = 50,000.",
            "Unrealised profit = 2,000 × 40% × 25/125 = 160 (Rendle sold). Extra depreciation = 1,600 ÷ 4 × 9/12 = 300.",
            "Cost of sales = 26,000 + 7,200 − 2,000 + 160 + 300 = 31,660; gross profit = 18,340.",
            "Distribution = 2,500 + 600 = 3,100. Administrative = 3,700 + 1,200 + 180 impairment = 5,080. Operating profit = 18,340 − 3,100 − 5,080 = 10,160.",
            "Investment income = 500 − dividend from Rendle (75% × 400 = 300) − dividend from Sallow (30% × 200 = 60) = 140.",
            "Share of profit of associate = 30% × 1,400 × 6/12 = 210. Profit before financing and income taxes = 10,160 + 140 + 210 = 10,510.",
            "Finance costs = 700 + 150 = 850; profit before tax = 9,660. Tax = 1,800 + 750 = 2,550; profit for the year = 7,110.",
            "OCI = 1,000 + 600 (all after acquisition) = 1,600; total comprehensive income = 8,710.",
            "Rendle's adjusted post-acquisition profit = 2,100 − 160 − 300 − 180 = 1,460; NCI share of profit = 25% × 1,460 = 365; owners = 7,110 − 365 = 6,745.",
            "NCI share of total comprehensive income = 365 + 25% × 600 = 515; owners = 8,710 − 515 = 8,195.",
            "Check: owners' profit = 5,800 − 300 − 60 + 75% × 1,460 + 210 = 6,745."
          ],
          why: "A subsidiary is added line by line from the date of control; intra-group sales, unrealised profit and dividends come out; the associate is one line in the investing category; the NCI shares Rendle's adjusted profit and its post-acquisition other comprehensive income.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d2-04-2", type: "write", marks: 5, diff: 2,
          stem: "Quillan's finance director asks why Sallow Co's revenue and expenses are not added to the group's, and how Sallow is accounted for in the consolidated financial statements. Explain.",
          guide: [
            { p: "Sallow is an associate: a 30% holding gives significant influence (the power to take part in its financial and operating decisions) but not control, so it is not consolidated line by line.", m: 1 },
            { p: "IAS 28 requires the equity method: the group's share of Sallow's results is shown as one line, share of profit of associate, in the investing category under IFRS 18.", m: 1 },
            { p: "Only the profit since 1 July 20X7 is included, time-apportioned: 30% × $1,400,000 × 6/12 = $210,000.", m: 1 },
            { p: "The $60,000 dividend received is not income in the group statements: it is removed from investment income, as the share of profit replaces it, and it reduces the investment.", m: 1 },
            { p: "In the consolidated statement of financial position the investment is one line at cost plus the group's share of post-acquisition profit less dividends received, less any impairment.", m: 1 },
            { p: "There is no non-controlling interest in an associate, and trading with it is not cancelled; only the group's share of any unrealised profit is removed.", m: 1 }
          ],
          model: "Sallow is not a subsidiary. Quillan's 30% holding gives it significant influence, the power to take part in Sallow's financial and operating policy decisions, but not control, so Sallow's revenue, expenses, assets and liabilities are not added line by line. Instead IAS 28 requires the equity method. In the consolidated statement of profit or loss the group's share of Sallow's profit after tax appears as a single line, share of profit of associate, in the investing category under IFRS 18. As Sallow became an associate on 1 July 20X7, only its profit since then is included: 30% of $1,400,000 for six months, $210,000. The $60,000 dividend Quillan received is not income of the group, because the share of profit already includes the profit from which it was paid; it is removed from investment income and reduces the carrying amount of the investment. In the consolidated statement of financial position the investment in associate is one line, measured at cost plus the group's share of Sallow's post-acquisition profit less dividends received and any impairment. There is no non-controlling interest in an associate, and sales to or from it are not cancelled, though the group's share of any unrealised profit on them would be removed.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
