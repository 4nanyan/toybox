// ACCA BT part D6: Performance appraisal. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).d6 = {
  lessons: {
    d6a: {
      cap: "Appraisal",
      tldr: "Appraisal reviews an employee's past performance and plans the future through criteria, report, interview and follow-up.",
      icon: "target",
      points: [
        { h: "What appraisal is", t: "A **systematic review** of an employee's performance and potential, used to plan their future. It looks **back** (how well was the job done?) and **forward** (targets, training, career)." },
        { h: "Purposes", t: "Assess **performance** against standards; find **training and development** needs; set **objectives**; inform **reward** and **promotion** decisions; spot **potential**; and improve **communication** between manager and employee." },
        { h: "The process", t: "**Set criteria** (what will be judged); **review** performance and prepare a report, often with a **self-appraisal**; hold an **interview** to discuss it; **follow up** with agreed action plans, training and checks on progress." },
        { h: "Narrative types", t: "**Overall assessment**: the manager writes freely about the employee; simple but vague and hard to compare. **Guided assessment**: comments on set criteria, each explained, so judgements are more consistent." },
        { h: "Grading and BARS", t: "**Grading**: each criterion is rated on a scale (such as 1 to 5). **Behaviourally anchored rating scales** tie each point on the scale to a **description of actual behaviour**, so ratings mean the same to every appraiser." },
        { h: "Results-oriented", t: "Performance is judged against **targets agreed in advance** with the employee. It is objective and motivating, but needs measurable targets and may ignore how results were achieved." },
        { h: "360-degree and upward", t: "**360-degree**: feedback from the manager, **peers**, **subordinates**, customers and the employee. **Upward**: **subordinates** appraise their manager. Both give a fuller picture but need trust and anonymity." },
        { h: "Benefits and barriers", t: "Benefits: feedback, motivation, development and better planning. Lockett's barriers: appraisal seen as **confrontation**, **judgement**, a **chat**, **bureaucracy**, **unfinished business** or an **annual event**." }
      ],
      visual: {
        kind: "cycle", title: "The appraisal process",
        steps: [
          { h: "Set criteria", t: "Agree what will be judged and the standard expected" },
          { h: "Review", t: "Gather evidence and prepare a report, often with self-appraisal" },
          { h: "Interview", t: "Discuss performance, problems and plans with the employee" },
          { h: "Follow up", t: "Carry out agreed actions, training and checks on progress" }
        ]
      },
      terms: [
        { t: "Performance appraisal", d: "A systematic review of an employee's performance and potential, used to plan their improvement and development." },
        { t: "Guided assessment", d: "An appraisal in which the manager comments on set criteria, each explained so it is understood the same way." },
        { t: "Grading", d: "An appraisal method that rates each criterion on a numbered or lettered scale." },
        { t: "Behaviourally anchored rating scale", d: "A rating scale whose points are each described by examples of actual job behaviour." },
        { t: "Results-oriented appraisal", d: "Judging performance against targets agreed in advance between manager and employee." },
        { t: "360-degree feedback", d: "Appraisal drawing on views from everyone around the employee: manager, peers, subordinates, customers and self." },
        { t: "Upward appraisal", d: "Appraisal of a manager by the people who report to them." }
      ],
      example: {
        scenario: "At Fennick Logistics, depot managers write a free paragraph on each driver once a year. Drivers say the comments are vague and that nothing is done afterwards. The HR manager, Ruth, wants a fairer, more useful scheme.",
        steps: [
          "Current method: overall assessment, which is vague and hard to compare across depots.",
          "Barriers: an annual event, and unfinished business because there is no follow-up.",
          "Improve the method: agree results-oriented targets (on-time deliveries, fuel use, safety) and a behaviourally anchored scale for customer care.",
          "Improve the process: hold an interview, agree an action plan, and review it every quarter."
        ],
        answer: "Clear criteria, comparable ratings and real follow-up turn Fennick's appraisal from a yearly formality into a tool for improving performance."
      },
      traps: [
        { wrong: "Appraisal is only about deciding pay.", right: "Its main aims include development, objectives and potential; reward is one use." },
        { wrong: "The interview ends the process.", right: "Follow-up (action plans, training, progress checks) completes it." },
        { wrong: "Upward appraisal and 360-degree are the same.", right: "Upward uses only subordinates; 360-degree uses peers, subordinates, manager, customers and self." },
        { wrong: "Grading and BARS are the same.", right: "BARS anchors each point on the scale with a description of behaviour; simple grading does not." },
        { wrong: "Appraisal as chat is a good sign.", right: "A friendly chat with no real assessment or action is one of Lockett's barriers." }
      ],
      check: {
        q: "In which appraisal method do a manager's own staff give feedback on the manager?",
        options: ["Upward appraisal", "Guided assessment", "Grading"],
        answer: 0,
        why: "In upward appraisal, subordinates appraise the person they report to."
      }
    }
  },
  questions: [
    {
      id: "d6a-01", o: "d6a", type: "mc", marks: 1, diff: 1,
      stem: "An appraisal method in which performance is judged against targets agreed in advance is ________ appraisal.\nWhich word correctly completes this sentence?",
      options: ["upward", "results-oriented", "guided"],
      answer: 1,
      wrong: { 0: "Upward appraisal is subordinates assessing their manager.", 2: "Guided assessment is comment on set, explained criteria, not on agreed targets." },
      why: "Results-oriented appraisal measures performance against targets the manager and employee agreed beforehand.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-02", o: "d6a", type: "mc", marks: 1, diff: 1,
      stem: "The final stage of the appraisal process is ________.\nWhich word correctly completes this sentence?",
      options: ["follow-up", "the interview", "setting criteria"],
      answer: 0,
      wrong: { 1: "The interview comes before follow-up.", 2: "Setting criteria is the first stage." },
      why: "Appraisal runs from setting criteria, through review and report, to the interview, and ends with follow-up: carrying out and checking the agreed actions.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-03", o: "d6a", type: "mc", marks: 1, diff: 2,
      stem: "A rating scale in which each point is described by examples of actual job behaviour is a ________.\nWhich words correctly complete this sentence?",
      options: ["guided assessment", "simple grading scale", "behaviourally anchored scale"],
      answer: 2,
      wrong: { 0: "Guided assessment is written comment on explained criteria, not a rating scale.", 1: "Simple grading gives a scale without behavioural descriptions at each point." },
      why: "Behaviourally anchored rating scales tie each point on the scale to a description of behaviour, so different appraisers read ratings the same way.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-04", o: "d6a", type: "mc", marks: 1, diff: 2,
      stem: "According to Lockett, an appraisal seen as a friendly talk that avoids any real assessment is appraisal as ________.\nWhich word correctly completes this sentence?",
      options: ["judgement", "chat", "confrontation"],
      answer: 1,
      wrong: { 0: "Appraisal as judgement is the manager acting as a judge handing down a verdict.", 2: "Confrontation is a clash of views, the opposite of a cosy talk." },
      why: "Lockett named appraisal as chat as a barrier: a pleasant conversation with no real judgement of performance and no agreed action.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-05", o: "d6a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are purposes of performance appraisal?",
      options: ["Identifying training needs", "Setting statutory pay rates", "Assessing potential for promotion"],
      answer: [0, 2],
      wrong: { 1: "Statutory pay rates are set by law, not by an employer's appraisal." },
      why: "Appraisal finds training and development needs, assesses potential, sets objectives and informs reward and promotion decisions within the organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-06", o: "d6a", type: "match", marks: 1, diff: 1,
      stem: "Does each appraisal method use feedback from the employee's subordinates?",
      rows: ["360-degree feedback", "Overall assessment by the line manager"],
      cols: ["Yes", "No"],
      answer: [0, 1],
      why: "360-degree feedback gathers views from subordinates, peers, the manager and others. An overall assessment is written by the line manager alone.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-07", o: "d6a", type: "mc", marks: 1, diff: 2,
      stem: "In upward appraisal, a manager is appraised by ________.\nWhich words correctly complete this sentence?",
      options: ["their own manager", "external customers", "their subordinates"],
      answer: 2,
      wrong: { 0: "That is ordinary top-down appraisal.", 1: "Customers may contribute to 360-degree feedback, not to upward appraisal." },
      why: "Upward appraisal reverses the usual direction: the people who report to a manager assess how well they are managed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-08", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the main weakness of an overall assessment?",
      options: [
        "It needs measurable targets agreed in advance",
        "It needs feedback from many people",
        "It needs detailed behavioural descriptions",
        "It is vague and hard to compare between staff"
      ],
      answer: 3,
      wrong: { 0: "That is a demand of results-oriented appraisal.", 1: "That is a demand of 360-degree feedback.", 2: "That is a demand of behaviourally anchored scales." },
      why: "An overall assessment is a free written account by the manager. It is simple, but different managers write in different ways, so results are vague and hard to compare.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-09", o: "d6a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about performance appraisal true or false?",
      rows: [
        "Appraisal looks back at past performance and forward to future plans",
        "The appraisal process ends when the interview is over",
        "A self-appraisal by the employee can form part of the review",
        "Appraisal is used only to decide pay rises"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Appraisal reviews the past to plan the future. Follow-up after the interview completes it. Employees often appraise themselves first. Reward is one use among several, such as development and objective setting.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-10", o: "d6a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Guided assessment asks the manager to comment on set criteria, each explained.\n(2) 360-degree feedback uses only the views of the employee's subordinates.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false and statement 1 is true.", 2: "Statement 2 is false: views only from subordinates describe upward appraisal.", 3: "Statement 1 is true: it defines guided assessment." },
      why: "Guided assessment gives the manager defined criteria to comment on. 360-degree feedback draws on the manager, peers, subordinates, customers and the employee, not subordinates alone.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-11", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "At Corbridge Insurance, staff are appraised every December. Managers fill in a six-page form, send it to HR and file a copy. Staff say the forms are never read again and that the aim seems to be to keep HR happy. Which barrier to appraisal does this mainly show?",
      options: [
        "Appraisal as confrontation",
        "Appraisal as bureaucracy",
        "Appraisal as judgement",
        "Appraisal as chat"
      ],
      answer: 1,
      wrong: { 0: "Nothing suggests a clash of views between manager and employee.", 2: "The issue is paperwork for its own sake, not a manager passing verdict.", 3: "The problem is form-filling, not a cosy talk that avoids assessment." },
      why: "Lockett's appraisal as bureaucracy is form-filling done to satisfy the system rather than to improve performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-12", o: "d6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are barriers to effective appraisal identified by Lockett?",
      options: [
        "Appraisal as an annual event",
        "Appraisal as continuous feedback",
        "Appraisal as unfinished business",
        "Appraisal as joint problem-solving",
        "Appraisal as goal setting"
      ],
      answer: [0, 2],
      wrong: { 1: "Continuous feedback is a cure for the annual-event barrier, not a barrier.", 3: "Joint problem-solving is a constructive approach to the interview.", 4: "Setting goals is a purpose of appraisal." },
      why: "Lockett's barriers are appraisal as confrontation, judgement, chat, bureaucracy, unfinished business and an annual event.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-13", o: "d6a", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the appraisal method.",
      rows: [
        "Each criterion is rated from 1 (poor) to 5 (excellent)",
        "Peers, subordinates, the manager and customers all give views",
        "Sales achieved are compared with the target agreed in January",
        "The manager writes a free account of the employee's year"
      ],
      cols: ["Grading", "360-degree feedback", "Results-oriented", "Overall assessment"],
      answer: [0, 1, 2, 3],
      why: "A numbered scale per criterion is grading. Views from all around the employee make 360-degree feedback. Comparing results with agreed targets is results-oriented. A free written account is overall assessment.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-14", o: "d6a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is LEAST likely to be a benefit of appraisal for the organisation?",
      options: [
        "Better data on training needs",
        "Identifying staff for succession",
        "Removing the need for day-to-day feedback",
        "Linking staff objectives to its goals"
      ],
      answer: 2,
      wrong: { 0: "Appraisal records show where training is needed.", 1: "Assessing potential helps plan who can step up.", 3: "Setting objectives in appraisal ties individual work to organisational goals." },
      why: "Appraisal adds to day-to-day feedback; relying on it alone creates Lockett's 'annual event' barrier, where problems wait a year to be raised.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-15", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Owen manages a call centre team. In his appraisal interview with Dana he lists her faults, refuses to hear her side and tells her what her rating will be. Dana leaves feeling attacked and resentful. Which barrier does this most clearly show?",
      options: [
        "Appraisal as an annual event",
        "Appraisal as unfinished business",
        "Appraisal as confrontation",
        "Appraisal as chat"
      ],
      answer: 2,
      wrong: { 0: "Nothing here concerns how often appraisal happens.", 1: "The problem is the hostile meeting, not a lack of follow-up.", 3: "A chat avoids criticism; Owen does the reverse." },
      why: "Appraisal as confrontation is a meeting where criticism and disagreement turn into conflict, leaving the employee defensive rather than motivated to improve.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d6-01", area: "d", o: ["d6a"],
      scenario: "Comments from staff at Halworth Engineering about its appraisal scheme:\n1. 'My manager just told me where I'd gone wrong, as if passing sentence.'\n2. 'We talked about football for most of it, then he said I was doing fine.'\n3. 'We agreed I'd go on a project management course. Nothing ever happened.'\n4. 'Problems from March are not mentioned until the review the following January.'",
      items: [
        {
          id: "mtq-d6-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each comment to the barrier to appraisal it best illustrates.",
          rows: ["Comment 1", "Comment 2", "Comment 3", "Comment 4"],
          cols: ["Judgement", "Chat", "Unfinished business", "Annual event"],
          answer: [0, 1, 2, 3],
          why: "Passing sentence is appraisal as judgement. A friendly talk with no assessment is chat. Agreed actions never carried out are unfinished business. Problems saved for a yearly review show appraisal as an annual event.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following changes would best address the problems in comments 3 and 4?",
          options: [
            "Reviewing agreed action plans at regular points during the year",
            "Making the appraisal form longer and more detailed",
            "Giving feedback on problems when they arise",
            "Moving the yearly review from January to June",
            "Leaving training decisions until the next appraisal",
            "Holding the interview without the employee present"
          ],
          answer: [0, 2],
          wrong: { 1: "A longer form adds bureaucracy and does not make actions happen.", 3: "Changing the month keeps it an annual event.", 4: "Waiting a year makes unfinished business worse.", 5: "An interview needs the employee, and this does nothing for follow-up." },
          why: "Regular progress checks deal with unfinished business, and feedback given as problems arise stops appraisal being only an annual event.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d6-02", area: "d", o: ["d6a"],
      scenario: "Brightwater Housing Trust is redesigning its appraisal scheme. The chief executive, Nadine, wants ratings that mean the same to every manager, a way for team leaders to learn how their own staff see them, and pay rises linked to agreed outcomes such as repairs completed on time. She also wants the scheme to run as a clear sequence of stages each year.",
      items: [
        {
          id: "mtq-d6-02-1", type: "match", marks: 2, diff: 2,
          stem: "Match each feature, three of them Nadine's aims, to the appraisal method that provides it.",
          rows: [
            "Ratings that mean the same to every manager",
            "Team leaders learning how their own staff see them",
            "Pay linked to agreed outcomes such as repairs on time",
            "A free written account of each person's year"
          ],
          cols: ["Behaviourally anchored scales", "Upward appraisal", "Results-oriented", "Overall assessment"],
          answer: [0, 1, 2, 3],
          why: "Behavioural anchors make ratings consistent across appraisers. Upward appraisal gives managers their subordinates' views. Results-oriented appraisal measures agreed outcomes. A free written account is overall assessment.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-02-2", type: "mc", marks: 2, diff: 1,
          stem: "Which order of stages should Brightwater's appraisal follow?",
          options: [
            "Interview, set criteria, review, follow up",
            "Set criteria, review, interview, follow up",
            "Review, follow up, set criteria, interview",
            "Set criteria, interview, follow up, review"
          ],
          answer: 1,
          wrong: { 0: "Criteria must be set before anything is discussed.", 2: "Follow-up cannot come before the interview that agrees the actions.", 3: "Performance must be reviewed before the interview discusses it." },
          why: "Criteria are set first, performance is reviewed against them, the interview discusses the review, and follow-up carries out what was agreed.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
