// ACCA BT part D3: Teams. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).d3 = {
  lessons: {
    d3a: {
      cap: "Group or team?",
      tldr: "Every team is a group, but a team shares one purpose, pools complementary skills and holds itself jointly accountable for results.",
      icon: "people",
      points: [
        { h: "What a group is", t: "A **group** is a number of people who interact, see themselves as belonging together and share some aims or norms. People who merely sit in the same office are not yet a group.", e: "Picture 20 strangers waiting at a bus stop. They stand in one place, but they do not talk, do not feel they belong together and do not share any aim. They are not a group.\nNow picture five neighbours who meet every week to run a community garden. They talk to each other, think of themselves as \"the garden club\" and share aims and habits. They are a **group**.\nSo a group needs people who **interact**, see themselves as **belonging together** and share some aims or **norms** (unwritten rules). People who just sit in the same office are not yet a group." },
        { h: "What makes a team", t: "A **team** is a group whose members are committed to a **common purpose** and shared **performance goals**, bring **complementary skills** and hold themselves **mutually accountable** for one joint result.", e: "Think of a surgical team in an operating theatre. The surgeon, the anaesthetist (the doctor who puts the patient to sleep) and the nurses all share one **common purpose**: a successful operation. They have shared **performance goals**, and each brings **complementary skills**, meaning different skills that fit together.\nIf the operation goes wrong, they do not blame one person; they all answer for it together. That is being **mutually accountable**.\nA **team** is a group with these features: one joint result that all members are committed to and responsible for." },
        { h: "Not every group is a team", t: "Sales representatives with separate territories and personal targets form a group but not a team: each is judged alone and the output is individual, not shared.", e: "A company has ten sales representatives, each covering a different city and each with their own sales target. They meet monthly, know each other and share news, so they are a group.\nBut each one is judged alone on their own sales. If the Lisbon representative sells a lot and the Lyon one sells little, only the Lyon one has a problem. Their output is individual, not shared.\nSo they are a group, but not a team. A team needs one joint result that all members are responsible for." },
        { h: "Formal and informal", t: "**Formal groups** are set up by the organisation to do a task (a department, a project team, a committee). **Informal groups** form on their own from friendship or shared interests and can help or hinder the formal aims.", e: "A school sets up a maths department and an exam committee. These are **formal groups**: created by the organisation to do a task.\nSome teachers from different departments also meet for coffee each morning and go hiking at weekends. No one planned this; it grew from friendship and shared interests. That is an **informal group**.\nInformal groups can help the organisation, for example by spreading good ideas quickly. But they can also get in the way, for example if they agree to resist a new timetable." },
        { h: "What teams are for", t: "Pooling **skills and knowledge**, **solving problems** and generating ideas, **coordinating** work across departments, sharing a heavy **workload**, and raising **commitment and motivation** through involvement.", e: "A furniture company wants to launch a new chair. Why use a team rather than separate people?\nA team **pools skills and knowledge**: design, cost and sales experts work together. It is good at **solving problems** and producing ideas. It **coordinates** work across departments, so production and marketing move in step. It **shares a heavy workload**. And people who are involved in a project care more about it, so a team raises **commitment and motivation**.\nThese are the main purposes teams serve." },
        { h: "Multi-disciplinary teams", t: "Members come from **different functions or specialisms** (production, marketing, finance). The team gains breadth of view and coordinates work that crosses departmental lines.", e: "A hospital sets up a team to cut waiting times. It includes a doctor, a nurse, a receptionist and someone from finance. Each comes from a **different function or specialism**: a different area of work.\nThis is a **multi-disciplinary team**. The doctor sees medical issues, the receptionist sees booking problems and the finance person sees costs. Together they get a wider view than any one of them alone.\nIt also helps coordinate work that crosses department lines, because each department has someone in the team." },
        { h: "Multi-skilled teams", t: "Each member has **several skills**, so tasks can be **moved between members** as demand changes, covering absence and peaks without waiting for a specialist.", e: "In a small café, every worker can make coffee, serve food, wash up and use the till. If the lunch queue gets long, two people move to the counter. If the washer-up is ill, someone else covers.\nThat is a **multi-skilled team**: each member has **several skills**, so tasks can be **moved between members** as demand changes.\nThe café does not need to wait for one specialist to arrive. It can cover absence and busy peaks with the people already there." },
        { h: "Drawbacks", t: "Teams can be **slow to decide**, suffer **conflict**, let some members coast, or fall into **groupthink**, where the wish to agree stifles doubts. They suit tasks that need joint effort, not every task.", e: "Teams are not always the answer. A team of six choosing a new logo may spend weeks in meetings: they are **slow to decide**. Members may argue (**conflict**). One or two may let the others do the work and still share the credit.\nA close team may also fall into **groupthink**: wanting to agree so much that nobody voices doubts, and a poor decision goes ahead.\nSo teams suit tasks that really need joint effort, such as a complex project, but not every task. Some work is done faster by one person." }
      ],
      visual: {
        kind: "compare", title: "Group and team compared",
        cols: ["Group", "Team"],
        rows: [
          { h: "Purpose", cells: ["Some shared aims or interests", "One common purpose and goals"] },
          { h: "Accountability", cells: ["Each member answers alone", "Members mutually accountable"] },
          { h: "Skills", cells: ["Whatever members happen to have", "Chosen to complement one another"] },
          { h: "Output", cells: ["Sum of individual efforts", "A joint result"] }
        ]
      },
      terms: [
        { t: "Group", d: "People who interact, share a sense of belonging and have some aims or norms in common." },
        { t: "Team", d: "A group committed to a shared purpose and goals, with complementary skills and mutual accountability for a joint result." },
        { t: "Formal group", d: "A group set up by the organisation to carry out a task, such as a department or a project team." },
        { t: "Informal group", d: "A group that forms by itself from friendship or shared interests, outside the official structure." },
        { t: "Multi-disciplinary team", d: "A team whose members come from different functions or specialisms." },
        { t: "Multi-skilled team", d: "A team whose members each have several skills, so work can move flexibly between them." },
        { t: "Groupthink", d: "A cohesive group's tendency to seek agreement so strongly that doubts and alternatives are not raised." }
      ],
      example: {
        scenario: "Thornbury Water has engineers, customer service staff and an accountant working separately on complaints about burst pipes. A manager brings them together, gives them one target (halve repair times) and reviews the result as theirs jointly.",
        steps: [
          "Before: a group of people in different departments, each with personal targets.",
          "After: one purpose, a shared performance goal and joint accountability, so a team.",
          "Members come from different specialisms, so it is a multi-disciplinary team.",
          "Gains: pooled knowledge and coordination across departments that no single function could manage."
        ],
        answer: "A shared goal and joint accountability turned a loose group into a team, and drawing on several functions makes it multi-disciplinary."
      },
      traps: [
        { wrong: "Any group of staff is a team.", right: "A team needs a common purpose, complementary skills and mutual accountability for a joint result." },
        { wrong: "Informal groups are set up by managers.", right: "Informal groups form by themselves; formal groups are set up by the organisation." },
        { wrong: "Multi-skilled and multi-disciplinary mean the same.", right: "Multi-disciplinary: members from different specialisms. Multi-skilled: each member can do several tasks." },
        { wrong: "Teams are always the best way to work.", right: "They can be slow and prone to conflict or groupthink; they suit tasks needing joint effort." },
        { wrong: "A team needs no leadership.", right: "Teams still need goals set, work coordinated and progress reviewed, by a leader or by the members." }
      ],
      check: {
        q: "Which feature turns a group into a team?",
        options: ["Members sharing a canteen", "Mutual accountability for a shared goal", "Members having the same job title"],
        answer: 1,
        why: "A team's members share a purpose and hold themselves jointly accountable for the result; working near one another or sharing a title does not do this."
      }
    },
    d3c: {
      cap: "Building the team",
      tldr: "A manager builds a team by choosing a balance of Belbin's nine roles and guiding it through Tuckman's stages from forming to performing.",
      icon: "layers",
      points: [
        { h: "The manager's part", t: "The manager **selects members** for a balance of skills and roles, **sets clear goals**, and **guides the team** through its stages of development, stepping in when conflict or drift sets in.", e: "A manager is asked to set up a team to organise a company conference. First she **selects members**, choosing a mix of skills and ways of working, not just friends or whoever is free. Then she **sets clear goals**: 300 guests, a budget of $40,000, a date in May.\nAnd she **guides the team** as it develops, from first meetings to working smoothly. When arguments break out or the team loses focus and starts to drift, she steps in.\nBuilding a team is an active job for the manager, not something that happens by itself." },
        { h: "Belbin: team roles", t: "**Belbin** found that teams work best when members cover a range of **team roles**: ways of behaving in a team. Each role has **strengths** and an **allowable weakness**, the price of the strength.", e: "Meredith Belbin, a British researcher, watched teams of managers play business games. He saw that the best teams were not those with the cleverest people. They were those whose members behaved in a good mix of ways.\nHe called these ways of behaving **team roles**. For example, one person naturally pushes the team on, while another checks every detail.\nEach role has **strengths**, and also an **allowable weakness**: a weakness that comes with the strength and is worth putting up with. A very creative person may forget details. That is the price of the creativity." },
        { h: "Action roles", t: "**Shaper**: drives the team, challenges, thrives on pressure. **Implementer**: turns ideas into practical plans, disciplined. **Completer finisher**: painstaking, finds errors, meets deadlines.", e: "Belbin's action roles get things done. Think of a team opening a new restaurant.\nThe **shaper** drives the team forward, challenges others and works well under pressure: \"We open on the 1st, no excuses!\" The **implementer** turns ideas into practical plans and follows them in a disciplined way: rotas, orders, checklists. The **completer finisher** is painstaking, meaning very careful. She checks every menu for spelling mistakes, finds errors others missed and makes sure deadlines are met.\nTogether these three make sure the work actually gets finished." },
        { h: "People roles", t: "**Coordinator**: mature, clarifies goals, delegates well. **Teamworker**: cooperative, diplomatic, averts friction. **Resource investigator**: outgoing, explores contacts and opportunities outside the team.", e: "Belbin's people roles look after relationships. In the restaurant team:\nThe **coordinator** is mature and calm. He makes the goals clear, gets everyone's views and hands out tasks well; he often chairs meetings. The **teamworker** is cooperative and diplomatic, meaning tactful. She smooths over arguments and keeps the team friendly. The **resource investigator** is outgoing and loves talking to people outside the team. He finds suppliers, contacts and new opportunities, such as a local farm that will sell cheap vegetables.\nThese roles keep the team working together and connected to the outside world." },
        { h: "Thinking roles", t: "**Plant**: creative, unorthodox, solves hard problems but ignores details. **Monitor evaluator**: sober, strategic, judges options accurately. **Specialist**: single-minded, supplies rare knowledge.", e: "Belbin's thinking roles supply ideas and judgement. In the restaurant team:\nThe **plant** is creative and unorthodox, meaning unusual in her thinking. She invents a clever new menu idea, but may ignore practical details. The **monitor evaluator** is sober and strategic: he calmly weighs up each idea and judges accurately which will work. The **specialist** is single-minded and brings rare knowledge, such as an expert in wine or food safety law.\nThese roles make sure the team has good ideas and picks the right ones." },
        { h: "Balance, not job titles", t: "A **balanced team** covers all nine roles. One person may fill **more than one** role, and roles describe behaviour, **not job titles**. Too many of one role (say, shapers) causes clashes.", e: "Belbin listed nine roles. A **balanced team** covers all nine. That does not mean the team needs nine people: in a team of four, one person may fill **more than one** role.\nThe roles describe how people behave, **not their job titles**. An accountant might be the team's plant, full of creative ideas.\nBalance matters. Imagine a team of four shapers: all pushing hard, all wanting their own way. There would be constant clashes, and nobody would check the details or keep the peace." },
        { h: "Tuckman: five stages", t: "**Forming**, **storming**, **norming**, **performing**, then **adjourning** (added later with Jensen) when the task ends and the team breaks up. A team may **slip back** a stage when members or tasks change.", e: "Bruce Tuckman, a psychologist, described how a new team grows. Picture a group of students starting a project.\n**Forming**: they meet, are polite and unsure what to do. **Storming**: they argue about ideas and who is in charge. **Norming**: they agree on rules and ways of working. **Performing**: they work well together and get results. **Adjourning**: the project ends and the team breaks up. Tuckman added this stage later, with a colleague named Jensen.\nA team can **slip back** a stage. If a new member joins, the team may start storming again." },
        { h: "Leading each stage", t: "Forming: give direction. Storming: surface and settle conflict. Norming: agree ways of working. Performing: delegate and support. Adjourning: review, recognise the work and help members move on.", e: "A good leader acts differently at each of Tuckman's stages. Imagine a manager with a new project team.\nAt **forming**, people are unsure, so she gives clear direction. At **storming**, arguments start, so she brings conflicts into the open and settles them. At **norming**, she helps the team agree its ways of working. At **performing**, the team is capable, so she delegates (hands over tasks) and supports. At **adjourning**, she reviews what went well, thanks people for their work and helps them move on to new roles." }
      ],
      visual: {
        kind: "flow", title: "Tuckman's stages of team development",
        steps: [
          { h: "Forming", t: "Polite and unsure; members look to the leader" },
          { h: "Storming", t: "Conflict over aims, roles and leadership" },
          { h: "Norming", t: "Norms agreed; trust and cohesion grow" },
          { h: "Performing", t: "Energy goes into the task itself" },
          { h: "Adjourning", t: "Task done; the team breaks up" }
        ]
      },
      terms: [
        { t: "Plant", d: "Belbin's creative, unorthodox ideas person, who may ignore details and practicalities." },
        { t: "Resource investigator", d: "Belbin's outgoing networker, who explores outside contacts and opportunities but may lose interest once the early excitement fades." },
        { t: "Coordinator", d: "Belbin's mature chairperson, who clarifies goals, draws everyone in and delegates." },
        { t: "Shaper", d: "Belbin's dynamic driver, who challenges the team and keeps it moving under pressure, at the risk of offending people." },
        { t: "Monitor evaluator", d: "Belbin's sober, strategic judge, who weighs every option accurately but may lack drive." },
        { t: "Teamworker", d: "Belbin's cooperative, diplomatic member, who listens and averts friction but may be indecisive." },
        { t: "Implementer", d: "Belbin's disciplined organiser, who turns ideas into practical action but can be inflexible." },
        { t: "Completer finisher", d: "Belbin's painstaking member, who searches out errors and delivers on time but may worry and fail to delegate." },
        { t: "Specialist", d: "Belbin's single-minded expert, who supplies rare knowledge but contributes on a narrow front." }
      ],
      example: {
        scenario: "Fenwick Labs forms a six-person team to move its records to a new system. In week three, two members argue about who leads and what 'done' means. The project manager, Oluwaseun, notices nobody checks the detail of the data transfer.",
        steps: [
          "Arguing over leadership and aims shows the storming stage.",
          "Oluwaseun brings the dispute into the open and agrees roles and a definition of 'done', moving the team towards norming.",
          "No one checks detail: the team lacks a completer finisher.",
          "She adds a painstaking member, or asks someone who has that role as a secondary strength to take it on."
        ],
        answer: "Using Tuckman to read the team's stage and Belbin to spot a missing role, the manager steers the team towards performing."
      },
      traps: [
        { wrong: "Belbin's roles are job titles.", right: "They are ways of behaving in a team; one person can fill more than one." },
        { wrong: "The plant finds outside contacts.", right: "That is the resource investigator; the plant generates original ideas." },
        { wrong: "Norming comes before storming.", right: "The order is forming, storming, norming, performing, adjourning." },
        { wrong: "A performing team stays there for good.", right: "A change of members or task can send it back to an earlier stage." },
        { wrong: "A good team is full of shapers.", right: "Belbin stresses balance: too many of one role leads to clashes or gaps." },
        { wrong: "Belbin's roles are stages a team passes through.", right: "Stages are Tuckman's; Belbin's roles are ways of behaving that members show at the same time." }
      ],
      check: {
        q: "In Tuckman's model, which stage ends a team's life once its task is complete?",
        options: ["Performing", "Norming", "Adjourning"],
        answer: 2,
        why: "Adjourning is the final stage, added later, when the task is finished and the team breaks up."
      }
    },
    d3d: {
      cap: "Effective teams",
      tldr: "Effective teams show it in figures and in behaviour, and are built through identity, solidarity and commitment to shared objectives.",
      icon: "target",
      points: [
        { h: "Quantitative signs: effective", t: "Things that can be counted: **output and targets met**, **good quality** (few defects or errors), **low labour turnover**, **low absenteeism**, **few accidents**, **costs within budget**.", e: "How do you know a team is working well? Some signs can be counted, so they are called **quantitative**.\nPicture a packing team in a warehouse. It meets its daily **output** target. Its **quality** is good: few wrong orders. Few people leave the team, so **labour turnover** (the rate at which staff leave and must be replaced) is low. Few people are off sick or missing (**low absenteeism**). There are **few accidents**, and **costs stay within budget**.\nThese figures show an effective team." },
        { h: "Quantitative signs: ineffective", t: "**Missed targets**, **high labour turnover**, **high absenteeism**, frequent **errors or accidents**, **overspent budgets** and many **complaints**.", e: "Now picture a different packing team in the same warehouse. The figures tell a worrying story.\nIt **misses its targets** most weeks. Many staff leave and must be replaced, so **labour turnover** is high. Many are often absent (**high absenteeism**). Wrong orders and **accidents** happen often. It **overspends its budget** on overtime and replacements. And customers send many **complaints**.\nThese are **quantitative** signs of an ineffective team: problems that can be counted and measured." },
        { h: "Qualitative signs: effective", t: "Judged rather than counted: **commitment** to the team's goals, **high morale**, **open communication**, **trust**, members **sharing ideas** and handling **conflict constructively**.", e: "Some signs of a good team cannot be counted; they must be judged by watching and listening. These are **qualitative** signs.\nPicture a design team. Members are clearly **committed** to the team's goals. They are cheerful and keen: **high morale**. They speak openly and honestly (**open communication**) and **trust** each other. They **share ideas** freely, even half-formed ones. When they disagree, they talk it through calmly and reach a better answer: they handle **conflict constructively**.\nThese signs show an effective team." },
        { h: "Qualitative signs: ineffective", t: "**Low morale**, **rivalry** and **blame**, poor communication, **apathy**, members hiding problems and **disputes** that are never resolved.", e: "Now picture a different design team. Nobody is counting anything, but the mood is clear.\nPeople are unhappy (**low morale**). Members compete against each other (**rivalry**) and look for someone to **blame** when things go wrong. They rarely talk, and messages get lost. Many seem not to care (**apathy**). People hide problems rather than admit them, and arguments (**disputes**) drag on without being settled.\nThese **qualitative** signs, judged rather than counted, show an ineffective team." },
        { h: "Build team identity", t: "Give members a sense of **belonging**: a **team name** or logo, a **shared space**, its own rituals or ways of doing things.", e: "A company's new customer-support team works across three offices and hardly feels like a team. The manager wants to give them a sense of **belonging**: a feeling that they are part of something.\nShe lets them choose a **team name**, \"The Fixers\", and a logo for their emails. She gives them a **shared space** in the office, even if just a corner with their own board. They start their own habits, such as a quick Monday morning call and a weekly \"best fix\" award.\nThese steps build **team identity**." },
        { h: "Build team solidarity", t: "Encourage **loyalty and cohesion**: good working **relationships**, **social events**, dealing with **conflict openly** and keeping competition between members under control.", e: "In a sales team, members compete fiercely for the top spot, and some refuse to help each other. The manager wants more **solidarity**: loyalty and sticking together.\nShe builds good working **relationships**, pairing people up on tasks. She arranges **social events**, such as a team lunch. When arguments happen, she deals with them **openly** instead of letting them fester. And she keeps competition between members under control, so it motivates rather than divides.\nThese steps build **team solidarity** and **cohesion**: how strongly members stick together." },
        { h: "Build commitment to objectives", t: "Set **clear objectives**, **involve members** in setting them and give regular **feedback on results** against them, so members own the goals.", e: "A project team is told: \"Improve customer service.\" Nobody knows what that means, so nobody cares much.\nA better manager sets a **clear objective**: answer every email within 24 hours by June. She **involves members** in setting it, asking what is realistic. Then she gives regular **feedback on results**: each week, she shows how close they are.\nBecause members helped choose the goal and can see their progress, they feel it is their own. They **own the goals**, and their **commitment to objectives** grows." },
        { h: "Team-building activities", t: "Outdoor challenges, **problem-solving exercises**, away days and role play build trust and cooperation. But **too much cohesion** risks **groupthink**: the team stops challenging itself.", e: "A company takes its staff on an outdoor day. Teams must build a raft from barrels and rope and cross a lake. They must plan together, trust each other and solve problems. Other **team-building activities** include **problem-solving exercises**, away days (a day of meetings or activities away from the office) and role play, where people act out situations.\nThese build trust and cooperation. But there is a risk. If the team becomes too close (**too much cohesion**), members may stop challenging each other. That leads to **groupthink**: agreeing too easily and making poor decisions." }
      ],
      visual: {
        kind: "compare", title: "Signs of an effective or ineffective team",
        cols: ["Effective", "Ineffective"],
        rows: [
          { h: "Quantitative", cells: ["Targets met, low turnover and absence", "Targets missed, high turnover and absence"] },
          { h: "Qualitative", cells: ["Commitment, trust, open communication", "Low morale, blame, rivalry, apathy"] },
          { h: "Building it", cells: ["Identity, solidarity, shared objectives", "No shared goals, conflict left to fester"] }
        ]
      },
      terms: [
        { t: "Quantitative indicator", d: "A sign of team performance that can be measured or counted, such as labour turnover or output against target." },
        { t: "Qualitative indicator", d: "A sign of team performance that is judged rather than counted, such as morale or trust." },
        { t: "Team identity", d: "Members' sense of belonging to the team, built with a name, shared space or rituals." },
        { t: "Team solidarity", d: "Loyalty and cohesion among members, built through good relationships and handling conflict well." },
        { t: "Commitment to shared objectives", d: "Members owning the team's goals, built by clear targets, involvement in setting them and feedback." },
        { t: "Groupthink", d: "Loss of critical thinking in a very cohesive team, as members avoid disagreeing." }
      ],
      example: {
        scenario: "At Kestrel Print, a finishing team has lost five of its twelve staff this year and missed most delivery deadlines. In meetings members blame each other and say they do not know what the team is aiming for.",
        steps: [
          "Quantitative signs: high labour turnover and missed deadlines.",
          "Qualitative signs: blame and confusion over aims.",
          "Shared objectives: the supervisor agrees clear weekly targets with the team and posts results each Friday.",
          "Solidarity and identity: disputes are aired and settled in a weekly meeting; the team gets its own area and name."
        ],
        answer: "Reading both kinds of sign shows the team is ineffective; building shared objectives, solidarity and identity tackles the causes."
      },
      traps: [
        { wrong: "Morale is a quantitative sign.", right: "Morale is judged, so it is qualitative; turnover and absence are quantitative." },
        { wrong: "A name and logo build commitment to objectives.", right: "They build identity; objectives need clear goals, involvement and feedback." },
        { wrong: "The more cohesive, the better.", right: "Very high cohesion can lead to groupthink." },
        { wrong: "Conflict is always a sign of failure.", right: "Conflict handled openly and constructively can improve decisions." }
      ],
      check: {
        q: "Which of these is a quantitative sign that a team is working well?",
        options: ["Members say they enjoy meetings", "Low absenteeism", "A friendly atmosphere"],
        answer: 1,
        why: "Absenteeism can be counted, so it is a quantitative indicator; enjoyment and atmosphere are judged, so they are qualitative."
      }
    }
  },
  questions: [
    // d3a: groups and teams, what teams are for
    {
      id: "d3a-01", o: "d3a", type: "mc", marks: 1, diff: 1,
      stem: "A group whose members share one purpose and hold themselves jointly accountable for its results is best described as a ________.\nWhich word(s) correctly complete this sentence?",
      options: ["formal group", "team", "informal group"],
      answer: 1,
      wrong: { 0: "A formal group is set up by the organisation for a task; shared purpose and joint accountability are what make it a team.", 2: "Informal groups form by themselves around friendship or interests, not joint accountability for results." },
      why: "A team is a group with a common purpose and performance goals, complementary skills and mutual accountability for a joint result.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-02", o: "d3a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is an informal group?",
      options: ["A project board set up by the directors", "The accounts department", "Staff who play football together"],
      answer: 2,
      wrong: { 0: "The board was set up by the organisation, so it is formal.", 1: "A department is part of the official structure, so it is formal." },
      why: "Informal groups form by themselves from friendship or shared interests, outside the official structure.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-03", o: "d3a", type: "mc", marks: 1, diff: 1,
      stem: "Is the following statement true or false?\nEvery group of people at work is a team.",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Many groups lack a common purpose and joint accountability, so they are not teams." },
      why: "Every team is a group, but not every group is a team: a team also needs a shared purpose, complementary skills and mutual accountability.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-04", o: "d3a", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following mark out a team rather than a group?",
      options: ["Members are mutually accountable for results", "Members simply work in the same place", "Members' skills complement one another"],
      answer: [0, 2],
      wrong: { 1: "Sharing a workplace does not make people a team, or even necessarily a group." },
      why: "A team has a common purpose, complementary skills and mutual accountability for a joint result.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-05", o: "d3a", type: "mc", marks: 1, diff: 1,
      stem: "A team drawing members from production, marketing and finance to launch a product is a ________ team.\nWhich word(s) correctly complete this sentence?",
      options: ["multi-skilled", "virtual", "multi-disciplinary"],
      answer: 2,
      wrong: { 0: "Multi-skilled means each member can do several tasks; here the point is that members come from different functions.", 1: "A virtual team works mainly through technology across locations; nothing suggests that here." },
      why: "A multi-disciplinary team brings together people from different functions or specialisms, giving breadth of view and coordination across departments.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-06", o: "d3a", type: "mc", marks: 1, diff: 2,
      stem: "What is the main advantage of a multi-skilled team?",
      options: ["Members can switch tasks to cover gaps and peaks", "Each member brings the view of a different department", "Decisions can be taken without any discussion"],
      answer: 0,
      wrong: { 1: "That is the advantage of a multi-disciplinary team.", 2: "Multi-skilling is about flexible work, not decision-making without discussion." },
      why: "In a multi-skilled team each member has several skills, so work can be moved between members as demand changes or when someone is absent.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-07", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes a team, as distinct from a group?",
      options: [
        "People who meet often and enjoy one another's company at work",
        "People placed in one department by the organisation",
        "People who share a goal and answer jointly for the result",
        "People who are all supervised by the same manager"
      ],
      answer: 2,
      wrong: { 0: "This describes an informal group, which may have no shared work goal.", 1: "A department is a formal group, but its members may work and be judged separately.", 3: "Sharing a manager does not create a common purpose or joint accountability." },
      why: "What sets a team apart is a common purpose and performance goals, complementary skills and mutual accountability for a joint result.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-08", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Members of a team hold one another accountable for a shared result.\n(2) Informal groups are set up by management to carry out a task.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: groups set up by management for a task are formal; informal groups form by themselves.", 3: "Statement 1 is correct: mutual accountability is a defining feature of a team." },
      why: "Mutual accountability for a joint result marks a team. Formal groups are created by the organisation; informal groups arise from friendship or shared interests.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-09", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Priya, operations director at Ashgrove Insurance, sets up a team with members from claims, underwriting, information technology (IT) and legal to redesign the claims process. She sets one target for the team and will review its result jointly. What is the main reason for building the team this way?",
      options: [
        "To replace the managers of the four departments",
        "To cut the number of staff in each department",
        "To train each member in one narrow skill",
        "To pool varied expertise across the departments"
      ],
      answer: 3,
      wrong: { 0: "The team works across departments; it does not replace their managers.", 1: "Nothing suggests the aim is to reduce staff numbers.", 2: "The team draws on members' different specialisms rather than training each in a single skill." },
      why: "A multi-disciplinary team pools knowledge from several functions and coordinates work, such as a claims process, that crosses departmental lines.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-10", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT normally a purpose of using teams?",
      options: [
        "Generating and testing new ideas",
        "Coordinating work across functions",
        "Removing any need for leadership",
        "Sharing out a large, heavy workload"
      ],
      answer: 2,
      wrong: { 0: "Teams are often used for problem solving and ideas.", 1: "Cross-functional coordination is a key purpose of teams.", 3: "Teams let a large workload be shared among members." },
      why: "Teams are used to pool skills, solve problems, coordinate and share work and to raise commitment. They still need goals set and work coordinated, so leadership remains necessary.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-11", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are possible drawbacks of team working?",
      options: [
        "Specialist skills are always lost",
        "Decisions can take longer to reach",
        "Communication across functions must fall",
        "Members cannot be motivated by teams",
        "Groupthink may stifle doubts"
      ],
      answer: [1, 4],
      wrong: { 0: "Teams often combine specialist skills; nothing makes their loss certain.", 2: "Teams usually improve communication across functions.", 3: "Involvement in a team often raises motivation." },
      why: "Teams can be slow, because views must be heard and agreed, and a very cohesive team may fall into groupthink, suppressing doubts to keep agreement.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-12", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following describe a multi-skilled team?",
      options: [
        "Members come from different departments",
        "Each member can do several of the team's tasks",
        "Each member does one narrow task only",
        "It is always disbanded after one project",
        "Work can be moved between members as demand changes"
      ],
      answer: [1, 4],
      wrong: { 0: "That describes a multi-disciplinary team.", 2: "This is the opposite of multi-skilling.", 3: "Multi-skilled teams may be permanent; how long a team lasts is a separate question." },
      why: "In a multi-skilled team each member has a range of skills, so tasks can pass flexibly between members to cover absence and peaks.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-13", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about groups and teams true or false?",
      rows: [
        "Every team is also a group",
        "A team's output is the sum of separate individual efforts",
        "Informal groups can help or hinder an organisation's aims",
        "Teams are the best way to carry out any task"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A team is a special kind of group. Its output is a joint result, not a sum of individual efforts. Informal groups can support or resist formal aims. Teams suit tasks needing joint effort; they can be slow and conflict-prone.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-14", o: "d3a", type: "match", marks: 2, diff: 1,
      stem: "Match each of the following to the kind of group it is.",
      rows: [
        "A health and safety committee set up by the board",
        "Colleagues who share lifts to work",
        "The payroll section",
        "Staff who meet to play chess at lunchtime"
      ],
      cols: ["Formal group", "Informal group"],
      answer: [0, 1, 0, 1],
      why: "Formal groups are created by the organisation to do a task (committees, sections). Informal groups form by themselves from friendship or shared interests (lift sharing, a chess circle).",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-15", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the kind of team it describes.",
      rows: [
        "A nurse, a pharmacist and a physiotherapist plan patients' discharge together",
        "Each cell worker can set up, run and maintain every machine",
        "Engineers and marketers jointly design a new product",
        "Shop staff each cover the till, stockroom and deliveries as needed"
      ],
      cols: ["Multi-disciplinary", "Multi-skilled"],
      answer: [0, 1, 0, 1],
      why: "Multi-disciplinary teams combine members from different specialisms. Multi-skilled teams are made of members who can each do several of the team's tasks, so work moves flexibly between them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-16", o: "d3a", type: "mc", marks: 2, diff: 3,
      stem: "Leon manages five sales representatives at Harcourt Tiles. Each covers a separate region, has a personal sales target and is paid commission on his or her own sales. They rarely work together. How is this set of people best described?",
      options: [
        "A team, because they share a manager",
        "An informal group, because they rarely meet",
        "A team, because they work in one department",
        "A group, as they lack a joint goal"
      ],
      answer: 3,
      wrong: { 0: "Sharing a manager does not create a common purpose or joint accountability.", 1: "They were placed together by the organisation, so they are a formal group, not an informal one.", 2: "Being in one department makes them a formal group, not a team." },
      why: "With personal targets and individual commission, each rep is judged alone: there is no shared goal or mutual accountability, so they are a (formal) group rather than a team.",
      rev: ['solve', 'fact']
    },

    // d3c: Belbin's roles and Tuckman's stages
    {
      id: "d3c-01", o: "d3c", type: "mc", marks: 1, diff: 1,
      stem: "According to Tuckman, the stage in which members argue over aims, roles and leadership is ________.\nWhich word(s) correctly complete this sentence?",
      options: ["forming", "storming", "norming"],
      answer: 1,
      wrong: { 0: "Forming is the polite, uncertain start, when members look to the leader.", 2: "Norming follows storming, once members agree how they will work." },
      why: "In storming, members test one another and challenge the task, the roles and the leadership before settling down.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-02", o: "d3c", type: "mc", marks: 1, diff: 1,
      stem: "According to Belbin, the ________ is the creative, unorthodox source of new ideas in a team.\nWhich word(s) correctly complete this sentence?",
      options: ["resource investigator", "shaper", "plant"],
      answer: 2,
      wrong: { 0: "The resource investigator explores outside contacts and opportunities rather than generating original ideas.", 1: "The shaper drives the team forward and challenges it." },
      why: "Belbin's plant comes up with fresh, unusual ideas and cracks hard problems, but can overlook the practical details.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-03", o: "d3c", type: "mc", marks: 1, diff: 1,
      stem: "Which of Belbin's roles searches out errors and makes sure work is finished on time?",
      options: ["Completer finisher", "Implementer", "Monitor evaluator"],
      answer: 0,
      wrong: { 1: "The implementer turns ideas into practical plans and action.", 2: "The monitor evaluator weighs up options and judges them." },
      why: "The completer finisher checks for mistakes and gets work over the line on time, but may fret and keep tasks to himself.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-04", o: "d3c", type: "mc", marks: 1, diff: 2,
      stem: "Is the following statement true or false?\nIn Tuckman's model, a team that has reached performing may return to an earlier stage when its membership changes.",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "Development is not one-way: new members or a new task can send a team back to forming or storming." },
      why: "Tuckman's stages describe a typical path, but a change of members, leader or task can unsettle a team and take it back to an earlier stage.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-05", o: "d3c", type: "mc", marks: 1, diff: 1,
      stem: "In Tuckman's model, which stage comes straight after storming?",
      options: ["Performing", "Norming", "Forming"],
      answer: 1,
      wrong: { 0: "Performing follows norming.", 2: "Forming is the first stage, before storming." },
      why: "The order is forming, storming, norming, performing and adjourning. After conflict is settled, members agree norms: norming.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-06", o: "d3c", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of Belbin's roles are mainly concerned with people?",
      options: ["Implementer", "Coordinator", "Teamworker"],
      answer: [1, 2],
      wrong: { 0: "The implementer is an action role, turning ideas into practical work." },
      why: "Belbin's people roles are the coordinator, teamworker and resource investigator. The coordinator draws members in and delegates; the teamworker keeps relations smooth.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-07", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Hamid is a member of a project team at Brookfield Design. He constantly pushes the team to meet its targets, challenges ideas he thinks are weak and seems to thrive under pressure, though some colleagues feel he can be abrupt. According to Belbin, which role does Hamid show?",
      options: ["Coordinator", "Shaper", "Plant", "Completer finisher"],
      answer: 1,
      wrong: { 0: "The coordinator is calm, clarifies goals and delegates rather than driving and challenging.", 2: "The plant is the source of original ideas.", 3: "The completer finisher focuses on detail and deadlines, often anxiously, not on challenging others." },
      why: "Belbin's shaper drives the team towards its goal and pushes back against weak ideas; the cost is that he can upset people.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-08", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "A new team at Lantern Software met for the first time last week. Members are polite and cautious, are unsure what exactly the task involves and keep asking the team leader, Marta, what she wants them to do. According to Tuckman, which stage has the team reached?",
      options: ["Forming", "Storming", "Norming", "Performing"],
      answer: 0,
      wrong: { 1: "There is no open conflict yet.", 2: "Members have not yet agreed how they will work together.", 3: "The team is not yet focused on and effective at the task." },
      why: "Forming is the first stage: members get to know one another, are unsure of the task and rely on the leader for direction.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-09", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) In Tuckman's model, norming comes before storming.\n(2) Adjourning is the stage when a team breaks up after its task is complete.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is correct, so the answer is the reverse.", 2: "Statement 1 is false: the order is forming, storming, norming, performing.", 3: "Statement 2 is correct: adjourning is the final stage." },
      why: "Tuckman's stages run forming, storming, norming, performing, then adjourning, added later with Jensen, when the task ends and the team disbands.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-10", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Ravi rarely suggests ideas of his own, but he weighs every proposal coolly and his verdicts are usually right. Colleagues find him unexciting. According to Belbin, which role does Ravi show?",
      options: ["Specialist", "Coordinator", "Implementer", "Monitor evaluator"],
      answer: 3,
      wrong: { 0: "The specialist supplies rare expert knowledge on a narrow front.", 1: "The coordinator clarifies goals and delegates.", 2: "The implementer turns plans into practical action." },
      why: "Belbin's monitor evaluator is the team's cool-headed judge of ideas; the price is that he rarely fires others up.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-11", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "Gerda is choosing members for a new product team at Osprey Cycles. She has read Belbin's work on team roles. What should she aim for?",
      options: [
        "Members who all share one preferred role",
        "A mix of members covering all nine roles",
        "Mostly plants, to produce many ideas",
        "Only specialists, for technical depth"
      ],
      answer: 1,
      wrong: { 0: "A team of one role leaves gaps and may cause clashes.", 2: "Too many plants produce ideas that nobody tests or completes.", 3: "Specialists alone leave the action and people roles uncovered." },
      why: "Belbin argues that the most effective teams are balanced, covering all nine roles. One person may fill more than one role, so a small team can still be balanced.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-12", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following describe the storming stage in Tuckman's model?",
      options: [
        "Members are polite and cautious with one another",
        "Members disagree over goals and leadership",
        "The team agrees norms and works smoothly",
        "Members challenge how the work should be done",
        "The team disbands once the task is finished"
      ],
      answer: [1, 3],
      wrong: { 0: "Politeness and caution mark forming.", 2: "Agreeing norms marks norming.", 4: "Disbanding marks adjourning." },
      why: "In storming, members test the task, the roles and the leader: disagreement and challenge are normal and, handled well, lead on to norming.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-13", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "According to Belbin, match each behaviour to the team role it shows.",
      rows: [
        "Clarifies the team's goals and delegates tasks",
        "Comes up with original solutions to hard problems",
        "Weighs up the options and judges them accurately",
        "Finds outside contacts and new opportunities"
      ],
      cols: ["Plant", "Resource investigator", "Coordinator", "Monitor evaluator"],
      answer: [2, 0, 3, 1],
      why: "The coordinator clarifies goals and delegates; the plant generates original ideas; the monitor evaluator judges options; the resource investigator explores contacts and opportunities outside the team.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-14", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Using Belbin's action, people and thinking roles, which role does each of these team members' habits show?",
      rows: [
        "Turns agreed ideas into practical, organised plans",
        "Supplies rare technical knowledge to the team",
        "Listens, calms disputes and supports colleagues",
        "Drives the team on and challenges it under pressure"
      ],
      cols: ["Shaper", "Teamworker", "Implementer", "Specialist"],
      answer: [2, 3, 1, 0],
      why: "The implementer puts ideas into action; the specialist brings expert knowledge; the teamworker keeps relations smooth; the shaper pushes the team on.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-15", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "According to Tuckman, match each description to the stage of team development.",
      rows: [
        "Members agree how they will work and trust grows",
        "Members look to the leader and are unsure of the task",
        "Energy goes into the task and the team works flexibly",
        "Members clash over roles and who should lead"
      ],
      cols: ["Forming", "Storming", "Norming", "Performing"],
      answer: [2, 0, 3, 1],
      why: "Forming: uncertainty and reliance on the leader. Storming: conflict over roles and leadership. Norming: agreed norms and growing cohesion. Performing: energy focused on the task.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-16", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is LEAST likely to be part of a manager's role in building a team?",
      options: [
        "Selecting members for a good balance of skills and roles",
        "Setting clear goals for the team",
        "Helping the team to settle conflict in storming",
        "Keeping each member's results secret from others"
      ],
      answer: 3,
      wrong: { 0: "Choosing a balanced mix, as Belbin suggests, is central to team building.", 1: "Clear goals give the team a common purpose.", 2: "Guiding the team through its stages, including conflict, is part of the manager's role." },
      why: "Managers build teams by choosing a balanced membership, setting goals and guiding the team through Tuckman's stages. Open feedback on results supports a team; hiding results works against shared accountability.",
      rev: ['solve', 'fact']
    },

    // d3d: effective and ineffective teams, team building
    {
      id: "d3d-01", o: "d3d", type: "mc", marks: 1, diff: 1,
      stem: "Low labour turnover and output targets met on time are ________ signs of an effective team.\nWhich word(s) correctly complete this sentence?",
      options: ["qualitative", "quantitative", "informal"],
      answer: 1,
      wrong: { 0: "Qualitative signs are judged rather than counted, such as morale or trust.", 2: "Informal is not a way of classifying signs of team effectiveness." },
      why: "Labour turnover and output against target can be measured, so they are quantitative indicators of team effectiveness.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-02", o: "d3d", type: "mc", marks: 1, diff: 2,
      stem: "Giving a team its own name and a shared work area mainly builds team ________.\nWhich word(s) correctly complete this sentence?",
      options: ["identity", "solidarity", "objectives"],
      answer: 0,
      wrong: { 1: "Solidarity is loyalty and cohesion, built through relationships, social events and handling conflict.", 2: "Commitment to objectives comes from clear goals, involvement in setting them and feedback." },
      why: "Team identity is members' sense of belonging, built through a team name or logo, a shared space and the team's own rituals.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-03", o: "d3d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a qualitative sign of an ineffective team?",
      options: ["High absenteeism", "Missed output targets for the month", "Low morale and blame"],
      answer: 2,
      wrong: { 0: "Absenteeism can be counted, so it is a quantitative sign.", 1: "Output against target is measured, so it is a quantitative sign." },
      why: "Qualitative signs are judged rather than counted: low morale, blame, rivalry and poor communication point to an ineffective team.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-04", o: "d3d", type: "mc", marks: 1, diff: 2,
      stem: "Is the following statement true or false?\nVery high cohesion can make a team less effective, because members may stop challenging one another's ideas.",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "Strong cohesion has a risk: groupthink, where the wish to agree stifles doubts." },
      why: "Cohesion usually helps a team, but too much can lead to groupthink, in which members avoid disagreement and weak decisions go unchallenged.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-05", o: "d3d", type: "mc", marks: 1, diff: 2,
      stem: "Which action mainly builds a team's commitment to shared objectives?",
      options: ["Giving the team its own logo", "Holding a social evening for the team", "Involving staff in setting targets"],
      answer: 2,
      wrong: { 0: "A logo builds team identity.", 1: "Social events build team solidarity." },
      why: "Members commit to goals they help to set. Clear objectives, involvement in setting them and feedback on results build commitment to shared objectives.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-06", o: "d3d", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are quantitative signs of an effective team?",
      options: ["Members trust one another", "A low rate of absenteeism", "Output targets met"],
      answer: [1, 2],
      wrong: { 0: "Trust is judged rather than counted, so it is a qualitative sign." },
      why: "Quantitative indicators can be measured: absence rates and output against target are two examples.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-07", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Ines supervises a picking team at Corbel Logistics. This year labour turnover in the team has doubled, delivery targets are missed most weeks, overtime costs are rising and members blame each other for errors. Which of these is a qualitative sign that the team is ineffective?",
      options: [
        "Labour turnover has doubled",
        "Members blame each other",
        "Delivery targets are missed",
        "Overtime costs are rising"
      ],
      answer: 1,
      wrong: { 0: "Labour turnover is measured, so it is quantitative.", 2: "Targets missed can be counted, so this is quantitative.", 3: "Costs are measured in money, so this is quantitative." },
      why: "Blame between members is a matter of behaviour and attitude, judged rather than counted, so it is a qualitative sign of an ineffective team.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-08", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Team solidarity can be built by encouraging good relationships between members, for example through social events.\n(2) Team-building exercises such as outdoor problem-solving tasks aim to improve trust and cooperation.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: such exercises are used to build trust and cooperation.", 1: "Statement 1 is also correct: good relationships and social events build loyalty and cohesion.", 3: "Both statements describe accepted ways of building a team." },
      why: "Solidarity is loyalty and cohesion, built through relationships, social contact and handling conflict well. Team-building activities aim to strengthen trust and cooperation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-09", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is LEAST likely to be a sign of an effective team?",
      options: [
        "Open discussion of disagreements",
        "A high rate of absence from work",
        "Members volunteering new ideas",
        "Deadlines met within budget"
      ],
      answer: 1,
      wrong: { 0: "Conflict handled openly is a qualitative sign of an effective team.", 2: "Sharing ideas freely is a qualitative sign of an effective team.", 3: "Meeting deadlines within budget is a quantitative sign of an effective team." },
      why: "High absenteeism is a quantitative sign of an ineffective team, often pointing to low morale or poor working relationships.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-10", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "What is meant by groupthink?",
      options: [
        "A team using brainstorming to produce ideas",
        "The storming stage of Tuckman's model",
        "A cohesive team hiding doubts to agree",
        "A team's habit of setting its own targets"
      ],
      answer: 2,
      wrong: { 0: "Brainstorming is a technique for producing ideas, not a failure of judgement.", 1: "Storming is open conflict, the opposite of the false agreement in groupthink.", 3: "Setting its own targets can build commitment; it is not groupthink." },
      why: "Groupthink is the loss of critical thinking in a very cohesive team: members suppress doubts and alternatives so as not to disturb agreement, and poor decisions go unchallenged.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-11", o: "d3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following actions mainly build team identity?",
      options: [
        "Giving the team a name and logo",
        "Holding a monthly team social",
        "Agreeing targets with members",
        "Setting aside a shared team area",
        "Reviewing results with the team"
      ],
      answer: [0, 3],
      wrong: { 1: "Social events build solidarity: loyalty and cohesion.", 2: "Agreeing targets builds commitment to shared objectives.", 4: "Feedback on results builds commitment to shared objectives." },
      why: "Team identity is a sense of belonging, built through symbols such as a name or logo and through a space the team can call its own.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-12", o: "d3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are qualitative signs of an effective team?",
      options: [
        "Labour turnover is low",
        "Members are committed to the team's goals",
        "Costs are kept within budget",
        "Few accidents are reported",
        "Ideas are shared openly"
      ],
      answer: [1, 4],
      wrong: { 0: "Labour turnover is measured, so it is quantitative.", 2: "Costs against budget are measured, so this is quantitative.", 3: "Accidents can be counted, so this is quantitative." },
      why: "Qualitative signs are judged from behaviour and attitude: commitment to goals and open sharing of ideas show an effective team.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-13", o: "d3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about team effectiveness true or false?",
      rows: [
        "Labour turnover is a quantitative indicator of team effectiveness",
        "Morale can be measured precisely, so it is a quantitative indicator",
        "Conflict that is handled openly can improve a team's decisions",
        "A team's logo is the main way to build commitment to its objectives"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Turnover is counted, so it is quantitative; morale is judged, so it is qualitative. Constructive conflict can test ideas. A logo builds identity; commitment to objectives comes from clear goals, involvement and feedback.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-14", o: "d3d", type: "match", marks: 2, diff: 2,
      stem: "Match each action to what it mainly builds in a team.",
      rows: [
        "Settling disputes openly before they grow",
        "Giving the team its own badge and project room",
        "Posting weekly results against the team's targets",
        "Agreeing clear objectives with all members"
      ],
      cols: ["Team identity", "Team solidarity", "Shared objectives"],
      answer: [1, 0, 2, 2],
      why: "Dealing with conflict builds solidarity; badges and a team space build identity; clear, agreed objectives and feedback on results build commitment to shared objectives.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-15", o: "d3d", type: "match", marks: 2, diff: 1,
      stem: "Match each sign of team performance to the kind of indicator it is.",
      rows: [
        "Number of defects per thousand units",
        "Willingness of members to help each other",
        "Days lost to absence",
        "Trust between members"
      ],
      cols: ["Quantitative", "Qualitative"],
      answer: [0, 1, 0, 1],
      why: "Defect rates and days lost can be counted, so they are quantitative. Helpfulness and trust are judged from behaviour, so they are qualitative.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-16", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "Rafael leads a customer support team at Brightwell Energy. Targets are met, but in meetings every proposal is agreed at once, nobody raises concerns and members say they 'do not want to rock the boat'. A recent decision has gone badly wrong. What is the most likely problem?",
      options: [
        "The team lacks any identity",
        "The team is still forming",
        "The team has no clear targets",
        "Groupthink in a cohesive team"
      ],
      answer: 3,
      wrong: { 0: "Nothing suggests a lack of belonging; the team seems close-knit.", 1: "Forming teams are unsure and look to the leader; this team is settled.", 2: "The team has targets and meets them." },
      why: "Instant agreement, silence about concerns and a poor decision point to groupthink: a cohesive team so keen to agree that it stops testing ideas.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-17", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "In the day unit of Ashcombe Clinic, each of the six nurses has been trained to take blood, run routine scans and handle bookings. When a rush of patients arrives, the tasks move to whoever is free, so no patient waits for a particular specialist and absences are easily covered.\nWhich kind of team is this?",
      options: ["Informal group", "Committee", "Multi-disciplinary team", "Multi-skilled team"],
      answer: 3,
      wrong: { 0: "The unit is set up by the clinic for a task, so it is a formal group.", 1: "A committee meets to deliberate and decide, not to share daily patient work.", 2: "A multi-disciplinary team draws members from different specialisms; here each nurse has several skills." },
      why: "In a multi-skilled team each member has several skills, so tasks can move between members as demand changes and absences are covered.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-17", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "A design team at Vane Architects had worked smoothly for a year, with settled ways of working and high output. Two new members then joined with different ideas about how drawings should be checked. Meetings now turn into arguments about who decides, and two older members have complained to the manager about the newcomers.\nWhich of Tuckman's stages is the team now in?",
      options: ["Forming", "Norming", "Performing", "Storming"],
      answer: 3,
      wrong: { 0: "Forming is polite and cautious, with members unsure of their place; this team is in open conflict.", 1: "Norming agrees ways of working; here the old ones are being disputed.", 2: "The team was performing, but the arguments show it has slipped back." },
      why: "Arguments over roles, methods and control are storming. Tuckman noted a team can slip back a stage when its members change.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-18", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Rowena is putting together a bid team for a hospital contract at Calloway Construction. Before deciding whether the team is balanced, she writes down how three of the candidates usually behave when they work in project teams.\nAccording to Belbin, match each description to the team role it best fits.",
      rows: [
        "Uses her many outside contacts to find partners and new opportunities",
        "Checks every figure twice and insists that the deadline is met",
        "Weighs each option calmly and points out flaws before the team commits"
      ],
      cols: ["Completer finisher", "Resource investigator", "Monitor evaluator"],
      answer: [1, 0, 2],
      why: "Exploring contacts outside the team is the resource investigator. Painstaking checking and meeting deadlines is the completer finisher. Sober, accurate judgement of options is the monitor evaluator.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-17", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Tegan has just formed a returns team at Northgate Mail Order. At the first meeting she asks the team to set its own weekly target for parcels processed. Every Friday she posts the week's results against that target on the team board and discusses them with everyone.\nWhich way of building the team is Tegan mainly using?",
      options: ["Team identity", "Team solidarity", "Commitment to objectives", "Team-building activities"],
      answer: 2,
      wrong: { 0: "Identity comes from a name, a space or rituals that give a sense of belonging.", 1: "Solidarity comes from loyalty, relationships and handling conflict openly.", 3: "No away day, challenge or exercise is used; the team works on its real target." },
      why: "Involving members in setting clear objectives and giving regular feedback against them builds commitment to shared objectives.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-19", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Nikhil, a manager at Arlen Foods, is choosing six people for a team that will plan a new factory. Before he decides, he wants to check that the team will include someone who comes up with original ideas, someone who judges options soberly and someone who checks the details before each deadline.\nWhich model will help Nikhil most?",
      options: [
        "Tuckman's stages",
        "Adair's three circles",
        "Belbin's team roles",
        "Blake and Mouton's grid"
      ],
      answer: 2,
      wrong: { 0: "Tuckman describes the stages a team passes through, not the mix of behaviour within it.", 1: "Adair describes the needs a leader must balance, not members' roles.", 3: "The grid scores a manager's style, not the make-up of a team." },
      why: "Belbin's team roles describe ways of behaving in a team, such as plant, monitor evaluator and completer finisher; a balanced team covers them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-20", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about teams drawn from the work of Belbin or of Tuckman?",
      rows: [
        "Teams pass through stages from their first meeting to settled performance",
        "A balanced team covers nine different ways of behaving",
        "A team may slip back a stage when its members change",
        "Each role brings an allowable weakness with its strengths"
      ],
      cols: ["Belbin", "Tuckman"],
      answer: [1, 0, 1, 0],
      why: "Stages of development, and slipping back when members change, are Tuckman's. Nine team roles, each with strengths and an allowable weakness, are Belbin's.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-21", o: "d3c", type: "match", marks: 2, diff: 1,
      stem: "According to Tuckman, are the following statements about the stages of team development true or false?",
      rows: [
        "In the storming stage, members challenge each other's ideas and roles",
        "In the norming stage, the team agrees how it will work together",
        "The performing stage follows the norming stage"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0],
      why: "All three are true. Tuckman's stages are forming, storming (conflict over ideas and roles), norming (agreeing ways of working), performing and adjourning.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-22", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Belbin groups team roles into action, people and thinking roles. Which TWO of the following are thinking roles?",
      options: [
        "Plant",
        "Monitor evaluator",
        "Implementer",
        "Teamworker"
      ],
      answer: [0, 1],
      wrong: { 2: "The implementer turns ideas into practical action: an action role.", 3: "The teamworker keeps the team working together smoothly: a people role." },
      why: "Belbin's thinking roles are the plant (creative ideas), the monitor evaluator (judging options) and the specialist (expert knowledge).",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d3-01", area: "d", o: ["d3c"],
      scenario: "Ravensby Hotels has set up a project team to plan a new spa. Adaeze keeps proposing bold, unusual ideas but often misses details. Bruno checks every figure, finds errors that others overlook and makes sure each piece of work is delivered on time. Chen chairs the meetings, makes sure the team's goals are clear and gives each task to the person best suited to it. Dilys listens to everyone, calms disagreements and supports colleagues who are struggling. After three meetings, members are arguing openly about who should really be leading and what the spa should offer.",
      items: [
        {
          id: "mtq-d3-01-1", type: "match", marks: 2, diff: 2,
          stem: "According to Belbin, match each team member to the role he or she shows.",
          rows: ["Adaeze", "Bruno", "Chen", "Dilys"],
          cols: ["Coordinator", "Teamworker", "Plant", "Completer finisher"],
          answer: [2, 3, 0, 1],
          why: "Adaeze generates original ideas but misses details: plant. Bruno checks every detail and finishes on time: completer finisher. Chen clarifies goals and delegates: coordinator. Dilys keeps relations smooth: teamworker.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "According to Tuckman, which stage of development has the spa team reached?",
          options: ["Forming", "Storming", "Norming", "Performing"],
          answer: 1,
          wrong: { 0: "The team has moved past the polite, uncertain start.", 2: "Members have not yet agreed how they will work or who leads.", 3: "The team's energy is going into conflict, not the task." },
          why: "Open argument over leadership and aims is the mark of storming. The team must settle these issues before it can agree norms and perform.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d3-02", area: "d", o: ["d3a", "d3d"],
      scenario: "Westmere Foods set up a team with members from production, marketing, purchasing and finance to launch a range of ready meals. A year on, labour turnover in the team is 30%, against 10% across the company, and four of the last six monthly launch milestones have been missed. Comments from members include: 'Nobody has told me what we are aiming for', 'Marketing always blames production' and 'I just keep my head down in meetings'. The new team leader, Saskia, plans to rebuild the team.",
      items: [
        {
          id: "mtq-d3-02-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following are quantitative signs that the Westmere team is ineffective?",
          options: [
            "Labour turnover three times the company rate",
            "Members unsure what the team is aiming for",
            "Four of six monthly milestones missed",
            "Marketing and production blaming each other",
            "Members drawn from four functions",
            "Members keeping their heads down in meetings"
          ],
          answer: [0, 2],
          wrong: { 1: "Confusion over aims is judged from comments, so it is qualitative.", 3: "Blame is a matter of behaviour, so it is qualitative.", 4: "Drawing on several functions makes it multi-disciplinary; it is not a sign of ineffectiveness.", 5: "Withdrawal in meetings is judged, so it is qualitative." },
          why: "Quantitative signs can be counted or measured: labour turnover well above the company rate and missed milestones both show an ineffective team.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-02-2", type: "match", marks: 2, diff: 2,
          stem: "Match each of Saskia's planned actions to what it mainly builds.",
          rows: [
            "Agreeing clear launch targets with all members",
            "Giving the team its own name and project room",
            "Dealing openly with disputes between functions",
            "Sharing results against targets every month"
          ],
          cols: ["Team identity", "Team solidarity", "Shared objectives"],
          answer: [2, 0, 1, 2],
          why: "Agreed targets and regular feedback on results build commitment to shared objectives. A name and room build identity. Handling conflict openly builds solidarity.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
