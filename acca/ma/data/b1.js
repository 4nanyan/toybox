// ACCA MA part B1: Sampling methods. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).b1 = {
  lessons: {
    b1a: {
      cap: "Sampling methods",
      tldr: "A sample stands in for a population: pick the method by whether a full list exists, how varied the population is, cost and time.",
      icon: "search",
      points: [
        { h: "Why sample at all", t: "Checking the whole **population** (a census) can be too slow, too costly, or impossible when testing destroys the item. A well-chosen **sample** gives a good enough picture far more cheaply." },
        { h: "The sampling frame", t: "A **sampling frame** is a full, up-to-date list of the population, such as a customer ledger or payroll. Random, systematic and stratified sampling all need one." },
        { h: "Simple random", t: "Every member has an **equal chance** of selection, using random numbers from a frame. Free of selection bias, but the sample can still be unrepresentative by chance and may be scattered and costly to reach." },
        { h: "Systematic", t: "Pick a **random start**, then every **nth** item from the list, where the interval n = population ÷ sample size. Quick and easy, but biased if the list has a pattern that repeats at the same interval." },
        { h: "Stratified", t: "Split the population into **strata** (groups with a shared feature) and take a random sample from each **in proportion to its size**. Most representative where groups differ, but needs a frame and knowledge of the groups." },
        { h: "Multistage", t: "Pick **areas** at random, then smaller areas within them, then a **random sample of members** in the areas chosen. Cuts travel cost and needs a list only for the final areas; few areas chosen can bias it." },
        { h: "Cluster", t: "Take one or a few **definable subsections** (a branch, a school, a street) and survey **everyone** in them as the sample. Cheap and needs no full frame, but the cluster may not be typical: high risk of bias." },
        { h: "Quota", t: "Interviewers fill a set **number in each group** (such as age band and gender) with whoever they meet. **Non-random**: cheap, quick and no frame, but interviewers' choices bring bias." }
      ],
      visual: {
        kind: "compare", title: "Six ways to choose a sample",
        cols: ["How members are chosen", "Full frame?", "Main weakness"],
        rows: [
          { h: "Simple random", cells: ["Random numbers, equal chance", "Yes", "Costly; may be unrepresentative by chance"] },
          { h: "Systematic", cells: ["Random start, then every nth", "Yes", "A repeating pattern in the list"] },
          { h: "Stratified", cells: ["Random within groups, in proportion", "Yes", "Needs knowledge of the groups"] },
          { h: "Multistage", cells: ["Random areas, then random members", "Only for areas chosen", "Bias if few areas chosen"] },
          { h: "Cluster", cells: ["Everyone in one subsection", "No", "The cluster may not be typical"] },
          { h: "Quota", cells: ["Interviewer fills a number per group", "No", "Interviewer bias; non-random"] }
        ]
      },
      terms: [
        { t: "Population", d: "The whole group of people or items that an investigation is about." },
        { t: "Sample", d: "The part of the population actually examined, used to draw conclusions about the whole." },
        { t: "Census", d: "An investigation that examines every member of the population." },
        { t: "Sampling frame", d: "A complete, numbered list of the members of the population from which a sample can be drawn." },
        { t: "Sampling interval", d: "In systematic sampling, the gap between items chosen: population size divided by sample size." },
        { t: "Stratum", d: "A group within the population whose members share a feature, such as region or job grade (plural: strata)." },
        { t: "Bias", d: "A tendency for a sample to differ from the population in a consistent direction because of how it was chosen." }
      ],
      example: {
        scenario: "Harlow Print has 2,400 staff: 1,500 in production, 600 in sales and 300 in administration. It wants a sample of 80 staff for an opinion survey.",
        steps: [
          "Systematic: interval = 2,400 ÷ 80 = 30, so take a random start between 1 and 30 and then every 30th name on the payroll.",
          "Stratified, production: 1,500 ÷ 2,400 x 80 = 50 staff.",
          "Stratified, sales: 600 ÷ 2,400 x 80 = 20 staff.",
          "Stratified, administration: 300 ÷ 2,400 x 80 = 10 staff.",
          "Check: 50 + 20 + 10 = 80, the full sample.",
          "Within each department the staff are then picked at random from the payroll."
        ],
        answer: "A systematic sample takes every 30th name; a stratified sample takes 50, 20 and 10 from the three departments, so each department has its fair share."
      },
      traps: [
        { wrong: "A random sample is always representative.", right: "Every member has an equal chance, but chance alone can still give an unusual sample." },
        { wrong: "Stratified and quota sampling are the same.", right: "Both use groups, but stratified picks at random from a frame; quota lets interviewers choose." },
        { wrong: "The systematic interval is the sample size.", right: "The interval is population ÷ sample size." },
        { wrong: "Cluster and multistage sampling are the same.", right: "Multistage samples at random within the areas chosen; cluster takes everyone in the chosen subsection." },
        { wrong: "Stratified samples are split equally between groups.", right: "Each stratum gets a share in proportion to its size in the population." }
      ],
      check: {
        q: "Which method lets the interviewer decide which people to approach?",
        options: ["Simple random sampling", "Quota sampling", "Systematic sampling"],
        answer: 1,
        why: "In quota sampling interviewers fill a set number per group with people they choose, so it is non-random. The other two pick members from a list by a fixed rule."
      }
    }
  },
  questions: [
    {
      id: "b1a-01", o: "b1a", type: "num", marks: 2, diff: 1,
      stem: "Marlow Utilities has 6,000 unpaid invoices and its internal auditor wants a systematic sample of 150 of them. What sampling interval should she use? Give a whole number.",
      answer: { value: 40, dp: 0, unit: "" },
      steps: [
        "Sampling interval = population ÷ sample size.",
        "6,000 ÷ 150 = 40.",
        "She picks a random start between 1 and 40 and then every 40th invoice."
      ],
      why: "In systematic sampling the interval is the population divided by the sample size, so every 40th invoice after a random start gives 150 invoices.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-02", o: "b1a", type: "num", marks: 2, diff: 2,
      stem: "Pellow Engineering wants a stratified sample of 60 employees, in proportion to the size of each department. How many employees should be taken from Sales? Give a whole number.",
      table: { caption: "Pellow Engineering: employees by department", head: ["Department", "Employees"], rows: [["Production", 900], ["Sales", 450], ["Administration", 150]] },
      answer: { value: 18, dp: 0, unit: "" },
      steps: [
        "Total employees = 900 + 450 + 150 = 1,500.",
        "Sales' share = 450 ÷ 1,500 = 0.3.",
        "Sales sample = 0.3 x 60 = 18."
      ],
      why: "A proportionate stratified sample gives each stratum the same share of the sample as it has of the population: 30% of 60 is 18.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-03", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Corran Foods will survey 200 of its customers using a stratified sample in proportion to the number of customers in each region. How many customers should come from the East region?",
      table: { caption: "Corran Foods: customers by region", head: ["Region", "Customers"], rows: [["North", 2400], ["South", 1800], ["East", 1200], ["West", 600]] },
      options: ["50", "6", "40", "20"],
      answer: 2,
      wrong: { 0: "200 ÷ 4 splits the sample equally between regions, ignoring their different sizes.", 1: "1,200 ÷ 200 divides the region's customers by the sample size, which is not a share of the sample.", 3: "This is West's share (600 ÷ 6,000 x 200): the wrong stratum." },
      why: "Total customers are 6,000. East has 1,200 ÷ 6,000 = 20% of them, so it gets 20% of the sample: 0.2 x 200 = 40.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-04", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Callum, an auditor at Dunmore Water, picks a random number between 1 and 25 to choose the first account on the customer list, and then takes every 25th account after it. Which sampling method is he using?",
      options: ["Simple random sampling", "Systematic sampling", "Stratified sampling", "Cluster sampling"],
      answer: 1,
      wrong: { 0: "In simple random sampling every item is chosen by random numbers, not by a fixed interval after the start.", 2: "Stratified sampling first splits the population into groups; Callum uses one list.", 3: "Cluster sampling takes everyone in one subsection, not every 25th item." },
      why: "A random start followed by every nth item from a list is systematic sampling. Only the first choice is random; the rest follow from the interval.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-05", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "A market research firm tells each interviewer in a shopping centre to stop shoppers until they have spoken to 30 men and 30 women aged 18 to 35, and 20 men and 20 women over 35. Which sampling method is this?",
      options: ["Stratified sampling", "Multistage sampling", "Cluster sampling", "Quota sampling"],
      answer: 3,
      wrong: { 0: "Stratified sampling also uses groups, but members are picked at random from a sampling frame, not chosen by the interviewer.", 1: "Multistage sampling picks areas and then members at random in stages.", 2: "Cluster sampling surveys everyone in one chosen subsection." },
      why: "Setting a number to fill in each group and leaving the choice of people to the interviewer is quota sampling, a non-random method needing no sampling frame.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-06", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Brightway Stores trades across the country. For a survey it picks 5 of its 12 regions at random, then 3 towns at random in each of those regions, and then 20 customers at random from the loyalty-card list for each town chosen. Which sampling method is this?",
      options: ["Multistage sampling", "Cluster sampling", "Stratified sampling", "Systematic sampling"],
      answer: 0,
      wrong: { 1: "Cluster sampling would survey every customer in the chosen subsection, not a random sample within it.", 2: "Stratified sampling takes a sample from every group; here most regions and towns are not sampled at all.", 3: "Systematic sampling takes every nth item from one list." },
      why: "Choosing areas at random, then smaller areas within them, then members at random within the final areas is multistage sampling. A list is needed only for the towns chosen.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-07", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "A county council wants the views of the secondary school pupils in its area. It does not have a list of all pupils, so it chooses one of its secondary schools at random and gives the questionnaire to every pupil in that school. Which sampling method is this?",
      options: ["Quota sampling", "Simple random sampling", "Cluster sampling", "Multistage sampling"],
      answer: 2,
      wrong: { 0: "Quota sampling sets a number to fill in each group and lets interviewers choose people.", 1: "Simple random sampling needs a list of all pupils, which the council does not have.", 3: "Multistage sampling would go on to pick pupils at random within the schools chosen, not take every pupil." },
      why: "Taking one definable subsection (a school) and including everyone in it is cluster sampling. It is cheap and needs no full list, but the school may not be typical.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-08", o: "b1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following sampling methods need a sampling frame listing the whole population?",
      options: ["Quota sampling", "Simple random sampling", "Multistage sampling", "Systematic sampling", "Cluster sampling"],
      answer: [1, 3],
      wrong: { 0: "Quota sampling needs no list: interviewers fill their quotas with people they meet.", 2: "Multistage sampling needs lists only for the final areas chosen, not for the whole population.", 4: "Cluster sampling needs only the members of the chosen cluster, not a list of everyone." },
      why: "Simple random sampling gives every member a number to draw from, and systematic sampling counts every nth item down a list: both need a complete sampling frame.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-09", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Match each way of choosing a sample at Ashby Logistics to the sampling method it uses.",
      rows: [
        "From an alphabetical list of 2,000 suppliers, every 40th after a random start",
        "Researchers stop drivers at depots until they have 20 in each age band",
        "Every employee number is entered into a random number generator and 50 are drawn",
        "Staff are split by grade and a random sample is taken from each grade in proportion to its headcount"
      ],
      cols: ["Simple random", "Systematic", "Stratified", "Quota"],
      answer: [1, 3, 0, 2],
      why: "Every nth after a random start is systematic. Filling a number per group with people the researcher chooses is quota. Drawing numbers at random so all have an equal chance is simple random. Random samples from each group in proportion to its size is stratified.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-10", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Ravenhill Bank wants to survey a sample of its 40,000 customers about a new service. It holds a full customer list. 70% of customers are personal, 25% small businesses and 5% corporate, and the views of the three groups are expected to differ widely. Which method is most likely to give a representative sample?",
      options: ["Systematic sampling", "Stratified sampling", "Quota sampling", "Cluster sampling"],
      answer: 1,
      wrong: { 0: "A systematic sample could, by chance, hold too few of the small corporate group.", 2: "Quota sampling uses groups but lets interviewers choose, so it is non-random and open to bias; with a full list there is no need for it.", 3: "One cluster of customers may not reflect the mix of all three groups." },
      why: "Where a population falls into groups that differ and a full list exists, stratified sampling guarantees each group its proportional share, chosen at random, so the sample reflects the mix.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-11", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Zesto Drinks wants a quick, low-cost reaction from the public to a new soft drink before a launch meeting next week. There is no list of the people who might buy it. Which sampling method best fits?",
      options: ["Simple random sampling", "Systematic sampling", "Quota sampling", "Stratified sampling"],
      answer: 2,
      wrong: { 0: "Simple random sampling needs a sampling frame, and there is no list of possible buyers.", 1: "Systematic sampling counts down a list, which does not exist here.", 3: "Stratified sampling needs a list of each group to pick from at random." },
      why: "Quota sampling needs no sampling frame and is quick and cheap: interviewers fill set numbers per group with people they meet. The price is possible interviewer bias.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-12", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an advantage of quota sampling?",
      options: ["No sampling frame is needed", "It is relatively cheap to carry out", "Results can be gathered quickly", "Interviewer bias is removed"],
      answer: 3,
      wrong: { 0: "This is an advantage: interviewers fill quotas from people they meet, so no list is needed.", 1: "This is an advantage: there is no list to build and little travel.", 2: "This is an advantage: interviewers stop whoever fits a quota until it is full." },
      why: "In quota sampling interviewers choose who to approach, so their preferences can bias the sample. Bias is its main weakness, not something it removes.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-13", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) A systematic sample can be biased if the list has a pattern that repeats at the same interval as the sample. (2) Stratified sampling needs some knowledge of the population's features so that it can be split into groups. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: without knowing the groups, the population cannot be split into strata.", 1: "Statement 1 is also true: a repeating pattern that matches the interval makes every item chosen alike.", 3: "Both statements describe real features of the methods." },
      why: "Systematic sampling is biased by a pattern that matches its interval, and stratified sampling depends on knowing which group each member belongs to and how big each group is.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-14", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about sampling true or false?",
      rows: [
        "Multistage sampling can cut travel costs when the population is spread over a wide area",
        "Quota sampling gives every member of the population a known chance of selection",
        "A simple random sample is certain to be representative of the population",
        "Cluster sampling carries a high risk of bias, as the cluster chosen may not be typical"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Multistage sampling concentrates fieldwork in a few areas. Quota sampling is non-random, so chances of selection are unknown. A random sample avoids selection bias but may still be unusual by chance. One cluster may differ from the rest of the population.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-15", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "At Tavy Bottling a machine with 8 filling heads fills bottles in turn, head 1 to head 8, then head 1 again. Ines checks quality by picking a random bottle among the first 8 and then testing every 8th bottle after it. What is the main problem with her sample?",
      options: ["Every bottle tested comes from the same filling head", "The first bottle is not chosen at random", "Interviewers may choose the easiest bottles", "Systematic sampling needs no list to work from"],
      answer: 0,
      wrong: { 1: "Ines does choose the first bottle at random.", 2: "There are no interviewers here; bottles are chosen by a fixed interval.", 3: "Systematic sampling does work from an ordered list or sequence, and that is not the problem." },
      why: "The interval of 8 matches the repeating pattern of 8 heads, so every bottle tested comes from one head. Faults on the other seven heads would be missed: the classic bias of systematic sampling.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-16", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Fitzone Gym wants a simple random sample of its members for a survey on opening hours. Which of the following would be the most suitable sampling frame?",
      options: ["People entering the gym one Saturday", "The town's electoral register", "The gym's list of staff", "The gym's current membership register"],
      answer: 3,
      wrong: { 0: "This misses members who do not come on Saturdays, so it is not a list of the whole population.", 1: "The electoral register lists residents, most of whom are not members.", 2: "Staff are not the population being surveyed." },
      why: "A sampling frame is a complete, up-to-date list of the population. The population here is the gym's members, so the current membership register is the right frame.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-17", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Fen Dairies tests cartons of milk for fat content by opening them and analysing the contents. Why does it test a sample rather than every carton?",
      options: ["A sample is always more accurate than a census", "Testing destroys each carton tested", "A sample needs no planning", "A sample removes all risk of error"],
      answer: 1,
      wrong: { 0: "A census examines everything, so a sample is not always more accurate.", 2: "A sample needs careful planning of method and size to be useful.", 3: "Every sample carries some risk that it differs from the population." },
      why: "When a test destroys the item, testing every carton would leave nothing to sell, so a sample is the only practical choice.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-18", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Oriel Research is surveying shoppers in a town centre. Each interviewer must speak to 40 men and 60 women aged over 18, and may stop anyone who passes until the numbers in each group are reached. No list of the town's shoppers is used. Which sampling method is this?",
      options: ["Stratified random sampling","Quota sampling","Cluster sampling","Systematic sampling"],
      answer: 1,
      wrong: {"0":"Stratified sampling draws at random within each group from a sampling frame; here interviewers choose.","2":"Cluster sampling picks whole groups, such as streets, and surveys everyone in them.","3":"Systematic sampling picks every nth item from a list."},
      why: "Quota sampling sets how many of each group to interview but lets interviewers choose who; it is non-random and needs no sampling frame.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-19", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about sampling methods true or false?",
      rows: ["Quota sampling is a random sampling method","Cluster sampling takes some items from every group in the population","Choosing every tenth name on a list is simple random sampling"],
      cols: ["True","False"],
      answer: [1,1,1],
      why: "All three are false. Quota sampling leaves the choice to the interviewer; taking items from every group is stratified sampling; every tenth name is systematic sampling.",
      rev: ['solve', 'fact']
    }
  ]
};
