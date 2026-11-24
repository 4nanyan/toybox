// ACCA BT part E3: Competence and personal development. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).e3 = {
  lessons: {
    e3a: {
      cap: "Competence and CPD",
      tldr: "A competence framework sets out what a role needs to be done well; CPD keeps a professional's competence current across a career.",
      icon: "target",
      points: [
        { h: "What competence is", t: "**Competence** is the ability to do a job to a **defined standard**. It combines **knowledge** (what you know), **skills** (what you can do) and **behaviours** (how you act), shown in real work." },
        { h: "Technical and behavioural", t: "**Technical** competences belong to a job, such as preparing a bank reconciliation. **Behavioural** competences apply across many roles, such as teamwork, communication and judgement." },
        { h: "Competence framework", t: "A **competence framework** lists the competences a role or organisation needs. Each has **indicators** (observable actions that show it) and often **levels**, from basic to expert." },
        { h: "One language for people", t: "A framework links **recruitment** (person specification, competency-based interview), **appraisal** (rating against the indicators) and **development** (training need = required level minus current level), so judgements are consistent and fair." },
        { h: "What CPD is", t: "**Continuing professional development** is the ongoing learning by which professionals keep, improve and widen their competence after qualifying. Knowledge dates as laws, standards and technology change." },
        { h: "Why CPD matters", t: "It protects **clients and the public**, upholds the **reputation of the profession** and meets the ethical principle of **professional competence and due care**. It also helps careers and employers." },
        { h: "Input and output", t: "**Input-based** CPD measures the learning done (set hours or units). **Output-based** CPD measures what was achieved: competence shown and its relevance to the role. Many bodies mix the two, and requirements vary by body." },
        { h: "Who owns CPD", t: "The **individual professional** plans, does, records and reflects on CPD. Employers can support it and pay for it, but the duty stays with the professional." }
      ],
      visual: {
        kind: "compare", title: "Two ways to measure CPD",
        cols: ["Input-based", "Output-based"],
        rows: [
          { h: "Measures", cells: ["Learning done: hours or units", "Competence achieved and applied"] },
          { h: "Evidence", cells: ["Attendance records and course logs", "Reflection, results and feedback on work"] },
          { h: "Strength", cells: ["Simple to count and check", "Shows the real effect on work"] },
          { h: "Weakness", cells: ["Attending is not the same as learning", "Harder to measure and verify"] }
        ]
      },
      terms: [
        { t: "Competence", d: "The ability to perform a role to a defined standard, combining knowledge, skills and behaviours." },
        { t: "Competence framework", d: "A structured list of the competences a role or organisation needs, with indicators and levels for each." },
        { t: "Behavioural indicator", d: "An observable action showing that a person displays a competence." },
        { t: "Technical competence", d: "A competence specific to a job or profession, such as applying tax rules." },
        { t: "Behavioural competence", d: "A competence about how a person acts, such as teamwork or integrity, useful across many roles." },
        { t: "Continuing professional development (CPD)", d: "Ongoing learning that keeps a professional's competence up to date throughout their career." },
        { t: "Input-based CPD", d: "CPD measured by the amount of learning done, such as hours or units." },
        { t: "Output-based CPD", d: "CPD measured by the competence the learning has produced and how it is applied in the role." }
      ],
      example: {
        scenario: "Tomasz Reid has just qualified as an accountant at Brightwater Audit LLP. The firm's framework expects level 2 in data analytics for his grade; his appraisal places him at level 1.",
        steps: [
          "Reflect: the gap between the required level 2 and his level 1 is a development need.",
          "Plan: an analytics course plus shadowing a senior who uses the software on audits.",
          "Act: he completes the course and helps on two audits using the tools.",
          "Evaluate: his manager's feedback shows he can now run the standard tests alone.",
          "Record: he logs what he did, what he learnt and how his work changed."
        ],
        answer: "The framework showed the gap; CPD closed it. Recording the result, not only the hours, gives output-based evidence of competence."
      },
      traps: [
        { wrong: "CPD ends on qualifying.", right: "It continues for the whole of a professional career." },
        { wrong: "CPD means hours on courses.", right: "Work projects, secondments, reading and reflection can count; output-based CPD looks at what was achieved." },
        { wrong: "My employer is responsible for my CPD.", right: "The individual professional is responsible; the employer may support it." },
        { wrong: "Competence is the same as knowledge.", right: "It is knowledge, skills and behaviours applied to a defined standard." },
        { wrong: "A framework is used only for training.", right: "It also guides recruitment and appraisal, giving one consistent standard." }
      ],
      check: {
        q: "What does CPD stand for?",
        options: ["Continuing professional development", "Certified performance duties", "Career progression design"],
        answer: 0,
        why: "CPD is continuing professional development: the ongoing learning that keeps a professional's competence up to date."
      }
    },
    e3c: {
      cap: "Coach, mentor, counsel",
      tldr: "Coaching improves a specific skill, mentoring guides long-term career growth, and counselling helps a person work through a problem.",
      icon: "handshake",
      points: [
        { h: "Coaching", t: "**Coaching** improves performance in a **specific task or skill**. It is usually **short-term**, with clear goals, practice and feedback, and is often done by the **line manager** or a skilled colleague." },
        { h: "How coaching works", t: "The coach agrees a goal, explains or demonstrates, lets the learner try, gives **feedback**, and steps back as competence grows. The learner does the work; the coach guides." },
        { h: "Mentoring", t: "**Mentoring** supports **long-term career and personal development**. A **mentor** is usually a more experienced person **outside the mentee's line**, acting as adviser, role model, sounding board and a door to networks." },
        { h: "Why outside the line", t: "Mentees can talk openly about career worries, mistakes or even their own manager without it affecting appraisal. Mentoring often supports new joiners, graduates and future leaders." },
        { h: "Counselling", t: "**Counselling** helps a person face **personal or work problems** that affect them, such as stress, bereavement, conflict or redundancy. It is **non-directive**: the counsellor listens and helps the person find their **own** solution." },
        { h: "Trust and referral", t: "Counselling needs **confidentiality** (within legal limits) and **trust**. Serious problems need **trained counsellors**, often through HR or an **employee assistance programme**; a manager should **refer on** what is beyond their skill." },
        { h: "Why organisations use them", t: "Better performance, quicker learning, higher motivation and retention, fewer absences, and knowledge passed from experienced staff to newer ones." }
      ],
      visual: {
        kind: "compare", title: "Coaching, mentoring and counselling",
        cols: ["Coaching", "Mentoring", "Counselling"],
        rows: [
          { h: "Focus", cells: ["A specific task or skill", "Career and personal growth", "A problem affecting the person"] },
          { h: "Time span", cells: ["Short-term, until the skill is learnt", "Long-term relationship", "As long as the problem needs"] },
          { h: "Usually by", cells: ["Line manager or skilled colleague", "Senior person outside the line", "Trained counsellor or HR"] },
          { h: "Style", cells: ["Shows, sets goals, gives feedback", "Advises, guides, acts as role model", "Listens; person finds own answer"] }
        ]
      },
      terms: [
        { t: "Coaching", d: "Short-term, goal-based help to improve a person's performance in a specific task or skill." },
        { t: "Mentoring", d: "A long-term relationship in which an experienced person supports another's career and personal development." },
        { t: "Mentor", d: "The experienced adviser and role model in a mentoring relationship, usually outside the mentee's line." },
        { t: "Mentee", d: "The person receiving guidance from a mentor." },
        { t: "Counselling", d: "Confidential help for a person facing a personal or work problem, so they can find their own way forward." },
        { t: "Non-directive", d: "An approach in which the helper listens and prompts rather than telling the person what to do." },
        { t: "Employee assistance programme", d: "A confidential service, paid for by the employer, that gives staff access to counselling and advice." }
      ],
      example: {
        scenario: "At Larkfield Logistics, the finance manager has three people to support: Ines must learn the new expenses system this month; Joel, a graduate, wants to plan his career; Mara is struggling after a family illness.",
        steps: [
          "Ines needs one specific skill, quickly: coaching, by the manager or a skilled colleague.",
          "Joel needs long-term career guidance: mentoring, by a senior person from another department.",
          "Mara has a personal problem affecting her work: counselling, confidential and non-directive.",
          "If Mara's problem goes beyond the manager's skill, refer her to the employee assistance programme."
        ],
        answer: "Each need calls for a different kind of help: a skill (coach), a career (mentor) or a problem (counsel)."
      },
      traps: [
        { wrong: "A mentor is your line manager.", right: "A mentor is usually outside the mentee's line, so they can talk freely." },
        { wrong: "A counsellor gives the answer.", right: "Counselling is non-directive: the person finds their own solution." },
        { wrong: "Coaching is about your whole career.", right: "Coaching targets a specific skill or task; mentoring covers the career." },
        { wrong: "Counselling covers only work problems.", right: "It can cover personal problems too, when they affect the person at work." },
        { wrong: "A manager should handle any problem alone.", right: "Serious problems should be referred on to trained, confidential help." }
      ],
      check: {
        q: "A supervisor shows a new clerk how to use the payroll software, then watches her try and gives feedback. This is:",
        options: ["Coaching", "Mentoring", "Counselling"],
        answer: 0,
        why: "Short-term help with a specific skill, through demonstration, practice and feedback, is coaching."
      }
    },
    e3d: {
      cap: "Development plan",
      tldr: "A personal development plan sets out where you are, where you want to be and how you will get there, and is reviewed as you go.",
      icon: "growth",
      points: [
        { h: "What a PDP is", t: "A **personal development plan (PDP)** is an individual's own written plan for improving their skills and career. It is often agreed with a manager after **appraisal**, but the **individual owns it**." },
        { h: "Assess where you are", t: "**Analyse the current position**: a **skills audit** of what you can do against what your role or next role needs, using appraisal results, feedback and the competence framework." },
        { h: "Personal SWOT", t: "**Strengths** and **weaknesses** are **internal** to the person (skills, habits, knowledge). **Opportunities** and **threats** are **external** (a vacancy, a new system, a restructuring, new rules)." },
        { h: "Set SMART goals", t: "Goals should be **Specific, Measurable, Achievable, Relevant and Time-bound**. 'Pass the tax exam at the June sitting' is SMART; 'get better at tax' is not." },
        { h: "Plan the actions", t: "For each goal: the **activities** (course, project, secondment, shadowing, reading), the **resources** and **support** needed, and **deadlines**. Choose methods that suit the person's **learning style**." },
        { h: "Act and record", t: "Carry out the actions, keep a **record** of what was done and learnt, and gather evidence of the result." },
        { h: "Review and update", t: "**Review** progress regularly and update the plan as goals are met or circumstances change. A PDP is a **cycle**, not a one-off document." }
      ],
      visual: {
        kind: "cycle", title: "The personal development cycle",
        steps: [
          { h: "Assess", t: "Skills audit, feedback and personal SWOT" },
          { h: "Set goals", t: "SMART goals linked to the gaps" },
          { h: "Plan actions", t: "Activities, support, resources, deadlines" },
          { h: "Act and record", t: "Do the learning and log the results" },
          { h: "Review", t: "Check progress, then update the plan" }
        ]
      },
      terms: [
        { t: "Personal development plan (PDP)", d: "An individual's written plan of goals and actions for developing their skills and career." },
        { t: "Skills audit", d: "A comparison of the skills a person has with the skills a role requires." },
        { t: "Personal SWOT", d: "An analysis of a person's internal strengths and weaknesses and the external opportunities and threats they face." },
        { t: "SMART", d: "Goals that are specific, measurable, achievable, relevant and time-bound." },
        { t: "Action plan", d: "The part of a PDP that lists activities, support, resources and deadlines for each goal." },
        { t: "Learning style", d: "The way a person prefers to learn, such as by doing, by watching or by reading." }
      ],
      example: {
        scenario: "Leona Brandt, a trainee at Fenwick Freight, wants to move into management accounting within two years.",
        steps: [
          "Assess: a skills audit shows strong bookkeeping but little experience of budgeting.",
          "SWOT: strength, accuracy; weakness, budgeting; opportunity, a planned budgeting project; threat, automation of bookkeeping.",
          "Goal: prepare a departmental budget with supervision by the end of September.",
          "Action plan: join the budgeting project, take a short course, meet her manager monthly.",
          "Act and record, then review each quarter and set the next goal."
        ],
        answer: "Leona's PDP turns a general wish into SMART goals and actions, and her reviews keep it current."
      },
      traps: [
        { wrong: "The PDP is my manager's plan.", right: "The individual owns the plan, though a manager often helps agree it." },
        { wrong: "A new vacancy is a strength.", right: "It is external, so it is an opportunity." },
        { wrong: "Once written, the plan is done.", right: "It is reviewed and updated: a cycle." },
        { wrong: "'Get better at Excel' is a good goal.", right: "Goals should be SMART, with a measure and a deadline." },
        { wrong: "Only courses go in a PDP.", right: "Projects, shadowing, secondments and reading count too." }
      ],
      check: {
        q: "What does the T in a SMART goal stand for?",
        options: ["Time-bound", "Thorough", "Tested"],
        answer: 0,
        why: "SMART goals are specific, measurable, achievable, relevant and time-bound: they have a deadline."
      }
    }
  },
  questions: [
    // e3a: competence frameworks and CPD
    {
      id: "e3a-01", o: "e3a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following best describes competence?",
      options: ["Knowledge gained from formal study and exams", "Ability to do a role to a defined standard", "The length of time spent working in a role"],
      answer: 1,
      wrong: { 0: "Knowledge alone is not competence: it must be applied, with skills and behaviours, to a standard.", 2: "Experience does not guarantee that work meets the required standard." },
      why: "Competence is the ability to perform a role to a defined standard, combining knowledge, skills and behaviours shown in real work.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-02", o: "e3a", type: "mc", marks: 1, diff: 2,
      stem: "In a competence framework, a ________ is an observable action that shows a competence is being displayed.\nWhich words correctly complete this sentence?",
      options: ["behavioural indicator", "person specification", "job description"],
      answer: 0,
      wrong: { 1: "A person specification describes the ideal candidate for a vacancy.", 2: "A job description sets out the duties and responsibilities of a job." },
      why: "Frameworks break each competence into behavioural indicators: observable actions that show whether, and at what level, a person displays it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-03", o: "e3a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a behavioural competence rather than a technical one?",
      options: ["Preparing a cash flow forecast", "Calculating payroll deductions", "Working well within a team"],
      answer: 2,
      wrong: { 0: "Forecasting is a job-specific, technical skill.", 1: "Payroll calculation is a job-specific, technical skill." },
      why: "Behavioural competences describe how a person acts and apply across many roles, such as teamwork and communication. Technical competences belong to a particular job.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-04", o: "e3a", type: "mc", marks: 1, diff: 1,
      stem: "Continuing professional development is the responsibility of ________.\nWhich words correctly complete this sentence?",
      options: ["the employer that pays for training", "the professional body alone", "the individual professional"],
      answer: 2,
      wrong: { 0: "An employer may support and fund CPD, but the duty is not the employer's.", 1: "A professional body sets requirements and monitors them, but cannot do the learning for its members." },
      why: "Each professional is responsible for planning, doing, recording and reflecting on their own CPD, as part of the duty of professional competence.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-05", o: "e3a", type: "mc", marks: 1, diff: 2,
      stem: "An approach to CPD that requires a set number of learning hours or units each year is ________.\nWhich word correctly completes this sentence?",
      options: ["input-based", "output-based", "experience-based"],
      answer: 0,
      wrong: { 1: "Output-based CPD measures the competence achieved, not the hours spent.", 2: "Time spent doing a job is not the measure; CPD approaches are input-based, output-based or a mix." },
      why: "Input-based CPD measures the amount of learning done, such as hours or units. It is simple to count but does not show that learning took place.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-06", o: "e3a", type: "mc", marks: 1, diff: 1,
      stem: "What is the main reason professional accountants undertake CPD?",
      options: ["To keep their competence current", "To gain a further qualification", "To use the employer's training budget"],
      answer: 0,
      wrong: { 1: "CPD may lead to a qualification, but its purpose is to maintain and develop competence.", 2: "Spending a budget is not a purpose of CPD." },
      why: "Laws, standards and technology change, so CPD keeps professionals competent, protecting clients and the public and the reputation of the profession.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-07", o: "e3a", type: "mc", marks: 1, diff: 2,
      stem: "Renata, an accountant at Holmwood Partners, records how a tax course changed the advice she gives clients, and adds her manager's feedback on that advice. Her record fits best with which approach to CPD?",
      options: ["Input-based", "Output-based", "Neither approach"],
      answer: 1,
      wrong: { 0: "Input-based CPD counts hours or units of learning, not the effect on her work.", 2: "Reflection on results and feedback is exactly what output-based CPD records." },
      why: "Output-based CPD looks at what learning achieved: the competence shown and its relevance to the role. Evidence of changed advice and feedback shows this.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-08", o: "e3a", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are uses of a competence framework?",
      options: ["Setting the questions for a competency-based interview", "Rating staff against agreed indicators at appraisal", "Fixing the market rate of pay for each job"],
      answer: [0, 1],
      wrong: { 2: "Market pay rates come from the labour market and job evaluation, not from a competence framework." },
      why: "A competence framework gives one standard for recruitment (competency-based interviews) and appraisal (rating against indicators), as well as for development.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-09", o: "e3a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following can count towards CPD?",
      options: ["Reading and reflecting on a new accounting standard", "A secondment to learn a new area of work", "Repeating routine work already fully mastered"],
      answer: [0, 1],
      wrong: { 2: "Routine work already mastered develops no new competence." },
      why: "CPD is any learning that maintains or develops competence: structured courses, but also reading, reflection and learning on the job such as secondments.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-10", o: "e3a", type: "match", marks: 1, diff: 1,
      stem: "Match each activity to the use of a competence framework it shows.",
      rows: ["Writing the person specification for a vacancy", "Rating an employee's performance over the year", "Planning the training an employee needs next"],
      cols: ["Recruitment", "Appraisal", "Development"],
      answer: [0, 1, 2],
      why: "The framework sets the standard used to recruit (person specification), to appraise (rating against indicators) and to develop (planning training to close gaps).",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-11", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about approaches to CPD is/are correct?\n1. Input-based CPD is easy to count, but completing the hours does not prove that learning took place.\n2. Output-based CPD asks the professional to show how learning has improved their competence in their role.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: output-based CPD looks at the competence achieved.", 1: "Statement 1 is also correct: attending is not the same as learning.", 3: "Both statements describe the approaches correctly." },
      why: "Input-based CPD measures hours or units: simple to check, but it shows attendance rather than learning. Output-based CPD measures the competence the learning produced.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-12", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Jonah Mbeki manages the finance team at Corley Foods. The firm's competence framework requires level 3 in budgeting for his assistant's role, but her appraisal rates her at level 1. What does the difference show?",
      options: ["A development need to plan for", "A reason to rewrite the competence framework", "Evidence that she was wrongly recruited", "A behavioural indicator for her role"],
      answer: 0,
      wrong: { 1: "The framework sets the standard the role needs; a gap in one person does not make it wrong.", 2: "A gap can arise for many reasons, such as a new role or new demands; it calls for development.", 3: "An indicator is an observable action showing a competence, not a gap between levels." },
      why: "A training or development need is the gap between the competence level a role requires and the level the person shows now. Development closes it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-13", o: "e3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are benefits to an organisation of using a competence framework?",
      options: [
        "Managers use the same standards when they recruit and appraise",
        "It removes the need for managers to judge performance",
        "Staff can see what is expected at each level of their role",
        "It ensures every employee reaches the top level",
        "It sets the CPD hours each professional must complete"
      ],
      answer: [0, 2],
      wrong: { 1: "Managers still judge performance, but against clear indicators.", 3: "It sets standards; it cannot ensure everyone reaches the highest level.", 4: "CPD requirements are set by each professional body, not by an employer's framework." },
      why: "A framework gives a common language and consistent standards across recruitment, appraisal and development, and shows staff what is expected of them.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-14", o: "e3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about CPD true or false?",
      rows: [
        "CPD ends once a professional qualification is gained",
        "Learning at work, such as a project in a new area, can count as CPD",
        "CPD helps uphold the reputation of the profession",
        "Every professional body requires the same number of CPD hours"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "CPD lasts a whole career and includes learning on the job. It protects the public and the profession's reputation. Requirements differ between professional bodies.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-15", o: "e3a", type: "match", marks: 2, diff: 1,
      stem: "Match each competence to its type.",
      rows: ["Reconciling the bank account", "Communicating clearly with clients", "Applying tax rules to an expense claim", "Showing integrity under pressure"],
      cols: ["Technical", "Behavioural"],
      answer: [0, 1, 0, 1],
      why: "Technical competences are specific to a job or profession (reconciliations, tax rules). Behavioural competences describe how a person acts (communication, integrity).",
      rev: ['solve', 'fact']
    },

    // e3c: coaching, mentoring and counselling
    {
      id: "e3c-01", o: "e3c", type: "mc", marks: 1, diff: 1,
      stem: "________ aims to improve a person's performance in a specific task or skill, usually over a short period.\nWhich word correctly completes this sentence?",
      options: ["Mentoring", "Coaching", "Counselling"],
      answer: 1,
      wrong: { 0: "Mentoring is a long-term relationship supporting career and personal development.", 2: "Counselling helps a person deal with a problem affecting them." },
      why: "Coaching is short-term, goal-based help with a specific task or skill, using demonstration, practice and feedback.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-02", o: "e3c", type: "mc", marks: 1, diff: 2,
      stem: "Counselling is described as ________ because the counsellor helps the person reach their own solution.\nWhich word correctly completes this sentence?",
      options: ["non-directive", "directive", "corrective"],
      answer: 0,
      wrong: { 1: "A directive approach tells the person what to do, which counselling avoids.", 2: "Counselling is supportive, not a form of correction or discipline." },
      why: "Counselling is non-directive: the counsellor listens, asks questions and helps the person explore the problem so that they find their own way forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-03", o: "e3c", type: "mc", marks: 1, diff: 1,
      stem: "A mentor is usually ________.\nWhich words correctly complete this sentence?",
      options: ["the mentee's own line manager", "a trained counsellor employed by HR", "a senior person outside the line"],
      answer: 2,
      wrong: { 0: "The line manager appraises the mentee, which can stop open discussion; mentors are usually outside the line.", 1: "Counsellors deal with problems; mentors guide careers." },
      why: "A mentor is normally a more experienced person outside the mentee's line of authority, so the mentee can talk freely about their career and development.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-04", o: "e3c", type: "mc", marks: 1, diff: 1,
      stem: "Dalia, a newly qualified accountant at Pemberton Ross, meets a senior partner from another department each month to talk about her career goals, the firm's culture and how to build her network. This relationship is:",
      options: ["Coaching", "Mentoring", "Counselling"],
      answer: 1,
      wrong: { 0: "Coaching targets a specific task or skill over a short period.", 2: "Dalia has no problem to work through; she wants career guidance." },
      why: "A long-term relationship with an experienced person outside her line, covering career, culture and networks, is mentoring.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-05", o: "e3c", type: "mc", marks: 1, diff: 1,
      stem: "Marcus, a payroll supervisor at Thornby Mills, shows a new clerk how to use pivot tables, watches her practise and gives feedback until she can produce the monthly report alone. This is:",
      options: ["Mentoring", "Counselling", "Coaching"],
      answer: 2,
      wrong: { 0: "Mentoring is long-term career guidance, usually from outside the line.", 1: "Counselling helps with a problem affecting the person, not a work skill." },
      why: "Marcus is improving one specific skill through demonstration, practice and feedback, ending when she can do it alone: that is coaching.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-06", o: "e3c", type: "mc", marks: 1, diff: 2,
      stem: "After a bereavement, Kenji at Ashgrove Insurance has become withdrawn and is missing deadlines. His manager arranges confidential sessions in which a trained adviser listens and helps him decide how to cope. This is:",
      options: ["Counselling", "Coaching", "Mentoring"],
      answer: 0,
      wrong: { 1: "Kenji's missed deadlines come from a personal problem, not a missing skill.", 2: "Mentoring is long-term career guidance, not help through a personal crisis." },
      why: "Confidential, non-directive help for a person facing a personal problem that affects their work is counselling.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-07", o: "e3c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is LEAST likely to be part of a counsellor's role?",
      options: ["Listening without judging", "Telling the person what to do", "Keeping what is said confidential"],
      answer: 1,
      wrong: { 0: "Listening without judgement is central to counselling.", 2: "Confidentiality is needed for trust in counselling." },
      why: "Counselling is non-directive: the counsellor helps the person find their own solution rather than telling them what to do.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-08", o: "e3c", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are features of mentoring?",
      options: ["A long-term relationship focused on career development", "Fixing a short-term performance problem in one task", "Acting as a role model and sounding board"],
      answer: [0, 2],
      wrong: { 1: "Short-term help with one task is coaching." },
      why: "Mentoring is a long-term relationship in which an experienced person guides another's career and acts as adviser, role model and sounding board.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-09", o: "e3c", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are typical aims of workplace counselling?",
      options: ["Helping an employee cope with stress affecting their work", "Helping the person find their own way forward", "Training the person in a new technical skill"],
      answer: [0, 1],
      wrong: { 2: "Teaching a technical skill is coaching or training, not counselling." },
      why: "Counselling helps people deal with personal or work problems such as stress, and is non-directive, so the person finds their own way forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-10", o: "e3c", type: "match", marks: 1, diff: 1,
      stem: "Match each approach to its main focus.",
      rows: ["Coaching", "Mentoring", "Counselling"],
      cols: ["Career and personal growth", "A problem affecting the person", "A specific task or skill"],
      answer: [2, 0, 1],
      why: "Coaching improves a specific skill; mentoring supports long-term career and personal growth; counselling helps a person work through a problem.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-11", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n1. A line manager is well placed to coach a member of their own team in a new task.\n2. A line manager is usually the best choice of mentor for their own staff.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: mentors are usually outside the line, and statement 1 is correct.", 2: "Statement 2 is wrong: the appraisal link can stop a mentee speaking openly.", 3: "Statement 1 is correct: coaching is often done by the line manager." },
      why: "Coaching in a task is often done by the line manager, who knows the work. Mentors are usually outside the mentee's line, so the mentee can speak freely.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-12", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Gwen Hollis, a finance manager at Redcastle Hotels, has been talking with a team member about his debt worries. She realises the problems are serious and beyond her skill. What should she do?",
      options: [
        "Tell him exactly which steps will clear his debts",
        "Refer him on to trained, confidential help",
        "Share the details with the team to help",
        "Treat the matter as a disciplinary issue"
      ],
      answer: 1,
      wrong: { 0: "Counselling is non-directive, and Gwen lacks the skill to advise on serious debt.", 2: "Sharing personal details breaks confidentiality and trust.", 3: "A personal problem is not misconduct; discipline would damage trust." },
      why: "A manager should recognise the limits of their skill and refer serious problems on to trained, confidential help, such as a counsellor or an employee assistance programme.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-13", o: "e3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about coaching, mentoring and counselling are correct?",
      options: [
        "Coaching usually ends once the target skill has been learnt",
        "Mentoring is mainly used to correct poor performance in one task",
        "In counselling, the counsellor decides the solution",
        "Mentors often help mentees build networks in the organisation",
        "Only trained counsellors may coach staff"
      ],
      answer: [0, 3],
      wrong: { 1: "Correcting performance in one task is coaching; mentoring is long-term career development.", 2: "Counselling is non-directive: the person finds their own solution.", 4: "Coaching is usually done by line managers or skilled colleagues." },
      why: "Coaching is short-term and ends when the skill is learnt. Mentors are experienced people who guide careers and open doors to networks.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-14", o: "e3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements true or false?",
      rows: [
        "Counselling can deal with problems that start outside work",
        "A mentor needs no more experience than the mentee",
        "Coaching sets clear goals and gives feedback on practice",
        "What is said in counselling is kept confidential, within legal limits"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Counselling helps with personal problems that affect work, in confidence. Mentors are more experienced than their mentees. Coaching uses goals, practice and feedback.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-15", o: "e3c", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the support it calls for.",
      rows: [
        "A trainee must learn the firm's audit software quickly",
        "A graduate wants guidance on her career over the next five years",
        "An employee is upset after a conflict with a colleague",
        "A junior wants to improve her presentations before next month's meeting"
      ],
      cols: ["Coaching", "Mentoring", "Counselling"],
      answer: [0, 1, 2, 0],
      why: "Learning one skill fast, or improving one skill by a date, is coaching. Long-term career guidance is mentoring. Distress over a conflict is a problem for counselling.",
      rev: ['solve', 'fact']
    },

    // e3d: personal development plans
    {
      id: "e3d-01", o: "e3d", type: "mc", marks: 1, diff: 1,
      stem: "A ________ compares the skills a person has with the skills their current or next role needs.\nWhich words correctly complete this sentence?",
      options: ["skills audit", "job description", "action plan"],
      answer: 0,
      wrong: { 1: "A job description lists a job's duties; it does not assess the person.", 2: "An action plan sets out how gaps will be closed, after they are found." },
      why: "A skills audit is the first step of a PDP: it compares current skills with those needed and so shows the gaps to work on.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-02", o: "e3d", type: "mc", marks: 1, diff: 1,
      stem: "In a personal SWOT analysis, a promotion vacancy that the person could apply for is ________.\nWhich words correctly complete this sentence?",
      options: ["a strength", "an opportunity", "a threat"],
      answer: 1,
      wrong: { 0: "Strengths are internal qualities of the person, such as skills.", 2: "A vacancy the person could fill is favourable, not a danger." },
      why: "Opportunities and threats are external to the person. A vacancy is an external chance the person can use, so it is an opportunity.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-03", o: "e3d", type: "mc", marks: 1, diff: 1,
      stem: "The last stage of the personal development cycle is to ________ progress and update the plan.\nWhich word correctly completes this sentence?",
      options: ["publish", "review", "delegate"],
      answer: 1,
      wrong: { 0: "A PDP is a personal plan; publishing it is not a stage of the cycle.", 2: "The individual owns the plan; reviewing it cannot be handed to others." },
      why: "Reviewing progress and updating the plan closes the cycle and leads into the next round of assessment and goal setting.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-04", o: "e3d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following goals is SMART?",
      options: ["Get much better at using spreadsheets", "Read more business news when there is time", "Pass the tax exam at the June sitting"],
      answer: 2,
      wrong: { 0: "'Much better' cannot be measured and there is no deadline.", 1: "There is no measure and no deadline." },
      why: "SMART goals are specific, measurable, achievable, relevant and time-bound. Passing a named exam at a stated sitting is specific, measurable and has a deadline.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-05", o: "e3d", type: "mc", marks: 1, diff: 1,
      stem: "Who owns a personal development plan?",
      options: ["The individual whose plan it is", "The individual's line manager", "The organisation's HR department"],
      answer: 0,
      wrong: { 1: "A manager often helps agree and support the plan but does not own it.", 2: "HR may provide forms and training, but the plan belongs to the person." },
      why: "A PDP is the individual's own plan: they take responsibility for their development, with support from their manager and organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-06", o: "e3d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT normally part of the action plan in a PDP?",
      options: ["Deadlines for each activity", "The resources and support needed", "The salary of the person's manager"],
      answer: 2,
      wrong: { 0: "Deadlines make the plan time-bound and are part of it.", 1: "The plan lists the resources and support needed for each activity." },
      why: "An action plan sets out the activities, resources, support and deadlines for each goal. A manager's pay has no place in it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-07", o: "e3d", type: "mc", marks: 1, diff: 1,
      stem: "Ola, a trainee at Greywell Freight, notes in her PDP that she becomes nervous and loses her thread when speaking in meetings. In her personal SWOT analysis, this is:",
      options: ["A threat", "A weakness", "An opportunity"],
      answer: 1,
      wrong: { 0: "Threats are external dangers, not the person's own skills.", 2: "Opportunities are external chances, not the person's own skills." },
      why: "Strengths and weaknesses are internal to the person. Difficulty speaking in meetings is a skill she lacks, so it is a weakness.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-08", o: "e3d", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are external factors in a personal SWOT analysis?",
      options: ["A restructuring that may remove the person's current job", "Strong skills in data analysis", "A new team being set up that needs an accountant"],
      answer: [0, 2],
      wrong: { 1: "A skill the person has is internal: a strength." },
      why: "Opportunities and threats are external: a restructuring is a threat and a new team is an opportunity. Skills are internal strengths or weaknesses.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-09", o: "e3d", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following help a person analyse their current position for a PDP?",
      options: ["Feedback from their latest appraisal", "A self-assessment against the competence framework", "The deadlines set out in the action plan"],
      answer: [0, 1],
      wrong: { 2: "Deadlines belong to a later stage, the action plan, not to assessing where the person is now." },
      why: "Assessing the current position draws on appraisal feedback and comparison with the competence framework. Deadlines are set later, in the action plan.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-10", o: "e3d", type: "match", marks: 1, diff: 2,
      stem: "Match each item in Bilal's personal SWOT analysis to its heading.",
      rows: ["He is good at explaining figures to non-finance staff", "Automation may replace much of the routine work he does"],
      cols: ["Strength", "Weakness", "Opportunity", "Threat"],
      answer: [0, 3],
      why: "A skill Bilal has is an internal strength. Automation is an external change that may harm his position, so it is a threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-11", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about personal development plans is/are correct?\n1. A PDP should be agreed once and then left unchanged until the person changes job.\n2. Learning activities in a PDP can include tasks on the job as well as courses.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a PDP is reviewed and updated regularly; statement 2 is correct.", 2: "Statement 1 is wrong: a PDP is a cycle, not a fixed document.", 3: "Statement 2 is correct: projects, shadowing and secondments are valid activities." },
      why: "A PDP is reviewed and updated as goals are met or circumstances change. Its activities can include on-the-job learning, such as projects and shadowing, as well as courses.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-12", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "In what order are the main stages of making and following a personal development plan?",
      options: [
        "Set goals, assess position, plan actions, act, review",
        "Assess position, set goals, plan actions, act, review",
        "Plan actions, assess position, act, set goals, review",
        "Assess position, plan actions, act, set goals, review"
      ],
      answer: 1,
      wrong: { 0: "Goals cannot be set well before the current position and gaps are known.", 2: "Actions come after the position is assessed and goals are set.", 3: "Goals must be set before actions are planned to reach them." },
      why: "First assess the current position (skills audit, SWOT), then set SMART goals, plan the actions to reach them, carry them out, and review progress.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-13", o: "e3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about personal development plans are correct?",
      options: [
        "Goals should be specific and have a deadline",
        "A PDP is useful only for staff who perform poorly",
        "Learning methods can suit the person's learning style",
        "The manager writes the PDP without the employee",
        "A PDP must include a formal training course"
      ],
      answer: [0, 2],
      wrong: { 1: "A PDP helps anyone develop, including strong performers aiming higher.", 3: "The individual owns and writes the plan, often agreeing it with the manager.", 4: "Activities can be on-the-job tasks, shadowing or reading; a course is not required." },
      why: "PDP goals should be SMART, with a measure and a deadline. Choosing learning methods that suit the person's learning style makes the plan more likely to work.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-14", o: "e3d", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about personal development plans true or false?",
      rows: [
        "Strengths and weaknesses are internal to the person",
        "A PDP is often discussed with a manager after appraisal",
        "A PDP is complete once it has been written",
        "Progress should be recorded as actions are carried out"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "In a personal SWOT, strengths and weaknesses are internal. A PDP is often agreed after appraisal, actions and learning are recorded, and the plan is reviewed: it is a cycle.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-15", o: "e3d", type: "match", marks: 2, diff: 2,
      stem: "Femi, an accounts assistant at Larchmont Retail, is drawing up his personal development plan. Match each of his notes to the stage of the plan it belongs to.",
      rows: [
        "Shadow the tax supervisor for two afternoons a month",
        "What I can do now, compared with what a senior assistant must do",
        "Check with my manager each quarter how far I have got",
        "Prepare the quarterly sales tax return alone by 31 March"
      ],
      cols: ["Assess position", "Set goals", "Plan actions", "Review"],
      answer: [2, 0, 3, 1],
      why: "Comparing current and required skills assesses the position. A specific, dated target is a goal. Shadowing is an action to reach it. Quarterly checks on progress are the review.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-16", o: "e3a", type: "mc", marks: 1, diff: 2,
      stem: "Bronwen Ashe, a qualified accountant at Marlow & Finch, does not count the hours she spends learning. Instead, each year she records what she learnt while leading her firm's work on a new leasing standard, how her advice to clients changed as a result and what she still needs to improve. Her professional body accepts this record. Which approach to CPD is Bronwen following?",
      options: ["Input-based", "Output-based", "Employer-directed"],
      answer: 1,
      wrong: { 0: "Input-based CPD measures the learning done, such as hours, which Bronwen does not count.", 2: "CPD is owned by the individual professional; Bronwen plans and records it herself." },
      why: "Output-based CPD measures what the learning achieved: the competence gained and how it is applied in the role. Bronwen records results and their effect on her work, not hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-17", o: "e3a", type: "mc", marks: 2, diff: 3,
      stem: "Kestrel Logistics uses a competence framework that rates each competence from level 1 (basic) to level 4 (expert). Pavel Novak, a purchasing officer, was rated at level 2 for negotiation and level 3 for team leadership at his last appraisal. He has just been promoted to purchasing manager, a role the framework sets at level 4 for negotiation and level 3 for team leadership. On the framework's approach, what should Pavel's development focus on?",
      options: ["Negotiation, a gap of two levels", "Team leadership, a gap of one level", "Both areas, as his role has changed", "Neither, as promotion shows competence"],
      answer: 0,
      wrong: { 1: "He is already at level 3 in team leadership, the level his new role needs, so there is no gap.", 2: "A changed role does not create a gap where his level already meets the requirement.", 3: "Promotion does not prove competence; the framework compares his levels with the role's." },
      why: "A training need is the required level minus the current level. Negotiation: 4 minus 2 is a gap of two levels. Team leadership: 3 minus 3 is no gap.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-16", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Callum Reyes joined Thornbury Bank's graduate scheme last autumn. The bank paired him with Helen Osgood, a director in a different division. Every two months they meet for lunch to talk about where Callum hopes to be in five years, which qualifications to take and how to handle a difficult relationship with his own manager. Helen has also introduced him to people across the bank. Which form of support is Helen giving Callum?",
      options: ["Coaching", "Mentoring", "Counselling", "Appraisal"],
      answer: 1,
      wrong: { 0: "Coaching is short-term help with a specific task or skill, usually from the line manager.", 2: "Counselling helps a person through a personal or work problem; Helen's role is long-term guidance and contacts.", 3: "Appraisal reviews performance and is done by the line manager; Helen is outside Callum's line." },
      why: "Mentoring is a long-term relationship in which an experienced person outside the line supports another's career development, acting as adviser and sounding board and opening up networks.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-17", o: "e3c", type: "match", marks: 2, diff: 2,
      stem: "Westcombe Accountants supports its staff in several ways. Its HR director picks three recent cases from the year's staff records, each involving a different member of staff and a different helper, to show the board how the support works in practice. Match each case to the form of support it shows: coaching, mentoring or counselling.",
      rows: ["Erin's supervisor sits with her each day for two weeks while she learns to run the month-end close, commenting on each attempt", "After a bereavement, Joe meets a trained adviser through the firm's assistance programme, who listens while he works out how to manage his workload", "Lena, a partner in another office, meets Sami now and then to talk over which specialism he should build over the coming years"],
      cols: ["Coaching", "Mentoring", "Counselling"],
      answer: [0, 2, 1],
      why: "Erin gets short-term help with one task from her own supervisor: coaching. Joe gets confidential, non-directive help with a personal problem: counselling. Sami gets long-term career guidance from someone outside his line: mentoring.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-16", o: "e3d", type: "mr", marks: 2, diff: 2,
      stem: "Nadia Ferreira, a part-qualified accountant at Ollerton Pharma, is drawing up her personal development plan after her annual appraisal. She hopes to become a finance business partner within two years. As a first step she lists five points about herself and her situation for a personal SWOT analysis. Which TWO of her points are opportunities?",
      options: ["She speaks fluent Portuguese", "The company opens an office in Brazil next year", "She finds speaking to large groups hard", "Her manager has offered to fund an advanced spreadsheet course", "Three colleagues are applying for the same role"],
      answer: [1, 3],
      wrong: { 0: "Her language skill is internal to her, so it is a strength.", 2: "Difficulty presenting is internal to her, so it is a weakness.", 4: "Rivals for the same role are external and unfavourable, so they are a threat." },
      why: "Opportunities are favourable factors outside the person. A new office in Brazil and a funded course both come from her situation, not from her own skills, and both could help her goal.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-18", o: "e3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about coaching, mentoring and counselling true or false?",
      rows: [
        "A mentor is normally the employee's own line manager",
        "Counselling aims mainly to teach job-specific skills",
        "Coaching is a long-term relationship covering the employee's whole career"
      ],
      cols: ["True", "False"],
      answer: [1, 1, 1],
      why: "All three are false. A mentor is usually someone other than the line manager; counselling helps a person work through personal or work problems; and it is mentoring, not coaching, that is long term and career-wide. Coaching builds specific skills.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-18", o: "e3a", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following a way an accountant can carry out continuing professional development?",
      rows: [
        "Attending a course on new reporting standards",
        "Reading professional journals on changes in tax law",
        "Taking on a work assignment that builds new skills"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0],
      why: "All three count as CPD. Continuing professional development covers any planned learning that keeps a professional competent, whether courses, structured reading or development on the job.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-17", o: "e3d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are steps in drawing up a personal development plan?",
      options: [
        "Identifying the gap between current and needed skills",
        "Agreeing the employee's pay rise for the coming year",
        "Setting the budget for the team's next project",
        "Setting development objectives with target dates"
      ],
      answer: [0, 3],
      wrong: { 1: "Pay rises belong to the reward system, not the development plan.", 2: "A project budget is an operational planning task, not personal development." },
      why: "A personal development plan starts from an analysis of the skills gap, then sets specific, time-bound development objectives and the activities to reach them.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e3-01", area: "e", o: ["e3a", "e3d"],
      scenario: "Hana Reyes is a trainee accountant at Brackley & Moss, a firm that uses a competence framework for every grade. At her appraisal she was rated below the level required for her grade in using spreadsheets, but above it in client communication. Her manager mentions that the firm will open a data analytics unit next year and will need staff for it. Hana is worried that new software may automate much of the bookkeeping she does now. She agrees to draw up a personal development plan and to keep a CPD record.",
      items: [
        {
          id: "mtq-e3-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each item to its heading in Hana's personal SWOT analysis.",
          rows: ["Her rating in using spreadsheets", "Her rating in client communication", "The new data analytics unit", "Software that may automate bookkeeping"],
          cols: ["Strength", "Weakness", "Opportunity", "Threat"],
          answer: [1, 0, 2, 3],
          why: "Ratings below and above the required level are internal weakness and strength. The new unit is an external opportunity; automation of her work is an external threat.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements are correct?",
          options: [
            "The gap in spreadsheet skills is a development need for her plan",
            "Hana's manager, not Hana, is responsible for her CPD",
            "A goal to 'improve spreadsheets' is SMART because it is relevant",
            "Hana should review and update her plan as she makes progress",
            "Once Hana reaches the required level, her CPD is complete",
            "The firm's competence framework is used only for recruitment"
          ],
          answer: [0, 3],
          wrong: { 1: "Each professional is responsible for their own CPD.", 2: "Relevant is only one letter: the goal has no measure and no deadline.", 4: "CPD continues throughout a career.", 5: "Here the framework is used for appraisal, and it also guides development." },
          why: "The gap between the required and current level is a development need. A PDP is a cycle, reviewed and updated as goals are met.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e3-02", area: "e", o: ["e3c"],
      scenario: "Ruth Adeyemi, finance manager at Calder Print, notes the support her staff need:\n'Leo has just joined from university and wants advice on building a career in the firm over the coming years.'\n'Nina must learn the new purchase ledger system before month end.'\n'Sam has been absent often since his divorce and seems very low.'\n'Priti wants to sharpen her report writing before next week's board paper.'",
      items: [
        {
          id: "mtq-e3-02-1", type: "match", marks: 2, diff: 2,
          stem: "Match each member of staff to the support Ruth should arrange.",
          rows: ["Leo", "Nina", "Sam", "Priti"],
          cols: ["Coaching", "Mentoring", "Counselling"],
          answer: [1, 0, 2, 0],
          why: "Leo needs long-term career guidance: mentoring. Nina and Priti need a specific skill improved soon: coaching. Sam has a personal problem affecting his work: counselling.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements are correct?",
          options: [
            "Ruth herself is well placed to coach Nina in the new system",
            "Leo's mentor should ideally be Ruth, as his line manager",
            "Sam's counsellor should tell him how to solve his problems",
            "What Sam says in counselling should be kept confidential, within legal limits",
            "Coaching Priti is a relationship lasting several years",
            "Mentoring is mainly for staff whose performance is poor"
          ],
          answer: [0, 3],
          wrong: { 1: "Mentors are usually outside the mentee's line, so he can speak freely.", 2: "Counselling is non-directive: Sam should find his own way forward.", 4: "Coaching is short-term and ends when the skill is learnt.", 5: "Mentoring supports career development, often for new joiners and future leaders." },
          why: "Line managers often coach their own staff in a task. Counselling depends on trust, so it is confidential, within legal limits.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
