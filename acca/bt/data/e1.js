// ACCA BT part E1: Personal effectiveness. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).e1 = {
  lessons: {
    e1a: {
      cap: "Manage your time",
      tldr: "Sort tasks by urgency and importance, set SMART objectives, plan and delegate, and use technology without letting it distract you.",
      icon: "target",
      points: [
        { h: "Why it matters", t: "Time is limited and cannot be stored. Managing it well means doing the **right tasks** first, meeting deadlines and leaving room for work that adds most value, with less stress." },
        { h: "Urgent or important", t: "**Urgent** tasks need attention soon (a deadline is close). **Important** tasks matter to your key objectives. The two are different: a task can be one, both or neither." },
        { h: "The four quadrants", t: "Urgent and important: **do now**. Important, not urgent: **plan and schedule**. Urgent, not important: **delegate**. Neither: **drop** or leave until last. Most value lies in the planned quadrant." },
        { h: "SMART objectives", t: "Clear personal objectives guide priorities. **Specific** (exactly what), **Measurable** (how you will know), **Achievable** (possible with the resources), **Relevant** (supports wider goals), **Time-bound** (by when)." },
        { h: "Planning", t: "Write a **to-do list**, rank it, and plan the day and week in a **schedule**. Break big jobs into smaller steps with their own deadlines, and allow time for the unexpected." },
        { h: "Delegating", t: "Pass suitable tasks to others with the **authority** to do them, clear instructions and a deadline. The manager keeps **accountability** for the result, so checks progress." },
        { h: "Barriers", t: "**Interruptions** (calls, visitors, messages), unclear objectives, **procrastination**, **perfectionism**, not delegating, being unable to **say no**, long or needless meetings and a disorganised desk or files." },
        { h: "Technology: help and hindrance", t: "**Helps**: shared calendars, reminders, task and project apps, searchable files, remote working. **Hinders**: **information overload**, constant alerts, an always-on culture and time lost to distractions." }
      ],
      visual: {
        kind: "matrix", title: "The urgent/important grid",
        x: { label: "Urgency", low: "Not urgent", high: "Urgent" },
        y: { label: "Importance", low: "Not important", high: "Important" },
        cells: {
          tl: { h: "Plan and schedule", t: "Important, not urgent: set time aside for it" },
          tr: { h: "Do now", t: "Important and urgent: deal with it first" },
          bl: { h: "Drop", t: "Neither: cut it or leave it till last" },
          br: { h: "Delegate", t: "Urgent, not important: pass it to someone else" }
        }
      },
      terms: [
        { t: "Prioritising", d: "Putting tasks in order so that the most valuable and pressing ones are done first." },
        { t: "Urgent task", d: "A task that needs attention soon because its deadline is close." },
        { t: "Important task", d: "A task that contributes to a person's or the organisation's key objectives." },
        { t: "SMART objective", d: "An objective that is specific, measurable, achievable, relevant and time-bound." },
        { t: "Delegation", d: "Giving another person the authority to carry out a task while the delegator stays accountable for it." },
        { t: "Information overload", d: "Receiving more information than a person can take in and use, which slows decisions." }
      ],
      example: {
        scenario: "Nadia, an assistant accountant at Fenwick Tools, starts Monday with five jobs: a bank query that must be answered by noon, the month-end report due Friday, booking a room for a routine meeting today, a three-month plan to learn the new ledger system, and sorting old trade magazines.",
        steps: [
          "Bank query: urgent and important, so do it first.",
          "Month-end report: important and due soon, so schedule time today and tomorrow.",
          "Ledger training: important, not urgent, so plan sessions in her diary now.",
          "Room booking: urgent but not important to her objectives, so delegate it to the office assistant.",
          "Magazines: neither, so drop it."
        ],
        answer: "Sorting by urgency and importance puts the bank query first and protects time for the report and the training, which add the most value."
      },
      traps: [
        { wrong: "Urgent means important.", right: "Urgency is about time; importance is about objectives. A task can be urgent and trivial." },
        { wrong: "Delegating hands over accountability.", right: "Authority passes to the other person; the delegator stays accountable for the result." },
        { wrong: "Important tasks can wait because they are not urgent.", right: "Plan and schedule them, or they become urgent crises later." },
        { wrong: "More technology always saves time.", right: "Alerts, email volume and an always-on culture can waste time and raise stress." },
        { wrong: "Perfectionism is good time management.", right: "Spending too long polishing minor work leaves less time for important tasks." }
      ],
      check: {
        q: "A task that matters to your key objectives but has no close deadline belongs in which quadrant?",
        options: ["Plan and schedule", "Do now", "Delegate"],
        answer: 0,
        why: "Important but not urgent tasks should be planned and given time in the diary before they become urgent."
      }
    }
  },
  questions: [
    {
      id: "e1a-01", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "A task that must be done today but adds little to a person's key objectives is ________.\nWhich words correctly complete this sentence?",
      options: ["urgent but not important", "important but not urgent", "neither urgent nor important"],
      answer: 0,
      wrong: { 1: "It has a close deadline, so it is urgent; it adds little, so it is not important.", 2: "A deadline of today makes it urgent." },
      why: "Urgency depends on time (a deadline today), importance on the contribution to objectives (little here). So the task is urgent but not important, a candidate for delegation.",
      rev: []
    },
    {
      id: "e1a-02", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "In a SMART objective, what does the letter T stand for?",
      options: ["Tested", "Targeted", "Time-bound"],
      answer: 2,
      wrong: { 0: "Testing is not one of the SMART criteria; measurable covers checking results.", 1: "Targeted is not a SMART criterion; specific covers what is aimed at." },
      why: "SMART stands for specific, measurable, achievable, relevant and time-bound. Time-bound means the objective states when it must be achieved.",
      rev: []
    },
    {
      id: "e1a-03", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the urgent/important grid true or false?",
      rows: [
        "A task that is urgent but not important is a good candidate for delegation",
        "A task that is important but not urgent can safely be left until it becomes urgent",
        "A task that is neither urgent nor important should be dropped or left until last",
        "A task is either urgent or important, never both"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Urgent, unimportant tasks can be delegated; tasks that are neither can be dropped. Important tasks should be planned before they become crises, and a task can be both urgent and important (do now).",
      rev: []
    },
    {
      id: "e1a-04", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Priya is a management accountant at Calder Foods. Her manager has asked her to prepare next year's departmental budget, which is central to her role and is due in three months. She has no other pressing work this week. Using the urgent/important grid, what should Priya do with the budget task?",
      options: ["Do it now, before anything else", "Plan and schedule time for it", "Delegate it to a junior colleague", "Drop it until it becomes urgent"],
      answer: 1,
      wrong: { 0: "The deadline is three months away, so the task is not urgent.", 2: "Delegation suits urgent tasks of low importance; this one is central to her role.", 3: "Important tasks should not be dropped; waiting would turn it into a crisis." },
      why: "The budget is important (central to her objectives) but not urgent (three months away). Important, non-urgent work should be planned and given time in the schedule.",
      rev: []
    },
    {
      id: "e1a-05", o: "e1a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are barriers to effective time management?",
      options: ["Frequent unplanned interruptions", "Being unable to refuse extra requests", "Keeping a ranked daily to-do list"],
      answer: [0, 1],
      wrong: { 2: "A ranked to-do list is a planning aid that helps time management." },
      why: "Interruptions break concentration and waste time, and failing to say no fills the day with other people's work. Both are classic barriers to managing time well.",
      rev: []
    },
    {
      id: "e1a-06", o: "e1a", type: "mc", marks: 1, diff: 2,
      stem: "Giving a subordinate the authority to complete a task while the manager stays accountable for the result is called ________.\nWhich word correctly completes this sentence?",
      options: ["abdication", "delegation", "escalation"],
      answer: 1,
      wrong: { 0: "Abdication means giving up responsibility altogether, which a manager may not do.", 2: "Escalation means passing a matter up to a higher level, not down." },
      why: "Delegation passes authority for a task down to someone else, but accountability for the outcome stays with the person who delegated it.",
      rev: []
    },
    {
      id: "e1a-07", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about delegation.\n1. Delegating a task transfers the manager's accountability for it to the subordinate.\n2. Delegating routine work can free a manager's time for more important tasks.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: accountability stays with the manager.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: delegation frees time for important work." },
      why: "Delegation passes authority but not accountability, so statement 1 is false. Passing routine tasks to others frees the manager for work that adds more value, so statement 2 is true.",
      rev: []
    },
    {
      id: "e1a-08", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a way in which technology usually helps personal effectiveness?",
      options: ["Shared electronic calendars", "Task-management apps with reminders", "An alert for every new message"],
      answer: 2,
      wrong: { 0: "Shared calendars make it quicker to plan and book meetings.", 1: "Task apps with reminders help people plan and meet deadlines." },
      why: "Constant alerts interrupt concentration and add to information overload, so they hinder effectiveness. Calendars and task apps help people plan and keep track of their work.",
      rev: []
    },
    {
      id: "e1a-09", o: "e1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are ways in which technology can hinder personal effectiveness?",
      options: [
        "Information overload from a high volume of email",
        "An expectation of being available outside working hours",
        "Automatic reminders of approaching deadlines",
        "Shared online documents that avoid version confusion",
        "Electronic files that can be searched quickly"
      ],
      answer: [0, 1],
      wrong: { 2: "Reminders help people meet deadlines.", 3: "Shared documents save time spent reconciling versions.", 4: "Searchable files save time finding information." },
      why: "Too much email causes information overload, and an always-on culture blurs work and home life and raises stress. Reminders, shared documents and searchable files all help.",
      rev: []
    },
    {
      id: "e1a-10", o: "e1a", type: "mc", marks: 1, diff: 2,
      stem: "An objective that states exactly what result is wanted meets the SMART criterion of being ________.\nWhich word correctly completes this sentence?",
      options: ["specific", "measurable", "achievable"],
      answer: 0,
      wrong: { 1: "Measurable means progress can be checked, often with a number.", 2: "Achievable means the objective can realistically be met." },
      why: "Specific means the objective says clearly and exactly what is to be achieved, so there is no doubt about the intended result.",
      rev: []
    },
    {
      id: "e1a-11", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Owen is a credit controller. Using the urgent/important grid, match each of his tasks to the action he should take.",
      rows: [
        "Studying for a professional exam he sits in six months",
        "Reading a general newsletter unrelated to his job",
        "Replying today to a major customer threatening to close its account",
        "Ordering stationery that is needed today, which the office junior can do"
      ],
      cols: ["Do now", "Plan and schedule", "Delegate", "Drop"],
      answer: [1, 3, 0, 2],
      why: "The exam is important but not urgent: plan it. The newsletter is neither: drop it. The customer is urgent and important: do it now. The stationery is urgent but unimportant to his role and someone else can do it: delegate.",
      rev: []
    },
    {
      id: "e1a-12", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Tomas, a customer service supervisor at Brookline Energy, has the objective 'improve customer service'. Which version of the objective is SMART?",
      options: [
        "Improve customer service greatly and quickly",
        "Answer every customer email within one minute from today",
        "Answer more customer emails as soon as possible",
        "Answer 95% of customer emails within 24 hours by 30 June"
      ],
      answer: 3,
      wrong: { 0: "This is neither specific nor measurable, and has no deadline.", 1: "Answering every email within a minute is unlikely to be achievable.", 2: "'More' and 'as soon as possible' are not measurable or time-bound." },
      why: "Only the last version states a specific, measurable target (95% within 24 hours) with a date, and it is realistic and relevant to customer service.",
      rev: []
    },
    {
      id: "e1a-13", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "An important task is always urgent.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Importance and urgency are separate: an important task may have a distant deadline." },
      why: "Importance concerns a task's contribution to objectives; urgency concerns how soon it is due. Important tasks with distant deadlines should be planned and scheduled.",
      rev: []
    },
    {
      id: "e1a-14", o: "e1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following help a person avoid interruptions?",
      options: [
        "Blocking out time with notifications switched off",
        "Keeping an open-door policy at all times",
        "Dealing with email at set times of day",
        "Answering every phone call as soon as it rings"
      ],
      answer: [0, 2],
      wrong: { 1: "An open door at all times invites constant interruptions.", 3: "Answering every call at once lets others break into planned work." },
      why: "Protected blocks of time and batching email at set times reduce interruptions, so attention stays on planned, important work.",
      rev: []
    },
    {
      id: "e1a-15", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Lena, an accounts assistant at Hollin Garden Supplies, spends most of a morning rewriting a routine internal memo until every sentence reads perfectly. As a result, a report her manager needed that day is late. Which barrier to time management does this show?",
      options: ["Procrastination", "Poor delegation", "Unclear objectives", "Perfectionism"],
      answer: 3,
      wrong: { 0: "Procrastination is putting work off; Lena was busy working, just on the wrong thing.", 1: "Nothing suggests she should have passed the memo to someone else.", 2: "She knew the report was needed that day." },
      why: "Perfectionism means spending too long polishing work beyond the standard it needs. Lena's over-work on a routine memo left no time for the more important report.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-e1-01", area: "e", o: ["e1a"],
      scenario: "Ravi manages the office at Brightwell Logistics. On Monday morning he lists his tasks: (A) the fire safety inspection report, which the regulator must receive by 5pm today; (B) a plan to train staff on the new booking system, which goes live in four months; (C) collecting the post from reception, needed this morning, which any office assistant can do; (D) clearing out a cupboard of old brochures nobody uses. By midday Ravi has done none of them. His door stays open and colleagues keep dropping in with questions. He agreed to cover a colleague's phone calls all day, and he spent an hour redesigning the layout of a routine staff rota that was already clear.",
      items: [
        {
          id: "mtq-e1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Using the urgent/important grid, match each task to the action Ravi should take.",
          rows: ["Task A: fire safety report", "Task B: training plan", "Task C: collecting the post", "Task D: old brochures"],
          cols: ["Do now", "Plan and schedule", "Delegate", "Drop"],
          answer: [0, 1, 2, 3],
          why: "The regulator's report is due today and matters: do it now. Training is important but four months away: plan it. The post is needed soon but is routine and anyone can do it: delegate. The brochures are neither: drop.",
          rev: []
        },
        {
          id: "mtq-e1-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO barriers to time management does the scenario show most clearly, besides perfectionism?",
          options: [
            "Interruptions from colleagues",
            "Information overload from email",
            "Being unable to say no to extra work",
            "Too many long meetings",
            "Unreliable computer systems"
          ],
          answer: [0, 2],
          wrong: { 1: "No email volume is mentioned.", 3: "No meetings are mentioned.", 4: "No system problems are mentioned." },
          why: "Colleagues keep dropping in through his open door (interruptions), and he agreed to cover another person's calls all day (failing to say no). Redesigning a clear rota is the perfectionism.",
          rev: []
        }
      ],
      rev: []
    },
    {
      id: "mtq-e1-02", area: "e", o: ["e1a"],
      scenario: "Copperfield Design, a firm of 40 staff, has introduced a shared online calendar, a project app that tracks each task and its deadline, and an instant messaging tool. After three months the partners note: 'Meetings are booked faster and nobody loses track of who is doing what.' But several designers say: 'Messages pop up all day, I am expected to reply in the evening, and I struggle to finish detailed work.' The partners want each designer to set a personal objective. One designer, Mei, has written: 'I will get better at using the project app.'",
      items: [
        {
          id: "mtq-e1-02-1", type: "match", marks: 2, diff: 2,
          stem: "Are these statements about Copperfield's use of technology true or false?",
          rows: [
            "The shared calendar helps personal effectiveness by saving time spent arranging meetings",
            "The messaging tool can only improve effectiveness, as it speeds up communication",
            "Being expected to reply in the evening is an example of an always-on culture",
            "The project app helps staff see their tasks and deadlines, which supports planning"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "The calendar and project app save time and support planning. Expected evening replies show an always-on culture. Messaging also interrupts concentration, so it does not only improve effectiveness.",
          rev: []
        },
        {
          id: "mtq-e1-02-2", type: "mc", marks: 2, diff: 2,
          stem: "Which rewrite turns Mei's objective into a SMART objective?",
          options: [
            "I will use the project app much more often from now on",
            "I will log all my tasks and deadlines in the project app by 31 March",
            "I will become an expert in every feature of every app at once",
            "I will try to improve my skills with the firm's technology"
          ],
          answer: 1,
          wrong: { 0: "'Much more often' is not measurable and there is no deadline.", 2: "Mastering everything at once is not achievable or specific.", 3: "'Try to improve' is vague and has no deadline." },
          why: "Logging all tasks and deadlines is specific and can be checked, it is achievable and relevant to her work, and it has a date, so it meets all the SMART criteria.",
          rev: []
        }
      ],
      rev: []
    }
  ]
};
