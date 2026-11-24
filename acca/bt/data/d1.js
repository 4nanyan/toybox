// ACCA BT part D1: Leadership, management and supervision. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).d1 = {
  lessons: {
    d1a: {
      cap: "Leader or manager?",
      tldr: "Management gets work done through others by plans and control, leadership wins willing effort, and supervision runs the daily work.",
      icon: "people",
      points: [
        { h: "Management", t: "**Getting things done through other people**: planning, organising, directing and controlling resources to meet objectives. It rests on the **formal authority** of a post in the structure." },
        { h: "Leadership", t: "**Influencing people** so that they work **willingly** towards goals. Leaders set a direction, build commitment and help people cope with **change**. Leadership rests on **personal influence**, so it needs no formal post." },
        { h: "Supervision", t: "The **first level of management**: overseeing the **day-to-day work** of operational staff. Supervisors plan rotas, allocate tasks, check quality and output, train staff and handle minor discipline." },
        { h: "Supervisors sit in between", t: "A supervisor is the **link** between operational staff and middle management, passing instructions down and problems up. Many are **promoted from the team** they now oversee." },
        { h: "Part technical, part managerial", t: "Supervisors often still **do some operational work** themselves (taking calls at peak times, covering a machine), alongside their managerial tasks. Senior managers rarely do." },
        { h: "Different horizons", t: "Senior management looks at the **long term** and the whole organisation; middle management at departments and the medium term; supervision at **this week's** work of one team." },
        { h: "Overlap, not identity", t: "A good manager usually leads too, but **not every manager is a leader**, and **not every leader is a manager**: an **informal leader** with no post can steer a group." },
        { h: "Order and change", t: "A common way to put it: management brings **order and consistency** (plans, budgets, control); leadership brings **direction and change** (vision, inspiring people). Organisations need both." }
      ],
      visual: {
        kind: "compare", title: "Three ways of getting work done",
        cols: ["Leadership", "Management", "Supervision"],
        rows: [
          { h: "Focus", cells: ["Vision, change and people", "Plans, resources and control", "The team's daily work"] },
          { h: "Influence from", cells: ["Personal influence; no post needed", "Formal authority of a post", "A formal post, close to the work"] },
          { h: "Horizon", cells: ["Long term", "Medium to long term", "Day to day"] },
          { h: "Who", cells: ["Anyone others choose to follow", "Managers at every level", "First-line managers"] }
        ]
      },
      terms: [
        { t: "Management", d: "Getting things done through other people by planning, organising, directing and controlling resources." },
        { t: "Leadership", d: "Influencing people so that they work willingly towards a goal." },
        { t: "Supervision", d: "The first level of management, overseeing the day-to-day work of operational staff." },
        { t: "Supervisor", d: "A first-line manager who links operational staff with middle management and often does some of the work too." },
        { t: "Informal leader", d: "A person with no management post whom others follow because of personal qualities or knowledge." }
      ],
      example: {
        scenario: "At Brightwell Telecom, Priya is a team leader in the call centre. She was promoted from agent, still takes calls at busy times, draws up the weekly rota and passes head-office instructions to her team. Her manager, Oliver, prepares the department's budget and sets its targets for the year.",
        steps: [
          "Priya runs the daily work of operational staff and still does some of it: supervision.",
          "She links the agents with middle management, passing instructions down and problems up.",
          "Oliver plans and controls resources for the department over the year: management.",
          "Whether either is also a leader depends on whether staff follow them willingly, not on their posts."
        ],
        answer: "Priya is a supervisor and Oliver a manager; leadership is a separate quality that either of them may or may not show."
      },
      traps: [
        { wrong: "Every manager is a leader.", right: "A manager may plan and control well yet inspire nobody; leadership is a separate quality." },
        { wrong: "Leadership needs a formal post.", right: "Informal leaders influence people without any position of authority." },
        { wrong: "Supervisors are senior managers.", right: "Supervision is the first level of management, closest to the operational work." },
        { wrong: "Supervisors only manage and never do the work.", right: "Most combine some technical, operational work with their managerial tasks." },
        { wrong: "Management and supervision both look years ahead.", right: "Supervision is mostly about today's and this week's work." }
      ],
      check: {
        q: "Which of these is mainly a supervisory task?",
        options: ["Setting the company's five-year strategy", "Drawing up next week's shift rota for a team", "Choosing which country to expand into"],
        answer: 1,
        why: "Supervision is the first level of management, concerned with the day-to-day work of an operational team, such as rotas and task allocation."
      }
    },
    d1b: {
      cap: "How managers work",
      tldr: "Fayol set out functions and principles, Taylor the one best way, Mintzberg ten roles and Drucker the manager's basic operations.",
      icon: "building",
      points: [
        { h: "Fayol's five functions", t: "Henri Fayol, a French mining engineer, said management is **planning** (forecasting), **organising**, **commanding**, **coordinating** and **controlling**. It is a classical, universal view: the same functions apply in any organisation." },
        { h: "Fayol's principles", t: "Among his 14 principles: **division of work**, **authority** with matching responsibility, **discipline**, **unity of command** (one boss each), **unity of direction** (one plan per objective), the **scalar chain**, **centralisation**, **equity**, **stability of tenure**, **initiative** and **esprit de corps**." },
        { h: "Taylor: scientific management", t: "F W Taylor studied each task, timed its steps and set **the one best way** to do it. Workers are **selected and trained** scientifically, paid **incentives** linked to output (piece rates); **managers plan, workers do**." },
        { h: "Critics of Taylor", t: "Scientific management raised output but **deskilled** work, made it repetitive and **ignored social needs** at work, which the later human relations school stressed." },
        { h: "Mintzberg: what managers do", t: "Henry Mintzberg watched managers at work and found it **brief, varied and fragmented**, mostly **spoken**, full of interruptions: far from Fayol's orderly picture. He described **ten roles** in three groups." },
        { h: "Mintzberg's ten roles", t: "**Interpersonal**: figurehead, leader, liaison. **Informational**: monitor, disseminator, spokesperson. **Decisional**: entrepreneur, disturbance handler, resource allocator, negotiator." },
        { h: "Telling the roles apart", t: "**Monitor** gathers information; **disseminator** passes it **inside** to staff; **spokesperson** passes it **outside**. **Liaison** builds contacts outside the chain. **Entrepreneur** starts change; **disturbance handler** reacts to crises and conflicts; **negotiator** bargains." },
        { h: "Drucker: the manager's work", t: "Peter Drucker named five basic operations: **set objectives**, **organise**, **motivate and communicate**, **measure** performance and **develop people**. He held that a business manager's first duty is **economic performance**, and promoted **management by objectives**." }
      ],
      visual: {
        kind: "compare", title: "Four views of management",
        cols: ["Approach", "Remember"],
        rows: [
          { h: "Fayol", cells: ["Classical: functions and principles", "Plan, organise, command, coordinate, control"] },
          { h: "Taylor", cells: ["Scientific management", "One best way; managers plan"] },
          { h: "Mintzberg", cells: ["Observed managerial roles", "Ten roles in three groups"] },
          { h: "Drucker", cells: ["The manager's basic operations", "Objectives, organise, motivate, measure, develop"] }
        ]
      },
      terms: [
        { t: "Unity of command", d: "Fayol's principle that each employee takes orders from one superior only." },
        { t: "Unity of direction", d: "Fayol's principle that each group of activities with one objective has one head and one plan." },
        { t: "Scalar chain", d: "Fayol's line of authority running from the top of the organisation to the bottom." },
        { t: "Scientific management", d: "Taylor's approach of studying each task to find and enforce the one best way of doing it." },
        { t: "Disturbance handler", d: "Mintzberg's decisional role of responding to crises, breakdowns and conflicts." },
        { t: "Liaison", d: "Mintzberg's interpersonal role of building a network of contacts outside the manager's own chain of command." },
        { t: "Management by objectives", d: "Drucker's idea of agreeing clear objectives with each manager and measuring performance against them." }
      ],
      example: {
        scenario: "In one day Okonkwo, plant manager at Redmere Plastics, presents long-service awards, reads a trade report on a rival's new product, settles a row between two shift teams and briefs the press on a new contract.",
        steps: [
          "Presenting awards is ceremonial: figurehead (interpersonal).",
          "Scanning the trade report for news: monitor (informational).",
          "Settling a conflict that has stopped work: disturbance handler (decisional).",
          "Telling outsiders about the firm: spokesperson (informational).",
          "The day is broken into short, varied episodes, as Mintzberg observed."
        ],
        answer: "Okonkwo plays several of Mintzberg's roles in one day, in short bursts, rather than following Fayol's neat sequence of functions."
      },
      traps: [
        { wrong: "Motivating is one of Fayol's five functions.", right: "Fayol's are planning, organising, commanding, coordinating and controlling; motivating is in Drucker's list." },
        { wrong: "Unity of command and unity of direction mean the same.", right: "Command: one boss per person. Direction: one head and one plan per objective." },
        { wrong: "Taylor focused on workers' social needs.", right: "Taylor focused on efficient methods and pay incentives; social needs came with the human relations school." },
        { wrong: "Fayol timed tasks to find the one best way.", right: "That is Taylor's scientific management; Fayol set out management's functions and principles for the whole organisation." },
        { wrong: "Mintzberg found work orderly and planned.", right: "He found it brief, fragmented and mostly oral." },
        { wrong: "The spokesperson passes information to staff.", right: "That is the disseminator; the spokesperson speaks for the unit to outsiders." }
      ],
      check: {
        q: "Which writer described ten managerial roles in interpersonal, informational and decisional groups?",
        options: ["Henri Fayol", "F W Taylor", "Henry Mintzberg"],
        answer: 2,
        why: "Mintzberg observed managers at work and grouped what they do into ten roles in three groups."
      }
    },
    d1c: {
      cap: "Authority and power",
      tldr: "Authority is the right to decide, power the ability to influence; delegation passes authority, but the manager stays accountable.",
      icon: "layers",
      points: [
        { h: "Authority", t: "The **right** to make decisions and give instructions. It comes from a person's **position** in the structure and is accepted as legitimate by others." },
        { h: "Power", t: "The **ability** to influence what others do. A person may have power **without authority** (a respected expert) or authority with little power (a manager nobody listens to)." },
        { h: "French and Raven's bases", t: "**Legitimate** (from the post), **reward** (can give pay, praise, promotion), **coercive** (can punish), **expert** (knowledge others need) and **referent** (personal appeal: people admire the person and want to please them)." },
        { h: "Responsibility and accountability", t: "**Responsibility** is the duty to carry out a task. **Accountability** is having to **answer for the results** to someone higher up. Authority should match responsibility, as Fayol said." },
        { h: "Delegation", t: "A manager gives a subordinate **authority** to do part of the manager's work. The subordinate answers to the manager for the task, but the manager **stays accountable** to their own superior for the result." },
        { h: "Delegating well", t: "Define the task and expected results, give **enough authority**, provide resources and training, agree **checkpoints** to monitor progress, and give feedback. Too little authority leaves the subordinate unable to act." },
        { h: "Why managers hold back", t: "Fear the job will be done badly, **lack of trust**, a wish to keep **control** or work they enjoy, fear of being outshone. Delegation frees time for higher-level work and **develops staff**." },
        { h: "Line, staff, functional", t: "**Line**: over subordinates in the direct chain of command. **Staff**: the right to **advise** other managers, who need not take the advice. **Functional**: a specialist's right to **impose** rules in that specialism on other departments." }
      ],
      visual: {
        kind: "flow", title: "What delegation passes on, and what it keeps",
        steps: [
          { h: "Manager has authority", t: "The right to decide comes with the post" },
          { h: "Delegates a task", t: "Passes authority to act, within clear limits" },
          { h: "Subordinate does it", t: "Answers to the manager for the task" },
          { h: "Manager checks", t: "Agreed checkpoints, support and feedback" },
          { h: "Accountability stays", t: "The manager still answers upwards for the result" }
        ]
      },
      terms: [
        { t: "Authority", d: "The right to make decisions and give instructions, coming from a position in the organisation." },
        { t: "Power", d: "The ability to influence the behaviour of others, whatever its source." },
        { t: "Responsibility", d: "The duty to carry out a task or meet an objective." },
        { t: "Accountability", d: "The obligation to answer to a superior for how a task was done and what it achieved." },
        { t: "Delegation", d: "Giving a subordinate the authority to carry out part of a manager's work." },
        { t: "Functional authority", d: "A specialist department's right to impose its rules and procedures on other departments in its own field." },
        { t: "Referent power", d: "Influence that comes from others admiring a person and wishing to be like or please them." }
      ],
      example: {
        scenario: "Ruth, finance manager at Penhallow Ltd, asks her assistant Dev to run the monthly payroll. She lets him approve overtime claims up to a limit and agrees to review the totals before payment. One month Dev makes an error that overpays staff.",
        steps: [
          "Ruth delegated authority: Dev may run the payroll and approve claims within a limit.",
          "Dev answers to Ruth for doing the task properly.",
          "The review before payment was Ruth's checkpoint for monitoring the work.",
          "The finance director will still hold Ruth to account for the overpayment."
        ],
        answer: "Delegation passed the work and the authority to Dev, but Ruth stays accountable upwards and should tighten her checks, not blame Dev alone."
      },
      traps: [
        { wrong: "Authority and power are the same.", right: "Authority is a right from a post; power is the ability to influence, which can come from elsewhere." },
        { wrong: "Once a task is delegated, the manager is no longer answerable for it.", right: "The manager stays accountable to their own superior." },
        { wrong: "Staff authority lets a specialist give orders.", right: "Staff authority is advisory; the power to impose rules in a specialism is functional authority." },
        { wrong: "Trust means not checking delegated work.", right: "Good delegation includes agreed checkpoints and feedback." },
        { wrong: "Referent power comes from expertise.", right: "Referent power comes from personal appeal; knowledge gives expert power." }
      ],
      check: {
        q: "A manager delegates a task to a subordinate, who gets it wrong. Who answers to the manager's own boss for the result?",
        options: ["The subordinate alone", "The manager", "Nobody, as the task was delegated"],
        answer: 1,
        why: "Delegation passes authority to act, but accountability for the result stays with the manager who delegated."
      }
    },
    d1d: {
      cap: "Leadership theories",
      tldr: "Adair: meet task, team and individual needs; Fiedler: the best style depends on the situation; Bennis: leaders differ from managers.",
      icon: "target",
      points: [
        { h: "Adair: action-centred", t: "John Adair saw leadership as meeting **three overlapping areas of need**: the **task**, the **team** (building and keeping it together) and the **individual** (each member's needs and development)." },
        { h: "Balance all three", t: "The circles overlap, so neglecting one harms the others: a team that falls apart will miss the task. Adair saw leadership as **functions that can be learned**, such as planning, briefing, controlling, supporting, informing and evaluating." },
        { h: "Fiedler: contingency", t: "Fred Fiedler held that the best style **depends on the situation**. He measured style by the **least preferred co-worker (LPC)** score: rating the person you liked working with least." },
        { h: "Two kinds of leader", t: "A **low LPC** leader rates that person harshly: **task-oriented**, psychologically distant. A **high LPC** leader still rates them kindly: **relationship-oriented**, psychologically close." },
        { h: "How favourable?", t: "Three variables decide how favourable the situation is: **leader-member relations** (the most important), **task structure** and **position power**. Good relations, a clear task and strong power make it very favourable." },
        { h: "Fiedler's findings", t: "**Task-oriented** leaders do best when the situation is **very favourable** or **very unfavourable**; **relationship-oriented** leaders do best when it is **moderately favourable**. Style is fairly **fixed**, so match the leader to the situation, or change the situation." },
        { h: "Bennis: leaders versus managers", t: "Warren Bennis: **managers do things right; leaders do the right thing**. The manager administers, maintains, relies on **control**, asks **how and when** and watches the bottom line." },
        { h: "What Bennis's leader does", t: "The leader **innovates**, develops, focuses on people, **inspires trust**, takes a long-range view, asks **what and why**, watches the horizon and **challenges the status quo**." }
      ],
      visual: {
        kind: "compare", title: "Three approaches to leadership",
        cols: ["Adair", "Fiedler", "Bennis"],
        rows: [
          { h: "Approach", cells: ["Action-centred, functional", "Contingency", "Leaders compared with managers"] },
          { h: "Big idea", cells: ["Meet task, team and individual needs", "Best style depends on the situation", "Leaders do the right thing"] },
          { h: "Key variables", cells: ["Three overlapping circles", "Relations, task structure, position power", "Innovate, inspire trust, ask why"] },
          { h: "Advice", cells: ["Balance all three needs", "Match the leader to the situation", "Develop leaders, not only managers"] }
        ]
      },
      terms: [
        { t: "Action-centred leadership", d: "Adair's model in which the leader meets the overlapping needs of the task, the team and the individual." },
        { t: "Contingency approach", d: "The view that the most effective leadership style depends on the situation." },
        { t: "LPC score", d: "Fiedler's measure of style: how favourably a leader rates the co-worker they least liked working with." },
        { t: "Leader-member relations", d: "How far the group trusts, likes and accepts its leader; Fiedler's most important situational variable." },
        { t: "Task structure", d: "How clearly the task, its methods and its goals are defined." },
        { t: "Position power", d: "The formal power of the leader's post, such as the right to reward, discipline and hire." }
      ],
      example: {
        scenario: "Sian is sent to rescue a failing depot at Marlow Freight. Staff distrust head office and her, the work has no clear procedures, and she cannot hire, fire or award bonuses.",
        steps: [
          "Leader-member relations are poor.",
          "Task structure is low: no clear procedures.",
          "Position power is weak.",
          "All three are unfavourable, so the situation is very unfavourable to the leader.",
          "Fiedler predicts a task-oriented (low LPC) leader will do best here."
        ],
        answer: "Fiedler would put a task-oriented leader in charge, or try to change the situation, rather than expect Sian to change her style."
      },
      traps: [
        { wrong: "Adair says focus on the task above all.", right: "The leader balances task, team and individual needs, which overlap." },
        { wrong: "A high LPC score means a task-oriented leader.", right: "High LPC is relationship-oriented; low LPC is task-oriented." },
        { wrong: "Fiedler says leaders should adapt their style to each situation.", right: "He saw style as fairly fixed: match the leader to the situation or change the situation." },
        { wrong: "Task-oriented leaders suit moderate situations.", right: "They suit very favourable and very unfavourable ones; relationship-oriented leaders suit moderate ones." },
        { wrong: "Bennis: leaders do things right.", right: "Managers do things right; leaders do the right thing." },
        { wrong: "Adair, like Fiedler, matches the leader to the situation.", right: "Fiedler matches a fixed style to the situation; Adair says any leader balances task, team and individual needs, and can learn to." }
      ],
      check: {
        q: "According to Adair, which is one of the three areas of need a leader must meet?",
        options: ["The individual", "The shareholders", "The market"],
        answer: 0,
        why: "Adair's three overlapping circles are the task, the team and the individual."
      }
    },
    d1e: {
      cap: "Leadership styles",
      tldr: "Ashridge styles run from tells to sells, consults and joins; Blake and Mouton grade managers on concern for production and for people.",
      icon: "arrows",
      points: [
        { h: "Ashridge: four styles", t: "Ashridge Management College described four styles, in order of **rising staff involvement**: **tells**, **sells**, **consults**, **joins**." },
        { h: "Tells and sells", t: "**Tells**: the manager decides and gives instructions, expecting them to be obeyed. **Sells**: the manager still decides, but **explains the reasons** to persuade staff to accept the decision." },
        { h: "Consults and joins", t: "**Consults**: the manager **asks for staff views** before deciding, but **makes the final decision**. **Joins**: the manager and team decide **together**, and the manager accepts the group's decision." },
        { h: "What Ashridge found", t: "Staff most **preferred the consults style**. They were least happy with managers who showed **no consistent style**, whichever style that was." },
        { h: "Choosing a style", t: "**Tells** suits emergencies and quick decisions; **joins** suits skilled teams and decisions that need their commitment, but takes time. There is no one style for every situation." },
        { h: "Blake and Mouton's grid", t: "The **managerial grid** scores a manager from 1 to 9 on **concern for production** (first number) and **concern for people** (second number)." },
        { h: "The five positions", t: "**1,1** impoverished (little concern for either). **9,1** task management (output first, people ignored). **1,9** country club (people happy, output suffers). **5,5** middle of the road. **9,9** team management." },
        { h: "The ideal: 9,9", t: "Blake and Mouton saw **9,9 team management** as the most effective: committed people working together towards shared goals, so high output and high concern for people go together." }
      ],
      visual: {
        kind: "matrix", title: "Blake and Mouton's managerial grid",
        x: { label: "Concern for production", low: "Low (1)", high: "High (9)" },
        y: { label: "Concern for people", low: "Low (1)", high: "High (9)" },
        cells: {
          tl: { h: "1,9 Country club", t: "Staff comfort first; output suffers" },
          tr: { h: "9,9 Team", t: "Committed people meet high targets together: the ideal" },
          bl: { h: "1,1 Impoverished", t: "Minimum effort on output and people" },
          br: { h: "9,1 Task", t: "Output first; people treated as tools" }
        }
      },
      terms: [
        { t: "Tells", d: "The Ashridge style in which the manager decides and issues instructions." },
        { t: "Sells", d: "The Ashridge style in which the manager decides, then explains the reasons to win acceptance." },
        { t: "Consults", d: "The Ashridge style in which the manager seeks staff views before making the decision." },
        { t: "Joins", d: "The Ashridge style in which manager and team decide together and the group's view stands." },
        { t: "Managerial grid", d: "Blake and Mouton's 9 by 9 grid of concern for production against concern for people." },
        { t: "Middle of the road (5,5)", d: "The grid position that settles for adequate output and adequate morale." }
      ],
      example: {
        scenario: "Joanna, studio manager at Pellow Studios, must decide on a new office layout. Three ways she could handle it: announce the plan; announce it and explain why it helps everyone; or set out the options, discuss them with the team and go with what they choose.",
        steps: [
          "Announcing the plan with no discussion: tells.",
          "Announcing it and giving the reasons to win support: sells.",
          "Discussing and accepting the team's choice: joins.",
          "Asking for views and then deciding herself would be consults."
        ],
        answer: "For a decision that affects everyone and has no deadline pressure, consults or joins would win most commitment, and Ashridge found staff preferred consults."
      },
      traps: [
        { wrong: "In the consults style the team decides.", right: "The manager seeks views but makes the decision; in joins the group decides." },
        { wrong: "Sells means the team is persuaded to decide.", right: "In sells the manager has already decided and explains why." },
        { wrong: "On the grid, 1,9 means high production.", right: "Production comes first: 1,9 is low production, high people (country club)." },
        { wrong: "Blake and Mouton saw 5,5 as the ideal.", right: "They saw 9,9 team management as the ideal; 5,5 is a compromise." },
        { wrong: "Ashridge found tells was most disliked.", right: "The finding was a preference for consults and dislike of inconsistent managers." },
        { wrong: "Blake and Mouton rank styles by how far staff decide.", right: "That is Ashridge (tells, sells, consults, joins); the grid scores concern for production and for people." }
      ],
      check: {
        q: "On Blake and Mouton's grid, which position did they see as the most effective?",
        options: ["5,5 middle of the road", "9,9 team management", "9,1 task management"],
        answer: 1,
        why: "Blake and Mouton held that 9,9, high concern for both production and people, is the most effective style."
      }
    }
  },
  questions: [
    // d1a: leadership, management and supervision
    {
      id: "d1a-01", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "________ is the first level of management, overseeing the day-to-day work of operational staff.\nWhich word correctly completes this sentence?",
      options: ["Supervision", "Leadership", "Strategic management"],
      answer: 0,
      wrong: { 1: "Leadership is influencing people to work willingly towards goals; it is not a level of management.", 2: "Strategic management is done at the top, about long-term direction." },
      why: "Supervision is first-line management: supervisors oversee the daily work of operational staff and link them with middle management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-02", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following best describes leadership?",
      options: ["Planning, organising and controlling the use of resources", "Influencing people to work willingly towards goals", "Checking each day that tasks meet the standard"],
      answer: 1,
      wrong: { 0: "This describes management.", 2: "This describes supervision." },
      why: "Leadership is about influence: getting people to work willingly, with commitment, towards a goal. It rests on personal influence rather than on formal authority alone.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-03", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Is each of these statements about leaders, managers and supervisors true or false?",
      rows: [
        "A person can lead a group without holding a management post",
        "Every manager is, by definition, a leader",
        "Supervisors often spend some of their time doing operational work",
        "Management relies only on personal influence, not on formal authority"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Informal leaders influence others without a post. Being a manager does not make someone a leader. Supervisors usually mix operational work with managing. Management rests on the formal authority of a post.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-04", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Priya works at Brightwell Telecom's call centre. She was promoted from agent last year, still takes calls at peak times, draws up her team's weekly rota, checks the quality of calls and passes head-office instructions to the agents. Her role is best described as:",
      options: ["Strategic leadership", "Senior management", "Supervisory", "An advisory staff role"],
      answer: 2,
      wrong: { 0: "Priya does not set long-term direction for the organisation.", 1: "Senior managers look at the whole organisation and the long term, not a team's rota.", 3: "Priya directs a team; a staff role only gives advice to other managers." },
      why: "Overseeing a team's daily work, doing some of it, organising rotas and linking staff with management are the marks of supervision, the first level of management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-05", o: "d1a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are typical of supervision rather than senior management?",
      options: ["Allocating tasks to a shift team", "Setting the organisation's long-term direction", "Monitoring today's output against target"],
      answer: [0, 2],
      wrong: { 1: "Long-term direction is set by senior management." },
      why: "Supervisors manage the day-to-day work of operational staff: allocating tasks and checking output and quality. Long-term direction belongs to the top of the organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-06", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "Management is concerned with getting things done ________.\nWhich words correctly complete this sentence?",
      options: ["by doing all the work oneself", "through other people", "without using formal authority"],
      answer: 1,
      wrong: { 0: "Managers achieve results mainly by directing the work of others.", 2: "Management rests on the formal authority of a post." },
      why: "Management is getting things done through others by planning, organising, directing and controlling resources.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-07", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Leadership is mainly concerned with setting direction and helping people cope with change.\n2. Management is mainly concerned with bringing order through planning, budgeting and control.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: planning and control bring order and consistency.", 1: "Statement 1 is also correct: leaders give direction and lead change.", 3: "Both statements describe the usual distinction correctly." },
      why: "A common distinction: management brings order and consistency through plans, budgets and control; leadership sets direction, builds commitment and leads change. Organisations need both.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-08", o: "d1a", type: "mc", marks: 1, diff: 2,
      stem: "A manager can influence staff through a source that an informal leader, who holds no post, does not have. What is it?",
      options: ["Personal charisma", "Expert knowledge of the work being done", "Authority from the position held"],
      answer: 2,
      wrong: { 0: "Charisma is personal, so an informal leader can have it too.", 1: "Expertise is personal, so an informal leader can have it too." },
      why: "Formal authority comes from a position in the structure. An informal leader influences others only through personal qualities such as charisma or expertise.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-09", o: "d1a", type: "match", marks: 2, diff: 1,
      stem: "Match each activity to the role it is most associated with.",
      rows: [
        "Preparing the department's budget and monitoring variances",
        "Checking the quality of work on the shop floor each day",
        "Inspiring staff with a vision of where the firm is going"
      ],
      cols: ["Leadership", "Management", "Supervision"],
      answer: [1, 2, 0],
      why: "Budgeting and control of resources are management. Daily checks on operational work are supervision. Giving a vision that people follow willingly is leadership.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-10", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually part of a supervisor's job?",
      options: [
        "Planning the team's work and rota for the coming week",
        "Deciding which new markets the company will enter",
        "Training new staff in work methods",
        "Dealing with minor discipline issues"
      ],
      answer: 1,
      wrong: { 0: "Short-term planning of a team's work is a core supervisory task.", 2: "Supervisors commonly train new staff on the job.", 3: "Supervisors usually handle minor discipline first." },
      why: "Choosing markets is a strategic decision for senior management. Supervisors deal with the day-to-day running of a team: scheduling, training and discipline.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-11", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "A supervisor usually forms the link between operational staff and middle management. Is this statement true or false?",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "Supervisors sit between the workforce and middle management, passing instructions down and problems up." },
      why: "As the first level of management, supervisors are the bridge between the people doing the work and the managers above them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-12", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz runs the design department of Larchmont Interiors. His budgets are always accurate, his schedules are met and his cost controls are praised by the finance director. Yet his staff say he never explains where the department is heading, and morale is low. Which statement is most accurate?",
      options: [
        "He is an effective leader but a weak manager",
        "He is only a first-line supervisor rather than a manager",
        "He lacks formal authority over his staff",
        "He is a capable manager who shows little leadership"
      ],
      answer: 3,
      wrong: { 0: "It is the other way round: his planning and control are strong, his influence on staff weak.", 1: "He runs a department with budgets and schedules, which is management above first-line level.", 2: "As head of the department he has formal authority over his staff." },
      why: "Planning, budgeting and control are management skills. Giving direction and winning willing commitment are leadership. Tomasz shows the first without the second.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-13", o: "d1a", type: "mc", marks: 1, diff: 2,
      stem: "Unlike management, leadership ________ a formal position in the organisation.\nWhich words correctly complete this sentence?",
      options: ["does not need", "always needs", "is limited to"],
      answer: 0,
      wrong: { 1: "Informal leaders lead with no post at all.", 2: "Leadership can be found anywhere in a group, with or without a post." },
      why: "Leadership rests on influence, so anyone others choose to follow can lead. Management needs a formal post that carries authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-14", o: "d1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about supervisors are correct?",
      options: [
        "They often combine technical work with managerial tasks",
        "They are mainly concerned with long-term strategy",
        "They are often promoted from the team they now oversee",
        "They have no formal authority over their team",
        "They report directly to the shareholders"
      ],
      answer: [0, 2],
      wrong: { 1: "Supervisors deal mainly with day-to-day work; strategy belongs to senior management.", 3: "Supervisors are managers, so their post carries formal authority over the team.", 4: "Supervisors report to middle managers; the board answers to shareholders." },
      why: "Supervision is first-line management. Many supervisors rise from the workforce and still do part of the operational work alongside planning, checking and training.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-15", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Halima is a packer at Corbridge Foods with no management post. Colleagues ask her advice, follow her suggestions on how to organise the line, and look to her to speak up for them when the line manager is away. Halima is best described as:",
      options: ["A supervisor", "An informal leader", "A functional manager", "A figurehead"],
      answer: 1,
      wrong: { 0: "A supervisor holds a formal first-line management post, which Halima does not.", 2: "Functional managers hold formal posts with specialist authority.", 3: "Figurehead is one of Mintzberg's managerial roles, carried out by holders of formal posts." },
      why: "Halima influences colleagues through personal qualities, with no formal authority: she is an informal leader, showing that leadership does not need a management post.",
      rev: ['solve', 'fact']
    },
    // d1b: classical management and the manager's work
    {
      id: "d1b-01", o: "d1b", type: "mc", marks: 1, diff: 1,
      stem: "According to Fayol, ________ means that each employee should receive orders from one superior only.\nWhich words correctly complete this sentence?",
      options: ["unity of command", "unity of direction", "the scalar chain"],
      answer: 0,
      wrong: { 1: "Unity of direction means one head and one plan for each group of activities with the same objective.", 2: "The scalar chain is the line of authority from the top of the organisation to the bottom." },
      why: "Fayol's principle of unity of command holds that an employee should take orders from one boss only, to avoid confusion and conflicting instructions.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-02", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "According to Fayol, which TWO of the following are functions of management?",
      options: ["Commanding", "Motivating", "Coordinating", "Negotiating", "Disseminating"],
      answer: [0, 2],
      wrong: { 1: "Motivating appears in Drucker's operations of the manager, not in Fayol's five functions.", 3: "Negotiator is one of Mintzberg's decisional roles.", 4: "Disseminator is one of Mintzberg's informational roles." },
      why: "Fayol's five functions of management are planning (forecasting), organising, commanding, coordinating and controlling.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-03", o: "d1b", type: "mc", marks: 1, diff: 1,
      stem: "F W Taylor's scientific management aimed above all to:",
      options: ["meet workers' social needs at work", "find the one best way to do each task", "give workers control over their methods"],
      answer: 1,
      wrong: { 0: "Social needs were stressed later by the human relations school.", 2: "Taylor gave planning and methods to managers, not workers." },
      why: "Taylor studied and timed each task to find the most efficient method, then selected and trained workers to use it, with pay incentives linked to output.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-04", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "According to Mintzberg, match each managerial role to its group.",
      rows: ["Liaison", "Monitor", "Disturbance handler", "Spokesperson"],
      cols: ["Interpersonal", "Informational", "Decisional"],
      answer: [0, 1, 2, 1],
      why: "Interpersonal: figurehead, leader, liaison. Informational: monitor, disseminator, spokesperson. Decisional: entrepreneur, disturbance handler, resource allocator, negotiator.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-05", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Okonkwo is plant manager at Redmere Plastics. Two shift teams have stopped work after a row over who gets weekend overtime, and Okonkwo spends the morning settling the dispute so that production can restart. According to Mintzberg, which role is he playing?",
      options: ["Entrepreneur", "Resource allocator", "Disturbance handler", "Liaison"],
      answer: 2,
      wrong: { 0: "The entrepreneur role starts improvements and change; Okonkwo is reacting to a problem.", 1: "Resource allocation is deciding where money, time and people go, not resolving a conflict.", 3: "Liaison is building contacts outside the manager's own chain of command." },
      why: "In Mintzberg's disturbance handler role the manager responds to unexpected crises, breakdowns and conflicts between people, such as a stoppage between shift teams.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-06", o: "d1b", type: "mc", marks: 1, diff: 1,
      stem: "Mintzberg found that managers' work is typically ________.\nWhich words correctly complete this sentence?",
      options: ["orderly and carefully planned", "mostly written and reflective", "brief, varied and fragmented"],
      answer: 2,
      wrong: { 0: "This is closer to Fayol's picture of management, which Mintzberg's observations challenged.", 1: "Mintzberg found managers prefer spoken, face-to-face communication." },
      why: "Watching managers at work, Mintzberg found many short, varied, interrupted activities, mostly oral, rather than calm, systematic planning.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-07", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Taylor argued that managers should plan the work and workers should carry it out.\n2. Taylor held that meeting workers' social needs was the main key to productivity.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not.", 2: "Statement 2 is wrong: Taylor relied on efficient methods and pay incentives, not social needs.", 3: "Statement 1 is correct: Taylor separated planning (managers) from doing (workers)." },
      why: "Scientific management splits planning from doing and motivates with output-based pay. The importance of social needs at work came from the later human relations school.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-08", o: "d1b", type: "mc", marks: 1, diff: 1,
      stem: "Which writer is most associated with management by objectives?",
      options: ["Henri Fayol", "Peter Drucker", "F W Taylor"],
      answer: 1,
      wrong: { 0: "Fayol is known for the five functions and 14 principles of management.", 2: "Taylor is known for scientific management." },
      why: "Drucker promoted management by objectives: agreeing clear objectives with each manager and measuring performance against them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-09", o: "d1b", type: "mc", marks: 1, diff: 1,
      stem: "According to Mintzberg, figurehead is one of the decisional roles. Is this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Figurehead is an interpersonal role, alongside leader and liaison." },
      why: "Mintzberg's interpersonal roles are figurehead, leader and liaison. The decisional roles are entrepreneur, disturbance handler, resource allocator and negotiator.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-10", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "According to Drucker, which TWO of the following are among the basic operations in the work of a manager?",
      options: ["Setting objectives", "Commanding", "Developing people", "Disturbance handling", "Time study of tasks"],
      answer: [0, 2],
      wrong: { 1: "Commanding is one of Fayol's five functions.", 3: "Disturbance handler is one of Mintzberg's decisional roles.", 4: "Timing tasks is part of Taylor's scientific management." },
      why: "Drucker's five basic operations are setting objectives, organising, motivating and communicating, measuring performance and developing people, including the manager.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-11", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of Fayol's principles of management?",
      options: ["Scalar chain", "Esprit de corps", "Stability of tenure", "Management by objectives"],
      answer: 3,
      wrong: { 0: "The scalar chain, the line of authority from top to bottom, is one of Fayol's principles.", 1: "Esprit de corps, team spirit, is one of Fayol's principles.", 2: "Stability of tenure of staff is one of Fayol's principles." },
      why: "Management by objectives is Drucker's idea. Fayol's 14 principles include division of work, unity of command, the scalar chain, stability of tenure and esprit de corps.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-12", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Decide whether each claim about the classical and later management writers is true or false.",
      rows: [
        "Taylor's methods have been criticised for deskilling work",
        "Fayol's five functions of management include coordinating",
        "Mintzberg found managers spend most of their time on long, uninterrupted planning",
        "Drucker argued that a business manager's first duty is economic performance"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Scientific management broke jobs into simple repeated steps, deskilling them. Coordinating is one of Fayol's five functions. Mintzberg found work brief and fragmented. Drucker put economic performance first in business management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-13", o: "d1b", type: "mc", marks: 1, diff: 2,
      stem: "In Mintzberg's ________ role, the manager passes information gathered from outside on to subordinates.\nWhich word correctly completes this sentence?",
      options: ["spokesperson", "disseminator", "monitor"],
      answer: 1,
      wrong: { 0: "The spokesperson passes information outwards, to people outside the unit.", 2: "The monitor gathers and scans information but does not pass it on." },
      why: "Mintzberg's informational roles: the monitor collects information, the disseminator shares it inside the unit, and the spokesperson speaks for the unit to outsiders.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-14", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "Brennan Logistics hires a consultant who times every step of packing a parcel, sets one standard method, selects the fastest packers, trains them in the method and pays a bonus for each parcel above a target. Which approach is the consultant using?",
      options: ["Human relations", "Contingency theory", "Action-centred leadership", "Scientific management"],
      answer: 3,
      wrong: { 0: "Human relations stresses social needs and group relationships, not timed methods.", 1: "Contingency theory says the best approach depends on the situation.", 2: "Action-centred leadership is Adair's model of task, team and individual needs." },
      why: "Timing tasks to find one best way, selecting and training workers scientifically and paying output incentives are the core of Taylor's scientific management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-15", o: "d1b", type: "mc", marks: 1, diff: 2,
      stem: "Ilse, head of sales at Varga Optics, briefs a trade journalist on the company's new product range and its sales results. According to Mintzberg, which role is she playing?",
      options: ["Figurehead", "Spokesperson", "Monitor"],
      answer: 1,
      wrong: { 0: "The figurehead role covers ceremonial duties, such as presenting awards or signing documents.", 2: "The monitor role gathers information rather than giving it out." },
      why: "In the spokesperson role, an informational role, the manager passes information about the unit to people outside it, such as the press, customers or the trade.",
      rev: ['solve', 'fact']
    },
    // d1c: authority, responsibility, power and delegation
    {
      id: "d1c-01", o: "d1c", type: "mc", marks: 1, diff: 1,
      stem: "________ is the right to make decisions and give instructions, which comes from a person's position in the organisation.\nWhich word correctly completes this sentence?",
      options: ["Authority", "Power", "Accountability"],
      answer: 0,
      wrong: { 1: "Power is the ability to influence others, which need not come from a position.", 2: "Accountability is having to answer to a superior for results." },
      why: "Authority is a right attached to a post in the structure. Power is an ability to influence that may come from many sources.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-02", o: "d1c", type: "mc", marks: 1, diff: 1,
      stem: "Power is best defined as:",
      options: ["the duty to carry out a task", "the ability to influence others", "the obligation to report on results"],
      answer: 1,
      wrong: { 0: "This is responsibility.", 2: "This is accountability." },
      why: "Power is the ability to influence what others do. It can come from a post, from rewards or sanctions, from expertise or from personal appeal.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-03", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "According to French and Raven, match each person to the base of power they mainly use.",
      rows: [
        "A sales director who can award bonuses",
        "An IT specialist whose advice everyone follows because of her know-how",
        "A popular colleague whom others admire and want to please",
        "A manager who can issue formal warnings"
      ],
      cols: ["Reward", "Coercive", "Expert", "Referent"],
      answer: [0, 2, 3, 1],
      why: "Reward power comes from giving benefits, coercive from the ability to punish, expert from knowledge others need, and referent from personal appeal.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-04", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Ruth, finance manager at Penhallow Ltd, delegates the monthly payroll to her assistant, Dev. One month Dev makes an error that overpays staff. Which statement is correct?",
      options: [
        "Only Dev is answerable, because the task was delegated",
        "Ruth's authority over payroll has passed permanently to Dev",
        "Ruth remains accountable to her superior for the payroll",
        "The delegation was invalid because Ruth kept accountability"
      ],
      answer: 2,
      wrong: { 0: "Dev answers to Ruth, but Ruth still answers upwards for the result.", 1: "Delegated authority can be withdrawn; it is not given away for good.", 3: "Keeping accountability is normal in delegation; it does not make it invalid." },
      why: "Delegation passes authority to do the work, but the manager who delegates stays accountable to their own superior for the outcome.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-05", o: "d1c", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following can a manager pass to a subordinate by delegating?",
      options: ["Authority to decide within set limits", "The day-to-day work of a task", "Ultimate accountability for the result"],
      answer: [0, 1],
      wrong: { 2: "The manager stays accountable to their own superior for delegated work." },
      why: "Delegation hands over a task and the authority needed to do it. Accountability for the result stays with the manager who delegated.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-06", o: "d1c", type: "mc", marks: 1, diff: 2,
      stem: "Staff authority is the right to ________.\nWhich words correctly complete this sentence?",
      options: ["command subordinates in the chain", "impose procedures on other departments", "give advice to other managers"],
      answer: 2,
      wrong: { 0: "This is line authority.", 1: "This is functional authority." },
      why: "Staff authority is advisory: a specialist may advise line managers, who are free to accept or reject the advice.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-07", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A person can have power without having authority.\n2. A manager's authority should be matched to the responsibility given.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: authority should match responsibility.", 1: "Statement 1 is also correct: experts and informal leaders have power without a post.", 3: "Both statements are correct." },
      why: "Power can come from expertise or personal appeal with no formal authority. Fayol held that authority and responsibility should go together, so people can do what they are held responsible for.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-08", o: "d1c", type: "mc", marks: 1, diff: 2,
      stem: "The HR department of Oakhurst Bank sets the interview procedure that every branch manager must follow when recruiting. This is an example of:",
      options: ["line authority", "functional authority", "staff authority"],
      answer: 1,
      wrong: { 0: "HR is not in the branch managers' chain of command.", 2: "Staff authority is only advisory, but here the procedure must be followed." },
      why: "Functional authority is a specialist department's right to impose rules and procedures in its own field on managers in other departments.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-09", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a sound principle of delegation?",
      rows: [
        "Give the subordinate enough authority to do the task",
        "Avoid checking progress, so as to show trust",
        "Define the task and the results expected clearly",
        "Delegate only the tasks the manager dislikes"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Good delegation defines the task and results, gives matching authority and agrees checkpoints. Not checking at all leaves the manager unable to answer for the work; choosing tasks by dislike ignores the subordinate's ability and development.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-10", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why a manager may be reluctant to delegate?",
      options: [
        "Fear that the subordinate will do the job badly or slowly",
        "A wish to keep control of work they enjoy",
        "Lack of trust in the subordinate's ability",
        "A wish to free time for planning and higher-level work"
      ],
      answer: 3,
      wrong: { 0: "Fear of poor work is a common reason for holding back.", 1: "Wanting to keep enjoyable work is a common reason for holding back.", 2: "Lack of trust is a common reason for holding back." },
      why: "Freeing time for planning is a reason to delegate, not to hold back. Fear of poor work, lack of trust and a wish for control all make managers reluctant.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-11", o: "d1c", type: "mc", marks: 1, diff: 1,
      stem: "Line authority is the authority a manager has over subordinates in the direct chain of command. Is this statement true or false?",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "This is the definition of line authority." },
      why: "Line authority runs down the chain of command from superior to subordinate. Staff authority advises, and functional authority imposes rules in a specialism.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-12", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Kofi is a project coordinator at Ashby Construction. He has been told to make sure a site is finished on time, but he has no right to hire subcontractors, order materials or direct the site staff. Which describes his position?",
      options: [
        "He has authority without responsibility",
        "He has responsibility without matching authority",
        "He has been given functional authority",
        "He holds referent power over the site staff he works with"
      ],
      answer: 1,
      wrong: { 0: "It is the reverse: he has a duty but no rights to act.", 2: "Functional authority would let him impose rules on others, which he cannot do.", 3: "Nothing suggests staff follow him because they admire him." },
      why: "Kofi is held responsible for an outcome without the authority to act on it. Authority should match responsibility, or the person cannot do the job.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-13", o: "d1c", type: "mc", marks: 1, diff: 1,
      stem: "According to French and Raven, ________ power rests on a person's formal position in the organisation.\nWhich word correctly completes this sentence?",
      options: ["legitimate", "referent", "expert"],
      answer: 0,
      wrong: { 1: "Referent power comes from personal appeal.", 2: "Expert power comes from knowledge or skill others need." },
      why: "Legitimate power is accepted because of the post a person holds; it is close to the idea of formal authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-14", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are benefits of delegation?",
      options: [
        "It frees managers to focus on planning and higher-level work",
        "It develops subordinates' skills and prepares them for promotion",
        "It removes the manager's accountability for routine work",
        "It ensures decisions are taken further up the hierarchy",
        "It removes the need to train staff"
      ],
      answer: [0, 1],
      wrong: { 2: "The manager stays accountable for delegated work.", 3: "Delegation pushes decisions down the hierarchy, not up.", 4: "Delegation often needs training so the subordinate can do the task." },
      why: "Delegation lightens the manager's load, freeing time for planning, and gives subordinates experience that develops them. Accountability stays with the manager.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-15", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Greta is a laboratory technician at Fenwick Labs with no management post. She is warm and widely admired, and colleagues happily follow her suggestions because they like her and want her approval. According to French and Raven, which base of power is Greta using?",
      options: ["Legitimate power", "Reward power", "Coercive power", "Referent power"],
      answer: 3,
      wrong: { 0: "Legitimate power comes from a formal post, which Greta does not hold.", 1: "Greta cannot give pay rises or other rewards.", 2: "Greta has no means of punishing anyone." },
      why: "Referent power comes from personal appeal: people follow someone they admire and want to please, whatever post that person holds.",
      rev: ['solve', 'fact']
    },
    // d1d: Adair, Fiedler and Bennis
    {
      id: "d1d-01", o: "d1d", type: "mc", marks: 1, diff: 1,
      stem: "Adair's model of leadership is known as ________ leadership.\nWhich word correctly completes this sentence?",
      options: ["contingency", "action-centred", "transformational"],
      answer: 1,
      wrong: { 0: "The contingency approach to leadership is linked with Fiedler.", 2: "Transformational leadership is a different model, not Adair's." },
      why: "Adair's action-centred leadership treats leadership as meeting three overlapping needs: task, team and individual.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-02", o: "d1d", type: "mr", marks: 2, diff: 1,
      stem: "According to Adair, which TWO of the following are among the three areas of need that a leader must meet?",
      options: ["Task needs", "Team needs", "Shareholder needs", "Position power", "Self-actualisation"],
      answer: [0, 1],
      wrong: { 2: "Shareholders are not one of Adair's three circles.", 3: "Position power is one of Fiedler's situational variables.", 4: "Self-actualisation is the top of Maslow's hierarchy of needs." },
      why: "Adair's three overlapping circles are the task, the team and the individual; the leader must balance all three.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-03", o: "d1d", type: "mc", marks: 1, diff: 2,
      stem: "According to Fiedler, a leader who still describes their least preferred co-worker favourably is likely to be:",
      options: ["task-oriented", "relationship-oriented", "laissez-faire"],
      answer: 1,
      wrong: { 0: "Task-oriented leaders rate their least preferred co-worker harshly (low LPC).", 2: "Laissez-faire is not one of Fiedler's two types of leader." },
      why: "A high LPC score, rating even the least liked co-worker kindly, shows a relationship-oriented, psychologically close leader.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-04", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "According to Fiedler, is each of the following a variable that decides how favourable a situation is to the leader?",
      rows: ["Leader-member relations", "Task structure", "Position power", "Concern for people"],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 1],
      why: "Fiedler's three situational variables are leader-member relations, task structure and position power. Concern for people is one axis of Blake and Mouton's grid.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-05", o: "d1d", type: "mc", marks: 2, diff: 3,
      stem: "Sian takes over a failing depot at Marlow Freight. The staff distrust her, the work has no clear procedures, and she has no power to hire, fire or award bonuses. According to Fiedler, which kind of leader would do best here?",
      options: [
        "A relationship-oriented leader, as the team needs support",
        "A task-oriented leader, as the situation is very unfavourable",
        "A relationship-oriented leader, as the situation is moderately favourable",
        "Any kind of leader, as Fiedler held the situation does not matter"
      ],
      answer: 1,
      wrong: { 0: "Fiedler matched style to favourability, not to how much support a team seems to need.", 2: "Poor relations, low task structure and weak power make the situation very unfavourable, not moderate.", 3: "Fiedler's theory is a contingency theory: the situation is central." },
      why: "All three variables are unfavourable. Fiedler found task-oriented (low LPC) leaders do best in very favourable and very unfavourable situations.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-06", o: "d1d", type: "mc", marks: 1, diff: 1,
      stem: "Bennis argued that managers do things right, while leaders ________.\nWhich words correctly complete this sentence?",
      options: ["do things efficiently", "follow the agreed plan", "do the right thing"],
      answer: 2,
      wrong: { 0: "Doing things efficiently is close to doing things right, which Bennis gave to managers.", 1: "Following the plan is administration, which Bennis linked with managers." },
      why: "Bennis contrasted the manager, who does things right (efficiently, by the rules), with the leader, who does the right thing (chooses the right direction).",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-07", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Fiedler believed a leader can easily change style to fit each new situation.\n2. Fiedler suggested matching the leader to the situation, or changing the situation.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: Fiedler saw style as fairly fixed.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: Fiedler's advice follows from style being fixed." },
      why: "Fiedler saw a leader's style as a stable part of personality, measured by the LPC score. So organisations should place leaders where their style fits, or change the situation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-08", o: "d1d", type: "mc", marks: 1, diff: 1,
      stem: "According to Bennis, which question is a leader more likely to ask than a manager?",
      options: ["How will this be done?", "Why are we doing this?", "When will this be finished?"],
      answer: 1,
      wrong: { 0: "Bennis said managers ask how.", 2: "Bennis said managers ask when." },
      why: "Bennis: the manager asks how and when; the leader asks what and why, questioning the direction rather than the method.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-09", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "According to Bennis, match each description to a manager or a leader.",
      rows: ["Relies on control", "Inspires trust", "Challenges the status quo", "Keeps an eye on the bottom line"],
      cols: ["Manager", "Leader"],
      answer: [0, 1, 1, 0],
      why: "Bennis's manager relies on control, accepts the status quo and watches the bottom line. His leader inspires trust, challenges the status quo and watches the horizon.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-10", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about Adair's model is FALSE?",
      options: [
        "The three areas of need overlap, so neglecting one affects the others",
        "The leader's job is to balance task, team and individual needs",
        "Leadership is treated as a set of functions that can be learned",
        "The leader should concentrate on the task and ignore individuals"
      ],
      answer: 3,
      wrong: { 0: "This is true: Adair drew the needs as overlapping circles.", 1: "This is true: balancing the three is the core of the model.", 2: "This is true: Adair saw leadership as learnable functions such as planning and supporting." },
      why: "Adair held that the leader must meet individual needs as well as task and team needs; neglecting individuals weakens the team and so the task.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-11", o: "d1d", type: "mc", marks: 1, diff: 1,
      stem: "Fiedler's theory is a contingency approach: the most effective style depends on the situation. Is this statement true or false?",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "Fiedler's model is the best-known contingency theory of leadership." },
      why: "Fiedler argued that no style is best everywhere: effectiveness depends on how favourable the situation is to the leader.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-12", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Lucas led the launch of a new game at Thornby Games. The deadline was met and the team worked well together, but two experienced designers then resigned, saying nobody had helped them develop their own skills or recognised their personal contribution. According to Adair, which need did Lucas neglect?",
      options: ["Task needs", "Team needs", "Individual needs", "Situational needs"],
      answer: 2,
      wrong: { 0: "The task was achieved: the deadline was met.", 1: "The team worked well together, so team needs were met.", 3: "Situational needs are not one of Adair's three circles." },
      why: "Adair's individual circle covers each member's development, recognition and personal needs. Lucas met the task and team needs but not these.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-13", o: "d1d", type: "mc", marks: 1, diff: 2,
      stem: "In Fiedler's model, ________ is the most important factor in how favourable a situation is to the leader.\nWhich words correctly complete this sentence?",
      options: ["position power", "task structure", "leader-member relations"],
      answer: 2,
      wrong: { 0: "Position power is one of the three variables, but Fiedler weighted it least.", 1: "Task structure is one of the three variables, but Fiedler weighted it below relations." },
      why: "Fiedler ranked leader-member relations first, then task structure, then position power.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-14", o: "d1d", type: "mr", marks: 2, diff: 3,
      stem: "According to Fiedler, in which TWO of the following situations do task-oriented leaders do best?",
      options: [
        "Very favourable to the leader",
        "Moderately favourable to the leader",
        "Very unfavourable to the leader",
        "Any situation in which the team needs personal support",
        "Any situation in which the leader is well liked"
      ],
      answer: [0, 2],
      wrong: { 1: "Relationship-oriented leaders do best in moderately favourable situations.", 3: "Fiedler judged situations by favourability, not by a team's need for support.", 4: "Good relations are only one of three variables; liking alone does not fix the best style." },
      why: "Fiedler found task-oriented (low LPC) leaders most effective at both extremes, very favourable and very unfavourable, and relationship-oriented leaders in between.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-15", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Lena, chief executive of Quarry Lane Ltd, sets out a bold new vision, questions long-held assumptions and wins her staff's trust. Her deputy, Ewan, runs the systems, keeps a close watch on budgets and keeps operations steady. Using Bennis's distinction, which statement is correct?",
      options: [
        "Both act mainly as managers",
        "Lena acts as a manager and Ewan as a leader",
        "Both act mainly as leaders",
        "Lena acts as a leader and Ewan as a manager"
      ],
      answer: 3,
      wrong: { 0: "Lena innovates and inspires trust, which Bennis linked with leaders.", 1: "It is the other way round.", 2: "Ewan maintains, controls and watches the bottom line, which Bennis linked with managers." },
      why: "Bennis's leader innovates, inspires trust and challenges the status quo; his manager administers, maintains and relies on control.",
      rev: ['solve', 'fact']
    },
    // d1e: Ashridge styles and Blake and Mouton's grid
    {
      id: "d1e-01", o: "d1e", type: "mc", marks: 1, diff: 1,
      stem: "In the Ashridge model, a manager who makes a decision and then explains the reasons to persuade staff to accept it is using the ________ style.\nWhich word correctly completes this sentence?",
      options: ["tells", "sells", "consults"],
      answer: 1,
      wrong: { 0: "In tells the manager gives instructions without trying to persuade.", 2: "In consults the manager asks for views before deciding." },
      why: "In the sells style the manager still decides alone but explains the reasons, to win staff over.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-02", o: "d1e", type: "mc", marks: 1, diff: 2,
      stem: "The Ashridge studies found that staff most preferred which style of management?",
      options: ["Joins", "Tells", "Consults"],
      answer: 2,
      wrong: { 0: "Joins hands the decision to the group; staff preferred the manager to decide after hearing them.", 1: "Tells involves staff least of all the styles." },
      why: "Staff in the Ashridge studies most preferred the consults style, in which the manager seeks their views but takes the decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-03", o: "d1e", type: "match", marks: 2, diff: 2,
      stem: "Match each manager's words to the Ashridge style they show.",
      rows: [
        "\"I have decided what we will do, and here are your instructions.\"",
        "\"I would like your views before I make my decision.\"",
        "\"Let us decide together, and I will go with the group's choice.\"",
        "\"I have decided, and let me explain why it is good for all of us.\""
      ],
      cols: ["Tells", "Sells", "Consults", "Joins"],
      answer: [0, 2, 3, 1],
      why: "Tells: decide and instruct. Sells: decide and persuade. Consults: seek views, then decide. Joins: decide together, the group's view stands.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-04", o: "d1e", type: "mc", marks: 1, diff: 1,
      stem: "On Blake and Mouton's managerial grid, the 1,9 position is known as ________ management.\nWhich words correctly complete this sentence?",
      options: ["country club", "impoverished", "task"],
      answer: 0,
      wrong: { 1: "Impoverished management is 1,1.", 2: "Task management is 9,1." },
      why: "The first number is concern for production and the second concern for people: 1,9 is low production, high people, called country club management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-05", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Rafael, a manager at Linton Print, pushes hard for output, sets tight deadlines and takes no interest in his staff's views or welfare. Where would Blake and Mouton place him on the managerial grid?",
      options: ["1,1 impoverished", "1,9 country club", "9,1 task management", "5,5 middle of the road"],
      answer: 2,
      wrong: { 0: "Rafael shows high concern for production, not low.", 1: "1,9 is high concern for people and low for production, the reverse of Rafael.", 3: "Rafael is at the extremes, not balanced at a moderate level." },
      why: "High concern for production (9) with low concern for people (1) is 9,1 task management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-06", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Blake and Mouton saw 5,5 middle of the road management as the ideal.\n2. The managerial grid measures concern for profit against concern for customers.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: they saw 9,9 team management as the ideal.", 1: "Statement 2 is wrong: the axes are concern for production and concern for people.", 2: "Both statements are wrong." },
      why: "The grid plots concern for production against concern for people, and Blake and Mouton saw 9,9 team management, not the 5,5 compromise, as most effective.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-07", o: "d1e", type: "mr", marks: 1, diff: 1,
      stem: "According to Blake and Mouton, which TWO of the following are the dimensions of the managerial grid?",
      options: ["Concern for production", "Concern for the situation", "Concern for people"],
      answer: [0, 2],
      wrong: { 1: "The situation is central to contingency theories such as Fiedler's, not to the grid." },
      why: "The managerial grid scores managers from 1 to 9 on concern for production and on concern for people.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-08", o: "d1e", type: "mc", marks: 1, diff: 2,
      stem: "In the Ashridge studies, staff held the least favourable views of managers whose style they could not see as consistent. Is this statement true or false?",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "Ashridge found inconsistency mattered: staff disliked managers with no clear, consistent style." },
      why: "Besides a preference for consults, the Ashridge studies found staff were least happy with managers who did not show a consistent style.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-09", o: "d1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about Blake and Mouton's grid true or false?",
      rows: [
        "Country club management puts output before staff welfare",
        "9,1 means high concern for production and low concern for people",
        "1,1 impoverished management shows little concern for either",
        "9,9 team management relies on committed people working towards shared goals"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Country club (1,9) puts people's comfort before output. 9,1 is task management, 1,1 impoverished, and 9,9 team management unites high output with commitment.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-10", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Joanna, studio manager at Pellow Studios, must choose a new office layout. She sets out the options for her team, discusses them openly and agrees beforehand to go with whatever the team decides. Which Ashridge style is she using?",
      options: ["Tells", "Sells", "Consults", "Joins"],
      answer: 3,
      wrong: { 0: "In tells she would decide and instruct the team.", 1: "In sells she would decide and then persuade the team.", 2: "In consults she would hear views but make the final decision herself." },
      why: "In the joins style the manager and team decide together and the manager accepts the group's decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-11", o: "d1e", type: "mc", marks: 1, diff: 1,
      stem: "The Ashridge style that involves staff least in decisions is ________.\nWhich word correctly completes this sentence?",
      options: ["tells", "sells", "joins"],
      answer: 0,
      wrong: { 1: "In sells the manager at least explains the decision to staff.", 2: "Joins involves staff most: the group decides." },
      why: "The styles run from least to most staff involvement: tells, sells, consults, joins.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-12", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "For which of the following decisions is a joins style LEAST suitable?",
      options: [
        "Evacuating a building in an emergency",
        "Planning the team's own holiday rota",
        "Choosing how to arrange a shared office",
        "Agreeing improvement ideas with skilled staff"
      ],
      answer: 0,
      wrong: { 1: "A rota affecting everyone can be agreed by the team.", 2: "A shared office suits a group decision that wins commitment.", 3: "Skilled staff have ideas to add, which suits joins." },
      why: "Joins takes time for discussion and agreement. An emergency needs an immediate decision and clear instructions, which suits a tells style.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-13", o: "d1e", type: "mc", marks: 1, diff: 1,
      stem: "On Blake and Mouton's grid, the 5,5 position is called:",
      options: ["team management", "middle of the road management", "impoverished management"],
      answer: 1,
      wrong: { 0: "Team management is 9,9.", 2: "Impoverished management is 1,1." },
      why: "5,5 is middle of the road: moderate concern for both production and people, settling for adequate output and morale.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-14", o: "d1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the Ashridge styles are correct?",
      options: [
        "In the sells style the manager has already made the decision",
        "In the consults style the team makes the final decision",
        "In the tells style the manager decides and expects instructions to be followed",
        "Joins is the style in which staff are involved least",
        "Staff in the studies most preferred the sells style"
      ],
      answer: [0, 2],
      wrong: { 1: "In consults the manager hears views but takes the final decision.", 3: "Joins involves staff most; tells involves them least.", 4: "Staff most preferred the consults style." },
      why: "Tells and sells both leave the decision with the manager; sells adds persuasion. Consults seeks views first, and joins lets the group decide.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-15", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Owen, a manager at Harbour Bakeries, makes sure his staff are always comfortable, avoids putting them under any pressure and never raises poor performance. His team are fond of him, but orders are often late. Where would Blake and Mouton place him on the grid?",
      options: ["9,9 team management", "1,9 country club management", "5,5 middle of the road", "1,1 impoverished management"],
      answer: 1,
      wrong: { 0: "Team management combines high concern for people with high concern for output, which Owen lacks.", 2: "Owen's concern for production is low, not moderate.", 3: "Owen shows high concern for people, not low." },
      why: "Low concern for production (1) with high concern for people (9) is 1,9, country club management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-16", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Agnieszka manages a laundry that cleans linen for three hospitals. Her diary for one week includes the four activities below. She wants to understand which of her roles takes most of her time.\nAccording to Mintzberg, match each activity to the managerial role it shows.",
      rows: [
        "Agreeing next year's price for detergent with a supplier",
        "Giving a local radio interview about a new hospital contract",
        "Deciding how next year's budget is split between the three sites",
        "Briefing her supervisors on new hygiene rules she has read about"
      ],
      cols: ["Spokesperson", "Disseminator", "Resource allocator", "Negotiator"],
      answer: [3, 0, 2, 1],
      why: "Bargaining over a price is the negotiator role. Speaking to outsiders for the unit is spokesperson. Sharing out the budget is resource allocator. Passing information to her own staff is disseminator.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-16", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Ines is a junior IT analyst at Corvin Wholesale with no staff of her own and no say over pay or promotion. She is the only person who understands the old stock system that runs the warehouse, so the operations director will not approve any change to stock procedures until Ines has given her view.\nAccording to French and Raven, which kind of power does Ines hold?",
      options: ["Legitimate", "Referent", "Expert", "Reward"],
      answer: 2,
      wrong: { 0: "Legitimate power comes from a post; Ines holds a junior one with no staff.", 1: "Referent power comes from personal appeal; the director defers to her knowledge.", 3: "Ines has no say over pay or promotion, so she holds no reward power." },
      why: "Expert power rests on knowledge that others need. Ines influences a director she has no authority over, because only she understands the system.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-17", o: "d1c", type: "mr", marks: 2, diff: 3,
      stem: "Marcus, a sales manager at Pell Engineering, delegates the preparation of a large tender to Leah, a senior sales executive. He does not tell the estimating team that she may ask them for cost figures, and they refuse her requests. The tender is submitted late and the client rejects it. The sales director holds Marcus to account.\nWhich TWO statements are correct?",
      options: [
        "Leah alone answers for the late tender",
        "Marcus remains accountable for the result",
        "Delegating ended Marcus's responsibility",
        "Leah lacked the authority the task needed",
        "The estimating team breached the scalar chain"
      ],
      answer: [1, 3],
      wrong: { 0: "Leah answers to Marcus for the task, but Marcus stays accountable to his own superior.", 2: "A manager who delegates remains accountable for the outcome.", 4: "The team acted within its normal lines of authority; the gap was Marcus's failure to give Leah authority." },
      why: "Delegation passes authority for a task, not the manager's accountability. Marcus stays answerable to the director, and he gave Leah too little authority to obtain the figures she needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-16", o: "d1d", type: "mc", marks: 2, diff: 3,
      stem: "Dov leads a small team that designs one-off museum exhibitions. The team likes and trusts him. Every exhibition is different, with no set method for the work, and Dov has no say over his team's pay, hiring or promotion, which head office decides.\nAccording to Fiedler, which kind of leader best suits this situation?",
      options: [
        "Task-oriented, as the task is unstructured",
        "Relationship-oriented, high LPC",
        "Task-oriented, low LPC",
        "Any leader, as style adapts to each case"
      ],
      answer: 1,
      wrong: { 0: "An unstructured task alone does not make the situation very unfavourable; with good relations it is moderate.", 2: "Task-oriented leaders do best in very favourable or very unfavourable situations, not moderate ones.", 3: "Fiedler held that a leader's style is fairly fixed, so the leader is matched to the situation." },
      why: "Good leader-member relations with an unstructured task and weak position power make a moderately favourable situation, where Fiedler found relationship-oriented (high LPC) leaders do best.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-16", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Mehmet, housekeeping manager at the Grand Quay Hotel, must choose a new rota system. He explains the three options to his team, asks for their views at a meeting and listens to the arguments for each. He then picks the option he thinks best, although most of the team preferred another.\nWhich Ashridge style does Mehmet use?",
      options: ["Tells", "Sells", "Joins", "Consults"],
      answer: 3,
      wrong: { 0: "A telling manager decides without asking staff for their views.", 1: "A selling manager decides first and then explains to win acceptance; Mehmet asks before deciding.", 2: "In joins, the manager accepts the group's decision; Mehmet overrides the team's choice." },
      why: "In the consults style the manager asks for staff views before deciding but keeps the final decision, as Mehmet does.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-17", o: "d1b", type: "match", marks: 2, diff: 3,
      stem: "Match each statement to the writer on management whose view it best reflects.",
      rows: [
        "Each employee should receive orders from one superior only",
        "Managers spend much of their day handling disturbances and negotiating, often in unplanned talks",
        "Workers should be trained in one method found by timing each step, and paid by output",
        "Managers should agree objectives with their staff and measure results against them"
      ],
      cols: ["Taylor", "Fayol", "Mintzberg", "Drucker"],
      answer: [1, 2, 0, 3],
      why: "Unity of command is one of Fayol's principles. Mintzberg observed managers' real, interrupted work and its decisional roles. Timed methods and piece rates are Taylor's scientific management. Management by objectives is Drucker's.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-18", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "The new chief executive of Brockley Biscuits reorganises the company. Every employee will report to one manager only, each product range will have a single plan and a single head, a clear line of authority will run from the board to the shop floor, and experienced staff are offered longer contracts so that they stay.\nWhose principles is the chief executive mainly applying?",
      options: ["Taylor", "Mintzberg", "Drucker", "Fayol"],
      answer: 3,
      wrong: { 0: "Taylor studied the best way to do each task, not the structure of authority.", 1: "Mintzberg described what managers actually do; he did not set principles of organisation.", 2: "Drucker stressed objectives and measuring performance, not the chain of authority." },
      why: "One boss each, one plan per objective, the scalar chain and stability of tenure are among Fayol's 14 principles of management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-19", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "The managing director of Linwood Seeds asks each of her managers to agree a few measurable objectives with her, and then to agree objectives with each of their own staff. Results are measured against these every quarter, and managers are expected to spend time coaching their people so that they can take on more.\nWhose ideas about the work of a manager does this most closely follow?",
      options: ["Fayol", "Taylor", "Drucker", "Mintzberg"],
      answer: 2,
      wrong: { 0: "Fayol's functions include planning and controlling, but management by objectives is Drucker's idea.", 1: "Taylor set one best method for each task; he did not agree objectives with workers.", 3: "Mintzberg described managers' roles from observation; he did not propose objective setting." },
      why: "Drucker's manager sets objectives, organises, motivates and communicates, measures performance and develops people, and he promoted management by objectives.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-20", o: "d1b", type: "mc", marks: 1, diff: 2,
      stem: "The writer who based his account of management on watching real managers at work, rather than on describing how they ought to manage, was ________.\nWhich word correctly completes this sentence?",
      options: ["Fayol", "Mintzberg", "Taylor"],
      answer: 1,
      wrong: { 0: "Fayol set out what management should consist of, from his own experience: a classical, prescriptive view.", 2: "Taylor studied workers' tasks to find the best method, not what managers do." },
      why: "Mintzberg observed managers and found their work brief, varied and fragmented, far from the orderly picture of the classical writers such as Fayol.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-17", o: "d1d", type: "match", marks: 2, diff: 3,
      stem: "Match each statement to the writer on leadership whose view it best reflects.",
      rows: [
        "A leader's style is fairly fixed, so place leaders where the situation suits them",
        "A leader must keep the needs of the job, the group and each member in balance",
        "Leaders ask what and why; managers ask how and when",
        "A manager's concern for output and concern for people can each be scored from 1 to 9"
      ],
      cols: ["Adair", "Fiedler", "Bennis", "Blake and Mouton"],
      answer: [1, 0, 2, 3],
      why: "Matching a fixed style to the situation is Fiedler's contingency approach. Task, team and individual needs are Adair's three circles. Bennis contrasted leaders with managers. Two 1-9 scales make Blake and Mouton's managerial grid.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-18", o: "d1d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Fiedler held that a good leader changes style to suit each new situation.\n(2) Adair held that leadership functions such as planning, briefing and supporting can be learned.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is true.", 2: "Statement 1 is false: Fiedler saw style as fairly fixed, so the leader is matched to the situation.", 3: "Statement 2 is true: Adair saw leadership as functions that can be learned." },
      why: "Fiedler believed style is fairly fixed, so leaders should be matched to situations or the situation changed. Adair's action-centred leadership treats leadership as learnable functions.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-17", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Carys has just become head of the parks team at Dunmore Council. On a course she reads a study that ranks managers' styles by how far they involve staff in decisions, from deciding alone to deciding together with the team. The study found that staff most preferred managers who asked for their views before deciding.\nWhich study has Carys read?",
      options: ["Blake and Mouton", "Fiedler", "Adair", "Ashridge"],
      answer: 3,
      wrong: { 0: "Blake and Mouton score concern for production and for people, not how far staff share decisions.", 1: "Fiedler matched task- or relationship-oriented leaders to situations.", 2: "Adair described the task, team and individual needs a leader must meet." },
      why: "The Ashridge studies set out tells, sells, consults and joins, in order of rising staff involvement, and found staff preferred the consults style.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-18", o: "d1e", type: "mc", marks: 2, diff: 3,
      stem: "A training consultant at Holbeck Bank rates each branch manager on two separate scales: how much they care about meeting sales targets and how much they care about their staff. One manager scores high on the first and low on the second, and is told to aim for high scores on both.\nWhose model is the consultant using?",
      options: ["Ashridge", "Blake and Mouton", "Fiedler", "Adair"],
      answer: 1,
      wrong: { 0: "Ashridge ranks styles by how far staff share decisions, on one scale.", 2: "Fiedler's LPC score places a leader on one scale, task or relationship, and he saw style as fixed rather than to be improved.", 3: "Adair's three circles are areas of need, not scores on two scales." },
      why: "Blake and Mouton's managerial grid scores concern for production and concern for people from 1 to 9 each; this manager is near 9,1 and is pointed to the 9,9 ideal.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1e-19", o: "d1e", type: "match", marks: 2, diff: 2,
      stem: "According to Blake and Mouton's managerial grid, are the following statements true or false? (The first number is concern for production, the second concern for people.)",
      rows: [
        "A 1,1 manager shows low concern for both production and people",
        "A 9,9 manager shows high concern for both production and people",
        "A 9,1 manager shows high concern for production and low concern for people"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0],
      why: "All three are true. On the grid 1,1 is impoverished management, 9,9 team management and 9,1 task (authority-compliance) management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-21", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "Mintzberg grouped a manager's roles as interpersonal, informational and decisional. Which TWO of the following are decisional roles?",
      options: [
        "Disseminator",
        "Negotiator",
        "Figurehead",
        "Resource allocator"
      ],
      answer: [1, 3],
      wrong: { 0: "Disseminator, passing information on to staff, is an informational role.", 2: "Figurehead, carrying out ceremonial duties, is an interpersonal role." },
      why: "Mintzberg's decisional roles are entrepreneur, disturbance handler, resource allocator and negotiator.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d1-01", area: "d", o: ["d1b", "d1c"],
      scenario: "Nadine is production manager at Kelso Components. Her diary for one week: on Monday she shows a party of visiting school pupils round the factory and presents long-service awards. On Tuesday she reads trade reports and data on competitors' new products. On Wednesday she decides how to split the year's maintenance budget between the two production lines. On Thursday she meets the trade union representative to agree overtime rates. On Friday she delegates the weekly production schedule to her supervisor, Ben, giving him the right to move staff between shifts, within limits she sets, and agreeing to review the schedule with him each Monday.",
      items: [
        {
          id: "mtq-d1-01-1", type: "match", marks: 2, diff: 2,
          stem: "According to Mintzberg, match each of Nadine's activities to the group of managerial roles it belongs to.",
          rows: ["Monday: the school visit and long-service awards", "Tuesday: reading trade reports and competitor data", "Wednesday: splitting the maintenance budget", "Thursday: agreeing overtime rates with the union"],
          cols: ["Interpersonal", "Informational", "Decisional"],
          answer: [0, 1, 2, 2],
          why: "Ceremonial duties are the figurehead role (interpersonal). Scanning information is the monitor role (informational). Dividing the budget is resource allocator and bargaining with the union is negotiator, both decisional.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-2", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO of the following statements about Nadine's delegation to Ben are correct?",
          options: [
            "Once delegated, the schedule is no longer any concern of Nadine's",
            "Nadine remains accountable to her own manager for the schedule",
            "Ben's right to move staff is an example of staff authority",
            "Nadine should have given Ben the task but no authority, to keep control",
            "Ben now has authority to move staff between shifts within the limits set",
            "Ben's right to move staff comes from referent power"
          ],
          answer: [1, 4],
          wrong: { 0: "The manager who delegates stays accountable and should monitor the work, as the Monday reviews do.", 2: "Staff authority only advises; Ben can direct staff, which is line authority delegated to him.", 3: "Authority should match responsibility, or Ben could not do the task.", 5: "His right comes from delegated formal authority, not from personal appeal." },
          why: "Delegation gave Ben the authority he needs, within limits, while Nadine stays accountable upwards and keeps checkpoints through the weekly review.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d1-02", area: "d", o: ["d1d", "d1e"],
      scenario: "Four managers at Ferncliff Software describe how they work.\nAva: \"I keep my head down, pass on what head office sends and leave the team to get on with it.\"\nBilal: \"Deadlines are deadlines. If people don't like the pace, that is their problem.\"\nCarys: \"If the team are happy, the work will sort itself out. I never push them.\"\nDeclan: \"I set stretching targets with the team, and we agree together how to meet them.\"\nFerncliff now needs someone to lead a rescue project. The client is threatening to cancel, the work is poorly defined, the team distrusts management, and the project leader will have little formal power over its members.",
      items: [
        {
          id: "mtq-d1-02-1", type: "match", marks: 2, diff: 2,
          stem: "Using Blake and Mouton's managerial grid, match each manager to the position their words suggest.",
          rows: ["Ava", "Bilal", "Carys", "Declan"],
          cols: ["1,1 Impoverished", "1,9 Country club", "9,1 Task", "9,9 Team"],
          answer: [0, 2, 1, 3],
          why: "Ava shows little concern for output or people (1,1). Bilal puts output first and ignores people (9,1). Carys puts people's comfort first (1,9). Declan joins high targets with team commitment (9,9).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-02-2", type: "mr", marks: 2, diff: 3,
          stem: "According to Fiedler, which TWO of the following statements about the rescue project are correct?",
          options: [
            "The situation is moderately favourable to the leader",
            "Task structure on the project is high",
            "The situation is very unfavourable to the leader",
            "A relationship-oriented (high LPC) leader would do best",
            "A task-oriented (low LPC) leader would do best",
            "The chosen leader should simply change their style to suit the project"
          ],
          answer: [2, 4],
          wrong: { 0: "Poor relations, an unclear task and weak position power make it very unfavourable, not moderate.", 1: "The work is poorly defined, so task structure is low.", 3: "Fiedler found relationship-oriented leaders do best in moderately favourable situations.", 5: "Fiedler saw style as fairly fixed: choose the leader to fit, or change the situation." },
          why: "All three of Fiedler's variables are unfavourable, so the situation is very unfavourable, where task-oriented (low LPC) leaders perform best.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
