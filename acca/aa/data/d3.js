// ACCA AA part D3: Audit sampling. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).d3 = {
  lessons: {
    d3a: {
      cap: "Why sample?",
      tldr: "Audit sampling tests fewer than all the items in a population, each with a chance of selection, to conclude on the whole.",
      icon: "search",
      points: [
        { h: "What sampling is", t: "**Audit sampling** applies a procedure to **fewer than 100%** of the items in a population, chosen so that **every sampling unit has a chance** of being picked, to reach a conclusion about the **whole population**." },
        { h: "Why auditors sample", t: "Testing every item is rarely needed for **reasonable assurance** and would cost too much time and fee. A well-designed sample gives **sufficient appropriate evidence** at a sensible cost." },
        { h: "Population and unit", t: "The **population** is the whole set of data the conclusion covers; it must be **appropriate** to the assertion and **complete**. A **sampling unit** is one item in it: an invoice, a ledger balance, or a single $ of value." },
        { h: "Sampling risk", t: "**Sampling risk** is the chance that the conclusion from the sample differs from the one testing every item would give. The dangerous kind leads the auditor to accept a population that is **materially wrong** (an ineffective audit)." },
        { h: "The other kind", t: "The safer kind leads the auditor to reject a population that is in fact fine: it costs **extra work** (an inefficient audit) but does not lead to a wrong opinion." },
        { h: "Non-sampling risk", t: "**Non-sampling risk** is any reason, not linked to sampling, for a wrong conclusion: the **wrong procedure**, misreading evidence, or **missing a misstatement** that was looked at. Training, supervision and review reduce it." },
        { h: "When not to sample", t: "**100% testing** suits a few large items, a **significant risk** with no other evidence, or a test a computer runs on every item. Picking **specific items** (all balances over $50,000) is not sampling: it says nothing about the rest." },
        { h: "Tolerable and expected", t: "**Tolerable misstatement** is the most the auditor will accept in the population (set at or below **performance materiality**); the **tolerable rate of deviation** is its control-test twin. **Expected** misstatement is the error the auditor thinks is there." }
      ],
      visual: {
        kind: "compare", title: "Sampling risk in the two kinds of test",
        cols: ["Test of controls", "Test of details", "Effect"],
        rows: [
          { h: "Wrongly accept", cells: ["Control judged better than it is", "No material misstatement found when there is", "Ineffective: wrong opinion possible"] },
          { h: "Wrongly reject", cells: ["Control judged worse than it is", "Misstatement thought present when it is not", "Inefficient: extra work"] }
        ]
      },
      terms: [
        { t: "Audit sampling", d: "Applying an audit procedure to fewer than all the items in a population, with every item having a chance of selection, to conclude on the whole population." },
        { t: "Population", d: "The complete set of data from which a sample is chosen and about which the auditor wants to conclude." },
        { t: "Sampling unit", d: "One of the individual items that make up a population, such as an invoice or a single dollar of value." },
        { t: "Sampling risk", d: "The risk that the auditor's conclusion from a sample differs from the conclusion that testing the whole population would give." },
        { t: "Non-sampling risk", d: "The risk of a wrong conclusion for any reason not related to sampling, such as using the wrong procedure or missing an error." },
        { t: "Tolerable misstatement", d: "The amount of misstatement in a population that the auditor is prepared to accept and still conclude the population is fairly stated." },
        { t: "Tolerable rate of deviation", d: "The rate of departures from a control that the auditor will accept and still rely on the control." }
      ],
      example: {
        scenario: "Brisant Co has 9,200 sales invoices for the year, three customer balances of over $400,000 that make up 60% of receivables, and an IT system that matches every invoice to a dispatch note.",
        steps: [
          "The three large balances: test all of them. They are specific items picked for their size, not a sample.",
          "The rest of receivables: a sample of balances, chosen so every remaining balance could be picked, supports a conclusion on that remainder.",
          "Invoice-to-dispatch matching: data analytics can test all 9,200 invoices, so the auditor need not sample.",
          "Whatever is sampled, the auditor first checks the listing is complete, for example by agreeing its total to the ledger."
        ],
        answer: "Brisant's audit mixes 100% testing of key items, a sample of the rest and a test of every invoice by computer: sampling is one tool, used where it is the most efficient."
      },
      traps: [
        { wrong: "Testing every balance over $10,000 is a sample.", right: "Picking items by a rule is selecting specific items; it says nothing about the items left out." },
        { wrong: "Sampling risk can be removed by careful work.", right: "Only testing everything removes it; a larger sample reduces it. Care reduces non-sampling risk." },
        { wrong: "The worst sampling risk is doing extra work.", right: "Extra work is the inefficient kind; wrongly accepting a misstated population is the one that leads to a wrong opinion." },
        { wrong: "Any listing will do as the population.", right: "It must be complete and fit the assertion, or the conclusion is about the wrong set." }
      ],
      check: {
        q: "Which risk does a larger sample reduce?",
        options: ["Sampling risk", "Non-sampling risk", "Inherent risk"],
        answer: 0,
        why: "Sampling risk comes from looking at only part of the population, so testing more of it lowers that risk. Non-sampling and inherent risk are not changed by sample size."
      }
    },
    d3b: {
      cap: "Statistical or not",
      tldr: "Statistical sampling picks items at random and uses probability to measure sampling risk; any method lacking either is non-statistical.",
      icon: "chart",
      points: [
        { h: "Two tests", t: "**Statistical sampling** needs both: items chosen **at random** and the results judged with **probability theory**, so sampling risk is **measured**. Fail either and the method is **non-statistical**." },
        { h: "Non-statistical", t: "**Non-statistical sampling** relies on the auditor's **judgement** for sample size, selection and evaluation. It is common, cheap and valid, but its sampling risk cannot be **put into numbers**." },
        { h: "Strengths of statistical", t: "Sample sizes and conclusions are **objective** and can be defended; the auditor can state the **confidence level**. It needs **training**, software and time to set up." },
        { h: "Size: risk", t: "The higher the **assessed risk of material misstatement**, or the more assurance wanted from the test, the **larger** the sample. More reliance on controls also needs a larger test of controls." },
        { h: "Size: tolerance", t: "A **lower tolerable misstatement** (or tolerable deviation rate) needs a **larger** sample; a higher **expected** misstatement or deviation rate also needs a larger one." },
        { h: "Size: other evidence", t: "Other evidence on the same assertion, such as **substantive analytical procedures**, lets the sample be **smaller**. **Stratifying** a varied population can also cut the sample size." },
        { h: "Size: population", t: "Population **size** matters little for large populations: a sample of 60 from 6,000 items gives about the same assurance as from 60,000. Only small populations need a smaller sample." },
        { h: "Stratification", t: "**Stratification** splits a population into groups of similar items, often by value. Each stratum is tested on its own, with large items tested more heavily, so variability within each group is smaller." }
      ],
      visual: {
        kind: "compare", title: "What moves the sample size",
        cols: ["Larger sample", "Smaller sample"],
        rows: [
          { h: "Risk of misstatement", cells: ["Higher assessed risk", "Lower assessed risk"] },
          { h: "Tolerable misstatement", cells: ["Lower tolerable amount", "Higher tolerable amount"] },
          { h: "Expected misstatement", cells: ["More expected", "Less expected"] },
          { h: "Other evidence", cells: ["Little from other procedures", "Strong analytical evidence too"] },
          { h: "Reliance on controls", cells: ["More reliance planned", "Less reliance planned"] },
          { h: "Population", cells: ["Varied values, not stratified", "Stratified into similar groups"] }
        ]
      },
      terms: [
        { t: "Statistical sampling", d: "Sampling that uses random selection of items and probability theory to evaluate the results, including measuring sampling risk." },
        { t: "Non-statistical sampling", d: "Sampling in which sample size, selection or evaluation rests on the auditor's judgement rather than on probability theory." },
        { t: "Stratification", d: "Dividing a population into sub-populations of items with similar characteristics, often monetary value, and testing each separately." },
        { t: "Confidence level", d: "In statistical sampling, the probability that the conclusion from the sample would also hold for the whole population." },
        { t: "Expected misstatement", d: "The amount of misstatement the auditor expects to find in a population, based on past audits and current knowledge." }
      ],
      example: {
        scenario: "Last year Dovrell Co's purchase ledger had few errors. This year a new accounts system went live mid-year with teething problems, and performance materiality has been cut from $90,000 to $60,000.",
        steps: [
          "Risk of misstatement is higher because of the new system: the sample should rise.",
          "Expected misstatement is higher because of the teething problems: the sample should rise.",
          "Tolerable misstatement falls with performance materiality: the sample should rise.",
          "If strong analytical evidence over purchases is also obtained, part of the increase can be offset."
        ],
        answer: "All three changes point the same way, so the auditor of Dovrell Co should test a clearly larger sample of payables than last year."
      },
      traps: [
        { wrong: "Any random pick makes the sample statistical.", right: "The results must also be evaluated with probability theory." },
        { wrong: "Non-statistical sampling does not meet the ISAs.", right: "Both are allowed; non-statistical just cannot measure sampling risk." },
        { wrong: "A population ten times bigger needs a sample ten times bigger.", right: "For large populations, size has little effect on the sample needed." },
        { wrong: "Higher tolerable misstatement needs a larger sample.", right: "Accepting more error means less precision is needed, so a smaller sample." }
      ],
      check: {
        q: "What does statistical sampling allow that non-statistical sampling does not?",
        options: ["Testing fewer items", "Measuring sampling risk", "Using judgement"],
        answer: 1,
        why: "Random selection plus probability theory lets the auditor measure sampling risk. Non-statistical samples can be just as small, and both use judgement."
      }
    },
    d3c: {
      cap: "Choosing the items",
      tldr: "Random, systematic and monetary unit methods give each unit a known chance; haphazard avoids bias; block selection is rarely enough.",
      icon: "target",
      points: [
        { h: "Random", t: "**Random selection** uses a random number generator to pick items, so **every unit has an equal chance**. It suits statistical sampling but needs a numbered population." },
        { h: "Systematic", t: "**Systematic selection** divides the units in the population by the sample size to get an **interval**, picks a **random start** within the first interval, then takes every nth item. Beware a **pattern** in the population matching the interval." },
        { h: "Monetary unit", t: "**Monetary unit sampling** treats each **$1** as a unit: the interval is population value ÷ sample size, and the item holding each chosen $ is tested. Large items are **more likely** picked; any item **above the interval** always is." },
        { h: "Limits of MUS", t: "Because it favours large values, monetary unit sampling suits testing **overstatement** (existence). Items **understated** or **left out** have little or no chance of selection, and **zero or negative** balances need separate tests." },
        { h: "Haphazard", t: "**Haphazard selection** picks items with **no structured technique** but tries to avoid **bias** (always the first page, easy-to-find files). It is fine for non-statistical sampling, **never** for statistical sampling." },
        { h: "Block", t: "**Block selection** takes a run of consecutive items, such as all March invoices. Items in a block tend to be alike, so one block rarely represents the year: **seldom appropriate** for sampling." },
        { h: "Other selection", t: "Outside sampling, the auditor may pick **specific items**: high-value or key items, all items over a set amount, unusual or **risky items**, or items to learn about the business. No conclusion on the rest follows." },
        { h: "Fit the purpose", t: "Choose the method for the **assertion and risk**: monetary unit for overstatement of a balance, random or systematic for a control test across the year, specific items for the largest or riskiest entries." }
      ],
      visual: {
        kind: "compare", title: "Selection methods",
        cols: ["How items are picked", "Use in statistical sampling"],
        rows: [
          { h: "Random", cells: ["Random number generator", "Yes"] },
          { h: "Systematic", cells: ["Fixed interval after a random start", "Yes, if no pattern"] },
          { h: "Monetary unit", cells: ["Each $ a unit, value interval", "Yes"] },
          { h: "Haphazard", cells: ["No set method, avoiding bias", "No"] },
          { h: "Block", cells: ["A run of consecutive items", "No, rarely appropriate"] }
        ]
      },
      terms: [
        { t: "Random selection", d: "Choosing sample items with a random number generator so that every unit has an equal chance of selection." },
        { t: "Systematic selection", d: "Choosing every nth item from a population after a random start, where n is the population size divided by the sample size." },
        { t: "Monetary unit sampling", d: "A value-weighted method that treats each monetary unit as a sampling unit, so larger items are more likely to be chosen." },
        { t: "Haphazard selection", d: "Choosing items without a structured technique while consciously avoiding bias; not used for statistical sampling." },
        { t: "Block selection", d: "Choosing a group of consecutive items from a population, such as all transactions in one month." },
        { t: "Sampling interval", d: "The gap between items selected: the number of units, or the value, of the population divided by the sample size." }
      ],
      example: {
        scenario: "Elsmira Co's receivables ledger totals $3,000,000 over 1,400 balances. The auditor wants 50 items using monetary unit sampling, starting at a random $ between 1 and the interval.",
        steps: [
          "Interval = population value ÷ sample size = $3,000,000 ÷ 50 = $60,000.",
          "A random start is drawn, say $21,400. The items holding the $21,400th, $81,400th, $141,400th $ and so on are selected.",
          "Any balance of more than $60,000 must contain at least one selected $, so it is always tested.",
          "Credit balances and nil balances are not reached this way, so they are reviewed separately."
        ],
        answer: "An interval of $60,000 gives 50 selections weighted to the larger balances: well suited to testing that Elsmira's receivables exist and are not overstated."
      },
      traps: [
        { wrong: "Haphazard means picking whatever is easiest to find.", right: "Haphazard must avoid bias; picking the easiest items is exactly the bias it must avoid." },
        { wrong: "Monetary unit sampling is good for completeness.", right: "Missing or understated items carry few $ and are rarely picked; test completeness from another source." },
        { wrong: "Systematic selection always starts at item 1.", right: "The start is random within the first interval." },
        { wrong: "Testing all items over $20,000 is a form of sampling.", right: "That is selecting specific items; the items below are not covered." }
      ],
      check: {
        q: "Which method gives a $90,000 balance a greater chance of selection than a $900 one?",
        options: ["Random selection", "Monetary unit sampling", "Block selection"],
        answer: 1,
        why: "Monetary unit sampling treats each $1 as a unit, so a balance holding 100 times the $ is far more likely to contain a selected $."
      }
    },
    d3d: {
      cap: "Judging the results",
      tldr: "Find the cause of each error, project it to the population, compare with what is tolerable, and do more work if the sample falls short.",
      icon: "scale",
      points: [
        { h: "Find the cause", t: "For every deviation or misstatement found, the auditor **investigates its nature and cause**: an honest error, a **fraud**, a system fault, a one-off. The cause decides how worrying it is, not just its size." },
        { h: "Fraud or system fault", t: "An error from a **weakness in the system** is likely repeated across the population. One that suggests **fraud** raises the risk assessment and may change the whole audit approach." },
        { h: "Anomalies", t: "An **anomaly** is an error shown to be **not representative** of the population. The auditor needs a **high degree of certainty** and extra procedures to prove it before leaving it out of the projection; it is still corrected or listed." },
        { h: "Project the error", t: "For a test of details, the error in the sample is **projected** to the population, often by ratio: **error ÷ value of sample x value of population**. For a test of controls, the **sample deviation rate** is itself the projection." },
        { h: "Strata and key items", t: "Project each **stratum** separately and add the results. Errors in items **tested 100%** are actual errors, not projected; add them in as they are." },
        { h: "Compare with tolerable", t: "Projected misstatement **near or above tolerable** misstatement means the population is probably misstated. A deviation rate **above the tolerable rate** means the control cannot be relied on as planned." },
        { h: "If the sample fails", t: "The auditor may ask management to **investigate and correct** the errors, **extend** the sample, perform **alternative procedures**, or for controls, **reduce reliance** and do more substantive work. Then reconsider the opinion." },
        { h: "Record it", t: "The projected and actual errors go on the schedule of **misstatements**, are reported to management, and feed the auditor's view of whether the financial statements as a whole are **materially misstated**." }
      ],
      visual: {
        kind: "flow", title: "Evaluating a sample",
        steps: [
          { h: "Test the sample", t: "Record every deviation or misstatement found" },
          { h: "Investigate", t: "Nature and cause; anomaly only if proved" },
          { h: "Project", t: "Ratio of error to sample value, applied to the population" },
          { h: "Compare", t: "Projected error against tolerable misstatement or rate" },
          { h: "Conclude", t: "Accept, or extend testing, alternative work, ask for correction" }
        ]
      },
      terms: [
        { t: "Anomaly", d: "A misstatement or deviation that is shown to be not representative of misstatements or deviations in the population." },
        { t: "Projected misstatement", d: "The auditor's estimate of the total misstatement in a population, worked out from the misstatement found in a sample." },
        { t: "Deviation", d: "A departure from the way a control is meant to operate, found in a test of controls." },
        { t: "Ratio projection", d: "Projecting by applying the proportion of error to value in the sample to the value of the whole population." }
      ],
      example: {
        scenario: "From Fravelle Co's inventory of $4,800,000 (no strata, no key items), the auditor tested items valued at $320,000 and found overstatements of $8,000. Tolerable misstatement is $100,000.",
        steps: [
          "Investigate: the errors come from an old price list still used for one product range, a system cause, so they are not anomalies.",
          "Project: $8,000 ÷ $320,000 = 2.5% of value; 2.5% x $4,800,000 = $120,000.",
          "Compare: $120,000 is above tolerable misstatement of $100,000.",
          "Respond: ask management to reprice the whole range using current prices, then retest; otherwise extend the sample or consider the opinion."
        ],
        answer: "The projected error of $120,000 exceeds what is tolerable, so the sample alone cannot support a conclusion that Fravelle's inventory is fairly stated."
      },
      traps: [
        { wrong: "Only the errors actually found need recording.", right: "For a test of details, the sample's error is projected to the whole population." },
        { wrong: "An odd-looking error can be called an anomaly and ignored.", right: "An anomaly needs a high degree of certainty and extra evidence, and is still corrected." },
        { wrong: "A deviation rate below tolerable means no more thought is needed.", right: "The cause of every deviation is still investigated: one sign of fraud matters at any rate." },
        { wrong: "Errors in key items tested 100% are projected too.", right: "They are actual errors; only the sampled part is projected." }
      ],
      check: {
        q: "A sample worth $50,000 from a population of $1,000,000 holds errors of $1,000. What is the projected misstatement?",
        options: ["$1,000", "$20,000", "$50,000"],
        answer: 1,
        why: "The error is 2% of the sample value ($1,000 ÷ $50,000), and 2% of the $1,000,000 population is $20,000."
      }
    }
  },
  questions: [
    {
      id: "d3a-01", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes audit sampling?",
      options: [
        "Testing part of a population, each item having a chance of selection",
        "Testing every item above a value the auditor sets, to conclude on the population",
        "Testing the items management points to as most likely to contain errors",
        "Testing all items in one month and treating that month as typical of the year"
      ],
      answer: 0,
      wrong: { 1: "Picking every item over a set value is selecting specific items; nothing follows about the rest.", 2: "Items chosen by management are biased and give the rest no chance of selection.", 3: "A single month is block selection; the other months have no chance of being chosen." },
      why: "Audit sampling applies a procedure to less than 100% of a population in a way that gives every sampling unit a chance of selection, so the result supports a conclusion about the whole population.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-02", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "The auditor of Galvane Co plans these tests of trade receivables. Which TWO are audit sampling?",
      options: [
        "Confirming all 12 balances over $75,000",
        "Confirming 45 balances chosen at random from the other 1,300",
        "Testing all credit notes over $5,000 issued after the year end",
        "Testing 30 sales invoices picked by monetary unit sampling",
        "Reviewing the five balances the credit controller says are disputed"
      ],
      answer: [1, 3],
      wrong: { 0: "Testing every balance over a set size is 100% testing of specific items, not sampling.", 2: "All items over a threshold are specific items; the smaller credit notes are not covered.", 4: "Items picked because they are known to be disputed are specific, risk-based items." },
      why: "Random selection and monetary unit sampling both give every unit in the population a chance of selection, so the result can be extended to the population. The others select specific items.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-03", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a sampling risk or a non-sampling risk?",
      rows: [
        "The 40 invoices chosen happen to hold fewer errors than the population as a whole",
        "The audit junior misses an error on an invoice she has examined",
        "The auditor tests existence when the risk is completeness",
        "A properly chosen sample suggests a control works when in fact it often fails"
      ],
      cols: ["Sampling risk", "Non-sampling risk"],
      answer: [0, 1, 1, 0],
      why: "Sampling risk arises only because part of the population is tested: an unrepresentative sample. Missing an error that was examined and using the wrong procedure would cause a wrong conclusion even with 100% testing, so they are non-sampling risks.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-04", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "In a test of details, which outcome of sampling risk could lead the auditor to give an inappropriate opinion?",
      options: [
        "Concluding a population is materially misstated when it is not",
        "Concluding a population is not materially misstated when it is",
        "Concluding a control is less effective than it really is",
        "Testing more items than were needed for the conclusion"
      ],
      answer: 1,
      wrong: { 0: "Wrongly rejecting a fair population leads to extra work, but the opinion will not be wrong.", 2: "That concerns a test of controls, and it leads to extra substantive work, not a wrong opinion.", 3: "Over-testing wastes time; it is not a sampling risk leading to a wrong opinion." },
      why: "The effectiveness side of sampling risk is accepting a population that is in fact materially misstated. A misstatement then goes undetected, so the opinion may be wrong. The other side only makes the audit less efficient.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-05", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Sampling risk can be reduced by increasing the sample size.\n2. Non-sampling risk can be reduced by good planning, supervision and review.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: quality control over the work reduces non-sampling risk.", 1: "Statement 1 is also correct: the more of the population tested, the lower the sampling risk.", 3: "Both statements are correct." },
      why: "Sampling risk falls as more of the population is tested and disappears only with 100% testing. Non-sampling risk, such as misreading evidence, is reduced by proper planning, direction, supervision and review.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-06", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "To test the completeness of Harquist Co's trade payables, the audit senior selected a sample of balances from the payables ledger and agreed them to supplier statements. Which risk does this choice mainly create?",
      options: [
        "Sampling risk, because the sample may be too small",
        "Control risk, because the ledger may be unreliable",
        "Non-sampling risk, as omitted items cannot be chosen",
        "No added risk, as supplier statements are external evidence"
      ],
      answer: 2,
      wrong: { 0: "A larger sample from the same ledger still could not find suppliers left out of it.", 1: "Control risk is the client's controls failing; the issue here is the auditor's choice of population.", 3: "Supplier statements are reliable, but testing the wrong population still leaves the omission undetected." },
      why: "A liability left out of the ledger cannot be selected from the ledger, so the procedure cannot meet its objective. Using an inappropriate population is a non-sampling risk; the population should be suppliers generally, such as the list of all suppliers or after-date payments.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-07", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Would 100% testing, rather than sampling, usually be appropriate in each of the following cases?",
      rows: [
        "A population made up of a small number of large-value items",
        "A significant risk where other procedures give too little evidence",
        "A repetitive calculation that audit software can check on every item",
        "A large population of small, similar balances with effective controls"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 1],
      why: "Testing every item suits few large items, a significant risk with no other good evidence, and tests a computer can run cheaply on all items. A large, low-risk population of small similar items is where sampling is most efficient.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-08", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "The auditor of Ivelline Co plans to choose a sample from the inventory listing to test the valuation of inventory. What should the auditor do first?",
      options: [
        "Agree the listing total to the general ledger",
        "Ask the warehouse manager which lines are slow-moving",
        "Select the 20 largest lines on the listing",
        "Obtain a written representation that the listing is accurate"
      ],
      answer: 0,
      wrong: { 1: "Useful for valuation work, but it does not show the population is complete.", 2: "Choosing large lines is a selection decision, made after the population is confirmed.", 3: "Representations do not replace testing that the population is complete." },
      why: "Before sampling, the auditor makes sure the population is complete and is the right one for the assertion. Agreeing the listing total (and casting it) to the ledger shows the listing covers the whole balance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-09", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Jorvane Co uses monetary unit sampling to test the existence of property, plant and equipment additions. What is the sampling unit?",
      options: [
        "Each purchase invoice for an addition",
        "Each asset line on the asset register",
        "Each category of asset, such as motor vehicles",
        "Each individual $1 of the additions total"
      ],
      answer: 3,
      wrong: { 0: "Invoices would be the unit in a random or systematic sample of invoices.", 1: "Asset lines are the unit when items are counted, not value-weighted.", 2: "A category is a stratum or class, not a sampling unit." },
      why: "Monetary unit sampling treats each monetary unit in the population as a sampling unit. The item that contains a selected $1 is the one tested, which is why larger items have a higher chance of selection.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-10", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons an auditor uses sampling rather than testing every item?",
      options: [
        "Reasonable assurance does not need every item to be tested",
        "Sampling removes the risk of reaching a wrong conclusion",
        "Testing every item in a large population would rarely be cost-effective",
        "The ISAs forbid testing whole populations",
        "Sampling means the population need not be complete"
      ],
      answer: [0, 2],
      wrong: { 1: "Sampling brings sampling risk; it does not remove the risk of a wrong conclusion.", 3: "The ISAs allow 100% testing and it is sometimes the right choice.", 4: "The population must always be complete and appropriate, or the conclusion is about the wrong set." },
      why: "An audit gives reasonable, not absolute, assurance, and a well-designed sample gives sufficient appropriate evidence at a sensible cost. Testing every item would usually take far more time and fee than the assurance requires.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-11", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a valid reason for the auditor to select specific items rather than a sample?",
      options: [
        "The items are of high value or otherwise key",
        "The items look unusual or carry a higher risk",
        "The items give information about the client's business",
        "The items allow a conclusion on the untested rest"
      ],
      answer: 3,
      wrong: { 0: "High-value and key items are a standard reason for specific selection.", 1: "Unusual or risky items are often chosen specifically.", 2: "Items may be chosen to learn about the business or a type of transaction." },
      why: "Selecting specific items is valid for large, key, risky or informative items, but it is not sampling: the results cannot be projected to the items left out, which need other evidence.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-12", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Performance materiality for Kelstrand Co's audit is $120,000. At what level is tolerable misstatement for a sample of receivables most likely to be set?",
      options: [
        "At most $120,000",
        "Above $120,000",
        "Exactly at overall materiality",
        "At the trivial threshold"
      ],
      answer: 0,
      wrong: { 1: "Tolerable misstatement is not set above performance materiality.", 2: "Overall materiality is higher than performance materiality, so it would be too high.", 3: "The clearly trivial level is far too low and is used for listing misstatements, not for sampling." },
      why: "Tolerable misstatement is the application of performance materiality to a sampling procedure. It may equal performance materiality or be lower, so it is at most $120,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-13", o: "d3a", type: "match", marks: 2, diff: 3,
      stem: "For each result of a test of controls, does sampling risk make the audit ineffective or inefficient?",
      rows: [
        "The auditor concludes the control is more effective than it really is",
        "The auditor concludes the control is less effective than it really is"
      ],
      cols: ["Ineffective", "Inefficient"],
      answer: [0, 1],
      why: "Over-relying on a control means too little substantive work and a misstatement may be missed: an ineffective audit. Under-relying leads to more substantive work than needed: inefficient but not wrong.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-14", o: "d3a", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Lumivar Co wants to test that recorded sales really happened (occurrence). From which population should the sample be chosen?",
      options: [
        "The file of goods dispatched notes for the year",
        "The customer order file for the year",
        "The sales invoices recorded in the sales ledger",
        "The list of customers who paid after the year end"
      ],
      answer: 2,
      wrong: { 0: "Tracing from dispatch notes to the records tests completeness, not occurrence.", 1: "Orders may never have led to sales; starting from them tests the other direction.", 3: "After-date receipts cover only some customers and test the year-end balance." },
      why: "To test occurrence the auditor starts from what is recorded, here the sales invoices in the ledger, and vouches back to dispatch notes and orders. The direction of the test sets the population.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-15", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following statements about sampling risk is correct?",
      options: [
        "It is removed when the sample is chosen at random",
        "It applies to tests of details but not to tests of controls",
        "Only testing every item removes it",
        "It is the risk that the auditor uses an unsuitable procedure"
      ],
      answer: 2,
      wrong: { 0: "Random selection makes the sample fair, but a fair sample can still be unrepresentative by chance.", 1: "Sampling risk arises in both kinds of test.", 3: "Using an unsuitable procedure is non-sampling risk." },
      why: "Sampling risk exists because only part of the population is examined. Any sample, however chosen, may differ from the population; only testing all items removes that risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-01", o: "d3b", type: "mc", marks: 2, diff: 1,
      stem: "Which pair of features must a sampling approach have to count as statistical sampling?",
      options: [
        "A large sample and monetary unit selection",
        "Random selection and haphazard evaluation",
        "Judgemental selection and probability evaluation",
        "Random selection and probability evaluation"
      ],
      answer: 3,
      wrong: { 0: "Size and method alone do not make it statistical; evaluation must use probability theory.", 1: "Evaluation must use probability theory; 'haphazard' is a selection method and not statistical.", 2: "Selection must be random; judgemental selection makes the approach non-statistical." },
      why: "Statistical sampling requires random selection of the sample items and the use of probability theory to evaluate the results, including measuring sampling risk. An approach lacking either is non-statistical.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-02", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Morrant Co chose 50 purchase invoices with a random number generator, then concluded on the population by judging whether the three errors found looked significant. What kind of sampling is this?",
      options: [
        "Statistical, because the items were chosen at random",
        "Non-statistical, as probability was not used to evaluate",
        "Statistical, because the sample size was well over 30",
        "Not sampling at all, because judgement was used"
      ],
      answer: 1,
      wrong: { 0: "Random selection is only half the test; the evaluation must also use probability theory.", 2: "There is no size at which a sample becomes statistical.", 3: "It is still sampling: every invoice had a chance of selection and the auditor concludes on the population." },
      why: "Both conditions are needed for statistical sampling. Here the evaluation rested on judgement, not probability theory, so sampling risk was not measured and the approach is non-statistical.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-03", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "For a test of details, does each change increase or decrease the sample size needed?",
      rows: [
        "A higher assessed risk of material misstatement",
        "A higher tolerable misstatement",
        "A larger expected misstatement",
        "More evidence from substantive analytical procedures on the same assertion"
      ],
      cols: ["Increase", "Decrease"],
      answer: [0, 1, 0, 1],
      why: "More risk and more expected error need more items. Accepting a larger tolerable misstatement needs less precision, and other evidence on the same assertion reduces what the sample must provide, so both reduce it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-04", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "For a test of controls, does each change increase or decrease the sample size needed?",
      rows: [
        "The auditor plans to rely more on the control",
        "The tolerable rate of deviation is raised",
        "The expected rate of deviation rises",
        "The auditor wants a higher level of assurance from the test"
      ],
      cols: ["Increase", "Decrease"],
      answer: [0, 1, 0, 0],
      why: "More planned reliance, more expected deviations and more assurance wanted all need a larger sample. A higher tolerable rate allows more deviations before the control fails, so fewer items are needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-05", o: "d3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are advantages of statistical sampling over non-statistical sampling?",
      options: [
        "Sampling risk can be measured and stated",
        "No training or software is needed",
        "Sample sizes are objective and easier to defend",
        "It always needs smaller samples",
        "It removes the need to investigate errors found"
      ],
      answer: [0, 2],
      wrong: { 1: "Statistical sampling usually needs training and software; that is a drawback.", 3: "Samples are not necessarily smaller; they are set by the chosen confidence and precision.", 4: "Every error found must still be investigated for its nature and cause." },
      why: "Using probability theory, the auditor can quantify sampling risk and state a confidence level, and the sample size follows from objective inputs, so the work can be defended on review.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-06", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Orlavy Co's sales ledger has grown from 2,000 to 20,000 balances, all small and alike. Assuming the risk and tolerable misstatement are unchanged, how will the sample size be affected?",
      options: [
        "It will need to rise about tenfold",
        "It will need to fall, as each balance is smaller",
        "It will be about the same",
        "It must be replaced by 100% testing"
      ],
      answer: 2,
      wrong: { 0: "Sample size does not rise in proportion to the population.", 1: "Smaller balances do not of themselves reduce the sample needed for the same assurance.", 3: "A large population of small, alike balances is where sampling is most efficient." },
      why: "For large populations, the number of items has very little effect on the sample size needed for a given level of assurance. Size matters mainly when the population is small.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-07", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about stratification.\n1. It divides a population into groups of items with similar characteristics.\n2. It can reduce the total sample size needed.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: less variability in each stratum means fewer items overall.", 1: "Statement 1 is also correct: that is what stratification means.", 3: "Both statements are correct." },
      why: "Stratification splits a population into sub-populations of similar items, often by value. Because each stratum varies less, the auditor can often reach the same assurance with fewer items overall.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-08", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Last year the auditor of Pemberlin Co tested 25 payroll authorisations and did mostly substantive work. This year the auditor plans to rely heavily on the authorisation control to cut substantive testing. What should happen to the test of controls?",
      options: [
        "The sample should be smaller, as the control worked last year",
        "The sample should be larger, as more reliance is placed on it",
        "The sample should stay at 25, for consistency",
        "No test is needed, as reliance was justified last year"
      ],
      answer: 1,
      wrong: { 0: "Past success does not reduce the evidence needed when reliance increases.", 2: "Consistency is no reason to keep a sample that no longer matches the planned reliance.", 3: "If the auditor relies on a control, its operating effectiveness must be tested." },
      why: "The more the auditor intends to rely on a control to reduce substantive work, the more assurance the test of controls must give, so the sample size increases.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-09", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Quintora Co raises the tolerable rate of deviation for a control test from 3% to 6%, with nothing else changed. What is the effect?",
      options: [
        "The sample size increases",
        "The sample size is unchanged",
        "The test becomes statistical",
        "The sample size decreases"
      ],
      answer: 3,
      wrong: { 0: "A higher tolerable rate needs less precision, so it reduces the sample.", 1: "The tolerable rate is a key input to the sample size.", 2: "Whether a test is statistical depends on selection and evaluation, not the tolerable rate." },
      why: "If more deviations can be accepted while still relying on the control, the sample needs less precision, so fewer items are needed. A lower tolerable rate would need more items.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-10", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT lead the auditor to increase the sample size for a test of inventory valuation?",
      options: [
        "Errors were found in inventory pricing last year",
        "Performance materiality has been reduced",
        "A new costing system was introduced this year",
        "The inventory has been divided into strata by value"
      ],
      answer: 3,
      wrong: { 0: "Errors last year raise the expected misstatement, so more items are needed.", 1: "Lower performance materiality lowers tolerable misstatement, needing a larger sample.", 2: "A new system raises the risk of misstatement, needing a larger sample." },
      why: "Stratifying a varied population reduces variability within each group and so can reduce the sample size. More expected error, lower tolerable misstatement and higher risk all increase it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-11", o: "d3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about non-statistical sampling are correct?",
      options: [
        "It is allowed by the ISAs",
        "Its sampling risk cannot be measured",
        "Its results cannot be projected to the population",
        "Haphazard selection cannot be used with it",
        "It needs no sample design at all"
      ],
      answer: [0, 1],
      wrong: { 2: "Misstatements found in any sample, statistical or not, are projected to the population.", 3: "Haphazard selection is acceptable in non-statistical sampling, though not in statistical sampling.", 4: "The auditor must still design the sample: its purpose, population and size." },
      why: "The ISAs allow either approach. Non-statistical sampling uses judgement rather than probability theory, so sampling risk cannot be quantified, but its results are still projected and evaluated.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-12", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Rossaline Co's receivables include 15 balances over $100,000 and 3,000 balances under $5,000. Why might the auditor stratify this population?",
      options: [
        "To avoid testing the large balances",
        "To test each group of similar values efficiently",
        "To make the sample statistical",
        "To remove the need to project errors"
      ],
      answer: 1,
      wrong: { 0: "Stratifying usually means testing large items more heavily, often all of them.", 2: "Stratification does not decide whether sampling is statistical.", 3: "Errors in each sampled stratum are still projected, stratum by stratum." },
      why: "Stratification puts similar items together, so each group can be tested in a way suited to it: perhaps all the large balances and a small sample of the rest, with less variability in each.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-13", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about statistical sampling true or false?",
      rows: [
        "Items are chosen by a random-based method, such as random numbers or a random start",
        "Haphazard selection is acceptable",
        "Results are evaluated using probability theory",
        "Professional judgement plays no part"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Statistical sampling needs random-based selection (random, systematic with a random start, or monetary unit) and probability-based evaluation. Haphazard selection is not random enough, and judgement is still needed, for example in setting tolerable misstatement and deciding how to respond to errors.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-14", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "For Sallowmere Co's payroll costs, the auditor has a proof in total that closely matches the recorded figure, using headcount and pay rates agreed to records. How does this affect the sample of payroll entries to test?",
      options: [
        "It can be smaller, as other evidence covers the assertion",
        "The sample must be larger, as two procedures are being used",
        "The sample must cover every employee, as payroll is sensitive",
        "The proof in total cannot be relied on, so the sample is unchanged"
      ],
      answer: 0,
      wrong: { 1: "Two sources of evidence on one assertion reduce, not increase, what each must give.", 2: "Payroll is not automatically tested 100%; the risk decides the extent.", 3: "A well-built proof in total, using reliable data, is valid substantive evidence." },
      why: "When substantive analytical procedures already give evidence on the same assertion, the sample needs to give less assurance, so the auditor may reduce its size.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-15", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "Trevanna Co had no errors in its receivables last year. This year the credit controller left mid-year and the new one has made several mistakes. How should the auditor change the sample of receivables balances?",
      options: [
        "Reduce it, as no errors were found last year",
        "Keep it the same, as tolerable misstatement is unchanged",
        "Increase it, as more misstatement is now expected",
        "Replace it with a written representation from the new credit controller"
      ],
      answer: 2,
      wrong: { 0: "Last year's clean result is outweighed by this year's known mistakes.", 1: "Tolerable misstatement is only one input; expected misstatement has risen.", 3: "A representation cannot replace testing the balances themselves." },
      why: "A higher expected misstatement, here from the new credit controller's mistakes, means a larger sample is needed to conclude that actual misstatement does not exceed the tolerable amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-01", o: "d3c", type: "mc", marks: 2, diff: 1,
      stem: "The auditor uses a random number generator to choose 40 invoice numbers from a sequence running from 10001 to 14600. Which selection method is this?",
      options: ["Systematic selection", "Haphazard selection", "Random selection", "Block selection"],
      answer: 2,
      wrong: { 0: "Systematic selection takes every nth item after a random start, not numbers from a generator.", 1: "Haphazard selection uses no structured technique; a random number generator is structured.", 3: "Block selection takes a run of consecutive items." },
      why: "Random selection uses random numbers to pick items so that each unit has an equal chance. It needs a population whose items can be numbered, such as a sequence of invoices.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-02", o: "d3c", type: "num", marks: 2, diff: 1,
      stem: "Ulverline Co raised 3,600 sales invoices in the year. The auditor will test 45 of them by systematic selection. What is the sampling interval, in invoices?",
      answer: { value: 80, dp: 0, unit: "invoices" },
      steps: ["Interval = number of units in the population ÷ sample size", "3,600 ÷ 45 = 80 invoices"],
      why: "In systematic selection, the interval is the number of units in the population divided by the sample size. After a random start between 1 and 80, every 80th invoice is selected.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-03", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Using systematic selection with an interval of 60 and a random start at item 23, which item will be the fourth selected?",
      options: ["Item 203", "Item 240", "Item 263", "Item 183"],
      answer: 0,
      wrong: { 1: "240 is four intervals with no random start added.", 2: "263 is the fifth item: 23 + 4 x 60.", 3: "183 is not on the sequence: 183 − 23 = 160, which is not a whole number of intervals." },
      why: "The items are 23, 83, 143 and 203: the start plus 0, 1, 2 and 3 intervals. The fourth item is 23 + 3 x 60 = 203.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-04", o: "d3c", type: "num", marks: 2, diff: 2,
      stem: "Vexmoor Co's trade receivables total $2,750,000. The auditor will select 55 items by monetary unit sampling. What is the sampling interval, to the nearest $?",
      answer: { value: 50000, dp: 0, unit: "$" },
      steps: ["Interval = population value ÷ sample size", "$2,750,000 ÷ 55 = $50,000"],
      why: "In monetary unit sampling each $1 is a unit, so the interval is the population value divided by the sample size. Every $50,000th $ after a random start is selected, and the balance holding it is tested.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-05", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Wrenfold Co uses monetary unit sampling on receivables with an interval of $40,000. Which balance is certain to be selected?",
      options: [
        "A balance of $39,000 from the largest customer by number of orders",
        "A balance of $46,500",
        "A credit balance of $(55,000)",
        "A balance of $0 for a customer who stopped trading"
      ],
      answer: 1,
      wrong: { 0: "A balance below the interval may or may not hold a selected $.", 2: "Credit balances carry no positive $ in the cumulative total, so they need separate testing.", 3: "A nil balance holds no $ and cannot be selected by monetary unit sampling." },
      why: "Any item larger than the sampling interval must contain at least one of the selected $ points, so a $46,500 balance is certain to be chosen when the interval is $40,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-06", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are limitations of monetary unit sampling?",
      options: [
        "Large items have a higher chance of selection",
        "Understated items are unlikely to be selected",
        "It cannot be used with statistical evaluation",
        "Nil and negative balances need separate procedures",
        "It needs the population to be numbered in sequence"
      ],
      answer: [1, 3],
      wrong: { 0: "Weighting towards large items is the method's main strength for testing overstatement.", 2: "Monetary unit sampling is commonly evaluated statistically.", 4: "It uses cumulative values, not a numbered sequence of items." },
      why: "Because selection is weighted by recorded value, items with small recorded values (understated or omitted) are rarely picked, and nil or credit balances hold no positive value to select.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-07", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Yarrowind Co plans to evaluate a sample statistically. Which selection method should NOT be used?",
      options: ["Random selection", "Monetary unit sampling", "Systematic selection", "Haphazard selection"],
      answer: 3,
      wrong: { 0: "Random selection is the classic basis for statistical sampling.", 1: "Monetary unit sampling is a statistical, value-weighted method.", 2: "Systematic selection with a random start can be used statistically if there is no pattern." },
      why: "Haphazard selection has no structured technique, so the probability of each item being chosen is not known. Statistical evaluation needs random-based selection, so haphazard selection is used only in non-statistical sampling.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-08", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Abernick Co tests all purchase invoices posted in the second week of June and uses the result to conclude on purchases for the year. Why is this approach weak?",
      options: [
        "One block of items may not represent the year",
        "The sample is too large to be efficient",
        "Purchase invoices are internal documents of the client",
        "Block selection cannot detect errors"
      ],
      answer: 0,
      wrong: { 1: "Size is not the problem; the issue is how representative the items are.", 2: "Purchase invoices come from suppliers, so they are external documents.", 3: "Errors in the block will be found; the problem is concluding on the other weeks." },
      why: "Block selection takes consecutive items, which usually share the same staff, systems and conditions. One block rarely represents the population, so it is seldom appropriate for audit sampling.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-09", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the selection method it describes.",
      rows: [
        "Every 25th item after a random start",
        "The item containing each 1,000th $ of value",
        "Items picked without a set method, avoiding bias",
        "All entries for the month of March"
      ],
      cols: ["Systematic", "Monetary unit", "Haphazard", "Block"],
      answer: [0, 1, 2, 3],
      why: "Systematic selection uses a fixed interval; monetary unit sampling uses an interval of value; haphazard selection is unstructured but unbiased; block selection takes a run of consecutive items.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-10", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "To pick a haphazard sample of 30 expense claims, an audit assistant at Bexquin Co takes the top three claims from each of the ten files nearest the office door. What is wrong with this?",
      options: [
        "Haphazard selection is not allowed by the ISAs",
        "The sample should have been 100% of the claims",
        "The selection is biased towards easily reached items",
        "Expense claims cannot be sampled"
      ],
      answer: 2,
      wrong: { 0: "Haphazard selection is acceptable in non-statistical sampling.", 1: "Nothing suggests the claims need 100% testing.", 3: "Expense claims are a normal population to sample." },
      why: "Haphazard selection must consciously avoid bias. Taking the first items in the most convenient files is exactly the bias it must avoid: the other claims had little chance of selection.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-11", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "Calderine Co pays casual staff every week, and every fourth week a different, less experienced clerk prepares the payroll. The auditor plans systematic selection of weekly payrolls with an interval of 4. What is the main risk?",
      options: [
        "The interval is too small to be efficient",
        "The sample may fall wholly on, or miss, one clerk's weeks",
        "Systematic selection cannot be used for payroll",
        "The auditor will select too few high-value weeks"
      ],
      answer: 1,
      wrong: { 0: "Efficiency is not the issue; the pattern is.", 2: "Systematic selection is suitable for payroll if no pattern matches the interval.", 3: "Payroll weeks are similar in value; the issue is the pattern of who prepares them." },
      why: "Systematic selection is unreliable when the population has a pattern that matches the interval. Here every fourth week differs, so the sample could be wholly unrepresentative.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-12", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO selection methods give every sampling unit a known chance of selection and so suit statistical sampling?",
      options: ["Random selection", "Block selection", "Haphazard selection", "Monetary unit sampling", "Selecting all items over $10,000"],
      answer: [0, 3],
      wrong: { 1: "Block selection gives items outside the chosen block no chance at all.", 2: "Haphazard selection has no structure, so the chance of each item is unknown.", 4: "This is selecting specific items, not sampling." },
      why: "Random selection gives each item an equal chance; monetary unit sampling gives each $1 an equal chance. Both let probability theory be applied to the results.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-13", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "The auditor of Dremond Co plans the following. Is each one audit sampling?",
      rows: [
        "Testing every additions invoice over $50,000",
        "Testing 40 additions chosen by monetary unit sampling",
        "Testing the three additions the finance director called unusual",
        "Testing 25 disposals chosen at random from the disposals list"
      ],
      cols: ["Yes", "No"],
      answer: [1, 0, 1, 0],
      why: "Monetary unit and random samples give every unit a chance of selection and support a conclusion on the population. Items over a threshold and unusual items are specific selections; the rest must be covered in another way.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-14", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "The main audit risk at Ferrowyn Co is that trade payables are understated. Why is monetary unit sampling of the payables ledger a poor choice here?",
      options: [
        "It cannot be used with a computerised ledger",
        "Payables are always tested 100%",
        "It would select too many small balances",
        "Understated balances are rarely picked"
      ],
      answer: 3,
      wrong: { 0: "Monetary unit sampling works well with computerised listings.", 1: "Payables are usually sampled, not tested in full.", 2: "It favours large balances, not small ones." },
      why: "Monetary unit sampling selects in proportion to recorded value. A balance recorded too low, or not at all, has little or no chance of selection, so the method suits overstatement rather than understatement.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-15", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Which method selects items by dividing the value of the population by the sample size?",
      options: ["Systematic selection", "Monetary unit sampling", "Random selection", "Stratified block selection"],
      answer: 1,
      wrong: { 0: "Systematic selection divides the number of items, not the value, by the sample size.", 2: "Random selection uses random numbers, not an interval.", 3: "Block selection takes consecutive items and uses no interval." },
      why: "Monetary unit sampling sets a value interval: population value ÷ sample size. The item holding each selected $ is tested, so large items are more likely to be chosen.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-01", o: "d3d", type: "mc", marks: 2, diff: 1,
      stem: "The auditor of Garvanly Co finds three misstatements in a sample of purchase invoices. What should the auditor do first?",
      options: [
        "Ask management to correct only those three invoices",
        "Investigate the nature and cause of each misstatement",
        "Treat them as anomalies and leave them out of the work",
        "Increase materiality to cover them"
      ],
      answer: 1,
      wrong: { 0: "Correcting three invoices does not deal with errors likely in the untested items.", 2: "An anomaly needs a high degree of certainty, which only investigation can give.", 3: "Materiality is not raised to absorb errors found." },
      why: "Before projecting or concluding, the auditor investigates the nature and cause of every misstatement: whether it is a system fault, a one-off or a sign of fraud. The cause decides how it affects the population.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-02", o: "d3d", type: "num", marks: 2, diff: 2,
      stem: "Halbrine Co's receivables total $6,000,000. The auditor tested balances worth $250,000 and found overstatements of $5,000, none of them anomalies. Using ratio projection, what is the projected misstatement for the population, to the nearest $?",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: ["Error rate in the sample = $5,000 ÷ $250,000 = 2%", "Projected misstatement = 2% x $6,000,000 = $120,000"],
      why: "Ratio projection applies the proportion of error to value found in the sample to the value of the whole population. The projected misstatement includes the $5,000 actually found.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-03", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Ivorstone Co tested 80 purchase orders for authorisation and found 4 unauthorised. The tolerable rate of deviation is 4%. What should the auditor conclude?",
      options: [
        "The control is effective, as only 4 orders failed",
        "The control is effective, as the rate equals the tolerable rate",
        "The control cannot be relied on as planned",
        "The four deviations should be ignored as anomalies"
      ],
      answer: 2,
      wrong: { 0: "The count alone means nothing; the rate must be compared with the tolerable rate.", 1: "The rate is 4 ÷ 80 = 5%, not 4%.", 3: "Nothing shows the deviations are unrepresentative; four failures suggest a real weakness." },
      why: "The sample deviation rate is 4 ÷ 80 = 5%, which is the projected rate for the population. It exceeds the tolerable 4%, so the auditor cannot rely on the control as planned and must do more substantive work.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-04", o: "d3d", type: "num", marks: 2, diff: 1,
      stem: "In a test of the control that every new supplier is approved, 3 of the 75 suppliers tested had no approval. What is the sample deviation rate, as a percentage?",
      answer: { value: 4, dp: 0, unit: "%" },
      steps: ["Deviation rate = deviations ÷ items tested x 100", "3 ÷ 75 x 100 = 4%"],
      why: "For a test of controls the sample deviation rate is itself the projected deviation rate for the population. It is compared with the tolerable rate of deviation to decide whether the control can be relied on.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-05", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Jessamy Co believes a misstatement found in a sample is an anomaly. What is needed before it can be excluded from the projection?",
      options: [
        "Further evidence giving high certainty it is unrepresentative",
        "The finance director's written statement that it was a one-off",
        "Evidence that the misstatement is below the trivial threshold",
        "Agreement from the client to correct the item"
      ],
      answer: 0,
      wrong: { 1: "A representation alone is not enough; the auditor needs further audit evidence.", 2: "Size does not make an error an anomaly; the question is whether it is representative.", 3: "Correcting the item does not show the rest of the population is free of similar errors." },
      why: "An anomaly is a misstatement shown not to be representative of the population. The auditor needs a high degree of certainty, from additional procedures, that it does not affect the rest of the population.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-06", o: "d3d", type: "mr", marks: 2, diff: 2,
      stem: "The projected misstatement in Kenmarrow Co's inventory sample exceeds tolerable misstatement. Which TWO are appropriate responses?",
      options: [
        "Ask management to investigate and correct the misstatements",
        "Raise tolerable misstatement to the projected amount",
        "Extend the sample or perform alternative procedures",
        "Accept the population, as the sample was random",
        "Exclude the largest error from the projection"
      ],
      answer: [0, 2],
      wrong: { 1: "Tolerable misstatement is not changed to fit the results found.", 3: "Random selection does not make a failed result acceptable.", 4: "An error is excluded only if it is proved to be an anomaly, not because it is large." },
      why: "When the sample does not give a reasonable basis for concluding on the population, the auditor may ask management to investigate and correct the errors, extend testing, or perform alternative procedures, and then reassess.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-07", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "Lindcrest Co's receivables were stratified. All six balances over $200,000 were tested, revealing an actual misstatement of $4,000. The rest of the population is $900,000; a sample worth $100,000 from it held errors of $1,500. What is the total projected misstatement?",
      options: ["$13,500", "$17,500", "$5,500", "$49,500"],
      answer: 1,
      wrong: { 0: "This leaves out the $4,000 actual error in the balances tested 100%.", 2: "This adds the errors found without projecting the sampled stratum.", 3: "This projects both errors over the $900,000, as if the $4,000 came from the sample." },
      why: "Errors in items tested 100% are actual and added as they are ($4,000). The sampled stratum is projected: $1,500 ÷ $100,000 = 1.5%; 1.5% x $900,000 = $13,500. Total = $17,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-08", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about evaluating a sample.\n1. In a test of controls, the deviation rate in the sample is used as the projected rate for the population.\n2. Once a misstatement is proved to be an anomaly, it can be left out of the misstatements recorded and need not be corrected.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an anomaly is still a misstatement and is corrected or recorded.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: no separate projection is needed for a test of controls." },
      why: "For tests of controls the sample deviation rate is the projected rate. An anomaly is left out of the projection only; the misstatement itself is still corrected or included in the misstatements found.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-09", o: "d3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about evaluating sample results true or false?",
      rows: [
        "An error that suggests fraud may change the auditor's assessment of risk",
        "Errors from a system fault are likely to recur in untested items",
        "A projected misstatement just under tolerable misstatement needs no further thought",
        "Each stratum of a stratified sample is projected separately"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Fraud raises the risk assessment; system faults repeat. A projection close to the tolerable amount carries a real risk that the actual error is higher, so the auditor considers more work. Strata are projected separately and added.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-10", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "Testing Mallory Co's expense claims, the auditor finds one claim for a hotel stay on dates the claimant was at the office, with a receipt that appears altered. The claim is only $380. What should the auditor do?",
      options: [
        "Ignore it, as it is far below materiality level",
        "Treat it as an anomaly and exclude it",
        "Correct the claim and close the test as complete",
        "Reassess the risk of fraud across the audit"
      ],
      answer: 3,
      wrong: { 0: "Signs of fraud matter whatever the amount, as they may point to wider dishonesty.", 1: "It cannot be called an anomaly without evidence it is not representative.", 2: "Correcting one claim ignores the possibility of other, similar claims." },
      why: "A misstatement that may be fraud is assessed for its nature, not only its size. The auditor reconsiders the risk of fraud, other claims by the same person and the reliability of management's representations.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-11", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "A test of controls on Nethrevan Co's sales credit checks shows a deviation rate above the tolerable rate. What is the most likely effect on the audit?",
      options: [
        "Less reliance and more substantive work on receivables",
        "No effect, as substantive work was planned anyway at that level",
        "A qualified opinion, because a control has failed",
        "The test of controls is repeated until the rate falls"
      ],
      answer: 0,
      wrong: { 1: "Planned substantive work assumed some reliance; it must now be increased.", 2: "A failed control is not a misstatement; the opinion depends on the evidence obtained afterwards.", 3: "Retesting to get a better answer is not a valid response to a failed test." },
      why: "If the deviation rate exceeds the tolerable rate, the control cannot be relied on as planned. Control risk is raised and the auditor increases substantive procedures, here on the valuation of receivables.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-12", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an appropriate response when sample results do not support the planned conclusion?",
      options: [
        "Performing alternative procedures on the same assertion",
        "Extending the sample size",
        "Choosing a fresh sample and reporting only its results",
        "Asking management to investigate and correct the errors"
      ],
      answer: 2,
      wrong: { 0: "Alternative procedures can give the evidence the sample failed to give.", 1: "Extending the sample can show whether the errors are widespread.", 3: "Management may find and correct the errors, after which the auditor retests." },
      why: "Discarding a sample that shows errors and keeping a cleaner one would bias the evidence. The errors already found must be evaluated; the auditor then extends work, uses other procedures or asks for correction.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-13", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "Orpingdale Co's inventory is $2,400,000. A sample valued at $160,000 held overstatements of $4,800. Tolerable misstatement is $80,000. What is the projected misstatement and the conclusion?",
      options: [
        "$4,800, below tolerable, so accept",
        "$72,000, below tolerable, but close enough to consider more work",
        "$48,000, below tolerable, so accept",
        "$120,000, above tolerable, so the population is misstated"
      ],
      answer: 1,
      wrong: { 0: "The error found must be projected to the whole population.", 2: "This uses the wrong rate; $4,800 ÷ $160,000 is 3%, not 2%.", 3: "This over-projects; 3% of $2,400,000 is $72,000." },
      why: "Error rate = $4,800 ÷ $160,000 = 3%; 3% x $2,400,000 = $72,000. This is below $80,000 but close, so sampling risk that actual error exceeds tolerable is high and further work should be considered.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-14", o: "d3d", type: "match", marks: 2, diff: 3,
      stem: "For each misstatement found at Pellanor Co, how should the auditor treat it when evaluating the sample?",
      rows: [
        "A pricing error in a sampled item, caused by an out-of-date price file",
        "An error in one of the items over $100,000, all of which were tested",
        "An error proved, by further work, to arise from a one-day system outage"
      ],
      cols: ["Project it", "Add it as an actual error", "Exclude it from projection as an anomaly"],
      answer: [0, 1, 2],
      why: "A system-caused error in a sample is projected. Items tested 100% give actual errors with nothing to project. An error proved by further procedures to be unrepresentative is an anomaly and left out of the projection, though still corrected.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-15", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "What happens to the projected misstatement from a sample once the auditor has evaluated it?",
      options: [
        "It is discarded if below tolerable misstatement",
        "It is included with other misstatements to judge the financial statements as a whole",
        "It is reported only in the auditor's report",
        "It is deducted from materiality for the next year"
      ],
      answer: 1,
      wrong: { 0: "Even small projected errors are accumulated, as together they may become material.", 2: "Misstatements are reported to management, not set out in the auditor's report.", 3: "Materiality is set afresh each year from the figures then." },
      why: "Projected and actual misstatements are accumulated on the schedule of misstatements, reported to management and evaluated together to decide whether the financial statements as a whole are materially misstated.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-d3-01", area: "d", o: ["d3a", "d3c", "d3d"],
      scenario: "Corrin & Hale are auditing Brannoch Co, a wholesaler, for the year ended 30 June 20X6. Trade receivables are $4,200,000 across 2,800 customer balances. Eight balances of over $150,000 make up $1,200,000; the audit senior, Ottilie Varga, plans to confirm all eight. The remaining $3,000,000 will be tested by monetary unit sampling with a sample of 60. Tolerable misstatement for receivables is $90,000. Ottilie also tested the control that orders over a customer's credit limit are approved by the credit manager, examining 70 such orders against a tolerable rate of deviation of 5%. Results so far: the eight large balances held one overstatement of $5,000; the sampled items, worth $300,000 in total, held overstatements of $6,000, caused by a pricing error on one product line; and 2 of the 70 orders lacked approval. One of those two was approved by the sales director, who is a friend of the customer's owner, after the credit manager had refused it.",
      items: [
        {
          id: "mtq-d3-01-1", type: "mc", marks: 2, diff: 1,
          stem: "What is the sampling interval for the monetary unit sample?",
          options: ["$70,000", "$50,000", "$37,500", "$1,071"],
          answer: 1,
          wrong: { 0: "This divides the whole $4,200,000 by 60, including the eight balances tested separately.", 2: "This divides $3,000,000 by 80, not by the sample of 60.", 3: "This divides the value by the number of balances; the interval is value ÷ sample size." },
          why: "The sample is drawn from the $3,000,000 left after the eight large balances, so the interval is $3,000,000 ÷ 60 = $50,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the confirmation of the eight large balances are correct?",
          options: [
            "It is selecting specific items, not audit sampling",
            "Its results can be projected to the other 2,792 balances",
            "The $5,000 found is an actual misstatement, not projected",
            "It should have been done by haphazard selection instead",
            "It makes the monetary unit sample statistical"
          ],
          answer: [0, 2],
          wrong: { 1: "Specific items say nothing about the rest; those need the sample.", 3: "Testing all large balances is a sound choice; haphazard selection would be weaker.", 4: "Whether the sample is statistical depends on how it is selected and evaluated." },
          why: "Testing every balance over $150,000 is 100% testing of specific items. Errors found there are actual errors, added in as they are, and give no evidence about the balances left out.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the total projected misstatement in trade receivables, and how does it compare with tolerable misstatement?",
          options: [
            "$11,000, well below tolerable",
            "$84,000, below tolerable but close to it",
            "$65,000, below tolerable",
            "$60,000, below tolerable"
          ],
          answer: 2,
          wrong: { 0: "This adds the errors found without projecting the sampled part.", 1: "This projects the 2% over the whole $4,200,000, including the large balances tested in full.", 3: "This leaves out the $5,000 actual error in the large balances." },
          why: "Sample error rate = $6,000 ÷ $300,000 = 2%, projected over $3,000,000 = $60,000. The $5,000 found in the large balances is added as an actual error: $65,000 in total, below the $90,000 tolerable misstatement.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following conclusions about the credit limit control test correct?",
          rows: [
            "The sample deviation rate is about 2.9%",
            "The deviation rate is below the tolerable rate of 5%",
            "The deviation rate must be projected by ratio to the value of sales",
            "The pricing error shows the credit control has failed"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 1],
          why: "2 ÷ 70 = 2.9%, below the 5% tolerable rate. For a test of controls the sample rate is itself the projected rate, with no value projection. The pricing error concerns invoicing, not credit approval.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-5", type: "mc", marks: 2, diff: 3,
          stem: "How should Ottilie deal with the order approved by the sales director?",
          options: [
            "Treat it as an anomaly, as the director is senior",
            "Ignore it, as the deviation rate is below tolerable",
            "Investigate it as possible override and reassess fraud risk",
            "Ask the credit manager to approve the order now"
          ],
          answer: 2,
          wrong: { 0: "Seniority is no reason to call it unrepresentative; override by a director is a serious matter.", 1: "The nature of a deviation matters as well as the rate: this one suggests override of a control.", 3: "Approving it afterwards does not deal with the risk it shows." },
          why: "Every deviation is investigated for its nature and cause. A director overruling a refused credit limit for a friend suggests management override and a possible fraud risk, so Ottilie reassesses the risks, including the recoverability of that customer's balance.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
