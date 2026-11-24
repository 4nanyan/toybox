// ACCA MA part B3: Summarising and analysing data. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).b3 = {
  lessons: {
    b3a: {
      cap: "Big data",
      tldr: "Big data is huge, fast, varied data of mixed reliability; analytics turns it into value for decisions.",
      icon: "cpu",
      points: [
        { h: "What big data is", t: "Data sets so **large, fast-arriving and varied** that ordinary tools such as a single spreadsheet or a simple database cannot store or analyse them well." },
        { h: "Volume, velocity, variety", t: "**Volume**: the sheer amount. **Velocity**: the speed at which it arrives and must be handled, often in real time. **Variety**: the range of forms, from sales records to video." },
        { h: "Veracity and value", t: "**Veracity**: how far the data can be trusted (accuracy, bias, gaps). **Value**: the benefit the organisation actually gets from it. Data with no use for decisions has no value." },
        { h: "Three types", t: "**Structured**: fixed fields in rows and columns (a sales ledger). **Unstructured**: no set format (video, call recordings, free text). **Semi-structured**: tags or markers but no fixed table (emails, XML, JSON files)." },
        { h: "Where it comes from", t: "Transactions and loyalty cards, websites and apps, social media, sensors on machines and vehicles (the internet of things), GPS and outside data bought in." },
        { h: "Data analytics", t: "Examining data to find patterns and draw conclusions. **Descriptive**: what happened. **Diagnostic**: why. **Predictive**: what will happen. **Prescriptive**: what we should do." },
        { h: "How it is used", t: "Understanding customers, **forecasting demand**, setting prices as demand changes, planning maintenance before breakdowns, finding cost drivers, spotting fraud and improving the supply chain." },
        { h: "The challenges", t: "**Security and privacy** (data protection law), poor-quality data leading to poor decisions, the cost of systems and the need for **skilled analysts**." }
      ],
      visual: {
        kind: "compare", title: "The five Vs of big data",
        cols: ["Means", "Example"],
        rows: [
          { h: "Volume", cells: ["The amount of data", "Millions of card transactions a day"] },
          { h: "Velocity", cells: ["The speed it arrives", "Sensor readings every second"] },
          { h: "Variety", cells: ["The range of forms", "Sales records, emails and video"] },
          { h: "Veracity", cells: ["How far it can be trusted", "Biased or false online reviews"] },
          { h: "Value", cells: ["The benefit it brings", "Better forecasts and pricing"] }
        ]
      },
      terms: [
        { t: "Big data", d: "Data so large, fast and varied that it needs special tools to store and analyse." },
        { t: "Structured data", d: "Data held in fixed fields, such as rows and columns of a database." },
        { t: "Unstructured data", d: "Data with no set format, such as images, video, audio or free text." },
        { t: "Semi-structured data", d: "Data with tags or markers that organise it, but not in a fixed table." },
        { t: "Data analytics", d: "Examining data to find patterns and draw conclusions that support decisions." },
        { t: "Predictive analytics", d: "Using past and current data to estimate what is likely to happen." },
        { t: "Prescriptive analytics", d: "Using data to recommend the best action to take." }
      ],
      traps: [
        { wrong: "Big data just means a lot of data.", right: "Volume is one V; velocity, variety, veracity and value matter too." },
        { wrong: "More data always means better decisions.", right: "Data of poor veracity can mislead; value comes only from data used well." },
        { wrong: "Emails are unstructured.", right: "Emails are usually treated as semi-structured: fixed header fields plus free text." },
        { wrong: "Predictive analytics tells you what to do.", right: "Predictive says what is likely; prescriptive recommends the action." }
      ],
      check: {
        q: "Which characteristic of big data is about the speed at which data arrives?",
        options: ["Volume", "Velocity", "Variety"],
        answer: 1,
        why: "Velocity is speed. Volume is the amount and variety is the range of forms."
      }
    },
    b3b: {
      cap: "Types of data",
      tldr: "Data is categorical (nominal or ordinal) or numerical (discrete or continuous); analysis describes it or infers from it.",
      icon: "layers",
      points: [
        { h: "Categorical data", t: "Also called **qualitative**: values are categories, not quantities. Arithmetic on them makes no sense, even when the categories carry number codes." },
        { h: "Nominal", t: "Categories with **no natural order**: region, payment method, product colour, department. The only sensible average is the **mode**." },
        { h: "Ordinal", t: "Categories with a **natural order** but no measurable gap between them: ratings from poor to excellent, credit grades A to D, small, medium, large." },
        { h: "Numerical data", t: "Also called **quantitative**: values are amounts or counts, so they can be added and averaged." },
        { h: "Discrete", t: "Can take only **separate values**, usually whole numbers found by **counting**: units sold, staff absent, complaints received." },
        { h: "Continuous", t: "Can take **any value within a range**, found by **measuring**: time, weight, length, temperature. Rounding when recording does not make it discrete." },
        { h: "Descriptive analysis", t: "**Summarises the data you have**: tables, charts, averages and spread. It draws no conclusions beyond that data." },
        { h: "Inferential analysis", t: "Uses a **sample** to draw conclusions about the whole **population**, such as estimates and forecasts. It carries a risk of error, so the sample must be representative." }
      ],
      visual: {
        kind: "compare", title: "Classifying data",
        cols: ["Kind", "Example"],
        rows: [
          { h: "Nominal", cells: ["Categories, no order", "Region, payment method"] },
          { h: "Ordinal", cells: ["Categories in order", "Rating: poor, fair, good"] },
          { h: "Discrete", cells: ["Numbers found by counting", "Orders received today"] },
          { h: "Continuous", cells: ["Numbers found by measuring", "Time to deliver an order"] }
        ]
      },
      terms: [
        { t: "Categorical data", d: "Data whose values are categories or labels rather than quantities." },
        { t: "Nominal data", d: "Categorical data with no natural order." },
        { t: "Ordinal data", d: "Categorical data whose categories have a natural order." },
        { t: "Discrete data", d: "Numerical data that can take only separate values, usually counts." },
        { t: "Continuous data", d: "Numerical data that can take any value within a range, usually measurements." },
        { t: "Descriptive analysis", d: "Summarising and presenting the data collected, without generalising beyond it." },
        { t: "Inferential analysis", d: "Drawing conclusions about a population from a sample taken from it." }
      ],
      traps: [
        { wrong: "Product codes are numerical data.", right: "Numbers used as labels are categorical: adding codes means nothing." },
        { wrong: "Time rounded to whole minutes is discrete.", right: "Time is measured, so it is continuous however it is rounded." },
        { wrong: "Ordinal ratings can be averaged like amounts.", right: "The gaps between ratings are not measurable, so the median or mode suits them." },
        { wrong: "A survey summary is always inferential.", right: "Summarising the replies is descriptive; it is inferential only when it generalises to the population." }
      ],
      check: {
        q: "The number of parcels a depot handles each day is which kind of data?",
        options: ["Discrete", "Continuous", "Nominal"],
        answer: 0,
        why: "Parcels are counted in whole numbers, so the data is numerical and discrete."
      }
    },
    b3c: {
      cap: "Averages",
      tldr: "Mean = total / number; median = middle value in order; mode = most frequent. Grouped data uses class midpoints.",
      icon: "chart",
      points: [
        { h: "Arithmetic mean", t: "**x̄ = Σx / n**: add the values and divide by how many there are. It uses every value, but a few **extreme values** pull it up or down." },
        { h: "Median", t: "Put the values **in order**; the median is the one in position **(n + 1) / 2**. With an even number of values it is the mean of the middle two." },
        { h: "Mode", t: "The value that occurs **most often**. In a frequency table it is the value with the highest frequency, not the frequency itself. There may be more than one mode, or none." },
        { h: "Frequency tables", t: "**x̄ = Σfx / Σf**: multiply each value by its frequency, add, then divide by the total frequency (not by the number of rows)." },
        { h: "Grouped data", t: "When data is in classes, use each class **midpoint** as x. The answer is an **estimate**, as the values within a class are not known." },
        { h: "Which to use", t: "Mean for further work and totals (mean x number = total). **Median** when extreme values distort. **Mode** for the most popular item, and the only average for nominal data." }
      ],
      visual: {
        kind: "chart", type: "bar", title: "Shoe sizes sold in a week",
        x: "Size", y: "Pairs sold",
        series: [{ label: "Pairs", points: [["5", 15], ["6", 25], ["7", 20], ["8", 30], ["9", 10]] }],
        note: "The mode is size 8, the tallest bar: the value, not its frequency of 30."
      },
      terms: [
        { t: "Arithmetic mean", d: "The sum of the values divided by the number of values." },
        { t: "Median", d: "The middle value when the data is arranged in order." },
        { t: "Mode", d: "The value that occurs most often." },
        { t: "Frequency", d: "The number of times a value, or a value in a class, occurs." },
        { t: "Class midpoint", d: "The value halfway between a class's lower and upper limits, used as x for grouped data." }
      ],
      example: {
        scenario: "Harlow Cycles sold 9, 11, 12, 15, 15, 16 and 20 bikes on seven days. Separately, 20 repairs took 0-<1 hour (8 repairs), 1-<2 hours (10) and 2-<3 hours (2).",
        steps: [
          "Mean of sales = (9 + 11 + 12 + 15 + 15 + 16 + 20) / 7 = 98 / 7 = 14 bikes.",
          "The values are already in order; median position = (7 + 1) / 2 = 4th, so the median = 15 bikes.",
          "15 occurs twice and every other value once, so the mode = 15 bikes.",
          "Repairs: midpoints are 0.5, 1.5 and 2.5 hours.",
          "Σfx = 8 x 0.5 + 10 x 1.5 + 2 x 2.5 = 4 + 15 + 5 = 24.",
          "Mean repair time = Σfx / Σf = 24 / 20 = 1.2 hours (an estimate)."
        ],
        answer: "Sales: mean 14, median 15, mode 15 bikes. Repairs: mean about 1.2 hours."
      },
      traps: [
        { wrong: "The median is the middle of the list as given.", right: "Sort the values first, then take position (n + 1) / 2." },
        { wrong: "The mode is the highest frequency.", right: "The mode is the value that has the highest frequency." },
        { wrong: "Divide Σfx by the number of classes.", right: "Divide by Σf, the total number of items." },
        { wrong: "The grouped mean is exact.", right: "Midpoints stand in for unknown values, so it is an estimate." }
      ],
      check: {
        q: "What is the median of 3, 8, 5, 10 and 4?",
        options: ["5", "6", "8"],
        answer: 0,
        why: "In order: 3, 4, 5, 8, 10. The middle (3rd) value is 5. The mean is 6."
      }
    },
    b3d: {
      cap: "Measuring spread",
      tldr: "Standard deviation measures spread about the mean; variance is its square; CV = σ / x̄ compares relative spread.",
      icon: "growth",
      points: [
        { h: "Why spread matters", t: "Two sets of data can share a mean but differ widely in how far values stray from it. Spread shows **how consistent** or **how risky** something is." },
        { h: "Standard deviation", t: "**σ = √(Σ(x − x̄)² / n)**: square each deviation from the mean, take the mean of the squares, then the **square root**. Same units as the data. The formulae sheet's **population** formula divides by **n**, not n − 1." },
        { h: "Variance", t: "**Variance = σ²**, the mean of the squared deviations, before the square root. Its units are squared, so it is harder to read than σ." },
        { h: "Grouped data", t: "**σ = √(Σfx² / Σf − (Σfx / Σf)²)**, using class midpoints as x. Remember to **subtract the mean squared** before taking the root." },
        { h: "Coefficient of variation", t: "**CV = σ / x̄**, often shown as a %. It measures spread **relative to the mean**, so it compares data sets with different means or units." },
        { h: "Reading the results", t: "A larger σ means values are more spread out. Compare risk between options of different size with the **CV**, not σ alone. Every value equal means σ = 0." },
        { h: "Changing the data", t: "Adding the same amount to every value moves the mean but leaves σ unchanged. Multiplying every value by k multiplies σ by k and the variance by k²." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Same mean, different spread",
        x: "Week", y: "Sales (units)",
        series: [
          { label: "Shop A", points: [[1, 98], [2, 102], [3, 99], [4, 101], [5, 100], [6, 100]] },
          { label: "Shop B", points: [[1, 80], [2, 125], [3, 90], [4, 115], [5, 70], [6, 120]] }
        ],
        note: "Both shops average 100 units a week; Shop B's sales have a much larger standard deviation."
      },
      terms: [
        { t: "Deviation", d: "How far a value lies from the mean: x − x̄." },
        { t: "Standard deviation (σ)", d: "The square root of the mean of the squared deviations from the mean." },
        { t: "Variance", d: "The square of the standard deviation." },
        { t: "Coefficient of variation", d: "The standard deviation divided by the mean, showing spread relative to the mean." }
      ],
      example: {
        scenario: "Over five days Linden Bakery sold 4, 6, 8, 10 and 12 wedding cakes. Find the variance, the standard deviation and the coefficient of variation.",
        steps: [
          "Mean = (4 + 6 + 8 + 10 + 12) / 5 = 40 / 5 = 8.",
          "Deviations x − x̄: −4, −2, 0, 2, 4.",
          "Squared deviations: 16, 4, 0, 4, 16; total = 40.",
          "Variance = 40 / 5 = 8.",
          "Standard deviation = √8 = 2.83 cakes (to 2 decimal places).",
          "CV = 2.83 / 8 = 0.354, or 35.4%."
        ],
        answer: "Variance 8, standard deviation 2.83 cakes, coefficient of variation 35.4%."
      },
      traps: [
        { wrong: "Stop at the mean of the squared deviations.", right: "That is the variance; take its square root for σ." },
        { wrong: "Divide the squared deviations by n − 1.", right: "The MA formula sheet divides by n." },
        { wrong: "The larger σ always means more risk.", right: "When means differ, compare the CV, which scales σ by the mean." },
        { wrong: "Grouped σ is √(Σfx² / Σf).", right: "Subtract the mean squared inside the root: √(Σfx² / Σf − x̄²)." }
      ],
      check: {
        q: "A data set has a mean of 50 and a standard deviation of 5. What is its coefficient of variation?",
        options: ["10%", "25%", "250%"],
        answer: 0,
        why: "CV = σ / x̄ = 5 / 50 = 0.10, or 10%. 25 is the variance."
      }
    },
    b3e: {
      cap: "Expected values",
      tldr: "EV = Σpx: each outcome times its probability, added up; a risk-neutral decision maker picks the best EV.",
      icon: "target",
      points: [
        { h: "Probability", t: "A number from **0** (impossible) to **1** (certain). The probabilities of all the possible outcomes **add up to 1**. They come from past data or from judgement." },
        { h: "Expected value", t: "**EV = Σpx**: multiply each outcome x by its probability p and add the results. It is a **weighted average** of the outcomes." },
        { h: "Payoff tables", t: "A table with the **options** down one side and the possible **states** (such as low, medium or high demand) across, each cell the profit that results. Work out an EV for each option." },
        { h: "Choosing by EV", t: "Choose the option with the **highest EV of profit** or the **lowest EV of cost**. This suits a **risk-neutral** decision maker." },
        { h: "A long-run average", t: "EV is what you would get **on average** if the decision were repeated many times. It suits repeated decisions; in a **one-off** decision the EV may not be a possible outcome at all." },
        { h: "Limitations", t: "Probabilities are often **estimates**; EV **ignores attitude to risk** and the spread of outcomes, so two options with the same EV can carry very different risk." }
      ],
      visual: {
        kind: "flow", title: "Deciding with expected values",
        steps: [
          { h: "List the outcomes", t: "Each possible result of each option" },
          { h: "Assign probabilities", t: "From past data or judgement; they total 1" },
          { h: "Multiply", t: "Outcome x probability for each" },
          { h: "Add", t: "EV = Σpx for each option" },
          { h: "Choose", t: "Highest EV of profit, or lowest EV of cost" }
        ]
      },
      terms: [
        { t: "Probability", d: "The likelihood of an outcome, from 0 (impossible) to 1 (certain)." },
        { t: "Expected value", d: "The probability-weighted average of all possible outcomes, Σpx." },
        { t: "Payoff table", d: "A table showing the result of each option under each possible state." },
        { t: "Risk-neutral", d: "Choosing on the expected value alone, without regard to spread or risk." }
      ],
      example: {
        scenario: "Moss Events can hire a small or a large marquee for a festival. Profit ($) depends on the weather: dry (probability 0.6) or wet (0.4). Small: $8,000 dry, $5,000 wet. Large: $14,000 dry, $1,000 wet.",
        steps: [
          "Check the probabilities: 0.6 + 0.4 = 1.",
          "EV small = 0.6 x 8,000 + 0.4 x 5,000 = 4,800 + 2,000 = $6,800.",
          "EV large = 0.6 x 14,000 + 0.4 x 1,000 = 8,400 + 400 = $8,800.",
          "The large marquee has the higher EV, by $8,800 − $6,800 = $2,000.",
          "But in a wet year it makes only $1,000: a risk-averse organiser might still choose the small one."
        ],
        answer: "On expected values, hire the large marquee (EV $8,800)."
      },
      traps: [
        { wrong: "Take a simple average of the outcomes.", right: "Weight each outcome by its probability." },
        { wrong: "The EV is the outcome to expect this time.", right: "It is a long-run average and may not be a possible outcome." },
        { wrong: "Highest EV is always the right choice.", right: "It ignores risk; it suits a risk-neutral decision maker and repeated decisions." },
        { wrong: "A missing probability can be ignored.", right: "Probabilities total 1, so the missing one is 1 minus the others." }
      ],
      check: {
        q: "A sale earns $100 with probability 0.3 and $0 otherwise. What is its expected value?",
        options: ["$30", "$50", "$70"],
        answer: 0,
        why: "EV = 0.3 x $100 + 0.7 x $0 = $30."
      }
    },
    b3f: {
      cap: "Normal distribution",
      tldr: "A symmetrical bell curve set by its mean and σ; z = (x − μ) / σ and the table give the area between the mean and z.",
      icon: "chart",
      points: [
        { h: "The bell curve", t: "**Symmetrical** about the mean, so **mean = median = mode** and half the values lie each side. The tails approach the axis but never touch it." },
        { h: "Area is probability", t: "The **total area under the curve is 1** (100%). The area between two values is the probability of a value falling between them." },
        { h: "Set by μ and σ", t: "The **mean** fixes where the peak sits; the **standard deviation** fixes how wide and flat the curve is. A larger σ gives a lower, wider curve." },
        { h: "Rules of thumb", t: "About **68%** of values lie within 1σ of the mean, about **95%** within 2σ and about **99.7%** within 3σ." },
        { h: "z-scores", t: "**z = (x − μ) / σ**: how many standard deviations x lies from the mean. Work z to **2 decimal places** to read the table. A negative z is below the mean: read the table with the positive value." },
        { h: "Reading the table", t: "The table gives the **area between the mean and z**. For a tail beyond z, take it from **0.5**. For all values below a point above the mean, **add 0.5**." },
        { h: "Two values", t: "**Opposite sides** of the mean: add the two table areas. **Same side**: subtract the smaller area from the larger." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Normal curve: mean 500 g, σ 10 g",
        x: "Weight (g)", y: "Height of curve",
        series: [{ label: "Normal curve", points: [[470, 0.004], [475, 0.018], [480, 0.054], [485, 0.13], [490, 0.242], [495, 0.352], [500, 0.399], [505, 0.352], [510, 0.242], [515, 0.13], [520, 0.054], [525, 0.018], [530, 0.004]] }],
        note: "Symmetrical about 500 g; almost all values lie between 470 g and 530 g (3σ either side)."
      },
      terms: [
        { t: "Normal distribution", d: "A symmetrical, bell-shaped distribution fully described by its mean and standard deviation." },
        { t: "z-score", d: "The number of standard deviations a value lies from the mean: (x − μ) / σ." },
        { t: "Normal distribution table", d: "A table of the area under the curve between the mean and a point z standard deviations from it." },
        { t: "Tail", d: "The area beyond a value, at either end of the curve." }
      ],
      example: {
        scenario: "Bags packed by Fenwick Foods weigh on average 500 g, with a standard deviation of 10 g, normally distributed. What proportion weigh more than 515 g?",
        steps: [
          "z = (515 − 500) / 10 = 1.50.",
          "Table at z = 1.50: 0.4332, the area between 500 g and 515 g.",
          "The area above the mean is 0.5.",
          "Area above 515 g = 0.5 − 0.4332 = 0.0668."
        ],
        answer: "6.68% of bags weigh more than 515 g."
      },
      traps: [
        { wrong: "The table value is the answer.", right: "It is only the area between the mean and z; add to or take from 0.5 as needed." },
        { wrong: "A negative z needs its own table.", right: "The curve is symmetrical: read the table with the positive z." },
        { wrong: "Always subtract two table areas.", right: "Add them when the values lie on opposite sides of the mean." },
        { wrong: "About 95% lie within one σ.", right: "About 68% lie within 1σ; about 95% within 2σ." }
      ],
      check: {
        q: "What proportion of a normal distribution lies above its mean?",
        options: ["0.5", "0.68", "1"],
        answer: 0,
        why: "The curve is symmetrical, so half of the total area of 1 lies above the mean."
      }
    }
  },
  questions: [
    // b3a: big data and data analytics
    {
      id: "b3a-01", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Tallis Logistics is reviewing the data it collects. Match each description to the characteristic of big data it shows most clearly.",
      rows: [
        "Tracking devices on 4,000 lorries send their position every five seconds",
        "The data includes delivery notes, driver emails and dashboard camera video",
        "Several years of records now fill many terabytes of storage",
        "Some customer ratings posted online are fake or left by mistake"
      ],
      cols: ["Volume", "Velocity", "Variety", "Veracity"],
      answer: [1, 2, 0, 3],
      why: "Velocity is the speed data arrives, variety the range of forms, volume the sheer amount, and veracity how far the data can be trusted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-02", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Classify each kind of data held by Brindle Insurance as structured, semi-structured or unstructured.",
      rows: [
        "A policy database with a fixed field for each item",
        "Recordings of customer phone calls",
        "Emails, with sender, date and subject fields and a free-text message"
      ],
      cols: ["Structured", "Semi-structured", "Unstructured"],
      answer: [0, 2, 1],
      why: "Fixed fields in a database are structured; audio has no set format, so it is unstructured; emails have tagged header fields around free text, so they are semi-structured.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-03", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Which characteristic of big data refers to the benefit an organisation actually gains from the data it holds?",
      options: ["Value", "Volume", "Veracity", "Variety"],
      answer: 0,
      wrong: { 1: "Volume is the amount of data, not the benefit from it.", 2: "Veracity is how far the data can be trusted.", 3: "Variety is the range of forms the data takes." },
      why: "Value is the usefulness of the data to the organisation: data that supports no decision has no value, however much of it there is.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-04", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Larkspur Retail holds the data below. Which TWO are examples of unstructured data?",
      options: [
        "Video from cameras over the shop tills",
        "A table of product codes and prices",
        "Customer reviews written as free text",
        "An inventory database with a field per item",
        "A JSON file of orders with labelled fields"
      ],
      answer: [0, 2],
      wrong: { 1: "A table with fixed columns is structured data.", 3: "A database with fixed fields is structured data.", 4: "Labelled fields with no fixed table make a JSON file semi-structured." },
      why: "Video and free text have no set format or fields, so they are unstructured; they need special tools to analyse.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-05", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Priya, an analyst at Greenway Supermarkets, uses five years of loyalty card data to estimate which customers are likely to buy a new range of ready meals next month. Which type of data analytics is Priya using?",
      options: ["Descriptive", "Diagnostic", "Prescriptive", "Predictive"],
      answer: 3,
      wrong: { 0: "Descriptive analytics reports what has already happened.", 1: "Diagnostic analytics explains why something happened.", 2: "Prescriptive analytics recommends an action; Priya is estimating what is likely to happen." },
      why: "Predictive analytics uses past and current data to estimate what is likely to happen, here which customers will buy.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-06", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Match each question asked by the managers of Corbel Hotels to the type of data analytics that answers it.",
      rows: [
        "How many rooms were booked each night last month?",
        "Why did bookings fall in March?",
        "How many rooms are likely to be booked next summer?",
        "What room rate should we set each night to maximise profit?"
      ],
      cols: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
      answer: [0, 1, 2, 3],
      why: "Descriptive says what happened, diagnostic why it happened, predictive what is likely to happen, and prescriptive what action to take.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-07", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are problems an organisation may face when it starts to use big data?",
      options: [
        "Keeping personal data secure and within data protection law",
        "Big data removes the need for skilled analysts",
        "Data of poor quality leading to wrong decisions",
        "Big data can be used only by large retailers",
        "Forecasts made from big data are always accurate"
      ],
      answer: [0, 2],
      wrong: { 1: "Big data needs more skilled analysts, not fewer: a cost and a challenge.", 3: "Organisations of many kinds and sizes use big data.", 4: "Forecasts still carry uncertainty, especially when veracity is poor." },
      why: "Security and privacy are major risks of holding large amounts of personal data, and data of poor veracity can lead managers to wrong conclusions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-08", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about big data.\n1. Big data is defined by the size of the data set alone.\n2. Readings from sensors fitted to machines are a source of big data.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: volume is only one characteristic; velocity, variety, veracity and value also matter.", 2: "Statement 1 is false: size alone does not define big data.", 3: "Statement 2 is true: machine sensors (the internet of things) produce large, fast streams of data." },
      why: "Big data is described by five characteristics, not size alone; sensors streaming readings are a classic source of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-09", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "________ refers to how far big data can be trusted to be accurate and free of bias. Which word correctly completes this sentence?",
      options: ["Velocity", "Volume", "Veracity", "Value"],
      answer: 2,
      wrong: { 0: "Velocity is the speed at which data arrives.", 1: "Volume is the amount of data.", 3: "Value is the benefit gained from the data." },
      why: "Veracity is the truthfulness or reliability of the data: data from social media, for example, may be inaccurate or biased.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-10", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the five Vs used to describe big data?",
      options: ["Velocity", "Visibility", "Volume", "Value"],
      answer: 1,
      wrong: { 0: "Velocity, the speed data arrives, is one of the five Vs.", 2: "Volume, the amount of data, is one of the five Vs.", 3: "Value, the benefit the data brings, is one of the five Vs." },
      why: "The five Vs are volume, velocity, variety, veracity and value. Visibility is not one of them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-11", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Skyline Air changes the price of seats on each flight several times a day, using live data on bookings, searches on its website and competitors' fares. This is an example of using big data for:",
      options: ["Setting prices as demand changes", "Valuing inventory", "Preparing financial statements", "Calculating depreciation"],
      answer: 0,
      wrong: { 1: "Inventory valuation uses cost records, not live demand data.", 2: "Financial statements report past results; they do not set prices.", 3: "Depreciation spreads an asset's cost; it does not use demand data." },
      why: "Live data on demand and competitors lets the airline adjust prices quickly (dynamic pricing), one of the main uses of big data.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-12", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about big data and data analytics true or false?",
      rows: [
        "Data analytics is examining data to find patterns and draw conclusions",
        "Big data can usually be stored and analysed fully in one ordinary spreadsheet",
        "Big data may include data from outside the organisation"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0],
      why: "Analytics is the examination of data for patterns and conclusions. Big data is too large and varied for ordinary tools, and much of it, such as social media, comes from outside.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-13", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Olu runs the factory at Kerran Plastics. He fits sensors to the moulding machines that send readings on heat and vibration, so that engineers can repair parts before they fail. What is the main benefit to Kerran?",
      options: ["Lower data storage costs", "No further need for maintenance staff", "Fewer costly breakdowns and lost output", "More accurate financial statements"],
      answer: 2,
      wrong: { 0: "Storing sensor readings adds to storage costs.", 1: "Engineers are still needed; the data tells them when to act.", 3: "The data is for running the machines, not for financial reporting." },
      why: "Using sensor data to predict failures lets maintenance be planned, cutting the cost of breakdowns and lost production.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-14", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes semi-structured data?",
      options: [
        "Data held in fixed rows and columns",
        "Data with tags or markers but no fixed table",
        "Data with no organisation at all, such as video",
        "Data that is only partly accurate"
      ],
      answer: 1,
      wrong: { 0: "Fixed rows and columns describe structured data.", 2: "Data with no set format is unstructured.", 3: "Accuracy is a matter of veracity, not of the type of data." },
      why: "Semi-structured data, such as emails, XML or JSON files, has tags or markers that organise it but does not fit a fixed table.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-15", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are ways the management accountant of a large retailer could use big data and data analytics?",
      options: [
        "Forecasting demand using weather, events and past sales together",
        "Removing the need to prepare a budget",
        "Finding what really drives the cost of each activity",
        "Guaranteeing that sales forecasts will be met",
        "Removing the need for internal controls over data"
      ],
      answer: [0, 2],
      wrong: { 1: "Big data improves the information for budgets; it does not replace planning.", 3: "Forecasts become better informed but are never guaranteed.", 4: "Large data sets need stronger controls, not none." },
      why: "Big data lets forecasts draw on many more variables, and detailed operational data helps identify cost drivers more precisely.",
      rev: ['solve', 'fact']
    },
    // b3b: types of data, descriptive and inferential analysis
    {
      id: "b3b-01", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "Hollin Telecom records the data below for its call centre. Classify each item.",
      rows: [
        "Number of complaints received each day",
        "Time taken to answer each call",
        "Region the caller lives in",
        "Caller's rating of the service: poor, fair, good or excellent"
      ],
      cols: ["Nominal", "Ordinal", "Discrete", "Continuous"],
      answer: [2, 3, 0, 1],
      why: "Complaints are counted (discrete); time is measured (continuous); regions are categories with no order (nominal); ratings are categories in a natural order (ordinal).",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-02", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Ashby Mills records the weight of each bag of flour leaving its packing line. What kind of data is this?",
      options: ["Categorical, nominal", "Categorical, ordinal", "Numerical, discrete", "Numerical, continuous"],
      answer: 3,
      wrong: { 0: "Weight is an amount, not a category label.", 1: "Weight is an amount, not an ordered category.", 2: "Weight is measured and can take any value in a range, so it is not discrete." },
      why: "Weight is found by measuring and can take any value within a range, so it is continuous numerical data.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-03", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "A bank gives each business customer a credit grade of A, B, C or D, where A is the lowest risk. What kind of data are these grades?",
      options: ["Nominal", "Ordinal", "Discrete", "Continuous"],
      answer: 1,
      wrong: { 0: "The grades have a natural order from lowest to highest risk, so they are not nominal.", 2: "The grades are categories, not counts.", 3: "The grades are categories, not measurements." },
      why: "The grades are categories with a natural order, but the gaps between them cannot be measured: ordinal data.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-04", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "A café records how each customer pays: cash, card or mobile phone. What kind of data is this?",
      options: ["Ordinal", "Discrete", "Nominal", "Continuous"],
      answer: 2,
      wrong: { 0: "Payment methods have no natural order.", 1: "The methods are labels, not counts.", 3: "The methods are labels, not measurements." },
      why: "Payment method is a category with no natural order, so it is nominal (categorical) data.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-05", o: "b3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are discrete data?",
      options: [
        "The time taken to deliver an order",
        "The number of units sold in a day",
        "The temperature of a cold store",
        "The number of staff absent on a shift",
        "The length of cable used on a job"
      ],
      answer: [1, 3],
      wrong: { 0: "Time is measured and can take any value: continuous.", 2: "Temperature is measured on a continuous scale.", 4: "Length is measured and can take any value: continuous." },
      why: "Units sold and staff absent are counted in whole numbers, so they can take only separate values: discrete data.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-06", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Kofi surveys 200 of Pellow Gyms' 10,000 members and, from their answers, estimates the proportion of all members who would pay for a new swimming pool. Which kind of analysis is Kofi carrying out?",
      options: ["Descriptive", "Prescriptive", "Diagnostic", "Inferential"],
      answer: 3,
      wrong: { 0: "Descriptive analysis would only summarise the 200 replies, not estimate for all members.", 1: "Prescriptive analytics recommends an action; Kofi is estimating a proportion.", 2: "Diagnostic analytics explains why something happened." },
      why: "Kofi draws a conclusion about the whole population of members from a sample: inferential analysis.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-07", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Sana calculates the mean monthly sales of every branch of Rowe Stationers for last year and shows them in a bar chart. Which kind of analysis is this?",
      options: ["Descriptive", "Inferential", "Predictive", "Sampling"],
      answer: 0,
      wrong: { 1: "Sana draws no conclusion beyond the data she has: all branches, last year.", 2: "Nothing is forecast; the figures are past results.", 3: "Sana uses every branch, not a sample." },
      why: "Summarising the data collected with averages and charts, without generalising beyond it, is descriptive analysis.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-08", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "Is each piece of work at Dunmore Foods descriptive or inferential analysis?",
      rows: [
        "A pie chart of this year's sales by region",
        "Estimating the defect rate of all output from a sample of 50 items",
        "The mean delivery time of all orders last month",
        "Concluding from tests on 100 batteries how long all batteries made will last"
      ],
      cols: ["Descriptive", "Inferential"],
      answer: [0, 1, 0, 1],
      why: "Charts and averages of the data held describe it; estimating for all output from a sample is inferential.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-09", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Data in categories that have a natural order, but where the gaps between the categories cannot be measured, is ________ data. Which word correctly completes this sentence?",
      options: ["nominal", "discrete", "continuous", "ordinal"],
      answer: 3,
      wrong: { 0: "Nominal categories have no natural order.", 1: "Discrete data is numerical counts, not categories.", 2: "Continuous data is numerical measurement, not categories." },
      why: "Ordinal data is categorical with a natural order, such as ratings from poor to excellent.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-10", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Continuous data can take any value within a range.\n2. Product codes made of numbers, such as 4471, are numerical data.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: codes are labels, so they are categorical; statement 1 is true.", 2: "Statement 2 is false: adding or averaging product codes means nothing.", 3: "Statement 1 is true: measurements such as time can take any value in a range." },
      why: "Continuous data comes from measuring and can take any value in a range. Numbers used only as labels are categorical data.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-11", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT categorical data?",
      options: ["A customer's home region", "The colour of a product", "The number of faults on an item", "A rating of good, fair or poor"],
      answer: 2,
      wrong: { 0: "Region is a category with no order: nominal.", 1: "Colour is a category with no order: nominal.", 3: "Ratings are ordered categories: ordinal." },
      why: "The number of faults is a count, so it is numerical (discrete) data, not categorical.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-12", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about types of data and analysis true or false?",
      rows: [
        "Ordinal data can be placed in order",
        "The mean of nominal data is a useful summary",
        "Discrete data can take only separate values",
        "Inferential conclusions are reliable only if the sample is representative"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Ordinal categories have an order; nominal data has no amounts to average, so only the mode suits it; discrete data takes separate values; a biased sample gives misleading inferences.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-13", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Fairway Motors records the colour of every car it sells. Which average can sensibly summarise this data?",
      options: ["Mean", "Mode", "Median", "Standard deviation"],
      answer: 1,
      wrong: { 0: "Colours cannot be added, so they have no mean.", 2: "Colours have no natural order, so they have no middle value.", 3: "Standard deviation measures spread, not an average, and needs numbers." },
      why: "Colour is nominal data: the only meaningful average is the mode, the most common colour.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-14", o: "b3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements correctly describe inferential analysis?",
      options: [
        "It describes only the data that was collected",
        "It draws conclusions about a population from a sample",
        "It needs data on every member of the population",
        "Its conclusions may be wrong because of chance in sampling",
        "It cannot be used with numerical data"
      ],
      answer: [1, 3],
      wrong: { 0: "Describing only the data collected is descriptive analysis.", 2: "Inferential analysis works from a sample; a full census is not needed.", 4: "Inferential methods are widely used with numerical data." },
      why: "Inferential analysis generalises from a sample to the population, so there is always some risk that the sample does not reflect the whole.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-15", o: "b3b", type: "mc", marks: 2, diff: 3,
      stem: "Mei uses a stopwatch to time how long it takes to serve each customer at Larch Bank. What kind of data is she recording?",
      options: ["Discrete", "Ordinal", "Nominal", "Continuous"],
      answer: 3,
      wrong: { 0: "Discrete data is counted; serving time is measured and can take any value in a range.", 1: "Serving times are amounts, not ordered categories.", 2: "Serving times are amounts, not labels." },
      why: "Time is found by measuring and can take any value within a range, so serving times are continuous numerical data.",
      rev: ['solve', 'fact']
    },
    // b3c: mean, median and mode
    {
      id: "b3c-01", o: "b3c", type: "num", marks: 2, diff: 1,
      stem: "Quarry Lane Garden Centre made the following number of deliveries on eight days. What is the arithmetic mean number of deliveries a day, as a whole number?",
      table: { caption: "Deliveries a day", head: ["Day", "Deliveries"], rows: [["Day 1", 14], ["Day 2", 9], ["Day 3", 17], ["Day 4", 12], ["Day 5", 20], ["Day 6", 11], ["Day 7", 15], ["Day 8", 22]] },
      answer: { value: 15, dp: 0, unit: "deliveries" },
      steps: ["Σx = 14 + 9 + 17 + 12 + 20 + 11 + 15 + 22 = 120.", "n = 8.", "Mean = 120 / 8 = 15."],
      why: "The arithmetic mean is the sum of the values divided by the number of values: x̄ = Σx / n.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-02", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Over six days a printer at Haddon Press broke down 14, 9, 17, 12, 20 and 11 times. What is the median number of breakdowns a day?",
      options: ["12", "13", "13.83", "14.5"],
      answer: 1,
      wrong: { 0: "12 is the lower of the two middle values; with an even number of values take the mean of both.", 2: "13.83 is the mean (83 / 6), not the median.", 3: "14.5 averages the two middle values of the unsorted list (17 and 12); sort first." },
      why: "In order: 9, 11, 12, 14, 17, 20. With six values the median is the mean of the 3rd and 4th: (12 + 14) / 2 = 13.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-03", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "The table shows the sizes of shoes sold by Brook Footwear last week. What is the modal shoe size?",
      table: { caption: "Shoes sold by size", head: ["Size", "Pairs sold"], rows: [[5, 15], [6, 25], [7, 20], [8, 30], [9, 10]] },
      options: ["6.95", "7", "8", "30"],
      answer: 2,
      wrong: { 0: "6.95 is the mean size (695 / 100), not the mode.", 1: "7 is the median size (the 50th and 51st pairs), not the mode.", 3: "30 is the highest frequency; the mode is the size that has it." },
      why: "The mode is the value that occurs most often. Size 8 sold the most pairs (30), so the modal size is 8.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-04", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "The table shows the value of orders received by Nettle Online last month. Using class midpoints, what is the estimated mean order value, to the nearest $?",
      table: { caption: "Orders by value", head: ["Order value ($)", "Number of orders"], rows: [["0 to under 20", 10], ["20 to under 40", 25], ["40 to under 60", 40], ["60 to under 80", 20], ["80 to under 100", 5]] },
      answer: { value: 47, dp: 0, unit: "$" },
      steps: ["Midpoints x: 10, 30, 50, 70, 90.", "Σfx = 10 x 10 + 25 x 30 + 40 x 50 + 20 x 70 + 5 x 90 = 100 + 750 + 2,000 + 1,400 + 450 = 4,700.", "Σf = 10 + 25 + 40 + 20 + 5 = 100.", "Mean = 4,700 / 100 = $47."],
      why: "For grouped data x̄ = Σfx / Σf, with each class midpoint standing for the values in that class, so the result is an estimate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-05", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Trent Taxis timed 20 journeys. Using class midpoints, what is the estimated mean journey time?",
      table: { caption: "Journey times", head: ["Minutes", "Journeys"], rows: [["10 to under 20", 6], ["20 to under 30", 10], ["30 to under 40", 3], ["40 to under 50", 1]] },
      options: ["19.5 minutes", "24.5 minutes", "30.0 minutes", "122.5 minutes"],
      answer: 1,
      wrong: { 0: "19.5 uses the lower limit of each class instead of its midpoint (390 / 20).", 2: "30.0 is a simple average of the four midpoints, ignoring the frequencies.", 3: "122.5 divides Σfx by the number of classes (4) instead of by Σf (20)." },
      why: "Midpoints 15, 25, 35, 45. Σfx = 90 + 250 + 105 + 45 = 490; Σf = 20; mean = 490 / 20 = 24.5 minutes.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-06", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "Inspectors at Cobalt Electrics counted the faults on 50 kettles. What is the mean number of faults per kettle, to two decimal places?",
      table: { caption: "Faults per kettle", head: ["Faults", "Kettles"], rows: [[0, 12], [1, 20], [2, 10], [3, 6], [4, 2]] },
      answer: { value: 1.32, dp: 2, unit: "faults" },
      steps: ["Σfx = 0 x 12 + 1 x 20 + 2 x 10 + 3 x 6 + 4 x 2 = 0 + 20 + 20 + 18 + 8 = 66.", "Σf = 12 + 20 + 10 + 6 + 2 = 50.", "Mean = 66 / 50 = 1.32."],
      why: "For a frequency table x̄ = Σfx / Σf: weight each value by how often it occurs and divide by the total number of kettles.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-07", o: "b3c", type: "match", marks: 2, diff: 2,
      stem: "Match each need to the average that suits it best.",
      rows: [
        "A clothes shop deciding which dress size to stock most of",
        "A typical house price in a town where a few homes sell for millions",
        "An average wage that, multiplied by the number of staff, gives the total wage bill"
      ],
      cols: ["Mean", "Median", "Mode"],
      answer: [2, 1, 0],
      why: "The mode gives the most popular size; the median is not pulled up by a few extreme prices; only the mean times the number of items gives the total.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-08", o: "b3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements describe the median?",
      options: [
        "It is not distorted by a few extreme values",
        "It uses the size of every value in the data",
        "It is the value that occurs most often",
        "Half the values lie at or below it",
        "Multiplied by the number of values, it gives the total"
      ],
      answer: [0, 3],
      wrong: { 1: "The mean uses every value's size; the median depends only on the middle position.", 2: "The value that occurs most often is the mode.", 4: "Only the mean times n gives the total." },
      why: "The median is the middle value in order, so half the data lies at or below it, and a very large or small value at either end does not move it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-09", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin adds one more week's sales to a list of 30 weekly sales figures that lie close together. The new figure is far larger than any other week's. What happens to the averages?",
      options: [
        "The mean rises by more than the median",
        "The median rises by more than the mean",
        "The mode rises by more than the mean",
        "All three averages rise by the same amount"
      ],
      answer: 0,
      wrong: { 1: "The median moves by at most half a position in the list; the mean takes in the full size of the new value.", 2: "A single new value cannot become the mode unless it repeats an existing value.", 3: "Each average reacts differently: only the mean uses the value's size." },
      why: "The mean includes the size of every value, so one extreme value pulls it up sharply; the median depends only on the middle position.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-10", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "The mean weekly sales of Pippin Bakery over five weeks were $4,200. Sales in four of the weeks were $3,900, $4,500, $4,100 and $4,800. What were the sales in the fifth week, to the nearest $?",
      answer: { value: 3700, dp: 0, unit: "$" },
      steps: ["Total of five weeks = mean x n = 4,200 x 5 = $21,000.", "Four known weeks = 3,900 + 4,500 + 4,100 + 4,800 = $17,300.", "Fifth week = 21,000 − 17,300 = $3,700."],
      why: "Since x̄ = Σx / n, the total is the mean multiplied by n; the missing value is the total less the known values.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-11", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Seven sales staff at Walden Homes sold 46, 52, 38, 61, 44, 57 and 49 policies last quarter. What is the median?",
      options: ["47.5", "61", "49.57", "49"],
      answer: 3,
      wrong: { 0: "47.5 uses position n / 2 = 3.5; the median is at (n + 1) / 2 = 4th.", 1: "61 is the middle (4th) figure of the unsorted list; sort first.", 2: "49.57 is the mean (347 / 7), not the median." },
      why: "In order: 38, 44, 46, 49, 52, 57, 61. The median is at position (7 + 1) / 2 = 4th, which is 49.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-12", o: "b3c", type: "num", marks: 2, diff: 3,
      stem: "The ages of Kerrow Ltd's 48 staff are shown below. Note the class widths differ. Using class midpoints, what is the estimated mean age, to one decimal place?",
      table: { caption: "Staff by age", head: ["Age (years)", "Staff"], rows: [["20 to under 30", 8], ["30 to under 40", 12], ["40 to under 60", 20], ["60 to under 70", 8]] },
      answer: { value: 44.6, dp: 1, unit: "years" },
      steps: ["Midpoints: 25, 35, 50, 65 (the 40 to under 60 class has midpoint 50).", "Σfx = 8 x 25 + 12 x 35 + 20 x 50 + 8 x 65 = 200 + 420 + 1,000 + 520 = 2,140.", "Σf = 8 + 12 + 20 + 8 = 48.", "Mean = 2,140 / 48 = 44.58, or 44.6 years."],
      why: "Each class midpoint is halfway between its limits, whatever the class width; then x̄ = Σfx / Σf.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-13", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "The ________ is the middle value when the data is arranged in order of size. Which word correctly completes this sentence?",
      options: ["mean", "mode", "median", "range"],
      answer: 2,
      wrong: { 0: "The mean is the total divided by the number of values.", 1: "The mode is the value that occurs most often.", 3: "The range is the highest value less the lowest, a measure of spread." },
      why: "The median is the value in the middle position, (n + 1) / 2, once the data is in order.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-14", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The mean of grouped data is an estimate, because class midpoints are used.\n2. A set of data always has exactly one mode.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: data can have two or more modes, or none; statement 1 is true.", 2: "Statement 2 is false: two values can tie as most frequent.", 3: "Statement 1 is true: the exact values within each class are not known." },
      why: "Midpoints stand in for the unknown values in each class, so a grouped mean is an estimate. A data set may have more than one mode, or none.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-15", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a disadvantage of the arithmetic mean?",
      options: [
        "It may not be a value that actually occurs",
        "It is distorted by extreme values",
        "It can mislead when data is skewed",
        "It uses every value in the data"
      ],
      answer: 3,
      wrong: { 0: "This is a disadvantage: a mean of 2.4 children describes no actual family.", 1: "This is a disadvantage: one very large value pulls the mean up.", 2: "This is a disadvantage: in skewed data the mean may not be typical." },
      why: "Using every value is an advantage of the mean: it reflects all the data and can be used in further calculations such as the standard deviation.",
      rev: ['solve', 'fact']
    },
    // b3d: variance, standard deviation and coefficient of variation
    {
      id: "b3d-01", o: "b3d", type: "num", marks: 2, diff: 2,
      stem: "Bramble Tours received 2, 4, 4, 6 and 9 bookings on five days. Taking these five days as the whole population, what is the standard deviation of daily bookings, to two decimal places?",
      answer: { value: 2.37, dp: 2, unit: "bookings" },
      steps: ["Mean = (2 + 4 + 4 + 6 + 9) / 5 = 25 / 5 = 5.", "Deviations: −3, −1, −1, 1, 4.", "Squared: 9, 1, 1, 1, 16; total = 28.", "Variance = 28 / 5 = 5.6.", "σ = √5.6 = 2.366, or 2.37."],
      why: "σ = √(Σ(x − x̄)² / n): square each deviation from the mean, take the mean of the squares, then the square root.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-02", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Weekly output at Ferro Castings over five weeks was 10, 14, 12, 16 and 8 hundred units. Taking these five weeks as the whole population, what is the variance of weekly output (in hundreds of units squared)?",
      options: ["2.83", "8", "10", "40"],
      answer: 1,
      wrong: { 0: "2.83 is the standard deviation (√8), not the variance.", 2: "10 divides the squared deviations by n − 1 (4); the formula sheet divides by n.", 3: "40 is the total of the squared deviations, not yet divided by n." },
      why: "Mean = 60 / 5 = 12. Squared deviations: 4, 4, 0, 16, 16 = 40. Variance = 40 / 5 = 8.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-03", o: "b3d", type: "num", marks: 2, diff: 3,
      stem: "A machine at Glenholm Packaging filled 30, 36, 33, 27 and 39 boxes in five hours. Taking these five hours as the whole population, what is the coefficient of variation of hourly output, as a percentage to one decimal place?",
      answer: { value: 12.9, dp: 1, unit: "%" },
      steps: ["Mean = (30 + 36 + 33 + 27 + 39) / 5 = 165 / 5 = 33.", "Deviations: −3, 3, 0, −6, 6; squared: 9, 9, 0, 36, 36; total = 90.", "Variance = 90 / 5 = 18; σ = √18 = 4.243.", "CV = 4.243 / 33 = 0.1286, or 12.9%."],
      why: "CV = σ / x̄: find the standard deviation first, then divide it by the mean and express the result as a percentage.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-04", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "The table shows the monthly profit of four products of Arden Gifts. Which product's profit shows the LEAST variability relative to its mean?",
      table: { caption: "Monthly profit", head: ["Product", "Mean ($)", "Standard deviation ($)"], rows: [["A", 500, 60], ["B", 200, 30], ["C", 1000, 100], ["D", 80, 10]] },
      options: ["Product A", "Product B", "Product C", "Product D"],
      answer: 2,
      wrong: { 0: "A's CV is 60 / 500 = 12%, higher than C's.", 1: "B's CV is 30 / 200 = 15%, the highest relative spread.", 3: "D has the smallest standard deviation, but its CV is 10 / 80 = 12.5%." },
      why: "Relative variability is measured by CV = σ / x̄. C's is 100 / 1,000 = 10%, the lowest of the four.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-05", o: "b3d", type: "num", marks: 2, diff: 3,
      stem: "Over 20 days Linnet Vans recorded the number of vans off the road each day. Taking these 20 days as the whole population, what is the standard deviation of vans off the road a day, to two decimal places?",
      table: { caption: "Vans off the road", head: ["Vans (x)", "Days (f)"], rows: [[1, 4], [2, 6], [3, 8], [4, 2]] },
      answer: { value: 0.92, dp: 2, unit: "vans" },
      steps: ["Σf = 20; Σfx = 4 + 12 + 24 + 8 = 48; mean = 48 / 20 = 2.4.", "Σfx² = 4 x 1 + 6 x 4 + 8 x 9 + 2 x 16 = 4 + 24 + 72 + 32 = 132.", "Σfx² / Σf = 132 / 20 = 6.6.", "Variance = 6.6 − 2.4² = 6.6 − 5.76 = 0.84.", "σ = √0.84 = 0.917, or 0.92."],
      why: "For a frequency distribution σ = √(Σfx² / Σf − (Σfx / Σf)²): the mean of the squares less the square of the mean, then the root.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-06", o: "b3d", type: "mc", marks: 2, diff: 3,
      stem: "The table shows the daily output of 20 workers at Merrow Textiles. Taking the 20 workers as the whole population and using class midpoints, what is the standard deviation of daily output?",
      table: { caption: "Daily output", head: ["Units", "Workers"], rows: [["0 to under 10", 5], ["10 to under 20", 10], ["20 to under 30", 5]] },
      options: ["16.58 units", "7.07 units", "16.12 units", "50.00 units"],
      answer: 1,
      wrong: { 0: "16.58 is √275: the mean squared (225) was left out.", 2: "16.12 is √(275 − 15): the mean was subtracted without being squared.", 3: "50 is the variance; take its square root." },
      why: "Midpoints 5, 15, 25. Σfx = 300, mean 15. Σfx² = 125 + 2,250 + 3,125 = 5,500; 5,500 / 20 = 275. Variance = 275 − 225 = 50; σ = √50 = 7.07.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-07", o: "b3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the standard deviation are correct?",
      options: [
        "It is measured in the same units as the data",
        "Squaring it gives the variance",
        "It is negative when most values are below the mean",
        "A larger one always means greater relative risk",
        "It is not affected by extreme values"
      ],
      answer: [0, 1],
      wrong: { 2: "Squared deviations are never negative, so σ is zero or positive.", 3: "When means differ, relative risk is judged by the CV, not σ alone.", 4: "Extreme values have large deviations, which squaring makes larger still." },
      why: "σ is the square root of the variance, so it is in the data's own units, and variance = σ².",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-08", o: "b3d", type: "match", marks: 2, diff: 3,
      stem: "Are these statements about measures of spread true or false?",
      rows: [
        "Adding $10 to every value leaves the standard deviation unchanged",
        "Doubling every value doubles the variance",
        "If every value is the same, the standard deviation is zero",
        "The coefficient of variation is in $ when the data is in $"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A constant moves the mean and every value equally, so deviations do not change. Doubling doubles σ but quadruples the variance. No deviations means σ = 0. CV is $ divided by $, so it has no units.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-09", o: "b3d", type: "num", marks: 2, diff: 1,
      stem: "A machine at Rosco Ltd is out of action for a mean of 12.5 hours a month, with a standard deviation of 4 hours. What is the coefficient of variation, as a percentage to the nearest whole number?",
      answer: { value: 32, dp: 0, unit: "%" },
      steps: ["CV = σ / x̄ = 4 / 12.5 = 0.32.", "As a percentage: 0.32 x 100 = 32%."],
      why: "The coefficient of variation is the standard deviation divided by the mean, often shown as a percentage.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-10", o: "b3d", type: "mc", marks: 2, diff: 1,
      stem: "Ellis must compare the risk of two projects whose expected returns are very different in size. Which measure should he use?",
      options: ["Standard deviation", "Variance", "Coefficient of variation", "Range"],
      answer: 2,
      wrong: { 0: "σ is an absolute measure: a larger project will tend to have a larger σ whatever its relative risk.", 1: "Variance, like σ, is absolute and grows with the size of the figures.", 3: "The range is absolute and depends on only the two extreme values." },
      why: "CV = σ / x̄ scales spread by the mean, so it compares relative risk between data sets of different size.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-11", o: "b3d", type: "mc", marks: 2, diff: 1,
      stem: "The ________ is the square of the standard deviation. Which word correctly completes this sentence?",
      options: ["variance", "coefficient of variation", "mean", "range"],
      answer: 0,
      wrong: { 1: "The CV is the standard deviation divided by the mean.", 2: "The mean is an average, not a measure of spread.", 3: "The range is the highest value less the lowest." },
      why: "Variance = σ²: the mean of the squared deviations from the mean, before the square root is taken.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-12", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "The table shows the weekly sales of two sales staff at Orrin Ltd. Which statement is correct?",
      table: { caption: "Weekly sales", head: ["Salesperson", "Mean ($)", "Standard deviation ($)"], rows: [["Adams", 8000, 1200], ["Baker", 5000, 900]] },
      options: [
        "Adams has the higher standard deviation and the higher CV",
        "Adams has the higher standard deviation but the lower CV",
        "Baker has the higher standard deviation and the higher CV",
        "Baker has the lower standard deviation and the lower CV"
      ],
      answer: 1,
      wrong: { 0: "Adams' CV is 1,200 / 8,000 = 15%, below Baker's 18%.", 2: "Baker's σ of $900 is lower than Adams' $1,200.", 3: "Baker's CV is 900 / 5,000 = 18%, the higher of the two." },
      why: "Adams' σ ($1,200) is higher, but relative to the mean his CV is 15% against Baker's 18%, so Adams' sales are relatively more consistent.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-13", o: "b3d", type: "num", marks: 2, diff: 2,
      stem: "Six branches of Holt Opticians made 5, 8, 10, 12, 15 and 10 sales yesterday. Taking the six branches as the whole population, what is the standard deviation of sales per branch, to two decimal places?",
      answer: { value: 3.11, dp: 2, unit: "sales" },
      steps: ["Mean = (5 + 8 + 10 + 12 + 15 + 10) / 6 = 60 / 6 = 10.", "Deviations: −5, −2, 0, 2, 5, 0.", "Squared: 25, 4, 0, 4, 25, 0; total = 58.", "Variance = 58 / 6 = 9.667.", "σ = √9.667 = 3.109, or 3.11."],
      why: "σ = √(Σ(x − x̄)² / n), dividing by n, the number of values, as the formula sheet does.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-14", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The standard deviation measures how widely values are spread around the mean.\n2. The coefficient of variation lets you compare the spread of data sets with different means.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: CV scales σ by the mean.", 1: "Statement 1 is also true: σ is based on deviations from the mean.", 3: "Both statements describe these measures correctly." },
      why: "σ is built from each value's deviation from the mean; CV = σ / x̄ removes the effect of size, so data sets with different means can be compared.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-15", o: "b3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a measure of dispersion (spread)?",
      options: ["Range", "Standard deviation", "Variance", "Median"],
      answer: 3,
      wrong: { 0: "The range, highest less lowest, measures spread.", 1: "The standard deviation measures spread around the mean.", 2: "The variance, σ², measures spread around the mean." },
      why: "The median is an average (a measure of central tendency), not a measure of how spread out the data is.",
      rev: ['solve', 'fact']
    },
    // b3e: expected values
    {
      id: "b3e-01", o: "b3e", type: "num", marks: 2, diff: 1,
      stem: "Cresswell Ltd estimates the profit from a new product. What is the expected value of profit, to the nearest $?",
      table: { caption: "Possible profit", head: ["Outcome", "Profit ($)", "Probability"], rows: [["Strong sales", 40000, 0.25], ["Average sales", 25000, 0.5], ["Weak sales", "(10,000)", 0.25]] },
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: ["0.25 x 40,000 = 10,000.", "0.5 x 25,000 = 12,500.", "0.25 x (10,000) = (2,500).", "EV = 10,000 + 12,500 − 2,500 = $20,000."],
      why: "EV = Σpx: each outcome multiplied by its probability, then added; a loss enters as a negative value.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-02", o: "b3e", type: "mc", marks: 2, diff: 1,
      stem: "Hythe Kitchens expects to sell 1,000, 1,400 or 2,000 units of a new oven next year, with probabilities of 0.2, 0.5 and 0.3. What is the expected sales volume?",
      options: ["1,400 units", "1,467 units", "1,500 units", "2,000 units"],
      answer: 2,
      wrong: { 0: "1,400 is the most likely outcome, not the expected value.", 1: "1,467 is a simple average of the three outcomes, ignoring the probabilities.", 3: "2,000 is the best outcome, not the weighted average." },
      why: "EV = 0.2 x 1,000 + 0.5 x 1,400 + 0.3 x 2,000 = 200 + 700 + 600 = 1,500 units.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-03", o: "b3e", type: "num", marks: 2, diff: 2,
      stem: "Lark Leisure can open a small or a large café. The payoff table shows profit in $000. A risk-neutral manager will choose the option with the highest expected value. What is that expected value, in $000?",
      table: { caption: "Profit ($000)", head: ["Demand", "Probability", "Small café", "Large café"], rows: [["Low", 0.3, 20, "(10)"], ["Medium", 0.5, 30, 40], ["High", 0.2, 35, 80]] },
      answer: { value: 33, dp: 0, unit: "$000" },
      steps: ["EV small = 0.3 x 20 + 0.5 x 30 + 0.2 x 35 = 6 + 15 + 7 = 28.", "EV large = 0.3 x (10) + 0.5 x 40 + 0.2 x 80 = −3 + 20 + 16 = 33.", "The large café has the higher EV: $33,000."],
      why: "A risk-neutral decision maker works out EV = Σpx for each option and picks the highest EV of profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-04", o: "b3e", type: "mc", marks: 2, diff: 2,
      stem: "Marsh Farm Shop must choose one of three plans. Profit ($000) depends on the season. Which plan should it choose if it decides on expected values?",
      table: { caption: "Profit ($000)", head: ["Season", "Probability", "Plan A", "Plan B", "Plan C"], rows: [["Poor", 0.2, 50, 20, "(60)"], ["Fair", 0.5, 50, 60, 60], ["Good", 0.3, 50, 80, 120]] },
      options: ["Plan A", "Plan B", "Plan C", "Any: all have the same EV"],
      answer: 1,
      wrong: { 0: "A has the best worst outcome ($50,000), the choice of a cautious (maximin) approach; its EV is only $50,000.", 2: "C has the best possible outcome ($120,000), but its EV is $54,000.", 3: "The EVs differ: A $50,000, B $58,000, C $54,000." },
      why: "EV A = 50; EV B = 4 + 30 + 24 = 58; EV C = −12 + 30 + 36 = 54 ($000). Plan B has the highest EV.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-05", o: "b3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are limitations of using expected values to make decisions?",
      options: [
        "The EV may not be a possible outcome of a one-off decision",
        "It cannot be used when there are more than two outcomes",
        "It ignores the decision maker's attitude to risk",
        "It needs every outcome to be equally likely",
        "It always gives the most likely outcome"
      ],
      answer: [0, 2],
      wrong: { 1: "EV works with any number of outcomes.", 3: "EV weights outcomes by their own probabilities, which can differ.", 4: "The EV is a weighted average, often not the most likely outcome." },
      why: "EV is a long-run average, best for repeated decisions, and it looks only at the average, not at the spread of outcomes or the risk a decision maker will accept.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-06", o: "b3e", type: "match", marks: 2, diff: 3,
      stem: "Match each way of choosing between options to the attitude to risk it reflects.",
      rows: [
        "Choosing the option with the highest expected value",
        "Choosing the option with the best possible outcome",
        "Choosing the option whose worst outcome is the least bad"
      ],
      cols: ["Risk-averse", "Risk-neutral", "Risk-seeking"],
      answer: [1, 2, 0],
      why: "Choosing on EV alone ignores spread (risk-neutral); chasing the best outcome (maximax) is risk-seeking; protecting against the worst (maximin) is risk-averse.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-07", o: "b3e", type: "num", marks: 2, diff: 2,
      stem: "A project at Dalby Ltd could earn a profit of $12,000 (probability 0.4) or $5,000 (probability 0.35), or make a loss of $8,000. What is the expected value of the project, to the nearest $?",
      answer: { value: 4550, dp: 0, unit: "$" },
      steps: ["Probability of the loss = 1 − 0.4 − 0.35 = 0.25.", "0.4 x 12,000 = 4,800.", "0.35 x 5,000 = 1,750.", "0.25 x (8,000) = (2,000).", "EV = 4,800 + 1,750 − 2,000 = $4,550."],
      why: "Probabilities of all outcomes total 1, so the missing one is found first; then EV = Σpx, with the loss as a negative value.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-08", o: "b3e", type: "mc", marks: 2, diff: 2,
      stem: "Daily demand for sandwiches at Pell's Deli is 200, 300 or 400, with probabilities of 0.35, 0.45 and 0.2. Each sandwich sold earns a contribution of $4. What is the expected daily contribution?",
      options: ["$285", "$1,140", "$1,200", "$1,600"],
      answer: 1,
      wrong: { 0: "285 is the expected demand in sandwiches, not yet multiplied by $4.", 2: "$1,200 uses the simple average demand of 300, ignoring the probabilities.", 3: "$1,600 uses the highest demand, 400." },
      why: "Expected demand = 0.35 x 200 + 0.45 x 300 + 0.2 x 400 = 70 + 135 + 80 = 285; x $4 = $1,140.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-09", o: "b3e", type: "mc", marks: 2, diff: 1,
      stem: "Expected values are most suitable as a basis for decisions that are ________. Which words correctly complete this sentence?",
      options: ["made only once", "repeated many times", "free of any risk", "based on certain outcomes"],
      answer: 1,
      wrong: { 0: "In a one-off decision the actual outcome may be far from the EV, which may not even be possible.", 2: "With no risk there is one outcome, so no probabilities are needed.", 3: "EV is needed precisely because outcomes are uncertain." },
      why: "EV is the average result over many repetitions, so it is most reliable for decisions that recur many times.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-10", o: "b3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about expected values.\n1. The probabilities used must add up to 1.\n2. The expected value must be one of the possible outcomes.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: EV is a weighted average and is often not a possible outcome; statement 1 is true.", 2: "Statement 2 is false: an EV of 1,550 units can arise when only 1,000 or 2,000 is possible.", 3: "Statement 1 is true: the outcomes listed must cover every possibility." },
      why: "The listed outcomes cover all possibilities, so their probabilities total 1. The EV is a weighted average, which often falls between the possible outcomes.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-11", o: "b3e", type: "mc", marks: 2, diff: 3,
      stem: "Rhian must buy a service for Crane Ltd. Supplier P charges a fixed $9,000. Supplier Q's charge depends on usage: $7,000 (probability 0.5), $9,000 (0.3) or $13,000 (0.2). On expected values, which supplier should Rhian choose?",
      options: [
        "Supplier P, saving $200",
        "Supplier Q, saving $2,000",
        "Supplier Q, saving $200",
        "Supplier P, saving $667"
      ],
      answer: 2,
      wrong: { 0: "Q's expected cost ($8,800) is lower than P's $9,000, so P is not the cheaper choice.", 1: "$2,000 compares P with Q's most likely charge ($7,000), not its expected cost.", 3: "$667 uses a simple average of Q's charges ($9,667), ignoring the probabilities." },
      why: "EV of Q = 0.5 x 7,000 + 0.3 x 9,000 + 0.2 x 13,000 = 3,500 + 2,700 + 2,600 = $8,800, which is $200 less than P's fixed $9,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-12", o: "b3e", type: "num", marks: 2, diff: 3,
      stem: "A trader buys 300 calendars at $5 each and sells them at $9 each. Unsold calendars are worthless. Demand will be 200 (probability 0.4) or 300 (probability 0.6). What is the expected profit, to the nearest $?",
      answer: { value: 840, dp: 0, unit: "$" },
      steps: ["Cost = 300 x $5 = $1,500 whatever the demand.", "Demand 200: profit = 200 x 9 − 1,500 = 1,800 − 1,500 = $300.", "Demand 300: profit = 300 x 9 − 1,500 = 2,700 − 1,500 = $1,200.", "EV = 0.4 x 300 + 0.6 x 1,200 = 120 + 720 = $840."],
      why: "Work out the profit for each possible demand first (the purchase cost is fixed), then weight each profit by its probability: EV = Σpx.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-13", o: "b3e", type: "mc", marks: 2, diff: 1,
      stem: "Each sales call made by Vale Windows has a 0.3 probability of leading to a sale. How many sales should Vale expect from 200 calls?",
      options: ["0.3", "30", "60", "140"],
      answer: 2,
      wrong: { 0: "0.3 is the probability of a sale on one call, not the expected number.", 1: "30 is 0.3 x 100, not 0.3 x 200.", 3: "140 is the expected number of calls that do not lead to a sale." },
      why: "Expected sales = probability x number of calls = 0.3 x 200 = 60.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-14", o: "b3e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about expected values true or false?",
      rows: [
        "An expected value of profit can be negative",
        "Probabilities may be estimated from past data or by judgement",
        "A risk-averse manager always picks the option with the highest EV"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1],
      why: "If losses are large or likely the EV is negative. Probabilities often come from records or judgement. A risk-averse manager may give up some EV to avoid a bad outcome.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-15", o: "b3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT needed to calculate an expected value?",
      options: [
        "The value of each possible outcome",
        "The probability of each outcome",
        "The decision maker's attitude to risk",
        "Probabilities that together total 1"
      ],
      answer: 2,
      wrong: { 0: "Each outcome's value is the x in Σpx.", 1: "Each outcome's probability is the p in Σpx.", 3: "The probabilities must cover every outcome and total 1." },
      why: "EV = Σpx needs only the outcomes and their probabilities. Attitude to risk matters when deciding whether to rely on the EV, not in calculating it.",
      rev: ['solve', 'fact']
    },
    // b3f: the normal distribution
    {
      id: "b3f-01", o: "b3f", type: "num", marks: 2, diff: 2,
      stem: "Call lengths at Orbit Helpline are normally distributed with a mean of 80 seconds and a standard deviation of 8 seconds. What percentage of calls last between 80 and 90 seconds, to two decimal places?",
      answer: { value: 39.44, dp: 2, unit: "%" },
      steps: ["z = (90 − 80) / 8 = 1.25.", "Table at z = 1.25: 0.3944, the area between the mean and 90 seconds.", "0.3944 = 39.44%."],
      why: "The table gives the area between the mean and z directly, so with one value at the mean no adding or subtracting is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-02", o: "b3f", type: "mc", marks: 2, diff: 2,
      stem: "Weekly sales at Kestle Ltd are normally distributed with a mean of $1,000 and a standard deviation of $150. What is the probability that sales exceed $1,300 in a week?",
      options: ["0.0456", "0.4772", "0.0228", "0.9772"],
      answer: 2,
      wrong: { 0: "0.0456 counts both tails (above $1,300 and below $700).", 1: "0.4772 is the table value: the area between $1,000 and $1,300, not above $1,300.", 3: "0.9772 is the probability of sales below $1,300." },
      why: "z = (1,300 − 1,000) / 150 = 2.00; table 0.4772. Area above = 0.5 − 0.4772 = 0.0228.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-03", o: "b3f", type: "num", marks: 2, diff: 2,
      stem: "The time to assemble a unit at Pryce Ltd is normally distributed with a mean of 60 minutes and a standard deviation of 5 minutes. What percentage of units take less than 66 minutes, to two decimal places?",
      answer: { value: 88.49, dp: 2, unit: "%" },
      steps: ["z = (66 − 60) / 5 = 1.20.", "Table at z = 1.20: 0.3849 (between 60 and 66 minutes).", "Below 60 minutes: 0.5.", "Below 66 minutes = 0.5 + 0.3849 = 0.8849, or 88.49%."],
      why: "Everything below the mean is 0.5 of the area; add the table area between the mean and the value above it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-04", o: "b3f", type: "mc", marks: 2, diff: 3,
      stem: "Daily output at Wren Mills is normally distributed with a mean of 100 units and a standard deviation of 10 units. What is the probability that output on a day is between 90 and 115 units?",
      options: ["0.0919", "0.2255", "0.4332", "0.7745"],
      answer: 3,
      wrong: { 0: "0.0919 subtracts the two areas, which is right only when both values lie on the same side of the mean.", 1: "0.2255 is the probability of output outside the range.", 2: "0.4332 covers only 100 to 115 units, leaving out 90 to 100." },
      why: "z for 90 = −1.00, area 0.3413; z for 115 = 1.50, area 0.4332. The values are on opposite sides of the mean, so add: 0.7745.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-05", o: "b3f", type: "mc", marks: 2, diff: 3,
      stem: "The weight of sacks filled at Barley Feeds is normally distributed with a mean of 400 kg and a standard deviation of 25 kg. What is the probability that a sack weighs between 430 kg and 450 kg?",
      options: ["0.0923", "0.1151", "0.4772", "0.8621"],
      answer: 0,
      wrong: { 1: "0.1151 is everything above 430 kg; the part above 450 kg must be taken out.", 2: "0.4772 is the area from 400 kg to 450 kg.", 3: "0.8621 adds the two areas; both values are above the mean, so subtract." },
      why: "z for 430 = 1.20, area 0.3849; z for 450 = 2.00, area 0.4772. Same side of the mean, so subtract: 0.4772 − 0.3849 = 0.0923.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-06", o: "b3f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the normal distribution are correct?",
      options: [
        "It is symmetrical about its mean",
        "About 68% of values lie within two standard deviations of the mean",
        "Its mean, median and mode are equal",
        "Its curve meets the horizontal axis at three standard deviations",
        "It is skewed to the right"
      ],
      answer: [0, 2],
      wrong: { 1: "About 68% lie within one standard deviation; about 95% lie within two.", 3: "The tails come ever closer to the axis but never touch it.", 4: "The normal curve is symmetrical, not skewed." },
      why: "The bell curve is symmetrical about its mean, so the mean, the median (the middle) and the mode (the peak) all coincide.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-07", o: "b3f", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about a normal distribution true or false?",
      rows: [
        "Half of all values lie above the mean",
        "About half of all values lie within one standard deviation of the mean",
        "About 99.7% of values lie within three standard deviations of the mean",
        "The total area under the curve is 0.5"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The curve is symmetrical, so half lies above the mean. About 68% (not half) lies within 1σ, and about 99.7% within 3σ. The total area is 1.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-08", o: "b3f", type: "num", marks: 2, diff: 1,
      stem: "Monthly fuel costs at Arlo Haulage are normally distributed with a mean of $750 and a standard deviation of $40. What is the z-score of a monthly cost of $834, to two decimal places?",
      answer: { value: 2.1, dp: 2 },
      steps: ["z = (x − μ) / σ.", "z = (834 − 750) / 40 = 84 / 40 = 2.10."],
      why: "The z-score is the number of standard deviations a value lies from the mean: z = (x − μ) / σ.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-09", o: "b3f", type: "mc", marks: 2, diff: 2,
      stem: "The chart shows the normal distributions of the fill weights from two machines, A and B, at Corwen Dairy. Which statement is correct?",
      chart: {
        kind: "line", title: "Fill weights", x: "Weight (g)", y: "Height of curve",
        series: [
          { label: "Machine A", points: [[40, 0], [50, 0], [60, 0], [70, 0.4], [80, 5.4], [90, 24.2], [100, 39.9], [110, 24.2], [120, 5.4], [130, 0.4], [140, 0], [150, 0], [160, 0]] },
          { label: "Machine B", points: [[40, 0.2], [50, 0.9], [60, 2.7], [70, 6.5], [80, 12.1], [90, 17.6], [100, 19.9], [110, 17.6], [120, 12.1], [130, 6.5], [140, 2.7], [150, 0.9], [160, 0.2]] }
        ]
      },
      options: [
        "Machine A has the larger standard deviation",
        "Machine B has the larger standard deviation",
        "Machine B has the higher mean",
        "Machine A has the higher mean"
      ],
      answer: 1,
      wrong: { 0: "A's tall, narrow curve shows values packed closely around the mean: a smaller σ.", 2: "Both curves peak at 100 g, so the means are equal.", 3: "Both curves peak at 100 g, so the means are equal." },
      why: "Both curves are centred on 100 g. B's lower, wider curve shows its weights spread further from the mean, so B has the larger standard deviation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-10", o: "b3f", type: "num", marks: 2, diff: 3,
      stem: "Rods made at Tarn Engineering have lengths normally distributed with a mean of 500 mm and a standard deviation of 20 mm. Rods longer than 530 mm are rejected. How many of a batch of 25,000 rods should Tarn expect to reject?",
      answer: { value: 1670, dp: 0, unit: "rods" },
      steps: ["z = (530 − 500) / 20 = 1.50.", "Table at z = 1.50: 0.4332.", "Area above 530 mm = 0.5 − 0.4332 = 0.0668.", "Expected rejects = 0.0668 x 25,000 = 1,670 rods."],
      why: "The table gives the area from the mean to z; the tail above is 0.5 less that area, and the expected number is that proportion of the batch.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-11", o: "b3f", type: "num", marks: 2, diff: 3,
      stem: "Bags of rice packed at Sorrel Foods have weights normally distributed with a mean of 1,000 g and a standard deviation of 15 g. Above what weight do the heaviest 2.5% of bags lie, in grams to one decimal place?",
      answer: { value: 1029.4, dp: 1, unit: "g" },
      steps: ["Area between the mean and the point = 0.5 − 0.025 = 0.4750.", "In the table, 0.4750 is at z = 1.96.", "x = μ + zσ = 1,000 + 1.96 x 15 = 1,000 + 29.4 = 1,029.4 g."],
      why: "Work backwards: find the area between the mean and the point, read z from the body of the table, then x = μ + zσ.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-12", o: "b3f", type: "mc", marks: 2, diff: 1,
      stem: "In a normal distribution, z measures how many ________ a value lies from the mean. Which words correctly complete this sentence?",
      options: ["standard deviations", "variances", "percentage points", "medians"],
      answer: 0,
      wrong: { 1: "z divides by σ, not by the variance σ².", 2: "z is a number of standard deviations, not a percentage.", 3: "The median equals the mean in a normal distribution; it is not the unit of z." },
      why: "z = (x − μ) / σ, so it counts the standard deviations between the value and the mean.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-13", o: "b3f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the normal distribution table.\n1. It gives the area under the curve between the mean and a value z standard deviations from it.\n2. For a value below the mean, z is negative and the table is read using the same figure without the minus sign.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: the curve is symmetrical, so the area for −z equals the area for z.", 1: "Statement 1 is also true: that is exactly what the table shows.", 3: "Both statements describe how the table is used." },
      why: "The table gives the area between the mean and z; as the curve is symmetrical, the same area applies below the mean for a negative z.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-14", o: "b3f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT true of a normal distribution?",
      options: [
        "The tails approach the horizontal axis without touching it",
        "Its shape depends on its mean and standard deviation",
        "The area under the curve represents probability",
        "The mode lies above the mean"
      ],
      answer: 3,
      wrong: { 0: "True: the tails stretch out indefinitely, ever closer to the axis.", 1: "True: the mean sets where it sits and σ how wide it is.", 2: "True: the area between two points is the probability of a value between them." },
      why: "The curve is symmetrical with its peak at the mean, so the mode equals the mean and does not lie above it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-15", o: "b3f", type: "num", marks: 2, diff: 2,
      stem: "Customers of Glade Supplies pay on average 30 days after invoice, with a standard deviation of 6 days, normally distributed. What percentage pay in less than 19.5 days, to two decimal places?",
      answer: { value: 4.01, dp: 2, unit: "%" },
      steps: ["z = (19.5 − 30) / 6 = −1.75.", "Table at z = 1.75: 0.4599 (between 19.5 and 30 days).", "Area below 19.5 days = 0.5 − 0.4599 = 0.0401, or 4.01%."],
      why: "A negative z is read from the table as positive because the curve is symmetrical; the tail below is 0.5 less the table area.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-16", o: "b3b", type: "mr", marks: 2, diff: 1,
      stem: "Mirren is classifying the data Oxley Ltd collects for its management reports. Which TWO of the following are discrete data?",
      options: ["The number of staff in each branch","The time taken to serve each customer","The weight of each bag of flour packed","The number of faulty items in each batch"],
      answer: [0,3],
      wrong: {"1":"Time is measured on a continuous scale.","2":"Weight can take any value in a range: continuous data."},
      why: "Discrete data can take only set values, usually whole numbers that are counted; continuous data is measured and can take any value in a range.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-16", o: "b3e", type: "num", marks: 2, diff: 1,
      stem: "Tarn Events is deciding whether to hire a marquee for an outdoor fair next month. Its manager, Kofi, estimates the profit from hiring it as $18,000 if the day is sunny, $9,000 if the weather is mixed and a loss of $4,000 if it is wet. The chances are 0.5 sunny, 0.3 mixed and 0.2 wet. What is the expected profit from hiring the marquee? Give your answer to the nearest $.",
      answer: {"value":10900,"dp":0,"unit":"$"},
      steps: [
        "Sunny: 0.5 x $18,000 = $9,000.",
        "Mixed: 0.3 x $9,000 = $2,700.",
        "Wet: 0.2 x -$4,000 = -$800.",
        "Expected profit = $9,000 + $2,700 - $800 = $10,900."
      ],
      why: "An expected value weights each outcome by its probability and adds the results; a loss enters as a negative.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-16", o: "b3f", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the normal distribution true or false?",
      rows: ["It is symmetrical about its mean","Its mean, median and mode are equal","About 68% of values lie within one standard deviation of the mean","The total area under the curve is 1"],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true: the bell curve is symmetrical, so mean, median and mode coincide; 68.26% lies within one standard deviation each side; the whole area is the total probability, 1.",
      rev: ['solve', 'fact']
    }
  ]
};
