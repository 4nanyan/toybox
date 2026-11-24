// ACCA FR part B9: Reporting financial performance (IFRS 5, IFRS 18 material items, IAS 8, IAS 33, IFRS S1). Original
// content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b9 = {
  lessons: {
    b9a: {
      cap: "Held for sale",
      tldr: "Assets to be sold are held at the lower of carrying amount and fair value less costs to sell; discontinued results are shown apart.",
      icon: "flag",
      points: [
        { h: "Why shown apart", t: "Users forecast from the **continuing operations**. Showing the results of a part being sold or closed on their own line tells them what the business will earn from what it keeps." },
        { h: "Discontinued operation", t: "A **component** disposed of or held for sale that is a separate major line of business or geographical area, part of one plan to dispose of one, or a subsidiary bought only to resell." },
        { h: "Held for sale", t: "Available for **immediate sale** in its present condition, and the sale **highly probable**: management committed, a buyer search begun, a reasonable asking price, completion expected within **12 months**." },
        { h: "Measure it", t: "First update the carrying amount under its own standard: depreciate to the classification date, and **revalue** an asset on the revaluation model (gain to OCI). Then take the **lower** of that and **fair value less costs to sell**." },
        { h: "Write-downs and later rises", t: "A write-down to fair value less costs to sell is an **impairment loss** in profit or loss, even for a revalued asset. A later rise is a gain only up to losses **already recognised**: no higher than at classification." },
        { h: "Stop depreciating", t: "An asset held for sale is **not depreciated**. It is shown on its own line, separately from other assets; a disposal group's liabilities are shown separately from other liabilities." },
        { h: "One line in profit", t: "Profit or loss shows one figure in IFRS 18's **discontinued operations** category: the **post-tax** result plus the post-tax loss or gain on remeasurement or disposal. Comparatives are re-presented." },
        { h: "Abandoned is not sold", t: "An asset to be **abandoned** is not held for sale, because it will not be recovered by sale. A component that is closed can still be a discontinued operation once it has closed." }
      ],
      visual: {
        kind: "flow", title: "Classifying an asset as held for sale",
        steps: [
          { h: "Decision to sell", t: "Management commits to a plan" },
          { h: "Criteria met", t: "Ready now, sale highly probable within 12 months" },
          { h: "Update carrying amount", t: "Depreciate up to the date of classification" },
          { h: "Take the lower", t: "Carrying amount or fair value less costs to sell" },
          { h: "Stop depreciating", t: "Show it on its own line until sold" }
        ]
      },
      terms: [
        { t: "Non-current asset held for sale", d: "A non-current asset whose carrying amount will be recovered mainly by sale rather than by continuing use, and which meets the IFRS 5 criteria." },
        { t: "Discontinued operation", d: "A component of an entity that has been disposed of or is held for sale and is a separate major line of business or geographical area of operations." },
        { t: "Fair value less costs to sell", d: "The price an asset would fetch in an orderly sale, less the extra costs directly caused by selling it." },
        { t: "Disposal group", d: "A group of assets, with any liabilities directly linked to them, to be disposed of together in one transaction." },
        { t: "Component of an entity", d: "Operations and cash flows that can be clearly told apart from the rest of the entity, for operating and for reporting purposes." }
      ],
      example: {
        scenario: "Whinmoor Co bought a machine for $600,000 on 1 January 20X2 and depreciates it at 10% a year on cost. On 1 April 20X6 the machine meets the criteria to be held for sale; its fair value is $330,000 and selling it will cost $8,000. The year ends on 31 December.",
        steps: [
          "Carrying amount at 1 January 20X6: $600,000 - 4 years x $60,000 = $360,000.",
          "Depreciate to the date of classification: $60,000 x 3/12 = $15,000, leaving $345,000.",
          "Fair value less costs to sell: $330,000 - $8,000 = $322,000.",
          "The lower of $345,000 and $322,000 is $322,000: an impairment loss of $23,000.",
          "No depreciation from 1 April; the machine is shown as held for sale at $322,000."
        ],
        answer: "Profit or loss bears $15,000 of depreciation and a $23,000 impairment loss; the asset is carried at $322,000."
      },
      traps: [
        { wrong: "Keep depreciating until the sale.", right: "Depreciation stops on classification as held for sale." },
        { wrong: "Use fair value less costs to sell when it is higher.", right: "Take the lower of it and the carrying amount: no gain on classification." },
        { wrong: "A plant to be closed down is held for sale.", right: "An asset to be abandoned is not sold, so it is not held for sale." },
        { wrong: "A discontinued operation is shown line by line.", right: "The face shows one post-tax figure; the analysis can go in the notes." },
        { wrong: "Criteria met after the year end count.", right: "If they are met only after the reporting date, the asset is not held for sale at that date." },
        { wrong: "A later rise in fair value less costs to sell is a gain in full.", right: "Only up to the impairment losses already recognised, so the asset goes no higher than its amount at classification." }
      ],
      check: {
        q: "How is a non-current asset held for sale measured?",
        options: ["At its fair value, even if higher than its carrying amount", "At the lower of carrying amount and fair value less costs to sell", "At its carrying amount, depreciated until the sale"],
        answer: 1,
        why: "IFRS 5 measures it at the lower of the two, and stops depreciating it."
      }
    },
    b9b: {
      cap: "Material items",
      tldr: "Material income and expense items are disclosed on their own, by nature and amount, in the statement or in the notes, within profit or loss.",
      icon: "search",
      points: [
        { h: "The rule", t: "Under **IFRS 18**, when an item of income or expense is **material**, its nature and amount are presented **separately** in the statement of profit or loss or disclosed in the notes." },
        { h: "What material means", t: "Information is material if omitting, misstating or obscuring it could reasonably be expected to **influence the decisions** of the primary users of the financial statements." },
        { h: "Size and nature", t: "Materiality depends on **size or nature**. A small amount can be material because of what it is, such as a payment to a director." },
        { h: "Typical items", t: "Write-downs of **inventory** to net realisable value or of property, plant and equipment to recoverable amount, and their reversals; **restructuring** costs; disposals of assets and investments." },
        { h: "More typical items", t: "Settlements of **litigation** and other **reversals of provisions**." },
        { h: "Still in profit or loss", t: "These items stay in profit or loss for the period. They are shown apart so users see them, not moved to other comprehensive income or retained earnings." },
        { h: "Still in its category", t: "A material item stays in its IFRS 18 **category**: an inventory write-down or a gain on selling a factory is in the **operating** category, so it is part of operating profit." },
        { h: "By nature or function", t: "Operating expenses are shown by **nature**, by **function** (cost of sales, selling, administration) or a mix. Shown by function, a single note gives depreciation, amortisation, employee benefits, impairments and inventory write-downs." }
      ],
      visual: {
        kind: "compare", title: "Disclosed on its own or not?",
        cols: ["Item", "Shown apart when material?"],
        rows: [
          { h: "Inventory written down to NRV", cells: ["Write-down", "Yes"] },
          { h: "Restructuring of a division", cells: ["Restructuring costs", "Yes"] },
          { h: "Court case settled", cells: ["Litigation settlement", "Yes"] },
          { h: "Factory sold at a gain", cells: ["Disposal gain", "Yes"] },
          { h: "Normal monthly wages", cells: ["Routine expense", "No, in its usual line"] }
        ]
      },
      terms: [
        { t: "Material", d: "Information is material if omitting, misstating or obscuring it could reasonably be expected to influence users' decisions." },
        { t: "Net realisable value", d: "The estimated selling price less the estimated costs to complete and sell." },
        { t: "Operating category", d: "The IFRS 18 category of the statement of profit or loss for income and expenses not classified in investing, financing, income taxes or discontinued operations." },
        { t: "Restructuring", d: "A programme planned and controlled by management that materially changes the scope or manner of a business." }
      ],
      example: {
        scenario: "Corbel Co has revenue of $80 million and profit before tax of $6 million. This year it wrote down slow-moving inventory from cost of $2.3 million to net realisable value of $0.9 million and paid $0.2 million in routine repairs.",
        steps: [
          "Write-down = $2.3 million - $0.9 million = $1.4 million.",
          "$1.4 million is over a fifth of profit before tax, so it is material by size.",
          "Disclose its nature and amount separately, on the face or in the notes.",
          "The routine repairs are normal expenses and stay within their usual line."
        ],
        answer: "Corbel discloses a $1.4 million inventory write-down as a separate item within profit or loss."
      },
      traps: [
        { wrong: "Material items go to other comprehensive income.", right: "They stay in profit or loss; they are only shown apart." },
        { wrong: "Showing an item apart takes it out of operating profit.", right: "It stays in its IFRS 18 category; it is only shown or disclosed apart." },
        { wrong: "Only large amounts can be material.", right: "Nature matters too: a small item can be material." },
        { wrong: "Separate disclosure must be on the face.", right: "It can be on the face or in the notes." }
      ],
      check: {
        q: "Where may the nature and amount of a material item of expense be disclosed?",
        options: ["Only in the statement of changes in equity", "In the statement of profit or loss or in the notes", "In other comprehensive income, outside profit"],
        answer: 1,
        why: "IFRS 18 allows separate presentation in the statement or disclosure in the notes; the item stays in profit or loss."
      }
    },
    b9c: {
      cap: "Policies and errors",
      tldr: "Policy changes and error corrections go back: restate comparatives and opening equity. Changes in estimates go forward only.",
      icon: "cycle",
      points: [
        { h: "Accounting policies", t: "Under **IAS 8** (now titled Basis of Preparation of Financial Statements): the principles, bases, rules and practices used to prepare the statements, such as an inventory **cost formula** or the **measurement basis** of investment property." },
        { h: "When a policy may change", t: "Only if an IFRS **requires** it, or the change gives **reliable and more relevant** information. A policy for transactions that are new or differ in substance is not a change." },
        { h: "Retrospective", t: "A changed policy is applied as if it had always applied: **restate comparatives** and adjust the opening balance of each affected part of equity for the earliest period shown." },
        { h: "Accounting estimates", t: "Monetary amounts subject to **measurement uncertainty**: useful lives, residual values, depreciation methods, expected credit losses, warranty and inventory obsolescence provisions." },
        { h: "Prospective", t: "A change in an estimate affects the **current period** and future periods only. Nothing earlier is restated; the new estimate is used from the date of change." },
        { h: "Prior period errors", t: "Omissions and misstatements in earlier statements from failing to use reliable information that was available, such as **mistakes**, oversights, misread facts and **fraud**." },
        { h: "Correcting errors", t: "A material prior period error is corrected **retrospectively**: restate the comparatives and opening retained earnings, never through the current year's profit." },
        { h: "Two exceptions", t: "A new IFRS follows its own **transition** rules. Moving property, plant and equipment to the **revaluation model** is a revaluation under IAS 16, not a retrospective change." }
      ],
      visual: {
        kind: "compare", title: "IAS 8 at a glance",
        cols: ["Change of policy", "Change of estimate", "Prior period error"],
        rows: [
          { h: "Example", cells: ["FIFO to weighted average", "Useful life revised", "Asset expensed by mistake"] },
          { h: "Applied", cells: ["Retrospectively", "Prospectively", "Retrospectively"] },
          { h: "Comparatives", cells: ["Restated", "Not restated", "Restated"] },
          { h: "Opening retained earnings", cells: ["Adjusted", "Not adjusted", "Adjusted"] },
          { h: "Current year profit", cells: ["New policy only", "Bears the change", "Bears none of it"] }
        ]
      },
      terms: [
        { t: "Accounting policy", d: "A specific principle, basis, convention, rule or practice an entity applies in preparing its financial statements." },
        { t: "Accounting estimate", d: "A monetary amount in the financial statements that is subject to measurement uncertainty." },
        { t: "Prior period error", d: "An omission or misstatement in earlier financial statements caused by failing to use, or misusing, reliable information that was available." },
        { t: "Retrospective application", d: "Applying a policy or correction as if it had always applied, restating comparatives and opening equity." },
        { t: "Prospective application", d: "Applying a change from its date onwards, to the current and future periods only." }
      ],
      example: {
        scenario: "Tolland Co bought plant for $240,000 on 1 January 20X1, with a 12-year life and no residual value. On 1 January 20X6 it decides the plant will last only 4 more years and will then be sold for $20,000.",
        steps: [
          "This is a change in an accounting estimate: apply it prospectively.",
          "Carrying amount at 1 January 20X6: $240,000 - 5 x $20,000 = $140,000.",
          "Depreciable amount from now: $140,000 - $20,000 = $120,000.",
          "Spread over the 4 remaining years: $120,000 / 4 = $30,000 a year.",
          "Earlier years' depreciation of $20,000 a year is left as it was."
        ],
        answer: "Depreciation for 20X6 is $30,000; no comparative figure is restated."
      },
      traps: [
        { wrong: "A change in useful life is restated back.", right: "It is a change in an estimate: prospective only." },
        { wrong: "Correct an old error in this year's profit.", right: "Restate comparatives and opening retained earnings instead." },
        { wrong: "Changing depreciation method is a policy change.", right: "IAS 16 treats it as a change in an accounting estimate." },
        { wrong: "A policy for a new kind of transaction is a change.", right: "It is a first policy, not a change of policy." }
      ],
      check: {
        q: "How is a change in an accounting estimate applied?",
        options: ["Prospectively, in the current and future periods", "Retrospectively, restating the comparatives", "Directly to opening retained earnings"],
        answer: 0,
        why: "IAS 8 applies a change in estimate from its date onwards; earlier periods are not restated."
      }
    },
    b9d: {
      cap: "Basic EPS",
      tldr: "Basic EPS is earnings for ordinary shareholders over the weighted average number of ordinary shares, adjusted for bonus elements.",
      icon: "coins",
      points: [
        { h: "The formula", t: "**Basic EPS** = profit attributable to ordinary equity holders of the parent / weighted average number of ordinary shares in the period." },
        { h: "The earnings", t: "Profit for the year after tax, less the **non-controlling interest** and less dividends on **irredeemable** preference shares. Redeemable preference dividends are already in finance costs." },
        { h: "Issue at full price", t: "New shares issued for cash at market price bring new resources: **time-weight** them from the date of issue." },
        { h: "Bonus issue", t: "No resources come in, so treat the new shares as if **always in issue**: from the start of the year, and restate last year's EPS by the inverse of the bonus fraction." },
        { h: "Rights issue", t: "Part full price, part bonus. Multiply shares before the issue by **cum-rights price / theoretical ex-rights price**, then time-weight; restate last year's EPS by TERP / cum-rights price." },
        { h: "TERP", t: "**Theoretical ex-rights price** = (market value of the old shares + cash raised) / total shares after the issue." },
        { h: "Using EPS", t: "Good for a company's **trend** over time and in the P/E ratio. Poor for comparing companies, whose share numbers and policies differ." }
      ],
      visual: {
        kind: "compare", title: "Share issues in the weighted average",
        cols: ["Resources in?", "Weighting", "Last year's EPS"],
        rows: [
          { h: "Full market price", cells: ["Yes, at fair value", "From the issue date", "Not restated"] },
          { h: "Bonus issue", cells: ["None", "As if in issue all year", "x inverse bonus fraction"] },
          { h: "Rights issue", cells: ["Yes, below market", "Bonus factor, then time-weight", "x TERP / cum-rights price"] }
        ]
      },
      terms: [
        { t: "Basic earnings per share", d: "Profit attributable to ordinary equity holders divided by the weighted average number of ordinary shares outstanding." },
        { t: "Bonus issue", d: "New shares given to shareholders free in proportion to their holdings, capitalising reserves." },
        { t: "Rights issue", d: "An offer of new shares to existing shareholders in proportion to their holdings, usually below market price." },
        { t: "Theoretical ex-rights price", d: "The expected share price just after a rights issue: total value of old shares plus cash raised, divided by all the shares." },
        { t: "Bonus fraction", d: "The factor applied to shares in issue before a bonus or rights issue: shares after / shares before, or cum-rights price / TERP." }
      ],
      example: {
        scenario: "Garside Co had 6,000,000 ordinary shares on 1 January 20X6. On 1 July 20X6 it made a 1 for 5 rights issue at $1.50 when the share price was $2.40. Earnings for 20X6 were $3,400,000; last year's EPS was 48.0c.",
        steps: [
          "TERP = (5 x $2.40 + 1 x $1.50) / 6 = $13.50 / 6 = $2.25.",
          "Bonus factor = cum-rights price / TERP = $2.40 / $2.25.",
          "1 Jan - 30 Jun: 6,000,000 x 6/12 x 2.40/2.25 = 3,200,000.",
          "1 Jul - 31 Dec: 7,200,000 x 6/12 = 3,600,000. Weighted average = 6,800,000.",
          "Basic EPS = $3,400,000 / 6,800,000 = 50.0c.",
          "Restated 20X5 EPS = 48.0c x 2.25/2.40 = 45.0c."
        ],
        answer: "Basic EPS for 20X6 is 50.0c, compared with a restated 45.0c for 20X5."
      },
      traps: [
        { wrong: "Time-weight a bonus issue from its date.", right: "Bonus shares count as if in issue from the start of the earliest period shown." },
        { wrong: "Deduct ordinary dividends from earnings.", right: "Only irredeemable preference dividends (and the non-controlling interest) are deducted." },
        { wrong: "Apply cum price / TERP to last year's EPS.", right: "Last year's EPS falls: multiply it by TERP / cum-rights price." },
        { wrong: "Restate last year's EPS for a full-price issue.", right: "A full-price issue brings in resources: no restatement." }
      ],
      check: {
        q: "Which shares are treated as if they had been in issue for the whole year?",
        options: ["Shares issued for cash at full market price", "Shares issued in a bonus issue", "Shares issued to buy a subsidiary"],
        answer: 1,
        why: "A bonus issue brings in no resources, so the shares count from the start of the period."
      }
    },
    b9e: {
      cap: "Diluted EPS",
      tldr: "Diluted EPS warns what EPS would be if convertibles converted and options were exercised; only dilutive instruments count.",
      icon: "warning",
      points: [
        { h: "Why it matters", t: "Convertible debt and share options can create more shares later. **Diluted EPS** warns shareholders now how far EPS could fall if they turn into shares." },
        { h: "Convertible debt", t: "Add back the **finance cost** in profit or loss, **net of tax**, to earnings. Add the **maximum** number of shares the holders could receive, from the start of the year or the issue date if later." },
        { h: "Share options", t: "Only the shares issued **for no consideration** dilute: options x (average market price - exercise price) / average market price. Earnings are not changed." },
        { h: "Why only free shares", t: "The cash paid on exercise is assumed to buy shares at the **average market price**; only the shares left over are issued for nothing." },
        { h: "Anti-dilution", t: "An instrument that would **raise** EPS is ignored: options whose exercise price is above the average market price, or convertibles whose earnings per extra share exceed basic EPS." },
        { h: "Presentation", t: "Basic and diluted EPS are shown on the face of the statement of profit or loss with **equal prominence**, for this year and last year." },
        { h: "Not a forecast", t: "Diluted EPS uses this year's earnings. It is a **warning** of possible dilution, not a prediction of next year's EPS." }
      ],
      visual: {
        kind: "compare", title: "Adjustments for diluted EPS",
        cols: ["Earnings", "Shares"],
        rows: [
          { h: "Convertible debt", cells: ["+ finance cost x (1 - tax rate)", "+ most shares on conversion"] },
          { h: "Share options", cells: ["No change", "+ shares issued for nothing"] },
          { h: "Issued during the year", cells: ["Interest saved from issue date", "Time-weighted from issue date"] },
          { h: "Anti-dilutive", cells: ["Ignored", "Ignored"] }
        ]
      },
      terms: [
        { t: "Diluted earnings per share", d: "EPS adjusted for the effect of all dilutive potential ordinary shares." },
        { t: "Potential ordinary share", d: "A financial instrument or contract that may entitle its holder to ordinary shares, such as convertible debt or an option." },
        { t: "Dilution", d: "A fall in EPS, or a rise in loss per share, from assuming potential ordinary shares are issued." },
        { t: "Anti-dilution", d: "A rise in EPS, or a fall in loss per share, from assuming potential ordinary shares are issued." },
        { t: "Average market price", d: "The average price of the ordinary shares over the period, used to find the shares issued for nothing under options." }
      ],
      example: {
        scenario: "Pendry Co's basic EPS is $6,000,000 / 15,000,000 shares = 40.0c. It has $5,000,000 of 6% convertible loan notes, outstanding all year, convertible into 20 shares per $100. The finance cost in profit or loss is $300,000 and tax is 20%.",
        steps: [
          "Earnings saved = $300,000 x (1 - 0.20) = $240,000.",
          "Extra shares = $5,000,000 / $100 x 20 = 1,000,000.",
          "Earnings per extra share = $240,000 / 1,000,000 = 24c, below 40.0c, so the notes are dilutive.",
          "Diluted earnings = $6,000,000 + $240,000 = $6,240,000.",
          "Diluted shares = 15,000,000 + 1,000,000 = 16,000,000.",
          "Diluted EPS = $6,240,000 / 16,000,000 = 39.0c."
        ],
        answer: "Diluted EPS is 39.0c, against basic EPS of 40.0c."
      },
      traps: [
        { wrong: "Add back the interest before tax.", right: "Tax relief on the interest is lost too: add back the after-tax finance cost." },
        { wrong: "Add all the option shares.", right: "Only those deemed issued for nothing: options x (market - exercise) / market." },
        { wrong: "Include every potential share.", right: "Anti-dilutive instruments are left out." },
        { wrong: "Diluted EPS forecasts next year.", right: "It is this year's earnings restated as a warning, not a forecast." }
      ],
      check: {
        q: "For share options in diluted EPS, which shares are added to the denominator?",
        options: ["All the shares under option", "Only the shares deemed issued for no consideration", "None, because earnings are adjusted instead"],
        answer: 1,
        why: "The exercise cash is assumed to buy shares at market price; only the rest are issued free and dilute."
      }
    },
    b9f: {
      cap: "IFRS S1",
      tldr: "IFRS S1 asks for sustainability risks and opportunities that could affect cash flows, finance or the cost of capital, in four areas.",
      icon: "leaf",
      points: [
        { h: "Who and why", t: "Issued by the **ISSB** of the IFRS Foundation (June 2023, effective for periods from 1 January 2024). It sets the general requirements for **sustainability-related financial disclosures**." },
        { h: "The objective", t: "Disclose information about sustainability-related **risks and opportunities** that is useful to **primary users** in deciding whether to provide resources to the entity." },
        { h: "Which ones", t: "Those that could reasonably be expected to affect the entity's **cash flows, access to finance or cost of capital** over the short, medium or long term." },
        { h: "Primary users", t: "Existing and potential **investors, lenders and other creditors**: the same users as the financial statements, not society at large." },
        { h: "Four core areas", t: "**Governance**, **strategy**, **risk management**, and **metrics and targets**: how risks are overseen, how they shape the business, how they are managed, and how performance is measured." },
        { h: "Fit with the accounts", t: "Same reporting entity and period as the financial statements, published **at the same time**, with comparatives and **connected** to the financial data." },
        { h: "Scope and sources", t: "It covers the **value chain** where relevant. The entity refers to the **SASB Standards** to identify topics, and **IFRS S2** sets the climate disclosures." },
        { h: "Compliance", t: "Disclosures are judged for **materiality**. Claiming compliance needs an explicit and unreserved statement; jurisdictions decide whether to require it." }
      ],
      visual: {
        kind: "cycle", title: "The four core content areas",
        steps: [
          { h: "Governance", t: "Who oversees sustainability risks and how" },
          { h: "Strategy", t: "Effect on the business model, plans and finances" },
          { h: "Risk management", t: "How risks are identified, assessed and monitored" },
          { h: "Metrics and targets", t: "Measures of performance and progress to targets" }
        ]
      },
      terms: [
        { t: "IFRS S1", d: "The ISSB's standard of general requirements for disclosing sustainability-related financial information." },
        { t: "ISSB", d: "The International Sustainability Standards Board, the IFRS Foundation's body that issues IFRS Sustainability Disclosure Standards." },
        { t: "Sustainability-related risks and opportunities", d: "Those that could reasonably be expected to affect an entity's cash flows, access to finance or cost of capital." },
        { t: "Value chain", d: "The full range of activities, resources and relationships linked to an entity's business model and its environment." },
        { t: "IFRS S2", d: "The ISSB's standard on climate-related disclosures, applied together with IFRS S1." }
      ],
      example: {
        scenario: "Marlow Haulage Co runs diesel lorries. Lenders are pricing in tighter emissions rules, and several customers want low-carbon delivery. It prepares its first IFRS S1 report.",
        steps: [
          "Identify the risks and opportunities: emissions rules (risk) and demand for low-carbon delivery (opportunity).",
          "Test them: both could affect cash flows and the cost of borrowing, so they are in scope.",
          "Governance: say which board committee oversees them.",
          "Strategy: explain the effect on the fleet plan and on the financial position.",
          "Risk management: describe how the risks are found and monitored.",
          "Metrics and targets: report emissions and the target share of electric lorries."
        ],
        answer: "Marlow reports on both matters under the four core areas, at the same time as its financial statements."
      },
      traps: [
        { wrong: "S1 is written for society at large.", right: "Its primary users are investors, lenders and other creditors." },
        { wrong: "S1 covers only climate.", right: "S1 covers all sustainability topics; IFRS S2 is the climate standard." },
        { wrong: "S1 reports are separate from the accounts in timing.", right: "They cover the same period and are published with the financial statements." },
        { wrong: "S1 applies automatically worldwide.", right: "Each jurisdiction decides whether to require it." }
      ],
      check: {
        q: "Who are the primary users that IFRS S1 disclosures are aimed at?",
        options: ["Investors, lenders and other creditors", "Employees and local communities", "Tax authorities and regulators"],
        answer: 0,
        why: "IFRS S1 serves the users of general purpose financial reports: investors, lenders and other creditors."
      }
    }
  },
  questions: [
    // b9a: discontinued operations and non-current assets held for sale (IFRS 5)
    {
      id: "b9a-01", o: "b9a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would be a discontinued operation of Kestrel Leisure Co, which runs hotels, gyms and a travel agency in one country, once the sale is complete?",
      options: [
        "The sale of one of its 40 gyms",
        "The sale of its whole hotel division",
        "The closure of an old reservations computer system",
        "The sale of two delivery vans used by the hotels"
      ],
      answer: 1,
      wrong: { 0: "One gym out of 40 is not a separate major line of business or area of operations.", 2: "A computer system is an asset, not a component with its own operations and cash flows.", 3: "Selling a few assets used by a business is not disposing of a major line of business." },
      why: "A discontinued operation is a component that is a separate major line of business or geographical area. The hotel division is one of Kestrel's three major lines.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-02", o: "b9a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are among the IFRS 5 criteria for classifying a non-current asset as held for sale?",
      options: [
        "A buyer has signed a binding sale agreement",
        "The asset is available for immediate sale in its present condition",
        "The sale is expected to be completed within one year of classification",
        "The asset has been fully depreciated",
        "The sale price will exceed the carrying amount"
      ],
      answer: [1, 2],
      wrong: { 0: "A binding agreement is not needed; an active programme to find a buyer is enough.", 3: "The asset's depreciation to date does not matter to the classification.", 4: "A sale at a loss is still a sale; any loss is recognised as an impairment." },
      why: "IFRS 5 requires the asset to be available for immediate sale in its present condition and the sale to be highly probable, which includes completion expected within 12 months.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-03", o: "b9a", type: "num", marks: 2, diff: 2,
      stem: "Lindale Co bought a machine for $500,000 on 1 January 20X3 and depreciates it at 10% a year on cost. On 1 October 20X6 the machine met the criteria to be held for sale: its fair value was $280,000 and selling costs were estimated at $6,000. What impairment loss is recognised on classification? Give your answer to the nearest $.",
      answer: { value: 38500, dp: 0, unit: "$" },
      steps: [
        "Carrying amount at 1 January 20X6 = $500,000 - 3 x $50,000 = $350,000.",
        "Depreciation to 1 October 20X6 = $50,000 x 9/12 = $37,500; carrying amount $312,500.",
        "Fair value less costs to sell = $280,000 - $6,000 = $274,000.",
        "Impairment loss = $312,500 - $274,000 = $38,500."
      ],
      why: "The carrying amount is updated for depreciation to the date of classification, then compared with fair value less costs to sell; the shortfall is an impairment loss in profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-04", o: "b9a", type: "mc", marks: 2, diff: 2,
      stem: "At 1 January 20X5 Ravelin Co's plant had a carrying amount of $240,000 and was being depreciated at $30,000 a year. On 1 July 20X5 it met the criteria to be held for sale, when its fair value was $230,000 and selling costs were $4,000. Nothing had changed by the year end, 31 December 20X5. At what amount is the plant shown in the statement of financial position at 31 December 20X5?",
      options: ["$210,000", "$226,000", "$230,000", "$225,000"],
      answer: 3,
      wrong: { 0: "This depreciates the plant for the whole year, but depreciation stops on classification.", 1: "This is fair value less costs to sell, which is higher than the carrying amount; IFRS 5 takes the lower.", 2: "This is fair value without deducting the selling costs, and it is also above the carrying amount." },
      why: "Depreciation to 1 July of $15,000 leaves $225,000. That is lower than fair value less costs to sell of $226,000, so the plant stays at $225,000 and is no longer depreciated.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-05", o: "b9a", type: "mc", marks: 2, diff: 1,
      stem: "How is a non-current asset held for sale presented in the statement of financial position?",
      options: [
        "Within property, plant and equipment, with a note",
        "Netted off against the liabilities it relates to",
        "On its own line, separately from other assets",
        "Within non-current assets until it is sold"
      ],
      answer: 2,
      wrong: { 0: "IFRS 5 requires the asset to be shown separately, not left in property, plant and equipment.", 1: "Assets and liabilities of a disposal group are each shown separately and not offset.", 3: "Its carrying amount will be recovered by a sale, not by use, so it is not left among the non-current assets in use." },
      why: "IFRS 5 requires a non-current asset held for sale to be presented separately from the other assets in the statement of financial position.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-06", o: "b9a", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about non-current assets held for sale true or false?",
      rows: [
        "They are not depreciated while classified as held for sale",
        "A machine to be scrapped next month is held for sale",
        "A write-down to fair value less costs to sell is an impairment loss in profit or loss",
        "Liabilities of a disposal group are offset against its assets"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Depreciation stops on classification, and a write-down is an impairment loss. An asset to be scrapped is abandoned, not sold. A disposal group's assets and liabilities are presented separately, not offset.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-07", o: "b9a", type: "mc", marks: 2, diff: 1,
      stem: "What does IFRS 5 require on the face of the statement of profit or loss for a discontinued operation?",
      options: [
        "Its revenue and expenses added line by line into each of the figures for continuing operations",
        "A single post-tax amount for its result and any remeasurement or disposal gain or loss",
        "Its result shown in other comprehensive income, outside profit",
        "Nothing on the face: only a note listing the assets to be sold"
      ],
      answer: 1,
      wrong: { 0: "Mixing the figures into continuing lines would hide exactly what IFRS 5 wants users to see.", 2: "The result is part of profit for the year, not other comprehensive income.", 3: "A single amount must appear on the face; the analysis may be in the notes." },
      why: "IFRS 5 requires one amount on the face: the post-tax profit or loss of the discontinued operation plus the post-tax gain or loss on remeasurement to fair value less costs to sell or on disposal.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-08", o: "b9a", type: "num", marks: 2, diff: 2,
      stem: "Corran Co's packaging division was classified as held for sale during 20X6 and is a discontinued operation. In 20X6 it had revenue of $3,200,000 and expenses of $3,650,000, with a tax credit of $90,000 on that loss. Its net assets were written down by $140,000 to fair value less costs to sell, with no tax effect. What loss is shown for the discontinued operation in the statement of profit or loss for 20X6? Give the loss as a positive number, to the nearest $.",
      answer: { value: 500000, dp: 0, unit: "$" },
      steps: [
        "Loss before tax = $3,650,000 - $3,200,000 = $450,000.",
        "Post-tax loss = $450,000 - $90,000 tax credit = $360,000.",
        "Add the write-down on remeasurement: $360,000 + $140,000 = $500,000."
      ],
      why: "The single line combines the post-tax result of the discontinued operation with the post-tax loss on measuring it at fair value less costs to sell.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-09", o: "b9a", type: "mc", marks: 2, diff: 2,
      stem: "Hartwell Co classified a division as a discontinued operation in 20X7. How are the 20X6 comparatives in the 20X7 statement of profit or loss presented?",
      options: [
        "Left as originally published, with the division in continuing operations",
        "Re-presented so the division's 20X6 result is also shown as discontinued",
        "Removed for the division, with its 20X6 result taken to retained earnings",
        "Re-presented only if the division made a loss in 20X6"
      ],
      answer: 1,
      wrong: { 0: "Leaving 20X6 unchanged would make the two years incomparable.", 2: "The 20X6 result was profit for that year; it is not moved into equity.", 3: "Re-presentation applies whatever the division's result was." },
      why: "IFRS 5 requires the comparatives to be re-presented so that the discontinued operation's result for the prior period is also shown in the discontinued line, keeping the two years comparable.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-10", o: "b9a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about IFRS 5. 1: A subsidiary acquired only with a view to resale can be a discontinued operation. 2: A component is a discontinued operation only once its sale has been completed. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a component classified as held for sale is already a discontinued operation.", 2: "Statement 2 is wrong, because a component can be discontinued while it is still held for sale.", 3: "Statement 1 is right: a subsidiary bought only to resell is one of the IFRS 5 cases." },
      why: "A discontinued operation is a component that has been disposed of or is classified as held for sale, so a sale need not be complete. A subsidiary acquired exclusively for resale is specifically included.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-11", o: "b9a", type: "mc", marks: 2, diff: 1,
      stem: "Why does IFRS 5 require discontinued operations to be presented separately?",
      options: [
        "To help users assess the results the entity will earn from the operations it keeps",
        "To remove the losses of closed or sold businesses from the profit reported for the year",
        "To allow the entity to stop preparing comparative figures",
        "To show the tax saved by selling a part of the business"
      ],
      answer: 0,
      wrong: { 1: "The result stays within profit for the year; it is only shown on its own line.", 2: "Comparatives are still required, and are re-presented.", 3: "Tax is part of the post-tax figure, but showing tax saved is not the purpose." },
      why: "Separating the results of operations that will not continue helps users judge the future performance of the continuing business, which is the base for forecasts.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-12", o: "b9a", type: "mr", marks: 2, diff: 3,
      stem: "Each of the following describes an asset of Brennock Co at its year end. Which TWO prevent the asset from being classified as held for sale at that date?",
      options: [
        "It is marketed at a price well above its fair value, and no offers have come",
        "No buyer has been found yet, but an agent was hired and viewings have begun",
        "The board approved the sale plan in the last month of the year",
        "The sale is expected to be completed ten months after the year end",
        "Major repairs must be finished before any buyer will take it"
      ],
      answer: [0, 4],
      wrong: { 1: "An active programme to find a buyer is enough; a buyer need not be found yet.", 2: "The plan must be approved, but it can be approved at any time before the reporting date.", 3: "Completion within 12 months of classification meets the criterion." },
      why: "The asset must be marketed at a price reasonable in relation to its fair value and be available for immediate sale in its present condition. An excessive price and the need for major repairs both fail.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-13", o: "b9a", type: "mc", marks: 2, diff: 3,
      stem: "Dunmore Co uses the revaluation model for its offices, carried at $800,000. When they meet the held-for-sale criteria their fair value is $900,000 and selling costs are $20,000. What is the effect on profit or loss on classification?",
      options: [
        "A gain of $80,000",
        "A loss of $20,000",
        "A gain of $100,000",
        "No effect at all"
      ],
      answer: 1,
      wrong: { 0: "This compares fair value less costs with the old carrying amount; the revaluation gain goes to other comprehensive income, not profit.", 2: "A revaluation gain under IAS 16 goes to other comprehensive income, not to profit or loss.", 3: "The selling costs reduce the asset below its revalued amount, which is a loss in profit or loss." },
      why: "The offices are first revalued to $900,000 under IAS 16, with the $100,000 gain in other comprehensive income. They are then held at the lower of $900,000 and $880,000, so the $20,000 selling costs are a loss in profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-14", o: "b9a", type: "mc", marks: 2, diff: 2,
      stem: "Eskdale Co's year ends on 31 March 20X7. On 20 April 20X7 its board approved a plan to sell a warehouse, and every held-for-sale criterion was met from then. The statements were authorised on 15 June 20X7. How is the warehouse treated at 31 March 20X7?",
      options: [
        "As held for sale, because the criteria were met before the statements were authorised",
        "As held for sale, measured at fair value less costs to sell",
        "Within property, plant and equipment, with the plan disclosed in the notes",
        "Written off, because it is to be sold"
      ],
      answer: 2,
      wrong: { 0: "The criteria must be met at the reporting date; meeting them later is not enough.", 1: "The warehouse is not held for sale at the year end, so IFRS 5 measurement does not apply yet.", 3: "An asset to be sold still has value; nothing is written off." },
      why: "If the criteria are met only after the reporting period, the asset is not classified as held for sale in those statements. IFRS 5 requires the plan to be disclosed in the notes when the criteria are met after the reporting date but before the statements are authorised.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9a-15", o: "b9a", type: "num", marks: 2, diff: 3,
      stem: "Fenmore Co depreciates a building at $36,000 a year; its carrying amount at 1 January 20X8 was $660,000. On 1 May 20X8 it was classified as held for sale at fair value less costs to sell of $600,000. By 31 December 20X8 that had fallen to $585,000. What is the total charged to profit or loss for the building in 20X8? Give your answer to the nearest $.",
      answer: { value: 75000, dp: 0, unit: "$" },
      steps: [
        "Depreciation to 1 May = $36,000 x 4/12 = $12,000; carrying amount $648,000.",
        "Impairment on classification = $648,000 - $600,000 = $48,000.",
        "No depreciation after 1 May; further write-down at the year end = $600,000 - $585,000 = $15,000.",
        "Total charge = $12,000 + $48,000 + $15,000 = $75,000."
      ],
      why: "Depreciation runs only to classification. The asset is then remeasured at the lower of carrying amount and fair value less costs to sell at each reporting date, with any further fall an impairment loss.",
      rev: ["solve", "fact"]
    },
    // b9b: material items disclosed separately (IFRS 18)
    {
      id: "b9b-01", o: "b9b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following does IFRS 18 give as examples of items whose nature and amount are disclosed separately when material?",
      options: [
        "The depreciation charge for the year",
        "A write-down of inventory to net realisable value",
        "Ordinary dividends paid to shareholders",
        "The settlement of a lawsuit",
        "Monthly rent paid on the head office"
      ],
      answer: [1, 3],
      wrong: { 0: "Depreciation is a routine expense presented in its usual line, not an IFRS 18 example of separate disclosure.", 2: "Dividends are distributions to owners shown in equity, not income or expense.", 4: "Rent is a routine operating expense." },
      why: "IFRS 18 gives write-downs of inventory or property, plant and equipment, restructurings, disposals, litigation settlements and reversals of provisions as examples of items to show separately when material.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-02", o: "b9b", type: "mc", marks: 2, diff: 1,
      stem: "Ashgill Co is a manufacturer. Under IFRS 18, in which category of its statement of profit or loss is a material write-down of its inventory to net realisable value included?",
      options: [
        "The investing category",
        "The financing category",
        "The income taxes category",
        "The operating category"
      ],
      answer: 3,
      wrong: { 0: "Investing covers income and expenses from assets that earn a return on their own, such as investment property, not trading inventory.", 1: "Financing covers income and expenses from raising finance, such as interest on borrowings.", 2: "Income taxes holds only the tax expense or income." },
      why: "Inventory is used in the main business activities, so the write-down is in the operating category. Being material, its nature and amount are shown separately, but it still forms part of operating profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-03", o: "b9b", type: "mc", marks: 2, diff: 1,
      stem: "Where does IFRS 18 require the nature and amount of a material item of income or expense to be disclosed?",
      options: [
        "Only on the face of the statement of profit or loss",
        "On the face of the statement of profit or loss or in the notes",
        "Only in the statement of changes in equity",
        "In the directors' report rather than the financial statements"
      ],
      answer: 1,
      wrong: { 0: "Disclosure in the notes is also allowed.", 2: "Income and expenses belong in profit or loss, not the statement of changes in equity.", 3: "The disclosure is part of the financial statements, not a separate report." },
      why: "IFRS 18 requires the nature and amount of material items to be shown separately, either presented in the statement of profit or loss or disclosed in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-04", o: "b9b", type: "match", marks: 2, diff: 2,
      stem: "Tellam Co has revenue of $60 million and profit before tax of $5 million. For each item, would it normally be disclosed separately as a material item?",
      rows: [
        "Costs of $1.2 million to close and reorganise a regional division",
        "Staff salaries of $9 million, in line with last year",
        "A gain of $0.9 million on selling its old head office",
        "A $0.8 million write-down of a factory to its recoverable amount"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "Restructuring costs, a disposal gain and an impairment write-down of this size against $5 million of profit are material items to disclose separately. Recurring salaries are a normal expense shown in their usual line.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-05", o: "b9b", type: "mc", marks: 2, diff: 1,
      stem: "When is information material in financial statements prepared under IFRS?",
      options: [
        "When it is more than 5% of profit before tax",
        "When omitting, misstating or obscuring it could reasonably be expected to influence users' decisions",
        "When the auditors ask for it to be disclosed",
        "When it arises outside the entity's ordinary activities and is unusual in its size, nature or incidence"
      ],
      answer: 1,
      wrong: { 0: "A percentage is only a rule of thumb; IFRS defines materiality by its effect on users' decisions.", 2: "The entity's own judgement of materiality decides, not a request from the auditors.", 3: "Items from ordinary activities can be material too, and unusual items can be immaterial." },
      why: "IFRS Accounting Standards and the Conceptual Framework define information as material if omitting, misstating or obscuring it could reasonably be expected to influence the decisions primary users make on the basis of the statements.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-06", o: "b9b", type: "mc", marks: 2, diff: 2,
      stem: "Selwick Co holds a line of discontinued products at a cost of $900,000. Their net realisable value is now $620,000. What amount is disclosed as a separate material item?",
      options: ["$620,000", "$900,000", "$280,000", "$1,520,000"],
      answer: 2,
      wrong: { 0: "This is the new carrying amount of the inventory, not the write-down.", 1: "This is the original cost; only the fall in value is an expense.", 3: "This adds cost and net realisable value, which has no meaning." },
      why: "Inventory is held at the lower of cost and net realisable value, so the write-down is $900,000 - $620,000 = $280,000, an expense whose nature and amount are disclosed when material.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-07", o: "b9b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about material items. 1: A material item may be presented on its own line in the statement of profit or loss. 2: A material item of expense is presented in other comprehensive income to keep it out of profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: material items stay in profit or loss.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the face of the statement is one of the two places allowed." },
      why: "IFRS 18 allows a material item on the face of the statement of profit or loss or in the notes. Other comprehensive income holds only items another IFRS sends there, not unusual expenses.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-08", o: "b9b", type: "mc", marks: 2, diff: 2,
      stem: "Brannock Co paid $15,000 to a company owned by one of its directors for consultancy that was never performed. Its profit before tax is $4 million. Which is correct?",
      options: [
        "It is immaterial, because it is under 1% of profit",
        "It may be material by its nature, whatever its size",
        "It must be taken to other comprehensive income",
        "It must be charged directly to retained earnings"
      ],
      answer: 1,
      wrong: { 0: "Size is not the only test; the nature of a payment to a director can make it material.", 2: "An expense of the period belongs in profit or loss, not other comprehensive income.", 3: "Retained earnings are not used for the period's expenses." },
      why: "Materiality depends on nature as well as size. A payment to a director's company for no service is the kind of item users would want to know about, whatever its amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-09", o: "b9b", type: "mc", marks: 2, diff: 2,
      stem: "Last year Vantor Co provided $700,000 for a legal claim. This year the claim was dropped and the provision is no longer needed. How is the release treated?",
      options: [
        "As income in this year's profit or loss, disclosed separately if material",
        "By restating last year's comparatives, as the correction of a prior period error",
        "As a credit to other comprehensive income",
        "As a credit to share premium"
      ],
      answer: 0,
      wrong: { 1: "The provision was a reasonable estimate when made; a later change in the outcome is not an error.", 2: "Releasing a provision is income in profit or loss, not other comprehensive income.", 3: "Share premium arises only on issuing shares." },
      why: "A provision that is no longer needed is reversed through profit or loss in the period. A reversal of a provision is one of IFRS 18's examples of an item shown separately when material.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-10", o: "b9b", type: "mc", marks: 2, diff: 2,
      stem: "Linton Co sold its old factory for $3.4 million; its carrying amount was $2.1 million. How is the result reported?",
      options: [
        "Revenue of $3.4 million and cost of sales of $2.1 million",
        "A gain of $1.3 million credited to the revaluation surplus",
        "A gain of $1.3 million in profit or loss, disclosed separately if material",
        "Proceeds of $3.4 million credited to retained earnings"
      ],
      answer: 2,
      wrong: { 0: "Selling a factory is not an ordinary sale of goods; gains on disposal are reported net, not as gross revenue.", 1: "A disposal gain goes to profit or loss; a revaluation surplus is transferred within equity, not used for the gain.", 3: "The proceeds are not equity; only the gain is income." },
      why: "Gains on disposal of non-current assets are reported net, proceeds less carrying amount, in profit or loss. A material disposal is one of IFRS 18's examples for separate disclosure.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-11", o: "b9b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are reasons for disclosing material items of income and expense separately?",
      options: [
        "To help users understand the entity's performance in the period",
        "To exclude them from earnings per share",
        "To help users judge which results may recur in future",
        "To reduce the tax charge for the year",
        "To keep them out of profit for the year"
      ],
      answer: [0, 2],
      wrong: { 1: "Material items remain in profit and in the earnings for basic EPS.", 3: "Disclosure does not change the tax charge.", 4: "They remain in profit for the year; they are only shown apart." },
      why: "IFRS 18 asks for separate disclosure so that users can understand the period's performance and judge how much of it is likely to recur.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-12", o: "b9b", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the presentation of income and expenses under IFRS 18 true or false?",
      rows: [
        "Restructuring costs, when material, are disclosed separately",
        "An item can be material because of its nature even if small",
        "Unusual items may be shown below profit for the year",
        "A write-back of an earlier inventory write-down is never disclosed"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Restructurings are an IFRS 18 example and nature alone can make an item material. Unusual items stay within profit or loss, and reversals of write-downs are also examples for separate disclosure.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-13", o: "b9b", type: "mc", marks: 2, diff: 3,
      stem: "Hollin Co's profit before tax is $2.0 million. In the year it wrote down a warehouse by $0.6 million to its recoverable amount and paid $40,000 in routine repairs on it. What should it disclose as a separate material item?",
      options: [
        "$640,000, the write-down and repairs together",
        "$40,000 of repairs, and nothing else",
        "Nothing, because both are normal property costs",
        "$600,000, the impairment write-down"
      ],
      answer: 3,
      wrong: { 0: "Routine repairs are a normal expense and are not added to the write-down.", 1: "Small routine repairs are not a material item; the write-down is.", 2: "A write-down of 30% of profit is material, and IFRS 18 gives such write-downs as an example." },
      why: "A write-down of property, plant and equipment to recoverable amount is an IFRS 18 example; $0.6 million against $2.0 million of profit is material. Routine repairs stay in their usual expense line.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9b-14", o: "b9b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the circumstances IFRS 18 gives as examples of giving rise to separate disclosure of income and expense?",
      options: [
        "Restructuring of the entity's activities",
        "Disposals of investments",
        "Settlements of litigation",
        "An increase in the price of a main raw material"
      ],
      answer: 3,
      wrong: { 0: "Restructuring is one of the IFRS 18 examples.", 1: "Disposals of investments are one of the IFRS 18 examples.", 2: "Litigation settlements are one of the IFRS 18 examples." },
      why: "IFRS 18's examples are write-downs and reversals, restructurings, disposals of property, plant and equipment and of investments, litigation settlements and other reversals of provisions. A rise in a material price is an ordinary cost.",
      rev: ["solve", "fact"]
    },
    // b9c: accounting policies, estimates and errors (IAS 8)
    {
      id: "b9c-01", o: "b9c", type: "mc", marks: 2, diff: 1,
      stem: "Kilnsey Co wants to change one of its accounting policies. In which circumstances does IAS 8 permit this?",
      options: [
        "Whenever the directors believe that a different presentation would suit the users better",
        "When an IFRS requires it, or the change gives reliable and more relevant information",
        "Only when the change increases reported profit",
        "Only when a new IFRS is issued"
      ],
      answer: 1,
      wrong: { 0: "Preference alone is not enough; consistency is required unless one of the two conditions applies.", 2: "The effect on profit is no reason to change a policy.", 3: "A voluntary change is also allowed if it gives reliable and more relevant information." },
      why: "IAS 8 permits a change in policy only if it is required by an IFRS or results in reliable and more relevant information about the entity's position, performance or cash flows.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-02", o: "b9c", type: "match", marks: 2, diff: 2,
      stem: "Classify each change made by Ardley Co.",
      rows: [
        "Moving from FIFO to weighted average cost for inventory",
        "Reducing the useful life of its vehicles from 6 to 4 years",
        "Moving from straight-line to reducing balance depreciation",
        "Measuring investment property at fair value instead of cost"
      ],
      cols: ["Change in accounting policy", "Change in accounting estimate"],
      answer: [0, 1, 1, 0],
      why: "A cost formula and a measurement basis are accounting policies. A useful life is an estimate, and IAS 16 treats a change of depreciation method as a change in estimate because it reflects a new view of how benefits are consumed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-03", o: "b9c", type: "num", marks: 2, diff: 2,
      stem: "Callow Co bought a machine for $180,000 on 1 January 20X2, with a useful life of 10 years and no residual value. On 1 January 20X6 it decided the machine would last only 3 more years and then be sold for $12,000. What is the depreciation charge for 20X6? Give your answer to the nearest $.",
      answer: { value: 32000, dp: 0, unit: "$" },
      steps: [
        "Annual depreciation to 20X5 = $180,000 / 10 = $18,000.",
        "Carrying amount at 1 January 20X6 = $180,000 - 4 x $18,000 = $108,000.",
        "Depreciable amount = $108,000 - $12,000 = $96,000.",
        "Depreciation for 20X6 = $96,000 / 3 = $32,000."
      ],
      why: "Revised life and residual value are changes in accounting estimates, applied prospectively: the carrying amount at the date of change is spread over the remaining life.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-04", o: "b9c", type: "mc", marks: 2, diff: 1,
      stem: "How does IAS 8 require a change in an accounting estimate to be accounted for?",
      options: [
        "Retrospectively, restating the comparatives",
        "By adjusting opening retained earnings",
        "Prospectively, in the period of change and future periods",
        "Only by disclosure, with no change to the figures"
      ],
      answer: 2,
      wrong: { 0: "Restatement is for changes of policy and errors, not estimates.", 1: "Opening retained earnings are adjusted only for retrospective changes.", 3: "The new estimate does change the figures from the date of change." },
      why: "A change in estimate reflects new information, so IAS 8 recognises its effect prospectively, in the current period and any future periods affected.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-05", o: "b9c", type: "num", marks: 2, diff: 2,
      stem: "In 20X5 Dalby Co charged a $60,000 machine to repairs by mistake. The machine should have been depreciated over 5 years, with a full year's charge in 20X5. The error is material and was found in 20X6. Retained earnings at 31 December 20X5 were reported as $400,000. Ignoring tax, what are the restated retained earnings at 1 January 20X6? Give your answer to the nearest $.",
      answer: { value: 448000, dp: 0, unit: "$" },
      steps: [
        "The $60,000 should not have been an expense: add it back.",
        "Depreciation for 20X5 should have been $60,000 / 5 = $12,000.",
        "20X5 profit was understated by $60,000 - $12,000 = $48,000.",
        "Restated retained earnings = $400,000 + $48,000 = $448,000."
      ],
      why: "A material prior period error is corrected retrospectively: the comparatives and the opening retained earnings of the current period are restated as if the error had never happened.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-06", o: "b9c", type: "mc", marks: 2, diff: 1,
      stem: "How is a material prior period error corrected under IAS 8?",
      options: [
        "Through the profit or loss of the year in which the error is found, as a separate item",
        "Through other comprehensive income of the current year",
        "By disclosure in the notes only",
        "By restating the comparatives and the opening balances of the earliest period shown"
      ],
      answer: 3,
      wrong: { 0: "Putting the correction in the current year would distort two periods.", 1: "Errors are not corrected through other comprehensive income.", 2: "A material error must be corrected in the figures, not only disclosed." },
      why: "IAS 8 requires retrospective restatement: the amounts for the prior periods presented are restated, and if the error is older, the opening balances of the earliest period presented.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-07", o: "b9c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a change in accounting policy under IAS 8?",
      options: [
        "Adopting a new IFRS that requires a different measurement",
        "Moving from FIFO to weighted average cost for inventory",
        "Adopting a policy for a type of transaction the entity has never had before",
        "Moving investment property from the cost model to the fair value model under IAS 40"
      ],
      answer: 2,
      wrong: { 0: "A change required by a new IFRS is a change in policy, following the IFRS's transition rules.", 1: "The cost formula is an accounting policy, so changing it is a change in policy.", 3: "The measurement model for investment property is a policy choice in IAS 40." },
      why: "IAS 8 says that applying a policy to transactions that did not occur before, or that differ in substance, is not a change in accounting policy.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-08", o: "b9c", type: "mc", marks: 2, diff: 2,
      stem: "In 20X6 Elwick Co changed its inventory cost formula from FIFO to weighted average, to give more relevant information. At 31 December 20X5 inventory was $250,000 under FIFO and would have been $232,000 under weighted average. Ignoring tax, what adjustment is made to retained earnings at 1 January 20X6?",
      options: [
        "An increase of $18,000",
        "None: $18,000 is charged to cost of sales in 20X6",
        "None: the new formula applies from 1 January 20X6 onwards",
        "A decrease of $18,000"
      ],
      answer: 3,
      wrong: { 0: "Weighted average gives lower inventory, so past profits fall, not rise.", 1: "A change in policy is applied retrospectively, not through the current year's profit.", 2: "Prospective application is for changes in estimates, not policies." },
      why: "A change in policy is applied retrospectively. Lower closing inventory at 31 December 20X5 means lower profits up to that date, so opening retained earnings fall by $18,000 and comparatives are restated.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-09", o: "b9c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are accounting estimates?",
      options: [
        "The useful life of a delivery fleet",
        "Using FIFO to measure inventory",
        "The allowance for expected credit losses on receivables",
        "Measuring land under the revaluation model",
        "Presenting expenses by function"
      ],
      answer: [0, 2],
      wrong: { 1: "A cost formula is an accounting policy.", 3: "A measurement basis is an accounting policy.", 4: "A choice of presentation is an accounting policy." },
      why: "Accounting estimates are monetary amounts subject to measurement uncertainty, such as useful lives and expected credit losses. Cost formulas, measurement bases and presentation choices are policies.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-10", o: "b9c", type: "mc", marks: 2, diff: 2,
      stem: "In 20X7 Fosdyke Co found that in 20X5 a manager had recorded fictitious sales, overstating that year's profit by a material amount. How is this treated in the 20X7 statements?",
      options: [
        "As a change in accounting estimate, adjusting 20X7 profit for the overstatement found",
        "As a prior period error, restating the comparatives and opening retained earnings",
        "As a material item in 20X7 profit or loss",
        "As a change in accounting policy, applied prospectively"
      ],
      answer: 1,
      wrong: { 0: "Fraud is a prior period error, not new information about an estimate.", 2: "Correcting an error through current profit is not allowed.", 3: "No policy has changed, and policy changes are retrospective anyway." },
      why: "IAS 8 includes fraud among prior period errors. A material error is corrected retrospectively by restating the earliest period presented and its opening balances.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-11", o: "b9c", type: "num", marks: 2, diff: 2,
      stem: "Gorran Co's vans had a carrying amount of $64,000 at 1 January 20X6, depreciated on the straight-line basis. From that date it moves to 25% reducing balance, which better reflects how the vans are used. What is the depreciation charge for 20X6? Give your answer to the nearest $.",
      answer: { value: 16000, dp: 0, unit: "$" },
      steps: [
        "A change of depreciation method is a change in accounting estimate (IAS 16): apply it prospectively.",
        "Depreciation for 20X6 = 25% x $64,000 = $16,000."
      ],
      why: "Because the change is prospective, the new rate is applied to the carrying amount at the date of change; earlier years are not restated.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-12", o: "b9c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about IAS 8. 1: A change in an accounting estimate requires the comparatives to be restated. 2: A material prior period error is corrected by adjusting the opening retained earnings of the earliest period presented. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a change in estimate is prospective.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: errors are corrected retrospectively." },
      why: "Changes in estimates are prospective and do not restate comparatives. A material prior period error is corrected retrospectively, through the opening balances of the earliest period shown.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-13", o: "b9c", type: "match", marks: 2, diff: 3,
      stem: "Is each statement about changes under IAS 8 true or false?",
      rows: [
        "Moving property, plant and equipment to the revaluation model is applied retrospectively",
        "A change required by a new IFRS follows that IFRS's transition rules",
        "If a change cannot be told apart from a change in estimate, it is treated as an estimate",
        "A change in an estimate can require last year's profit to be restated"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Adopting the revaluation model is dealt with as a revaluation under IAS 16, not retrospectively. New IFRSs carry their own transition rules. IAS 8 treats a change that is hard to classify as an estimate, and estimates never restate earlier years.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-14", o: "b9c", type: "mc", marks: 2, diff: 2,
      stem: "Halsey Co gives a one-year warranty. Based on new claims data it raised its warranty provision rate from 2% to 3% of sales at 31 December 20X6. How is the extra provision treated?",
      options: [
        "Charged in profit or loss for 20X6",
        "Charged to opening retained earnings at 1 January 20X6",
        "Restated in the 20X5 comparatives",
        "Taken to other comprehensive income"
      ],
      answer: 0,
      wrong: { 1: "Opening retained earnings change only for policy changes and errors.", 2: "Estimates are not restated back.", 3: "Provisions are charged to profit or loss." },
      why: "The provision rate is an accounting estimate revised for new information. The change is recognised prospectively, in profit or loss for the period of change.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9c-15", o: "b9c", type: "mc", marks: 2, diff: 3,
      stem: "Ilford Co found in 20X6 that its closing inventory at 31 December 20X5 had been overstated by $30,000 by a counting error; the error is material. Ignoring tax, what is the effect of the correction on the restated 20X5 profit?",
      options: [
        "20X5 profit is $30,000 higher",
        "20X5 profit is unchanged; 20X6 profit falls by $30,000",
        "20X5 profit is $30,000 lower",
        "20X5 profit is $60,000 lower"
      ],
      answer: 2,
      wrong: { 0: "Overstated closing inventory overstated profit, so correcting it lowers profit.", 1: "A prior period error is corrected in the period it belongs to, not in the current year.", 3: "The error affects 20X5 profit once; it does not double." },
      why: "Overstated closing inventory understates cost of sales and overstates profit. Restating 20X5 removes the $30,000, so the restated 20X5 profit is $30,000 lower.",
      rev: ["solve", "fact"]
    },
    // b9d: basic earnings per share (IAS 33)
    {
      id: "b9d-01", o: "b9d", type: "num", marks: 2, diff: 1,
      stem: "Jarrow Co's profit after tax for the year is $2,400,000. It paid dividends of $150,000 on irredeemable preference shares, classed as equity, and has had 5,000,000 ordinary shares all year. What is basic earnings per share, in cents? Give your answer to one decimal place.",
      answer: { value: 45, dp: 1, unit: "cents" },
      steps: [
        "Earnings = $2,400,000 - $150,000 = $2,250,000.",
        "Basic EPS = $2,250,000 / 5,000,000 = $0.45 = 45.0 cents."
      ],
      why: "Basic EPS uses the profit attributable to ordinary shareholders, which is after dividends on irredeemable preference shares that are equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-02", o: "b9d", type: "mc", marks: 2, diff: 2,
      stem: "Kenby Group's consolidated profit for the year is $3,000,000, of which $400,000 is attributable to the non-controlling interest. The parent paid $200,000 of dividends on irredeemable preference shares and $500,000 of ordinary dividends. What earnings are used for basic EPS?",
      options: ["$2,600,000", "$2,400,000", "$2,800,000", "$1,900,000"],
      answer: 1,
      wrong: { 0: "This leaves in the irredeemable preference dividends, which are not available to ordinary shareholders.", 2: "This leaves in the non-controlling interest's share, which belongs to other owners.", 3: "This also deducts ordinary dividends, but EPS measures earnings before ordinary dividends." },
      why: "Earnings = profit attributable to owners of the parent ($3,000,000 - $400,000) less irredeemable preference dividends ($200,000) = $2,400,000. Ordinary dividends are a distribution of those earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-03", o: "b9d", type: "num", marks: 2, diff: 2,
      stem: "Lambourn Co had 6,000,000 ordinary shares at 1 January 20X6. On 1 April 20X6 it issued 2,000,000 more shares at full market price. Earnings for the year to 31 December 20X6 were $3,000,000. What is basic EPS, in cents? Give your answer to one decimal place.",
      answer: { value: 40, dp: 1, unit: "cents" },
      steps: [
        "Weighted average = 6,000,000 + 2,000,000 x 9/12 = 7,500,000.",
        "Basic EPS = $3,000,000 / 7,500,000 = $0.40 = 40.0 cents."
      ],
      why: "Shares issued at full market price bring in resources from the issue date, so they are time-weighted for the nine months they were in issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-04", o: "b9d", type: "mc", marks: 2, diff: 2,
      stem: "Morland Co had 4,000,000 ordinary shares at 1 January 20X7. On 1 July 20X7 it made a 1 for 4 bonus issue. Earnings for 20X7 were $1,500,000. What is basic EPS for 20X7?",
      options: ["33.3c", "37.5c", "30.0c", "27.3c"],
      answer: 2,
      wrong: { 0: "This time-weights the bonus shares from 1 July (4,500,000 shares), but bonus shares count as if in issue all year.", 1: "This ignores the bonus issue and uses 4,000,000 shares.", 3: "This adds the 1,000,000 bonus shares twice (5,500,000 shares)." },
      why: "A bonus issue brings in no resources, so the 5,000,000 shares after it are treated as in issue all year: $1,500,000 / 5,000,000 = 30.0c.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-05", o: "b9d", type: "num", marks: 2, diff: 2,
      stem: "Nantle Co reported basic EPS of 36.0 cents for 20X5. In 20X6 it made a 1 for 5 bonus issue. What is the restated 20X5 EPS shown as the comparative in the 20X6 statements, in cents? Give your answer to one decimal place.",
      answer: { value: 30, dp: 1, unit: "cents" },
      steps: [
        "A 1 for 5 bonus issue turns 5 shares into 6.",
        "Restated EPS = 36.0c x 5/6 = 30.0 cents."
      ],
      why: "Bonus shares are treated as if always in issue, so last year's EPS is restated by the inverse of the bonus fraction to stay comparable.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-06", o: "b9d", type: "num", marks: 2, diff: 2,
      stem: "Orrell Co makes a 1 for 4 rights issue at $2.00 a share. The market price just before the issue is $3.00. What is the theoretical ex-rights price? Give your answer in $ to two decimal places.",
      answer: { value: 2.8, dp: 2, unit: "$" },
      steps: [
        "Value of 4 old shares = 4 x $3.00 = $12.00.",
        "Add 1 new share at $2.00: $14.00 for 5 shares.",
        "TERP = $14.00 / 5 = $2.80."
      ],
      why: "The theoretical ex-rights price is the total value of the shares before the issue plus the cash raised, divided by the number of shares after it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-07", o: "b9d", type: "num", marks: 2, diff: 3,
      stem: "Pelham Co had 8,000,000 ordinary shares at 1 January 20X6. On 1 October 20X6 it made a 1 for 4 rights issue at $2.00, when the cum-rights price was $3.00 (theoretical ex-rights price $2.80). Earnings for the year to 31 December 20X6 were $4,000,000. What is basic EPS, in cents? Give your answer to one decimal place.",
      answer: { value: 44.8, dp: 1, unit: "cents" },
      steps: [
        "Bonus factor = $3.00 / $2.80.",
        "1 January to 30 September: 8,000,000 x 9/12 x 3.00/2.80 = 6,428,571.",
        "1 October to 31 December: 10,000,000 x 3/12 = 2,500,000.",
        "Weighted average = 8,928,571.",
        "Basic EPS = $4,000,000 / 8,928,571 = 44.8 cents."
      ],
      why: "The shares in issue before a rights issue are multiplied by the bonus factor (cum-rights price / TERP) for the bonus element, then all shares are time-weighted.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-08", o: "b9d", type: "mc", marks: 2, diff: 3,
      stem: "Quarley Co reported basic EPS of 50.0c for 20X5. In 20X6 it made a rights issue at a price below market: the cum-rights price was $3.00 and the theoretical ex-rights price $2.80. What is the restated EPS for 20X5?",
      options: ["46.7c", "53.6c", "50.0c", "40.0c"],
      answer: 0,
      wrong: { 1: "This multiplies by 3.00/2.80, which raises EPS; the comparative must fall for the bonus element.", 2: "This leaves 20X5 unrestated, though the rights issue had a bonus element.", 3: "This restates as if it were a 1 for 4 bonus issue (x 4/5), ignoring that most of the issue was paid for." },
      why: "The prior year EPS is multiplied by the inverse of the bonus factor: 50.0c x 2.80 / 3.00 = 46.7c.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-09", o: "b9d", type: "mc", marks: 2, diff: 2,
      stem: "Rillington Co has 6% redeemable preference shares, classed as a financial liability, on which it paid $90,000 in the year. How are these dividends treated in calculating basic EPS?",
      options: [
        "Deducted again from profit after tax to find earnings",
        "Added back to profit after tax to find earnings",
        "No further adjustment: they are already in finance costs",
        "Deducted from the number of shares in issue"
      ],
      answer: 2,
      wrong: { 0: "Deducting them again would count the cost twice.", 1: "They are a real cost to ordinary shareholders, so they are not added back.", 3: "Dividends affect earnings, not the share count." },
      why: "Redeemable preference shares are liabilities, so their dividends are already in finance costs and in profit after tax. Only dividends on irredeemable preference shares classed as equity are deducted.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-10", o: "b9d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following share events are treated as if they had happened at the start of the earliest period presented, with no time-weighting?",
      options: [
        "A bonus issue",
        "An issue of shares at full market price for cash",
        "A share split of each share into two",
        "Shares issued as consideration for a subsidiary",
        "Conversion of loan notes into shares during the year"
      ],
      answer: [0, 2],
      wrong: { 1: "A full-price issue brings in resources and is time-weighted from the issue date.", 3: "Shares issued for a subsidiary bring in resources and count from the acquisition date.", 4: "Converted shares count from the date of conversion, when the interest stops." },
      why: "A bonus issue and a share split change the number of shares without any change in resources, so they are treated as if they had always happened, and comparatives are restated.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-11", o: "b9d", type: "match", marks: 2, diff: 2,
      stem: "For basic EPS, how is each issue of shares by Selby Co during the year included in the weighted average number of shares?",
      rows: [
        "A 1 for 3 bonus issue in June",
        "Shares issued for cash at market price in March",
        "A consolidation of every two shares into one, with no cash paid",
        "Shares issued in August to buy a competitor"
      ],
      cols: ["As if in issue all year", "From the date of issue"],
      answer: [0, 1, 0, 1],
      why: "Changes in the number of shares without a change in resources, such as bonus issues and consolidations, apply to the whole period. Issues that bring in cash or other resources are weighted from their date.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-12", o: "b9d", type: "num", marks: 2, diff: 3,
      stem: "Tanfield Co had 3,000,000 ordinary shares at 1 January 20X6. On 1 April 20X6 it issued 1,000,000 shares at full market price. On 1 October 20X6 it made a 1 for 2 bonus issue. What is the weighted average number of shares for basic EPS for the year to 31 December 20X6? Give your answer to the nearest whole share.",
      answer: { value: 5625000, dp: 0, unit: "shares" },
      steps: [
        "1 January to 31 March: 3,000,000 x 3/12 = 750,000.",
        "1 April to 30 September: 4,000,000 x 6/12 = 2,000,000.",
        "1 October to 31 December: 6,000,000 x 3/12 = 1,500,000.",
        "Apply the bonus fraction 3/2 to the periods before the bonus issue: (750,000 + 2,000,000) x 1.5 = 4,125,000.",
        "Weighted average = 4,125,000 + 1,500,000 = 5,625,000."
      ],
      why: "The full-price issue is time-weighted from 1 April; the bonus issue applies to all shares from the start of the year, so earlier periods are multiplied by the bonus fraction.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-13", o: "b9d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a limitation of basic EPS as a performance measure?",
      options: [
        "It cannot be used to follow a company's performance over time",
        "It is not affected by the company's accounting policies",
        "It ignores profit attributable to ordinary shareholders",
        "It is a poor basis for comparing different companies"
      ],
      answer: 3,
      wrong: { 0: "Following one company's trend is EPS's main use.", 1: "Earnings depend on accounting policies, so this is untrue and not a limitation in any case.", 2: "Profit attributable to ordinary shareholders is exactly what EPS measures." },
      why: "Companies have different numbers of shares, capital structures and policies, so EPS of one company says little against another's. It is most useful for one company's trend and in the P/E ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-14", o: "b9d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about IAS 33. 1: In a rights issue at below market price, the bonus element is applied to the shares in issue before the issue. 2: Last year's EPS is restated when shares are issued at full market price this year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a full-price issue brings in resources, so there is no restatement.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the bonus factor applies to the shares before the rights issue." },
      why: "A rights issue below market contains a bonus element, applied to shares before the issue and to the comparative. An issue at full market price is only time-weighted, with no restatement.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9d-15", o: "b9d", type: "num", marks: 2, diff: 2,
      stem: "Ulverby Co makes a 1 for 3 rights issue at $3.00 a share. The share price just before the issue is $5.00. What bonus factor (cum-rights price divided by theoretical ex-rights price) is applied to the shares in issue before the rights issue? Give your answer to three decimal places.",
      answer: { value: 1.111, dp: 3, unit: "" },
      steps: [
        "TERP = (3 x $5.00 + 1 x $3.00) / 4 = $18.00 / 4 = $4.50.",
        "Bonus factor = $5.00 / $4.50 = 1.111."
      ],
      why: "The bonus factor measures the bonus element of the rights issue: the share price before the issue divided by the theoretical price after it.",
      rev: ["solve", "fact"]
    },
    // b9e: diluted earnings per share
    {
      id: "b9e-01", o: "b9e", type: "mc", marks: 2, diff: 1,
      stem: "Why does IAS 33 require diluted earnings per share to be disclosed?",
      options: [
        "To forecast next year's earnings per share",
        "To show the EPS before any preference dividends",
        "To warn shareholders how far EPS could fall if potential ordinary shares were issued",
        "To show the effect on this year's EPS of the share issues that were made in the last year"
      ],
      answer: 2,
      wrong: { 0: "Diluted EPS uses this year's earnings; it is not a forecast.", 1: "Preference dividends are deducted in both basic and diluted EPS.", 3: "Last year's issues are already in the weighted average for basic EPS." },
      why: "Convertible instruments and options in issue now could create more shares later. Diluted EPS warns existing shareholders of that possible dilution of their earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-02", o: "b9e", type: "num", marks: 2, diff: 2,
      stem: "Vexley Co has earnings of $5,000,000 and 10,000,000 ordinary shares, both unchanged all year. It also has $4,000,000 of convertible loan notes, in issue all year, convertible into 25 shares per $100 of notes. The finance cost on the notes in profit or loss is $320,000 and tax is 25%. What is diluted EPS, in cents? Give your answer to one decimal place.",
      answer: { value: 47.6, dp: 1, unit: "cents" },
      steps: [
        "Earnings saved = $320,000 x (1 - 0.25) = $240,000; diluted earnings $5,240,000.",
        "Extra shares = $4,000,000 / $100 x 25 = 1,000,000; diluted shares 11,000,000.",
        "Diluted EPS = $5,240,000 / 11,000,000 = 47.636 cents = 47.6 cents."
      ],
      why: "On conversion the finance cost would stop, net of the tax relief lost, and the maximum number of new shares would be issued. Both adjust basic EPS.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-03", o: "b9e", type: "num", marks: 2, diff: 2,
      stem: "Wenlow Co has earnings of $2,000,000 and 8,000,000 ordinary shares. Directors hold options over 1,000,000 shares at an exercise price of $2.40; the average market price in the year was $3.00. The options were in issue all year. What is diluted EPS, in cents? Give your answer to one decimal place.",
      answer: { value: 24.4, dp: 1, unit: "cents" },
      steps: [
        "Cash on exercise = 1,000,000 x $2.40 = $2,400,000, which buys $2,400,000 / $3.00 = 800,000 shares at market price.",
        "Shares issued for no consideration = 1,000,000 - 800,000 = 200,000.",
        "Diluted EPS = $2,000,000 / 8,200,000 = 24.39 cents = 24.4 cents."
      ],
      why: "Only the shares deemed issued for nothing dilute EPS; earnings are not adjusted for options.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-04", o: "b9e", type: "mc", marks: 2, diff: 2,
      stem: "Yarford Co has options over 600,000 shares at an exercise price of $4.00. The average market price in the year was $5.00. How many shares are added to the denominator for diluted EPS?",
      options: ["480,000", "600,000", "150,000", "120,000"],
      answer: 3,
      wrong: { 0: "This is the number of shares the exercise cash would buy at market price, the part that does not dilute.", 1: "This adds every option share, ignoring the cash received on exercise.", 2: "This divides the $1 discount by the exercise price instead of the market price." },
      why: "Shares for no consideration = 600,000 x ($5.00 - $4.00) / $5.00 = 120,000. The rest are treated as issued at market price, which does not dilute.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-05", o: "b9e", type: "mc", marks: 2, diff: 2,
      stem: "Zennor Co's options have an exercise price of $6.00; the average market price in the year was $5.20. How are they treated in diluted EPS?",
      options: [
        "Ignored, because they are anti-dilutive",
        "Included in full, because options always dilute",
        "Included at the shares the exercise cash would buy",
        "Included, with the exercise cash added to earnings"
      ],
      answer: 0,
      wrong: { 1: "Holders would not exercise above market price; including them would raise EPS.", 2: "Shares bought at market price do not dilute; there are no shares for nothing here.", 3: "Earnings are never adjusted for the exercise cash of options." },
      why: "With the exercise price above the average market price, no shares would be issued for nothing; the options are anti-dilutive and IAS 33 leaves them out.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-06", o: "b9e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are potential ordinary shares for diluted EPS?",
      options: [
        "Loan notes convertible into ordinary shares",
        "Shares issued in a bonus issue during the year",
        "Loan notes with no conversion rights",
        "Share options granted to employees",
        "Irredeemable preference shares with no conversion rights"
      ],
      answer: [0, 3],
      wrong: { 1: "Bonus shares are actual shares, already in basic EPS.", 2: "Loan notes that cannot convert can never become shares.", 4: "Preference shares without conversion rights can never become ordinary shares." },
      why: "A potential ordinary share is an instrument that may entitle its holder to ordinary shares, such as convertible debt and options or warrants.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-07", o: "b9e", type: "num", marks: 2, diff: 3,
      stem: "Abberley Co's earnings are $1,800,000 and it has 6,000,000 ordinary shares all year. On 1 July it issued $2,000,000 of convertible loan notes, convertible into 40 shares per $100. The finance cost on the notes in profit or loss for the year was $60,000, and tax is 20%. The year ends on 31 December. What is diluted EPS, in cents? Give your answer to one decimal place.",
      answer: { value: 28.9, dp: 1, unit: "cents" },
      steps: [
        "Earnings saved = $60,000 x (1 - 0.20) = $48,000; diluted earnings $1,848,000.",
        "Shares on conversion = $2,000,000 / $100 x 40 = 800,000, in issue for 6 months: 800,000 x 6/12 = 400,000.",
        "Diluted shares = 6,000,000 + 400,000 = 6,400,000.",
        "Diluted EPS = $1,848,000 / 6,400,000 = 28.875 cents = 28.9 cents."
      ],
      why: "Potential shares issued in the year count from their issue date, and the finance cost saved is that of the period they were outstanding, net of tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-08", o: "b9e", type: "mc", marks: 2, diff: 2,
      stem: "Barmouth Co's convertible bonds can be converted into 20 shares per $100 if converted in 20X8, or 24 shares per $100 if converted in 20X9. Which conversion rate is used for diluted EPS in 20X7?",
      options: [
        "20 shares per $100, the earlier rate",
        "24 shares per $100, the most shares available",
        "22 shares per $100, the average of the two",
        "No rate, because conversion is not possible in 20X7"
      ],
      answer: 1,
      wrong: { 0: "IAS 33 takes the terms most favourable to the holder, not the earliest.", 2: "Averaging the rates is not an IAS 33 method.", 3: "Potential shares are included even if they cannot yet be converted." },
      why: "IAS 33 uses the most advantageous conversion rate from the holder's standpoint, so the maximum number of shares is assumed, giving the strongest warning of dilution.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-09", o: "b9e", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about diluted EPS true or false?",
      rows: [
        "Diluted EPS is shown on the face of the statement of profit or loss with the same prominence as basic EPS",
        "For convertible debt, the finance cost is added back to earnings before tax relief",
        "Option proceeds are assumed to buy shares at the average market price",
        "Diluted EPS is a forecast of next year's EPS"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "IAS 33 requires equal prominence, and assumes the option cash buys shares at the average market price. The finance cost is added back net of tax, and diluted EPS is a warning based on this year's earnings, not a forecast.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-10", o: "b9e", type: "num", marks: 2, diff: 3,
      stem: "Carnforth Co has earnings of $3,600,000 and 12,000,000 ordinary shares. It has options over 2,000,000 shares at $1.50 (average market price $2.00) and convertible loan notes convertible into 1,500,000 shares, with a finance cost of $400,000 in profit or loss. Tax is 25%. Everything was in issue all year and both are dilutive. What is diluted EPS, in cents? Give your answer to one decimal place.",
      answer: { value: 27.9, dp: 1, unit: "cents" },
      steps: [
        "Options: shares for no consideration = 2,000,000 x ($2.00 - $1.50) / $2.00 = 500,000.",
        "Convertible: earnings saved = $400,000 x 0.75 = $300,000; shares 1,500,000.",
        "Diluted earnings = $3,600,000 + $300,000 = $3,900,000.",
        "Diluted shares = 12,000,000 + 500,000 + 1,500,000 = 14,000,000.",
        "Diluted EPS = $3,900,000 / 14,000,000 = 27.857 cents = 27.9 cents."
      ],
      why: "Each dilutive instrument adjusts EPS: options add shares only, convertible debt adds its after-tax finance cost to earnings and its shares to the denominator.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-11", o: "b9e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a limitation of diluted EPS?",
      options: [
        "It ignores the convertible debt the company has issued",
        "It cannot be compared with basic EPS",
        "It is not shown on the face of the statement of profit or loss",
        "It uses this year's earnings, so it does not predict future EPS"
      ],
      answer: 3,
      wrong: { 0: "Convertible debt is exactly what diluted EPS takes into account.", 1: "Comparing it with basic EPS shows the possible dilution, which is its purpose.", 2: "IAS 33 requires it on the face, with equal prominence to basic EPS." },
      why: "Diluted EPS restates this year's EPS for possible future shares, but future earnings and conversions may differ: it is a warning, not a forecast.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-12", o: "b9e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about diluted EPS. 1: For share options, the earnings figure is the same as for basic EPS. 2: For convertible debt, the after-tax finance cost is added back to earnings. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: conversion saves the after-tax finance cost.", 1: "Statement 1 is also correct: options carry no finance cost to add back.", 3: "Both statements describe IAS 33 correctly." },
      why: "Options change only the number of shares. Convertible debt changes both: the after-tax finance cost saved is added to earnings and the shares on conversion to the denominator.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-13", o: "b9e", type: "mc", marks: 2, diff: 3,
      stem: "Dornoch Co's basic EPS is 20.0c ($2,000,000 / 10,000,000 shares). Its convertible notes would save $300,000 of after-tax finance cost and create 1,000,000 shares. It has no other potential shares. What is diluted EPS?",
      options: ["20.0c", "20.9c", "18.2c", "23.0c"],
      answer: 0,
      wrong: { 1: "This includes the notes, but they would raise EPS: $2,300,000 / 11,000,000.", 2: "This adds the shares without adding back the finance cost saved.", 3: "This adds back the finance cost without adding the shares." },
      why: "The notes add 30c of earnings per extra share, above basic EPS of 20.0c, so including them would raise EPS. They are anti-dilutive and ignored; diluted EPS equals basic EPS.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-14", o: "b9e", type: "mc", marks: 2, diff: 3,
      stem: "Elsdon Co has 5,000,000 ordinary shares all year. On 1 July 20X7 it granted options over 400,000 shares at an exercise price of $3.00. The average market price from 1 July to 31 December was $4.00. What is the number of shares for diluted EPS for the year to 31 December 20X7?",
      options: ["5,100,000", "5,050,000", "5,200,000", "5,400,000"],
      answer: 1,
      wrong: { 0: "This counts the 100,000 free shares for the whole year, though the options existed for only six months.", 2: "This takes half of all 400,000 option shares instead of the free shares.", 3: "This adds every option share for the whole year." },
      why: "Free shares = 400,000 x ($4.00 - $3.00) / $4.00 = 100,000, time-weighted for 6 months = 50,000. Diluted shares = 5,000,000 + 50,000 = 5,050,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9e-15", o: "b9e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would make an instrument anti-dilutive?",
      options: [
        "Options with an exercise price above the average market price",
        "Options with an exercise price below the average market price",
        "Convertible debt whose after-tax finance cost per extra share is above basic EPS",
        "Convertible debt whose after-tax finance cost per extra share is below basic EPS",
        "Convertible debt issued part way through the year"
      ],
      answer: [0, 2],
      wrong: { 1: "Options below market price create free shares and dilute EPS.", 3: "Adding earnings at a lower rate per share than basic EPS lowers EPS: dilutive.", 4: "The issue date changes the weighting, not whether the debt dilutes." },
      why: "An instrument is anti-dilutive when including it would raise EPS: options that would not create free shares, or convertibles adding more earnings per extra share than basic EPS.",
      rev: ["solve", "fact"]
    },
    // b9f: IFRS S1 sustainability-related financial disclosures
    {
      id: "b9f-01", o: "b9f", type: "mc", marks: 2, diff: 1,
      stem: "What is the objective of IFRS S1?",
      options: [
        "To require entities to reduce their carbon emissions to net zero",
        "To disclose sustainability risks and opportunities useful to primary users of financial reports",
        "To report the entity's effects on society and on the environment to the general public at large",
        "To replace the financial statements with an integrated report"
      ],
      answer: 1,
      wrong: { 0: "S1 asks for disclosure, not for any change in the entity's emissions.", 2: "S1 is aimed at investors, lenders and other creditors, not the public at large.", 3: "S1 disclosures sit alongside the financial statements; they replace nothing." },
      why: "IFRS S1 requires information about sustainability-related risks and opportunities that is useful to primary users of general purpose financial reports when making decisions about providing resources.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-02", o: "b9f", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are core content areas of IFRS S1?",
      options: [
        "Governance",
        "Stakeholder engagement",
        "Metrics and targets",
        "Carbon offsetting",
        "Community investment"
      ],
      answer: [0, 2],
      wrong: { 1: "Stakeholder engagement is not one of the four core content areas.", 3: "Carbon offsetting is not a core area; S1 covers all topics, not one action.", 4: "Community investment is not a core content area." },
      why: "IFRS S1's four core content areas are governance, strategy, risk management, and metrics and targets.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-03", o: "b9f", type: "mc", marks: 2, diff: 1,
      stem: "Who are the primary users of the information IFRS S1 requires?",
      options: [
        "Employees, customers and local communities",
        "Tax authorities and government regulators",
        "Existing and potential investors, lenders and other creditors",
        "Environmental campaign groups"
      ],
      answer: 2,
      wrong: { 0: "These groups may read the reports, but they are not S1's primary users.", 1: "Regulators are not the users S1 is written for.", 3: "Campaign groups are not primary users of general purpose financial reports." },
      why: "IFRS S1 serves the primary users of general purpose financial reports, the same users as the financial statements: investors, lenders and other creditors.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-04", o: "b9f", type: "mc", marks: 2, diff: 2,
      stem: "Which sustainability-related risks and opportunities must an entity disclose under IFRS S1?",
      options: [
        "Every environmental and social effect the entity has on the wider world, whatever its size or cost to it",
        "Only those that will affect profit in the next 12 months",
        "Only those required by local law",
        "Those that could reasonably be expected to affect its cash flows, access to finance or cost of capital"
      ],
      answer: 3,
      wrong: { 0: "S1 is a financial disclosure: it covers matters that affect the entity's prospects, and only material information.", 1: "S1 covers the short, medium and long term, not only the next year.", 2: "S1 sets its own scope; local law decides only whether S1 is required." },
      why: "IFRS S1 asks for information about risks and opportunities that could reasonably be expected to affect the entity's cash flows, access to finance or cost of capital over the short, medium or long term.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-05", o: "b9f", type: "mc", marks: 2, diff: 2,
      stem: "How does IFRS S1 require sustainability-related disclosures to relate to the financial statements?",
      options: [
        "Same reporting entity and period, reported at the same time",
        "A calendar year, whatever the entity's financial year",
        "Published at least six months after the financial statements",
        "Covering each subsidiary separately, never the group"
      ],
      answer: 0,
      wrong: { 1: "S1 uses the same reporting period as the financial statements.", 2: "S1 requires them at the same time, apart from first-year relief.", 3: "The reporting entity is the same as for the financial statements, so a group reports as a group." },
      why: "IFRS S1 requires the disclosures for the same reporting entity and period as the related financial statements, reported at the same time, so the two can be read together.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-06", o: "b9f", type: "match", marks: 2, diff: 2,
      stem: "Match each disclosure by Lowfell Energy Co to the IFRS S1 core content area it belongs to.",
      rows: [
        "The board committee that oversees climate risks and how often it meets",
        "How water shortages are expected to change the business model and plans",
        "The process used to identify, assess and monitor sustainability risks",
        "Water used per unit of output, against a target for 20X9"
      ],
      cols: ["Governance", "Strategy", "Risk management", "Metrics and targets"],
      answer: [0, 1, 2, 3],
      why: "Governance covers oversight; strategy covers the effect on the business model and plans; risk management covers the processes for identifying and monitoring risks; metrics and targets cover measured performance and goals.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-07", o: "b9f", type: "mc", marks: 2, diff: 1,
      stem: "Which body issued IFRS S1?",
      options: [
        "The International Accounting Standards Board",
        "The Global Reporting Initiative",
        "The International Sustainability Standards Board",
        "The International Federation of Accountants"
      ],
      answer: 2,
      wrong: { 0: "The IASB issues IFRS Accounting Standards, not the sustainability standards.", 1: "GRI is a separate body with its own impact-based standards.", 3: "IFAC represents the accountancy profession; it does not issue IFRS S1." },
      why: "IFRS S1 was issued in June 2023 by the ISSB, the IFRS Foundation's sustainability standard-setting board, alongside IFRS S2.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-08", o: "b9f", type: "mc", marks: 2, diff: 1,
      stem: "How does IFRS S1 relate to IFRS S2?",
      options: [
        "S1 deals with climate; S2 deals with all other topics",
        "S1 sets general requirements; S2 sets climate-related disclosures",
        "S2 replaced S1 from 2025",
        "S1 is for listed entities; S2 is for unlisted ones"
      ],
      answer: 1,
      wrong: { 0: "This reverses them: S2 is the climate standard.", 2: "Both standards are in force and are applied together.", 3: "Neither standard is split by listing status." },
      why: "IFRS S1 sets the general requirements for sustainability-related financial disclosures; IFRS S2 sets the specific requirements for climate-related risks and opportunities.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-09", o: "b9f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about IFRS S1. 1: Disclosures cover risks and opportunities across the entity's value chain where relevant. 2: Society at large is a primary user of S1 information. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: primary users are investors, lenders and other creditors.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: S1 looks across the value chain." },
      why: "IFRS S1 considers risks and opportunities arising across the value chain, such as suppliers and customers. Its primary users are investors, lenders and other creditors, not society at large.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-10", o: "b9f", type: "mc", marks: 2, diff: 2,
      stem: "Under IFRS S1, when is sustainability-related financial information material?",
      options: [
        "When it concerns a sustainability topic that the general public and the media care strongly about",
        "When omitting, misstating or obscuring it could reasonably be expected to influence primary users",
        "When it exceeds 5% of revenue",
        "When the entity's regulator requires it"
      ],
      answer: 1,
      wrong: { 0: "Public interest is not the test; the effect on primary users' decisions is.", 2: "No fixed percentage defines materiality in S1.", 3: "Regulators decide whether S1 applies, not what is material under it." },
      why: "IFRS S1 uses the same idea of materiality as IFRS Accounting Standards: information whose omission, misstatement or obscuring could reasonably be expected to influence primary users' decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-11", o: "b9f", type: "mc", marks: 2, diff: 2,
      stem: "What does IFRS S1 mean by connected information?",
      options: [
        "Disclosures published only on the entity's website",
        "Links between the disclosures and the financial statements, with consistent data and assumptions",
        "Information shared with the entity's suppliers",
        "A single combined score that merges the entity's financial and sustainability performance into one"
      ],
      answer: 1,
      wrong: { 0: "Where it is published is a separate matter from connection.", 2: "Connection concerns how disclosures relate to each other and to the statements, not sharing with suppliers.", 3: "S1 asks for explanations of links, not one combined figure." },
      why: "IFRS S1 requires users to be able to see the connections between sustainability-related risks and opportunities and the financial statements, with data and assumptions consistent with them as far as possible.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-12", o: "b9f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about IFRS S1 are correct?",
      options: [
        "Comparative information is required for amounts disclosed",
        "It applies automatically in every country that uses IFRS Accounting Standards",
        "To claim compliance, an entity must make an explicit and unreserved statement of compliance",
        "It requires the disclosures to be audited",
        "It replaces the management commentary"
      ],
      answer: [0, 2],
      wrong: { 1: "Each jurisdiction decides whether to adopt or require S1.", 3: "S1 sets disclosure requirements; assurance is a matter for jurisdictions, not S1.", 4: "S1 disclosures may be placed in the management commentary; they do not replace it." },
      why: "IFRS S1 requires comparative information, and an entity may describe its disclosures as complying only with an explicit and unreserved statement that all requirements have been met.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-13", o: "b9f", type: "mc", marks: 2, diff: 3,
      stem: "When identifying which sustainability-related risks and opportunities to report, what does IFRS S1 require an entity to refer to and consider?",
      options: [
        "The disclosure topics in the SASB Standards",
        "The Global Reporting Initiative standards, which it must apply",
        "Its tax authority's environmental guidance",
        "Only the views of its board"
      ],
      answer: 0,
      wrong: { 1: "S1 allows the entity to consider GRI standards, but does not require them.", 2: "Tax guidance is not a source S1 names.", 3: "The board's views alone are not enough; S1 names sources to consider." },
      why: "IFRS S1 requires an entity to refer to and consider the applicability of the disclosure topics in the industry-based SASB Standards; other sources, such as GRI, may be considered.",
      rev: ["solve", "fact"]
    },
    {
      id: "b9f-14", o: "b9f", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about IFRS S1 true or false?",
      rows: [
        "It is effective for annual periods beginning on or after 1 January 2024",
        "In its first year an entity may report only on climate-related matters",
        "It requires a reporting period different from the financial statements",
        "It requires every sustainability topic to be reported, whether material or not"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "S1 is effective from 1 January 2024, and its transition relief allows climate-only reporting in the first year. It uses the same period as the financial statements and asks only for material information.",
      rev: ["solve", "fact"]
    },
    // Added 2026-11-24: IFRS 5 on the revaluation model and a later rise in fair value less costs to sell (examiner's
    // report, Mar/Jun 2026), IAS 8 and a change of cost formula (Mar/Jun 2025), and cases in the specimen's style
    {
      id: "b9a-16", o: "b9a", type: "num", marks: 2, diff: 3,
      stem: "Elsdon Co uses the revaluation model for its offices, which were revalued to $1,200,000 on 1 January 20X7 and then had a remaining life of 30 years. Elsdon depreciates buildings straight-line, month by month, and as IFRS 5 requires it remeasures an asset under IAS 16, revaluing it to fair value, immediately before classifying it as held for sale. On 1 July 20X7 the offices met the criteria to be classified as held for sale. Their fair value at that date was $1,300,000 and the costs to sell them are estimated at $40,000. Elsdon's year ends on 31 December 20X7. What revaluation gain does Elsdon recognise in other comprehensive income for the offices in 20X7? Give your answer to the nearest $.",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: [
        "Depreciation to the date of classification = $1,200,000 / 30 x 6/12 = $20,000; carrying amount $1,180,000.",
        "Immediately before classification the offices are revalued under IAS 16 to fair value of $1,300,000: a gain of $120,000 in OCI.",
        "They are then held at the lower of $1,300,000 and fair value less costs to sell of $1,260,000: the $40,000 costs to sell are an impairment loss in profit or loss."
      ],
      why: "IFRS 5 first measures the asset under its own standard just before classification, so a revalued asset is depreciated and revalued then (gain to OCI). Only the write-down to fair value less costs to sell goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b9a-17", o: "b9a", type: "mc", marks: 2, diff: 3,
      stem: "Fawley Co depreciated a machine at $50,000 a year until 1 October 20X6, when the machine met the criteria to be held for sale. Its carrying amount at that date was $500,000 and its fair value less costs to sell was $460,000, so an impairment loss of $40,000 was recognised. By 31 December 20X6, Fawley's year end, a stronger market had raised the fair value less costs to sell to $530,000, and the machine was still unsold. At what amount is the machine shown at 31 December 20X6?",
      options: ["$530,000", "$460,000", "$500,000", "$447,500"],
      answer: 2,
      wrong: { 0: "A gain is recognised only up to the impairment losses already recognised; the machine cannot be lifted to $530,000.", 1: "A later rise in fair value less costs to sell is recognised, up to the $40,000 loss already taken.", 3: "This keeps depreciating the machine after classification, which IFRS 5 forbids." },
      why: "IFRS 5 recognises a gain for a later increase in fair value less costs to sell, but not beyond the cumulative impairment loss already recognised ($40,000). The machine goes back to $500,000, its carrying amount at classification.",
      rev: ['solve', 'fact']
    },
    {
      id: "b9a-18", o: "b9a", type: "mc", marks: 2, diff: 3,
      stem: "Grisedale Co uses the revaluation model for a warehouse carried at $750,000 on 1 January 20X8, with a remaining life of 25 years; its revaluation surplus for the warehouse is $90,000. On 1 April 20X8 the warehouse met the criteria to be held for sale, when its fair value was $720,000 and the costs to sell were $12,000. Nothing had changed by the year end, 31 December 20X8. What is charged to profit or loss for the warehouse in 20X8?",
      options: ["$19,500", "$42,000", "$34,500", "$12,000"],
      answer: 0,
      wrong: { 1: "This charges the fall to fair value to profit or loss; it is set against the revaluation surplus in OCI.", 2: "This leaves out the depreciation to 1 April and charges the fall to fair value to profit or loss.", 3: "This leaves out the depreciation up to the date of classification." },
      why: "Depreciation to 1 April = $750,000 / 25 x 3/12 = $7,500, leaving $742,500. Revaluing to $720,000 is a fall of $22,500, debited to the surplus in OCI. The $12,000 costs to sell are an impairment loss. Profit or loss: $7,500 + $12,000 = $19,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "b9b-15", o: "b9b", type: "mc", marks: 2, diff: 2,
      stem: "Hexham Co, a manufacturer, presents the operating expenses in its statement of profit or loss by function: cost of sales, selling expenses and administrative expenses. Its new finance director, Clare Bowes, asks what else IFRS 18 requires because the expenses are presented this way. Which of the following must Hexham provide?",
      options: [
        "All operating expenses presented again by nature on the face of the statement",
        "Selling expenses moved into the financing category",
        "A single note giving amounts by nature, such as depreciation, employee benefits and inventory write-downs",
        "Selling expenses deducted from revenue instead of shown as expenses"
      ],
      answer: 2,
      wrong: { 0: "The face can show one classification; the by-nature amounts go in a note, not a second analysis on the face.", 1: "Selling expenses arise from main business activities, so they are in the operating category.", 3: "Expenses are not offset against revenue." },
      why: "IFRS 18 lets operating expenses be presented by nature, by function or a mix, whichever gives the most useful summary. An entity presenting by function discloses in a single note amounts such as depreciation, amortisation, employee benefits, impairment losses and inventory write-downs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b9c-16", o: "b9c", type: "num", marks: 2, diff: 3,
      stem: "From 1 January 20X7 Iveston Co changed the cost formula for its inventory from first in, first out (FIFO) to weighted average cost, because the new formula gives more relevant information; the change is applied retrospectively. Its draft cost of sales for 20X7, prepared using FIFO, is $4,200,000. Inventory values under each formula are shown in the table. What is cost of sales for 20X7 under weighted average cost? Give your answer to the nearest $.",
      table: { caption: "Iveston Co: inventory", head: ["Date", "FIFO ($)", "Weighted average ($)"], rows: [["31 December 20X6", 640000, 600000], ["31 December 20X7", 710000, 655000]] },
      answer: { value: 4215000, dp: 0, unit: "$" },
      steps: [
        "Cost of sales = opening inventory + purchases - closing inventory; purchases do not change.",
        "Opening inventory is restated down by $640,000 - $600,000 = $40,000: cost of sales falls by $40,000.",
        "Closing inventory is lower by $710,000 - $655,000 = $55,000: cost of sales rises by $55,000.",
        "Cost of sales = $4,200,000 - $40,000 + $55,000 = $4,215,000."
      ],
      why: "A change of cost formula is a change of accounting policy applied retrospectively, so opening inventory is restated as well as closing; this year's cost of sales changes by the net effect of both.",
      rev: ['solve', 'fact']
    },
    {
      id: "b9d-16", o: "b9d", type: "num", marks: 2, diff: 3,
      stem: "Jarrow Co had 6,000,000 ordinary shares in issue on 1 January 20X7. On 1 April 20X7 it issued 2,000,000 shares at full market price, and on 1 October 20X7 it made a bonus issue of 1 new share for every 4 held. Jarrow's profit after tax for the year ended 31 December 20X7 was $3,600,000, and it has no preference shares. What is Jarrow's basic earnings per share for 20X7? Give your answer in cents to one decimal place.",
      answer: { value: 38.4, dp: 1, unit: "cents" },
      steps: [
        "1 January to 31 March: 6,000,000 x 3/12 x 5/4 = 1,875,000.",
        "1 April to 30 September: 8,000,000 x 6/12 x 5/4 = 5,000,000.",
        "1 October to 31 December: 10,000,000 x 3/12 = 2,500,000.",
        "Weighted average = 9,375,000; EPS = $3,600,000 / 9,375,000 = 38.4 cents."
      ],
      why: "Shares issued at full price are time-weighted from their issue date. A bonus issue brings in no resources, so it is treated as if it had happened at the start of the year: every earlier period is multiplied by 5/4.",
      rev: ['solve', 'fact']
    },
    {
      id: "b9e-16", o: "b9e", type: "mc", marks: 2, diff: 2,
      stem: "Kendal Co's basic earnings for 20X6 were $2,400,000 and its weighted average number of ordinary shares was 10,000,000. Throughout the year directors held options to buy 1,000,000 ordinary shares at $3.00 each. The average market price of Kendal's shares during 20X6 was $5.00. There are no other potential ordinary shares. What is Kendal's diluted earnings per share for 20X6?",
      options: ["24.0c", "21.8c", "23.1c", "22.6c"],
      answer: 2,
      wrong: { 0: "This is basic EPS; the options are dilutive because their exercise price is below the market price.", 1: "This adds all 1,000,000 option shares; only the shares treated as issued for nothing are added.", 3: "This adds 600,000 shares, the shares that the cash paid would buy, instead of the free shares." },
      why: "Cash on exercise $3,000,000 would buy 600,000 shares at $5.00, so 400,000 shares are issued for nothing. Diluted EPS = $2,400,000 / 10,400,000 = 23.1c.",
      rev: ['solve', 'fact']
    },
    {
      id: "b9f-15", o: "b9f", type: "mc", marks: 2, diff: 2,
      stem: "Lumley Co, a listed food producer, will apply IFRS S1 General Requirements for Disclosure of Sustainability-related Financial Information for the first time. Its sustainability manager, Joe Petrakis, believes the standard asks for a report on every effect Lumley has on society, published whenever it is ready. The finance director disagrees. Which of the following describes what IFRS S1 requires?",
      options: [
        "Material information on sustainability risks and opportunities that could affect Lumley's prospects, for the same period as its financial statements",
        "Disclosures on climate-related risks only, published at any time",
        "A report on Lumley's effects on all stakeholders, whatever their effect on its prospects",
        "Sustainability costs measured and recognised in profit or loss"
      ],
      answer: 0,
      wrong: { 1: "Climate is covered by IFRS S2; IFRS S1 covers all sustainability-related risks and opportunities, reported with the financial statements.", 2: "IFRS S1 is aimed at investors: it asks for what could reasonably be expected to affect the entity's cash flows, access to finance or cost of capital.", 3: "IFRS S1 is a disclosure standard; it does not change recognition or measurement in the financial statements." },
      why: "IFRS S1 asks for material information about sustainability-related risks and opportunities that could reasonably be expected to affect the entity's prospects, reported for the same period and at the same time as the financial statements.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b9-01", area: "b", o: ["b9d", "b9e"],
      scenario: "Ravensworth Co prepares its statements to 31 December. Its profit after tax for 20X7 was $6,700,000, and it paid $400,000 of dividends on irredeemable preference shares, classed as equity. At 1 January 20X7 it had 18,000,000 ordinary shares. On 1 April 20X7 it made a 1 for 3 rights issue at $1.60 a share, when the cum-rights price was $2.40. Basic EPS for 20X6 was reported as 31.2c. Ravensworth also has $5,000,000 of convertible loan notes, in issue all year, convertible into 30 ordinary shares per $100 of notes; their finance cost in profit or loss for 20X7 was $350,000. Directors hold options, granted in 20X5, over 3,000,000 shares at an exercise price of $1.50; the average market price in 20X7 was $2.50. Tax is 20%.",
      items: [
        {
          id: "mtq-b9-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the theoretical ex-rights price of Ravensworth's shares? Give your answer in $ to two decimal places.",
          answer: { value: 2.2, dp: 2, unit: "$" },
          steps: [
            "Value of 3 shares before the issue = 3 x $2.40 = $7.20.",
            "Add 1 new share at $1.60: $8.80 for 4 shares.",
            "TERP = $8.80 / 4 = $2.20."
          ],
          why: "TERP is the value of the old shares plus the cash raised, divided by the shares after the issue.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b9-01-2", type: "num", marks: 2, diff: 3,
          stem: "What is basic earnings per share for 20X7, in cents? Give your answer to one decimal place.",
          answer: { value: 27.5, dp: 1, unit: "cents" },
          steps: [
            "Earnings = $6,700,000 - $400,000 = $6,300,000.",
            "TERP = (3 x $2.40 + $1.60) / 4 = $2.20; bonus factor = $2.40 / $2.20.",
            "1 January to 31 March: 18,000,000 x 3/12 x 2.40/2.20 = 4,909,091.",
            "1 April to 31 December: 24,000,000 x 9/12 = 18,000,000.",
            "Weighted average = 22,909,091; basic EPS = $6,300,000 / 22,909,091 = 27.5 cents."
          ],
          why: "Earnings are after irredeemable preference dividends. Shares before the rights issue carry the bonus factor and every period is time-weighted.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b9-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the restated basic EPS for 20X6 shown as the comparative in the 20X7 statements?",
          options: ["34.0c", "31.2c", "28.6c", "23.4c"],
          answer: 2,
          wrong: { 0: "This multiplies by 2.40/2.20, which raises the comparative; it must fall.", 1: "This leaves 20X6 unrestated, though the rights issue had a bonus element.", 3: "This restates as if it were a 1 for 3 bonus issue (x 3/4), ignoring the cash paid for the new shares." },
          why: "The comparative is multiplied by TERP / cum-rights price: 31.2c x 2.20 / 2.40 = 28.6c.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b9-01-4", type: "mc", marks: 2, diff: 2,
          stem: "What earnings figure is used for diluted EPS for 20X7?",
          options: ["$6,650,000", "$6,580,000", "$6,300,000", "$6,980,000"],
          answer: 1,
          wrong: { 0: "This adds back the whole $350,000 finance cost, ignoring the tax relief that would be lost.", 2: "This makes no adjustment for the finance cost saved on conversion.", 3: "This starts from profit before the preference dividends, which are not available to ordinary shareholders." },
          why: "Diluted earnings = basic earnings $6,300,000 + finance cost saved after tax $350,000 x 0.80 = $280,000, giving $6,580,000. The options do not change earnings.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b9-01-5", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about Ravensworth's diluted EPS for 20X7 true or false?",
          rows: [
            "The options add 1,200,000 shares to the denominator",
            "The convertible notes add 1,500,000 shares to the denominator",
            "If the exercise price were $2.80, the options would be ignored",
            "Diluted EPS must be shown in the notes only"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 0, 1],
          why: "Free shares = 3,000,000 x ($2.50 - $1.50) / $2.50 = 1,200,000; the notes give $5,000,000 / $100 x 30 = 1,500,000 shares. Above the market price the options are anti-dilutive. Diluted EPS is on the face with equal prominence.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-b9-02", area: "b", o: ["b9a", "b9b", "b9c"],
      scenario: "Holloway Co prepares its statements to 31 December 20X6; they will be authorised in March 20X7. On 1 September 20X6 the board approved a plan to sell the plastics division, a separate major line of business. From that date the division was actively marketed at a reasonable price and a sale is expected by mid 20X7. The division's own loss after tax for 20X6, before any write-down on classification, was $1,250,000. On classification its net assets had a carrying amount of $8,400,000 and a fair value less costs to sell of $7,700,000; the write-down has no tax effect. Separately, Holloway bought factory equipment for $2,400,000 on 1 January 20X3, depreciated over 8 years with no residual value; on 1 January 20X6 it decided the equipment had only 3 more years of use. In 20X6 it also found that closing inventory at 31 December 20X5 had been overstated by $180,000 in a material counting error. From 1 January 20X6 it changed the cost formula for its raw materials from FIFO to weighted average, to give more relevant information, and, on new collection data, it raised its allowance for expected credit losses on receivables from 3% to 4%.",
      items: [
        {
          id: "mtq-b9-02-1", type: "num", marks: 2, diff: 2,
          stem: "What loss is shown for the discontinued operation in Holloway's statement of profit or loss for 20X6? Give the loss as a positive number, to the nearest $.",
          answer: { value: 1950000, dp: 0, unit: "$" },
          steps: [
            "Post-tax loss of the division for the year = $1,250,000.",
            "Write-down on classification = $8,400,000 - $7,700,000 = $700,000, with no tax effect.",
            "Total loss from the discontinued operation = $1,250,000 + $700,000 = $1,950,000."
          ],
          why: "IFRS 5 shows one amount: the post-tax result of the discontinued operation plus the post-tax loss on remeasuring it to fair value less costs to sell.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b9-02-2", type: "mc", marks: 2, diff: 2,
          stem: "How are the plastics division's assets presented in the statement of financial position at 31 December 20X6?",
          options: [
            "Within property, plant and equipment and inventory, at $8,400,000",
            "On their own line as held for sale, separately from other assets",
            "Netted against the division's liabilities in one figure",
            "Left out, because the division is being sold"
          ],
          answer: 1,
          wrong: { 0: "Assets held for sale are shown separately, and are written down to fair value less costs to sell.", 2: "The assets and liabilities of a disposal group are shown separately and not offset.", 3: "The division is still owned at the year end, so its assets remain in the statement." },
          why: "IFRS 5 presents the assets of a disposal group held for sale on their own line, separately from other assets, and its liabilities separately from other liabilities.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b9-02-3", type: "num", marks: 2, diff: 2,
          stem: "What is the depreciation charge on the factory equipment for 20X6? Give your answer to the nearest $.",
          answer: { value: 500000, dp: 0, unit: "$" },
          steps: [
            "Annual depreciation to 20X5 = $2,400,000 / 8 = $300,000.",
            "Carrying amount at 1 January 20X6 = $2,400,000 - 3 x $300,000 = $1,500,000.",
            "Depreciation for 20X6 = $1,500,000 / 3 = $500,000."
          ],
          why: "A revised useful life is a change in accounting estimate, applied prospectively: the carrying amount at the date of change is spread over the remaining life.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b9-02-4", type: "mc", marks: 2, diff: 2,
          stem: "How is the $180,000 inventory error treated in the 20X6 statements, ignoring tax?",
          options: [
            "Charged in full to cost of sales for 20X6",
            "Disclosed in a note, with no change to any figure",
            "20X5 comparatives restated and opening retained earnings at 1 January 20X6 reduced by $180,000",
            "Opening retained earnings at 1 January 20X6 increased by $180,000, with 20X5 comparatives restated"
          ],
          answer: 2,
          wrong: { 0: "A material prior period error is not corrected through the current year's profit.", 1: "A material error must be corrected in the figures.", 3: "Overstated inventory overstated past profit, so retained earnings fall, not rise." },
          why: "IAS 8 corrects a material prior period error retrospectively. Overstated closing inventory overstated 20X5 profit, so 20X5 is restated and opening retained earnings fall by $180,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b9-02-5", type: "match", marks: 2, diff: 2,
          stem: "Classify each item in Holloway's 20X6 statements.",
          rows: [
            "The revised useful life of the factory equipment",
            "The overstatement of inventory at 31 December 20X5",
            "Moving from FIFO to weighted average cost for raw materials",
            "Raising the allowance for expected credit losses from 3% to 4%"
          ],
          cols: ["Change in accounting policy", "Change in accounting estimate", "Prior period error"],
          answer: [1, 2, 0, 1],
          why: "Useful lives and credit loss allowances are estimates, revised prospectively. A counting mistake is a prior period error. A cost formula is an accounting policy, so changing it is a change in policy.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
