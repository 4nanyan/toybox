// ACCA PM part A3: Big data and data analytics. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).a3 = {
  lessons: {
    a3a: {
      cap: "The five Vs",
      tldr: "Big data is data too large, fast and varied for ordinary tools; veracity asks if it can be trusted, value if it is worth having.",
      icon: "layers",
      points: [
        { h: "What big data is", t: "Data sets so large, fast-moving and varied that ordinary databases and spreadsheets cannot store or analyse them. They come from sensors, websites, apps, social media, cards and machines." },
        { h: "Volume", t: "The sheer **amount** of data: millions of transactions, clicks or sensor readings, measured in terabytes and more. It needs new ways to store and process it." },
        { h: "Velocity", t: "The **speed** at which data arrives and must be handled, often in **real time**: card payments checked for fraud as they happen, a website changing prices by the minute." },
        { h: "Variety", t: "The many **forms** data takes: **structured** data in tables, and **unstructured** data such as text, emails, images, video, voice and social media posts." },
        { h: "Veracity", t: "How far the data can be **trusted**: its accuracy, completeness and freedom from bias, duplicates and fakes. Data of poor veracity leads to wrong conclusions." },
        { h: "Value", t: "What the data is **worth** to the business: the better decisions, savings or revenue it makes possible. Data that is collected but never turned into action has no value." },
        { h: "Using the Vs", t: "The first three Vs describe the **challenge** of handling the data; veracity and value ask whether it is **worth** handling. A business should collect data for a purpose, not for its own sake." }
      ],
      visual: {
        kind: "compare", title: "The five Vs of big data",
        cols: ["The question it asks", "Example"],
        rows: [
          { h: "Volume", cells: ["How much data is there?", "Every click on a busy website"] },
          { h: "Velocity", cells: ["How fast does it arrive?", "Card payments checked as made"] },
          { h: "Variety", cells: ["What forms does it take?", "Tables, reviews, photos, sensor feeds"] },
          { h: "Veracity", cells: ["Can it be trusted?", "Fake reviews, duplicate records"] },
          { h: "Value", cells: ["What is it worth to us?", "Lower stock losses, better prices"] }
        ]
      },
      terms: [
        { t: "Big data", d: "Data sets so large, fast-moving and varied that ordinary tools cannot store or analyse them." },
        { t: "Volume", d: "In big data, the very large amount of data being produced and stored." },
        { t: "Velocity", d: "In big data, the speed at which data is produced and must be processed, often in real time." },
        { t: "Variety", d: "In big data, the range of forms data comes in, structured and unstructured." },
        { t: "Veracity", d: "In big data, how accurate and trustworthy the data is." },
        { t: "Unstructured data", d: "Data not held in set fields and tables, such as text, images, video and voice." }
      ],
      traps: [
        { wrong: "Big data simply means a lot of data.", right: "Volume is one V; speed, variety, trustworthiness and value matter too." },
        { wrong: "Velocity is how quickly the data grows over the years.", right: "Velocity is how fast data arrives and must be processed, often in real time." },
        { wrong: "More data is always more valuable.", right: "Value comes only from data that leads to better decisions or actions." },
        { wrong: "Veracity is the variety of sources.", right: "Veracity is whether the data can be trusted." }
      ],
      check: { q: "Which V of big data is about whether the data can be trusted?", options: ["Velocity", "Veracity", "Variety"], answer: 1, why: "Veracity is the accuracy and trustworthiness of the data." }
    },
    a3b: {
      cap: "The data pyramid",
      tldr: "Data becomes information with context, knowledge with understanding and wisdom with judgement: each level up is smaller and worth more.",
      icon: "layers",
      points: [
        { h: "Data", t: "The base: raw, unprocessed **facts and figures** with no context, such as a list of till transactions or sensor readings. Plentiful, but meaningless on its own." },
        { h: "Information", t: "Data **processed** and analysed so it has meaning, and **relationships, trends and patterns** show: sales by store and week, or a link between one product and one group of customers." },
        { h: "Knowledge", t: "Information analysed further to establish **how the links found can be applied**: exactly which customers buy the product, when, and which features they favour." },
        { h: "Wisdom", t: "The top: the insights from knowledge used with **judgement** to make informed decisions, which is where **value is added**: launch a bundle aimed at those customers." },
        { h: "Shape of the pyramid", t: "Volume **falls** and value **rises** going up. A great deal of data supports a little wisdom; each step up needs more human understanding." },
        { h: "What it is for", t: "It shows that collecting data is only the start: value is added by turning it into information, knowledge and wise decisions. Systems and analysts must move data **up** the pyramid." },
        { h: "Where tools help", t: "Systems and analytics do most of the work from data to information and help reach knowledge. Wisdom still depends largely on **people**: managers' experience and judgement." }
      ],
      visual: {
        kind: "flow", title: "Up the big data pyramid",
        steps: [
          { h: "Data", t: "Raw facts: 2 million card payments" },
          { h: "Information", t: "Pattern found: rain cuts town-centre sales" },
          { h: "Knowledge", t: "Applied: which stores, hours and staff" },
          { h: "Wisdom", t: "Judged: shift staff on rainy days" }
        ]
      },
      terms: [
        { t: "Data", d: "Raw facts and figures that have not been processed or given context." },
        { t: "Information", d: "Data processed and analysed so that it has meaning, showing relationships, trends or patterns." },
        { t: "Knowledge", d: "Information analysed further to establish how the relationships and patterns found can be applied." },
        { t: "Wisdom", d: "Using the insights from knowledge, with judgement, to make informed decisions that add value." },
        { t: "Big data pyramid", d: "A model showing data turned into information, knowledge and wisdom, with less volume and more value at each level." }
      ],
      traps: [
        { wrong: "Wisdom is at the base because it is most important.", right: "Data is the base; wisdom sits at the top, smallest in volume and highest in value." },
        { wrong: "Spotting a pattern or link is knowledge.", right: "ACCA puts relationships, trends and patterns at the information stage; knowledge is establishing how they can be applied." },
        { wrong: "Information and knowledge are the same.", right: "Information shows what the data means and the patterns in it; knowledge works out how to use them." },
        { wrong: "Collecting more data creates wisdom.", right: "Wisdom needs processing, understanding and judgement, not just more data." },
        { wrong: "Software takes data all the way to wisdom.", right: "Tools help most at the lower levels; wisdom relies on human judgement." }
      ],
      check: { q: "Sales figures sorted into a weekly report by store are an example of what?", options: ["Data", "Information", "Wisdom"], answer: 1, why: "The raw sales have been processed and given context, which makes them information." }
    },
    a3c: {
      cap: "Using big data",
      tldr: "Data mining and analytics find patterns in big data that improve pricing, marketing, operations, risk control and performance measurement.",
      icon: "search",
      points: [
        { h: "Data analytics", t: "Examining data, often with statistical models and software, to find **patterns** and draw **conclusions** that support decisions." },
        { h: "Data mining", t: "Searching large data sets for **hidden patterns**: **association** (items bought together), **classification** (sorting into known groups), **clustering** (finding new groups), sequences, forecasting and outliers." },
        { h: "Customers and marketing", t: "Knowing customers better: segmenting them, **personalised** offers and recommendations, spotting customers likely to leave, measuring which campaigns work." },
        { h: "Pricing", t: "**Dynamic pricing** changes prices with demand, time and competitors' prices, as airlines, hotels and ride services do." },
        { h: "Operations", t: "Forecasting demand to set inventory and staffing, **predictive maintenance** from sensor data, optimising routes and supply chains, cutting waste." },
        { h: "Risk and control", t: "Detecting **fraud** and unusual transactions as they happen, scoring credit risk, and monitoring performance in real time against targets." },
        { h: "Benefits", t: "Better and faster decisions, lower costs, more revenue, new products and services, closer customer relationships and a **competitive advantage** that rivals find hard to copy." },
        { h: "For management accountants", t: "Richer, more timely performance measures, forecasts and budgets built on more data, and more accurate costing and pricing information." }
      ],
      visual: {
        kind: "compare", title: "Data mining techniques",
        cols: ["Finds", "Example"],
        rows: [
          { h: "Association", cells: ["Items that occur together", "Buyers of paint also buy brushes"] },
          { h: "Classification", cells: ["Which known group a case fits", "Loan applicant: low or high risk"] },
          { h: "Clustering", cells: ["New groups with similar features", "Customer segments nobody had defined"] },
          { h: "Sequence", cells: ["Events that follow one another", "Viewing a page, then buying"] },
          { h: "Forecasting", cells: ["Future values from patterns", "Next month's demand by product"] }
        ]
      },
      terms: [
        { t: "Data analytics", d: "Examining data to find patterns and draw conclusions that support decisions." },
        { t: "Data mining", d: "Searching large data sets with software to find patterns and relationships that were not known." },
        { t: "Dynamic pricing", d: "Changing prices often, even minute by minute, in response to demand, time and competitors' prices." },
        { t: "Predictive maintenance", d: "Using data from machines to forecast when a part will fail, so it is repaired just before." },
        { t: "Clustering", d: "A data mining technique that groups similar cases together without deciding the groups in advance." }
      ],
      traps: [
        { wrong: "Data mining tests a pattern a manager has already guessed.", right: "Data mining searches for patterns not known in advance." },
        { wrong: "Classification and clustering are the same.", right: "Classification sorts into known groups; clustering finds new groups." },
        { wrong: "Big data is only useful to marketing.", right: "It helps pricing, operations, risk control, costing and performance measurement too." },
        { wrong: "Analytics guarantees better decisions.", right: "It helps only if the data is sound and the findings are acted on with judgement." }
      ],
      check: { q: "A supermarket finds that shoppers who buy barbecue charcoal often also buy burgers. Which data mining technique is this?", options: ["Association", "Clustering", "Classification"], answer: 0, why: "Association finds items or events that occur together." }
    },
    a3d: {
      cap: "Kinds of analytics",
      tldr: "Descriptive says what happened, diagnostic why, predictive what will happen, and prescriptive what to do about it.",
      icon: "growth",
      points: [
        { h: "Descriptive", t: "**What happened?** Summaries of past data: reports, dashboards, totals, averages, variances. The most common kind and the simplest; most management reports are descriptive." },
        { h: "Diagnostic", t: "**Why did it happen?** Digging into causes: drill-down, comparing groups, correlation, root-cause analysis of a variance or a fall in sales." },
        { h: "Predictive", t: "**What is likely to happen?** Models that use past patterns to forecast: regression, time series, machine learning, such as demand next month or which customers will leave." },
        { h: "Prescriptive", t: "**What should we do?** Recommending the best action by testing options against a goal: optimisation, simulation, automated recommendations." },
        { h: "Rising value and difficulty", t: "Moving from descriptive to prescriptive needs more data, skill and technology, and gives more value for decisions." },
        { h: "Hindsight to foresight", t: "Descriptive and diagnostic analytics look **back** (hindsight and insight). Predictive and prescriptive look **forward** (foresight) and support planning." },
        { h: "Telling them apart", t: "Ask what question the analysis answers. A forecast alone is predictive; a forecast that leads to a recommended action is prescriptive." }
      ],
      visual: {
        kind: "flow", title: "From hindsight to foresight",
        steps: [
          { h: "Descriptive", t: "What happened? Sales fell 8% last quarter" },
          { h: "Diagnostic", t: "Why? A rival cut prices in two regions" },
          { h: "Predictive", t: "What next? A further 5% fall is likely" },
          { h: "Prescriptive", t: "What to do? Price match in those regions" }
        ]
      },
      terms: [
        { t: "Descriptive analytics", d: "Analysis that summarises past data to show what happened." },
        { t: "Diagnostic analytics", d: "Analysis that looks into data to find why something happened." },
        { t: "Predictive analytics", d: "Analysis that uses patterns in past data to forecast what is likely to happen." },
        { t: "Prescriptive analytics", d: "Analysis that recommends the best action to take to reach a goal." }
      ],
      traps: [
        { wrong: "A forecast is prescriptive analytics.", right: "A forecast is predictive; prescriptive analytics recommends an action." },
        { wrong: "A variance report explains why costs rose.", right: "It is descriptive; finding the cause is diagnostic." },
        { wrong: "Prescriptive analytics is the most common kind.", right: "Descriptive is the most common; prescriptive is the hardest and least used." },
        { wrong: "Predictive analytics tells you what will certainly happen.", right: "It gives what is likely, with uncertainty." }
      ],
      check: { q: "A report showing last month's sales by region is which kind of analytics?", options: ["Descriptive", "Predictive", "Prescriptive"], answer: 0, why: "It summarises what has happened: descriptive analytics." }
    },
    a3e: {
      cap: "Big data risks",
      tldr: "Big data brings cost, skills gaps, poor data, security and privacy risks, ethical questions and false patterns.",
      icon: "warning",
      points: [
        { h: "Cost", t: "Storage, processing power, software and specialist staff are expensive, and the benefits are uncertain and often slow to arrive. The project still needs a cost-benefit case." },
        { h: "Skills and culture", t: "Data scientists and analysts are scarce. Managers used to judgement may distrust the findings, or trust them blindly; both waste the investment." },
        { h: "Data quality", t: "Poor **veracity**: errors, gaps, duplicates, bias and fake data lead to wrong conclusions. Joining data from **old systems** that do not fit together is hard." },
        { h: "Security", t: "Large stores of valuable data attract hackers and **ransomware**. A breach brings fines, compensation, lost business and reputational damage." },
        { h: "Privacy and the law", t: "Personal data must be collected and used lawfully, for stated purposes, kept no longer than needed and kept secure. Customers may object to being tracked." },
        { h: "Ethics", t: "Uses can be lawful but still unfair or intrusive: profiling, prices that exploit vulnerable customers, algorithms that discriminate. Reputation depends on using data responsibly." },
        { h: "False patterns", t: "In huge data sets, some correlations appear by chance. **Correlation is not causation**: acting on a spurious pattern wastes money." },
        { h: "Overload and focus", t: "More data can bury what matters. Analysis should start from the decisions the business needs to make." }
      ],
      visual: {
        kind: "compare", title: "Risks and responses",
        cols: ["Risk", "Response"],
        rows: [
          { h: "Cost", cells: ["Large spend, uncertain return", "Cost-benefit case, start small"] },
          { h: "Skills", cells: ["Scarce analysts, distrustful managers", "Recruit, train, involve users"] },
          { h: "Quality", cells: ["Errors, bias, systems that clash", "Data governance, cleansing, checks"] },
          { h: "Security", cells: ["Hacking, ransomware, breaches", "Encryption, access control, backups"] },
          {
            h: "Privacy and ethics",
            cells: ["Breaking the law, losing trust", "Consent, purpose limits, ethics review"]
          },
          { h: "False patterns", cells: ["Acting on chance correlations", "Test causes, apply judgement"] }
        ]
      },
      terms: [
        { t: "Data governance", d: "The rules, roles and checks an organisation uses to keep its data accurate, secure and properly used." },
        { t: "Spurious correlation", d: "Two variables that appear to move together by chance or because of a third factor, not because one causes the other." },
        { t: "Ransomware", d: "Malicious software that locks an organisation's data and demands payment to release it." },
        { t: "Legacy system", d: "An older computer system still in use, which may be hard to link with newer ones." }
      ],
      traps: [
        { wrong: "If it is legal, any use of customer data is fine.", right: "Lawful uses can still be unethical and damage trust." },
        { wrong: "A strong correlation proves cause and effect.", right: "Correlation can be chance or due to a third factor; causes must be tested." },
        { wrong: "Big data removes the need for managers' judgement.", right: "Findings still need judgement to interpret and apply them." },
        { wrong: "More data always reduces risk.", right: "More data raises security, privacy and quality risks of its own." }
      ],
      check: {
        q: "Ice cream sales and sunburn cases rise together. What is the risk in concluding that ice cream causes sunburn?",
        options: ["Confusing correlation with causation", "Breaking data protection law", "Ransomware"],
        answer: 0,
        why: "Both rise with sunny weather, a third factor; correlation does not prove one causes the other."
      }
    }
  },
  questions: [
    {
      id: "a3a-01", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "For each feature of the data held by Tolland Rail Ltd, identify which V of big data it chiefly describes.",
      rows: [
        "Train sensors send 50,000 readings a second, which must be checked as they arrive",
        "Data includes ticket sales tables, passenger complaint emails and CCTV video",
        "Many passenger survey answers are incomplete and some are duplicated",
        "Ten years of journeys add up to billions of records"
      ],
      cols: ["Volume", "Velocity", "Variety", "Veracity"],
      answer: [1, 2, 3, 0],
      why: "Readings that must be handled as they arrive are velocity. Tables, emails and video are variety. Incomplete and duplicated answers are a veracity problem. Billions of records are volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-02", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Halloran Bank Ltd checks each card payment for signs of fraud in the fraction of a second before it is approved. Which V of big data does this chiefly illustrate?",
      options: ["Volume", "Velocity", "Variety", "Value"],
      answer: 1,
      wrong: { 0: "Volume is the amount of data; the point here is the speed of handling it.", 2: "Variety is the range of forms; card payments are one form.", 3: "Value is what the data is worth; the feature described is speed." },
      why: "Velocity is the speed at which data arrives and must be processed, here in real time as each payment is made.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-03", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "The trustworthiness of data, including its accuracy and freedom from bias, is the big data feature called ________. Which word correctly completes this sentence?",
      options: ["variety", "volume", "veracity", "velocity"],
      answer: 2,
      wrong: { 0: "Variety is the range of forms data takes.", 1: "Volume is the amount of data.", 3: "Velocity is the speed of data." },
      why: "Veracity asks whether data can be trusted; poor veracity leads to wrong conclusions.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-04", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are examples of unstructured data?",
      options: [
        "Customers' reviews written on a website",
        "A table of invoice numbers and amounts",
        "Recorded calls to a help line",
        "A payroll file of employee numbers and pay",
        "A spreadsheet of stock codes and quantities"
      ],
      answer: [0, 2],
      wrong: { 1: "A table with set fields is structured data.", 3: "A payroll file in set fields is structured data.", 4: "Codes and quantities in columns are structured." },
      why: "Unstructured data has no set fields: free text and voice recordings must be analysed differently from tables.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-05", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Barrowby Retail Ltd has collected every click on its website for five years but has never used the data in any decision. Which V of big data is most clearly missing?",
      options: ["Volume", "Variety", "Velocity", "Value"],
      answer: 3,
      wrong: { 0: "Five years of clicks is a large volume.", 1: "The issue is not the range of data forms.", 2: "The issue is not the speed of the data." },
      why: "Value comes only when data is turned into better decisions or actions. Data stored but never used is a cost with no value.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-06", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the five Vs of big data true or false?",
      rows: [
        "Velocity refers to how fast data must be processed.",
        "Variety refers to whether the data is accurate.",
        "A large volume of data guarantees that it has value.",
        "Fake online reviews reduce the veracity of review data."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Velocity is speed. Variety is the range of forms; accuracy is veracity. Volume does not guarantee value. Fake reviews make the data less trustworthy, lowering veracity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-07", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Variety in big data includes text, images and video as well as tables. 2: Volume alone is enough to make a data set big data. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong and statement 1 is right.", 2: "Statement 2 is wrong: big data is also defined by speed, variety and the other Vs.", 3: "Statement 1 is right: variety covers unstructured forms." },
      why: "Big data is described by several features together, not size alone. Variety includes unstructured forms such as text, images and video.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-08", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Megan, analyst at Corsley Foods Ltd, finds that the same customers appear several times in the loyalty data under slightly different names. Which V of big data does this problem affect most?",
      options: ["Volume", "Veracity", "Velocity", "Variety"],
      answer: 1,
      wrong: { 0: "Duplicates add to volume, but the harm is to trust in the data.", 2: "Velocity is about speed, not duplicates.", 3: "Variety is about forms of data." },
      why: "Duplicates make counts and customer analysis wrong, so the data is less trustworthy: a veracity problem.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-09", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following data streams at Carnforth Media Ltd best show high velocity?",
      options: [
        "Mentions of its brands on social media, tracked minute by minute",
        "Viewers' clicks on its streaming site, analysed as they happen",
        "The annual staff survey",
        "A ten-year archive of invoices",
        "The quarterly management accounts"
      ],
      answer: [0, 1],
      wrong: { 2: "An annual survey arrives once a year: slow, not high velocity.", 3: "An archive is about volume; it is not arriving fast.", 4: "Quarterly accounts arrive four times a year." },
      why: "Velocity is the speed at which data arrives and must be handled. Live social media mentions and clicks analysed as they happen are high-velocity streams.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-10", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Kenwick Energy Ltd receives meter readings from two million homes every half hour. Which V of big data is chiefly shown by the number of readings stored?",
      options: ["Volume", "Variety", "Veracity", "Value"],
      answer: 0,
      wrong: { 1: "The readings are all one form of data.", 2: "Nothing is said about their accuracy.", 3: "Nothing is said about what they are worth." },
      why: "Two million readings every half hour add up to a very large amount of data: volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-11", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "A travel company wants to analyse customers' social media photos and posts alongside its booking tables. Which V of big data is the main challenge this adds?",
      options: ["Velocity", "Value", "Variety", "Volume"],
      answer: 2,
      wrong: { 0: "The issue is not speed of arrival.", 1: "Value is the hoped-for result, not the challenge added.", 3: "The main new difficulty is the different forms of data, not the amount." },
      why: "Photos and free-text posts are unstructured and differ from booking tables, so combining them is a variety challenge.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-12", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is the LEAST accurate description of big data?",
      options: [
        "Data arriving too fast for ordinary tools",
        "Data in many forms, much of it unstructured",
        "Data that is reliable because it is large",
        "Data in amounts too large for a spreadsheet"
      ],
      answer: 2,
      wrong: { 0: "This describes velocity, a feature of big data.", 1: "This describes variety, a feature of big data.", 3: "This describes volume, a feature of big data." },
      why: "Size does not make data reliable; veracity is a separate question, and large data sets often have serious quality problems.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-13", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "For each example from Fallowfield Insurance Ltd, identify which V of big data it chiefly illustrates.",
      rows: [
        "Using driving data from car sensors to price policies, cutting claims costs",
        "Claims arrive as forms, photos of damage and phone recordings",
        "Some telematics devices send wrong speed readings"
      ],
      cols: ["Variety", "Veracity", "Value"],
      answer: [2, 0, 1],
      why: "Lower claims from better pricing is value. Forms, photos and recordings are variety. Faulty readings reduce trust in the data: veracity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-14", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "What is the main reason ordinary spreadsheets and databases struggle with big data?",
      options: [
        "Big data is always confidential and must stay secret",
        "Its volume, speed and variety are beyond them",
        "Big data contains no numbers",
        "Big data is only ever held overseas"
      ],
      answer: 1,
      wrong: { 0: "Some big data is confidential, but that is not why the tools fail.", 2: "Big data includes numbers as well as other forms.", 3: "Where data is held is not what defines big data." },
      why: "Big data is too large, too fast and too varied for traditional tools, which is why it needs new storage and analysis methods.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-01", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "For each item at Rowan Garden Centres Ltd, identify its level in the big data pyramid.",
      rows: [
        "200,000 individual till transactions for the spring",
        "Analysis showing that compost sales double after the first warm weekend",
        "Establishing which stores and customer groups drive that rise, and how the link could be used in stock planning",
        "Deciding to move compost stock to the front of stores when a warm weekend is forecast"
      ],
      cols: ["Data", "Information", "Knowledge", "Wisdom"],
      answer: [0, 1, 2, 3],
      why: "Raw transactions are data; analysis that reveals a pattern is information; working out how the link can be applied is knowledge; the decision that uses it is wisdom, where value is added.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-02", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "In the big data pyramid, which level sits at the base?",
      options: ["Wisdom", "Data", "Information", "Knowledge"],
      answer: 1,
      wrong: { 0: "Wisdom sits at the top: smallest in volume and highest in value.", 2: "Information is the second level, built from data.", 3: "Knowledge is the third level." },
      why: "Raw data forms the broad base, which is processed into information, then knowledge and finally wisdom at the top.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-03", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the big data pyramid. 1: Moving up the pyramid, the volume falls and the value rises. 2: Software can take an organisation from data to wisdom without human judgement. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong and statement 1 is right.", 2: "Statement 2 is wrong: wisdom depends on human judgement.", 3: "Statement 1 is right: a lot of data supports a little wisdom." },
      why: "Each level up is smaller and worth more. Systems help most at the lower levels; wisdom needs managers' experience and judgement.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-04", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Abel, operations manager at Linthorpe Haulage Ltd, has had the delivery records analysed. The analysis shows a link: late deliveries rise sharply whenever one depot is short of drivers. He has not yet looked at which routes or shifts are affected or what could be done. At which stage of the big data pyramid is this finding?",
      options: ["Data", "Information", "Knowledge", "Wisdom"],
      answer: 1,
      wrong: { 0: "Data is the raw delivery records before analysis.", 2: "Knowledge would go further, establishing how the link can be applied: which routes and shifts, and what to change.", 3: "Wisdom would be the decision that uses the insight, such as hiring drivers." },
      why: "Analysing raw data to find relationships, trends or patterns, here a link between driver shortages and late deliveries, is the information stage.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-05", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Data that has been processed so that it has meaning for its user is ________. Which word correctly completes this sentence?",
      options: ["information", "knowledge", "wisdom", "data"],
      answer: 0,
      wrong: { 1: "Knowledge goes further, establishing how the patterns found can be applied.", 2: "Wisdom is judgement about what to do.", 3: "Data is raw, before processing." },
      why: "Processing raw data and putting it in context turns it into information.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-06", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following best describe the purpose of the big data pyramid?",
      options: [
        "Showing how value is added as data is turned into information, knowledge and wisdom",
        "Showing that collecting data is only the first step towards good decisions",
        "Showing that the more data is collected, the wiser decisions will be",
        "Ranking data storage methods by cost",
        "Showing which staff may see which data"
      ],
      answer: [0, 1],
      wrong: { 2: "The pyramid shows the opposite: data must be processed and understood; quantity alone does not make wisdom.", 3: "The pyramid is not about storage methods.", 4: "Access to data is a security matter, not what the pyramid shows." },
      why: "The pyramid shows data turned into ever more valuable forms: raw data is the start, and value comes from moving it up towards wise decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-07", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the big data pyramid true or false?",
      rows: [
        "Wisdom is the level with the greatest volume.",
        "Information is data given context and meaning.",
        "Relationships, trends and patterns in the data are first identified at the information stage.",
        "Each level up needs more human understanding."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Wisdom is the smallest level, at the top. Analysis that finds relationships and patterns gives information; knowledge establishes how to apply them; each step up relies more on people.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-08", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "The board of Pemberton Leisure Ltd decides to open its gyms an hour earlier, having understood that its busiest members are commuters who would come before work. Which level of the pyramid does the decision represent?",
      options: ["Data", "Information", "Knowledge", "Wisdom"],
      answer: 3,
      wrong: { 0: "Data is raw entry records.", 1: "Information is the processed attendance figures.", 2: "Knowledge is the understanding about commuters; the decision applies it." },
      why: "Wisdom is applying knowledge with judgement to decide what to do: here, changing opening hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-09", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Thornbury Water Ltd collects millions of sensor readings but its managers say they learn nothing from them. In terms of the big data pyramid, what is the problem?",
      options: [
        "It has too little data at the base",
        "Its data is not turned into information",
        "It has reached wisdom too quickly",
        "Its pyramid is the wrong way up, with wisdom at the base"
      ],
      answer: 1,
      wrong: { 0: "Millions of readings is plenty of data.", 2: "Without information and knowledge there can be no wisdom.", 3: "A wide base of data is the normal shape." },
      why: "Value comes from processing data into information and understanding it as knowledge. Readings that are only stored stay at the bottom of the pyramid.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-10", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an example of data rather than information?",
      options: [
        "A list of temperatures recorded each minute, with no labels",
        "A chart of average weekly temperature against heating costs",
        "A summary showing which sites used more energy than budget",
        "A report of energy cost per square metre by site"
      ],
      answer: 0,
      wrong: { 1: "A labelled chart of averages has been processed and given meaning.", 2: "A comparison with budget is processed information.", 3: "A cost per square metre by site is processed information." },
      why: "Raw readings with no context are data. The other items have been processed and given meaning for a user.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-11", o: "a3b", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO statements about moving up the big data pyramid at Kestrel Software Ltd are correct?",
      options: [
        "Analytics tools do most of the work in turning data into information",
        "Managers' experience matters most at the top of the pyramid",
        "The highest level can be bought ready-made as software",
        "Knowledge is simply a larger volume of information",
        "Value falls as data moves up the pyramid"
      ],
      answer: [0, 1],
      wrong: { 2: "Wisdom depends on judgement; it cannot be bought as software.", 3: "Knowledge is understanding, not more information.", 4: "Value rises as data moves up." },
      why: "Processing data into information is largely done by systems; at the top, judgement based on experience decides what to do.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-12", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is the LEAST accurate statement about the big data pyramid?",
      options: [
        "There is more data than information",
        "Wisdom is worth more than knowledge to decision makers",
        "Information is at a higher level than knowledge",
        "Data is the starting point"
      ],
      answer: 2,
      wrong: { 0: "This is accurate: the base is widest.", 1: "This is accurate: value rises going up.", 3: "This is accurate: data is the base." },
      why: "The order from the base is data, information, knowledge, wisdom, so knowledge sits above information, not below it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-13", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A weekly report of complaints by store is information. 2: A list of every complaint received, unsorted, is wisdom. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong and statement 1 is right.", 2: "Statement 2 is wrong: an unsorted list is raw data.", 3: "Statement 1 is right: sorting by store and week gives the data meaning." },
      why: "Sorting complaints by store and week makes information. An unsorted list of complaints is data, at the base of the pyramid.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-14", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Which level of the big data pyramid has the greatest volume?",
      options: ["Knowledge", "Information", "Wisdom", "Data"],
      answer: 3,
      wrong: { 0: "Knowledge is smaller than the information it comes from.", 1: "Information is a summary of a larger body of data.", 2: "Wisdom is the smallest level." },
      why: "Data forms the wide base: a great deal of it supports a little wisdom.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-01", o: "a3c", type: "match", marks: 2, diff: 2,
      stem: "For each finding at Ashby Home Stores Ltd, identify the data mining technique that produced it.",
      rows: [
        "Customers who buy paint usually buy brushes in the same visit",
        "Each new loan applicant is sorted into a low, medium or high risk band",
        "Software finds four customer groups nobody had defined before",
        "Next month's demand for each product line is estimated"
      ],
      cols: ["Association", "Classification", "Clustering", "Forecasting"],
      answer: [0, 1, 2, 3],
      why: "Items bought together are association. Sorting into known bands is classification. Finding new groups is clustering. Estimating future values is forecasting.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-02", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "Skyline Air Ltd changes its seat prices many times a day according to bookings so far, days left before the flight and rivals' fares. What is this use of big data called?",
      options: ["Dynamic pricing", "Predictive maintenance", "Data cleansing", "Target costing"],
      answer: 0,
      wrong: { 1: "Predictive maintenance forecasts machine failures.", 2: "Data cleansing corrects errors in data.", 3: "Target costing works back from a price to a cost; it does not move prices with demand." },
      why: "Dynamic pricing uses live data on demand and competitors to change prices frequently.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-03", o: "a3c", type: "mr", marks: 2, diff: 2,
      stem: "Brookhaven Engineering Ltd fits sensors to its machines that report vibration and temperature every second. Which TWO benefits is analysing this data most likely to bring?",
      options: [
        "Repairs carried out just before a part fails",
        "Less lost production from unexpected breakdowns",
        "No need for any maintenance staff",
        "A lower price for the machines",
        "Machines that never wear out"
      ],
      answer: [0, 1],
      wrong: { 2: "Staff still carry out the repairs; analysis tells them when.", 3: "Sensor data does not change what the machines cost to buy.", 4: "Parts still wear; analysis predicts when." },
      why: "Predictive maintenance forecasts failures from sensor data, so parts are replaced in time and unplanned downtime falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-04", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes data mining?",
      options: [
        "Copying data to a secure off-site store",
        "Entering data from paper forms into a system",
        "Deleting data that is no longer needed",
        "Searching big data sets for unknown patterns"
      ],
      answer: 3,
      wrong: { 0: "Copying off-site is a backup.", 1: "Entering data is input, not mining.", 2: "Deleting data is records management." },
      why: "Data mining uses software to dig through large data sets for patterns and relationships that were not known before.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-05", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Leona, management accountant at Draycott Stores Ltd, wants to use big data to improve the sales budget. Which use is most likely to help?",
      options: [
        "Sending the budget to more people",
        "Keeping every till receipt for ten years",
        "Asking each store manager to add 5% to last year's sales",
        "Forecasting demand using sales, weather and events"
      ],
      answer: 3,
      wrong: { 0: "Wider distribution does not improve the forecast.", 1: "Keeping data does nothing unless it is analysed.", 2: "A flat increase ignores the patterns the data could reveal." },
      why: "Analysing past sales with drivers such as weather and events gives more accurate, detailed demand forecasts for the budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-06", o: "a3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about big data and data analytics true or false?",
      rows: [
        "Data analytics can help detect fraud as transactions happen.",
        "Big data is useful only for marketing.",
        "Clustering sorts cases into groups decided in advance.",
        "Analytics can give performance measures more often and in more detail."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Real-time analysis can flag unusual transactions. Big data helps operations, pricing, risk and performance measurement too. Clustering finds new groups; sorting into known groups is classification. Analytics gives richer, timelier measures.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-07", o: "a3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are benefits a business may gain from big data and analytics?",
      options: [
        "A competitive advantage that rivals find hard to copy",
        "Closer relationships with customers through personalised offers",
        "No further need for budgets",
        "Freedom from data protection law",
        "Certainty about future sales"
      ],
      answer: [0, 1],
      wrong: { 2: "Analytics improves budgets; it does not replace them.", 3: "Big data increases the importance of complying with data protection law.", 4: "Forecasts reduce uncertainty but never remove it." },
      why: "Insight from a firm's own data is hard for rivals to copy, and knowing each customer allows personalised offers that build loyalty.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-08", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "A streaming service suggests films to each viewer based on what similar viewers watched. This is mainly an example of big data used for ________. Which words correctly complete this sentence?",
      options: ["predictive maintenance", "personalised recommendations", "inventory control", "fraud detection"],
      answer: 1,
      wrong: { 0: "Predictive maintenance concerns machines.", 2: "There is no inventory being controlled.", 3: "Nothing here is about spotting fraud." },
      why: "Using patterns in viewing data to suggest what each viewer is likely to enjoy is personalisation, which raises use and loyalty.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-09", o: "a3c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: Classification sorts cases into groups that are defined in advance. 2: Association finds items or events that tend to occur together. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: that is what association finds.", 1: "Statement 1 is also right: classification uses known groups.", 3: "Both statements describe the techniques correctly." },
      why: "Classification puts each case into a known group (such as risk bands); association finds things that go together (such as items in one basket).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-10", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Which use of big data would most help Goldcrest Insurance Ltd control the cost of claims?",
      options: [
        "Storing claim forms for longer",
        "Flagging claims whose patterns match known frauds",
        "Sending claims staff more reminder emails about claims each week",
        "Printing a monthly list of all claims"
      ],
      answer: 1,
      wrong: { 0: "Storing forms longer does not reduce claims costs.", 2: "More emails do not detect anything.", 3: "A printed list of all claims overloads readers and finds nothing." },
      why: "Analytics can compare each claim with patterns of known frauds and flag suspicious ones for investigation, cutting fraudulent payouts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-11", o: "a3c", type: "mr", marks: 2, diff: 2,
      stem: "How can big data help a management accountant at Wexford Cinemas Ltd? Select the TWO best answers.",
      options: [
        "Measuring performance by screen and showing time in near real time",
        "Setting ticket prices by demand for each film and time slot",
        "Removing the need to record costs",
        "Making every film profitable",
        "Stopping customers from going to rival cinemas"
      ],
      answer: [0, 1],
      wrong: { 2: "Costs still have to be recorded; analytics uses them.", 3: "Analytics cannot make a film people do not want profitable.", 4: "Analytics may help keep customers, but cannot stop them choosing rivals." },
      why: "Big data gives detailed, timely performance measures and supports pricing that reflects demand, both core uses for management accountants.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-12", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely use of data mining by a supermarket chain?",
      options: [
        "Finding products often bought together",
        "Grouping shoppers with similar habits",
        "Forecasting demand for each store",
        "Paying suppliers' invoices on time"
      ],
      answer: 3,
      wrong: { 0: "Finding products bought together is association, a typical use.", 1: "Grouping shoppers is clustering, a typical use.", 2: "Forecasting demand from patterns is a typical use." },
      why: "Paying invoices is routine transaction processing, not searching data for patterns.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-13", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "A delivery company analyses traffic, weather and past journey data to plan each van's route every morning. What is the main benefit?",
      options: [
        "Vans that never break down",
        "No further need for any delivery drivers",
        "Lower costs and more on-time deliveries",
        "Customers paying more for each parcel"
      ],
      answer: 2,
      wrong: { 0: "Route planning does not prevent breakdowns.", 1: "Drivers are still needed; their routes are better.", 3: "Better routes cut costs; they do not by themselves raise prices." },
      why: "Optimising routes with data cuts mileage and time, saving fuel and labour, and makes deliveries more reliable.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-14", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Data mining at Glenrose Bank Ltd finds that customers who open a savings account and then take out a loan within a year usually go on to ask for a credit card within the next six months. Which data mining technique has found this pattern?",
      options: ["Association", "Sequence analysis", "Classification", "Clustering"],
      answer: 1,
      wrong: { 0: "Association finds items that occur together at one time, such as in one basket; here the events follow one another in order.", 2: "Classification sorts cases into groups decided in advance; no groups are being assigned.", 3: "Clustering finds new groups of similar customers; this finds an order of events." },
      why: "Sequence analysis finds events that tend to follow one another over time, so the bank can offer the next product at the right moment.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-01", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "For each piece of analysis at Pickering Foods Ltd, identify the kind of analytics it is.",
      rows: [
        "A dashboard showing last month's sales by region",
        "Drilling into the figures to find that sales fell because a rival cut prices",
        "A model estimating that sales will fall a further 5% next quarter",
        "A model recommending the price for each region that maximises contribution"
      ],
      cols: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
      answer: [0, 1, 2, 3],
      why: "Showing what happened is descriptive; finding why is diagnostic; forecasting is predictive; recommending the best action is prescriptive.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-02", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Which kind of data analytics answers the question 'Why did it happen?'",
      options: ["Descriptive", "Prescriptive", "Predictive", "Diagnostic"],
      answer: 3,
      wrong: { 0: "Descriptive analytics shows what happened.", 1: "Prescriptive analytics recommends what to do.", 2: "Predictive analytics forecasts what is likely to happen." },
      why: "Diagnostic analytics digs into data to find the causes of what descriptive analytics has shown.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-03", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Roberta, finance manager at Halsey Ltd, uses a model that estimates which customers are likely to pay late next month. Which kind of analytics is this?",
      options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
      answer: 2,
      wrong: { 0: "Descriptive analytics reports what has happened.", 1: "Diagnostic analytics explains past events.", 3: "Prescriptive analytics would recommend actions, such as which customers to chase first." },
      why: "Estimating what is likely to happen from past patterns is predictive analytics.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-04", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A monthly variance report is an example of prescriptive analytics. 2: Predictive analytics tells a business with certainty what will happen. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: a variance report shows what happened, which is descriptive.", 1: "Statement 2 is wrong: predictions are estimates, with uncertainty.", 2: "Both statements are wrong." },
      why: "A variance report describes past results. Predictive analytics gives what is likely, not what is certain.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-05", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO kinds of analytics look forward rather than back?",
      options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
      answer: [2, 3],
      wrong: { 0: "Descriptive analytics summarises the past.", 1: "Diagnostic analytics explains the past." },
      why: "Predictive analytics forecasts what is likely; prescriptive recommends what to do. Both support future decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-06", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "A model at Carrbridge Logistics Ltd tests thousands of combinations of routes and loads and tells planners which to use to deliver everything at the lowest cost. Which kind of analytics is this?",
      options: ["Prescriptive", "Diagnostic", "Descriptive", "Predictive"],
      answer: 0,
      wrong: { 1: "Diagnostic analytics explains why something happened.", 2: "Descriptive analytics reports what happened.", 3: "Predictive analytics forecasts; this model goes further and recommends an action." },
      why: "Recommending the best course of action to meet a goal, here the lowest cost, is prescriptive analytics.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-07", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the kinds of data analytics true or false?",
      rows: [
        "Descriptive analytics is the most common kind.",
        "Prescriptive analytics usually needs the most data, skill and technology.",
        "Diagnostic analytics recommends the action to take.",
        "Predictive analytics looks forward rather than back."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Most reports are descriptive. Prescriptive analytics is the most demanding. Diagnostic analytics explains causes; recommending action is prescriptive. Predictive analytics forecasts what is likely, so it looks forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-08", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Analytics that summarises past data to show what happened is called ________ analytics. Which word correctly completes this sentence?",
      options: ["diagnostic", "descriptive", "predictive", "prescriptive"],
      answer: 1,
      wrong: { 0: "Diagnostic analytics explains why.", 2: "Predictive analytics forecasts.", 3: "Prescriptive analytics recommends." },
      why: "Descriptive analytics answers 'What happened?' through reports, dashboards, totals and averages.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-09", o: "a3d", type: "mc", marks: 2, diff: 3,
      stem: "Tilda reports that Ferncroft Ltd's labour costs were 9% over budget. She then compares hours by shift and finds the overrun came from overtime on the night shift after two supervisors left. Which kinds of analytics has she used, in order?",
      options: [
        "Descriptive, then diagnostic",
        "Descriptive, then predictive",
        "Diagnostic, then prescriptive",
        "Predictive, then prescriptive"
      ],
      answer: 0,
      wrong: { 1: "Finding the cause is diagnostic; nothing is forecast.", 2: "Reporting the overrun is descriptive, and no action is recommended.", 3: "Nothing is forecast or recommended; both steps look back." },
      why: "Reporting the 9% overrun says what happened (descriptive); tracing it to night-shift overtime explains why (diagnostic).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-10", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an example of predictive rather than prescriptive analytics?",
      options: [
        "A recommendation of how much stock to order to minimise cost",
        "An estimate of next month's demand for each product",
        "A suggested staff rota that meets demand at the lowest cost",
        "An advised price for each seat to maximise revenue"
      ],
      answer: 1,
      wrong: { 0: "Recommending an order quantity is prescriptive.", 2: "Suggesting the best rota is prescriptive.", 3: "Advising the best price is prescriptive." },
      why: "A demand estimate says what is likely to happen; the others recommend what to do, which is prescriptive.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-11", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are examples of diagnostic analytics at Oakridge Hotels Ltd?",
      options: [
        "Finding that low guest ratings at one hotel follow complaints about slow check-in",
        "Comparing hotels to see why occupancy fell at the two in city centres",
        "A chart of last year's occupancy by month",
        "A forecast of next summer's bookings",
        "A model recommending room rates for each night"
      ],
      answer: [0, 1],
      wrong: { 2: "A chart of past occupancy shows what happened: descriptive.", 3: "A forecast is predictive.", 4: "Recommending rates is prescriptive." },
      why: "Diagnostic analytics looks for the causes behind results, such as what drives low ratings or falling occupancy.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-12", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST accurate statement about the four kinds of analytics?",
      options: [
        "Descriptive analytics is the simplest kind of the four",
        "Predictive analytics estimates what is likely",
        "Prescriptive analytics is the most commonly used",
        "Diagnostic analytics looks for causes"
      ],
      answer: 2,
      wrong: { 0: "This is accurate: descriptive is the simplest.", 1: "This is accurate: predictive estimates the likely future.", 3: "This is accurate: diagnostic explains why." },
      why: "Prescriptive analytics is the most demanding and the least commonly used; descriptive is the most common.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-13", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "For each question asked by managers at Lowther Ltd, identify the kind of analytics that answers it.",
      rows: [
        "Which customers are most likely to leave in the next six months?",
        "What discount should each of those customers be offered to keep them?",
        "Why did the number of customers leaving rise last year?"
      ],
      cols: ["Diagnostic", "Predictive", "Prescriptive"],
      answer: [1, 2, 0],
      why: "Who is likely to leave is a forecast (predictive). Which offer to make is a recommendation (prescriptive). Why more left is a search for causes (diagnostic).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-14", o: "a3d", type: "mc", marks: 2, diff: 3,
      stem: "Maple Grove Ltd's board wants analytics that will most directly tell it what action to take on prices next year. Which kind should it invest in?",
      options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
      answer: 3,
      wrong: { 0: "Descriptive analytics only shows past prices and sales.", 1: "Diagnostic analytics explains past results but recommends nothing.", 2: "Predictive analytics forecasts demand but stops short of recommending a price." },
      why: "Prescriptive analytics recommends the best action to reach a goal, such as the price that maximises profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-01", o: "a3e", type: "mr", marks: 2, diff: 2,
      stem: "Hollins Fashion Ltd plans to bring in big data analytics. Which TWO of the following are challenges it is likely to face?",
      options: [
        "A shortage of staff with data analysis skills",
        "Joining data from old systems that do not fit together",
        "Too little data being available",
        "Analytics software that never needs updating",
        "Customers being glad to share all their data"
      ],
      answer: [0, 1],
      wrong: { 2: "The challenge with big data is usually too much, not too little.", 3: "Software needs regular updating, which is a cost.", 4: "Customers often object to being tracked; this is a risk, not a help." },
      why: "Analysts are scarce and expensive, and legacy systems often hold data in forms that are hard to combine.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-02", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Analysis at Wraysbury Ltd shows that stores with more parking spaces have higher sales. Ivan proposes building car parks at every store. What is the main risk in acting on this finding alone?",
      options: [
        "The data is too small to analyse",
        "Parking may not be what causes the sales",
        "Car parks are always unprofitable",
        "Data protection law forbids the analysis"
      ],
      answer: 1,
      wrong: { 0: "Nothing suggests too little data.", 2: "Car parks can be worthwhile; the issue is whether they cause sales.", 3: "Analysing store data on parking does not involve personal data." },
      why: "Larger out-of-town stores may have both more parking and more sales. Correlation is not causation; the cause must be tested before spending.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-03", o: "a3e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the risks of big data true or false?",
      rows: [
        "A large store of customer data makes a business a target for hackers.",
        "If a use of customer data is lawful, it cannot harm the firm's reputation.",
        "Poor-quality data can lead to wrong decisions however good the analysis.",
        "Big data removes the need for managers' judgement."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Valuable data attracts attack. Lawful but intrusive uses can still damage trust. Poor data gives wrong answers whatever the method. Findings still need judgement.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-04", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Selby Cards Ltd uses analytics to raise prices for customers whose data suggests they are unlikely to shop around, many of them elderly. The practice is legal. Which risk does it chiefly raise?",
      options: [
        "Higher costs of storing all the customer data",
        "Lower data velocity",
        "Too little data being collected",
        "Ethical concerns and damage to reputation"
      ],
      answer: 3,
      wrong: { 0: "Storage cost is not raised by this pricing practice.", 1: "Velocity is about the speed of data, not how it is used.", 2: "The issue is how the data is used, not how much there is." },
      why: "Using data to exploit vulnerable customers may be lawful but unfair; if it becomes known it damages trust and reputation.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-05", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT usually a risk of using big data?",
      options: [
        "A breach of customers' personal data",
        "Acting on patterns that arose by chance",
        "Fines for breaking data protection law",
        "Better-informed decisions on pricing"
      ],
      answer: 3,
      wrong: { 0: "Data breaches are a major risk of holding large data sets.", 1: "Spurious patterns are a real risk in huge data sets.", 2: "Fines for misusing personal data are a real risk." },
      why: "Better pricing decisions are a benefit of big data, not a risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-06", o: "a3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO responses would best reduce the data quality risks of Hartley Telecom Ltd's big data project?",
      options: [
        "Setting rules and owners for each data set, with regular checks",
        "Cleansing the data to remove duplicates and correct errors",
        "Collecting as much data as possible from every source",
        "Letting each department keep its own version of customer data",
        "Removing all checks so analysis is faster"
      ],
      answer: [0, 1],
      wrong: { 2: "More data from unchecked sources can make quality worse.", 3: "Separate versions lead to conflicting figures.", 4: "Removing checks increases errors." },
      why: "Data governance (clear rules, owners and checks) and data cleansing improve veracity, so conclusions can be trusted.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-07", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A big data project should still be justified by comparing its costs and benefits. 2: Customers may object to how their data is collected even when the firm acts lawfully. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: lawful tracking can still upset customers.", 1: "Statement 1 is also right: big data projects are costly and need a business case.", 3: "Both statements are right." },
      why: "Big data is expensive and its benefits uncertain, so it needs a cost-benefit case. Lawful data collection can still feel intrusive and lose customers' trust.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-08", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Harriet, finance director of Langton Ltd, is told the new analytics system will cost $2m and that its benefits are 'too strategic to measure'. What should she most sensibly do?",
      options: [
        "Approve it, as all big data projects pay for themselves",
        "Reject it, as intangible benefits never count",
        "Ask for estimated benefits and a small pilot",
        "Approve it on condition that no data protection checks are made"
      ],
      answer: 2,
      wrong: { 0: "Many big data projects fail to deliver; none pays for itself automatically.", 1: "Intangible benefits count but should be estimated, not ignored.", 3: "Skipping data protection checks would break the law." },
      why: "Big data projects are costly and uncertain, so benefits should be estimated as far as possible and a small pilot used to test them before full spending.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-09", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "Malicious software that locks an organisation's data and demands payment to release it is called ________. Which word correctly completes this sentence?",
      options: ["phishing", "ransomware", "encryption", "a firewall"],
      answer: 1,
      wrong: { 0: "Phishing tricks people into giving away details.", 2: "Encryption is a protection; ransomware misuses it against the owner.", 3: "A firewall filters network traffic." },
      why: "Ransomware encrypts or locks data and demands a ransom; off-site backups and good security reduce the risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-10", o: "a3e", type: "match", marks: 2, diff: 2,
      stem: "For each risk of Penhale Ltd's big data project, identify the most suitable response.",
      rows: [
        "Customer data could be stolen by hackers",
        "Managers may act on chance correlations",
        "Data may be used for purposes customers never agreed to",
        "No staff can build the analytics models"
      ],
      cols: [
        "Encryption and access control",
        "Testing causes before acting",
        "Consent and limits on purpose",
        "Recruiting and training analysts"
      ],
      answer: [0, 1, 2, 3],
      why: "Security controls guard against theft; testing causes guards against spurious patterns; consent and purpose limits address privacy; skills gaps need recruitment and training.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-11", o: "a3e", type: "mc", marks: 2, diff: 3,
      stem: "Kirkwall Ltd's managers have long run the business on experience and distrust the new analytics team's findings. What is the main risk?",
      options: [
        "The data will become structured",
        "Findings are ignored, wasting the investment",
        "The analytics team will collect too little data",
        "The findings will be too accurate"
      ],
      answer: 1,
      wrong: { 0: "Whether data is structured has nothing to do with managers' trust.", 2: "Distrust does not reduce data collected.", 3: "Accuracy is not a risk; ignoring accurate findings is." },
      why: "Analytics creates value only if its findings change decisions. A culture that ignores them wastes the investment.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-12", o: "a3e", type: "mr", marks: 2, diff: 3,
      stem: "Westerby Recruitment Ltd uses an algorithm trained on its past hiring to rank job applicants. Which TWO risks should it consider most?",
      options: [
        "The algorithm may repeat unfair bias in past hiring decisions",
        "Applicants and regulators may challenge decisions that cannot be explained",
        "The algorithm will rank applicants more slowly than people",
        "The algorithm needs no data to work",
        "The ranking removes all legal risk from hiring"
      ],
      answer: [0, 1],
      wrong: { 2: "Algorithms are usually faster than people; speed is not the risk.", 3: "It needs data, which is the source of the bias risk.", 4: "Automated decisions can increase legal risk, not remove it." },
      why: "A model trained on biased past decisions repeats the bias, and decisions nobody can explain raise ethical, legal and reputational risks.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-13", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the best way for Danebury Ltd to avoid information overload from its new big data systems?",
      options: [
        "Collect more data from more sources",
        "Send every manager all of the data that is collected",
        "Analyse the data that bears on key decisions",
        "Stop using dashboards"
      ],
      answer: 2,
      wrong: { 0: "More data adds to overload unless it is focused.", 1: "Sending everything is what causes overload.", 3: "Well-designed dashboards reduce overload." },
      why: "Analysis focused on the decisions that matter, with summaries and exceptions, keeps the useful information from being buried.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-14", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a legal requirement when a business collects customers' personal data for analysis?",
      options: [
        "The data must be shared with competitors",
        "The data must be kept for at least 20 years",
        "The data must be used only for its stated purposes",
        "The data must be published on the company's website"
      ],
      answer: 2,
      wrong: { 0: "Sharing personal data with competitors would usually break the law.", 1: "Data should be kept no longer than needed, not for a fixed long period.", 3: "Publishing personal data would breach privacy." },
      why: "Data protection law limits the use of personal data to lawful, stated purposes, and requires it to be kept secure and no longer than needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-15", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Big data projects usually have low, predictable costs. 2: Holding more data lowers a business's security risk. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: big data costs are high and uncertain.", 1: "Statement 2 is wrong: more data is a larger target.", 2: "Both statements are wrong." },
      why: "Storage, software and skills make big data costly, and its benefits uncertain. The more valuable data a firm holds, the more it attracts attack.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-15", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Calloway Outdoor Co has worked through the big data pyramid with the sales records of its 40 shops and its website. First, analysis of the raw records found that buyers of lightweight tents also tend to buy water filters. A follow-up study then established exactly which customer groups buy the pair, in which months and through which channel, and how this could be used. Finally the board decided to sell the two as a bundle aimed at those groups. Are the following statements true or false?",
      rows: [
        "Finding the link between tents and water filters is the information stage.",
        "Establishing which groups buy the pair and how the link could be used is the knowledge stage.",
        "The board's decision to launch a bundle is the wisdom stage, where value is added.",
        "The sales records before any analysis are the data stage."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "All four are true. Raw records are data; analysis that reveals a relationship gives information; working out how to apply it is knowledge; using that insight to decide is wisdom, which adds value.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-16", o: "a3e", type: "mr", marks: 2, diff: 2,
      stem: "Fennick Insurance Co's analytics team has searched ten years of claims data and found that customers whose surnames begin with a letter from N to Z make fewer claims. The pricing manager wants to cut their premiums at once. The same data holds thousands of duplicated policies left over from merging two old systems, which nobody has yet removed. Which TWO risks of big data does this case show most directly?",
      options: [
        "Acting on a chance correlation as if it were a cause",
        "Poor veracity of data joined from old systems",
        "Data arriving too fast for the systems to store",
        "Too little data for any pattern to be found"
      ],
      answer: [0, 1],
      wrong: { 2: "Velocity is not the issue: the data is ten years of stored claims.", 3: "Ten years of claims is plenty of data; the problem is what is read into it." },
      why: "A link between surnames and claims is almost certainly chance: correlation is not causation. Duplicates from merged systems are a veracity problem that can distort any finding.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-a3-01", area: "a",
      o: ["a3a", "a3b", "a3c", "a3d", "a3e"],
      scenario: "Brightwater Grocers Ltd runs 60 food stores and a delivery website. It holds five years of till and loyalty-card data, website clicks, delivery-van location data sent every few seconds, and thousands of customer reviews and emails. Some loyalty records are duplicated. Its new analytics team has already linked the till data with weather records and found that salad sales jump on hot days. It has also built a model that recommends how much fresh produce each store should order each day to keep waste lowest. The board is keen to go further, but Olga, the finance director, is worried about cost, customer privacy and the security of the data.",
      items: [
        {
          id: "mtq-a3-01-1", type: "match", marks: 2, diff: 2,
          stem: "For each feature of Brightwater's data, identify which V of big data it chiefly describes.",
          rows: [
            "Van locations sent every few seconds",
            "Reviews and emails alongside till tables",
            "Duplicated loyalty records",
            "Five years of till and click data"
          ],
          cols: ["Volume", "Velocity", "Variety", "Veracity"],
          answer: [1, 2, 3, 0],
          why: "Frequent real-time location data is velocity. Free text alongside tables is variety. Duplicates harm trust in the data: veracity. Years of records are volume.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Which kind of analytics is the model that recommends how much fresh produce each store should order?",
          options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
          answer: 3,
          wrong: { 0: "Descriptive analytics reports what happened.", 1: "Diagnostic analytics explains why something happened.", 2: "The model goes beyond forecasting demand: it recommends the order to place." },
          why: "Recommending the action that meets a goal, here the order that keeps waste lowest, is prescriptive analytics.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "In the big data pyramid, at which stage is the team's finding that salad sales jump on hot days?",
          options: ["Data", "Information", "Knowledge", "Wisdom"],
          answer: 1,
          wrong: { 0: "Data would be the raw till and weather records.", 2: "Knowledge would establish how the link can be applied: which stores, which salads, how far ahead to order.", 3: "Wisdom would be the decision that uses the insight, such as ordering more salad before a heatwave." },
          why: "Analysing data to find relationships, trends or patterns, here between weather and salad sales, is the information stage of the pyramid.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a3-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO actions would best address Olga's concerns about privacy and security?",
          options: [
            "Encrypting customer data and limiting access by role",
            "Using loyalty data only for purposes customers agreed to",
            "Keeping all data indefinitely in case it proves useful",
            "Giving the whole analytics team access to every data set",
            "Collecting customers' data from social media without telling them"
          ],
          answer: [0, 1],
          wrong: { 2: "Personal data should be kept no longer than needed.", 3: "Access should follow need-to-know.", 4: "Collecting data without telling customers raises legal and ethical risks." },
          why: "Encryption and role-based access protect the data; using it only for agreed purposes respects privacy and the law.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a3-01-5", type: "mc", marks: 2, diff: 1,
          stem: "Brightwater's analysis finds that shoppers who buy fresh pasta often buy a jar of sauce in the same basket. Which data mining technique is this?",
          options: ["Association", "Classification", "Clustering", "Forecasting"],
          answer: 0,
          wrong: { 1: "Classification sorts cases into groups set in advance.", 2: "Clustering finds new groups of similar cases.", 3: "Forecasting estimates future values." },
          why: "Association finds items or events that occur together, such as products in the same basket.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: []
};
