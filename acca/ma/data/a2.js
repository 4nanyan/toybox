// ACCA MA part A2: Sources of data. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).a2 = {
  lessons: {
    a2a: {
      cap: "Three data sources",
      tldr: "Data comes from machines and sensors, from transactions, and from people and social media; each differs in structure, speed and trust.",
      icon: "cpu",
      points: [
        { h: "Three main sources", t: "Most of the data an organisation can use comes from **machines and sensors**, from **transactions** it takes part in, and from **people**, often through **social media**." },
        { h: "Machines and sensors", t: "Equipment records readings **automatically**: temperature probes, smart meters, vehicle trackers, output counters, engine computers. Data arrives **continuously**, in **large volumes** and in a **structured** form, with no keying errors." },
        { h: "Limits of machine data", t: "A faulty or badly placed sensor records **wrong readings** without anyone noticing, and the sheer volume needs storage and tools to analyse. Machine data says **what** happened to equipment, not **why** customers act." },
        { h: "Transactions", t: "Every sale, purchase, payment, payroll run and inventory movement leaves a **record**: invoices, till records, ledgers. It is **structured**, in money and quantities, and the base of **actual costs and revenues**." },
        { h: "Limits of transaction data", t: "It records events **after** they happen, so it is historic. It is only as accurate as the input: a wrong code or quantity keyed in gives a wrong cost." },
        { h: "People and social media", t: "Posts, reviews, comments, emails, survey answers, photos and videos. Mostly **unstructured** (free text, images), so harder to analyse, but it shows **opinions, reasons and trends** that numbers miss." },
        { h: "Limits of people data", t: "It is **subjective**, posters may not be **typical** of all customers, and some posts are false or exaggerated. It needs checking and careful reading before it guides a decision." },
        { h: "Use in management accounting", t: "Sensors give **machine hours, energy and scrap**; transactions give **actual costs and sales**; people data helps **forecast demand** and judge **quality**. The best picture often combines all three." }
      ],
      visual: {
        kind: "compare", title: "The three main sources of data",
        cols: ["Machines and sensors", "Transactions", "People and social media"],
        rows: [
          { h: "Examples", cells: ["Smart meters, trackers, output counters", "Invoices, till records, payroll", "Reviews, posts, survey answers"] },
          { h: "Form", cells: ["Structured readings", "Structured records", "Mostly unstructured text and images"] },
          { h: "Speed", cells: ["Continuous, real time", "As each event happens", "Fast, but irregular"] },
          { h: "Strength", cells: ["No keying errors, huge volume", "Actual costs and revenues", "Opinions and reasons"] },
          { h: "Watch for", cells: ["Faulty sensors, storage needs", "Historic, input errors", "Bias, false or untypical posts"] }
        ]
      },
      terms: [
        { t: "Machine-generated data", d: "Data recorded automatically by equipment, sensors or computer systems without a person keying it in." },
        { t: "Sensor", d: "A device that measures a physical condition, such as heat, movement or electricity use, and sends a reading." },
        { t: "Transaction data", d: "Records created when an organisation buys, sells, pays, is paid or moves inventory." },
        { t: "Human-sourced data", d: "Data created by people, such as posts, reviews, emails and survey answers." },
        { t: "Structured data", d: "Data held in a fixed format, such as fields and numbers, that fits a table or database." },
        { t: "Unstructured data", d: "Data with no fixed format, such as free text, images and video." }
      ],
      example: {
        scenario: "Holloway Bakeries runs 12 shops and a central bakery. It wants to understand why profit fell last quarter.",
        steps: [
          "Machines and sensors: oven energy meters show gas use per batch rose 15%, so production cost per loaf went up.",
          "Transactions: till records show sales volume held steady, while purchase invoices show flour prices rose.",
          "People and social media: reviews mention smaller loaves since a recipe change, which may hurt sales later.",
          "Combined: costs rose (sensor and invoice data), sales held for now (till data), and a risk to demand is emerging (people data)."
        ],
        answer: "Each source answers a different question: sensors and transactions say what happened to costs and sales; people data warns why demand may change."
      },
      traps: [
        { wrong: "A computer recorded it, so it is machine data.", right: "Ask what created the data: a sale or payment is transaction data, even when a system records it." },
        { wrong: "Machine data is always right.", right: "It has no keying errors, but a faulty or badly placed sensor still records wrong readings." },
        { wrong: "Social media is too informal to be useful.", right: "It is unstructured and needs care, but it shows opinions and trends that cost and sales records cannot." },
        { wrong: "Transaction data tells you what will happen.", right: "It records what has already happened; it is historic, though it is the base for forecasts." }
      ],
      check: {
        q: "A water company fits meters that send each home's water use every hour. What source of data is this?",
        options: ["Transactions", "Machines and sensors", "People and social media"],
        answer: 1,
        why: "The meters record readings automatically and send them without anyone keying them in, so this is machine and sensor data."
      }
    },
    a2b: {
      cap: "Where data comes from",
      tldr: "Data is internal or external by where it comes from, primary or secondary by why it was collected; published data is cheap but may not fit.",
      icon: "search",
      points: [
        { h: "Internal data", t: "Comes from **inside** the organisation: its accounting records, payroll, time sheets, inventory and production records, sales ledger and its own systems." },
        { h: "External data", t: "Comes from **outside**: government statistics, trade associations, suppliers' price lists, competitors' published reports, banks, the press, research agencies and the internet." },
        { h: "Primary data", t: "Collected **specifically for the purpose** in hand, by the user or for the user: a survey designed for this decision, an observation, an interview, a time study. Who collects it does not matter; the purpose does." },
        { h: "Secondary data", t: "Collected **earlier, for another purpose**, and reused: published statistics, trade reports, a competitor's accounts, or past internal records used for a new question." },
        { h: "Two separate questions", t: "Internal or external asks **where** the data comes from; primary or secondary asks **why** it was collected. Government earnings statistics used to set pay are **external and secondary**." },
        { h: "Primary: strengths and limits", t: "It fits the need exactly and the user **knows how it was collected**. But it is usually **slower and dearer** to obtain." },
        { h: "Published data: uses", t: "Government, trade and press sources are **cheap and quick**, often cover **long periods** (so trends show) and large samples, and allow **comparison** with the market or other firms." },
        { h: "Published data: limits", t: "Not collected for the user, so **definitions may not fit**; it may be **out of date** or **too aggregated** (national averages); the user **cannot check the method**; online data may be **unverified or biased**." }
      ],
      visual: {
        kind: "matrix", title: "Two ways to classify a source",
        x: { label: "Where it comes from", low: "Internal", high: "External" },
        y: { label: "Why it was collected", low: "Another purpose (secondary)", high: "This purpose (primary)" },
        cells: {
          tl: { h: "Internal primary", t: "A time study of a new task, run for costing it" },
          tr: { h: "External primary", t: "A market survey commissioned for this decision" },
          bl: { h: "Internal secondary", t: "Last year's sales records reused for a forecast" },
          br: { h: "External secondary", t: "Government inflation statistics or a trade report" }
        }
      },
      terms: [
        { t: "Internal data", d: "Data from within the organisation, such as its own accounting and operating records." },
        { t: "External data", d: "Data from outside the organisation, such as government, trade or market sources." },
        { t: "Primary data", d: "Data collected specifically for the investigation in hand." },
        { t: "Secondary data", d: "Data collected earlier for some other purpose and reused for the current one." },
        { t: "Published data", d: "Data made available to the public, in print or online, by government, trade bodies, companies or the press." }
      ],
      example: {
        scenario: "Corran Cycles is deciding whether to open a hire shop in a new town. Its accountant gathers four pieces of data.",
        steps: [
          "The cost of running its existing hire shops, from its own cost records: internal and secondary (collected to run those shops).",
          "The town's population and age profile, from the national census: external and secondary.",
          "A count of cyclists passing the proposed site, made by a researcher hired for this decision: primary (collected for this purpose).",
          "A trade association's report on hire prices: external and secondary; cheap, but its prices are national averages and a year old."
        ],
        answer: "Secondary data gives a cheap first view; primary data fills the gaps that matter most to this decision."
      },
      traps: [
        { wrong: "Data collected by an outside firm is secondary.", right: "If it was gathered for this decision, it is primary, whoever collected it." },
        { wrong: "Internal means primary, external means secondary.", right: "These are two separate questions: where the data comes from and why it was collected." },
        { wrong: "Published or online data can be used as it stands.", right: "Check who published it, when, how it was collected and whether its definitions fit." },
        { wrong: "Primary data is always better.", right: "It fits better, but costs more and takes longer; secondary data may be good enough." }
      ],
      check: {
        q: "A supermarket uses a government index of food prices to plan its own price rises. The index is:",
        options: ["internal and primary", "external and primary", "external and secondary"],
        answer: 2,
        why: "It comes from outside the supermarket (external) and was compiled by government for its own purposes, not for this plan (secondary)."
      }
    },
    a2c: {
      cap: "Cost of data",
      tldr: "Data has direct costs (equipment, software, staff, fees) and indirect ones (wasted time, overload, bad decisions); benefit must exceed cost.",
      icon: "coins",
      points: [
        { h: "Data is not free", t: "Every item of data has to be **collected, entered, processed, stored and kept secure**. Each step uses money or staff time, even when collection is automatic." },
        { h: "Direct costs", t: "Costs spent on capturing data: **hardware** (sensors, scanners), **software** and licences, **subscriptions** to data services, **fees** to research agencies, **staff time** to collect and key in data, **training**, **storage** and maintenance." },
        { h: "Indirect costs", t: "Costs that follow from having the data: **management time** spent on it, **information overload** (too much to find what matters), staff diverted from other work, and **poor decisions** when the data is wrong or misleading." },
        { h: "Primary costs more", t: "Primary data (surveys, observation, time studies) usually costs far more than secondary data, which others have already paid to collect." },
        { h: "Cost against benefit", t: "Capture data only when the **benefit** (better decisions, lower costs, higher profit) is **greater than its cost**. More data is not better data if no decision uses it." },
        { h: "Working out the cost", t: "Add every cost for the same period: units x price for equipment, hours x rate for staff, monthly fees x 12 for a year. Divide by usable items for a **cost per item**." },
        { h: "Keeping cost down", t: "Capture only what a decision needs, reuse **suitable secondary data**, automate repeated keying, and do not collect readings more often than they are used." }
      ],
      visual: {
        kind: "compare", title: "The costs of capturing data",
        cols: ["Direct costs", "Indirect costs"],
        rows: [
          { h: "Equipment", cells: ["Sensors, scanners, servers", "Disruption while it is installed"] },
          { h: "Software", cells: ["Licences and subscriptions", "Time lost learning a confusing system"] },
          { h: "People", cells: ["Wages to collect and key in data", "Managers' time sifting reports"] },
          { h: "Quality", cells: ["Checking and cleaning data", "Poor decisions from wrong data"] },
          { h: "Volume", cells: ["Storage and security", "Overload hides what matters"] }
        ]
      },
      terms: [
        { t: "Direct cost of data", d: "A cost spent on capturing and handling the data itself, such as equipment, software, fees and staff time." },
        { t: "Indirect cost of data", d: "A cost that follows from having data, such as wasted management time or a poor decision based on it." },
        { t: "Information overload", d: "Having so much data that the important items are hard to find, which wastes time and can harm decisions." },
        { t: "Cost per usable item", d: "The total cost of capturing data divided by the number of items that can actually be used." }
      ],
      example: {
        scenario: "Penrose Dairies plans to fit 25 milk-tank sensors at $240 each, pay $900 to install them and $150 a month for a data service. It will train 4 staff for 5 hours each at $20 an hour.",
        steps: [
          "Sensors: 25 x $240 = $6,000.",
          "Installation: $900.",
          "Data service for a year: $150 x 12 = $1,800.",
          "Training: 4 staff x 5 hours x $20 = $400.",
          "First-year direct cost: 6,000 + 900 + 1,800 + 400 = $9,100."
        ],
        answer: "The project captures data at a first-year direct cost of $9,100; it is worth doing only if the savings it brings are greater than that, plus any indirect costs."
      },
      traps: [
        { wrong: "Automatic data costs nothing once installed.", right: "Subscriptions, storage, security, maintenance and the time to use it all go on." },
        { wrong: "Only money spent counts as a cost.", right: "Staff and management time is a cost too, often the largest one." },
        { wrong: "More data always means better decisions.", right: "Beyond what decisions use, it adds cost and overload with no benefit." },
        { wrong: "Divide survey cost by questionnaires sent.", right: "Cost per response divides by usable replies, not by forms sent out." },
        { wrong: "All staff time spent on data is a capture cost.", right: "Recording and keying in is capture; later processing, analysis and reporting are costs of using the data." }
      ],
      check: {
        q: "Which of these is an indirect cost of capturing data?",
        options: ["A wrong decision made because the data was inaccurate", "The price paid for a barcode scanner", "A monthly fee for an online data service"],
        answer: 0,
        why: "A poor decision is a consequence of the data, not money spent capturing it, so it is an indirect cost. The scanner and the fee are direct costs."
      }
    }
  },
  questions: [
    // a2a: machines and sensors, transactions, people and social media
    {
      id: "a2a-01", o: "a2a", type: "match", marks: 2, diff: 1,
      stem: "Brindle Foods collects the following data. Match each item to its main source.",
      rows: [
        "Readings sent every minute by a temperature probe in a chilled store",
        "A record of each sale made at the company's tills",
        "Customer comments posted on the company's social media page",
        "A supplier's invoice entered into the purchase ledger"
      ],
      cols: ["Machines and sensors", "Transactions", "People and social media"],
      answer: [0, 1, 2, 1],
      why: "The probe records readings automatically (machine). Sales and supplier invoices are records of buying and selling (transactions). Comments are created by people on social media.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-02", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "A parcel firm holds the following data about its deliveries. Which item is machine-generated data?",
      options: [
        "A customer's written review of a delivery",
        "The sales invoice raised to the customer for a delivery",
        "Positions sent automatically by a van's GPS tracker",
        "A driver's answers to a staff opinion survey"
      ],
      answer: 2,
      wrong: { 0: "A review is written by a person, so it is people data.", 1: "An invoice records a sale, so it is transaction data.", 3: "Survey answers come from people." },
      why: "A GPS tracker records and sends positions automatically, with no one keying them in, so the data comes from machines and sensors.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-03", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a typical feature of data from people and social media?",
      options: [
        "It is recorded automatically with no human input",
        "It is largely unstructured, so it is harder to analyse",
        "It is a by-product of buying and selling, held in ledgers",
        "It is checked for accuracy before it is posted"
      ],
      answer: 1,
      wrong: { 0: "This describes machine and sensor data.", 2: "This describes transaction data.", 3: "Posts and reviews are usually not checked at all, which is one of their limits." },
      why: "Posts, reviews and comments are mainly free text, images and video, with no fixed format. They need text analysis or careful reading before they can guide a decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-04", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are usually true of data from machines and sensors?",
      options: [
        "It can be captured continuously and in real time",
        "It is mostly free text that expresses opinions",
        "It arises when a business buys or sells something",
        "It avoids keying errors because it is recorded automatically",
        "It explains why customers feel as they do"
      ],
      answer: [0, 3],
      wrong: { 1: "Free text and opinions are typical of people and social media data.", 2: "Buying and selling creates transaction data.", 4: "Sensors measure physical conditions; customers' feelings come from people data." },
      why: "Sensors and machines send structured readings automatically and often every few seconds, so data is continuous and free of keying errors, though a faulty sensor can still give wrong readings.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-05", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "What is the main strength of transaction data for a management accountant?",
      options: [
        "It predicts what customers will think of a new product",
        "It measures machine running conditions second by second",
        "It cannot contain errors because it is held on computer",
        "It records actual costs and sales in money and quantities"
      ],
      answer: 3,
      wrong: { 0: "Opinions about products come from people data, and transactions are historic, not predictions.", 1: "Running conditions come from sensors.", 2: "Transaction data is only as accurate as what is keyed in; wrong codes or quantities give wrong costs." },
      why: "Invoices, payroll, till and inventory records give structured, actual figures for what was bought, sold and paid, which is the base of cost and revenue reporting.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-06", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Kiri Tane runs maintenance at Orwell Bottling. She wants to know when a filling machine is likely to break down, so that she can repair it before it fails and stops the line. Which data would best help her?",
      options: [
        "Vibration and heat readings from sensors on the machine",
        "The invoices for spare parts bought for it last year",
        "Comments about the company's drinks on social media",
        "The sales ledger showing bottles sold to each customer this year"
      ],
      answer: 0,
      wrong: { 1: "Past invoices show what repairs cost, not the machine's condition now.", 2: "Social media shows opinions of the product, not the machine's condition.", 3: "Sales records show output sold, not how the machine is running." },
      why: "Sensors give continuous, real-time readings of the machine's condition, so rising vibration or heat can warn of a failure before it happens.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-07", o: "a2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about sources of data true or false?",
      rows: [
        "An order placed on a company's website creates transaction data.",
        "Social media posts are structured, so they fit straight into a ledger.",
        "A smart meter that sends electricity use every half hour is a machine source.",
        "Data from people is of no use to a management accountant."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "An order is a sale, so it is a transaction. Posts are unstructured. A smart meter records readings automatically. People data helps forecast demand and judge quality, so it is useful.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-08", o: "a2a", type: "num", marks: 2, diff: 2,
      stem: "Harlow Mills fits a sensor to each of its 15 looms. Each sensor sends one reading every 20 seconds, 24 hours a day. How many readings will the sensors send in one day in total?",
      answer: { value: 64800, dp: 0, unit: "readings" },
      steps: [
        "Seconds in a day: 24 x 60 x 60 = 86,400.",
        "Readings per sensor: 86,400 / 20 = 4,320.",
        "All sensors: 4,320 x 15 = 64,800 readings."
      ],
      why: "Machine data arrives continuously and in large volumes: even a small factory produces tens of thousands of readings a day, which must be stored and analysed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-09", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "The data that a business records as it buys, sells, pays and gets paid is known as ________ data.\nWhich words correctly complete this sentence?",
      options: ["transaction", "machine-generated", "human-sourced", "social media"],
      answer: 0,
      wrong: { 1: "Machine-generated data is recorded by equipment and sensors, such as meter readings.", 2: "Human-sourced data is created by people, such as reviews and survey answers.", 3: "Social media data is posts and comments by people." },
      why: "Buying, selling, paying and receiving money create records such as invoices, receipts and ledger entries: transaction data.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-10", o: "a2a", type: "mr", marks: 2, diff: 1,
      stem: "Pelham Hotels collects the data below. Which TWO items come from people and social media?",
      options: [
        "Reviews guests post on travel websites",
        "Logs of each room's key card door openings",
        "Invoices sent to corporate clients",
        "Replies to an emailed guest questionnaire",
        "Readings from smart thermostats in rooms"
      ],
      answer: [0, 3],
      wrong: { 1: "Key card systems record door openings automatically, so this is machine data.", 2: "Invoices record sales, so they are transaction data.", 4: "Thermostats send readings automatically, so this is machine data." },
      why: "Reviews and questionnaire replies are created by people and express their views, so they are people data, mostly unstructured text.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-11", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Larch Cosmetics plans to forecast demand for a new range from what people say about it online. What is the main limitation of this source?",
      options: [
        "It is out of date because it is published once a year",
        "People who post may be untypical, and some posts are false",
        "It cannot be stored or analysed by computer",
        "It only covers sales already recorded in the ledger"
      ],
      answer: 1,
      wrong: { 0: "Social media is posted all the time, so it is very current.", 2: "It can be stored and analysed, though being unstructured makes analysis harder.", 3: "Ledgers hold transaction data, not online comments." },
      why: "People data is subjective. Those who post are not a fair sample of all customers, and posts can be exaggerated, fake or paid for, so forecasts based on them need care.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-12", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "A cinema chain's booking system stores the film, time, seat and price of every ticket sold online. What is the source of this data?",
      options: ["Transactions", "Machines and sensors", "People and social media", "Published external data"],
      answer: 0,
      wrong: { 1: "A computer stores it, but the data is created by a sale, not by a sensor measuring something.", 2: "No opinion or content is created by the customer; it is a record of a purchase.", 3: "The data is the chain's own record, not published by anyone." },
      why: "Each ticket sold is a sale, so its record is transaction data, even though it is captured by a computer system.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-13", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "A supermarket chain needs the information below. Match each need to the source best placed to meet it.",
      rows: [
        "The electricity each freezer uses per hour",
        "The actual cost of goods bought this month",
        "How shoppers feel about a new own-brand range"
      ],
      cols: ["Machines and sensors", "Transactions", "People and social media"],
      answer: [0, 1, 2],
      why: "Meters on the freezers measure electricity use automatically. Purchase invoices and ledgers give actual costs. Shoppers' feelings show in reviews, posts and comments.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-14", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT data from machines and sensors?",
      options: [
        "Fuel use recorded on each trip by a lorry's engine computer",
        "Footfall counted by a camera at a shop door",
        "Hourly output from a counter on a packing line",
        "A credit note received from a supplier for damaged goods"
      ],
      answer: 3,
      wrong: { 0: "The engine computer records fuel use automatically, so it is machine data.", 1: "The camera counts people automatically, so it is sensor data.", 2: "The counter records output automatically, so it is machine data." },
      why: "A credit note is a document arising from a purchase and its adjustment, so it is transaction data. The other three are recorded automatically by equipment.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-15", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Data from machines and sensors is usually structured and arrives in large volumes.\n(2) Transaction data records events that have already happened.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: transactions are recorded as they take place, so they are historic.", 1: "Statement 1 is also correct: sensor readings are numbers in a fixed format, often sent every few seconds.", 3: "Both statements describe the sources correctly." },
      why: "Machine data is structured readings sent continuously, so volumes are large. Transaction data records sales, purchases and payments that have occurred, so it shows the past, not the future.",
      rev: ['solve', 'fact']
    },

    // a2b: internal and external, primary and secondary, published and online data
    {
      id: "a2b-01", o: "a2b", type: "match", marks: 2, diff: 1,
      stem: "Thornbury Engineering uses the following data. Is each internal or external?",
      rows: [
        "Its payroll records",
        "The national statistics office's inflation index",
        "A trade association's survey of wage rates in the industry",
        "Its own inventory records"
      ],
      cols: ["Internal", "External"],
      answer: [0, 1, 1, 0],
      why: "Internal data comes from the organisation's own records, such as payroll and inventory. Data produced by government or trade bodies comes from outside, so it is external.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-02", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following describes primary data?",
      options: [
        "Data collected specifically for the investigation in hand",
        "Data taken from the organisation's own accounting and sales records",
        "Data published by a government or trade body",
        "Data collected earlier for another purpose and reused"
      ],
      answer: 0,
      wrong: { 1: "This describes internal data, which may be primary or secondary.", 2: "Published data was collected for the publisher's purposes, so it is secondary to the user.", 3: "This is the definition of secondary data." },
      why: "Primary data is gathered for the specific purpose of the current investigation, for example by a survey, an interview or an observation designed for it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-03", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Ama Owusu, management accountant at Trellis Garden Centres, must set a price for a new home delivery service. She hires a research firm to phone 300 local households and ask what they would pay. How should the data she receives be classified?",
      options: [
        "Secondary, because someone other than Trellis collected it",
        "Secondary, because it comes from households outside the business",
        "Primary, because it was gathered for this pricing decision",
        "Primary, because all data bought from outside is primary"
      ],
      answer: 2,
      wrong: { 0: "Who collects the data does not matter; what matters is why it was collected.", 1: "Coming from outside makes data external, not secondary.", 3: "Bought data, such as a published market report, is secondary if it was not collected for this purpose." },
      why: "Primary data is collected specifically for the investigation in hand. The survey was designed and run for Trellis's pricing decision, so the data is primary, even though an outside firm collected it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-04", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an example of secondary data?",
      options: [
        "A time study of a new assembly task, run to cost it",
        "A rival's published annual report, used to compare margins",
        "A staff questionnaire designed to find the causes of overtime",
        "Interviews held with customers to test a new product idea"
      ],
      answer: 1,
      wrong: { 0: "The time study was done for this costing, so it is primary.", 2: "The questionnaire was designed for this investigation, so it is primary.", 3: "The interviews were held for this test, so they are primary." },
      why: "The rival prepared its annual report for its own shareholders, not for this comparison, so using it is using secondary (and external) data.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-05", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of using published secondary data, such as government statistics?",
      options: [
        "It is always in exactly the form the user needs",
        "It is usually cheaper and quicker to obtain than primary data",
        "The user controls how the data was collected",
        "It is guaranteed to be up to date",
        "It often covers long periods, so trends can be seen"
      ],
      answer: [1, 4],
      wrong: { 0: "It was collected for someone else's purpose, so its definitions and categories may not fit.", 2: "Only with primary data does the user control the method.", 3: "Published data can be months or years old by the time it is used." },
      why: "Others have already paid to collect secondary data, so it is cheap and fast to use, and official series often run for many years, which shows trends and allows comparison.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-06", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of published data for a management accountant?",
      options: [
        "It may be out of date by the time it is used",
        "It is always dearer than running a survey",
        "Its definitions and categories may not match the user's needs",
        "It cannot be used to compare one firm with others",
        "It was collected for the user's own purpose"
      ],
      answer: [0, 2],
      wrong: { 1: "Published data is usually far cheaper than a survey; that is its main advantage.", 3: "Published industry figures are often used for exactly that comparison.", 4: "Published data was collected for the publisher's purpose; that is why it may not fit." },
      why: "Published data was collected by others for their own purposes, so it may be dated and may use definitions or groupings that do not match the user's decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-07", o: "a2b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about data found online true or false?",
      rows: [
        "Before using it, check who published it and when.",
        "It is reliable because many people can see it.",
        "The internet gives quick access to large amounts of data at little cost.",
        "It is primary data because it is collected digitally."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Online data is quick and cheap to find, but anyone can publish it, so its source, date and method must be checked. Whether data is primary depends on why it was collected, not on its format.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-08", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "For a company setting its pay rates, government statistics on average earnings are ________ data.\nWhich words correctly complete this sentence?",
      options: ["internal primary", "internal secondary", "external primary", "external secondary"],
      answer: 3,
      wrong: { 0: "The statistics come from outside the company and were not collected for its decision.", 1: "The statistics come from government, outside the company, so they are not internal.", 2: "They come from outside, but they were compiled for government's purposes, not for this decision, so they are not primary." },
      why: "The data comes from outside the company (external) and was collected by government for its own purposes, then reused by the company (secondary).",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-09", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Stellan Foods, a regional bakery, plans to use national statistics on bread prices to set its own prices. What is the main limitation of these statistics for this purpose?",
      options: [
        "They are national averages, so may not fit its region or products",
        "They were collected for Stellan's own pricing decision",
        "They are usually biased, because a government department compiles them",
        "They can only be obtained by paying a research agency"
      ],
      answer: 0,
      wrong: { 1: "They were compiled for national purposes, which is why they may not fit Stellan.", 2: "Official statistics are generally reliable; the issue is fit, not bias.", 3: "Government statistics are usually published free of charge." },
      why: "Published statistics are often aggregated: an average across a country and many products can hide the prices in one region or for one type of bread.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-10", o: "a2b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Primary data is usually cheaper than secondary data because the user collects it.\n(2) The user of primary data knows how it was collected and what its limits are.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is correct, so the answer is the reverse.", 2: "Statement 1 is false: collecting data yourself is usually slower and dearer than using what others have collected.", 3: "Statement 2 is correct: the user designed or commissioned the collection." },
      why: "Primary data fits the need and its method is known, but it costs more and takes longer to obtain. Secondary data is cheaper because someone else has already collected it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-11", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "Fenwick Builders is estimating the cost of a new contract. Which of the following sources is internal to Fenwick?",
      options: [
        "A builders' merchant's price list",
        "A local council's planning register",
        "A national index of building costs",
        "Its job cost records for past contracts"
      ],
      answer: 3,
      wrong: { 0: "A supplier's price list comes from outside Fenwick.", 1: "The council produces the register, so it is external.", 2: "A national index is published by an outside body." },
      why: "Internal data comes from the organisation's own records. Fenwick's job cost records are its own, so they are internal (and secondary, if reused for a new estimate).",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-12", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Grafton Fuels is deciding whether to open a petrol station on a new site. Is each item of data primary or secondary?",
      rows: [
        "A count of cars passing the site, made by a researcher for this decision",
        "A trade magazine's figures for each fuel brand's market share",
        "A questionnaire written for this study and sent to 200 drivers",
        "Census population figures for the town"
      ],
      cols: ["Primary", "Secondary"],
      answer: [0, 1, 0, 1],
      why: "The car count and the questionnaire were collected specifically for this decision, so they are primary. The magazine figures and the census were collected for other purposes and are reused, so they are secondary.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-13", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Which source would best help a furniture maker forecast changes in the price of the timber it buys?",
      options: [
        "Its own time sheets for the workshop",
        "Customer reviews of its chairs on retail websites",
        "A government producer price index for timber",
        "Its sales ledger for the past year"
      ],
      answer: 2,
      wrong: { 0: "Time sheets record labour hours, not material prices.", 1: "Reviews show customers' views of products, not timber prices.", 3: "The sales ledger records what customers owe, not input prices." },
      why: "Published price indices track how the prices of inputs change over time, so they are a cheap external secondary source for forecasting material costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-14", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about secondary data is FALSE?",
      options: [
        "It may have been collected using methods the user cannot check",
        "It can usually be obtained quickly",
        "It is collected for the purpose of the user's current investigation",
        "It may need adjusting before its categories and period fit the user's problem"
      ],
      answer: 2,
      wrong: { 0: "This is true: the user did not design the collection, so may not know how it was done.", 1: "This is true: it already exists, so it is quick to obtain.", 3: "This is true: its categories, period or area may differ from what the user needs." },
      why: "Secondary data was collected earlier for some other purpose; data collected for the current investigation is primary. So the statement that it is collected for the user's purpose is false.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-15", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Jun Park is preparing a sales forecast for Fernhill Pet Supplies. He finds two figures for the size of the national pet food market: one on an anonymous blog, the other in a trade association's annual survey of its members. Which figure should he prefer?",
      options: [
        "The blog's, because online data is more up to date",
        "The trade association's, because its source and method can be checked",
        "Either, because all published data is equally reliable",
        "The trade association's, because published data is always correct"
      ],
      answer: 1,
      wrong: { 0: "An anonymous source cannot be checked, however recent it is.", 2: "Reliability depends on who published the data and how it was collected.", 3: "No published data is always correct; even good sources can be dated or use unsuitable definitions." },
      why: "With published and online data the user must judge the source: a named body with a stated method can be checked, while an anonymous blog may be inaccurate or biased.",
      rev: ['solve', 'fact']
    },

    // a2c: the costs of capturing data
    {
      id: "a2c-01", o: "a2c", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following a direct or an indirect cost of capturing data?",
      rows: [
        "Buying sensors to fit to each machine",
        "Wages of clerks who key in purchase invoices",
        "Managers' time lost reading reports full of data they do not need",
        "A poor pricing decision made because the data was wrong"
      ],
      cols: ["Direct cost", "Indirect cost"],
      answer: [0, 0, 1, 1],
      why: "Equipment and the staff time to capture data are direct costs. Wasted management time and poor decisions are consequences of having the data, so they are indirect costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-02", o: "a2c", type: "num", marks: 2, diff: 1,
      stem: "Lyndon Plastics plans to fit sensors to its moulding machines to capture running data. The costs are shown in the table. What is the total cost of capturing the data in the first year, to the nearest $?",
      table: {
        caption: "Lyndon Plastics: sensor project",
        head: ["Item", "Cost"],
        rows: [
          ["Sensors", "40 at $150 each"],
          ["Installation (once)", "$1,200"],
          ["Data platform subscription", "$200 a month"]
        ]
      },
      answer: { value: 9600, dp: 0, unit: "$" },
      steps: [
        "Sensors: 40 x $150 = $6,000.",
        "Installation: $1,200.",
        "Subscription for a year: $200 x 12 = $2,400.",
        "Total: 6,000 + 1,200 + 2,400 = $9,600."
      ],
      why: "The cost of capturing data includes the equipment, putting it in and the running cost for the whole period, here 12 months of subscription.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-03", o: "a2c", type: "num", marks: 2, diff: 2,
      stem: "Ashdown Wholesale receives 12,000 paper invoices a year. Each takes a clerk 3 minutes to key in, and clerks are paid $18 an hour. What is the annual staff cost of capturing the invoice data, to the nearest $?",
      answer: { value: 10800, dp: 0, unit: "$" },
      steps: [
        "Minutes: 12,000 x 3 = 36,000 minutes.",
        "Hours: 36,000 / 60 = 600 hours.",
        "Cost: 600 x $18 = $10,800."
      ],
      why: "Staff time spent collecting and entering data is a direct cost of capturing it: time taken x rate per hour, after turning minutes into hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-04", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Marlow Leisure runs a postal survey of its members. Designing the survey costs $3,000, and printing and postage cost $2 for each of the 500 questionnaires sent. 40% are returned, all usable. What is the cost per usable response?",
      options: ["$5", "$8", "$15", "$20"],
      answer: 3,
      wrong: { 0: "$5 uses only printing and postage ($1,000 / 200) and leaves out the design cost.", 1: "$8 divides the total cost by questionnaires sent ($4,000 / 500), not by usable responses.", 2: "$15 uses only the design cost ($3,000 / 200) and leaves out printing and postage." },
      why: "Total cost = 3,000 + (500 x 2) = $4,000. Usable responses = 500 x 40% = 200. Cost per usable response = 4,000 / 200 = $20.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-05", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an indirect cost of capturing data?",
      options: [
        "Time lost when staff are swamped by more data than they can use",
        "The licence fee for data collection software",
        "The fee paid to a market research agency",
        "Salaries of staff who enter collected data into the costing system"
      ],
      answer: 0,
      wrong: { 1: "A software licence is spent on capturing data, so it is a direct cost.", 2: "A research fee is paid to collect data, so it is a direct cost.", 3: "Data entry wages are spent capturing data, so they are a direct cost." },
      why: "Information overload is a consequence of having too much data: the wasted time is an indirect cost, not money spent on capturing the data itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-06", o: "a2c", type: "mr", marks: 2, diff: 2,
      stem: "Kestrel Travel plans a customer survey run by an outside agency. Which TWO of the following are direct costs of capturing the survey data?",
      options: [
        "Sales lost because a decision was delayed while waiting for results",
        "The fee paid to the agency that runs the survey",
        "A wrong decision based on a biased sample",
        "The cost of printing and posting the questionnaires",
        "Managers' time spent reading answers they do not need"
      ],
      answer: [1, 3],
      wrong: { 0: "Lost sales from delay are a consequence, so an indirect cost.", 2: "A poor decision caused by the data is an indirect cost.", 4: "Time wasted on unneeded data is an indirect cost (information overload)." },
      why: "Direct costs are spent on capturing the data itself: agency fees, printing and postage. Delays, wasted time and poor decisions follow from the data, so they are indirect.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-07", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "A business should capture an item of data only when ________.\nWhich words correctly complete this sentence?",
      options: [
        "it can be captured automatically at no cost",
        "the benefit it brings is greater than its cost",
        "financial reporting standards require it",
        "it is the most detailed data available"
      ],
      answer: 1,
      wrong: { 0: "Little data is truly free, and data worth more than it costs should be captured even when it is not.", 2: "Management information is not governed by financial reporting standards; it is captured for decisions.", 3: "More detail adds cost and overload; it is worth having only if decisions use it." },
      why: "Data is worth capturing when the better decisions it allows are worth more than the direct and indirect costs of capturing it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-08", o: "a2c", type: "num", marks: 2, diff: 2,
      stem: "Selby Retail subscribes to an online market data service at $250 a month. An analyst, paid $30 an hour, spends 5 hours a week extracting the data, for 48 working weeks a year. What is the total annual cost of capturing this data, to the nearest $?",
      answer: { value: 10200, dp: 0, unit: "$" },
      steps: [
        "Subscription: $250 x 12 = $3,000.",
        "Analyst hours: 5 x 48 = 240 hours.",
        "Analyst cost: 240 x $30 = $7,200.",
        "Total: 3,000 + 7,200 = $10,200."
      ],
      why: "The cost of capturing data includes staff time as well as money paid out; both must be put on the same annual basis before adding.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-09", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "Quarry Lane Foods needs data on the market for oat drinks and has two ways to get it. By how much does the cost of Option B exceed the cost of Option A?",
      table: {
        caption: "Quarry Lane Foods: ways to get market data",
        head: ["", "Option A: buy a published report", "Option B: commission a survey"],
        rows: [
          ["Price paid", "$4,500", "$9,000"],
          ["Analyst time", "20 hours", "10 hours"],
          ["Analyst rate", "$40 an hour", "$40 an hour"]
        ]
      },
      options: ["$3,700", "$4,100", "$4,500", "$4,900"],
      answer: 1,
      wrong: { 0: "$3,700 leaves out the analyst cost of Option B (9,000 - 5,300).", 2: "$4,500 compares only the prices paid and ignores analyst time.", 3: "$4,900 leaves out the analyst cost of Option A (9,400 - 4,500)." },
      why: "Option A = 4,500 + (20 x 40) = $5,300. Option B = 9,000 + (10 x 40) = $9,400. Difference = 9,400 - 5,300 = $4,100. Staff time is part of each option's cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-10", o: "a2c", type: "num", marks: 2, diff: 2,
      stem: "Brookfield Couriers can fit trackers to its 20 vans at a running cost of $600 a van per year, plus a route-planning data service at $6,000 a year. The data would let it plan routes that cut its annual fuel bill of $300,000 by 8%. What is the annual net benefit of capturing the data, to the nearest $?",
      answer: { value: 6000, dp: 0, unit: "$" },
      steps: [
        "Tracker cost: 20 x $600 = $12,000.",
        "Total cost: 12,000 + 6,000 = $18,000.",
        "Fuel saving: $300,000 x 8% = $24,000.",
        "Net benefit: 24,000 - 18,000 = $6,000."
      ],
      why: "Data is worth capturing when its benefit exceeds its cost. Here the fuel saving is $6,000 a year more than the cost of the trackers and service.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-11", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Rhea Patel is finance manager at Calder Print. Since a new system was installed, her team spends two days a month searching a 40-page monthly report for the five figures they actually use. How is this time best described?",
      options: [
        "A direct cost: the price paid for the system",
        "A benefit, because more data improves decisions",
        "An indirect cost caused by information overload",
        "A direct cost of storing the system's data"
      ],
      answer: 2,
      wrong: { 0: "The purchase price is a separate, direct cost; the time lost is not part of it.", 1: "Data no one uses brings no benefit; it only costs time.", 3: "Storage is a separate direct cost; this is time wasted sorting data." },
      why: "Time wasted dealing with unnecessary information is an indirect cost of data: it follows from having too much of it, not from the money spent capturing it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-12", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the costs of capturing data true or false?",
      rows: [
        "Once installed, automatic data capture has no further cost.",
        "The licence fee for data capture software is a direct cost.",
        "Managers' time wasted on reports they do not need is a direct cost.",
        "Keeping captured data stored and secure adds to its cost."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Automatic capture still has running costs: subscriptions, maintenance, storage and security. A software licence is money spent on capturing data, so it is direct. Time wasted on unneeded reports follows from having the data (information overload), so it is indirect.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-13", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "A clerk at Denholm Textiles reads the factory's 60 utility meters by hand every week. Each reading takes 2 minutes and the clerk is paid $24 an hour. The factory works 50 weeks a year. Smart meters that send readings automatically would cost $1,500 a year to rent. What is the annual saving from switching to smart meters?",
      options: ["$900", "$996", "$2,400", "$3,900"],
      answer: 0,
      wrong: { 1: "$996 uses 52 weeks instead of the 50 weeks the factory works.", 2: "$2,400 is the cost of manual reading; it leaves out the smart meter rental.", 3: "$3,900 adds the rental to the manual cost instead of subtracting it." },
      why: "Manual: 60 x 2 = 120 minutes = 2 hours a week; 2 x 50 = 100 hours x $24 = $2,400 a year. Saving = 2,400 - 1,500 = $900.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-14", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) The cost of capturing data includes staff time as well as money spent on equipment.\n(2) Capturing more data always leads to better decisions.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is false, so the answer is the reverse.", 2: "Statement 2 is false: data beyond what decisions need adds cost and can cause information overload.", 3: "Statement 1 is correct: staff time to collect and enter data is a direct cost." },
      why: "Capturing data costs both money and staff time. Extra data helps only if a decision uses it; otherwise it adds cost and can hide what matters.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-15", o: "a2c", type: "mr", marks: 2, diff: 2,
      stem: "Hollins Care Homes wants to cut what it spends on capturing data without making its decisions worse. Which TWO actions would help?",
      options: [
        "Keying in every record twice to check it",
        "Capturing only the data its decisions need",
        "Taking sensor readings as often as the sensors allow",
        "Commissioning a new survey for each decision",
        "Using existing secondary data where it is fit for purpose"
      ],
      answer: [1, 4],
      wrong: { 0: "Keying twice doubles the staff cost of capture.", 2: "Readings more frequent than decisions need add storage and analysis cost with no benefit.", 3: "New surveys are primary data, the dearest kind; suitable secondary data is cheaper." },
      why: "Capture costs fall when only useful data is collected and when data others have already collected can be reused, provided it fits the decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-16", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Hedda runs the warehouse at Tolland Ltd. Since a new system was installed, pickers scan the barcode on every item they pick, the data goes to a server, analysts build a weekly stock report from it, and managers read the report each Monday. Which of these is a cost of capturing the data, rather than of processing or reporting it?",
      options: ["Pickers' time scanning each item picked","Analysts' time building the weekly report","Managers' time reading and acting on it","Server time producing the stock valuation"],
      answer: 0,
      wrong: {"1":"Building the report uses data already captured: it is a reporting cost.","2":"Reading the report is a cost of using the information, after capture.","3":"Running the valuation processes data already held on the server."},
      why: "Capture is the act of recording data at its source; here the pickers' scanning. Processing, analysing and reporting come later and are costs of using the data, not of capturing it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-17", o: "a2c", type: "num", marks: 2, diff: 2,
      stem: "At Dunmore Ltd, 1,200 supplier invoices arrive a week. Each is first read by invoice-scanning software, which costs $90 a week, and a clerk then keys in the details the software cannot read, taking 2 minutes an invoice. Clerks are paid $18 an hour. A supervisor, paid $30 an hour, spends 5 hours a week analysing the invoice data for a report. What is the weekly cost of capturing the invoice data? Give your answer to the nearest $.",
      answer: {"value":810,"dp":0,"unit":"$"},
      steps: [
        "Keying in: 1,200 x 2 minutes = 2,400 minutes = 40 hours.",
        "Clerks' cost = 40 x $18 = $720.",
        "Scanning software = $90.",
        "Capture cost = $720 + $90 = $810; the supervisor's analysis is a later reporting cost and is left out."
      ],
      why: "Capture costs are those of recording the data: the clerks' keying time and the scanning software. Analysing data already captured is a processing and reporting cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-16", o: "a2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the sources of data true or false?",
      rows: ["Readings from sensors on a production line are machine data","Records of sales made at the tills are transaction data","Reviews customers post online are human-sourced data"],
      cols: ["True","False"],
      answer: [0,0,0],
      why: "All three are true: sensors and machines create machine data, business events such as sales create transaction data, and people's posts, messages and reviews are human-sourced data.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-16", o: "a2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are secondary data for Hollin Stores, a chain of shops?",
      options: ["Time studies of its checkout staff by its own team","A trade association's published survey of the retail sector","A questionnaire Hollin sends to its own customers","Government population statistics for the towns it trades in"],
      answer: [1,3],
      wrong: {"0":"Data gathered first-hand by Hollin's own team is primary.","2":"Hollin collects this itself for its own purpose: primary data."},
      why: "Secondary data was collected by someone else for another purpose and is reused; primary data is collected first-hand for the purpose in hand.",
      rev: ['solve', 'fact']
    }
  ]
};
