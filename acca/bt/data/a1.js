// ACCA BT part A1: Purpose and types of organisation. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).a1 = {
  lessons: {
    a1a: {
      cap: "1 + 1 = 3",
      tldr: "Organisations exist because people working together achieve more than the same people could alone: synergy.",
      icon: "people",
      points: [
        { h: "What an organisation is", t: "A **social arrangement** of people pursuing **collective goals**, which **controls its own performance** and has a **boundary** with its environment (Buchanan and Huczynski; the boundary is usually added as a further feature)." },
        { h: "No profit or registration needed", t: "Profit is NOT part of the definition and no legal registration is needed: a charity, a school, an informal sports club and a government department are all organisations." },
        { h: "A business organisation", t: "A **business organisation** supplies goods or services **in return for payment**, usually aiming to make a **profit** for its owners." },
        { h: "Synergy", t: "People working together achieve more than the same people working separately: **synergy**, often summed up as 2 + 2 = 5. It is the main reason organisations are formed." },
        { h: "Four limits of individuals", t: "Organisations overcome what one person cannot do: **physical** (lift a heavy machine), **intellectual** (no one knows everything), **time** (many tasks at once) and **social or psychological** (contact, belonging, support)." },
        { h: "Specialisation", t: "Each person concentrates on one task (**division of labour**), gaining skill and speed, as in Adam Smith's pin factory. Specialisation is one way of getting synergy." },
        { h: "Pooling resources", t: "Sharing money, equipment and premises brings **economies of scale**: the **cost per unit** falls as the scale of activity rises (total cost does not)." },
        { h: "Preserving knowledge", t: "Records, procedures and know-how **accumulate and preserve knowledge**, so work carries on when individual members leave." }
      ],
      visual: {
        kind: "flow", title: "Why people organise",
        steps: [
          { h: "One person alone", t: "Limited in strength, knowledge, time and company" },
          { h: "Join together", t: "Specialise, divide the work and pool resources" },
          { h: "Lower cost, kept know-how", t: "Economies of scale and knowledge that outlasts members" },
          { h: "Synergy", t: "The whole achieves more than its parts: 2 + 2 = 5" }
        ]
      },
      terms: [
        { t: "Organisation", d: "A social arrangement for pursuing collective goals, which controls its own performance and has a boundary separating it from its environment." },
        { t: "Synergy", d: "The effect by which the combined result of people or parts working together is greater than the sum of their separate results." },
        { t: "Specialisation", d: "Concentrating each person or unit on a narrow range of tasks so that skill and speed increase." },
        { t: "Economies of scale", d: "Reductions in cost per unit that come from operating on a larger scale, such as buying in bulk." }
      ],
      example: {
        scenario: "Three self-employed plumbers form one firm. They share a van and a stockroom, one handles all quotations and bookings, and together they take on a contract to refit 40 flats that none of them could have managed alone.",
        steps: [
          "Sharing the van and stockroom: pooling resources.",
          "Buying stock together cuts the cost per item: economies of scale.",
          "One partner handling all bookings: specialisation.",
          "Winning a contract none could manage alone: synergy, overcoming each person's time limit."
        ],
        answer: "The firm exists because working together lets them achieve more, at lower cost, than they could as three separate traders."
      },
      traps: [
        { wrong: "An organisation must make a profit.", right: "Profit is the aim of a business organisation, not part of the definition of an organisation." },
        { wrong: "An organisation must be a registered legal entity.", right: "An informal club with members, goals and some control over what it does is still an organisation." },
        { wrong: "Synergy and specialisation are the same thing.", right: "Specialisation is one way of getting synergy; synergy is the overall effect of the whole exceeding its parts." },
        { wrong: "Economies of scale cut total costs.", right: "They cut the cost per unit; total costs usually rise as the organisation grows." },
        { wrong: "Organisations exist to give owners limited liability.", right: "They exist so people reach goals they could not reach as well alone; limited liability belongs only to some legal forms." }
      ],
      check: {
        q: "Which of these is an organisation?",
        options: ["A village choir with members, a shared aim and a committee", "A crowd of strangers waiting at a bus stop", "Two shoppers who meet by chance in a shop"],
        answer: 0,
        why: "The choir has collective goals, controls what it does through its committee and has a boundary (its membership). The crowd and the shoppers share no goal and no control."
      }
    },
    a1b: {
      cap: "Open systems",
      tldr: "Every organisation has goals, people, structure, control and a boundary, and works as an open system with its environment.",
      icon: "building",
      points: [
        { h: "Common to all", t: "Every organisation has **collective goals**, **people** in a social arrangement, a way of **controlling performance** and a **boundary** marking who and what belongs to it." },
        { h: "Controlled performance", t: "**Controlling performance** means setting targets, measuring actual results against them and correcting any shortfall." },
        { h: "Structure and coordination", t: "Every organisation has some **structure** (roles, reporting lines, a division of work), however informal, and some way of **coordinating** what its members do. No written constitution is required." },
        { h: "An open system", t: "Organisations are **open systems**: they take **inputs** (people, money, materials, information), **process** them and release **outputs** (goods, services, information, **by-products** and **waste**). They still have a boundary." },
        { h: "Feedback", t: "**Feedback** is information about outputs that flows back to adjust the process, such as survey results or monthly usage figures. It is not itself an output." },
        { h: "Scarce resources and the law", t: "All organisations face **scarce resources**, so all must use them **efficiently**, profit-seeking or not. All must obey the law and answer to someone: owners, members, funders or the public." },
        { h: "Where they differ", t: "Types differ in **ownership**, **control**, **purpose** (profit or not), **activity**, **legal form**, **finance**, **size** and **technology**. Limited liability, shareholders and profit targets belong only to some types." }
      ],
      visual: {
        kind: "cycle", title: "The organisation as an open system",
        steps: [
          { h: "Inputs", t: "People, money, materials and information from the environment" },
          { h: "Process", t: "Turning the inputs into goods and services" },
          { h: "Outputs", t: "Goods, services, information, by-products and waste" },
          { h: "Feedback", t: "Information about outputs that adjusts the process" }
        ]
      },
      terms: [
        { t: "Open system", d: "A system that interacts with its environment, receiving inputs from it and releasing outputs into it." },
        { t: "Feedback", d: "Information about outputs or results that is returned to the system so that it can control and adjust what it does." },
        { t: "Boundary", d: "The dividing line between what is part of the organisation and what belongs to its environment." },
        { t: "Controlled performance", d: "Setting standards, measuring actual results against them and taking action to correct differences." }
      ],
      example: {
        scenario: "A city bus operator buys fuel and buses, employs drivers and receives a subsidy. It runs timetabled routes and carries passengers. Passenger counts on each route are reported monthly and timetables are revised.",
        steps: [
          "Inputs: fuel, buses, drivers, subsidy.",
          "Process: running the timetabled routes.",
          "Outputs: passenger journeys, plus exhaust emissions as an unwanted output.",
          "Feedback: monthly passenger counts that lead to revised timetables."
        ],
        answer: "The operator shows the common features of all organisations: goals, people, structure, control through feedback, and exchange with its environment."
      },
      traps: [
        { wrong: "Limited liability, shareholders or a profit target are common features.", right: "They belong only to some types of organisation." },
        { wrong: "Feedback is an output.", right: "Feedback is information about outputs that flows back to control the process." },
        { wrong: "Only the main product is an output.", right: "By-products and waste sold or released into the environment are outputs too." },
        { wrong: "Not-for-profit bodies need not use resources efficiently.", right: "Every organisation faces scarce resources and must use them well." },
        { wrong: "An open system has no boundary.", right: "It exchanges across its boundary; the boundary is still there." }
      ],
      check: {
        q: "Seeing a school as an open system, which of these is an INPUT?",
        options: ["Newly hired teachers", "Pupils leaving with qualifications", "Exam results used to change teaching"],
        answer: 0,
        why: "Teachers are people taken in from the environment. Qualified leavers are an output, and results used to change teaching are feedback."
      }
    },
    a1c: {
      cap: "Who owns it?",
      tldr: "Commercial, not-for-profit, public sector, NGO and cooperative bodies differ in who owns them, what they aim for and how success is judged.",
      icon: "handshake",
      points: [
        { h: "Commercial organisations", t: "Exist mainly to make a **profit** and **increase the wealth of their owners**. Judged by profit, return on capital and, if listed, share price. Funded by owners' capital, borrowing and retained profits." },
        { h: "Legal forms", t: "**Sole trader** and ordinary **partnership**: owners have **unlimited liability** (a limited liability partnership is the exception). **Limited company**: a separate legal person; shareholders lose at most what they agreed to pay for their shares." },
        { h: "Ltd and plc", t: "Only a **plc** may offer its shares to the general public; a **Ltd** may not. A plc is still **private sector**: 'public' is about who may buy its shares, not government ownership." },
        { h: "Not-for-profit", t: "Charities, clubs and many housing associations pursue a cause or service. They **may make a surplus**, but it is used for their purpose, never paid to owners. They still manage costs carefully." },
        { h: "Value for money: the 3Es", t: "Not-for-profit and public bodies are judged on **economy** (right-quality inputs at the lowest cost), **efficiency** (more output from the same input) and **effectiveness** (achieving the objectives)." },
        { h: "Public sector and NGOs", t: "**Public sector**: owned or controlled by government, funded mainly by **taxation** (some fees), aims set through **politics**, accountable to the public. **NGOs**: independent of government, usually not for profit, with social, humanitarian or environmental aims." },
        { h: "Cooperatives", t: "Owned and run democratically by members (consumers, workers or producers): **one member, one vote**, however much each put in. Surpluses are reinvested or shared, often **in proportion to each member's trade**. Private sector, like a plc." },
        { h: "Blau and Scott", t: "Classify by **prime beneficiary**: **mutual benefit** (members: unions, clubs), **business concerns** (owners), **service** (clients: hospitals, schools, even when state-run) and **commonweal** (the public at large: police, fire service, armed forces)." }
      ],
      visual: {
        kind: "compare", title: "A plc and a cooperative side by side",
        cols: ["plc", "Cooperative"],
        rows: [
          { h: "Owned by", cells: ["Shareholders", "Members: consumers, workers or producers"] },
          { h: "Votes", cells: ["Follow the number of shares held", "One member, one vote"] },
          { h: "Control comes from", cells: ["Buying shares, which may be offered publicly", "Being a member"] },
          { h: "Surplus goes to", cells: ["Shareholders as dividends", "Reinvested, or returned in line with members' trade"] },
          { h: "Main aim", cells: ["A return for shareholders", "Benefits for its members"] },
          { h: "Sector", cells: ["Private", "Private"] }
        ]
      },
      terms: [
        { t: "Limited liability", d: "The rule that a company's shareholders are not personally liable for its debts beyond what they agreed to pay for their shares." },
        { t: "Value for money", d: "Getting the best combination of economy, efficiency and effectiveness from the resources used." },
        { t: "Cooperative", d: "An organisation owned and democratically controlled by its members, who share in its benefits." },
        { t: "NGO", d: "A non-governmental organisation: a body independent of the state, usually not for profit, pursuing social or environmental aims." }
      ],
      example: {
        scenario: "A town has a supermarket plc, a consumer cooperative grocery, a hospice charity and a council-run recycling service.",
        steps: [
          "Supermarket plc: commercial, judged on profit and share price.",
          "Cooperative grocery: owned by customer-members, one member one vote, surplus back to members.",
          "Hospice charity: not for profit, surplus spent on care, judged on value for money.",
          "Recycling service: public sector, paid for by local taxes, accountable to voters."
        ],
        answer: "The four differ in owner, purpose, funding and how success is measured, even though all four are organisations."
      },
      traps: [
        { wrong: "A public limited company is in the public sector.", right: "A plc is privately owned; its shares may simply be offered to the public." },
        { wrong: "Not-for-profit bodies may not make a surplus.", right: "They may; it is just not paid out to owners." },
        { wrong: "Economy and efficiency mean the same.", right: "Economy is the cost of inputs; efficiency is output per unit of input." },
        { wrong: "Putting more money into a cooperative buys more votes.", right: "It is one member, one vote, whatever each has put in; only in a company do votes follow shareholdings." }
      ],
      check: {
        q: "A youth football club spends any surplus on new kit for its members and pays nothing to owners. What kind of organisation is it?",
        options: ["Not-for-profit", "Commercial", "Public sector"],
        answer: 0,
        why: "Its surplus goes back into its purpose rather than to owners, and it is not run by the state, so it is a not-for-profit body."
      }
    },
    a1d: {
      cap: "Three sectors",
      tldr: "Ownership and control put an organisation in the private, public or voluntary sector, and each sector has its own aims and measures.",
      icon: "globe",
      points: [
        { h: "Private sector", t: "Owned by private individuals or groups: sole traders, partnerships, companies and cooperatives. Most aim for **profit** and are judged on profit and returns." },
        { h: "Public sector", t: "Owned or controlled by the **state**: government departments, local authorities and state-owned enterprises. They provide public services and meet policy goals, judged on **value for money** and service targets. They may charge fees." },
        { h: "Voluntary (third) sector", t: "Charities, NGOs and community groups: **independent of the state** and **not for profit**. They rely on **donations, grants and volunteers**, though many also trade. Judged on their cause and how much income reaches it." },
        { h: "Ownership decides", t: "The sector depends on **ownership and control**, not on who pays: a charity or a private company paid under a government contract stays in its own sector." },
        { h: "Mixed economy", t: "A **mixed economy** allocates resources partly through **markets** (the private sector) and partly through the **state** (the public sector). Most economies today are mixed." },
        { h: "Public and merit goods", t: "**Public goods** are non-excludable and non-rival (street lighting, defence): non-payers cannot be shut out. **Merit goods** (education, health care) would be **under-consumed** if left to the market; private suppliers may offer them too." },
        { h: "Privatisation", t: "**Privatisation** moves activities to the private sector (selling shares, contracting out); **nationalisation** is the reverse. Afterwards the aim usually shifts towards a **return for shareholders**, often under a **regulator**." },
        { h: "Public-private partnership", t: "In a **PPP** a private firm finances, builds or runs an asset or service for the public sector under a **long-term contract**." }
      ],
      visual: {
        kind: "compare", title: "The three sectors",
        cols: ["Private", "Public", "Voluntary"],
        rows: [
          { h: "Owned by", cells: ["Individuals, partners, shareholders or members", "The state", "Independent of the state"] },
          { h: "Main aim", cells: ["Profit for owners", "Public services and policy goals", "A cause"] },
          { h: "Funded by", cells: ["Capital, loans, retained profit", "Taxation, borrowing, charges", "Donations, grants, trading"] },
          { h: "Success means", cells: ["Profit and returns", "Value for money and service targets", "Cause achieved, income reaching it"] },
          { h: "Example", cells: ["A bakery, a listed retailer", "A local council, a state railway", "A food bank charity"] }
        ]
      },
      terms: [
        { t: "Public good", d: "A good that, once provided, no one can be prevented from using (non-excludable) and whose use by one person does not reduce what is left for others (non-rival)." },
        { t: "Merit good", d: "A good that is better for society than individuals realise, so it would be under-consumed if left to the market." },
        { t: "Privatisation", d: "The transfer of ownership or provision of an activity from the state to the private sector." },
        { t: "Mixed economy", d: "An economy in which both markets and the state allocate resources." }
      ],
      example: {
        scenario: "A government sells all its shares in the national railway company on the stock exchange, keeps a regulator to control fares and pays a charity to run volunteer help desks at stations.",
        steps: [
          "The railway moves from the public sector to the private sector, owned by shareholders.",
          "The regulator stays in the public sector and protects passengers.",
          "The charity stays in the voluntary sector, though the government pays it."
        ],
        answer: "All three sectors now take part in running the railway: a typical picture in a mixed economy."
      },
      traps: [
        { wrong: "A government contract or grant moves a body into the public sector.", right: "The sector depends on ownership and control, not on who pays." },
        { wrong: "Education is a public good.", right: "People can be excluded from it, so it is a merit good." },
        { wrong: "Voluntary bodies cannot trade.", right: "Many run shops or sell services to fund their cause." },
        { wrong: "The public sector never charges for its services.", right: "Many public bodies charge fees, such as leisure centre entry." }
      ],
      check: {
        q: "A state-owned airline belongs to which sector?",
        options: ["Public", "Private", "Voluntary"],
        answer: 0,
        why: "It is owned by the state, and ownership and control decide the sector, even though it sells tickets like a business."
      }
    },
    a1e: {
      cap: "Who carries the debt?",
      tldr: "Organisations differ in ownership, control, size, legal form, purpose and funding; the legal form decides who carries the debts.",
      icon: "law",
      points: [
        { h: "Ways they differ", t: "All share the common features, but differ in **ownership**, **control**, **size**, **legal form**, **profit orientation**, **sector** and **funding**. This explains why two bodies doing similar work behave differently." },
        { h: "Ownership and control", t: "Owners are private (one person, partners, shareholders, members) or the state. Small owners often run the business themselves; in a listed company directors run it, so **ownership and control are separated** (an agency relationship)." },
        { h: "Sole trader", t: "One owner, who may employ many staff. Not a separate legal person, so **unlimited liability**: personal assets can go on business debts. Cheap and simple to start; owner keeps all profit and control; finance is limited." },
        { h: "Partnership", t: "Two or more people in business **with a view to profit**, sharing control and profit by agreement. In an ordinary partnership each is liable **without limit**; a **limited liability partnership (LLP)** is a separate legal person." },
        { h: "Limited company", t: "**Incorporated**: a **separate legal person** that owns property, makes contracts and owes its own debts in full. **Perpetual succession**: it outlives changes of shareholders, who lose at most what they paid or owe on shares." },
        { h: "The price of incorporation", t: "A company must register, keep records, publish accounts and follow company law. A **private** company (Ltd) may not offer shares to the general public; to do so it must re-register as a **plc**." },
        { h: "Size", t: "Measured by **employees**, **turnover**, **assets** or **market share**, and the measures can disagree. Under the EU definition an SME has fewer than 250 staff. Larger bodies gain economies of scale but need more formal structure." },
        { h: "Activity and funding", t: "Activity: **primary** (extracting, growing), **secondary** (making, building), **tertiary** (services). Funding: own capital, loans, retained profit; companies add **shares**; public bodies **taxation**; charities **donations, grants, legacies**; cooperatives members' shares." }
      ],
      visual: {
        kind: "compare", title: "Three legal forms",
        cols: ["Sole trader", "Partnership", "Limited company"],
        rows: [
          { h: "Owners", cells: ["One", "Two or more", "Shareholders"] },
          { h: "Separate legal person", cells: ["No", "No (an LLP is)", "Yes"] },
          { h: "Owners' liability", cells: ["Unlimited", "Unlimited in an ordinary partnership", "Limited to what is due on shares"] },
          { h: "If owners change", cells: ["Ends when the owner dies", "Usually ends or is re-formed", "Carries on: perpetual succession"] },
          { h: "Formalities", cells: ["Few", "A partnership agreement", "Registration, records, published accounts"] },
          { h: "Raising finance", cells: ["Own savings and loans", "Partners' capital and loans", "Can issue shares"] }
        ]
      },
      terms: [
        { t: "Sole trader", d: "A business owned by one person who is personally liable, without limit, for all its debts." },
        { t: "Partnership", d: "Two or more people carrying on a business together with a view to profit, sharing its control, profits and (normally) its debts." },
        { t: "Separate legal personality", d: "The status of an incorporated body, such as a company, which exists in law apart from its owners." },
        { t: "Unlimited liability", d: "The owner's personal duty to pay all the debts of the business, from personal assets if needed." },
        { t: "Perpetual succession", d: "The rule that a company continues to exist whatever changes happen among its shareholders." },
        { t: "Primary, secondary, tertiary", d: "The sectors of economic activity: extracting or growing resources, making goods, and providing services." }
      ],
      example: {
        scenario: "In one street there is a florist owned and run by Nell alone, an architects' practice run by three partners, and Brightwater Ltd, a drinks maker owned by 40 shareholders and run by a board of directors.",
        steps: [
          "Control: Nell and the partners run their own businesses; Brightwater's shareholders appoint directors.",
          "Liability: Nell and the partners risk their personal assets; Brightwater's shareholders risk only their share money.",
          "Funding: Nell uses savings and a loan; the partners their capital; Brightwater can issue shares, but not to the general public.",
          "Activity: florist and architects are tertiary; Brightwater manufactures, so it is secondary."
        ],
        answer: "All three are private sector, profit-seeking organisations, yet they differ in legal form, liability, control and funding."
      },
      traps: [
        { wrong: "A sole trader works alone.", right: "'Sole' refers to ownership; a sole trader may employ many staff." },
        { wrong: "Limited liability limits what the company owes.", right: "The company owes its debts in full; only the shareholders' liability is limited." },
        { wrong: "Every partnership gives limited liability.", right: "Ordinary partners are liable without limit; only special forms such as an LLP differ." },
        { wrong: "Only a company can be a legal person separate from its owners.", right: "In many countries an LLP or a cooperative can also be incorporated, with limited liability for its members." },
        { wrong: "Size is just the number of staff.", right: "A business with few staff may have a very large turnover or asset base." }
      ],
      check: {
        q: "A hair salon works in which sector of economic activity?",
        options: ["Tertiary", "Primary", "Secondary"],
        answer: 0,
        why: "A salon provides a service, so it is tertiary. Primary extracts or grows resources; secondary makes goods or builds."
      }
    }
  },
  questions: [
    // a1a: what an organisation is and why organisations exist
    {
      id: "a1a-01", o: "a1a", type: "mc", marks: 1, diff: 1,
      stem: "According to Buchanan and Huczynski, organisations are social arrangements for the controlled performance of ________ goals.\nWhich word correctly completes this sentence?",
      options: ["commercial", "collective", "individual"],
      answer: 1,
      wrong: { 0: "Profit-seeking goals belong to business organisations only; charities, clubs and public bodies are organisations too.", 2: "Members of an organisation pursue shared goals together; separate individual goals are what organisations go beyond." },
      why: "Buchanan and Huczynski define organisations as social arrangements for the controlled performance of collective goals. Profit, legal registration and paid staff are features of some organisations only.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-02", o: "a1a", type: "mc", marks: 1, diff: 1,
      stem: "When five people working together produce more than the same five people could produce working separately, the effect is known as ________.\nWhich word correctly completes this sentence?",
      options: ["specialisation", "synergy", "economies of scale"],
      answer: 1,
      wrong: { 0: "Specialisation is one way of achieving the effect, not the name of the overall effect.", 2: "Economies of scale are falls in cost per unit as scale rises, not extra output from working together." },
      why: "Synergy is the effect of the whole being greater than the sum of its parts (2 + 2 = 5). It is a central reason why organisations exist.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-03", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement describes what makes a business organisation different from organisations in general?",
      options: [
        "It monitors and controls its own performance against goals it has set",
        "It has a boundary separating its members from the outside world",
        "It supplies goods or services for payment, usually seeking profit",
        "It is made up of people who interact with one another in roles"
      ],
      answer: 2,
      wrong: { 0: "Controlled performance is a feature of every organisation, not just businesses.", 1: "Every organisation has a boundary.", 3: "Every organisation is a social arrangement of people." },
      why: "Goals, control, a boundary and people are shared by all organisations. What marks out a business organisation is that it trades goods or services for payment, normally to make a profit for its owners.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-04", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons why organisations exist?",
      options: [
        "To overcome the physical and intellectual limits of individuals",
        "To guarantee each member an equal share of any profit",
        "To let people specialise in the tasks they do best",
        "To remove the need for any control over performance",
        "To make sure every decision is taken by all members jointly"
      ],
      answer: [0, 2],
      wrong: { 1: "Many organisations make no profit, and those that do rarely share it equally.", 3: "Controlled performance is part of what an organisation is.", 4: "Most organisations delegate decisions; joint decision making is not why they exist." },
      why: "Organisations let people overcome individual limits (physical, intellectual, time, social) and allow specialisation and division of labour, so the group achieves more than its members could alone.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-05", o: "a1a", type: "mc", marks: 1, diff: 1,
      stem: "Adam Smith described a pin factory in which each worker carried out only one small step of production. Which benefit of organisations does this illustrate?",
      options: ["Pooling of resources", "Preserving knowledge", "Division of labour"],
      answer: 2,
      wrong: { 0: "The example is about how work is divided, not about combining money or equipment.", 1: "Preserving knowledge is about records and procedures that outlast individual members." },
      why: "Smith's pin factory is the classic illustration of division of labour: when each worker specialises in one step, skill and speed rise and total output increases greatly.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-06", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin, Ollie and Priya are freelance web developers. They form Brightloop Studio so that they can bid for large contracts none of them could handle alone, share one office and one set of software licences, and each focus on front-end, back-end or testing work. Which benefit of organisation is NOT shown in this case?",
      options: [
        "Overcoming the time and capacity limits of individuals",
        "Sharing resources to cut the cost per person",
        "Specialisation of tasks among members",
        "Limited liability for the owners' debts"
      ],
      answer: 3,
      wrong: { 0: "Bidding for contracts none could handle alone shows this.", 1: "Sharing the office and licences shows this.", 2: "Each focusing on one type of work shows this." },
      why: "Limited liability depends on the legal form chosen (for example a limited company); nothing in the case says how Brightloop is set up. The other three benefits are all shown directly.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-07", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the limitation of individuals that an organisation would help to overcome.",
      rows: [
        "A single owner cannot finish the week's orders, accounts and deliveries in the hours available",
        "No one employee understands tax, engineering and marketing equally well",
        "A lone worker cannot move a two-tonne machine without help",
        "A home-based worker feels isolated and loses motivation"
      ],
      cols: ["Physical", "Intellectual", "Time", "Social"],
      answer: [2, 1, 0, 3],
      why: "Organisations overcome physical limits (strength), intellectual limits (knowledge), time limits (many tasks at once) and social or psychological limits (the need for contact and belonging).",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-08", o: "a1a", type: "mc", marks: 1, diff: 2,
      stem: "Hugo is secretary of a local running club. The club has no legal identity, no paid staff and makes no profit. Its members train together for races and elect a committee that organises events and sets membership rules.\nIs the running club an organisation?",
      options: ["Yes", "No"],
      answer: 0,
      wrong: { 1: "Profit, legal identity and paid staff are not part of the definition of an organisation; shared goals, control and a boundary are, and the club has all three." },
      why: "The club has shared goals (training and racing), controls its activity through an elected committee and rules, and has a boundary (membership). These are the defining features of an organisation.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-09", o: "a1a", type: "mc", marks: 2, diff: 3,
      stem: "Which example best shows an economy of scale?",
      options: [
        "A bakery's sales rise because a nearby rival bakery closes down",
        "A bakery's head baker passes her own recipes on to the new staff",
        "A bakery's cost per loaf falls as it grows and buys flour in bulk",
        "A bakery's owners feel more secure working together as a team"
      ],
      answer: 2,
      wrong: { 0: "Higher sales from a rival closing is a change in demand, not a cost saving from scale.", 1: "Passing on recipes is preserving and sharing knowledge.", 3: "Feeling secure in a team is a social benefit." },
      why: "An economy of scale is a fall in cost per unit as the scale of activity rises, for example through bulk-buying discounts or spreading fixed costs over more units.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-10", o: "a1a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO statements about synergy are correct?",
      options: [
        "It means the combined result exceeds the sum of individual results",
        "It is one of the main reasons organisations are formed",
        "It can arise only in profit-making organisations"
      ],
      answer: [0, 1],
      wrong: { 2: "Synergy arises in any organisation where people combine their efforts, including charities and clubs." },
      why: "Synergy (2 + 2 = 5) is the extra result gained by working together. Because people achieve more jointly than separately, it is a basic reason organisations exist.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-11", o: "a1a", type: "mc", marks: 1, diff: 2,
      stem: "An organisation keeps records, written procedures and training material so that work carries on smoothly when experienced staff leave. Which benefit of organisations does this show?",
      options: ["Synergy from teamwork", "Pooling of finance", "Preserving knowledge"],
      answer: 2,
      wrong: { 0: "Synergy is the whole being greater than the parts, not the storage of know-how.", 1: "Pooling finance is about combining money." },
      why: "Organisations accumulate knowledge in records, procedures and systems, which gives them continuity beyond any single member. This is one reason organisations outlast and outperform individuals.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-12", o: "a1a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements about why organisations exist is/are correct?\n(1) Organisations exist mainly so that their owners can gain limited liability.\n(2) Organisations let people reach goals they could not reach as well working alone.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is correct, so the answer is the reverse.", 2: "Statement 1 is false: limited liability is a feature of one legal form, and many organisations, such as clubs and public bodies, do not have it.", 3: "Statement 2 is correct: synergy, specialisation and shared resources let groups achieve more than individuals." },
      why: "Organisations exist because collective effort achieves goals more effectively or efficiently than individuals alone. Limited liability belongs only to companies and similar forms, so it cannot be why organisations in general exist.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-13", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about organisations is/are correct?\n(1) A group must be registered as a legal entity before it can be called an organisation.\n(2) Synergy is the effect of a group achieving more than its members could achieve separately.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is true, so the answer is the reverse.", 2: "Statement 1 is false: an informal club with goals, control and a boundary is an organisation without registration.", 3: "Statement 2 is correct: synergy (2 + 2 = 5) is a central reason organisations exist." },
      why: "Legal registration is not part of the definition of an organisation: collective goals, controlled performance and a boundary are. Synergy is the extra result gained when people work together rather than separately.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-14", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about why organisations exist true or false?",
      rows: [
        "Organisations let people overcome the limits of working alone",
        "A body is an organisation only if it makes a profit",
        "Specialisation is one way in which organisations achieve synergy",
        "Economies of scale mean that total costs fall as an organisation grows"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Organisations overcome physical, intellectual, time and social limits, and specialisation is one route to synergy. Profit is not part of the definition. Economies of scale lower the cost per unit, not total costs, which normally rise with output.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-15", o: "a1a", type: "mc", marks: 1, diff: 2,
      stem: "Ingrid bakes and sells cakes from home and cannot keep up with orders. She joins two other bakers in a shared kitchen: one bakes, one decorates and Ingrid handles orders and deliveries. Together they now fulfil far more orders than the three managed separately. The extra output gained from working together is called ________.\nWhich word correctly completes this sentence?",
      options: ["delegation", "synergy", "pooling"],
      answer: 1,
      wrong: { 0: "Delegation is passing authority to a subordinate; the three bakers are equals.", 2: "Sharing the kitchen is pooling of resources, one cause of the gain, not the name of the overall effect." },
      why: "Synergy is the combined result being greater than the sum of separate results. Ingrid and her partners get it through specialisation (each doing one task) and pooled resources (the shared kitchen).",
      rev: ["solve", "fact"]
    },

    // a1b: common features
    {
      id: "a1b-01", o: "a1b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a feature shared by ALL organisations?",
      options: ["Shareholders who own it", "A boundary with its environment", "A profit target set by owners"],
      answer: 1,
      wrong: { 0: "Only companies have shareholders.", 2: "Not-for-profit and public bodies do not set profit targets as their main aim." },
      why: "Every organisation has a boundary marking what belongs to it and what is part of its environment. Shareholders and profit targets belong only to particular types.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-02", o: "a1b", type: "mc", marks: 1, diff: 1,
      stem: "Viewing a hospital as an open system, which of the following is an OUTPUT?",
      options: ["Nursing staff", "Government funding", "Treated patients"],
      answer: 2,
      wrong: { 0: "Staff are a resource taken in: an input.", 1: "Funding is a resource taken in: an input." },
      why: "In the input-process-output model, resources such as staff, equipment and money are inputs; treatment is the process; patients who have been treated are the output returned to the environment.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-03", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Oakhurst Chairs makes wooden furniture. Match each item to its place in the systems model of the business.",
      rows: [
        "Timber bought from a sawmill",
        "Cutting and assembling the chairs",
        "Finished chairs delivered to shops",
        "Wood shavings sold for animal bedding"
      ],
      cols: ["Input", "Process", "Output"],
      answer: [0, 1, 2, 2],
      why: "Inputs are resources taken from the environment (timber); the process converts them (cutting and assembly); outputs go back to the environment, including by-products such as shavings as well as the main product.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-04", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features that organisations have in common, whatever their type?",
      options: [
        "Goals that members work towards together",
        "Owners who receive a share of the profits",
        "Some system for controlling performance",
        "Unlimited liability for their debts",
        "A guarantee of funding from government"
      ],
      answer: [0, 2],
      wrong: { 1: "Charities and public bodies do not share profits with owners.", 3: "Liability depends on legal form; companies have limited liability.", 4: "Most organisations receive no government funding." },
      why: "Collective goals and controlled performance are part of what every organisation is. Profit sharing, liability rules and government funding vary from one type of organisation to another.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-05", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which is the best description of an organisation as an open system?",
      options: [
        "It exchanges inputs and outputs with its environment",
        "It publishes its financial statements so that anyone may inspect them",
        "It allows any person who wishes to join it to do so without conditions",
        "It operates without a formal hierarchy of managers and supervisors"
      ],
      answer: 0,
      wrong: { 1: "Publishing accounts is about disclosure, not systems theory.", 2: "An open system still has a boundary; openness refers to exchange with the environment.", 3: "Systems theory says nothing about whether there is a hierarchy." },
      why: "An open system exchanges resources, information and outputs with its environment and adapts through feedback. All organisations are open systems in this sense.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-06", o: "a1b", type: "mc", marks: 1, diff: 2,
      stem: "Setting targets, measuring actual results against them and correcting any shortfall is known as ________.\nWhich words correctly complete this sentence?",
      options: ["collective goals", "feedback", "controlled performance"],
      answer: 2,
      wrong: { 0: "Collective goals are what the organisation aims at, not the cycle of checking and correcting.", 1: "Feedback is only the information about results that returns to the system; the whole cycle of setting, measuring and correcting is control." },
      why: "Controlled performance means the organisation sets standards, compares actual results with them and takes corrective action. This control cycle is a feature of every organisation; feedback is one part of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-07", o: "a1b", type: "mc", marks: 2, diff: 3,
      stem: "Greystone Housing Trust, a charity, and Greystone Homes plc, a listed builder, both build houses in the same region. Which of the following are they most likely to have in common?",
      options: ["Their primary objective", "The way any surplus is used or shared", "A need to use resources efficiently", "The main source of their finance"],
      answer: 2,
      wrong: { 0: "The plc aims to increase shareholder wealth; the charity aims to meet housing need.", 1: "The plc can pay dividends; the charity must use any surplus for its purpose.", 3: "The plc raises money from shareholders and lenders; the charity relies more on grants, donations and rents." },
      why: "Every organisation faces scarce resources and must use them well, whatever its purpose. Objectives, use of surpluses and sources of finance are typical ways in which commercial and not-for-profit bodies differ.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-08", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a basis for telling one type of organisation apart from another?",
      rows: ["Who owns and controls it", "Whether it has any goals", "Whether it seeks to make a profit", "Whether it uses any resources"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Organisations differ in ownership and control, in whether they seek profit, and in legal form, finance, size and activity. Every organisation has goals and uses resources, so these do not separate one type from another.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-09", o: "a1b", type: "mc", marks: 1, diff: 1,
      stem: "The pattern of roles, reporting lines and division of work in an organisation is its ________.\nWhich word correctly completes this sentence?",
      options: ["culture", "structure", "boundary"],
      answer: 1,
      wrong: { 0: "Culture is the shared values and ways of behaving.", 2: "The boundary separates the organisation from its environment." },
      why: "Structure is the pattern of roles, reporting lines and division of work. Every organisation has some structure, however informal, to coordinate its members.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-10", o: "a1b", type: "mc", marks: 2, diff: 3,
      stem: "Plazaview Cinemas learns from customer surveys that long queues at the snack counter are putting people off, so it adds staff at busy times. In systems terms, the survey information is best described as:",
      options: ["An input of raw material", "Part of the process", "Feedback", "The boundary"],
      answer: 2,
      wrong: { 0: "Raw materials are physical resources taken in to be transformed.", 1: "The process is the conversion of inputs, here running the cinema.", 3: "The boundary separates the organisation from its environment." },
      why: "Feedback is information about outputs or results that returns to the system and is used to adjust it. The survey tells Plazaview how its service is received, and it changes staffing as a result.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-11", o: "a1b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a feature that every organisation has?",
      options: ["People who work within it", "A means of controlling performance", "Limited liability for its members"],
      answer: 2,
      wrong: { 0: "Every organisation is a social arrangement of people.", 1: "Controlled performance is part of the definition." },
      why: "Limited liability belongs only to certain legal forms, such as limited companies. People, goals and control are found in every organisation.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-12", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about features common to all organisations is correct?",
      options: [
        "Every organisation must have a formal written constitution",
        "Every organisation needs to coordinate its members' work",
        "Every organisation must employ salaried managers",
        "Every organisation must sell its output for a price"
      ],
      answer: 1,
      wrong: { 0: "Many small or informal organisations have no written constitution.", 2: "Small organisations may be run by owners or volunteers.", 3: "Many public and charitable services are free to users." },
      why: "Because members pursue shared goals, every organisation needs some coordination of their work, through structure, rules or direct supervision. The other statements describe only some organisations.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-13", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about organisations as open systems true or false?",
      rows: [
        "Feedback is information about outputs that is used to adjust the process",
        "Waste released into the environment is an output of the system",
        "An open system has no boundary with its environment",
        "Only profit-seeking organisations need to use their resources efficiently"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "An open system takes inputs, processes them and releases outputs, including waste, and uses feedback to adjust. It still has a boundary; openness means exchange across it. Every organisation faces scarce resources, whatever its purpose.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-14", o: "a1b", type: "mc", marks: 1, diff: 2,
      stem: "Marek manages a community radio station run by volunteers. Each month he reads the listener figures for every programme and moves the least popular shows to quieter times. In systems terms, the listener figures are ________.\nWhich word correctly completes this sentence?",
      options: ["inputs", "outputs", "feedback"],
      answer: 2,
      wrong: { 0: "Inputs are resources taken in to be processed, such as volunteers, equipment and funding.", 1: "The outputs are the programmes broadcast; the figures are information about how those outputs were received." },
      why: "Feedback is information about outputs or results that flows back into the system and is used to control and adjust it. Marek uses the figures to change the schedule, so they are feedback.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-15", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the common features of organisations is/are correct?\n(1) Every organisation has some structure of roles and reporting lines, however informal.\n(2) Every organisation must have a written constitution that sets out its goals.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not: many small or informal organisations have no written constitution.", 2: "Statement 2 is false: 'must have a written constitution' is too strong; informal clubs and small firms often have none.", 3: "Statement 1 is correct: every organisation needs some structure to coordinate its members." },
      why: "Structure and coordination are common to all organisations, even very informal ones. A written constitution is found in some organisations only, such as companies and registered charities.",
      rev: ["solve", "fact"]
    },

    // a1c: types of organisation compared
    {
      id: "a1c-01", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "What is the primary objective of a commercial organisation?",
      options: [
        "To provide a community service at the lowest cost",
        "To increase the wealth of its owners",
        "To meet the needs of all its members equally"
      ],
      answer: 1,
      wrong: { 0: "This describes a public sector or not-for-profit aim.", 2: "This is closer to a cooperative or mutual." },
      why: "Commercial (profit-seeking) organisations exist mainly to make profits and so increase the wealth of their owners, for example shareholders in a company.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-02", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "According to Blau and Scott, organisations can be classified by their prime beneficiary. Match each organisation to its category.",
      rows: ["A national fire and rescue service", "A trade union", "A hospital treating patients", "A listed retail company"],
      cols: ["Mutual benefit association", "Business concern", "Service organisation", "Commonweal organisation"],
      answer: [3, 0, 2, 1],
      why: "Mutual benefit associations serve their members (trade unions); business concerns serve owners (companies); service organisations serve clients (hospitals, schools); commonweal organisations serve the public at large (fire service, police).",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-03", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Hopewell Kitchens, a charity, cuts the price it pays for food parcels by 8% without any fall in their quality or number. Which of the 3Es has improved?",
      options: ["Effectiveness", "Efficiency", "Economy", "Equity"],
      answer: 2,
      wrong: { 0: "Effectiveness is about achieving objectives, which the case does not say has changed.", 1: "Efficiency is output per unit of input; output per parcel is unchanged.", 3: "Equity (fairness) is not one of the 3Es of value for money." },
      why: "Economy means obtaining inputs of the right quality at the lowest cost. Paying less for the same parcels is an improvement in economy.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-04", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "A council's road repair team fills 30% more potholes each month with the same crew, vehicles and budget. Which of the 3Es has improved?",
      options: ["Economy", "Effectiveness", "Equity", "Efficiency"],
      answer: 3,
      wrong: { 0: "Economy concerns the cost of inputs, which has not changed.", 1: "Effectiveness is whether objectives (such as safer roads) are met; the case measures output per input.", 2: "Equity is not one of the 3Es." },
      why: "Efficiency is the relationship between outputs and inputs. More potholes filled with the same resources is greater efficiency.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-05", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "Which feature most clearly distinguishes a cooperative from a limited company?",
      options: ["One member, one vote control", "Permission to make a surplus", "Selling goods to the public"],
      answer: 0,
      wrong: { 1: "Companies also make surpluses (profits).", 2: "Companies also sell to the public." },
      why: "In a cooperative, control is democratic: each member has one vote however much capital he or she has put in. In a company, votes normally follow the number of shares held.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-06", o: "a1c", type: "mc", marks: 1, diff: 2,
      stem: "Which description best fits a non-governmental organisation (NGO)?",
      options: [
        "A state-owned body that charges users fees for its services",
        "A body outside government pursuing social or environmental aims",
        "A company whose shares are all held by a government ministry"
      ],
      answer: 1,
      wrong: { 0: "A state-owned body is in the public sector.", 2: "Government ownership makes it a public sector body." },
      why: "An NGO is independent of government, usually not for profit, and pursues social, humanitarian or environmental aims, funded by donations, grants and sometimes contracts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-07", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about not-for-profit organisations true or false?",
      rows: [
        "Any surplus is used for their purpose, not paid out to owners",
        "They are not allowed to make a surplus in any year",
        "They still need to manage costs and use resources well",
        "They are always owned and run by the government"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Not-for-profit bodies may run a surplus but must use it for their purpose. Like every organisation they face scarce resources and are judged on value for money. Many are independent charities or clubs, not government bodies.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-08", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Fernvale Dairy is owned by the 240 farmers who supply it with milk. Each farmer has one vote at the annual meeting, and surpluses are paid back to farmers according to how much milk each supplied. What type of organisation is Fernvale?",
      options: ["A public limited company", "A public sector body", "A non-governmental organisation", "A producer cooperative"],
      answer: 3,
      wrong: { 0: "In a plc votes follow shares held, and returns follow shareholdings.", 1: "Fernvale is owned by farmers, not the state.", 2: "NGOs pursue social or environmental causes, not returns to supplier-members." },
      why: "A cooperative is owned and democratically controlled by members (here, producers), with one member, one vote, and surpluses shared in proportion to each member's trade with it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-09", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "Owners normally have limited liability for the business's debts in ________.\nWhich words correctly complete this sentence?",
      options: ["a sole trader", "an ordinary partnership", "a limited company"],
      answer: 2,
      wrong: { 0: "A sole trader is personally liable for all business debts.", 1: "Partners in an ordinary partnership are normally personally liable without limit." },
      why: "A limited company is a separate legal person, so its debts are its own; shareholders can lose no more than the amount they agreed to pay for their shares.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-10", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements about public sector organisations is/are correct?\n(1) Their objectives are set through the political process.\n(2) They never charge users for any of their services.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: many public bodies charge fees, for example for leisure centres, parking or permits.", 2: "Statement 2 is false: public bodies are funded mainly by taxation but often charge for some services.", 3: "Statement 1 is correct: public bodies are controlled by government, so politics and policy set their aims." },
      why: "Public sector bodies are controlled by central or local government, so their objectives come from the political process. They are funded mainly by taxation, but \"never\" is too strong: many charge fees for some services.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-11", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Match each main objective to the type of organisation most likely to hold it.",
      rows: [
        "Deliver local services within a set budget",
        "Give the best prices to the members who own it",
        "Raise the return to shareholders",
        "Relieve poverty in a region overseas"
      ],
      cols: ["Commercial company", "NGO or charity", "Public sector body", "Cooperative"],
      answer: [2, 3, 0, 1],
      why: "Public bodies aim to deliver services and value for money; cooperatives benefit their member-owners; commercial companies seek returns for shareholders; NGOs and charities pursue a cause such as poverty relief.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-12", o: "a1c", type: "mc", marks: 1, diff: 2,
      stem: "Using UK terms, which statement correctly distinguishes a public limited company (plc) from a private limited company (Ltd)?",
      options: [
        "Only a plc may offer its shares to the general public",
        "Only a plc gives its shareholders limited liability",
        "Only a plc is owned by the government"
      ],
      answer: 0,
      wrong: { 1: "Both types give shareholders limited liability.", 2: "A plc is privately owned; 'public' refers to who may buy its shares." },
      why: "Both forms are limited companies with separate legal personality and limited liability. The difference is that a plc may offer its shares to the public, whereas a private company may not.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-13", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Which type of organisation does each feature describe?",
      rows: [
        "Voting rights follow the number of shares each owner holds",
        "Each member has one vote, however much capital they have put in",
        "Surpluses are shared out in proportion to each member's trade with it",
        "Its shares may be offered to the public and traded on a stock exchange"
      ],
      cols: ["Public limited company", "Cooperative"],
      answer: [0, 1, 1, 0],
      why: "In a plc votes and dividends follow shareholdings, and its shares may be offered to the public and traded on a stock exchange. A cooperative is controlled democratically, one member one vote, and returns surpluses to members, often according to how much each trades with it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-14", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) A public limited company is in the public sector because the public may buy its shares.\n(2) A cooperative may make a surplus and return part of it to its members.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: a plc is privately owned by its shareholders.", 2: "Statement 1 is false: 'public' in plc refers to who may buy its shares, not to state ownership.", 3: "Statement 2 is correct: cooperatives trade, make surpluses and share them with members." },
      why: "A plc is a private sector company whose shares may be offered to the public. A cooperative trades like any business but returns its surplus to members or reinvests it, under one member, one vote control.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-15", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "Rhiannon owns 10,000 shares in Coastline Foods plc. She has also put $10,000 into Valley Growers, a cooperative, where her neighbour Sion has put in only $100. Which statement about Rhiannon's voting power is correct?",
      options: [
        "She has more votes than a small investor in both bodies",
        "She has more votes at Coastline, but the same as Sion at Valley Growers",
        "She has the same votes as a small investor in both bodies",
        "She has more votes at Valley Growers than at Coastline"
      ],
      answer: 1,
      wrong: { 0: "At Valley Growers each member has one vote, however much each has put in.", 2: "At Coastline votes follow the number of shares held, so a large holding gives more votes.", 3: "At Valley Growers she has one vote, while at Coastline her large holding gives many." },
      why: "In a company votes normally follow shares, so her 10,000 shares outvote a small holding. A cooperative is controlled one member, one vote, so Rhiannon and Sion have equal say, whatever they put in.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1c-16", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "In the 3Es of value for money, ________ means achieving the objectives the organisation has set.\nWhich word correctly completes this sentence?",
      options: ["economy", "efficiency", "effectiveness"],
      answer: 2,
      wrong: { 0: "Economy is getting inputs of the right quality at the lowest cost.", 1: "Efficiency is the amount of output gained from a given input." },
      why: "Value for money combines economy (cost of inputs), efficiency (output per unit of input) and effectiveness (whether objectives are met). Not-for-profit and public bodies are judged on all three.",
      rev: ["solve", "fact"]
    },

    // a1d: public, private and voluntary sectors
    {
      id: "a1d-01", o: "a1d", type: "mc", marks: 1, diff: 1,
      stem: "Organisations owned or controlled by the state make up the ________ sector.\nWhich word correctly completes this sentence?",
      options: ["private", "public", "voluntary"],
      answer: 1,
      wrong: { 0: "The private sector is owned by individuals and groups, not the state.", 2: "The voluntary (third) sector is independent of the state." },
      why: "The public sector consists of central government, local authorities and state-owned enterprises, all owned or controlled by the state.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-02", o: "a1d", type: "mc", marks: 1, diff: 1,
      stem: "The transfer of a state-owned business into private ownership is known as ________.\nWhich word correctly completes this sentence?",
      options: ["nationalisation", "deregulation", "privatisation"],
      answer: 2,
      wrong: { 0: "Nationalisation is the opposite: private to state ownership.", 1: "Deregulation removes rules restricting competition; ownership need not change." },
      why: "Privatisation moves ownership or provision of an activity from the public sector to the private sector, for example by selling shares in a state-owned company.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-03", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Match each organisation to the sector it belongs to.",
      rows: [
        "A family-owned hotel",
        "A city council",
        "A wildlife charity run largely by volunteers",
        "A government-owned postal corporation"
      ],
      cols: ["Private sector", "Public sector", "Voluntary sector"],
      answer: [0, 1, 2, 1],
      why: "Sector follows ownership and control: privately owned businesses are private sector; bodies owned or controlled by the state (including state-owned corporations) are public sector; independent not-for-profit charities are voluntary sector.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-04", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Street lighting is usually provided by the public sector. Which reason best explains this?",
      options: [
        "People who do not pay for it cannot be kept from using it",
        "Only a small group of citizens actually want or use it",
        "Private firms are unable to buy or install lighting equipment",
        "It earns a large profit that the state prefers to keep"
      ],
      answer: 0,
      wrong: { 1: "Almost everyone who uses the streets benefits from lighting.", 2: "Private firms can and do install lighting, often under contract to councils.", 3: "Street lighting earns no direct revenue, because users cannot be charged." },
      why: "Street lighting is a public good: non-excludable and non-rival. Because non-payers cannot be shut out, private firms cannot charge for it, so the market would under-supply it and the state provides it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-05", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the voluntary sector true or false?",
      rows: [
        "Its organisations are independent of government control",
        "Its organisations aim to maximise returns to their owners",
        "It often relies on donations, grants and unpaid helpers",
        "It is funded entirely through general taxation"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The voluntary (third) sector is made up of not-for-profit bodies independent of the state. They have no owners taking returns, and they depend heavily on donations, grants and volunteers, though some also receive government grants or contracts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-06", o: "a1d", type: "mc", marks: 2, diff: 3,
      stem: "Many governments provide schooling free at the point of use, even though private schools also exist. Which reason best explains this?",
      options: [
        "Education is non-excludable, so schools cannot keep out pupils who do not pay",
        "Left to the market, people would take less education than society needs",
        "Education is non-rival, so one more pupil adds nothing to a school's costs",
        "Private schools are barred by law from charging fees in most countries"
      ],
      answer: 1,
      wrong: { 0: "Education is excludable: private schools charge fees and turn away those who do not pay, so it is not a public good.", 2: "Education is rival: extra pupils need teachers, space and materials, so it is not a public good.", 3: "Private schools charge fees in most countries; that is what makes education excludable." },
      why: "Education is a merit good: its benefits to society exceed what individuals take into account, so it would be under-consumed if left to the market. The state therefore provides or funds it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-07", o: "a1d", type: "mc", marks: 1, diff: 2,
      stem: "A government gives Corbel Build Ltd a 25-year contract to finance, build and maintain a new hospital, and pays it an annual fee. This is an example of:",
      options: ["Nationalisation", "A producer cooperative", "A public-private partnership"],
      answer: 2,
      wrong: { 0: "Nationalisation moves private businesses into state ownership.", 1: "No member-owned cooperative is involved." },
      why: "A public-private partnership is a long-term arrangement in which a private firm finances, builds or runs an asset or service for the public sector in return for payment.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-08", o: "a1d", type: "mc", marks: 1, diff: 1,
      stem: "An economy in which some resources are allocated through markets and others by the state is a ________ economy.\nWhich word correctly completes this sentence?",
      options: ["command", "mixed", "free-market"],
      answer: 1,
      wrong: { 0: "In a command economy the state allocates almost all resources.", 2: "In a free-market economy markets allocate almost all resources." },
      why: "A mixed economy combines private sector markets with public sector provision. Most modern economies are mixed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-09", o: "a1d", type: "mr", marks: 2, diff: 3,
      stem: "Kelbridge Water, a state-owned water company, is to be privatised by selling all its shares on the stock exchange. Which TWO changes are most likely to follow?",
      options: [
        "Its main objective will move towards earning a return for shareholders",
        "It will become part of the voluntary sector",
        "It will answer to shareholders as well as to regulators",
        "It will no longer need to cover its costs",
        "It will be funded mainly from general taxation"
      ],
      answer: [0, 2],
      wrong: { 1: "A company owned by shareholders is in the private sector.", 3: "A private company must cover its costs and make a profit to survive.", 4: "After privatisation it is financed by customers' payments, shareholders and lenders." },
      why: "Privatisation moves Kelbridge into the private sector. Its owners are now shareholders seeking a return, while a regulator usually remains to protect customers of an essential service.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-10", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Which measure of success is most appropriate for a public sector body such as a local library service?",
      options: [
        "Growth in its share price over the year",
        "Its market share compared with local bookshops",
        "The dividend it pays out to local taxpayers",
        "Value for money in meeting its service objectives"
      ],
      answer: 3,
      wrong: { 0: "A public library service has no shares.", 1: "Its purpose is a public service, not winning sales from shops.", 2: "Public bodies do not pay dividends." },
      why: "Public sector bodies are judged on value for money (economy, efficiency and effectiveness) in meeting the service objectives set for them, not on profit-based measures.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-11", o: "a1d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is a private sector organisation?",
      options: ["A partnership of dentists", "A state-run central bank", "A school run by a local authority"],
      answer: 0,
      wrong: { 1: "A state-run central bank is controlled by the state.", 2: "A local authority school is controlled by local government." },
      why: "The private sector is made up of organisations owned by private individuals or groups. A partnership is owned by its partners, even if it also treats patients under a public contract.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-12", o: "a1d", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about the three sectors true or false?",
      rows: [
        "A charity that wins a government contract joins the public sector",
        "A private company may deliver a public service under contract",
        "Voluntary sector bodies may sell goods or services",
        "A public sector body can never charge fees for its services"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Sector is decided by who owns and controls the organisation, not by who pays it, so the charity stays in the voluntary sector and private firms can deliver public services. Many charities trade, and many public bodies charge fees, for example for parking or leisure.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-13", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about public goods and merit goods true or false?",
      rows: [
        "Street lighting is a public good because non-payers cannot be shut out",
        "Education is a public good because everyone in society benefits from it",
        "Merit goods would be under-consumed if left to the market",
        "A good must be provided by the state for it to be a merit good"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A public good is non-excludable and non-rival, like street lighting. Education is excludable, so it is a merit good: worth more to society than individuals realise. Merit goods are often state-funded, but private schools and clinics supply them too.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-14", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) In a mixed economy the state provides all merit goods.\n(2) After privatisation the main objective usually moves towards a return for shareholders.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is true, so the answer is the reverse.", 2: "Statement 1 is false: in a mixed economy private firms also supply merit goods, for example private schools, so 'all' is wrong.", 3: "Statement 2 is correct: once shareholders own the business, profit and returns become its main aim." },
      why: "A mixed economy allocates resources through both markets and the state, so merit goods come from both sectors. Privatisation moves an activity to private owners, whose main interest is a return, often under a regulator.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-15", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Oskar is a trustee of Riverwatch, a voluntary sector charity that cleans up polluted rivers. He is choosing measures to report to donors. Which of the following is LEAST suitable as a measure of Riverwatch's success?",
      options: [
        "The share of its income spent directly on river clean-ups",
        "The growth in dividends it pays out each year",
        "The length of river restored to good condition",
        "The cost of each clean-up compared with last year"
      ],
      answer: 1,
      wrong: { 0: "How much income reaches the cause is a common measure for a charity.", 2: "Progress on its cause shows effectiveness, a key measure.", 3: "Cost per clean-up measures economy and efficiency." },
      why: "A voluntary sector body is judged on how well it achieves its cause and how much of its income reaches that cause, using value for money. A charity has no owners and pays no dividends.",
      rev: ["solve", "fact"]
    },
    // a1e: how business organisations differ
    {
      id: "a1e-01", o: "a1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a feature of a limited company but not of a sole trader?",
      options: [
        "The owner may take on paid employees",
        "The business is a legal person in its own right",
        "The business may trade under a name of its own"
      ],
      answer: 1,
      wrong: { 0: "Sole traders can employ staff; 'sole' refers to ownership, not to the size of the workforce.", 2: "A sole trader may trade under a business name other than their own." },
      why: "Incorporation creates a separate legal person that owns assets, makes contracts and owes its own debts. A sole trader's business has no legal existence apart from its owner.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-02", o: "a1e", type: "mc", marks: 1, diff: 1,
      stem: "Hollis runs a bicycle repair shop as a sole trader. The shop cannot pay a supplier's bill of $8,000. What is the position?",
      options: [
        "Hollis is personally liable and may have to use his own assets",
        "Hollis's liability is limited to the capital he put into the shop",
        "The supplier can claim only against the shop's stock and tools"
      ],
      answer: 0,
      wrong: { 1: "Limited liability protects company shareholders, not sole traders.", 2: "The owner and the business are one legal person, so the claim is not limited to business assets." },
      why: "A sole trader has unlimited liability: the law does not separate owner and business, so business debts can be recovered from the owner's personal assets, such as savings or a home.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-03", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about the liability of shareholders in a limited company is correct?",
      options: [
        "The company's own liability for its debts is limited to its share capital",
        "Shareholders are liable for company debts in proportion to their shares",
        "Shareholders become liable for all debts if the company is wound up",
        "Shareholders can lose at most what they paid or agreed to pay for shares"
      ],
      answer: 3,
      wrong: { 0: "The company itself owes its debts in full; it is the members' liability that is limited.", 1: "Shareholders do not share the company's debts at all beyond their share capital.", 2: "Winding up does not remove limited liability; shareholders lose their investment and any amount unpaid on their shares." },
      why: "The company, a separate legal person, is liable for its own debts without limit. A shareholder's risk is limited to the amount paid, or still owed, on their shares.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-04", o: "a1e", type: "mc", marks: 1, diff: 2,
      stem: "In which organisation are ownership and control most likely to be separated?",
      options: [
        "A partnership of four local solicitors",
        "A listed company with thousands of shareholders",
        "A family company whose two owners are its directors"
      ],
      answer: 1,
      wrong: { 0: "Partners usually both own and manage their firm.", 2: "The owners are also the directors, so they control the company themselves." },
      why: "In a large listed company ownership is spread among many shareholders, who appoint professional directors to run it. Ownership and control are separated, which creates an agency relationship.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-05", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Selin is finance director of Dovecote Ltd, a private limited company. She wants to raise a large sum by selling new shares to the general public through a stock exchange. Under UK-style company law, what must Dovecote do first?",
      options: ["Re-register as a public limited company", "Convert into a limited liability partnership", "Obtain the approval of its main bank lender", "Become a cooperative owned by its customers"],
      answer: 0,
      wrong: { 1: "An LLP has members, not shares, so conversion would not let it sell shares.", 2: "A lender's approval does not lift the legal bar on private companies offering shares to the public.", 3: "A cooperative is funded by its members, not by selling shares to the general public." },
      why: "Under UK-style company law a private company may not offer its shares to the public. To raise equity from the public it must become a public limited company (plc) and meet the stricter rules that apply to it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-06", o: "a1e", type: "mc", marks: 1, diff: 1,
      stem: "A company that grows wheat and sells it to flour mills works in the ________ sector of economic activity.\nWhich word correctly completes this sentence?",
      options: ["secondary", "primary", "voluntary"],
      answer: 1,
      wrong: { 0: "The secondary sector processes and manufactures, as the flour mills do.", 2: "The voluntary sector is a sector of ownership (charities and NGOs), not of economic activity." },
      why: "The primary sector extracts or grows natural resources: farming, fishing, forestry and mining. Manufacturing is secondary and services are tertiary.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-07", o: "a1e", type: "mc", marks: 2, diff: 3,
      stem: "Ferro and Adeyemi run a design studio as an ordinary partnership, not a limited liability partnership. Under UK-style law, which statement is correct?",
      options: [
        "The partners must share profits in proportion to the hours each works",
        "Each partner's liability is limited to the capital they put in",
        "Each partner can be liable for the firm's debts without limit",
        "The studio must file audited accounts on a public register"
      ],
      answer: 2,
      wrong: { 0: "The partnership agreement sets the profit share; with no agreement, profits are usually shared equally.", 1: "Limited liability is a feature of companies and LLPs, not of an ordinary partnership.", 3: "Public filing of accounts is a duty of companies and LLPs, not of ordinary partnerships." },
      why: "Partners in an ordinary partnership normally have unlimited liability: each can be made to pay the firm's debts from personal assets. They share control and profits as agreed and face fewer formalities than a company.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-08", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following an advantage of trading as a sole trader rather than as a limited company?",
      rows: [
        "Few formalities and low cost to start trading",
        "Liability limited to the capital invested",
        "The owner keeps all profit and full control",
        "The business carries on after the owner dies"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "A sole trader can start with very few legal formalities and keeps every decision and all the profit. The price is unlimited liability and no perpetual succession: the business has no existence apart from its owner.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-09", o: "a1e", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are common measures of the size of an organisation?",
      options: ["Number of employees", "Annual turnover", "Legal form"],
      answer: [0, 1],
      wrong: { 2: "Legal form describes how it is organised in law; a large firm can be a partnership and a small one a company." },
      why: "Size is usually measured by headcount, turnover, assets or market share. The measures can give different pictures: a trading firm may have a high turnover and few staff.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-10", o: "a1e", type: "match", marks: 2, diff: 3,
      stem: "Calder Community Energy is a cooperative owned by 900 local members, each with one vote. Riverside Wind plc is owned by shareholders whose votes follow the number of shares they hold.\nAre the following statements true or false?",
      rows: [
        "Riverside is in the public sector because the public may buy its shares",
        "Control of Calder is shared equally among members, whatever their stake",
        "Riverside's largest shareholders can cast more votes than small ones",
        "Only Riverside can be a legal person separate from its owners"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "A plc is privately owned: 'public' refers to who may buy its shares. A cooperative is controlled one member, one vote, while company votes follow shareholdings. Cooperatives can also be incorporated, with limited liability, in many countries.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-11", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "Match each business to its legal form.",
      rows: [
        "Kestrel's owners can lose no more than the amount due on their shares",
        "Ama owns a cleaning firm, employs six staff and is liable for all its debts",
        "Three vets share the profits and debts of their practice under an agreement"
      ],
      cols: ["Sole trader", "Partnership", "Limited company"],
      answer: [2, 0, 1],
      why: "Limited liability for shareholders marks a limited company. One owner with unlimited liability is a sole trader, however many staff she employs. Two or more people sharing profits and debts in business together form a partnership.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-12", o: "a1e", type: "match", marks: 1, diff: 1,
      stem: "Match each source of finance to the type of organisation that most typically relies on it.",
      rows: ["Donations and legacies", "Issuing shares to investors", "Taxation"],
      cols: ["Public sector body", "Charity", "Limited company"],
      answer: [1, 2, 0],
      why: "Charities rely heavily on gifts, grants and legacies; companies raise equity by issuing shares; public sector bodies are funded mainly through taxation.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-13", o: "a1e", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) A sole trader may not employ staff, because the business has only one owner.\n(2) A limited company's own liability for its debts is limited to its share capital.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: 'sole' refers to ownership, and a sole trader may employ many staff.", 1: "Statement 2 is false: the company owes its debts in full; it is the shareholders' liability that is limited.", 2: "Both statements are false." },
      why: "A sole trader is one owner, who may employ any number of staff. Limited liability limits what shareholders can lose; the company itself, a separate legal person, is liable for all its debts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-14", o: "a1e", type: "mc", marks: 1, diff: 2,
      stem: "The rule that a company continues to exist whatever changes happen among its shareholders is called ________.\nWhich words correctly complete this sentence?",
      options: ["limited liability", "perpetual succession", "separate legal personality"],
      answer: 1,
      wrong: { 0: "Limited liability caps what shareholders can lose, not how long the company lasts.", 2: "Separate legal personality is the company existing apart from its owners; perpetual succession is the narrower rule that it outlives changes among them." },
      why: "Perpetual succession means a company carries on when shares are sold or shareholders die. It follows from incorporation, which also gives the company a separate legal personality.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1e-15", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Jonas and Beatriz run a catering business as an ordinary partnership. A large contract has gone badly, and Beatriz is worried that she could lose her house if the business fails. Which change would protect her personal assets from the debts of future trading?",
      options: [
        "Taking on a third partner to share the debts",
        "Registering a trading name for the business",
        "Moving the business into a limited company",
        "Employing a manager to run the business"
      ],
      answer: 2,
      wrong: { 0: "A new partner shares the debts, but each partner remains liable without limit.", 1: "A trading name does not change the legal form or the partners' liability.", 3: "Hiring a manager changes who runs the business, not who is liable for its debts." },
      why: "Partners in an ordinary partnership have unlimited liability. A limited company is a separate legal person that owes its own debts, so shareholders risk only what they paid, or owe, on their shares.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1d-16", o: "a1d", type: "mc", marks: 2, diff: 3,
      stem: "Harbourside Ferries was owned by the regional government until last year, when the government sold all of its shares to Tavira Holdings, a listed company. The government still pays Harbourside a fixed yearly sum under a ten-year contract to keep running an early-morning route that carries few passengers, and a transport regulator now sets maximum fares. Anouk, a local councillor, argues that Harbourside is still part of the public sector. In which sector is Harbourside now?",
      options: ["Public sector, because the government pays for part of its service", "Neither sector, because it works under a public-private partnership", "Public sector, because a state regulator controls its fares", "Private sector, because a private company now owns it"],
      answer: 3,
      wrong: { 0: "Who pays does not decide the sector: a private firm paid under a government contract stays private.", 1: "A partnership contract does not move a firm out of a sector; the private partner stays in the private sector.", 2: "Regulation after privatisation does not change ownership; regulated firms are private." },
      why: "The sector depends on ownership and control. After privatisation Harbourside is owned by Tavira Holdings, so it is in the private sector, even though it receives a government payment and its fares are regulated.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-17", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about cooperatives true or false?",
      rows: [
        "A cooperative is owned by its members",
        "In a cooperative each member usually has one vote, whatever the size of their stake",
        "A cooperative may share out its surplus to members in proportion to how much they trade with it"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0],
      why: "All three are true. A cooperative is owned and controlled by its members on the principle of one member, one vote, and its surplus is often returned as a dividend based on each member's trade with it rather than on capital held.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a1-01", off: true, area: "a", o: ["a1c", "a1d"],
      scenario: "Lunford is a mid-sized town. Lunford Borough Council runs the town's leisure centres, funded by local taxes and entry fees. Sunrise Energy supplies electricity to 1,200 local households, which together own it; each household has one vote at the annual meeting, and any surplus is returned to members as a discount on their bills. Pathway Trust, a registered charity independent of the council, runs a food bank staffed mostly by volunteers. Northpoint Retail plc, whose shares are traded on the stock exchange, owns the town's shopping centre. This year the council cut the cost of the chlorine it buys for its swimming pools by 10% by joining a regional buying group, with no fall in quality.",
      items: [
        {
          id: "mtq-a1-01-1", type: "mc", marks: 1, diff: 1,
          stem: "What type of organisation is Sunrise Energy?",
          options: ["A consumer cooperative", "A public corporation", "A charity", "A private limited company"],
          answer: 0,
          wrong: { 1: "Sunrise is owned by households, not the state.", 2: "Sunrise returns surpluses to its members, which a charity cannot do.", 3: "In a company votes follow shares held, not one per member." },
          why: "Sunrise is owned and democratically controlled by its customer-members, one member one vote, with surpluses returned to members in proportion to their dealings: a consumer cooperative.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-01-2", type: "mc", marks: 1, diff: 2,
          stem: "The council's lower chlorine cost is an improvement in which of the 3Es?",
          options: ["Efficiency", "Economy", "Effectiveness"],
          answer: 1,
          wrong: { 0: "Efficiency is output per unit of input; the case is about the price paid for an input.", 2: "Effectiveness is about meeting objectives, such as more people swimming." },
          why: "Economy means obtaining inputs of the required quality at the lowest cost. Buying the same chlorine for 10% less is an improvement in economy.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-01-3", type: "match", marks: 2, diff: 2,
          stem: "Match each organisation to its sector.",
          rows: ["Lunford Borough Council", "Pathway Trust", "Northpoint Retail plc"],
          cols: ["Public sector", "Private sector", "Voluntary sector"],
          answer: [0, 2, 1],
          why: "The council is controlled by the state (local government). Pathway is an independent charity, so voluntary sector. Northpoint is owned by private shareholders; 'plc' refers to its shares being offered to the public, not to state ownership.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-a1-02", area: "a", o: ["a1c", "a1d"],
      scenario: "Lunford is a mid-sized town. Lunford Borough Council runs the town's leisure centres, funded by local taxes and entry fees. Sunrise Energy supplies electricity to 1,200 local households, which together own it; each household has one vote at the annual meeting, and any surplus is returned to members as a discount on their bills. Pathway Trust, a registered charity independent of the council, runs a food bank staffed mostly by volunteers. Northpoint Retail plc, whose shares are traded on the stock exchange, owns the town's shopping centre. This year the council cut the cost of the chlorine it buys for its swimming pools by 10% by joining a regional buying group, with no fall in quality.",
      items: [
        {
          id: "mtq-a1-02-1", type: "match", marks: 2, diff: 2,
          stem: "Match each organisation to its sector.",
          rows: ["Lunford Borough Council", "Sunrise Energy", "Pathway Trust", "Northpoint Retail plc"],
          cols: ["Public sector", "Private sector", "Voluntary sector"],
          answer: [0, 1, 2, 1],
          why: "The council is controlled by local government. Sunrise is owned by its customer-members, so it is a private sector cooperative. Pathway is an independent charity: voluntary sector. Northpoint is owned by private shareholders; 'plc' means its shares may be offered to the public.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements are correct?",
          options: [
            "The council's lower chlorine cost is an improvement in economy",
            "The council's lower chlorine cost is an improvement in efficiency",
            "Each Sunrise household has one vote, whatever its electricity use",
            "Northpoint is in the public sector because the public may buy its shares",
            "Pathway Trust is not allowed to make a surplus in any year",
            "Sunrise must pay its surplus to the council"
          ],
          answer: [0, 2],
          wrong: { 1: "Efficiency is output per unit of input; buying the same input for less is economy.", 3: "A plc is privately owned; 'public' refers to who may buy its shares.", 4: "A charity may make a surplus; it must use it for its purpose.", 5: "A cooperative returns its surplus to its members, here as bill discounts." },
          why: "Economy is obtaining inputs of the right quality at the lowest cost, as the council did with chlorine. Sunrise is a consumer cooperative: one member, one vote, with surpluses returned to members.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
