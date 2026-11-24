// ACCA BT part B2: Organisational structure. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).b2 = {
  lessons: {
    b2a: {
      cap: "Ways to structure",
      tldr: "Firms group work around an owner, by function, by division, in a matrix of two bosses, or across boundaries with partners.",
      icon: "building",
      points: [
        { h: "Entrepreneurial", t: "Built around the **owner-manager**, who takes almost every decision. Few staff, little formality, **fast and flexible**, but it rests on **one person**: overload as the firm grows and a risk if the owner leaves." },
        { h: "Functional", t: "Staff grouped by **specialism**: production, sales, finance, HR. Gains **expertise**, economies of scale and clear career paths, but functions can become **silos** and coordinating many products or markets is hard." },
        { h: "Divisional", t: "Split into semi-independent **divisions** by **product**, **geography** or **customer type**, each with its own functions and often run as a **profit centre**. Clear accountability, but functions are **duplicated** and divisions may compete." },
        { h: "Matrix", t: "Staff report to **two managers**: a functional head and a project or product manager. It improves **coordination across functions**, but breaks Fayol's **unity of command**, so conflict and confusion can follow." },
        { h: "Boundaryless", t: "Activities cross the firm's edges. **Hollow**: keep the core, outsource non-core work. **Modular**: different suppliers make the product's parts. **Virtual**: separate firms or people linked by IT, looking like one business." },
        { h: "Mintzberg's five parts", t: "**Strategic apex** (top managers), **middle line** (managers linking apex and core), **operating core** (those doing the basic work), **technostructure** (analysts who standardise work, such as planners) and **support staff** (services such as legal or catering)." },
        { h: "Choosing a structure", t: "Structure follows size, strategy and environment: an entrepreneurial firm that grows often becomes functional, then divisional when it has many products or markets. Many firms mix forms (a **hybrid**)." }
      ],
      visual: {
        kind: "compare", title: "Five structures at a glance",
        cols: ["Grouped by", "Main strength", "Main weakness"],
        rows: [
          { h: "Entrepreneurial", cells: ["The owner-manager", "Fast, flexible decisions", "Depends on one person"] },
          { h: "Functional", cells: ["Specialism", "Expertise and economies of scale", "Silos, weak cross-functional coordination"] },
          { h: "Divisional", cells: ["Product, region or customer", "Clear accountability per division", "Duplicated functions"] },
          { h: "Matrix", cells: ["Function and project at once", "Coordination across functions", "Two bosses, possible conflict"] },
          { h: "Boundaryless", cells: ["Links with outside partners", "Flexibility, focus on the core", "Less control over partners"] }
        ]
      },
      terms: [
        { t: "Entrepreneurial structure", d: "A simple structure in which the owner-manager takes nearly all decisions." },
        { t: "Functional structure", d: "A structure that groups staff by specialist activity, such as marketing or finance." },
        { t: "Divisional structure", d: "A structure split into units by product, geography or customer, each with its own functions." },
        { t: "Matrix structure", d: "A structure in which staff report both to a functional manager and to a project or product manager." },
        { t: "Hollow organisation", d: "A firm that keeps its core activities and outsources the non-core ones." },
        { t: "Modular organisation", d: "A firm whose product's parts are made by different specialist suppliers." },
        { t: "Virtual organisation", d: "A network of separate firms or individuals, linked by IT, that appears to customers as one business." },
        { t: "Operating core", d: "Mintzberg's term for the people who do the organisation's basic work of making products or serving customers." }
      ],
      example: {
        scenario: "Ashby Paints started as Jo Ashby's one-shop business. It grew into a national firm with production, sales and finance departments, then bought a wallpaper maker and a business in Spain.",
        steps: [
          "Start: Jo takes every decision, so the structure is entrepreneurial.",
          "Growth: specialists are grouped into departments, so it becomes functional.",
          "Several products and countries: one functional structure struggles to coordinate them all.",
          "Answer: divisions for paint, wallpaper and Spain, each with its own functions, reporting to head office."
        ],
        answer: "As Ashby grew, its structure moved from entrepreneurial to functional to divisional, each change matching its size and spread."
      },
      traps: [
        { wrong: "A matrix replaces functional departments.", right: "Functional departments remain; project or product managers are added across them." },
        { wrong: "Divisional structures avoid duplication.", right: "Each division has its own functions, so duplication is a typical cost." },
        { wrong: "Hollow and modular mean the same.", right: "Hollow outsources **non-core activities**; modular outsources **parts of the product**." },
        { wrong: "The technostructure is the IT department.", right: "It is the analysts who standardise work (planners, work-study staff); IT support is support staff." }
      ],
      check: {
        q: "A firm groups its staff into sales, production and finance departments. Which structure is this?",
        options: ["Functional", "Divisional", "Matrix"],
        answer: 0,
        why: "Grouping staff by specialist activity is a functional structure."
      }
    },
    b2b: {
      cap: "Spans and chains",
      tldr: "Span of control and the scalar chain shape a tall or flat structure; work can also be outsourced, offshored or shared.",
      icon: "layers",
      points: [
        { h: "Ownership and management", t: "In small firms the **owners manage**. In large companies **shareholders own** and **directors and managers run** it: ownership is **separated** from management, which creates the agency problem (A2)." },
        { h: "Direction and management", t: "**Direction**: the board sets overall aims, strategy and policy. **Management**: managers organise resources and run operations day to day to carry that direction out." },
        { h: "Span of control", t: "The **number of subordinates** reporting directly to one manager. **Wider** when work is routine, staff are skilled and close by; **narrower** when work is complex or changing, or staff are spread out." },
        { h: "Scalar chain", t: "Fayol's **line of authority** from the top to the bottom, through each level. A long chain means many levels; messages pass up and down it." },
        { h: "Tall and flat", t: "**Tall**: many levels, narrow spans, close supervision, more promotion steps, but slow communication and costly management. **Flat**: few levels, wide spans, faster decisions and more empowerment, but busier managers. **Delayering** removes levels." },
        { h: "Outsourcing", t: "Paying an **outside firm** to do work once done in-house. Gains cost savings, expertise and focus on the core; risks **loss of control**, quality and confidentiality problems and **dependence** on the supplier." },
        { h: "Offshoring", t: "Moving work to **another country**: to the firm's own unit abroad, or to a foreign supplier (offshore outsourcing). Offshoring is about **where**; outsourcing is about **who** does the work." },
        { h: "Shared services", t: "Merging a support activity used by several units (finance, HR, IT) into **one internal centre** that serves them all. It stays **in-house**, cuts duplication and standardises, but may respond less to local needs." }
      ],
      visual: {
        kind: "scale", title: "From tall to flat",
        left: { h: "Tall", t: "Many levels, narrow spans, close control, slow communication" },
        right: { h: "Flat", t: "Few levels, wide spans, quick decisions, busy managers" },
        marks: [
          { at: 15, h: "Traditional bureaucracy" },
          { at: 55, h: "Delayering" },
          { at: 90, h: "Small team-based firm" }
        ]
      },
      terms: [
        { t: "Span of control", d: "The number of people who report directly to one manager." },
        { t: "Scalar chain", d: "The line of authority from the top of an organisation to the bottom." },
        { t: "Delayering", d: "Removing levels of management to make a structure flatter." },
        { t: "Outsourcing", d: "Contracting an outside organisation to carry out an activity previously done in-house." },
        { t: "Offshoring", d: "Moving an activity to another country, whether to the firm's own unit or to a supplier there." },
        { t: "Shared service centre", d: "An internal unit providing one support activity, such as finance, to several parts of an organisation." }
      ],
      example: {
        scenario: "Pellow Insurance has eight levels of management. Each manager supervises three or four people. Customers complain that claims decisions take weeks.",
        steps: [
          "Narrow spans and eight levels: a tall structure with a long scalar chain.",
          "Each decision passes through many levels, so it is slow.",
          "Delayering to five levels widens spans and shortens the chain.",
          "Cost: fewer promotion steps, and each manager has more people to support."
        ],
        answer: "A flatter structure should speed up Pellow's decisions, provided its claims staff are trained to act with less supervision."
      },
      traps: [
        { wrong: "Offshoring always means outsourcing.", right: "A firm can offshore to its own unit abroad; outsourcing means an outside supplier does the work." },
        { wrong: "Shared services are a kind of outsourcing.", right: "A shared service centre is owned and staffed by the organisation itself." },
        { wrong: "Wide spans give a tall structure.", right: "Wide spans mean fewer levels, so a flatter structure." },
        { wrong: "Direction is done by shareholders.", right: "Shareholders own; the board directs and managers manage." }
      ],
      check: {
        q: "A manager has nine people reporting directly to her. What does the number nine measure?",
        options: ["Her span of control", "Her scalar chain", "Her level of delegation"],
        answer: 0,
        why: "Span of control is the number of direct subordinates a manager has."
      }
    },
    b2c: {
      cap: "Three levels",
      tldr: "Anthony splits decisions into strategic (long term, whole firm), tactical (using resources well) and operational (day to day).",
      icon: "target",
      points: [
        { h: "Strategic", t: "Anthony's **strategic planning**: decisions on the **long-term direction** of the **whole organisation**, such as entering a market or buying a rival. Taken by the **board and senior managers**; unstructured and uncertain." },
        { h: "Tactical", t: "Anthony's **management control**: making sure resources are obtained and used **efficiently** to meet strategic aims. **Medium term**, by **middle managers**: departmental budgets, comparing results with plans, recruitment plans." },
        { h: "Operational", t: "Anthony's **operational control**: making sure **specific tasks** are done well, **day to day**. Taken by **supervisors and junior managers**: shift rotas, reordering stock, chasing late payers." },
        { h: "Structure of decisions", t: "Operational decisions are **structured** and follow set rules, so they are easy to programme. Strategic decisions are **unstructured** and need judgement. Tactical decisions sit between." },
        { h: "Information at each level", t: "**Strategic**: summarised, forward-looking, much of it **external**, uncertain, needed now and then. **Operational**: **detailed**, precise, mostly **internal**, needed often. **Tactical**: mostly internal summaries such as budget reports." },
        { h: "Levels fit together", t: "Strategic plans set the frame, tactical plans turn them into budgets and resources, and operational control makes each task happen. Information flows down as instructions and up as results." }
      ],
      visual: {
        kind: "compare", title: "Anthony's three levels",
        cols: ["Strategic", "Tactical", "Operational"],
        rows: [
          { h: "Who", cells: ["Board, senior managers", "Middle managers", "Supervisors, junior managers"] },
          { h: "Time span", cells: ["Long term", "Medium term", "Short term, day to day"] },
          { h: "Scope", cells: ["Whole organisation", "A department or resource", "A task or team"] },
          { h: "Information", cells: ["Summarised, external, uncertain", "Internal summaries, budgets", "Detailed, internal, frequent"] },
          { h: "Example", cells: ["Enter a new country", "Set a department budget", "Plan tomorrow's shifts"] }
        ]
      },
      terms: [
        { t: "Strategic planning (Anthony)", d: "Deciding the organisation's long-term objectives and the resources and policies needed to reach them." },
        { t: "Management control (Anthony)", d: "Making sure resources are obtained and used efficiently to achieve the strategic objectives; the tactical level." },
        { t: "Operational control (Anthony)", d: "Making sure specific tasks are carried out effectively and efficiently." },
        { t: "Structured decision", d: "A routine decision that can follow set rules or procedures." }
      ],
      example: {
        scenario: "Thornbury Bakeries plc makes three decisions in one week: to open bakeries in Ireland, to set the year's budget for its Midlands region, and to switch two bakers to the early shift tomorrow.",
        steps: [
          "Ireland: long term, affects the whole company, taken by the board: strategic.",
          "Midlands budget: allocates resources to meet the plan, taken by the regional manager: tactical.",
          "Tomorrow's shifts: a short-term task, taken by a supervisor: operational."
        ],
        answer: "The same company decides at all three of Anthony's levels, each by different people using different information."
      },
      traps: [
        { wrong: "Tactical means quick and small.", right: "In Anthony's model tactical is management control: the medium-term, efficient use of resources." },
        { wrong: "Operational information is mainly external.", right: "It is mostly detailed internal data; strategic information draws heavily on external sources." },
        { wrong: "Strategic decisions follow set rules.", right: "Strategic decisions are unstructured; operational ones are the most structured." }
      ],
      check: {
        q: "A board decides to sell off its overseas business. At which of Anthony's levels is this decision?",
        options: ["Strategic", "Tactical", "Operational"],
        answer: 0,
        why: "It sets the long-term shape of the whole organisation and is taken by the board, so it is strategic."
      }
    },
    b2d: {
      cap: "Who decides?",
      tldr: "Centralised firms keep decisions at the top; decentralised firms pass them down, trading control for speed and local knowledge.",
      icon: "arrows",
      points: [
        { h: "Two directions", t: "**Centralisation**: decision-making authority is kept at the **top** or at head office. **Decentralisation**: authority is passed **down** to lower levels, branches or divisions. It is about **where authority sits**, not where staff work." },
        { h: "For centralisation", t: "**Consistency** and tight **control**, easier **coordination**, **economies of scale** (central buying), senior managers' **expertise** applied, and quick, unified action in a **crisis**." },
        { h: "Against centralisation", t: "Senior managers are **overloaded**, decisions are **slow** and far from the local facts, lower managers are **demotivated** and get little practice for promotion." },
        { h: "For decentralisation", t: "**Faster** decisions using **local knowledge**, more **motivated** managers, **development** of future senior managers, and top managers freed to focus on **strategy**." },
        { h: "Against decentralisation", t: "**Loss of control**, **inconsistency**, **duplication** of work, and managers who favour their unit over the group (poor **goal congruence**). It needs capable local managers and good reporting." },
        { h: "What decides the balance", t: "**Size** and **geographical spread**, how much local markets **differ**, how fast the **environment** changes, the **ability** of junior managers, the cost of mistakes, and the need for **consistency**." },
        { h: "Delegation", t: "**Delegation** is one manager passing authority for a task to a subordinate. The manager stays **accountable** for the result. Decentralisation is delegation built into the structure." }
      ],
      visual: {
        kind: "scale", title: "Where decisions are taken",
        left: { h: "Centralised", t: "Control, consistency, economies of scale; slow, overloaded top" },
        right: { h: "Decentralised", t: "Speed, local knowledge, motivation; less control, duplication" },
        marks: [
          { at: 10, h: "Owner-run shop" },
          { at: 50, h: "Limits on local spending" },
          { at: 85, h: "Divisions as profit centres" }
        ]
      },
      terms: [
        { t: "Centralisation", d: "Keeping decision-making authority with senior managers or head office." },
        { t: "Decentralisation", d: "Passing decision-making authority down to lower levels or units of the organisation." },
        { t: "Delegation", d: "A manager giving a subordinate authority to carry out a task, while staying accountable for it." },
        { t: "Goal congruence", d: "When the aims of managers in each unit match the aims of the organisation as a whole." }
      ],
      example: {
        scenario: "Kilbride Garden Centres has 30 sites. Head office sets every price and orders all stock. Sites in coastal towns see demand that differs from inland sites, but cannot react.",
        steps: [
          "Now centralised: consistent prices and central buying discounts.",
          "Cost: slow response to local demand and frustrated site managers.",
          "Option: let site managers adjust prices and order local lines within limits.",
          "Keep central: brand, core range and the largest purchasing contracts."
        ],
        answer: "Partial decentralisation gives Kilbride local speed while keeping consistency and buying power where they matter most."
      },
      traps: [
        { wrong: "Decentralised means many sites.", right: "It means authority is passed down; a firm with many sites can still be centralised." },
        { wrong: "Decentralisation always cuts costs.", right: "It can add costs through duplicated work and the need for capable local managers." },
        { wrong: "Delegating a task passes on accountability.", right: "Authority is passed down; the delegating manager remains accountable." },
        { wrong: "It is all or nothing.", right: "Most firms centralise some decisions and decentralise others." }
      ],
      check: {
        q: "Each branch manager of a bank chooses which local charities to sponsor. Is this decision centralised or decentralised?",
        options: ["Decentralised", "Centralised", "Outsourced"],
        answer: 0,
        why: "The authority sits with branch managers, not head office, so the decision is decentralised."
      }
    },
    b2e: {
      cap: "Who does what",
      tldr: "R&D creates, purchasing buys, production makes, service operations support customers, marketing sells, administration and finance support.",
      icon: "factory",
      points: [
        { h: "Research and development", t: "**Research** finds new knowledge: **pure** (no set commercial aim) or **applied** (a practical problem). **Development** turns it into products or methods. **Product** research creates new goods; **process** research improves how they are made." },
        { h: "Purchasing", t: "Buys materials, components and services at the right **quality**, **quantity**, **price** and **time**, from reliable suppliers. Selects suppliers, negotiates terms and manages relations, working closely with production." },
        { h: "Production", t: "Turns **inputs into outputs**. Plans capacity and schedules, sets layout, controls **quality** and maintains machinery. Needs materials from purchasing and forecasts of demand from marketing." },
        { h: "Service operations", t: "Delivers and supports the service customers get: **installation**, **maintenance**, **repairs**, helplines and **complaints**. After-sales service builds loyalty and brings information back about product faults." },
        { h: "Features of services", t: "Services are **intangible** (cannot be touched), **inseparable** (made and used at once), **variable** (quality differs each time) and **perishable** (cannot be stored), and the buyer gains no **ownership**." },
        { h: "Marketing", t: "Finds out what customers want and makes sure the firm meets those needs profitably: **market research**, product and pricing advice, **promotion** and **distribution**. Covered in B2(f)." },
        { h: "Administration", t: "Supports the whole organisation: **records**, office services, communication, premises, and often HR, IT and legal or company secretarial work." },
        { h: "Finance", t: "**Financial accounting** records transactions and prepares published accounts. **Management accounting** gives managers costs, budgets and analysis. **Treasury** manages cash, borrowing and financial risk; finance also handles tax." }
      ],
      visual: {
        kind: "compare", title: "The main departments",
        cols: ["Main role", "Typical task"],
        rows: [
          { h: "R&D", cells: ["New products and processes", "Testing a prototype"] },
          { h: "Purchasing", cells: ["Buy the right inputs well", "Choosing a supplier"] },
          { h: "Production", cells: ["Turn inputs into outputs", "Scheduling the factory"] },
          { h: "Service operations", cells: ["Support customers after sale", "Repairing a faulty unit"] },
          { h: "Marketing", cells: ["Meet customer needs profitably", "Running a customer survey"] },
          { h: "Administration", cells: ["Records and office support", "Keeping staff records"] },
          { h: "Finance", cells: ["Record, report, fund, control", "Preparing a cash forecast"] }
        ]
      },
      terms: [
        { t: "Pure research", d: "Research to gain knowledge with no specific commercial use in view." },
        { t: "Applied research", d: "Research aimed at solving a particular practical problem." },
        { t: "Process research", d: "Research into better ways of making products or delivering services." },
        { t: "Perishability", d: "The feature of services that they cannot be stored for later sale." },
        { t: "Inseparability", d: "The feature of services that they are produced and consumed at the same time." },
        { t: "Treasury", d: "The part of finance that manages cash, borrowing, investment and financial risk." }
      ],
      example: {
        scenario: "Moorland Kettles plc designs, makes and sells electric kettles with a three-year guarantee.",
        steps: [
          "R&D designs a quieter heating element and tests prototypes.",
          "Purchasing finds a supplier for the element at an agreed price and delivery date.",
          "Production builds the new model and checks its quality.",
          "Marketing launches it; service operations repairs any faulty kettles under guarantee.",
          "Finance budgets the launch and reports the results; administration keeps the records."
        ],
        answer: "Each department has its own role, but the new kettle reaches customers only because they work together."
      },
      traps: [
        { wrong: "Production chooses suppliers.", right: "Purchasing selects suppliers and negotiates; production says what it needs and when." },
        { wrong: "Service operations exist only in service firms.", right: "Manufacturers also install, maintain and repair products after sale." },
        { wrong: "Process research creates new products.", right: "Process research improves how things are made; product research creates new products." }
      ],
      check: {
        q: "Which department would normally negotiate the price of raw materials with suppliers?",
        options: ["Purchasing", "Production", "Finance"],
        answer: 0,
        why: "Purchasing selects suppliers and agrees price, quality, quantity and delivery."
      }
    },
    b2f: {
      cap: "The role of marketing",
      tldr: "Marketing meets customer needs profitably through the marketing mix, guided by a marketing plan that serves the strategic plan.",
      icon: "growth",
      points: [
        { h: "What marketing is", t: "Identifying, anticipating and meeting **customer needs** at a profit, or in line with the aims of a not-for-profit body. It is wider than **selling**, which is only one part of it." },
        { h: "Orientations", t: "**Production**: make efficiently and cheaply. **Product**: good products sell themselves. **Sales**: push what is made through hard selling. **Marketing**: start from what customers want." },
        { h: "Segment, target, position", t: "**Segmentation** divides a market into groups with similar needs; **targeting** chooses which to serve; **positioning** sets how the product should be seen against rivals. The mix is then built for the target." },
        { h: "The four Ps", t: "The **marketing mix** is the set of controllable tools: **product** (features, quality, brand, warranty), **price**, **place** (channels and outlets) and **promotion** (advertising, sales promotion, personal selling, public relations)." },
        { h: "Pricing approaches", t: "**Penetration**: a low launch price to win market share quickly. **Skimming**: a high launch price for keen early buyers, cut later. **Cost-plus**: cost with a mark-up added." },
        { h: "Three more Ps for services", t: "**People** (staff who deliver the service), **process** (how it is delivered) and **physical evidence** (tangible cues such as premises, uniforms and documents)." },
        { h: "Plan within the strategy", t: "The **marketing plan** comes from the **strategic plan**: corporate objectives set marketing objectives, then strategy and mix follow. Market research also **feeds back** into strategy, so the link runs both ways." }
      ],
      visual: {
        kind: "flow", title: "From strategic plan to marketing mix",
        steps: [
          { h: "Strategic plan", t: "Corporate objectives and chosen markets" },
          { h: "Situation analysis", t: "Market research, environment, strengths and weaknesses" },
          { h: "Marketing objectives", t: "Sales, share or awareness targets that serve the strategy" },
          { h: "Target and position", t: "Segment the market, choose targets, set the position" },
          { h: "Marketing mix", t: "Product, price, place, promotion (and three more for services)" },
          { h: "Implement and control", t: "Act, measure results, feed back into plans" }
        ]
      },
      terms: [
        { t: "Marketing concept", d: "The idea that a business should start from customer needs and meet them better than rivals." },
        { t: "Marketing mix", d: "The controllable tools a firm combines to influence demand for its product." },
        { t: "Segmentation", d: "Dividing a market into groups of customers with similar needs or features." },
        { t: "Penetration pricing", d: "Setting a low price at launch to gain market share quickly." },
        { t: "Market skimming", d: "Setting a high price at launch for keen buyers, then lowering it over time." },
        { t: "Physical evidence", d: "The tangible cues, such as premises and documents, that help customers judge a service." }
      ],
      example: {
        scenario: "Halloway Gyms' strategic plan aims to grow membership by 20% in three years by serving older adults.",
        steps: [
          "Marketing objective: 4,000 new members aged over 55 within three years.",
          "Target: active over-55s near its sites; position: friendly and expert, not intense.",
          "Product and people: gentle classes led by trained instructors.",
          "Price, place, promotion: off-peak memberships, all sites, adverts in local papers.",
          "Physical evidence and process: quiet changing rooms and an easy sign-up."
        ],
        answer: "Each choice in the marketing plan follows from Halloway's strategic aim, and the results will show whether that aim needs changing."
      },
      traps: [
        { wrong: "Marketing means advertising.", right: "Advertising is one part of promotion, which is one P of the mix." },
        { wrong: "The marketing plan sets the firm's objectives.", right: "The strategic plan sets them; the marketing plan supports them, though its research informs strategy." },
        { wrong: "The marketing mix includes competitors' actions.", right: "The mix is only what the firm controls; rivals are part of the environment." },
        { wrong: "Charities do not market.", right: "Not-for-profit bodies market to donors, users and volunteers." }
      ],
      check: {
        q: "A firm decides to sell its product through a new chain of shops. Which of the four Ps has it changed?",
        options: ["Place", "Price", "Product"],
        answer: 0,
        why: "Place covers the channels and outlets through which customers can buy the product."
      }
    }
  },
  questions: [
    // b2a: entrepreneurial, functional, divisional, matrix, boundaryless; Mintzberg
    {
      id: "b2a-01", o: "b2a", type: "mc", marks: 1, diff: 1,
      stem: "In a ________ structure, staff are grouped by specialist activity such as sales, production and finance.\nWhich word correctly completes this sentence?",
      options: ["divisional", "functional", "matrix"],
      answer: 1,
      wrong: { 0: "A divisional structure groups staff by product, region or customer.", 2: "A matrix combines functional grouping with project or product lines, giving two bosses." },
      why: "A functional structure groups people by the specialism they share, which builds expertise and economies of scale.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-02", o: "b2a", type: "mc", marks: 1, diff: 1,
      stem: "In which structure does an employee report both to a functional head and to a project manager?",
      options: ["Matrix", "Divisional", "Entrepreneurial"],
      answer: 0,
      wrong: { 1: "In a divisional structure staff report through one division.", 2: "In an entrepreneurial structure staff report to the owner-manager." },
      why: "A matrix structure lays project or product lines across functional departments, so staff have two lines of authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-03", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Ravi runs Desai Signs with six staff. He sets prices, hires staff, deals with customers' complaints and approves every order himself. Which structure does Desai Signs have, and what is its main weakness?",
      options: [
        "Functional: departments may become silos",
        "Matrix: staff face conflicting instructions",
        "Entrepreneurial: it relies on one person",
        "Divisional: functions are duplicated"
      ],
      answer: 2,
      wrong: { 0: "There are no specialist departments; everything goes through Ravi.", 1: "Staff have one boss, Ravi, so there is no dual reporting.", 3: "There are no divisions in a business of seven people." },
      why: "An entrepreneurial structure centres on the owner-manager. It is fast and flexible, but the owner can be overloaded and the firm is exposed if he leaves.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-04", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the structure it describes.",
      rows: [
        "Units for each product line, each with its own functions",
        "Specialists grouped by activity across the whole firm",
        "Staff answer to a functional and a project manager",
        "Almost every decision taken by the owner"
      ],
      cols: ["Entrepreneurial", "Functional", "Divisional", "Matrix"],
      answer: [2, 1, 3, 0],
      why: "Divisional structures split by product, region or customer; functional structures group by specialism; a matrix gives two lines of authority; an entrepreneurial structure centres on the owner-manager.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-05", o: "b2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of a functional structure?",
      options: [
        "Strong coordination across functions for each product",
        "Specialists share expertise and gain economies of scale",
        "Each product line has its own accountable manager",
        "Clear career paths within each specialism",
        "Quick response to many very different markets"
      ],
      answer: [1, 3],
      wrong: { 0: "Coordination across functions is a weakness: functions can become silos.", 2: "Accountability by product line is a strength of a divisional structure.", 4: "Serving many different markets is better handled by divisions." },
      why: "Grouping specialists together builds expertise, avoids duplication and gives economies of scale, and staff can see a career ladder within their function.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-06", o: "b2a", type: "mc", marks: 1, diff: 1,
      stem: "Bellmoor Foods has a UK division, a European division and an Asian division, each with its own sales and production teams. Its divisional structure is based on ________.\nWhich word correctly completes this sentence?",
      options: ["products", "geography", "customers"],
      answer: 1,
      wrong: { 0: "The divisions are defined by area, not by product line.", 2: "The divisions are not defined by type of customer." },
      why: "Divisions can be formed by product, geography or customer type. Bellmoor's are defined by region, so the structure is geographical.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-07", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a typical disadvantage of a divisional structure?",
      options: [
        "Staff have two bosses, which breaks unity of command",
        "The firm cannot grow beyond one person's capacity",
        "Head office cannot see how each product performs",
        "Functions such as marketing are duplicated"
      ],
      answer: 3,
      wrong: { 0: "Two bosses is a feature of a matrix structure.", 1: "Dependence on one person is a weakness of an entrepreneurial structure.", 2: "Divisions make each product's results clearer; poor visibility is a weakness of a functional structure." },
      why: "Each division has its own functions, so marketing, finance or production may be repeated in every division, adding cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-08", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about matrix structures true or false?",
      rows: [
        "A matrix breaks Fayol's principle of unity of command",
        "A matrix removes the need for functional departments",
        "A matrix can improve coordination across functions",
        "Staff in a matrix may face conflicting demands"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "A matrix lays project lines over functional departments, which remain. Coordination across functions improves, but each person has two bosses, breaking unity of command and risking conflict.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-09", o: "b2a", type: "mc", marks: 1, diff: 2,
      stem: "A ________ organisation keeps its core activities in-house and outsources the non-core ones.\nWhich word correctly completes this sentence?",
      options: ["hollow", "modular", "virtual"],
      answer: 0,
      wrong: { 1: "A modular organisation has the parts of its product made by different suppliers.", 2: "A virtual organisation is a network of separate firms or people linked by IT." },
      why: "A hollow organisation concentrates on its core competences and buys in non-core activities such as cleaning, payroll or IT support.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-10", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Kestrel Bikes designs its bicycles but makes none of the parts. Frames, wheels and gears each come from a different specialist maker, and Kestrel puts them together. Which form of boundaryless organisation is this closest to?",
      options: ["Virtual", "Hollow", "Matrix", "Modular"],
      answer: 3,
      wrong: { 0: "A virtual organisation is a network that appears to be one firm; Kestrel is a firm buying parts.", 1: "Hollow refers to outsourcing non-core activities, not the parts of the product.", 2: "A matrix is an internal structure with two lines of authority, not a boundaryless form." },
      why: "In a modular organisation different suppliers make separate parts (modules) of the product, which the firm then combines.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-11", o: "b2a", type: "mc", marks: 1, diff: 2,
      stem: "Tessaly Travel has no offices. Its freelance agents work from home and partner firms handle bookings and payments, all linked by one online system. To customers it looks like a single company. Tessaly is a ________ organisation.\nWhich word correctly completes this sentence?",
      options: ["hollow", "functional", "virtual"],
      answer: 2,
      wrong: { 0: "A hollow firm keeps a core of its own and outsources the rest; Tessaly is a network of separate parties.", 1: "A functional structure groups a firm's own staff by specialism." },
      why: "A virtual organisation is a network of independent people and firms linked by IT that presents itself to customers as one business.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-12", o: "b2a", type: "mc", marks: 1, diff: 2,
      stem: "According to Mintzberg, the ________ is the part of an organisation whose people do its basic work of making products or serving customers.\nWhich words correctly complete this sentence?",
      options: ["middle line", "technostructure", "operating core"],
      answer: 2,
      wrong: { 0: "The middle line is the managers linking the strategic apex to the operating core.", 1: "The technostructure is the analysts who standardise work, such as planners." },
      why: "Mintzberg's operating core is the people who do the work the organisation exists for: production workers in a factory, teachers in a school.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-13", o: "b2a", type: "match", marks: 2, diff: 3,
      stem: "According to Mintzberg, which part of an organisation is each of the following?",
      rows: [
        "The board and chief executive",
        "Planners and work-study analysts who standardise work",
        "The legal department and the staff canteen",
        "Regional managers between the top and the front line"
      ],
      cols: ["Strategic apex", "Middle line", "Technostructure", "Support staff"],
      answer: [0, 2, 3, 1],
      why: "Top managers form the strategic apex; analysts who design standards form the technostructure; services outside the main workflow are support staff; managers linking apex and operating core are the middle line.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-14", o: "b2a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are typical weaknesses of an entrepreneurial structure?",
      options: [
        "The owner can be overloaded as the firm grows",
        "Decisions are slowed by many committees",
        "The firm is at risk if the owner leaves"
      ],
      answer: [0, 2],
      wrong: { 1: "Decisions are fast because one person takes them; committees are a feature of larger structures." },
      why: "With all decisions resting on the owner-manager, growth brings overload, and the firm depends on that one person staying.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-15", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) A functional structure suits a firm with many unrelated products sold in many countries.\n(2) In a divisional structure, each division is often treated as a profit centre.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is true, so the answer is the reverse.", 2: "Statement 1 is false: many products and countries are hard to coordinate through functions alone.", 3: "Statement 2 is true: divisions are commonly judged on their own profit." },
      why: "Many products or markets suit a divisional structure, where each division has its own functions and its managers are usually held responsible for its profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-16", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a form of boundaryless organisation?",
      options: ["Virtual organisation", "Hollow organisation", "Functional organisation", "Modular organisation"],
      answer: 2,
      wrong: { 0: "A virtual organisation is a network across firm boundaries, so it is boundaryless.", 1: "A hollow organisation outsources non-core work, so it is boundaryless.", 3: "A modular organisation buys parts of its product from others, so it is boundaryless." },
      why: "A functional structure groups the firm's own staff by specialism inside its own boundaries. Virtual, hollow and modular forms all rely on outside partners.",
      rev: ['solve', 'fact']
    },

    // b2b: ownership, direction, span of control, scalar chain, tall and flat, outsourcing, offshoring, shared services
    {
      id: "b2b-01", o: "b2b", type: "mc", marks: 1, diff: 1,
      stem: "Span of control is the number of ________ reporting directly to one manager.\nWhich words correctly complete this sentence?",
      options: ["subordinates", "levels of management", "departments"],
      answer: 0,
      wrong: { 1: "The number of levels describes the scalar chain or the height of the structure.", 2: "Span of control counts people, not departments." },
      why: "Span of control is the number of people who report directly to a manager. Wide spans give flatter structures; narrow spans give taller ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-02", o: "b2b", type: "mc", marks: 1, diff: 1,
      stem: "Narrow spans of control across an organisation tend to produce a ________ structure.\nWhich word correctly completes this sentence?",
      options: ["flat", "tall", "virtual"],
      answer: 1,
      wrong: { 0: "Flat structures have wide spans and few levels.", 2: "A virtual organisation is a network of separate parties; it is not caused by spans of control." },
      why: "If each manager supervises few people, more levels of management are needed to cover everyone, so the structure becomes tall.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-03", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would allow a manager a wider span of control?",
      options: [
        "Subordinates work at many distant sites",
        "Subordinates do routine, similar work",
        "The work changes often and needs close guidance",
        "Subordinates are skilled and experienced",
        "The manager has many other duties of their own"
      ],
      answer: [1, 3],
      wrong: { 0: "Distance makes supervision harder, so it narrows the span.", 2: "Complex, changing work needs more of the manager's time, so it narrows the span.", 4: "Other duties leave less time for each subordinate, so they narrow the span." },
      why: "A manager can supervise more people when their work is routine and similar and when they are skilled enough to need little guidance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-04", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about tall and flat structures true or false?",
      rows: [
        "Flat structures usually have wider spans of control than tall ones",
        "Tall structures tend to offer more steps for promotion",
        "Messages pass from top to bottom faster in a tall structure",
        "Delayering makes a structure taller"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Flat structures have few levels and wide spans. Tall structures have more levels, so more promotion steps, but messages pass through more people and slow down. Delayering removes levels, making a structure flatter.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-05", o: "b2b", type: "mc", marks: 1, diff: 1,
      stem: "The line of authority running from the top of an organisation to the bottom, through each level, is the ________.\nWhich words correctly complete this sentence?",
      options: ["unity of command", "span of control", "scalar chain"],
      answer: 2,
      wrong: { 0: "Unity of command is Fayol's principle that each person has one boss.", 1: "Span of control is the number of people reporting to one manager." },
      why: "Fayol's scalar chain is the chain of superiors from the highest authority to the lowest rank. Its length equals the number of levels.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-06", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which statement best describes the difference between direction and management?",
      options: [
        "Direction is done by shareholders; management by the board",
        "Direction covers financial matters; management covers the rest",
        "Direction sets aims and policy; management carries them out",
        "Direction is short term; management is long term"
      ],
      answer: 2,
      wrong: { 0: "Shareholders own the company; the board directs and managers manage.", 1: "Direction covers the whole organisation, not only finance.", 3: "This is the wrong way round: direction looks further ahead." },
      why: "Direction is the board's job of setting overall objectives, strategy and policy. Management is organising people and resources to achieve them day to day.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-07", o: "b2b", type: "mc", marks: 1, diff: 1,
      stem: "In a large listed company, ownership and management are usually ________.\nWhich word(s) correctly complete this sentence?",
      options: ["held by the employees", "in the same hands", "separated"],
      answer: 2,
      wrong: { 0: "Employees rarely own a listed company, and they do not run it as a group.", 1: "Owners managing is typical of small firms, not large listed companies." },
      why: "In a listed company many shareholders own the shares while appointed directors and managers run it, so ownership is separated from management.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-08", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Carrow Insurance moves its claims processing from its own office in Leeds to an office in Manila that it owns and staffs itself. This is best described as:",
      options: ["Outsourcing, not offshoring", "Both outsourcing and offshoring", "Offshoring, not outsourcing", "Delayering"],
      answer: 2,
      wrong: { 0: "The work moves abroad and Carrow still does it itself, so it is not outsourcing.", 1: "No outside firm is involved, so it is not outsourcing.", 3: "Delayering removes levels of management; it is not about where work is done." },
      why: "Offshoring moves work to another country; outsourcing passes it to an outside firm. Carrow keeps the work in-house but moves it abroad.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-09", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Match each arrangement to the term that describes it.",
      rows: [
        "A UK firm moves its call centre to its own subsidiary in Poland",
        "A UK firm contracts a company in India to run its payroll",
        "A UK firm hires a UK company to run its IT help desk"
      ],
      cols: ["Outsourcing only", "Offshoring only", "Offshore outsourcing"],
      answer: [1, 2, 0],
      why: "Outsourcing is about who does the work (an outside firm); offshoring is about where (another country). The Polish subsidiary is the firm's own unit abroad; the Indian company is both outside and abroad; the UK help desk firm is outside but local.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-10", o: "b2b", type: "mc", marks: 1, diff: 2,
      stem: "A group merges the accounts teams of its five divisions into one internal centre that serves them all. It has created ________.\nWhich words correctly complete this sentence?",
      options: ["an outsourced function", "shared services", "a matrix structure"],
      answer: 1,
      wrong: { 0: "The centre is staffed by the group itself, so nothing is outsourced.", 2: "A matrix gives staff two bosses; merging support teams does not." },
      why: "A shared service centre brings one support activity used by several units into a single internal unit, cutting duplication while keeping the work in-house.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-11", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are risks of outsourcing an activity?",
      options: [
        "Loss of control over the quality of the work",
        "Higher fixed costs from keeping in-house staff",
        "Less access to specialist expertise",
        "Becoming dependent on one supplier"
      ],
      answer: [0, 3],
      wrong: { 1: "Outsourcing usually reduces in-house staff and fixed costs.", 2: "Outsourcing usually gives more access to a specialist's expertise." },
      why: "Once an outside firm does the work, the organisation controls it only through the contract, and changing supplier can be hard and costly.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-12", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) A shared service centre keeps the activity within the organisation.\n(2) Offshoring always means using an outside supplier.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is true and statement 2 is false, so the answer is the reverse.", 2: "Statement 2 is false: a firm can offshore to its own unit abroad.", 3: "Statement 1 is true: shared services are run by the organisation itself." },
      why: "A shared service centre is an internal unit. Offshoring concerns location only: the work may go to the firm's own unit abroad or to a foreign supplier.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-13", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Nkechi manages 25 data-entry clerks who do the same routine task in one office. Tomasz manages four engineers who work on complex, changing projects at different client sites. Which statement is correct?",
      options: [
        "Nkechi's span is too wide because her staff share an office",
        "Tomasz's narrow span shows poor management",
        "Spans of control should be equal across the company",
        "Nkechi's wide span suits her team's routine work"
      ],
      answer: 3,
      wrong: { 0: "Working in one place makes supervision easier, which supports a wide span.", 1: "Complex work at scattered sites calls for a narrow span.", 2: "The right span depends on the work, the staff and the setting, so it varies." },
      why: "Routine, similar work in one place needs little supervision per person, so a wide span works. Complex, changing work at scattered sites needs a narrow span.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-14", o: "b2b", type: "mc", marks: 1, diff: 1,
      stem: "Removing levels of management to make an organisation flatter is called ________.\nWhich word correctly completes this sentence?",
      options: ["delayering", "delegation", "decentralisation"],
      answer: 0,
      wrong: { 1: "Delegation is one manager passing authority for a task to a subordinate.", 2: "Decentralisation passes decision-making down; it need not remove levels." },
      why: "Delayering cuts out levels in the hierarchy, widening spans of control and shortening the scalar chain.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-15", o: "b2b", type: "match", marks: 1, diff: 1,
      stem: "Are the following statements about levels of management true or false?",
      rows: ["A tall structure has many levels of management", "A flat structure gives each employee close supervision"],
      cols: ["True", "False"],
      answer: [0, 1],
      why: "Tall structures have many levels and narrow spans, which allows close supervision. Flat structures have wide spans, so each manager has less time for each employee.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-16", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely reason for a company to outsource its office cleaning?",
      options: [
        "To let managers focus on core activities",
        "To turn a fixed cost into a variable one",
        "To keep tight direct control of the work",
        "To benefit from a specialist's scale"
      ],
      answer: 2,
      wrong: { 0: "Freeing managers to focus on the core is a main reason to outsource.", 1: "Paying a contractor for work done can make costs more variable.", 3: "Specialist contractors often work more cheaply through scale." },
      why: "Outsourcing reduces direct control, since the work is managed through a contract. It is chosen for focus, flexibility, cost and expertise, not for tighter control.",
      rev: ['solve', 'fact']
    },

    // b2c: Anthony's levels
    {
      id: "b2c-01", o: "b2c", type: "mc", marks: 1, diff: 1,
      stem: "According to Anthony, ________ decisions concern the long-term direction of the whole organisation.\nWhich word correctly completes this sentence?",
      options: ["strategic", "tactical", "operational"],
      answer: 0,
      wrong: { 1: "Tactical decisions are about using resources efficiently to meet the strategy, over the medium term.", 2: "Operational decisions concern day-to-day tasks." },
      why: "Strategic decisions set long-term objectives for the whole organisation and are taken by senior management.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-02", o: "b2c", type: "match", marks: 2, diff: 2,
      stem: "According to Anthony, at which level is each of these decisions by a national retailer?",
      rows: [
        "Whether to start trading in China",
        "Setting next year's budget for the marketing department",
        "Planning this week's delivery routes",
        "Deciding how many staff each region should recruit this year"
      ],
      cols: ["Strategic", "Tactical", "Operational"],
      answer: [0, 1, 2, 1],
      why: "Entering a new country shapes the whole firm long term: strategic. Departmental budgets and recruitment plans allocate resources for the year: tactical. This week's routes are a short-term task: operational.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-03", o: "b2c", type: "mc", marks: 1, diff: 1,
      stem: "Who usually takes operational decisions?",
      options: ["The board of directors", "Middle managers", "Supervisors and junior managers"],
      answer: 2,
      wrong: { 0: "The board takes strategic decisions.", 1: "Middle managers take mainly tactical decisions." },
      why: "Operational decisions about day-to-day tasks are taken close to the work, by supervisors and junior managers.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-04", o: "b2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following describe information used for strategic decisions?",
      options: [
        "Much of it from external sources",
        "Highly detailed and precise",
        "Summarised and forward-looking",
        "Produced daily or in real time",
        "Mainly about past internal transactions"
      ],
      answer: [0, 2],
      wrong: { 1: "Detailed, precise information suits operational decisions.", 3: "Frequent, real-time information suits operational control.", 4: "Detailed records of past internal transactions suit operational and tactical work." },
      why: "Strategic decisions look ahead and across the whole environment, so they use summarised information, much of it about markets, rivals and the economy.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-05", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Lucia is a regional sales manager at Pemberton Paints. Each month she compares her region's sales with budget and moves sales staff between areas to meet the year's targets. According to Anthony, at which level is she mainly working?",
      options: ["Strategic", "Tactical", "Operational", "Corporate"],
      answer: 1,
      wrong: { 0: "She is not setting the firm's long-term direction.", 2: "She is not directing individual daily tasks; she is managing resources against budget.", 3: "Corporate is not one of Anthony's three levels." },
      why: "Anthony's tactical level, management control, is about making sure resources are used efficiently to meet strategic aims, for example by comparing results with budget.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-06", o: "b2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about Anthony's levels true or false?",
      rows: [
        "Tactical decisions put strategic plans into effect through resources",
        "Operational decisions are usually less structured than strategic ones",
        "Strategic decisions are usually taken less often than operational ones",
        "Operational information is mostly internal and detailed"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Tactical decisions allocate resources to deliver the strategy. Operational decisions are the most structured and frequent, using detailed internal data; strategic decisions are rare and unstructured.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-07", o: "b2c", type: "mc", marks: 1, diff: 2,
      stem: "In Anthony's own terms, the tactical level is called ________.\nWhich words correctly complete this sentence?",
      options: ["strategic planning", "management control", "operational control"],
      answer: 1,
      wrong: { 0: "Strategic planning is Anthony's name for the strategic level.", 2: "Operational control is Anthony's name for the operational level." },
      why: "Anthony named the levels strategic planning, management control and operational control. Management control is the tactical level.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-08", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Strategic decisions often rely on uncertain, external information.\n(2) Tactical decisions are usually taken by middle managers.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: middle managers handle management control.", 1: "Statement 1 is also true: strategic decisions look outward and ahead.", 3: "Both statements describe Anthony's levels correctly." },
      why: "Strategic decisions look to the future and the wider environment, so their information is external and uncertain. Middle managers take tactical decisions on how resources are used.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-09", o: "b2c", type: "mc", marks: 1, diff: 1,
      stem: "Reordering an item when its stock falls below a set level is a(n) ________ decision.\nWhich word correctly completes this sentence?",
      options: ["tactical", "strategic", "operational"],
      answer: 2,
      wrong: { 0: "Tactical decisions plan resources over the medium term, such as budgets.", 1: "Strategic decisions shape the whole organisation long term." },
      why: "Reordering at a set level is a routine, structured, short-term task that follows a rule, so it is operational.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-10", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a typical feature of operational decisions?",
      options: [
        "They are short term",
        "They follow set rules and procedures",
        "They use detailed internal data",
        "They affect the whole organisation for years"
      ],
      answer: 3,
      wrong: { 0: "Operational decisions are short term, so this is a feature.", 1: "Operational decisions are structured, so this is a feature.", 2: "Operational decisions use detailed internal data, so this is a feature." },
      why: "Decisions with a long-term effect on the whole organisation are strategic. Operational decisions are short term, structured and based on detailed internal data.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-11", o: "b2c", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are tactical decisions for a hotel chain?",
      options: [
        "Agreeing each region's marketing budget for the year",
        "Deciding to sell the chain to a rival group",
        "Sharing this year's training budget among hotels"
      ],
      answer: [0, 2],
      wrong: { 1: "Selling the whole chain changes its long-term future, so it is strategic." },
      why: "Setting annual budgets and sharing resources among units is management control: using resources efficiently to meet the strategy.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-12", o: "b2c", type: "mc", marks: 1, diff: 1,
      stem: "Information for strategic decisions is most likely to be ________.\nWhich word(s) correctly complete this sentence?",
      options: ["produced every hour", "summarised", "detailed by transaction"],
      answer: 1,
      wrong: { 0: "Hourly reports suit operational control.", 2: "Transaction-level detail suits operational decisions." },
      why: "Senior managers need a broad view of the whole organisation and its environment, so strategic information is summarised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-13", o: "b2c", type: "mc", marks: 2, diff: 1,
      stem: "Dev is a shift supervisor at Harbury Logistics. Which of these decisions is most likely to be his?",
      options: [
        "Whether to open a new depot in Wales",
        "How the annual budget is split between depots",
        "Whether to merge with a rival haulier",
        "Which drivers cover tonight's routes"
      ],
      answer: 3,
      wrong: { 0: "Opening a depot is a long-term, strategic decision for senior managers.", 1: "Splitting the annual budget is a tactical decision for middle managers.", 2: "A merger is a strategic decision for the board." },
      why: "Supervisors take operational decisions: short-term choices about specific tasks, such as who covers tonight's routes.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-14", o: "b2c", type: "match", marks: 1, diff: 1,
      stem: "According to Anthony, at which level is each decision?",
      rows: ["Closing the firm's whole overseas business", "Allocating overtime in the packing team today"],
      cols: ["Strategic", "Tactical", "Operational"],
      answer: [0, 2],
      why: "Closing a whole overseas business shapes the firm's long-term future: strategic. Today's overtime is a short-term task decision: operational.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-15", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "According to Anthony, which pairing of decision level and time span is correct?",
      options: ["Tactical: day to day", "Strategic: long term", "Operational: several years", "Strategic: this week"],
      answer: 1,
      wrong: { 0: "Tactical decisions cover the medium term, such as a year's budget.", 2: "Operational decisions are short term.", 3: "Strategic decisions look years ahead." },
      why: "Strategic decisions are long term, tactical decisions medium term and operational decisions short term or day to day.",
      rev: ['solve', 'fact']
    },

    // b2d: centralisation and decentralisation
    {
      id: "b2d-01", o: "b2d", type: "mc", marks: 1, diff: 1,
      stem: "In a ________ organisation, most decisions are taken by senior managers at head office.\nWhich word correctly completes this sentence?",
      options: ["decentralised", "delayered", "centralised"],
      answer: 2,
      wrong: { 0: "Decentralised organisations pass decisions down to lower levels or units.", 1: "Delayering removes levels; it does not say where decisions are taken." },
      why: "Centralisation keeps decision-making authority at the top of the organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-02", o: "b2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of decentralisation?",
      options: [
        "Greater consistency across all branches",
        "Faster decisions using local knowledge",
        "Economies of scale in central buying",
        "Tighter control by head office",
        "Develops junior managers for promotion"
      ],
      answer: [1, 4],
      wrong: { 0: "Consistency is an advantage of centralisation.", 2: "Central buying is an advantage of centralisation.", 3: "Decentralisation loosens head office control." },
      why: "Decision-makers close to the situation can act quickly on local knowledge, and taking real decisions trains junior managers for senior roles.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-03", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Orla, chief executive of Byrne Hardware, approves every price change in all 40 of its shops herself. Shop managers complain that rivals react to local offers days before they can. Which problem of centralisation does this show?",
      options: [
        "Lack of consistency between shops",
        "Slow response to local conditions",
        "Loss of control by head office",
        "Duplication of work across shops"
      ],
      answer: 1,
      wrong: { 0: "Central price setting increases consistency.", 2: "Head office has full control here; that is the cause, not the problem.", 3: "Duplication is a risk of decentralisation, not centralisation." },
      why: "When decisions wait for one person far from the shops, the firm cannot react quickly to local competition. Senior managers may also be overloaded.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-04", o: "b2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about where decisions are taken true or false?",
      rows: [
        "Centralisation can help keep one consistent brand across all outlets",
        "Decentralisation always reduces costs",
        "Decentralisation can motivate managers by giving them authority",
        "Centralisation means all staff work at head office"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Central decisions keep the brand consistent, and authority motivates local managers. Decentralisation can add cost through duplication. Centralisation is about where authority sits, not where staff work.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-05", o: "b2d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is a disadvantage of decentralisation?",
      options: [
        "Senior managers are overloaded with decisions",
        "Local managers may act against group goals",
        "Decisions ignore local knowledge"
      ],
      answer: 1,
      wrong: { 0: "Overload at the top is a disadvantage of centralisation.", 2: "Ignoring local knowledge is a risk of centralisation." },
      why: "Local managers with authority may favour their own unit over the group, so goal congruence suffers and head office has less control.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-06", o: "b2d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) When a manager delegates a task, the manager remains accountable for the result.\n(2) Decentralisation concerns where in the organisation decision-making authority sits.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: decentralisation is about the level at which decisions are taken.", 1: "Statement 1 is also true: authority can be delegated, accountability cannot.", 3: "Both statements are correct." },
      why: "Delegation passes authority for a task to a subordinate, but the manager still answers for it. Decentralisation describes how far authority is spread down the organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-07", o: "b2d", type: "mc", marks: 1, diff: 2,
      stem: "A firm facing a sudden crisis that needs quick, coordinated action across the business is most likely to ________ decision-making.\nWhich word correctly completes this sentence?",
      options: ["decentralise", "centralise", "outsource"],
      answer: 1,
      wrong: { 0: "Spreading decisions out makes a single, coordinated response harder.", 2: "Handing decisions to an outside firm would weaken control in a crisis." },
      why: "In a crisis a few senior people deciding for the whole organisation give a fast, consistent response, so decision-making tends to be centralised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-08", o: "b2d", type: "match", marks: 2, diff: 3,
      stem: "Does each factor point towards centralising or decentralising decisions?",
      rows: [
        "Branches serve very different local markets",
        "Local managers lack experience and training",
        "Local conditions change quickly and need fast local responses",
        "Strict consistency of product is essential to the brand"
      ],
      cols: ["Centralise", "Decentralise"],
      answer: [1, 0, 1, 0],
      why: "Different local markets and fast change call for quick decisions close to the action: decentralise. Weak local managers and a strict need for consistency favour keeping decisions at the centre.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-09", o: "b2d", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are advantages of centralisation?",
      options: [
        "Local managers gain practice in decision-making",
        "Decisions are consistent across the organisation",
        "Economies of scale, for example in buying"
      ],
      answer: [1, 2],
      wrong: { 0: "Developing local managers is an advantage of decentralisation." },
      why: "With decisions taken at the centre, policies are applied the same way everywhere and buying can be combined for larger discounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-10", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Haldane Hotels lets each hotel manager set prices, hire staff and choose suppliers. Head office sees only monthly profit reports. Which risk is Haldane most exposed to?",
      options: [
        "Senior managers overloaded with daily decisions",
        "Slow response to local customer needs",
        "Little motivation among hotel managers",
        "Managers putting their hotel ahead of the group"
      ],
      answer: 3,
      wrong: { 0: "Overload at the top is a risk of centralisation; Haldane's top managers decide little.", 1: "Local managers can respond quickly, so slow response is unlikely.", 2: "Authority usually motivates managers." },
      why: "With high decentralisation and little monitoring, hotel managers may chase their own hotel's results at the group's expense, a loss of goal congruence and control.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-11", o: "b2d", type: "mc", marks: 1, diff: 1,
      stem: "A business with one site, an owner-manager and five staff is most likely to be ________.\nWhich word correctly completes this sentence?",
      options: ["centralised", "decentralised", "divisionalised"],
      answer: 0,
      wrong: { 1: "With so few staff there is little need to pass decisions down.", 2: "A five-person firm has no divisions." },
      why: "In a small firm the owner can take decisions personally, so authority stays at the top. Pressure to decentralise grows with size and spread.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-12", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a reason for an organisation to decentralise?",
      options: [
        "It has grown too large for top managers to decide everything",
        "Its local markets differ greatly",
        "Head office wants strict, uniform control",
        "Senior managers want more time for strategy"
      ],
      answer: 2,
      wrong: { 0: "Growth that overloads the top is a reason to decentralise.", 1: "Different local markets favour local decisions.", 3: "Passing routine decisions down frees senior managers for strategy." },
      why: "Strict, uniform control is achieved by keeping decisions at the centre. Size, varied markets and the need to free senior managers are reasons to decentralise.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-13", o: "b2d", type: "match", marks: 1, diff: 1,
      stem: "Is each decision centralised or decentralised?",
      rows: ["Head office sets the price of every item in every store", "Each regional manager chooses local suppliers"],
      cols: ["Centralised", "Decentralised"],
      answer: [0, 1],
      why: "Prices set by head office keep authority at the top. Regional managers choosing suppliers shows authority passed down.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-14", o: "b2d", type: "mc", marks: 1, diff: 2,
      stem: "Decentralisation means spreading an organisation's staff across many locations. Is this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Decentralisation is about authority, not location: a firm with many sites can still be centralised." },
      why: "Decentralisation means passing decision-making authority down the organisation. Where staff work is a separate matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-15", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Femi runs the Lagos branch of Ostara Telecom. He may approve spending up to $5,000 but must send larger requests to head office in London. This is an example of:",
      options: [
        "Full centralisation of all decisions",
        "Outsourcing of decision-making",
        "Partial decentralisation within limits",
        "A matrix structure with two bosses"
      ],
      answer: 2,
      wrong: { 0: "Femi takes some decisions himself, so not all are centralised.", 1: "No outside firm makes the decisions.", 3: "Femi has one line of authority to head office, not two bosses." },
      why: "Most organisations mix the two: authority for smaller matters is passed down, while larger decisions stay at the centre.",
      rev: ['solve', 'fact']
    },

    // b2e: departments
    {
      id: "b2e-01", o: "b2e", type: "mc", marks: 1, diff: 1,
      stem: "The ________ function buys the materials, components and services a business needs.\nWhich word correctly completes this sentence?",
      options: ["production", "purchasing", "marketing"],
      answer: 1,
      wrong: { 0: "Production turns inputs into finished goods; it does not buy them.", 2: "Marketing deals with customers, not suppliers." },
      why: "Purchasing (procurement) obtains inputs at the right quality, quantity, price and time from suitable suppliers.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-02", o: "b2e", type: "match", marks: 2, diff: 1,
      stem: "Match each activity to the department that would normally carry it out.",
      rows: [
        "Turning raw materials into finished goods",
        "Developing new products and processes",
        "Raising funds and managing cash",
        "Repairing products after they have been sold"
      ],
      cols: ["Research and development", "Production", "Service operations", "Finance"],
      answer: [1, 0, 3, 2],
      why: "Production converts inputs to outputs; R&D creates new products and methods; finance raises and manages money; service operations support customers after sale, including repairs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-03", o: "b2e", type: "mc", marks: 1, diff: 2,
      stem: "Research aimed at making an existing manufacturing method cheaper or faster is ________ research.\nWhich word correctly completes this sentence?",
      options: ["process", "product", "pure"],
      answer: 0,
      wrong: { 1: "Product research creates new or improved products.", 2: "Pure research seeks knowledge with no set commercial aim." },
      why: "Process research looks for better ways of making products or delivering services, cutting cost or time.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-04", o: "b2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are typical aims of the purchasing function?",
      options: [
        "Setting the selling price of finished goods",
        "Designing new products for launch",
        "Buying inputs of the right quality",
        "Preparing the annual financial statements",
        "Securing reliable delivery at the right time"
      ],
      answer: [2, 4],
      wrong: { 0: "Selling prices are a marketing decision.", 1: "Designing products is the role of R&D.", 3: "Financial statements are prepared by finance." },
      why: "Purchasing aims to obtain inputs of the right quality and quantity, at the right price, delivered at the right time by reliable suppliers.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-05", o: "b2e", type: "mc", marks: 2, diff: 1,
      stem: "Ama's week at Fernvale Ceramics includes scheduling kiln time, checking the quality of finished pots and planning machine maintenance. In which department does she work?",
      options: ["Purchasing", "Administration", "Research and development", "Production"],
      answer: 3,
      wrong: { 0: "Purchasing buys inputs; Ama manages how they are made into goods.", 1: "Administration provides office support, not factory scheduling.", 2: "R&D develops new products and processes; Ama runs current output." },
      why: "Production plans schedules and capacity, controls the quality of output and maintains plant and machinery.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-06", o: "b2e", type: "mc", marks: 1, diff: 1,
      stem: "Installing, maintaining and repairing a product after it has been sold is the work of ________.\nWhich words correctly complete this sentence?",
      options: ["service operations", "production", "purchasing"],
      answer: 0,
      wrong: { 1: "Production makes the product before it is sold.", 2: "Purchasing buys inputs from suppliers." },
      why: "Service operations deliver after-sales service: installation, maintenance, repairs and customer support.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-07", o: "b2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about research and development true or false?",
      rows: [
        "Pure research seeks knowledge with no set commercial use",
        "Applied research aims to solve a particular practical problem",
        "Development turns research findings into products or processes",
        "Spending on R&D guarantees future profits"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Pure research builds knowledge; applied research targets a practical problem; development turns findings into usable products or methods. R&D is risky: many projects never earn a return.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-08", o: "b2e", type: "match", marks: 2, diff: 2,
      stem: "Match each activity to the part of the finance function that would carry it out.",
      rows: [
        "Managing cash, borrowing and currency risk",
        "Recording transactions and preparing published accounts",
        "Giving managers costs and budgets for decisions"
      ],
      cols: ["Financial accounting", "Management accounting", "Treasury"],
      answer: [2, 0, 1],
      why: "Treasury manages cash, funding and financial risk. Financial accounting records transactions and reports to outsiders. Management accounting gives managers information for planning, control and decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-09", o: "b2e", type: "mc", marks: 1, diff: 1,
      stem: "Keeping records, running office services and supporting other departments is mainly the role of ________.\nWhich word correctly completes this sentence?",
      options: ["marketing", "production", "administration"],
      answer: 2,
      wrong: { 0: "Marketing faces customers and the market.", 1: "Production makes the goods." },
      why: "Administration supports the whole organisation with records, office services and communication, and often HR, IT and legal work.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-10", o: "b2e", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are roles of the marketing department?",
      options: ["Researching what customers want", "Paying suppliers' invoices", "Promoting products to customers"],
      answer: [0, 2],
      wrong: { 1: "Paying suppliers is a finance task." },
      why: "Marketing identifies customer needs through research and communicates the firm's offer through promotion.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-11", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Purchasing must work closely with production so that materials arrive when needed.\n(2) R&D works best when it has no contact with marketing.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is true and statement 2 is false, so the answer is the reverse.", 2: "Statement 2 is false: R&D needs marketing's knowledge of customer needs.", 3: "Statement 1 is true: late materials stop production." },
      why: "Departments depend on each other. Production needs inputs on time from purchasing, and R&D needs marketing's research so new products meet real customer needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-12", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "An empty seat on today's train cannot be stored and sold tomorrow. Which feature of services does this illustrate?",
      options: ["Intangibility", "Inseparability", "Perishability", "Variability"],
      answer: 2,
      wrong: { 0: "Intangibility means a service cannot be touched or seen before purchase.", 1: "Inseparability means a service is produced and consumed at the same time.", 3: "Variability means quality differs from one occasion to the next." },
      why: "Services are perishable: capacity not used at the time is lost, so service operations must match capacity to demand.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-13", o: "b2e", type: "mc", marks: 1, diff: 1,
      stem: "Preparing cash flow forecasts is a task of the ________ function.\nWhich word correctly completes this sentence?",
      options: ["finance", "purchasing", "administration"],
      answer: 0,
      wrong: { 1: "Purchasing buys inputs; it supplies data on spending but does not prepare forecasts.", 2: "Administration keeps records and runs office services." },
      why: "Finance plans and manages the organisation's money, including forecasting cash flows so that funds are available when needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-14", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Which activity is the production department LEAST likely to be responsible for?",
      options: [
        "Planning production schedules",
        "Negotiating terms with new suppliers",
        "Controlling the quality of output",
        "Maintaining plant and machinery"
      ],
      answer: 1,
      wrong: { 0: "Scheduling is a core production task.", 2: "Quality control of output is a production task.", 3: "Maintenance of plant is a production task." },
      why: "Choosing suppliers and agreeing terms is the role of purchasing. Production plans, schedules, controls quality and maintains equipment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-15", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "At Juniper Spa, a massage is produced and consumed at the same moment, with the customer present throughout. Which feature of services does this show?",
      options: ["Perishability", "Inseparability", "Intangibility", "Variability"],
      answer: 1,
      wrong: { 0: "Perishability means unused capacity cannot be stored.", 2: "Intangibility means the service cannot be touched or examined in advance.", 3: "Variability means quality differs each time." },
      why: "Inseparability means the service cannot be separated from the person providing it: it is made and used at the same time.",
      rev: ['solve', 'fact']
    },

    // b2f: marketing
    {
      id: "b2f-01", o: "b2f", type: "mc", marks: 1, diff: 1,
      stem: "The marketing concept puts ________ at the centre of a business's decisions.\nWhich words correctly complete this sentence?",
      options: ["production efficiency", "customer needs", "sales volume"],
      answer: 1,
      wrong: { 0: "Production efficiency is the focus of a production orientation.", 2: "Sales volume is the focus of a sales orientation." },
      why: "The marketing concept starts from what customers want and builds the business around meeting those needs profitably.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-02", o: "b2f", type: "match", marks: 2, diff: 1,
      stem: "Match each decision to the element of the marketing mix it belongs to.",
      rows: [
        "Running a television advertising campaign",
        "Choosing which shops will stock the product",
        "Setting a low launch price to win market share",
        "Adding new colours and a longer warranty"
      ],
      cols: ["Product", "Price", "Place", "Promotion"],
      answer: [3, 2, 1, 0],
      why: "Advertising is promotion; channels and outlets are place; launch pricing is price; features and warranty are part of the product.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-03", o: "b2f", type: "mc", marks: 1, diff: 1,
      stem: "The three extra Ps of the services marketing mix are people, process and ________.\nWhich words correctly complete this sentence?",
      options: ["packaging", "positioning", "physical evidence"],
      answer: 2,
      wrong: { 0: "Packaging is part of the product.", 1: "Positioning is how the product is meant to be seen; it comes before the mix is set." },
      why: "Services add people, process and physical evidence to the four Ps, because services are intangible and delivered by staff.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-04", o: "b2f", type: "mc", marks: 2, diff: 2,
      stem: "Zephyr Audio launches new headphones at a high price aimed at keen early buyers, planning to cut the price later. This pricing approach is:",
      options: ["Market skimming", "Penetration pricing", "Cost-plus pricing", "Matching the market leader"],
      answer: 0,
      wrong: { 1: "Penetration pricing starts low to win market share.", 2: "Cost-plus adds a mark-up to cost, regardless of buyers' keenness.", 3: "Zephyr sets its own high price rather than following a rival." },
      why: "Skimming charges a high launch price to buyers willing to pay most, then lowers it to reach the wider market.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-05", o: "b2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are part of the promotion mix?",
      options: ["Choice of distribution channel", "Advertising", "Credit terms for buyers", "Public relations", "Product features"],
      answer: [1, 3],
      wrong: { 0: "Distribution channels belong to place.", 2: "Credit terms belong to price.", 4: "Features belong to product." },
      why: "The promotion mix is how a firm communicates with its market: advertising, sales promotion, personal selling and public relations.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-06", o: "b2f", type: "mc", marks: 2, diff: 2,
      stem: "How does a marketing plan relate to the organisation's strategic plan?",
      options: [
        "It replaces it once products are launched",
        "It comes first and sets corporate objectives",
        "It follows from it and serves its objectives",
        "It is drawn up without reference to it"
      ],
      answer: 2,
      wrong: { 0: "The strategic plan remains the framework for all functional plans.", 1: "Corporate objectives come from the strategic plan; marketing research informs them but does not set them.", 3: "A marketing plan cut off from strategy could work against the firm's aims." },
      why: "Corporate objectives in the strategic plan set the marketing objectives; the marketing strategy and mix are then designed to meet them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-07", o: "b2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about marketing true or false?",
      rows: [
        "Market research findings can feed into the strategic plan",
        "Marketing means the same as selling",
        "Segmentation divides a market into groups with similar needs",
        "The marketing mix is set before target segments are chosen"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Research informs strategy, so the link runs both ways. Selling is only one part of marketing. Segments are identified and targets chosen first; the mix is then built for them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-08", o: "b2f", type: "mc", marks: 1, diff: 1,
      stem: "Dividing a market into groups of customers with similar needs is called ________.\nWhich word correctly completes this sentence?",
      options: ["segmentation", "positioning", "targeting"],
      answer: 0,
      wrong: { 1: "Positioning sets how a product should be seen compared with rivals.", 2: "Targeting chooses which segments to serve, after segmentation." },
      why: "Segmentation splits a market into groups whose members share needs or features, so the firm can choose which to serve.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-09", o: "b2f", type: "mc", marks: 1, diff: 2,
      stem: "A firm that believes a good product will sell itself, without studying what customers want, has a ________ orientation.\nWhich word correctly completes this sentence?",
      options: ["marketing", "sales", "product"],
      answer: 2,
      wrong: { 0: "A marketing orientation starts from customer needs.", 1: "A sales orientation relies on hard selling of what is made." },
      why: "A product orientation focuses on the product's quality and features and assumes customers will buy it, without checking what they actually want.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-10", o: "b2f", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are among the extra Ps of the services marketing mix?",
      options: ["People", "Profit", "Process"],
      answer: [0, 2],
      wrong: { 1: "Profit is an aim, not an element of the marketing mix." },
      why: "The extended mix for services adds people, process and physical evidence to product, price, place and promotion.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-11", o: "b2f", type: "mc", marks: 2, diff: 1,
      stem: "Saffron Kitchen has sold its sauces only through its own website. It now agrees a deal for 300 supermarkets to stock them, at the same price. Which element of the marketing mix has changed?",
      options: ["Product", "Price", "Place", "Promotion"],
      answer: 2,
      wrong: { 0: "The sauces themselves are unchanged.", 1: "The price is unchanged.", 3: "No change in advertising or other communication is described." },
      why: "Place covers the channels through which customers can buy. Adding supermarkets to the website is a change of distribution channel.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-12", o: "b2f", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Marketing objectives should support the organisation's corporate objectives.\n(2) The marketing mix includes factors outside the firm's control, such as rivals' prices.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is true and statement 2 is false, so the answer is the reverse.", 2: "Statement 2 is false: the mix is only what the firm controls.", 3: "Statement 1 is true: marketing objectives come from corporate objectives." },
      why: "The marketing plan serves the strategic plan, so its objectives follow corporate ones. The mix is the set of controllable tools; rivals' prices belong to the environment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-13", o: "b2f", type: "mc", marks: 2, diff: 2,
      stem: "What is the main aim of penetration pricing?",
      options: [
        "To earn high margins from early buyers",
        "To add a fixed mark-up to cost",
        "To match the market leader's price",
        "To win market share fast with a low price"
      ],
      answer: 3,
      wrong: { 0: "High margins from early buyers describe skimming.", 1: "Adding a mark-up to cost describes cost-plus pricing.", 2: "Matching a leader is following the market, not penetration." },
      why: "Penetration pricing sets a low price at launch to attract many buyers quickly and build market share, often before rivals respond.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-14", o: "b2f", type: "mc", marks: 1, diff: 1,
      stem: "Marketing applies only to businesses that seek a profit. Is this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Charities, public bodies and clubs also market to donors, users and members." },
      why: "Any organisation with users to serve can apply marketing: it identifies their needs and meets them in line with its own aims.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-15", o: "b2f", type: "mc", marks: 2, diff: 2,
      stem: "Lowther Dental redecorates its waiting room, displays its staff's qualifications and gives patients printed appointment cards, so that they feel confident before treatment. Which element of the services marketing mix is it improving?",
      options: ["People", "Physical evidence", "Process", "Price"],
      answer: 1,
      wrong: { 0: "People concerns the staff who deliver the service and how they behave.", 2: "Process concerns how the service is delivered, such as booking steps.", 3: "Nothing about the price is described." },
      why: "Physical evidence is the tangible cues that help customers judge an intangible service: premises, displays and documents.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-16", o: "b2f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the four Ps of the basic marketing mix?",
      options: ["Product", "Promotion", "People", "Place"],
      answer: 2,
      wrong: { 0: "Product is one of the four Ps.", 1: "Promotion is one of the four Ps.", 3: "Place is one of the four Ps." },
      why: "The four Ps are product, price, place and promotion. People is one of the three extra Ps added for services.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-17", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Lumio Lighting started as a one-person business. It now employs 400 people and sells three separate ranges: street lighting to councils, stage lighting to theatres, and home lighting through retailers. Each range has its own general manager with her own production, sales and finance staff, and each is judged on the profit it earns. Head office sets overall strategy and decides how funds are shared out. Which structure does Lumio now have?",
      options: ["Entrepreneurial", "Functional", "Matrix", "Divisional"],
      answer: 3,
      wrong: { 0: "Decisions no longer rest with one owner-manager.", 1: "A functional structure groups staff by specialism across the whole firm; here each range has its own functions.", 2: "Nobody in the case reports to two managers." },
      why: "Lumio is split by product into semi-independent units, each with its own functions and run as a profit centre under head office: a divisional structure.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-18", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Orrick Audio designs high-end headphones at its small head office. A contract manufacturer in another country builds them, an outside logistics firm stores and delivers them, and a specialist agency runs the customer helpline. Orrick's 25 staff concentrate on design, the brand and managing these outside firms. Which form of organisation does Orrick show?",
      options: ["Matrix structure", "Hollow organisation", "Functional structure", "Entrepreneurial structure"],
      answer: 1,
      wrong: { 0: "Nobody at Orrick reports to two managers, as staff in a matrix do.", 2: "Most activities are not done in-house, so there are no functional departments for them.", 3: "Orrick's staff manage design, brand and suppliers; decisions do not all rest with one owner-manager." },
      why: "A hollow organisation keeps its core activities, here design and brand, and outsources the non-core ones such as manufacturing, logistics and customer service to outside firms.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-17", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Tessa manages the payments team at Harlow Building Society. Her clerks process standard transfers by set procedures, all have at least three years' experience, and they sit together in one office. Hal manages a team of engineers designing a new branch network; their tasks change weekly and they work across five sites. The society is reviewing its spans of control. Which statement is most appropriate?",
      options: ["Tessa's span should be narrower than Hal's", "Both should have the same, narrow span", "Both can have equally wide spans", "Tessa's span can be wider than Hal's"],
      answer: 3,
      wrong: { 0: "This reverses the factors: routine, skilled, co-located work allows a wider span.", 1: "Tessa's routine, skilled, co-located team needs little close supervision.", 2: "Hal's changing work and spread-out team need closer support, so his span should be narrower." },
      why: "Spans of control can be wider where work is routine, staff are skilled and close by, and narrower where work is complex or changing or staff are spread out. Tessa's team fits the first; Hal's the second.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-18", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Garnet Group owns four retail chains, each of which used to run its own support functions. To cut costs, the group is reorganising this support work, and Oskar, its finance director, describes three of the changes to the board. Match each change to the term that best describes it.",
      rows: ["The four chains' payroll teams are merged into one Garnet team that serves all four", "Garnet's own IT support team moves to a Garnet office in another country", "Cleaning at all stores is handed to a local contract cleaning firm"],
      cols: ["Outsourcing", "Offshoring", "Shared services"],
      answer: [2, 1, 0],
      why: "One internal centre serving several units is shared services. Moving work abroad within the group is offshoring (it is about where). Handing work to an outside firm is outsourcing (it is about who).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-16", o: "b2c", type: "match", marks: 2, diff: 2,
      stem: "Delphine is general manager of Stoneleigh Garden Centres, a family-owned business with six centres. She sits on the board and also helps out in the centres when they are busy, so in one week she is involved in four decisions. Match each decision to Anthony's level of planning and control.",
      rows: ["Whether to open garden centres in a neighbouring country over the next five years", "Which staff work the Saturday shift at the Ashby centre", "How next year's marketing budget is split between campaigns", "When to reorder bags of compost that are running low"],
      cols: ["Strategic", "Tactical", "Operational"],
      answer: [0, 2, 1, 2],
      why: "Long-term direction for the whole business is strategic. Allocating resources within a department's budget for the year is tactical (management control). Day-to-day tasks such as rotas and reordering stock are operational.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-16", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Brindle Hotels owns 30 hotels in eight countries. Every decision on room prices, menus and local advertising is taken at head office. Hotel managers complain that prices ignore local events, and head office can take two weeks to answer a request. Two experienced managers have left for rivals that give managers more say. Lorna, the chair, asks the board to review the structure. Which change is most likely to deal with these problems?",
      options: ["Take more decisions at head office for consistency", "Remove the hotel manager posts entirely", "Add regional managers who refer decisions upward", "Pass local decisions down to hotel managers"],
      answer: 3,
      wrong: { 0: "Centralising further would make decisions slower and less local.", 1: "Removing managers leaves no one on site to use local knowledge.", 2: "Another level that refers decisions upward slows them further." },
      why: "Decentralisation gives faster decisions based on local knowledge and motivates and develops managers: it answers each problem in the case, which all come from over-centralisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-17", o: "b2d", type: "mr", marks: 2, diff: 3,
      stem: "Calder Builders' Merchants gave each of its 12 branch managers authority to set prices, choose suppliers and hire staff. A year later Sami, the finance director, finds that branches buy the same timber from different suppliers at different prices, and that two neighbouring branches have cut prices to win customers from each other. Which TWO problems of decentralisation does this show?",
      options: ["Lost economies of scale from central buying", "Senior managers overloaded with decisions", "Branch managers putting their branch before the group", "Slow decisions taken far from local facts", "Junior managers with no chance to develop"],
      answer: [0, 2],
      wrong: { 1: "Overload at the top is a problem of centralisation.", 3: "Slow, remote decisions are a problem of centralisation.", 4: "Decentralisation develops junior managers; it does not hold them back." },
      why: "Each branch buying separately loses the bulk-buying savings central buying gives, and branches competing against each other show poor goal congruence: managers favour their unit over the group.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-16", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "At Halberd Pharma, a team led by Dr Imani Osei has found a way to cut the time needed to coat each batch of tablets from six hours to two, using the same ingredients and equipment. The tablets that patients receive are unchanged. The company plans to use the method in all its factories next year. Which kind of research and development is this?",
      options: ["Pure research", "Product research", "Market research", "Process research"],
      answer: 3,
      wrong: { 0: "Pure research has no set commercial aim; this work solves a practical production problem.", 1: "The tablets are unchanged, so no new product has been created.", 2: "Market research studies customers and markets; it is a marketing task." },
      why: "Process research improves how goods are made; product research creates new or better goods. Halberd has found a faster way of making the same tablets.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-17", o: "b2f", type: "mc", marks: 2, diff: 3,
      stem: "Novaro is about to launch a robot vacuum cleaner with features no rival offers. Its patents should delay copies for about 18 months, and research shows a group of technology enthusiasts who will pay a great deal to be among the first owners. Novaro can make only a limited number of machines in the first year. Ruby, the marketing director, must choose a launch price. Which pricing approach best suits these conditions?",
      options: ["Penetration pricing", "Cost-plus pricing", "Price skimming", "Matching rivals' prices"],
      answer: 2,
      wrong: { 0: "A low price to win a large share suits price-sensitive buyers and ample capacity, neither of which Novaro has.", 1: "Cost-plus ignores how much the early buyers are willing to pay.", 3: "No rival offers a comparable machine to match." },
      why: "Skimming sets a high launch price for keen early buyers while the product is new and protected, then lowers it as rivals arrive. Limited capacity and buyers willing to pay a premium suit it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-17", o: "b2c", type: "match", marks: 2, diff: 1,
      stem: "According to Anthony, are the following statements about levels of decision true or false?",
      rows: [
        "Strategic decisions are mostly taken by senior managers and cover the long term",
        "Tactical decisions are about how resources are used to carry out the strategy",
        "Operational decisions are about the day-to-day running of tasks"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0],
      why: "All three are true. Anthony's hierarchy runs from strategic (senior, long term, whole organisation) through tactical (middle managers, using resources to meet strategy) to operational (front-line, day-to-day tasks).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-18", o: "b2d", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following an advantage of centralisation?",
      rows: [
        "Decisions are taken close to customers, so they can be made more quickly",
        "Junior managers gain experience by taking decisions themselves",
        "Local managers can adapt decisions to local conditions"
      ],
      cols: ["Yes", "No"],
      answer: [1, 1, 1],
      why: "None is an advantage of centralisation; all three are advantages of decentralisation, where authority is pushed down to managers close to the work. Centralisation instead gives consistency, control and a view of the whole organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-19", o: "b2a", type: "mr", marks: 2, diff: 2,
      stem: "Corvina Engineering organises its staff into departments for design, production, sales and finance. For each new contract it forms a project team drawn from several departments, and each team member reports both to the project manager and to their own department head. Which TWO of the following are disadvantages of the structure Corvina uses for its contracts?",
      options: [
        "Staff may be unsure whose instructions to follow when their two managers disagree",
        "Expertise from different departments cannot be combined on one project",
        "Project managers and department heads may compete for the same staff's time",
        "Departments lose all contact with the contracts their staff work on"
      ],
      answer: [0, 2],
      wrong: { 1: "Combining expertise from several functions is the main advantage of a matrix structure, not a drawback.", 3: "Staff keep reporting to their department head, so the department keeps contact with the work." },
      why: "Corvina uses a matrix structure: dual reporting lines. Its drawbacks are confusion over whose instructions come first and conflict between project and functional managers over resources.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b2-01", area: "b", o: ["b2a", "b2b", "b2d"],
      scenario: "Glenholm Foods plc began as a single bakery run by its founder, Ian Glen, who took every decision himself. It now has three divisions, Bakery, Dairy and Frozen, each with its own production, sales and marketing staff and a managing director judged on the division's profit. Head office sets group strategy and must approve any spending above $1m. Last year Glenholm merged the payroll and accounts teams of the three divisions into one finance centre at head office, which serves them all. It has also signed a contract with Lumen Ltd, a company based in India, to run its customer helpline.",
      items: [
        {
          id: "mtq-b2-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each feature of Glenholm to the term that best describes it.",
          rows: [
            "How Glenholm was run when it was one bakery",
            "The single finance centre serving all three divisions",
            "The helpline run by Lumen Ltd in India",
            "Splitting the business into Bakery, Dairy and Frozen"
          ],
          cols: ["Entrepreneurial structure", "Product divisional structure", "Shared services", "Offshore outsourcing"],
          answer: [0, 2, 3, 1],
          why: "The founder took every decision: entrepreneurial. The internal centre serving all divisions is shared services. An outside firm abroad runs the helpline: offshore outsourcing. Divisions by product line form a product divisional structure.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-2", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO of the following statements about Glenholm are correct?",
          options: [
            "Glenholm is partly decentralised, with large spending kept at head office",
            "The finance centre is an example of outsourcing",
            "Separate sales teams in each division risk duplicated work",
            "Glenholm now has a matrix structure",
            "Using Lumen Ltd is offshoring but not outsourcing",
            "The founder's original structure would suit Glenholm today"
          ],
          answer: [0, 2],
          wrong: { 1: "The centre is run by Glenholm itself, so it is shared services, not outsourcing.", 3: "Staff report through their division; nothing suggests two bosses.", 4: "Lumen Ltd is an outside firm, so this is outsourcing as well as offshoring.", 5: "One person cannot run three divisions; the entrepreneurial structure suits small firms." },
          why: "Divisions decide most matters while head office keeps strategy and large spending: partial decentralisation. Each division having its own functions is the typical duplication cost of a divisional structure.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b2-02", area: "b", o: ["b2c", "b2e"],
      scenario: "At this month's management meeting of Corrie Cycles Ltd, a maker of electric bikes, the following were discussed:\n(1) the board's proposal to start selling in Germany from next year;\n(2) the marketing manager's plan for splitting next year's advertising budget between online and print;\n(3) the warehouse supervisor's staff rota for next week;\n(4) the production manager's budget for overtime in the coming quarter;\n(5) a lighter battery being tested in the laboratory;\n(6) a new contract to buy frames from a cheaper supplier;\n(7) a survey asking riders which features they want;\n(8) a bank loan to fund the German launch.",
      items: [
        {
          id: "mtq-b2-02-1", type: "match", marks: 2, diff: 2,
          stem: "According to Anthony, at which level is each of these decisions?",
          rows: [
            "Starting to sell in Germany",
            "Splitting next year's advertising budget",
            "Next week's warehouse rota",
            "The overtime budget for the coming quarter"
          ],
          cols: ["Strategic", "Tactical", "Operational"],
          answer: [0, 1, 2, 1],
          why: "Entering a new country sets the firm's long-term direction: strategic. Budgets that allocate resources over months are management control: tactical. Next week's rota is a short-term task: operational.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-02-2", type: "match", marks: 2, diff: 1,
          stem: "Which department would normally lead each of these activities?",
          rows: [
            "Testing the lighter battery",
            "The new frame supply contract",
            "The rider survey",
            "Arranging the bank loan"
          ],
          cols: ["Marketing", "Finance", "Research and development", "Purchasing"],
          answer: [2, 3, 0, 1],
          why: "R&D tests new products; purchasing selects suppliers and agrees contracts; marketing researches customer needs; finance raises funds.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
