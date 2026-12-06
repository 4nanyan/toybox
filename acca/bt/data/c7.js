// ACCA BT part C7: Advances in technology. Original content (see acca/tools/FORMAT.md).
// A7 covers how technology reshapes business, organisations and the accountant's role in general; C7 goes into
// each technology itself: cloud, automation and AI, big data and analytics, blockchain, and cyber security.
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).c7 = {
  lessons: {
    c7a: {
      cap: "Computing in the cloud",
      tldr: "Cloud computing rents software, platforms and servers over the internet: cheaper to start and easy to scale, but it depends on the provider.",
      icon: "layers",
      points: [
        { h: "What the cloud is", t: "Computing resources (servers, storage, software) **owned and run by a provider** and reached **over the internet**, usually paid for **by subscription or by use**, instead of being bought and kept on the user's own premises.", e: "Think of how a family watches films. They could buy every film on disc and keep them on a shelf at home. Or they could pay a monthly fee to a streaming service and watch over the internet. The films sit on the provider's computers, not in the house.\n**Cloud computing** works the same way for businesses. Instead of buying its own servers (powerful computers that store data and run programs), storage and software, a business uses ones **owned and run by a provider**. It reaches them **over the internet** and pays **by subscription or by use**.\nSo \"the cloud\" just means someone else's computers, rented over the internet." },
        { h: "Three service models", t: "**Software as a service (SaaS)**: ready-made applications in a browser, such as cloud accounting or payroll. **Platform as a service (PaaS)**: tools to build and run your own apps. **Infrastructure as a service (IaaS)**: rented virtual servers and storage.", e: "Compare three ways to eat. You can go to a restaurant and get a ready meal. You can rent a fully equipped kitchen and cook your own recipe. Or you can rent an empty room with power and water and bring everything else yourself.\n**Software as a service (SaaS)** is the restaurant: a finished program, such as cloud accounting or payroll, used in a web browser. **Platform as a service (PaaS)** is the equipped kitchen: tools on which a business builds and runs its own apps. **Infrastructure as a service (IaaS)** is the empty room: rented virtual servers and storage, meaning computer power and space the business sets up itself." },
        { h: "Where it runs", t: "**Public cloud**: one provider's resources shared by many customers. **Private cloud**: used by **one organisation only**. **Hybrid cloud**: a mix, such as sensitive data private and email public.", e: "Think about transport. A public bus is shared by many passengers. A private car is used by one family only. Some people drive to the station and then take the train: a mix.\nCloud services follow the same pattern. A **public cloud** is one provider's computers shared by many different customers. A **private cloud** is used by **one organisation only**, which gives it more control. A **hybrid cloud** mixes the two. For example, a clinic might keep patient records in a private cloud, because they are sensitive, but use a public cloud for staff email." },
        { h: "Benefits: cost and scale", t: "Large **upfront spending** on servers and licences becomes a **regular fee**. Capacity **scales** up or down quickly with demand. The provider maintains the hardware and installs **updates**.", e: "A new accounting firm with 10 staff needs a computer system. Buying its own servers and software might cost $50,000 at the start: **upfront spending**. With the cloud, it might pay $500 a month instead, a **regular fee**.\nIf the firm grows to 30 staff in the busy tax season, it simply pays for more users that month, and drops back later. This is called **scaling**: making the system bigger or smaller as needed.\nThe provider also looks after the hardware and installs software **updates**, so the firm needs fewer information technology (IT) specialists of its own." },
        { h: "Benefits: access", t: "Staff reach the system **anywhere, on any device** with a connection. Accountant and client can work on **the same live records**, with bank feeds keeping figures current. Data held off-site helps **recovery after a disaster**.", e: "Sofia runs a small design business and works from home, the office and sometimes a train. Because her accounts are in the cloud, she can open them **anywhere, on any device**: laptop, tablet or phone.\nHer accountant, Mr Okafor, logs in to **the same live records** at the same time, so they never email files back and forth. A **bank feed**, an automatic link from her bank, brings in each payment, so the figures are always up to date.\nAnd if her office flooded, her data would still be safe, because it is held off-site by the provider. That helps **recovery after a disaster**." },
        { h: "Risks", t: "**Dependence** on the internet connection and on the provider staying up (outages); **security and confidentiality** of data held by a third party; **less control** over where data sits; **vendor lock-in**; fees that keep running.", e: "A small online shop moves its systems to the cloud. Then one day its internet connection fails, or the provider's computers break down (an **outage**). The shop cannot take orders. That is **dependence**. Its customer details are now held by another company, so it must trust that company's **security**. It may not even know which country the data sits in: **less control**.\nIf it later wants to change provider, moving all its data may be hard and costly. This is called **vendor lock-in**: being stuck with one supplier.\nAnd the monthly fees never stop, unlike equipment bought once." },
        { h: "Responsibility stays", t: "Outsourcing the computing does not outsource the **duty**: the business remains responsible for **confidentiality** and data protection, and where the provider stores data can affect **which rules apply**. Choose providers carefully and agree terms.", e: "A dentist uses a cloud system to store patient records. One day the provider is hacked and the records leak. Can the dentist say, \"Not my fault, the provider held the data\"? No.\nThe business still has the **duty** to keep information private (**confidentiality**) and to follow data protection law. Handing the computing to a provider does not hand over that duty.\nAlso, if the provider stores the data in another country, different laws may apply. So a business should choose its provider with care and agree clear terms in the contract about security and where data is kept." }
      ],
      visual: {
        kind: "compare", title: "Cloud service models",
        cols: ["The provider supplies", "The user manages", "Accountancy example"],
        rows: [
          { h: "Software as a service (SaaS)", cells: ["The whole application, ready to use", "Its own data and settings", "Cloud bookkeeping or payroll"] },
          { h: "Platform as a service (PaaS)", cells: ["Tools and environment to build apps", "The apps it builds", "A firm's own client portal"] },
          { h: "Infrastructure as a service (IaaS)", cells: ["Virtual servers, storage and networks", "Systems and software it installs", "Hosting a practice management system"] }
        ]
      },
      terms: [
        { t: "Cloud computing", d: "Using computing resources owned and run by a provider and reached over the internet, paid for by subscription or use." },
        { t: "Software as a service (SaaS)", d: "Ready-to-use applications run by the provider and used through a browser or app." },
        { t: "Platform as a service (PaaS)", d: "A provider's tools and environment that a user builds and runs its own applications on." },
        { t: "Infrastructure as a service (IaaS)", d: "Rented virtual computing capacity, such as servers and storage, on which the user installs its own systems." },
        { t: "Hybrid cloud", d: "A mix of private and public cloud used by one organisation." },
        { t: "Scalability", d: "The ability to add or remove computing capacity quickly as demand changes." },
        { t: "Vendor lock-in", d: "Dependence on one provider because moving data and systems elsewhere would be slow or costly." }
      ],
      example: {
        scenario: "Pembury Books, a three-partner accountancy practice, replaces its office server and installed software with a cloud accounting package charged per user each month.",
        steps: [
          "Cost: no new server to buy; a monthly fee that rises or falls with the number of users.",
          "Access: staff can work at client premises and clients see their own live ledgers.",
          "Maintenance: the provider runs the hardware, updates and back-ups of its system.",
          "Risks: an internet outage stops work; client data now sits with a third party; leaving the provider later could be hard.",
          "Response: a back-up connection, a provider chosen for its security, and clear terms on where data is held."
        ],
        answer: "The cloud cuts Pembury's upfront cost and widens access, but the practice stays responsible for its clients' data and must manage its dependence on the provider."
      },
      traps: [
        { wrong: "The cloud is free software.", right: "It replaces upfront spending with a regular fee; it is not free." },
        { wrong: "The provider takes over the duty of confidentiality.", right: "The business stays responsible for its data and must choose and monitor the provider." },
        { wrong: "A private cloud is shared with other firms.", right: "A private cloud serves one organisation; a public cloud is shared." },
        { wrong: "Cloud systems work without the internet.", right: "Access depends on a working connection and on the provider being available." }
      ],
      check: {
        q: "A firm uses an online payroll package through a web browser, run entirely by the provider. Which service model is this?",
        options: ["Infrastructure as a service", "Platform as a service", "Software as a service"],
        answer: 2,
        why: "A ready-made application run by the provider and used in a browser is software as a service."
      }
    },
    c7b: {
      cap: "Bots and smart systems",
      tldr: "Bots follow fixed rules and artificial intelligence (AI) learns from data; both take routine work, so accountants check and advise.",
      icon: "cpu",
      points: [
        { h: "Robotic process automation", t: "**Robotic process automation (RPA)**: software bots copy the **steps a person takes** on screen, such as copying data between systems. Best for **high-volume, repetitive, rule-based** tasks with **structured** data. A bot **does not learn**.", e: "Every morning, a clerk named Ravi opens 200 emails from suppliers, copies the invoice number and amount from each one, and types them into the accounts system. It takes hours, and the steps never change.\n**Robotic process automation (RPA)** is software, called a \"bot\", that copies the **steps a person takes** on a screen. It clicks, copies and types just as Ravi did, but much faster and without getting tired.\nIt works best for tasks that are **high-volume** (many items), **repetitive** and **rule-based**, using **structured** data, meaning data in fixed boxes or fields. But a bot only follows its rules: it **does not learn**." },
        { h: "Where bots go wrong", t: "A bot follows its script exactly. If an input changes (a new invoice layout, a new screen) it **fails or makes errors** until someone changes the rules. A wrong rule repeats the **same error on every item**.", e: "A bot is set up to read supplier invoices. It is told that the amount is always in the bottom-right corner. Then a supplier changes its invoice design and moves the amount to the top. The bot cannot work this out. It either stops or copies the wrong number, until a person updates its instructions.\nWorse, suppose someone sets a rule wrongly, such as adding tax twice. The bot will repeat that **same error on every item**, perhaps thousands of times, before anyone notices.\nSo a bot that follows its script exactly can **fail or make errors** when inputs change." },
        { h: "Artificial intelligence", t: "**Artificial intelligence (AI)**: systems that do tasks which seem to need human intelligence: recognising patterns, understanding language, making predictions. **Natural language processing** reads text such as contracts and emails, so AI can handle **unstructured** data.", e: "When you speak to a phone assistant, or your email sorts out junk messages by itself, you are using **artificial intelligence (AI)**. AI means computer systems that do tasks we usually think need a human brain: spotting patterns, understanding language and making predictions.\nOne kind is **natural language processing**: software that reads and understands ordinary human writing or speech, such as contracts and emails.\nThis matters because much business information is **unstructured**: it has no fixed format, unlike a table of numbers. Unlike a simple bot, AI can work with that kind of messy data." },
        { h: "Machine learning", t: "A branch of artificial intelligence (AI) that **learns patterns from data** (training data) instead of being given every rule, and **improves** as it sees more. Uses: spotting **unusual transactions**, predicting late payers, coding expenses.", e: "A child learns what a cat is by seeing many cats, not by being given a list of rules. **Machine learning** works in a similar way. It is a branch of artificial intelligence where the computer is shown lots of examples, called **training data**, and finds the patterns itself. The more data it sees, the better it gets.\nFor example, a bank's system looks at millions of past payments. It learns what normal payments look like, so it can flag **unusual transactions** that may be fraud. Other uses include predicting which customers will pay late and sorting expenses into the right accounts." },
        { h: "Limits of artificial intelligence", t: "Results can carry **bias** from the data it learned from; some models are a **black box** whose reasoning is hard to explain; a confident output can still be **wrong**. Outputs need review.", e: "Suppose a company trains an artificial intelligence system on ten years of hiring decisions, and in the past it mostly hired men. The system may learn to prefer men too. This is **bias**: unfairness carried over from the data it learned from.\nSome systems are a **black box**: they give an answer but cannot easily explain how they reached it. That makes it hard to check.\nAnd a system can sound very sure and still be **wrong**. For all these reasons, a person must review what the system produces before relying on it." },
        { h: "What changes for accountants", t: "Less **data entry, matching and posting**. More **analysing, explaining and advising**; **checking and challenging** automated outputs; designing controls over bots; working with data specialists.", e: "In the past, an accounts clerk spent days typing invoices (**data entry**), ticking bank lines against the books (**matching**) and putting entries into accounts (**posting**). Bots and artificial intelligence now do much of this.\nSo accountants spend more time on work machines do poorly: **analysing** what the figures mean, **explaining** them to managers and **advising** on decisions. They also **check and challenge** what the automated tools produce, design controls so the bots run correctly, and work alongside data specialists.\nThe routine work shrinks; the thinking and checking work grows." },
        { h: "What does not change", t: "**People stay accountable**: managers who choose and oversee a tool answer for its results. **Judgement, ethics and scepticism** stay with the accountant, as do decisions on estimates and strategy.", e: "A hospital buys a system that suggests how much medicine to order. If it orders far too much, can the manager blame the software? No. The managers who chose the tool and oversee it **stay accountable**: they must answer for its results.\nThe same is true in accounting. Machines can process figures, but **judgement** (deciding what is reasonable), **ethics** (doing what is right) and **scepticism** (a questioning mind) stay with the accountant. So do decisions about **estimates**, such as how much of a debt will never be paid, and about long-term strategy." }
      ],
      visual: {
        kind: "compare", title: "Robotic process automation (RPA) and artificial intelligence (AI) side by side",
        cols: ["Robotic process automation", "Artificial intelligence (AI) and machine learning"],
        rows: [
          { h: "How it works", cells: ["Follows a fixed script of rules", "Learns patterns from data"] },
          { h: "Data it handles", cells: ["Structured, in a set format", "Also unstructured: text, images, speech"] },
          { h: "When inputs change", cells: ["Fails until its rules are changed", "Can adapt if trained on new data"] },
          { h: "Finance example", cells: ["Posting invoices, copying bank data", "Flagging odd claims, forecasting late payers"] },
          { h: "Main risk", cells: ["A wrong rule repeats on every item", "Bias and results hard to explain"] }
        ]
      },
      terms: [
        { t: "Robotic process automation (RPA)", d: "Software bots that repeat the rule-based steps a person takes on a computer." },
        { t: "Artificial intelligence (AI)", d: "Computer systems that perform tasks normally thought to need human intelligence, such as recognising patterns or language." },
        { t: "Machine learning", d: "A form of artificial intelligence (AI) that learns patterns from data and improves with experience, without every rule being programmed." },
        { t: "Training data", d: "The past data a machine learning system learns its patterns from." },
        { t: "Natural language processing", d: "Artificial intelligence (AI) that reads and interprets human language, such as emails or contracts." },
        { t: "Black box", d: "A system whose internal reasoning cannot easily be explained to those who rely on it." }
      ],
      example: {
        scenario: "Hartwell Leisure's finance team spends days each month keying in supplier invoices and checking staff expense claims by hand.",
        steps: [
          "Invoices arrive in a standard format and follow clear rules, so a robotic process automation (RPA) bot can post them.",
          "Expense claims vary and fraud has no fixed pattern, so a machine learning tool trained on past claims flags unusual ones.",
          "Staff who keyed invoices now review the bot's exceptions and the tool's flags.",
          "The finance manager checks the tool for bias and keeps the final decision on each flagged claim.",
          "Controls are set over who may change the bot's rules."
        ],
        answer: "Each technology suits a different task; together they move the team from processing to reviewing, judging and advising, while people remain accountable."
      },
      traps: [
        { wrong: "Robotic process automation (RPA) learns from experience.", right: "Robotic process automation (RPA) follows fixed rules; learning from data is machine learning." },
        { wrong: "If the software decided, no one is accountable.", right: "The people who choose, set up and oversee a tool are accountable for its results." },
        { wrong: "Artificial intelligence (AI) output is objective, so it needs no review.", right: "It can be biased or wrong and must be checked and challenged." },
        { wrong: "Automation ends the need for accountants.", right: "It shifts their work from processing to checking, interpreting and advising." }
      ],
      check: {
        q: "Which technology copies the same rule-based steps every night to move bank data into the ledger?",
        options: ["Robotic process automation", "Machine learning", "Blockchain"],
        answer: 0,
        why: "A repetitive, rule-based routine with structured data is the task robotic process automation (RPA) bots are built for; no learning is involved."
      }
    },
    c7c: {
      cap: "Big data and analytics",
      tldr: "Big data is huge, fast and varied; analytics turns it into insight, and auditors can test every transaction instead of a sample.",
      icon: "chart",
      points: [
        { h: "What makes data big", t: "Data sets too large or complex for ordinary tools, usually described by **Vs**: **volume** (how much), **velocity** (how fast it arrives), **variety** (how many forms). Often added: **veracity** (how reliable) and **value** (how useful).", e: "A corner shop has a notebook of sales: easy to read by hand. A huge online store records millions of clicks, orders and reviews every hour. Normal tools like a spreadsheet cannot cope. That is **big data**.\nIt is usually described with words starting with V. **Volume**: how much data there is. **Velocity**: how fast it arrives, often every second. **Variety**: how many forms it takes, such as numbers, text and images. Two more are often added: **veracity**, meaning how reliable or true it is, and **value**, meaning how useful it is." },
        { h: "Structured or not", t: "**Structured** data sits in fixed fields (a ledger, a payroll table). **Unstructured** data has no set format: emails, call recordings, photos, social media posts. Big data mixes both.", e: "Think of a payroll table. Every row has the same boxes: name, hours, pay rate. That is **structured** data: it sits in fixed fields, so a computer can sort and add it easily.\nNow think of a company's customer emails, recorded phone calls, photos of damaged goods and posts on social media about the brand. None of these has a fixed format. That is **unstructured** data, and it is much harder for a computer to analyse.\nBig data usually mixes both kinds. Part of the challenge is making sense of the unstructured part." },
        { h: "Four types of analytics", t: "**Descriptive**: what happened. **Diagnostic**: why it happened. **Predictive**: what is likely to happen. **Prescriptive**: what we should do. Each step adds more value and needs more skill.", e: "A café owner looks at last month's figures. Sales fell 10%. That answers \"what happened?\": **descriptive** analytics. She digs deeper and finds the fall was on rainy days, when fewer people walked past. That answers \"why?\": **diagnostic** analytics.\nUsing weather forecasts, she estimates next month's sales. That answers \"what is likely to happen?\": **predictive** analytics. Finally, the data suggests she should offer delivery on rainy days. That answers \"what should we do?\": **prescriptive** analytics.\nEach step is more useful than the last, but needs more skill and better tools." },
        { h: "In the finance function", t: "Faster, sharper **forecasts**; **profitability** by product, customer or channel; spotting **unusual transactions** and fraud; **dashboards and visualisation** that show patterns and outliers at a glance.", e: "A clothing chain's finance team uses analytics in several ways. It produces quicker, more accurate **forecasts** of sales and cash. It works out **profitability**, or how much profit is made, for each product, each customer and each sales route, such as shops versus the website. It spots **unusual transactions** that may be fraud, such as a refund made at 3 a.m.\nIt also builds **dashboards**: screens with charts that show the key figures at a glance. These pictures, called **visualisation**, make patterns and odd figures (**outliers**) easy to see." },
        { h: "In audit", t: "Software tests the **whole population** instead of a sample: recalculating every charge, matching every invoice to a delivery note, flagging items **posted at odd times** or **just under approval limits**. **Continuous auditing** tests as transactions happen.", e: "In the past, an auditor checking a company's 50,000 sales invoices might look at only 60 of them: a sample. With data analytics software, the auditor can test the **whole population**, meaning every single item.\nThe software can recalculate every charge, match every invoice to a delivery note, and flag suspicious items. Examples are entries **posted at odd times**, like 2 a.m. on a Sunday, or payments **just under approval limits**, such as many at $4,990 when $5,000 needs a manager.\n**Continuous auditing** goes further: transactions are tested automatically as they happen, not months later." },
        { h: "Judgement still needed", t: "Analytics points to **where to look**; the auditor still decides what the exceptions mean. Testing everything does not remove **audit risk** or the need for **scepticism**.", e: "An auditor's software tests every payment a company made and flags 40 as unusual. Does that mean 40 frauds? Not necessarily. Some are just odd but genuine, like a one-off repair. The software shows **where to look**; the auditor must decide what each one means.\nAlso, testing every transaction does not make the audit perfect. The figures could still be wrong in ways the software cannot see, such as a sale that was never recorded at all. So **audit risk**, the risk of giving the wrong opinion, remains. The auditor still needs **scepticism**: a questioning mind." },
        { h: "Limits", t: "Results are only as good as the data: **incomplete or wrong data** gives wrong answers. Others: cost of tools, **skills**, **privacy and data protection**, many false alarms, and patterns that are **coincidence, not cause**.", e: "A supermarket's analytics say sales of umbrellas rise when ice-cream sales fall. If half the till data is missing, or wrongly entered, the answer is worthless: **incomplete or wrong data** gives wrong answers.\nThere are other limits. The tools cost money, and staff need **skills** to use them. Personal data about customers must be handled within **privacy and data protection** laws. The software may raise many false alarms that waste time. And two things that move together are not always linked: that pattern may be **coincidence, not cause**. Both may simply follow the weather." }
      ],
      visual: {
        kind: "flow", title: "From what happened to what to do",
        steps: [
          { h: "Descriptive", t: "What happened? Sales by region last month" },
          { h: "Diagnostic", t: "Why did it happen? Drill down to the cause" },
          { h: "Predictive", t: "What is likely to happen? Forecast from past patterns" },
          { h: "Prescriptive", t: "What should we do? Recommend the best action" }
        ]
      },
      terms: [
        { t: "Big data", d: "Data sets so large, fast-moving and varied that ordinary tools cannot easily handle them." },
        { t: "Velocity", d: "The speed at which new data is created and must be processed." },
        { t: "Variety", d: "The range of forms data takes, from tables of figures to text, images and video." },
        { t: "Veracity", d: "How accurate and trustworthy the data is." },
        { t: "Unstructured data", d: "Data with no fixed format, such as emails, documents, images or recordings." },
        { t: "Whole-population testing", d: "Testing every item in a set of transactions with software, instead of a sample." },
        { t: "Continuous auditing", d: "Testing transactions automatically as they happen, rather than only at set visits." }
      ],
      example: {
        scenario: "Lowther Audit audits Brindle Garden Centres, which processes 900,000 till transactions a year. In the past the team tested a sample of 60.",
        steps: [
          "The team imports every transaction into analytics software.",
          "It recalculates each sale and matches refunds to original sales: the whole population is tested.",
          "It flags refunds processed after closing time and discounts just under the manager-approval limit.",
          "The auditors look into the 40 flagged items and find one till operator issuing false refunds.",
          "Before relying on the results, they check the data they imported is complete."
        ],
        answer: "Analytics let Lowther test every transaction and aim its work at the riskiest items, but its findings rely on complete data and on the auditors' judgement."
      },
      traps: [
        { wrong: "Predictive analytics explains why something happened.", right: "Diagnostic explains why; predictive estimates what will happen." },
        { wrong: "More data always gives more reliable answers.", right: "Veracity matters: poor data gives poor answers, however much of it there is." },
        { wrong: "Testing the whole population removes audit risk.", right: "It improves coverage, but the auditor still judges what the results mean." },
        { wrong: "Big data means structured spreadsheets.", right: "Much big data is unstructured: text, images, recordings." }
      ],
      check: {
        q: "Which 'V' of big data describes how many different forms the data comes in?",
        options: ["Volume", "Variety", "Velocity"],
        answer: 1,
        why: "Variety is the range of forms, such as figures, text, images and video. Volume is quantity; velocity is speed."
      }
    },
    c7d: {
      cap: "Shared ledgers",
      tldr: "A blockchain is a shared, chained, hard-to-alter ledger agreed by its participants; it cuts reconciling but cannot check real-world truth.",
      icon: "lock",
      points: [
        { h: "Distributed ledger", t: "A record of transactions with **copies held by many participants** (nodes) and kept in step, instead of one owner holding the master copy. A **blockchain** is the best-known kind.", e: "Picture a group of five friends sharing holiday costs. Instead of one person keeping the only list of who paid what, each friend keeps a copy. Every time someone pays, all five lists are updated together, so they always match.\nThat is a **distributed ledger**. A ledger is a record of transactions. \"Distributed\" means **copies are held by many participants**, called **nodes**, and kept in step, rather than one owner holding the master copy.\nA **blockchain** is the best-known kind of distributed ledger." },
        { h: "Blocks in a chain", t: "Transactions are grouped into **blocks**, each **time-stamped** and holding a **cryptographic hash** (a digital fingerprint) of the block before. Changing an old block would break every link after it.", e: "Imagine a notebook where each page lists a day's payments. At the bottom of each page you write a special code made from everything on the page before. If someone secretly changed a figure on an old page, its code would no longer match, and every page after it would show the break.\nA blockchain works like this. Transactions are grouped into **blocks**. Each block is **time-stamped**, showing when it was made, and holds a **cryptographic hash** of the block before. A hash is a digital fingerprint: a short code that changes completely if the data changes even slightly.\nThis chaining makes old records very hard to alter secretly." },
        { h: "Decentralised, by consensus", t: "No **central authority** approves entries. Participants follow a **consensus** mechanism (such as proof of work or proof of stake) to agree that a new block is valid before it joins the chain.", e: "With a normal bank transfer, the bank is the **central authority**: it checks and approves the payment. In a blockchain there is no such boss.\nInstead, the participants must agree among themselves that each new block of transactions is genuine before it is added. The method they use to agree is called a **consensus** mechanism. Two common ones are **proof of work**, where computers compete to solve a hard puzzle, and **proof of stake**, where participants who put up (stake) some of their own currency are chosen to check blocks.\nThis is what **decentralised** means: control is spread out, not held by one body." },
        { h: "Immutable and transparent", t: "Once confirmed, entries are **practically impossible to alter or delete** (immutable), so the record is **tamper-evident**. Participants see **the same version**, giving a clear audit trail.", e: "Think of something written in permanent ink in a book that everyone holds a copy of. Once it is written, you cannot rub it out, and if you tried to change your copy, everyone else's would show the difference.\nBlockchain entries work like that. Once confirmed, they are **practically impossible to alter or delete**. The word for this is **immutable**, meaning unchangeable. Any attempt to change them would be obvious, so the record is **tamper-evident**.\nBecause all participants see **the same version**, anyone can follow the history of a transaction. That gives a clear **audit trail**." },
        { h: "Smart contracts", t: "Programs on the blockchain that **carry out an agreement automatically** when set conditions are met, such as releasing payment when a delivery is recorded.", e: "Think of a vending machine. You put in $2 and press a button, and it gives you a drink. No shop assistant is needed: the rule \"if paid, then give drink\" runs by itself.\nA **smart contract** is a program on a blockchain that works like this. It **carries out an agreement automatically** once set conditions are met.\nFor example, a buyer and supplier agree that payment will be made when goods arrive. When the delivery is recorded on the blockchain, the smart contract releases the payment at once, with no one needing to approve it by hand." },
        { h: "Public or permissioned", t: "**Public (permissionless)**: anyone may join and validate, as with cryptocurrencies. **Permissioned (private)**: only **approved participants** join, common between businesses.", e: "Compare a public park, which anyone can enter, with a members-only club, where only approved people get in.\nA **public** or **permissionless** blockchain is like the park: anyone may join, see the records and help check new blocks. Cryptocurrencies, digital money such as Bitcoin, use this kind.\nA **permissioned** or **private** blockchain is like the club: only **approved participants** can join. A group of companies trading with each other, such as a manufacturer, its suppliers and its bank, would usually choose this, because they want to know exactly who is on the network." },
        { h: "Uses in accountancy", t: "Both parties share **one record**, so less **reconciling** of separate ledgers; faster **settlement**; **tracing goods** through a supply chain; reliable evidence of when transactions were recorded.", e: "Today a supplier keeps its own record of what a customer owes, and the customer keeps its own record of what it owes the supplier. Each month, someone compares the two and chases the differences. This is called **reconciling**.\nIf both share **one record** on a blockchain, there is nothing to compare, so less reconciling is needed. Payments can be completed faster (**settlement**). A food company can **trace goods** from the farm to the shop shelf, step by step. And the time-stamps give reliable evidence of exactly when each transaction was recorded." },
        { h: "Limits", t: "It records what is entered: **wrong or false data is kept just as permanently**, and it cannot prove the goods exist. Others: **energy** use (proof of work), speed, cost, unsettled regulation. Judgement on valuation and classification stays with accountants.", e: "A blockchain records what is put into it. If a warehouse worker enters \"100 boxes received\" when only 60 arrived, the false figure is kept **just as permanently** as a true one. The blockchain cannot go and count the boxes, so it cannot prove the goods exist.\nThere are other limits. **Proof of work** uses a great deal of electricity (**energy**). Some blockchains are slow and costly to run, and the laws around them are still unclear.\nAnd accountants are still needed to decide what things are worth (**valuation**) and how to show them in the accounts (**classification**)." }
      ],
      visual: {
        kind: "flow", title: "How a transaction joins a blockchain",
        steps: [
          { h: "Transaction made", t: "A participant records a payment or a transfer of goods" },
          { h: "Shared with the network", t: "Every node receives the transaction" },
          { h: "Consensus", t: "Nodes check it against the rules and agree it is valid" },
          { h: "Block added", t: "Time-stamped, linked by hash to the previous block" },
          { h: "Every copy updated", t: "All participants now hold the same record" }
        ]
      },
      terms: [
        { t: "Distributed ledger", d: "A record of transactions shared and kept in step across many participants, with no single master copy." },
        { t: "Blockchain", d: "A distributed ledger in which transactions are grouped into time-stamped blocks, each linked to the one before by a cryptographic hash (a digital fingerprint of the earlier block)." },
        { t: "Consensus mechanism", d: "The rules by which participants agree that a new block is valid before it is added." },
        { t: "Immutable", d: "Unable, in practice, to be changed or deleted once recorded." },
        { t: "Smart contract", d: "Code on a blockchain that carries out the terms of an agreement automatically when set conditions are met." },
        { t: "Permissioned blockchain", d: "A blockchain that only approved participants may join." }
      ],
      example: {
        scenario: "Carrow Timber sells to twelve builders' merchants. Each month both sides spend days reconciling Carrow's sales ledger with each merchant's purchase ledger.",
        steps: [
          "Carrow and the merchants set up a permissioned blockchain.",
          "Each order and delivery is recorded once and every party holds the same copy.",
          "A smart contract releases the merchant's payment when a delivery is confirmed on the chain.",
          "Month-end reconciliation largely disappears, because there are no separate records to disagree.",
          "A lorry driver confirms a delivery that never arrived: the false entry stays on the chain and must be reversed by a new entry."
        ],
        answer: "The shared ledger saves time and gives a clear trail, but it is only as reliable as what is entered, so controls over inputs and human judgement remain."
      },
      traps: [
        { wrong: "Blockchain proves the recorded goods exist.", right: "It proves what was recorded and when, not that the real-world event happened." },
        { wrong: "A central administrator approves each block.", right: "Participants agree new blocks through a consensus mechanism." },
        { wrong: "Errors on a blockchain can simply be deleted.", right: "Entries are immutable; an error is corrected by a new, reversing entry." },
        { wrong: "Blockchain ends the need for accountants and auditors.", right: "Judgement on valuation, classification and events off the chain is still needed." }
      ],
      check: {
        q: "Who approves a new block on a blockchain?",
        options: ["A central bank", "The participants, by consensus", "The largest user alone"],
        answer: 1,
        why: "A blockchain is decentralised: the participants agree each new block is valid through a consensus mechanism."
      }
    },
    c7e: {
      cap: "Cyber security",
      tldr: "Cyber security protects systems and data from malware, phishing, denial of service and hacking, using layers of controls.",
      icon: "shield",
      points: [
        { h: "What cyber security is", t: "Protecting **networks, devices, programs and data** from attack, damage or **unauthorised access**, so that information stays **confidential**, **accurate** and **available** when needed.", e: "Think of how you protect your home: locks on doors, a safe for valuables, and care about who you let in. **Cyber security** is the same idea for computers. It protects **networks** (connected computers), **devices**, **programs** and **data** from attack, damage or **unauthorised access**, meaning people getting in without permission.\nThe aim is that information stays **confidential** (seen only by the right people), **accurate** (not secretly changed) and **available** (there when needed). For a shop, that means customer card details stay private, prices are correct and the website works." },
        { h: "Malware", t: "**Malicious software**. A **virus** attaches to a file and spreads when it is run; a **worm** copies itself across networks on its own; a **trojan** poses as useful software; **spyware** secretly gathers information.", e: "**Malware** is short for **malicious software**: programs written to cause harm. There are several kinds.\nA **virus** attaches itself to a file, like a spreadsheet, and spreads when someone opens it. A **worm** spreads by itself from computer to computer across a network, with no one needing to open anything. A **trojan** pretends to be useful, like a free game, but secretly does harm once installed, just as the wooden horse in the old story hid soldiers inside. **Spyware** quietly watches what you do and collects information, such as passwords." },
        { h: "Ransomware", t: "Malware that **encrypts or locks** an organisation's files and **demands payment** to release them; attackers may also threaten to publish stolen data. Good **offline back-ups** are the main route to recovery.", e: "One morning, staff at a small law firm switch on their computers and every file is locked. A message says: pay $20,000 to get them back. This is **ransomware**: malware that **encrypts** (scrambles) or locks the files and **demands payment** to release them. The attackers may also threaten to publish the stolen data.\nThe main route to recovery is good **offline back-ups**: copies of the data kept on a disk or system not connected to the network. Then the firm can wipe the computers and restore its files without paying." },
        { h: "Phishing", t: "Messages that **pretend to come from a trusted source** to trick people into revealing passwords, clicking harmful links or making payments. **Spear phishing** targets particular people; aimed at senior executives it is called **whaling**.", e: "An office worker gets an email that looks like it is from her bank. It says her account is locked and asks her to click a link and type her password. The link leads to a fake site run by criminals. This is **phishing**: messages that **pretend to come from a trusted source** to trick people into giving away passwords, clicking harmful links or making payments.\n**Spear phishing** is aimed at one particular person, using details about them to look real. When the target is a senior boss, such as a finance director, it is called **whaling**." },
        { h: "Denial of service", t: "A **denial of service** attack floods a website or system with traffic so **genuine users cannot reach it**. A **distributed denial of service (DDoS)** attack comes from many hijacked computers (a botnet) at once.", e: "Imagine 10,000 people crowding into a small shop's doorway, none of them wanting to buy. Real customers cannot get in. A **denial of service** attack does this to a website: it floods it with so much fake traffic that **genuine users cannot reach it**.\nA **distributed denial of service (DDoS)** attack comes from many computers at once. These are often ordinary people's computers that criminals have secretly taken over, without the owners knowing. A network of such hijacked computers is called a **botnet**.\nAn online shop under such an attack may lose a day's sales." },
        { h: "Hacking", t: "Gaining **unauthorised access** to a system, often through **weak passwords** or **unpatched** software, to steal, change or destroy data.", e: "A burglar looks for an unlocked window. A hacker looks for a weak point in a computer system. **Hacking** means gaining **unauthorised access**: getting into a system without permission.\nCommon ways in are **weak passwords**, such as \"password123\", and **unpatched** software. A patch is an update that fixes a known security hole. If a company does not install it, hackers who know about the hole can walk straight in.\nOnce inside, a hacker may steal data, change it (for example, bank details for payments) or destroy it." },
        { h: "The risks", t: "**Theft or loss of data**, **financial loss** (fraud, ransom, recovery costs), **disruption** to operations, **damage to reputation** and customer trust, and **fines** for failing to protect personal data.", e: "Suppose a small online shop is attacked. What could it lose?\nCustomer data could be stolen or lost. It could suffer **financial loss**: money taken by fraud, a ransom paid, or the cost of repairing systems. Its work could be **disrupted**: no orders for days. Customers who hear about it may stop trusting the shop and shop elsewhere: **damage to reputation**.\nAnd if personal data was not properly protected, the authorities may impose **fines**. These are the main risks a cyber attack brings." },
        { h: "Layers of protection", t: "**Firewalls** filter network traffic; **encryption** makes data unreadable without the key; **access control** (strong passwords, multi-factor authentication, least privilege); **staff training**; regular **back-ups**; prompt **updates**; anti-malware software.", e: "A bank does not rely on one lock. It has guards, cameras, a vault and alarms. Cyber security also uses **layers**, so if one fails, another still protects.\nA **firewall** filters traffic in and out of a network. **Encryption** scrambles data so it is unreadable without a key. **Access control** includes strong passwords, **multi-factor authentication** (a second proof, such as a code sent to your phone) and **least privilege**: each person can reach only what their job needs.\nAdd to this **staff training**, regular **back-ups**, prompt software **updates** and anti-malware software." }
      ],
      visual: {
        kind: "compare", title: "Attacks and the defences that meet them",
        cols: ["What it does", "Main defences"],
        rows: [
          { h: "Malware", cells: ["Harmful software damages or steals data", "Anti-malware, updates, care with downloads"] },
          { h: "Ransomware", cells: ["Locks files and demands payment", "Offline back-ups, updates, training"] },
          { h: "Phishing", cells: ["Tricks people into giving access", "Staff training, multi-factor authentication"] },
          { h: "Denial of service", cells: ["Floods a system so users cannot connect", "Traffic filtering, firewalls, spare capacity"] },
          { h: "Hacking", cells: ["Breaks in without permission", "Firewalls, access control, prompt patching"] }
        ]
      },
      terms: [
        { t: "Cyber security", d: "Protecting networks, devices, programs and data from attack, damage or unauthorised access." },
        { t: "Malware", d: "Software designed to damage systems, steal data or give attackers control, such as viruses, worms and trojans." },
        { t: "Ransomware", d: "Malware that locks or encrypts (scrambles) files and demands payment to release them." },
        { t: "Phishing", d: "Fraudulent messages that pretend to come from a trusted source to trick people into giving away access or money." },
        { t: "Denial of service attack", d: "Flooding a system with traffic so that genuine users cannot use it." },
        { t: "Firewall", d: "Hardware or software that controls traffic between a network and the outside world according to set rules." },
        { t: "Encryption", d: "Scrambling data so that only those with the key can read it." },
        { t: "Multi-factor authentication", d: "Requiring two or more proofs of identity, such as a password and a code sent to a phone, before access is given." }
      ],
      example: {
        scenario: "A clerk at Ostler Freight opens an email that looks like a courier's delivery notice and clicks its link. Overnight, ransomware encrypts the company's accounting files.",
        steps: [
          "Attack: phishing delivered the ransomware; the attack hits the availability of data.",
          "Recovery: the information technology (IT) manager restores the files from last night's back-up, kept offline so the ransomware could not reach it.",
          "Cause: the clerk was fooled and the software exploited had not been updated.",
          "Response: phishing training for all staff, prompt updates, multi-factor authentication and access limited to what each job needs."
        ],
        answer: "No single control is enough: training and updates help prevent attacks, firewalls and access controls limit them, and back-ups make recovery possible."
      },
      traps: [
        { wrong: "Encryption stops data being stolen.", right: "It makes stolen or intercepted data unreadable without the key." },
        { wrong: "A firewall stops every attack.", right: "It filters network traffic but cannot stop a member of staff being tricked." },
        { wrong: "Back-ups prevent ransomware.", right: "They do not stop the attack; they allow recovery, if kept apart from the network." },
        { wrong: "Cyber security is only the information technology (IT) department's job.", right: "Most attacks start with people, so every member of staff needs training." }
      ],
      check: {
        q: "An attacker floods a firm's online shop with traffic until customers cannot reach it. What kind of attack is this?",
        options: ["Phishing", "Ransomware", "Denial of service"],
        answer: 2,
        why: "Overloading a system so genuine users cannot use it is a denial of service attack."
      }
    }
  },
  questions: [
    // c7a: cloud computing
    {
      id: "c7a-01", o: "c7a", type: "mc", marks: 1, diff: 1,
      stem: "Cloud computing gives users access, over the internet, to computing resources that are ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["owned and run by a provider", "installed on each user's own computer", "bought outright by each user"],
      answer: 0,
      wrong: { 1: "Software installed on each machine is the traditional, on-premises approach.", 2: "Cloud resources are usually rented by subscription or use, not bought." },
      why: "In cloud computing a provider owns and runs the servers, storage and software, and users reach them over the internet, usually paying a subscription or by use.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-02", o: "c7a", type: "mc", marks: 1, diff: 1,
      stem: "Which cloud service model gives a business a ready-to-use application, such as an accounting package, run entirely by the provider?",
      options: ["Infrastructure as a service", "Software as a service", "Platform as a service"],
      answer: 1,
      wrong: { 0: "Infrastructure as a service (IaaS) rents servers and storage; the user installs its own systems.", 2: "Platform as a service (PaaS) provides tools to build and run the user's own applications." },
      why: "Software as a service (SaaS) delivers a complete application, such as cloud bookkeeping or payroll, which the provider runs and maintains.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-03", o: "c7a", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin runs a four-person bookkeeping practice. She replaces the accounting software installed on the office computers, and the server it ran on, with a cloud package charged at a monthly fee per user. What is the most likely financial effect?",
      options: [
        "The software becomes free once it has moved online",
        "Upfront costs are replaced by a regular fee",
        "Costs fall each time another user is added",
        "Nobody needs to back up the practice's data"
      ],
      answer: 1,
      wrong: { 0: "The practice still pays a monthly fee.", 2: "A per-user fee rises as users are added.", 3: "The provider backs up its own system, but the practice should still make sure its data is protected and recoverable." },
      why: "Cloud computing replaces large upfront spending on servers and licences with a regular subscription, which can rise or fall with the number of users.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-04", o: "c7a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are benefits of cloud accounting for a small business?",
      options: [
        "The accountant and the client can see the same records at the same time",
        "The system keeps working without an internet connection",
        "Records can be reached from any device with an internet connection",
        "The business keeps full physical control of its servers",
        "Subscription fees stop once the software is set up"
      ],
      answer: [0, 2],
      wrong: { 1: "Cloud systems depend on a working connection.", 3: "The provider owns and controls the servers.", 4: "Fees continue for as long as the service is used." },
      why: "Cloud accounting holds one live set of records online, so the accountant and the client can work on them together, from anywhere with an internet connection.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-05", o: "c7a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about cloud computing true or false?",
      rows: [
        "A public cloud is shared by many customers of one provider",
        "Moving data to the cloud removes the user's data protection duties",
        "Capacity can usually be increased quickly as a business grows",
        "A private cloud serves one organisation only"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Public clouds share one provider's resources among many customers; private clouds serve one organisation. Cloud capacity scales quickly. The user stays responsible for protecting its data even when a provider holds it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-06", o: "c7a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a risk of cloud computing for a business?",
      options: ["Dependence on a working internet connection", "Higher upfront spending on servers and licences", "Updates must be installed on each computer separately"],
      answer: 0,
      wrong: { 1: "The cloud usually lowers upfront spending on servers and licences.", 2: "The provider installs updates centrally." },
      why: "Cloud systems are reached over the internet, so a lost connection, or an outage at the provider, can stop the business working.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-07", o: "c7a", type: "mc", marks: 2, diff: 3,
      stem: "Gideon, a partner at Ashby & Rowe, is moving client files to a cloud provider. He tells his staff:\n1. The firm remains responsible for keeping client data confidential.\n2. The country where the provider stores the data may affect which data protection rules apply.\nWhich of his statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: where data is held can bring other rules into play.", 1: "Statement 1 is also correct: the duty of confidentiality is not passed to the provider.", 3: "Both statements are correct." },
      why: "Using a provider does not pass on the firm's duty of confidentiality to its clients, and the location of the provider's data centres can affect which laws govern the data.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-08", o: "c7a", type: "mc", marks: 1, diff: 1,
      stem: "The ability of a cloud service to add or remove capacity quickly as demand changes is known as ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["scalability", "encryption", "data redundancy"],
      answer: 0,
      wrong: { 1: "Encryption scrambles data so only key holders can read it.", 2: "Data redundancy means keeping duplicate copies in case one fails." },
      why: "Scalability is the ability to increase or reduce computing capacity quickly, paying for what is used, which is a main benefit of the cloud.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-09", o: "c7a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a benefit of cloud accounting for a firm?",
      options: [
        "Software updates installed centrally by the provider",
        "Full control over where its data is physically held",
        "Real-time access for staff working remotely",
        "Easier sharing of live records with clients"
      ],
      answer: 1,
      wrong: { 0: "Providers maintain and update the software centrally, which is a benefit.", 2: "Access from anywhere with a connection is a benefit.", 3: "Shared live records are a benefit." },
      why: "With the cloud, data sits in the provider's data centres, so the firm has less control over where it is held. Loss of control is a risk, not a benefit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-10", o: "c7a", type: "match", marks: 2, diff: 2,
      stem: "Match each arrangement to the cloud service model it uses.",
      rows: [
        "Renting virtual servers and storage to run its own systems",
        "Using an online payroll package through a web browser",
        "Using a provider's tools to build and run its own client portal"
      ],
      cols: ["Software as a service", "Platform as a service", "Infrastructure as a service"],
      answer: [2, 0, 1],
      why: "Infrastructure as a service (IaaS) supplies raw computing capacity; software as a service (SaaS) supplies a finished application; platform as a service (PaaS) supplies the tools and environment for the user to build its own applications.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-11", o: "c7a", type: "mc", marks: 1, diff: 2,
      stem: "A business that keeps sensitive data in its own private cloud while using a public cloud for email uses a ________ cloud.\n\nWhich word(s) correctly complete this sentence?",
      options: ["community", "hybrid", "public"],
      answer: 1,
      wrong: { 0: "A community cloud is shared by several organisations with common needs.", 2: "Only part of its computing is in the public cloud." },
      why: "A hybrid cloud combines private and public cloud, so an organisation can keep sensitive data private and use public services for the rest.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-12", o: "c7a", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are risks of moving accounting data to a cloud provider?",
      options: ["Service outages at the provider", "Higher capital spending on hardware", "Becoming locked in to one provider"],
      answer: [0, 2],
      wrong: { 1: "The cloud usually reduces capital spending on hardware." },
      why: "The business depends on the provider staying available, and moving years of data and routines to another provider may be slow and costly (vendor lock-in).",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-13", o: "c7a", type: "mc", marks: 2, diff: 2,
      stem: "Brackley Joinery has used one cloud accounting provider for six years. The provider raises its fee by 40%, but moving years of records and staff routines to another system would be slow and expensive. Which risk of cloud computing does this show?",
      options: ["Lack of scalability", "Loss of confidentiality", "Vendor lock-in", "Denial of service"],
      answer: 2,
      wrong: { 0: "Scalability concerns changing capacity, not the cost of leaving.", 1: "No data has been disclosed.", 3: "A denial of service attack floods a system with traffic." },
      why: "Vendor lock-in is dependence on one provider because switching would be difficult or costly, which weakens the customer's position when prices rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-14", o: "c7a", type: "mc", marks: 1, diff: 1,
      stem: "True or false: with cloud accounting software, the provider rather than the business usually maintains the servers and installs software updates.",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "The provider runs the hardware and updates the software centrally for all users." },
      why: "In the cloud the provider owns and maintains the infrastructure and keeps the software up to date, so users always work on the latest version.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-15", o: "c7a", type: "mc", marks: 2, diff: 2,
      stem: "Fenwick Opticians' office is flooded and every computer in it is ruined. Its accounting records are held in the cloud. What is the main advantage of this for Fenwick?",
      options: [
        "The cloud provider must bear the cost of the flood damage",
        "Staff can work on the records from other devices",
        "The firm no longer has any cyber security risk",
        "The firm no longer needs to keep any records"
      ],
      answer: 1,
      wrong: { 0: "The provider is not responsible for Fenwick's flood damage.", 2: "Cloud data still faces cyber threats.", 3: "Record-keeping duties are unchanged." },
      why: "Data held off-site by a provider survives damage to the office and can be reached from any connected device, which supports recovery after a disaster.",
      rev: ['solve', 'fact']
    },

    // c7b: automation and artificial intelligence
    {
      id: "c7b-01", o: "c7b", type: "mc", marks: 1, diff: 1,
      stem: "Software bots that copy the steps a person takes to complete a repetitive, rule-based computer task are known as ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["robotic process automation", "machine learning", "distributed ledger technology"],
      answer: 0,
      wrong: { 1: "Machine learning learns patterns from data rather than copying fixed steps.", 2: "A distributed ledger is a shared record, not a way of automating tasks." },
      why: "Robotic process automation (RPA) uses software bots that repeat rule-based steps, such as copying data between systems, faster and without tiring.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-02", o: "c7b", type: "mc", marks: 1, diff: 2,
      stem: "What mainly distinguishes machine learning from robotic process automation?",
      options: [
        "It follows a fixed script written step by step",
        "It can only handle data in a set format",
        "It learns patterns from data and improves"
      ],
      answer: 2,
      wrong: { 0: "Following a fixed script describes robotic process automation (RPA).", 1: "Needing data in a set format describes robotic process automation (RPA); artificial intelligence (AI) can handle unstructured data." },
      why: "Robotic process automation (RPA) repeats rules it is given; machine learning finds patterns in training data and improves as it sees more, without every rule being programmed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-03", o: "c7b", type: "match", marks: 2, diff: 2,
      stem: "Match each finance task to the technology best suited to it.",
      rows: [
        "Copying invoice totals from a standard form into the ledger each night",
        "Reading thousands of leases and picking out unusual terms",
        "Spotting expense claims unlike an employee's usual pattern",
        "Downloading bank statements and posting them by fixed rules"
      ],
      cols: ["Robotic process automation", "Artificial intelligence"],
      answer: [0, 1, 1, 0],
      why: "Repetitive tasks with structured data and fixed rules suit robotic process automation (RPA). Reading varied text and recognising unusual patterns need artificial intelligence (AI), such as natural language processing and machine learning.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-04", o: "c7b", type: "mc", marks: 2, diff: 2,
      stem: "Olwen's finance team uses a bot to post supplier invoices. After the largest supplier changes the layout of its invoices, the bot stops posting that supplier's invoices. What does this show about robotic process automation?",
      options: [
        "It needs years of past data before it can start working",
        "It chooses for itself which invoices to post",
        "It works only with cloud accounting systems",
        "It follows fixed rules and cannot adapt by itself"
      ],
      answer: 3,
      wrong: { 0: "Learning from past data describes machine learning, not robotic process automation (RPA).", 1: "A bot makes no choices beyond its rules.", 2: "Robotic process automation (RPA) can work with installed or cloud systems." },
      why: "A robotic process automation (RPA) bot repeats the steps it was set up for. When an input changes in a way its rules do not cover, it fails until someone updates the rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-05", o: "c7b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely effects of automation and artificial intelligence (AI) on the work of accountants?",
      options: [
        "Accountants are no longer responsible for figures produced by artificial intelligence (AI)",
        "Less time is spent on routine data entry",
        "Professional judgement matters less",
        "More time is spent analysing results and advising managers",
        "Demand for data skills falls"
      ],
      answer: [1, 3],
      wrong: { 0: "People remain accountable for the outputs of tools they use.", 2: "Judgement matters more, to check and interpret outputs.", 4: "Demand for data skills rises." },
      why: "Automation takes over routine processing, so accountants spend more of their time interpreting results and advising, while keeping responsibility and judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-06", o: "c7b", type: "mc", marks: 2, diff: 3,
      stem: "Consider the following statements about artificial intelligence (AI):\n1. A machine learning system can give biased results if the data it learned from was biased.\n2. Because AI outputs are produced by software, they need no review by a person.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: artificial intelligence (AI) outputs can be wrong or biased and need review.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct." },
      why: "Machine learning copies patterns in its training data, including any bias in it, so its outputs must be checked and challenged by people.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-07", o: "c7b", type: "mc", marks: 1, diff: 2,
      stem: "An artificial intelligence (AI) system whose reasoning cannot easily be explained to the people relying on it is often called a ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["firewall", "black box", "smart contract"],
      answer: 1,
      wrong: { 0: "A firewall filters network traffic.", 2: "A smart contract is code on a blockchain that carries out an agreement." },
      why: "A black box gives outputs without a clear account of how it reached them, which makes its results harder to check and to rely on.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-08", o: "c7b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about automation and artificial intelligence (AI) true or false?",
      rows: [
        "Robotic process automation (RPA) suits high-volume, repetitive tasks with clear rules",
        "Machine learning needs every rule to be programmed in advance",
        "Artificial intelligence (AI) can work with unstructured data such as text and images",
        "Automating a process removes the need for controls over it"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Robotic process automation (RPA) suits rule-based, repetitive work. Machine learning learns patterns from data rather than being given every rule, and artificial intelligence (AI) can handle text and images. Automated processes still need controls, since one wrong rule repeats on every item.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-09", o: "c7b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following tasks is LEAST suitable for robotic process automation?",
      options: ["Judging whether a provision is reasonable", "Copying data between two separate systems each day", "Producing standard monthly reports"],
      answer: 0,
      wrong: { 1: "Copying data by fixed steps is a typical robotic process automation (RPA) task.", 2: "Standard reports follow set rules, so they suit robotic process automation (RPA)." },
      why: "Judging a provision needs professional judgement about uncertain future events; robotic process automation (RPA) can only repeat fixed rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-10", o: "c7b", type: "mc", marks: 2, diff: 2,
      stem: "Why can an error in an automated process do more harm than the same error made once by a clerk?",
      options: [
        "Automated errors can never be corrected",
        "Automated systems keep no record of their work",
        "It repeats on every item the process handles",
        "Software errors fall outside any controls"
      ],
      answer: 2,
      wrong: { 0: "Errors can be corrected once found.", 1: "Automated systems usually keep detailed logs.", 3: "Controls should cover automated processes too." },
      why: "An automated process applies the same rule to every transaction, so one wrong rule or set-up error is repeated many times before anyone notices.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-11", o: "c7b", type: "mc", marks: 1, diff: 2,
      stem: "Artificial intelligence (AI) that reads and interprets written language, such as customer emails or contracts, is known as ________ processing.\n\nWhich word(s) correctly complete this sentence?",
      options: ["natural language", "batch", "parallel"],
      answer: 0,
      wrong: { 1: "Batch processing handles transactions in groups at set times.", 2: "Parallel processing runs tasks at the same time on several processors." },
      why: "Natural language processing lets artificial intelligence (AI) read and interpret human language, so it can work with unstructured text such as emails and contracts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-12", o: "c7b", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are limitations of artificial intelligence in accounting?",
      options: ["Its output can reflect bias in its training data", "It cannot process large volumes of data", "It may not explain how it reached a result"],
      answer: [0, 2],
      wrong: { 1: "Handling large volumes of data is a strength of artificial intelligence (AI)." },
      why: "Artificial intelligence (AI) learns from past data, so bias in that data carries into its results, and some models cannot easily show their reasoning (the black box problem).",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-13", o: "c7b", type: "mc", marks: 2, diff: 3,
      stem: "Deverell Insurance uses a machine learning tool to flag possibly fraudulent claims. Nkem, an accountant, is asked who is accountable if the tool approves a fraudulent claim it should have flagged. Which answer is correct?",
      options: [
        "The software supplier alone",
        "No one is accountable, as the decision was automated",
        "The managers who chose and oversee the tool",
        "The customer who made the claim"
      ],
      answer: 2,
      wrong: { 0: "The supplier may share blame under its contract, but Deverell's managers remain accountable.", 1: "Automation does not remove accountability.", 3: "The fraudster is liable for the fraud, but managers answer for the control that failed." },
      why: "People stay accountable for the tools they choose, set up and oversee; an automated decision is still the organisation's decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-14", o: "c7b", type: "mc", marks: 1, diff: 2,
      stem: "In machine learning, the past data used to teach a system to recognise patterns is called ________ data.\n\nWhich word(s) correctly complete this sentence?",
      options: ["master", "standing", "training"],
      answer: 2,
      wrong: { 0: "Master data is core reference data, such as the customer list.", 1: "Standing data is information that rarely changes, such as supplier bank details." },
      why: "Training data is the set of past examples from which a machine learning system learns, so its quality and balance shape the results.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-15", o: "c7b", type: "match", marks: 2, diff: 1,
      stem: "As automation and artificial intelligence (AI) spread, is each of the following tasks in a finance function likely to shrink or to grow?",
      rows: [
        "Manually posting routine journals",
        "Checking and interpreting artificial intelligence (AI) outputs",
        "Advising managers on decisions",
        "Keying in sales invoices"
      ],
      cols: ["Likely to shrink", "Likely to grow"],
      answer: [0, 1, 1, 0],
      why: "Routine posting and keying are what bots and artificial intelligence (AI) take over. Reviewing outputs, interpreting them and advising managers need judgement, so they grow.",
      rev: ['solve', 'fact']
    },

    // c7c: big data and data analytics
    {
      id: "c7c-01", o: "c7c", type: "mc", marks: 1, diff: 1,
      stem: "The 'V' of big data that describes the speed at which new data arrives and must be processed is ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["volume", "velocity", "variety"],
      answer: 1,
      wrong: { 0: "Volume is the quantity of data.", 2: "Variety is the range of forms data takes." },
      why: "Velocity is the speed at which data is generated and has to be processed, such as card payments or sensor readings arriving every second.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-02", o: "c7c", type: "match", marks: 2, diff: 2,
      stem: "Match each feature of a retailer's data to the 'V' of big data it describes.",
      rows: [
        "Millions of card payments are recorded each day",
        "Data comes as sales figures, customer reviews and video",
        "Stock sensors send readings every second",
        "Some customer records are incomplete or doubtful"
      ],
      cols: ["Volume", "Velocity", "Variety", "Veracity"],
      answer: [0, 2, 1, 3],
      why: "Volume is quantity, variety is the range of forms, velocity is speed of arrival, and veracity is how reliable the data is.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-03", o: "c7c", type: "mc", marks: 1, diff: 1,
      stem: "Analytics that recommends the best action to take, such as the price to charge, is ________ analytics.\n\nWhich word(s) correctly complete this sentence?",
      options: ["prescriptive", "predictive", "descriptive"],
      answer: 0,
      wrong: { 1: "Predictive analytics estimates what will happen, without recommending an action.", 2: "Descriptive analytics reports what has happened." },
      why: "Prescriptive analytics goes beyond prediction to recommend what to do, for example the price or order quantity that best meets an objective.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-04", o: "c7c", type: "mc", marks: 2, diff: 2,
      stem: "Hollins Leisure's gym memberships fell 12% last quarter. Ada, the management accountant, drills into the data and finds that almost all of the fall came from one site, after its pool closed. Which type of analytics has she used?",
      options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
      answer: 1,
      wrong: { 0: "Descriptive analytics would only report the 12% fall.", 2: "She is not forecasting future memberships.", 3: "She is not recommending an action." },
      why: "Diagnostic analytics asks why something happened, drilling into the data to find the cause, here the closed pool at one site.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-05", o: "c7c", type: "mc", marks: 1, diff: 1,
      stem: "What is the main advantage for an auditor of using data analytics to test a whole population of transactions?",
      options: ["No transaction is left out of the test", "The auditor no longer needs to use any judgement", "The audit fee must fall"],
      answer: 0,
      wrong: { 1: "The auditor must still judge what the results mean.", 2: "Fees depend on many factors; analytics has a cost too." },
      why: "Software can test every item rather than a sample, so no transaction escapes the test and unusual items are easier to find.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-06", o: "c7c", type: "mc", marks: 2, diff: 3,
      stem: "Rufus, an audit manager, makes two statements to his team:\n1. Testing the whole population with analytics removes all audit risk.\n2. Analytics can flag unusual items, such as payments posted at weekends, across all transactions.\nWhich of his statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: risk remains from incomplete data and from judgement on the results.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct." },
      why: "Analytics can scan every transaction for unusual features, but audit risk remains: the data may be incomplete and the auditor must still judge what exceptions mean.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-07", o: "c7c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of big data?",
      options: [
        "It is always accurate because there is so much of it",
        "It includes unstructured data such as emails and images",
        "It fits neatly into a single spreadsheet",
        "It is generated and changes very quickly"
      ],
      answer: [1, 3],
      wrong: { 0: "Veracity is a concern: big data may be incomplete or unreliable.", 2: "Its volume and variety are too great for ordinary tools." },
      why: "Big data is marked by variety (structured and unstructured forms) and velocity (high speed), as well as volume.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-08", o: "c7c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about data analytics true or false?",
      rows: [
        "Predictive analytics reports what happened last year",
        "Unstructured data has no set format, such as text or video",
        "More data always leads to more reliable conclusions",
        "Data visualisation helps users see patterns and outliers"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Reporting the past is descriptive; predictive estimates the future. Unstructured data has no fixed format. Reliability depends on data quality, not quantity. Charts and dashboards make patterns and outliers easy to see.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-09", o: "c7c", type: "mc", marks: 1, diff: 1,
      stem: "Data held in fixed fields, such as a table of invoice numbers, dates and amounts, is ________ data.\n\nWhich word(s) correctly complete this sentence?",
      options: ["structured", "unstructured", "encrypted"],
      answer: 0,
      wrong: { 1: "Unstructured data has no fixed format, such as emails or images.", 2: "Encryption concerns security, not how data is organised." },
      why: "Structured data is organised in defined fields and rows, so it is easy to sort, search and analyse.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-10", o: "c7c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a limitation of data analytics?",
      options: ["It can examine every transaction", "It can find patterns people would miss", "Results are only as good as the data"],
      answer: 2,
      wrong: { 0: "Examining every transaction is a strength.", 1: "Finding hidden patterns is a strength." },
      why: "If the data is incomplete or inaccurate, the analysis will be too: veracity limits what analytics can show.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-11", o: "c7c", type: "mc", marks: 2, diff: 2,
      stem: "Corran Logistics uses records of past breakdowns, mileage and servicing to work out which of its lorries are likely to fail in the coming month. Which type of analytics is this?",
      options: ["Descriptive", "Prescriptive", "Diagnostic", "Predictive"],
      answer: 3,
      wrong: { 0: "Descriptive analytics only reports past breakdowns.", 1: "Prescriptive would go on to recommend the action, such as a servicing schedule.", 2: "Diagnostic explains why past breakdowns happened." },
      why: "Predictive analytics uses patterns in past data to estimate what is likely to happen, here which lorries may break down.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-12", o: "c7c", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are uses of data analytics in an audit?",
      options: ["Recalculating every depreciation charge", "Signing the audit report in place of the partner", "Matching every sales invoice to a despatch record"],
      answer: [0, 2],
      wrong: { 1: "The audit opinion is a matter of professional judgement for the engagement partner." },
      why: "Analytics software can recalculate and match whole populations of transactions quickly; forming and signing the opinion stays with the auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-13", o: "c7c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a benefit of data analytics for a finance function?",
      options: [
        "Faster spotting of unusual transactions",
        "An end to the need for data controls",
        "Better forecasts of demand",
        "Insight drawn from large volumes of data"
      ],
      answer: 1,
      wrong: { 0: "Spotting unusual items quickly is a benefit.", 2: "Better forecasting is a benefit.", 3: "Insight from large data sets is a benefit." },
      why: "Analytics relies on good data, so controls over data quality and access matter more, not less.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-14", o: "c7c", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following structured or unstructured data?",
      rows: [
        "A ledger of sales invoices",
        "Recordings of customer phone calls",
        "Photos of damaged goods sent by customers",
        "A payroll table of hours worked and pay rates"
      ],
      cols: ["Structured", "Unstructured"],
      answer: [0, 1, 1, 0],
      why: "Ledgers and payroll tables hold data in fixed fields, so they are structured. Recordings and photos have no fixed format, so they are unstructured.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-15", o: "c7c", type: "mc", marks: 1, diff: 2,
      stem: "Using software to test a client's transactions automatically as they happen, rather than only at set visits, is known as ________ auditing.\n\nWhich word(s) correctly complete this sentence?",
      options: ["interim", "continuous", "statutory"],
      answer: 1,
      wrong: { 0: "An interim audit is a visit part-way through the year, not testing as transactions happen.", 2: "A statutory audit is one required by law, however it is carried out." },
      why: "Continuous auditing uses analytics to test transactions as they occur, so problems are found quickly instead of months later.",
      rev: ['solve', 'fact']
    },

    // c7d: blockchain and distributed ledgers
    {
      id: "c7d-01", o: "c7d", type: "mc", marks: 1, diff: 1,
      stem: "A blockchain is a type of ________ ledger, with copies held by many participants.\n\nWhich word(s) correctly complete this sentence?",
      options: ["central", "nominal", "distributed"],
      answer: 2,
      wrong: { 0: "A blockchain has no single central copy or owner.", 1: "The nominal ledger is a business's general ledger of accounts." },
      why: "A distributed ledger is shared and kept in step across many participants; a blockchain is the best-known form.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-02", o: "c7d", type: "mc", marks: 1, diff: 2,
      stem: "What makes it very hard to change a block once it has been added to a blockchain?",
      options: [
        "Each block holds a hash of the block before",
        "A central bank checks and approves every change",
        "Blocks are kept on one secure central server"
      ],
      answer: 0,
      wrong: { 1: "No central authority controls a blockchain.", 2: "Copies are held by many participants, not on one server." },
      why: "Each block contains a cryptographic hash of the previous one, so altering an old block breaks every later link and the other copies show the change.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-03", o: "c7d", type: "mc", marks: 2, diff: 2,
      stem: "How is a new block of transactions accepted on to a blockchain?",
      options: [
        "The largest participant approves it on its own",
        "A central administrator signs it off",
        "It is added at once without any checks",
        "Participants agree it is valid by set rules"
      ],
      answer: 3,
      wrong: { 0: "No single participant controls approval.", 1: "A blockchain has no central administrator.", 2: "Each block is validated before it is added." },
      why: "Blockchains use a consensus mechanism, such as proof of work or proof of stake, by which participants agree a block is valid before it joins the chain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-04", o: "c7d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about blockchain true or false?",
      rows: [
        "Every entry on a blockchain is proven true in the real world",
        "A blockchain needs no single central authority",
        "Participants hold the same, shared version of the ledger",
        "Mistakes recorded on a blockchain are easy to delete"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "A blockchain is decentralised and every participant holds the same record. It shows what was entered and when, not that the event really happened, and entries cannot practically be deleted: errors are reversed by new entries.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-05", o: "c7d", type: "mc", marks: 1, diff: 1,
      stem: "Code on a blockchain that carries out the terms of an agreement automatically once set conditions are met is a ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["standing order", "smart contract", "service level agreement"],
      answer: 1,
      wrong: { 0: "A standing order is a bank instruction to pay a fixed sum regularly, with no conditions checked.", 2: "A service level agreement sets the standard of service expected; it does not carry itself out." },
      why: "A smart contract is a program on a blockchain that runs by itself, for example releasing payment once a delivery is recorded.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-06", o: "c7d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of blockchain?",
      options: [
        "Any single participant can easily change past records",
        "Some versions use a great deal of energy",
        "It needs one trusted central party to work",
        "Wrong data is recorded as permanently as correct data"
      ],
      answer: [1, 3],
      wrong: { 0: "Past records are practically immutable.", 2: "A blockchain works without a central party." },
      why: "Proof-of-work blockchains use large amounts of energy, and a blockchain records whatever is entered: false or mistaken entries are kept just as firmly as true ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-07", o: "c7d", type: "mc", marks: 2, diff: 2,
      stem: "Ivo's company, Tarnwood Coffee, records each sack of beans on a blockchain shared with growers, shippers and roasters, from farm to shop. What is the main benefit?",
      options: [
        "Tarnwood no longer needs to employ any accountants",
        "The quality of the beans is guaranteed",
        "All parties can trace each sack on one record",
        "Shipping costs fall to nothing"
      ],
      answer: 2,
      wrong: { 0: "Accountants are still needed for judgement and reporting.", 1: "The record shows what was entered, not the quality of the beans.", 3: "Blockchain does not remove the cost of shipping." },
      why: "A shared, tamper-evident record lets every party in the supply chain trace goods and see the same history.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-08", o: "c7d", type: "mc", marks: 2, diff: 3,
      stem: "Consider the following statements:\n1. A blockchain shared by two companies can reduce the need for them to reconcile their separate records.\n2. Blockchain removes the need for auditors, because its records cannot be wrong.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: records can be wrong at entry, and judgement is still needed.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct." },
      why: "With one shared record there are no separate ledgers to disagree, but entries can still be false or mistaken, and valuation and classification need auditors' judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-09", o: "c7d", type: "mc", marks: 1, diff: 1,
      stem: "Cryptocurrencies such as bitcoin are the best-known use of ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["cloud computing", "robotic process automation", "blockchain"],
      answer: 2,
      wrong: { 0: "Cloud computing rents computing resources over the internet.", 1: "Robotic process automation (RPA) uses bots to repeat rule-based tasks." },
      why: "Cryptocurrencies record who owns what on public blockchains, which was the first widespread use of the technology.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-10", o: "c7d", type: "mc", marks: 1, diff: 2,
      stem: "A blockchain that only approved participants may join is a ________ blockchain.\n\nWhich word(s) correctly complete this sentence?",
      options: ["public", "permissioned", "permissionless"],
      answer: 1,
      wrong: { 0: "A public blockchain is open for anyone to join.", 2: "Permissionless is another name for a public blockchain." },
      why: "A permissioned (private) blockchain restricts who may join and validate, which suits a group of businesses that know one another.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-11", o: "c7d", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the feature of blockchain it shows.",
      rows: [
        "Participants agree which new transactions are valid",
        "No single party controls the record",
        "Payment is released automatically when goods arrive",
        "Once added, entries cannot practically be altered"
      ],
      cols: ["Decentralised", "Immutable", "Consensus", "Smart contract"],
      answer: [2, 0, 3, 1],
      why: "Consensus is how participants agree new blocks; decentralised means no central controller; a smart contract carries out terms automatically; immutable means confirmed entries cannot practically be changed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-12", o: "c7d", type: "mc", marks: 2, diff: 3,
      stem: "Wenna's company records all its sales on a blockchain shared with its customers. Which of the following tasks still needs an accountant's judgement?",
      options: [
        "Checking that each block links correctly to the one before",
        "Judging when contract revenue should be recognised",
        "Approving each block before it is added",
        "Copying every transaction into a paper ledger"
      ],
      answer: 1,
      wrong: { 0: "The links are checked by the system itself through the hashes.", 2: "Blocks are approved by consensus, not by an accountant.", 3: "Copying a shared record by hand adds nothing." },
      why: "Blockchain records transactions reliably, but applying accounting standards, such as when to recognise revenue, needs professional judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-13", o: "c7d", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are features of a blockchain?",
      options: ["Records are shared across many computers", "One administrator can edit past entries", "Entries are time-stamped and linked in order"],
      answer: [0, 2],
      wrong: { 1: "No one can practically edit confirmed entries, and there is no central administrator." },
      why: "A blockchain is distributed across many nodes, and its blocks are time-stamped and chained in order by hashes.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-14", o: "c7d", type: "mc", marks: 1, diff: 2,
      stem: "True or false: a blockchain can confirm that the goods described in a recorded transaction really exist.",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "The chain proves what was recorded and when, not that the goods exist." },
      why: "Blockchain secures the record once it is made but cannot check the real world: if a false delivery is entered, it is recorded like any other.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-15", o: "c7d", type: "mc", marks: 2, diff: 2,
      stem: "Why are blockchain records described as immutable?",
      options: [
        "Only one person may view each entry",
        "Entries are also kept on paper",
        "Entries are deleted automatically after a set period",
        "Confirmed entries cannot practically be changed"
      ],
      answer: 3,
      wrong: { 0: "Participants generally share the same view of the ledger.", 1: "Blockchains are digital records; paper copies play no part.", 2: "Entries are kept permanently." },
      why: "Because each block is linked by hash to the one before and copies are held by many participants, confirmed entries cannot practically be altered or deleted.",
      rev: ['solve', 'fact']
    },

    // c7e: cyber security
    {
      id: "c7e-01", o: "c7e", type: "mc", marks: 1, diff: 1,
      stem: "Malicious software that encrypts an organisation's files and demands payment to unlock them is known as ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["spyware", "ransomware", "adware"],
      answer: 1,
      wrong: { 0: "Spyware secretly gathers information.", 2: "Adware displays unwanted advertising." },
      why: "Ransomware locks or encrypts data and demands a ransom for its release, attacking the availability of the organisation's information.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-02", o: "c7e", type: "mc", marks: 1, diff: 1,
      stem: "What is a denial of service attack?",
      options: [
        "Tricking staff into revealing their passwords",
        "Secretly recording what users type",
        "Flooding a system so real users cannot use it"
      ],
      answer: 2,
      wrong: { 0: "This describes phishing.", 1: "This describes spyware such as a keylogger." },
      why: "A denial of service attack overloads a website or system with traffic so that genuine users cannot reach it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-03", o: "c7e", type: "match", marks: 2, diff: 2,
      stem: "Match each incident to the type of cyber-attack it describes.",
      rows: [
        "An email that appears to be from the bank asks staff to confirm their login",
        "Thousands of hijacked computers send requests until a website stops responding",
        "An outsider breaks into the network through an unpatched weakness",
        "A program hidden in a downloaded file damages data"
      ],
      cols: ["Malware", "Phishing", "Denial of service", "Hacking"],
      answer: [1, 2, 3, 0],
      why: "A fake message seeking credentials is phishing; overwhelming a site with traffic is (distributed) denial of service; unauthorised entry through a weakness is hacking; harmful hidden software is malware.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-04", o: "c7e", type: "mc", marks: 2, diff: 2,
      stem: "Sorrel Dental's files are encrypted by ransomware and a message demands payment. Bram, the practice manager, takes a back-up every day to a drive he keeps disconnected from the network. Which control will most help Sorrel recover its files?",
      options: ["Its firewall", "Its staff training", "The offline back-up", "Encryption of its data"],
      answer: 2,
      wrong: { 0: "The firewall did not stop the attack and cannot restore files.", 1: "Training helps prevent attacks but cannot restore lost files.", 3: "Encryption protects confidentiality; it cannot undo the attacker's encryption." },
      why: "A back-up kept apart from the network cannot be reached by the ransomware, so the files can be restored without paying.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-05", o: "c7e", type: "mc", marks: 1, diff: 1,
      stem: "A ________ controls which traffic may pass between an organisation's internal network and the internet, using set rules.\n\nWhich word(s) correctly complete this sentence?",
      options: ["firewall", "back-up", "patch"],
      answer: 0,
      wrong: { 1: "A back-up is a copy of data kept for recovery.", 2: "A patch is a software update that fixes a weakness." },
      why: "A firewall filters network traffic against set rules, blocking unauthorised connections into or out of the organisation's network.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-06", o: "c7e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO measures most directly reduce the risk that a phishing email leads to unauthorised access?",
      options: [
        "Daily back-ups stored off-site",
        "Training staff to spot suspicious emails",
        "Adding more server capacity",
        "Multi-factor authentication on user accounts",
        "Encrypting the hard drives of laptops"
      ],
      answer: [1, 3],
      wrong: { 0: "Back-ups help recovery but do not stop stolen logins being used.", 2: "Extra capacity helps against denial of service, not phishing.", 4: "Drive encryption protects lost or stolen devices." },
      why: "Trained staff are less likely to fall for the email, and multi-factor authentication means a stolen password alone is not enough to log in.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-07", o: "c7e", type: "mc", marks: 2, diff: 3,
      stem: "Consider the following statements about encryption:\n1. Encryption stops data from being intercepted.\n2. Encryption makes intercepted data unreadable to anyone without the key.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: encrypted data can still be intercepted.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct." },
      why: "Encryption does not stop data being captured or stolen; it scrambles it so that only someone with the key can read it, protecting confidentiality.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-08", o: "c7e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about cyber security true or false?",
      rows: [
        "A virus attaches to a file and spreads when that file is run",
        "Installing software updates promptly closes known weaknesses",
        "A firewall alone protects a business against every cyber-attack",
        "Cyber security covers data, devices, networks and programs"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Viruses spread through infected files; updates fix known flaws; cyber security protects networks, devices, programs and data. A firewall filters traffic but cannot stop, for example, a member of staff being tricked by phishing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-09", o: "c7e", type: "mc", marks: 1, diff: 2,
      stem: "Giving each user access only to the systems and data needed for their job follows the principle of ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["least privilege", "segregation of duties", "multi-factor authentication"],
      answer: 0,
      wrong: { 1: "Segregation of duties splits the stages of a task between different people.", 2: "Multi-factor authentication checks identity; it does not set what a user may reach." },
      why: "Least privilege limits each user to what their role needs, so a stolen login or a careless user can do less harm.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-10", o: "c7e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a likely consequence of a successful cyber-attack on a business?",
      options: [
        "A lower insurance premium",
        "Loss of customer trust",
        "Fines for failing to protect personal data",
        "Disruption to operations"
      ],
      answer: 0,
      wrong: { 1: "Reputational damage is a common consequence.", 2: "Regulators may fine a business that fails to protect personal data.", 3: "Attacks often halt systems and operations." },
      why: "Attacks bring disruption, loss of trust, possible fines and financial loss. A claim history tends to raise, not lower, insurance costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-11", o: "c7e", type: "mc", marks: 1, diff: 1,
      stem: "Why should software updates (patches) be installed promptly?",
      options: [
        "They encrypt all of the organisation's stored data",
        "They fix known weaknesses attackers use",
        "They make back-ups unnecessary"
      ],
      answer: 1,
      wrong: { 0: "Patches fix software; they do not encrypt data.", 2: "Back-ups are still needed for recovery." },
      why: "Attackers look for known flaws in out-of-date software; installing patches quickly closes those gaps.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-12", o: "c7e", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are forms of malware?",
      options: ["Trojan", "Firewall", "Worm"],
      answer: [0, 2],
      wrong: { 1: "A firewall is a protection, not malicious software." },
      why: "A trojan disguises itself as useful software, and a worm copies itself across networks on its own: both are malicious software.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-13", o: "c7e", type: "mc", marks: 2, diff: 2,
      stem: "Callum, finance director of Riverbend Foods, receives an email that appears to come from the chief executive. It names a real supplier and urgently asks him to pay its latest invoice into a new bank account. What is this most likely to be?",
      options: ["A denial of service attack", "A software worm", "A firewall failure", "A targeted phishing attack"],
      answer: 3,
      wrong: { 0: "Denial of service floods a system with traffic.", 1: "A worm spreads by itself across networks; this is a deceptive message.", 2: "Firewalls filter traffic; this is a deception aimed at a person." },
      why: "A message that poses as a trusted person to trick a senior manager into paying money is targeted (spear) phishing, sometimes called whaling.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-14", o: "c7e", type: "match", marks: 2, diff: 2,
      stem: "Match each information technology (IT) security measure to what it mainly does for the business.",
      rows: ["Back-ups", "Firewall", "Staff training", "Encryption"],
      cols: [
        "Blocks unwanted network traffic",
        "Keeps data unreadable to outsiders",
        "Lets lost data be restored",
        "Reduces mistakes such as clicking bad links"
      ],
      answer: [2, 0, 3, 1],
      why: "Back-ups allow recovery; firewalls filter traffic; training helps people spot and avoid attacks; encryption keeps data confidential without the key.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-15", o: "c7e", type: "mc", marks: 1, diff: 1,
      stem: "Asking for a password and also a code sent to the user's phone before allowing a login is an example of ________.\n\nWhich word(s) correctly complete this sentence?",
      options: ["encryption", "a firewall", "multi-factor authentication"],
      answer: 2,
      wrong: { 0: "Encryption scrambles data; it does not check who is logging in.", 1: "A firewall filters network traffic." },
      why: "Multi-factor authentication needs two or more proofs of identity, so a stolen password on its own is not enough.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7a-16", o: "c7a", type: "mc", marks: 1, diff: 2,
      stem: "Pinto & Hale, a firm of accountants, wants its two developers to build a budgeting app for clients. They will use a cloud provider's development tools and run the app on the provider's systems, without buying, setting up or maintaining any servers or operating systems of their own.\nWhich cloud service model fits?",
      options: ["Software as a service", "Infrastructure as a service", "Platform as a service"],
      answer: 2,
      wrong: { 0: "Software as a service (SaaS) gives a ready-made application to use; the firm wants to build its own.", 1: "Infrastructure as a service (IaaS) rents servers and storage, which the firm would still have to set up and run." },
      why: "Platform as a service gives tools to build and run your own applications, with the provider managing the servers and operating systems underneath.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7b-16", o: "c7b", type: "mc", marks: 2, diff: 2,
      stem: "Corley Insurance receives about 3,000 claim emails a week, each written freely by customers in their own words. It wants software that reads each email, works out what kind of claim it is and which team should handle it, and becomes more accurate as it sees more examples over time.\nWhich technology best fits this need?",
      options: [
        "Robotic process automation",
        "A rule-based macro",
        "Machine learning",
        "A distributed ledger"
      ],
      answer: 2,
      wrong: { 0: "Robotic process automation (RPA) copies fixed steps on structured data and does not learn from examples.", 1: "A fixed macro cannot handle free text written in many different ways, and does not improve.", 3: "A distributed ledger records transactions; it does not read or sort text." },
      why: "Machine learning learns patterns from data and improves with more examples; with natural language processing it can handle unstructured text such as emails.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7c-16", o: "c7c", type: "mc", marks: 2, diff: 3,
      stem: "An audit team uses software to test all 280,000 sales transactions of Fenmore Retail. It flags 63 entries posted at 3am by a user who normally works days. The audit senior, Kwame, says the flags prove that a fraud took place, so the team needs no further work on sales.\nWhich statement about Kwame's view is correct?",
      options: [
        "He is right: flags in the whole population prove fraud",
        "He is wrong: the 63 items are false alarms to ignore",
        "He is right: testing everything removes audit risk",
        "He is wrong: the flags show where to look, not why"
      ],
      answer: 3,
      wrong: { 0: "Analytics finds unusual items; it cannot by itself prove intent or fraud.", 1: "Unusual items need following up; they cannot be dismissed without enquiry.", 2: "Whole-population testing does not remove audit risk or the need for scepticism." },
      why: "Analytics points to where to look; the auditor must still investigate the exceptions and judge what they mean, with professional scepticism.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-16", o: "c7d", type: "mc", marks: 2, diff: 2,
      stem: "Harlow Grain and a chain of bakeries record every delivery on a blockchain that only the two companies and their bank may join. When the bakery's warehouse scans a delivery as received, payment for it is released from the bakery's account at once, with no invoice approval by staff.\nWhat releases the payment?",
      options: ["Proof of work", "A public blockchain", "A consensus mechanism", "A smart contract"],
      answer: 3,
      wrong: { 0: "Proof of work is a way of agreeing that blocks are valid; it does not pay anyone.", 1: "Only approved parties may join, so the blockchain is permissioned, not public.", 2: "Consensus confirms new blocks; it does not carry out the payment terms." },
      why: "A smart contract is a program on the blockchain that carries out an agreement automatically when set conditions are met, such as paying when a delivery is recorded.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-16", o: "c7e", type: "mc", marks: 2, diff: 2,
      stem: "On the busiest day of its winter sale, the website of Tilbury Outdoor slows and then stops responding. Its information technology (IT) team finds that thousands of computers around the world, most of them hijacked home devices, are all sending requests to the site at the same time. No data has been taken or changed.\nWhich type of attack is this?",
      options: ["Ransomware locking the site's files", "Spear phishing of the site's staff", "A distributed denial of service attack", "Spyware collecting customer data"],
      answer: 2,
      wrong: { 0: "Ransomware encrypts files and demands payment; nothing has been locked here.", 1: "Spear phishing is a targeted message to trick a person, not a flood of traffic.", 3: "Spyware secretly gathers information, and no data has been taken." },
      why: "A denial of service attack floods a system so genuine users cannot reach it; when the traffic comes from many hijacked computers (a botnet) it is a distributed denial of service (DDoS) attack.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-17", o: "c7e", type: "mr", marks: 2, diff: 2,
      stem: "Brindle Dental's patient files were encrypted by ransomware that arrived when a receptionist opened an attachment to an email claiming to be from a supplier. The practice's only back-up was on a drive connected to the same network, and it was encrypted too. The practice manager asks how to reduce the harm of a repeat attack.\nWhich TWO measures would help most?",
      options: [
        "More server capacity for heavy traffic",
        "Training staff to spot suspect attachments",
        "A larger back-up drive on the network",
        "Paying any future ransom at once",
        "Back-ups kept offline, off the network"
      ],
      answer: [1, 4],
      wrong: { 0: "Extra capacity answers a denial of service attack, not ransomware.", 2: "A drive on the same network would be encrypted again, whatever its size.", 3: "Paying gives no assurance the files return and invites further attacks." },
      why: "Training cuts the chance that staff open the malware, and offline back-ups out of the attackers' reach are the main route to recovery from ransomware.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7d-17", o: "c7d", type: "mr", marks: 2, diff: 2,
      stem: "Saskia, a finance manager, is reading about distributed ledgers for recording inter-company trades. Which TWO of the following statements about a blockchain are correct?",
      options: [
        "A single central party holds the only copy of the ledger",
        "Any user may edit a past entry if the others are offline",
        "Each block of records is linked to the block before it",
        "Entries are very hard to change once recorded without detection"
      ],
      answer: [2, 3],
      wrong: { 0: "A blockchain is a distributed ledger: many participants hold copies, not one central party.", 1: "Changing a past entry needs the network's consensus; one user cannot alter it alone." },
      why: "A blockchain is a distributed ledger in which each block is linked to the one before by a cryptographic hash, so a recorded entry cannot be changed without the change being detected.",
      rev: ['solve', 'fact']
    },
    {
      id: "c7e-18", o: "c7e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following help protect a company's information technology (IT) systems against cyber-attacks?",
      options: [
        "Sending new passwords to staff by unencrypted email",
        "Placing a firewall between the network and the internet",
        "Using two-factor authentication for remote log-ins",
        "Delaying software security updates until the year end"
      ],
      answer: [1, 2],
      wrong: { 0: "Unencrypted email can be intercepted, exposing the passwords.", 3: "Delayed updates leave known weaknesses open for attackers." },
      why: "Firewalls filter traffic between the network and the internet, and two-factor authentication stops a stolen password alone giving access: both are standard cyber security controls.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c7-01", area: "c", o: ["c7a", "c7e"],
      scenario: "Halberd & Lowe, an accountancy firm with 30 staff, is moving its client files and accounting software from its office server to a public cloud provider, paying a monthly fee per user. Staff will work from home and from client offices, and the firm takes on extra staff each spring. Priya, the partner in charge, has asked for advice because last month a member of staff typed her password into a fake login page that arrived in an email that looked like it came from the firm's information technology (IT) supplier.",
      items: [
        {
          id: "mtq-c7-01-1", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Halberd & Lowe's move to the cloud true or false?",
          rows: [
            "The firm's spending moves from buying servers to paying regular fees",
            "The provider becomes responsible for client confidentiality instead of the firm",
            "Staff will need a reliable internet connection to reach client files",
            "The firm can add users quickly when it takes on spring staff"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "The cloud replaces upfront hardware spending with fees, scales quickly and depends on a connection. The firm keeps its duty of confidentiality to clients; the provider does not take it over.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c7-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO controls would most directly reduce the chance of a repeat of last month's incident causing harm?",
          options: [
            "Phishing awareness training for all staff",
            "A faster internet connection",
            "Weekly back-ups of client files",
            "Multi-factor authentication on staff accounts",
            "Moving to a private cloud",
            "Buying newer laptops"
          ],
          answer: [0, 3],
          wrong: { 1: "Speed does nothing against phishing.", 2: "Back-ups aid recovery but do not stop a stolen password being used.", 4: "Where the data is hosted does not stop staff being tricked.", 5: "New hardware does not stop phishing." },
          why: "The incident was phishing. Training makes staff likelier to spot fake emails, and multi-factor authentication stops a stolen password alone giving access.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c7-02", area: "c", o: ["c7b", "c7c", "c7d"],
      scenario: "Marrow Retail uses a software bot that posts supplier invoices each night by fixed rules, and a tool trained on five years of past claims that flags unusual staff expense claims. Its auditor, Quill Audit, tests all 2.4 million of Marrow's sales transactions with analytics software instead of a sample. Marrow is also discussing with its main suppliers a shared, tamper-evident record of orders and deliveries that every party would hold.",
      items: [
        {
          id: "mtq-c7-02-1", type: "match", marks: 2, diff: 2,
          stem: "Match each item in the scenario to the technology it describes.",
          rows: [
            "The audit test of all 2.4 million sales transactions",
            "The bot that posts supplier invoices",
            "The shared record of orders and deliveries",
            "The tool that flags unusual expense claims"
          ],
          cols: ["Robotic process automation", "Machine learning", "Data analytics", "Blockchain"],
          answer: [2, 0, 3, 1],
          why: "Testing a whole population is data analytics; a bot repeating fixed rules is robotic process automation (RPA); a shared, tamper-evident ledger is blockchain; a tool that learns from past claims is machine learning.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c7-02-2", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO of the following statements are correct?",
          options: [
            "Because all sales are tested, Quill's team need not use judgement",
            "If the bot's posting rule is wrong, the same error will appear on many invoices",
            "The shared record would prove that goods recorded as delivered really arrived",
            "The expense tool's results could be biased if the past claims reflected past bias",
            "The bot will adapt by itself if suppliers change their invoice layout"
          ],
          answer: [1, 3],
          wrong: { 0: "Auditors must still judge what the exceptions mean.", 2: "A blockchain records what is entered, not whether it is true.", 4: "Robotic process automation (RPA) follows fixed rules and fails when inputs change." },
          why: "An automated rule repeats any error on every item it handles, and machine learning copies patterns, including bias, from its training data.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
