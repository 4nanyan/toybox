// ACCA FA part B2: Qualities of useful financial information. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).b2 = {
  lessons: {
    b2a: {
      cap: "Useful information",
      tldr: "Useful information must be relevant and faithfully represented; comparability, verifiability, timeliness and understandability enhance it.",
      icon: "target",
      points: [
        { h: "Two fundamental qualities", t: "Information is useful only if it is **relevant** and gives a **faithful representation** of what it claims to show. Both are needed; neither alone is enough." },
        { h: "Relevance", t: "Relevant information can **make a difference** to users' decisions: it has **predictive value** (helps forecast), **confirmatory value** (confirms or corrects earlier views), or both. **Materiality** is an entity-specific aspect of relevance." },
        { h: "Faithful representation", t: "The depiction is **complete** (all that is needed to understand it), **neutral** (no bias in selection or presentation) and **free from error** (no errors or omissions in the description or process, not perfect accuracy)." },
        { h: "Four enhancing qualities", t: "**Comparability**, **verifiability**, **timeliness** and **understandability** make relevant, faithful information more useful. They cannot rescue information that is irrelevant or misleading." },
        { h: "Comparability and verifiability", t: "**Comparability** lets users see likenesses and differences across companies and over time; consistent methods help. **Verifiability** means independent, informed observers could agree the depiction is faithful, directly (counting cash) or indirectly (checking a calculation)." },
        { h: "Timeliness and understandability", t: "**Timeliness**: available in time to affect decisions. **Understandability**: classified and presented clearly and concisely, for users with reasonable business knowledge who study it with care. Complex items are not left out." },
        { h: "The cost constraint", t: "Reporting has a **cost**; the benefits of providing information should justify it. Qualities may also pull apart: waiting for certainty can cost timeliness." }
      ],
      visual: {
        kind: "compare", title: "The qualitative characteristics",
        cols: ["Type", "Test"],
        rows: [
          { h: "Relevance", cells: ["Fundamental", "Could it change a decision?"] },
          { h: "Faithful representation", cells: ["Fundamental", "Complete, neutral, free from error?"] },
          { h: "Comparability", cells: ["Enhancing", "Can users compare across firms and years?"] },
          { h: "Verifiability", cells: ["Enhancing", "Would informed observers agree?"] },
          { h: "Timeliness", cells: ["Enhancing", "Is it available in time?"] },
          { h: "Understandability", cells: ["Enhancing", "Is it clear and concise?"] }
        ]
      },
      terms: [
        { t: "Relevance", d: "The capacity of information to make a difference to users' decisions through predictive or confirmatory value." },
        { t: "Faithful representation", d: "A depiction that is complete, neutral and free from error, showing the substance of what it represents." },
        { t: "Comparability", d: "The quality that lets users identify similarities and differences between items, entities and periods." },
        { t: "Verifiability", d: "The quality that lets knowledgeable, independent observers reach agreement that a depiction is faithful." },
        { t: "Timeliness", d: "Having information available to decision-makers in time to influence their decisions." },
        { t: "Understandability", d: "Information classified, characterised and presented clearly and concisely." }
      ],
      example: {
        scenario: "Corvan Ltd's directors want to omit a large lawsuit from the notes because it would worry investors, and to publish the statements ten months after the year end to give time to 'tidy up' the figures.",
        steps: [
          "The lawsuit could change investors' decisions, so it is relevant and material.",
          "Leaving it out makes the statements incomplete and biased: not a faithful representation.",
          "Publishing ten months late damages timeliness, so the information loses relevance.",
          "Enhancing qualities cannot cure these failures: the statements would not be useful."
        ],
        answer: "Corvan must disclose the lawsuit and publish promptly; otherwise its statements fail both fundamental characteristics and timeliness."
      },
      traps: [
        { wrong: "Free from error means perfectly accurate.", right: "It means no errors or omissions in the description and process; estimates are fine if described faithfully." },
        { wrong: "Understandable means leaving complex items out.", right: "Complex items are included; users are expected to study with care." },
        { wrong: "Comparability and relevance are both fundamental.", right: "Relevance is fundamental; comparability is enhancing." },
        { wrong: "Enhancing qualities can make irrelevant information useful.", right: "They only add to information that is already relevant and faithful." }
      ],
      check: {
        q: "Which is a fundamental qualitative characteristic?",
        options: ["Timeliness", "Faithful representation", "Understandability"],
        answer: 1,
        why: "The two fundamental characteristics are relevance and faithful representation; timeliness and understandability are enhancing."
      }
    }
  },
  questions: [
    // b2a: qualitative characteristics of useful financial information
    {
      id: "b2a-01", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "According to the Conceptual Framework, what are the two fundamental qualitative characteristics of useful financial information?",
      options: [
        "Comparability and timeliness",
        "Verifiability and understandability",
        "Relevance and faithful representation",
        "Prudence and consistency"
      ],
      answer: 2,
      wrong: { 0: "Both are enhancing characteristics.", 1: "Both are enhancing characteristics.", 3: "These are accounting concepts, not the fundamental characteristics." },
      why: "Information must be relevant and faithfully represented to be useful; comparability, verifiability, timeliness and understandability enhance it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-02", o: "b2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are enhancing qualitative characteristics?",
      options: ["Relevance", "Comparability", "Faithful representation", "Timeliness", "Materiality"],
      answer: [1, 3],
      wrong: { 0: "Relevance is a fundamental characteristic.", 2: "Faithful representation is a fundamental characteristic.", 4: "Materiality is an entity-specific aspect of relevance." },
      why: "The four enhancing characteristics are comparability, verifiability, timeliness and understandability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-03", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the enhancing characteristic it describes.",
      rows: [
        "Informed, independent people could agree the figure is faithful",
        "Users can see likenesses and differences between companies and years",
        "Information reaches users soon enough to affect their decisions",
        "Information is classified and presented clearly and concisely"
      ],
      cols: ["Comparability", "Verifiability", "Timeliness", "Understandability"],
      answer: [1, 0, 2, 3],
      why: "Verifiability is agreement among independent observers; comparability is seeing similarities and differences; timeliness is availability in time; understandability is clear, concise presentation.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-04", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Information has ________ value if it helps users confirm or correct their earlier assessments.\nWhich word correctly completes this sentence?",
      options: ["predictive", "confirmatory", "neutral", "verifiable"],
      answer: 1,
      wrong: { 0: "Predictive value helps users forecast future outcomes.", 2: "Neutrality is part of faithful representation, not a kind of value.", 3: "Verifiability is an enhancing characteristic, not a kind of value." },
      why: "Relevant information has predictive value, confirmatory value or both. Confirmatory value is feedback on earlier expectations.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-05", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "A perfectly faithful representation would have which three features?",
      options: [
        "Timely, comparable, verifiable and understandable",
        "Prudent, consistent and material",
        "Relevant, understandable and timely",
        "Complete, neutral and free from error"
      ],
      answer: 3,
      wrong: { 0: "These are enhancing characteristics.", 1: "These are accounting concepts, not the parts of faithful representation.", 2: "These mix a fundamental characteristic with enhancing ones." },
      why: "A faithful representation is complete (all needed information), neutral (without bias) and free from error (no errors or omissions in the description or process).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-06", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the qualitative characteristics true or false?",
      rows: [
        "Free from error means accurate in every respect",
        "Neutral information is without bias in selection or presentation",
        "A complete depiction includes the explanations users need",
        "Understandability means complex items should be left out"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Free from error does not mean perfect accuracy, since estimates are allowed if described faithfully. Neutral means unbiased; complete includes descriptions and explanations. Complex items stay in, as leaving them out would make information incomplete.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-07", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Juno Ltd publishes its financial statements 14 months after its year end, by which time investors have already made their decisions. Which characteristic is most clearly lacking?",
      options: ["Verifiability", "Timeliness", "Comparability", "Understandability"],
      answer: 1,
      wrong: { 0: "Late figures can still be checked.", 2: "Lateness does not stop comparison with other years.", 3: "Lateness does not make the figures unclear." },
      why: "Timeliness means information is available to users in time to influence their decisions; publishing after decisions are made reduces its usefulness.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-08", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Ormond plc choose which of several valid estimates to use by always picking the one that gives the best-looking result. Which part of faithful representation is most clearly lacking?",
      options: ["Completeness", "Timeliness", "Neutrality", "Comparability"],
      answer: 2,
      wrong: { 0: "Nothing has been left out; the problem is bias in the choice.", 1: "Timeliness is an enhancing characteristic and not the issue.", 3: "Comparability is an enhancing characteristic, not part of faithful representation." },
      why: "Neutral information is free from bias in its selection and presentation; choosing estimates to flatter results is bias.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-09", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "How does the Conceptual Framework describe materiality?",
      options: [
        "As an entity-specific aspect of relevance",
        "As a fifth enhancing characteristic",
        "As a fixed percentage of revenue set by the IASB",
        "As part of verifiability"
      ],
      answer: 0,
      wrong: { 1: "There are only four enhancing characteristics; materiality is not one.", 2: "No fixed percentage is set; it depends on each entity.", 3: "Materiality is about influencing decisions, not about agreement among observers." },
      why: "Materiality depends on the nature or size of items in the context of each entity's report, so the Framework treats it as an entity-specific aspect of relevance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-10", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "For understandability, financial statements are prepared for users who ________.\nWhich words correctly complete this sentence?",
      options: [
        "have no knowledge of business",
        "are qualified accountants",
        "know business reasonably well and study it with care",
        "read only the summary on the first page of the report"
      ],
      answer: 2,
      wrong: { 0: "Users are assumed to have reasonable business knowledge.", 1: "Users need not be accountants; they may seek advice on complex matters.", 3: "Users are expected to review the information diligently." },
      why: "Statements are prepared for users with reasonable knowledge of business and economic activities who review and analyse the information diligently.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-11", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. Enhancing characteristics can make information useful even if it is not relevant.\n2. Comparability is helped when a company uses the same policies from year to year.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: enhancing characteristics cannot rescue irrelevant information; statement 2 is right.", 2: "Statement 1 is wrong.", 3: "Statement 2 is right: consistent methods help comparison over time." },
      why: "Enhancing characteristics add to information that is already relevant and faithfully represented; they cannot make irrelevant information useful. Consistency supports comparability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-12", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which constraint does the Conceptual Framework place on what financial information is reported?",
      options: [
        "Information must be reported only if it raises profit",
        "Only information that has been audited may be reported",
        "Only historical information may ever be reported",
        "Its benefits should justify the cost of reporting it"
      ],
      answer: 3,
      wrong: { 0: "Reporting must be neutral; its effect on profit is irrelevant.", 1: "Unaudited information may also be reported.", 2: "Forward-looking information may be useful too, as long as it is faithful." },
      why: "Reporting information has costs for preparers and users, so the Framework treats cost as a pervasive constraint: the benefits should justify the costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-13", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the components of a faithful representation?",
      options: ["Complete", "Neutral", "Free from error", "Timely"],
      answer: 3,
      wrong: { 0: "Completeness is a component of faithful representation.", 1: "Neutrality is a component of faithful representation.", 2: "Being free from error is a component of faithful representation." },
      why: "Faithful representation is complete, neutral and free from error. Timeliness is a separate, enhancing characteristic.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-14", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Selma, finance director of Larch Ltd, could publish the statements now using a reasonable estimate of a legal settlement, or wait six months until the case ends. What is the main trade-off?",
      options: [
        "Waiting may improve verifiability but reduce timeliness",
        "Waiting improves both timeliness and relevance",
        "Publishing now breaks faithful representation, since an estimate is used",
        "Publishing now makes the statements incomparable with other years"
      ],
      answer: 0,
      wrong: { 1: "Waiting reduces timeliness, and with it relevance.", 2: "A reasonable estimate, clearly described, can be a faithful representation.", 3: "Using an estimate does not stop comparison with other years." },
      why: "A later, settled figure can be checked more easily, but information that arrives later is less timely and less able to influence decisions; the Framework accepts estimates if described faithfully.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-15", o: "b2a", type: "match", marks: 2, diff: 3,
      stem: "Is each check an example of direct or indirect verification?",
      rows: [
        "Counting the cash in the till",
        "Recalculating inventory using the stated cost formula",
        "Counting the boxes of inventory in the warehouse"
      ],
      cols: ["Direct", "Indirect"],
      answer: [0, 1, 0],
      why: "Direct verification checks an amount by observing it, such as counting cash or inventory. Indirect verification checks the inputs and recalculates the output using the same method.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-16", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Larksworth Ltd has changed the way it values its inventory in each of the last three years, choosing each time the method that gave the highest profit. It has not disclosed the changes or restated the earlier years. An investor, Ama Owusu, is trying to see whether the company's performance is improving. Which qualitative characteristic is she most clearly denied?",
      options: [
        "Timeliness",
        "Verifiability",
        "Understandability",
        "Comparability"
      ],
      answer: 3,
      wrong: { 0: "Nothing suggests the information is late; the problem is that years cannot be set side by side.", 1: "Each year's figure could still be checked by an expert; the difficulty is comparing the years.", 2: "Each year's statements may be clear on their own; the difficulty lies between the years." },
      why: "Comparability lets users see similarities and differences over time and between entities. Unannounced yearly changes of method, without restatement, stop Ama comparing one year with the next.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-17", o: "b2a", type: "mr", marks: 2, diff: 2,
      stem: "Which FOUR of these eight are enhancing qualitative characteristics of useful financial information in the IASB's Conceptual Framework?",
      options: [
        "Relevance",
        "Comparability",
        "Prudence",
        "Verifiability",
        "Faithful representation",
        "Timeliness",
        "Materiality",
        "Understandability"
      ],
      answer: [1,3,5,7],
      wrong: { 0: "Relevance is one of the two fundamental qualitative characteristics.", 2: "Prudence supports neutrality, which is part of faithful representation; it is not a characteristic of its own.", 4: "Faithful representation is the other fundamental qualitative characteristic.", 6: "Materiality is an entity-specific aspect of relevance, not an enhancing characteristic." },
      why: "The Conceptual Framework names two fundamental characteristics, relevance and faithful representation, and four that enhance them: comparability, verifiability, timeliness and understandability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-18", o: "b2a", type: "mr", marks: 2, diff: 3,
      stem: "Which FOUR of these eight statements about the qualitative characteristics in the IASB's Conceptual Framework are correct?",
      options: [
        "Understandable information leaves out complex matters that users find hard",
        "Information is relevant if it can make a difference to users' decisions",
        "Comparability requires every entity to use the same accounting policies",
        "A faithful representation is complete, neutral and free from error",
        "Timeliness is one of the fundamental qualitative characteristics",
        "Information that is verifiable could be checked by independent observers",
        "Verifiable information is information that has been audited",
        "Information that is not timely may lose its usefulness to users"
      ],
      answer: [1,3,5,7],
      wrong: { 0: "Complex matters are not left out to make information easier; leaving them out would make it incomplete and could mislead.", 2: "Comparability allows for different policies if they are disclosed; uniform policies are not required.", 4: "Timeliness enhances usefulness; the fundamental characteristics are relevance and faithful representation.", 6: "Verifiable means knowledgeable, independent observers could reach consensus; an audit is not required." },
      why: "Relevance is the capacity to make a difference to decisions; faithful representation is complete, neutral and free from error; verifiability means independent observers could agree; information can lose its usefulness if it arrives too late.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
