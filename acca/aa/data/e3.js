// ACCA AA part E3: Written representations. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).e3 = {
  lessons: {
    e3a: {
      cap: "What they are for",
      tldr: "Written representations are management's written confirmations to the auditor, given in a dated letter just before the report is signed.",
      icon: "book",
      points: [
        { h: "A definition", t: "A **written representation** is a written statement by **management** to the auditor that confirms certain matters or supports other audit evidence. It is covered by **ISA 580**." },
        { h: "What they are not", t: "The **financial statements**, the assertions in them, and the books and records that support them are **not** written representations." },
        { h: "Why they are needed", t: "They confirm that management accepts its **responsibilities**, and they give evidence on matters known only to management, such as its **intentions** and **plans**." },
        { h: "Who gives them", t: "Management with **responsibility** for the financial statements and **knowledge** of the matters, usually the chief executive and finance director, or **those charged with governance**." },
        { h: "The letter", t: "They are usually given as a **representation letter** addressed to the auditor, drafted by the auditor and printed and signed by the client, often after **board approval**." },
        { h: "When it is dated", t: "The letter is dated **as near as practicable to, but not after**, the date of the auditor's report, so it covers events up to the signing." },
        { h: "What it covers", t: "It covers **all the financial statements and periods** the auditor's report refers to, including comparatives where the opinion covers them." },
        { h: "Oral first", t: "Many representations are first made **orally** during the audit; the letter puts the important ones **in writing**, which makes them more reliable and clear." }
      ],
      visual: {
        kind: "flow", title: "Getting the representation letter",
        steps: [
          { h: "During the audit", t: "Note oral explanations from management" },
          { h: "Draft", t: "Auditor drafts the letter of matters to confirm" },
          { h: "Approve", t: "Board discusses and approves the letter" },
          { h: "Sign and date", t: "Management signs it, close to the report date" },
          { h: "Report", t: "Auditor signs the report on or after that date" }
        ]
      },
      terms: [
        { t: "Written representation", d: "A written statement by management to the auditor confirming certain matters or supporting other audit evidence." },
        { t: "Representation letter", d: "The letter, addressed to the auditor and signed by management, that sets out its written representations." },
        { t: "ISA 580", d: "The auditing standard on written representations." }
      ],
      example: {
        scenario: "The auditor of Mallinson Co plans to sign the auditor's report on 14 March 20X7. The finance director offers to sign the representation letter on 2 February, before he goes on leave, and says the managing director 'has nothing to add'.",
        steps: [
          "Rule: the letter is dated as near as practicable to, but not after, the date of the auditor's report.",
          "2 February is six weeks before signing, so the letter would not cover events in between.",
          "Rule: the letter comes from management with responsibility for the statements, usually the chief executive and finance director.",
          "So the managing director should sign too, and the letter should be signed close to 14 March."
        ],
        answer: "The auditor should obtain the letter signed by both directors and dated close to 14 March, or update it if signed early."
      },
      traps: [
        { wrong: "The financial statements are a written representation.", right: "ISA 580 excludes the statements, their assertions and the books and records." },
        { wrong: "The letter can be dated after the auditor's report.", right: "It is dated as near as practicable to, but not after, the report date." },
        { wrong: "The auditor signs the representation letter.", right: "Management signs it; the auditor usually drafts it." }
      ],
      check: {
        q: "To whom is the representation letter addressed?",
        options: ["The shareholders", "The auditor", "The tax authority"],
        answer: 1,
        why: "Written representations are statements by management to the auditor, so the letter is addressed to the auditor."
      }
    },
    e3b: {
      cap: "How much they weigh",
      tldr: "Representations are evidence but weak alone: they cannot replace evidence that should exist, and doubts about them affect the report.",
      icon: "scale",
      points: [
        { h: "Evidence, but limited", t: "Written representations are **audit evidence**, but on their own they **do not provide sufficient appropriate evidence** about any of the matters they cover." },
        { h: "Why they are weak", t: "They come from **management**, the party whose statements are being audited, so they are **internally generated** and may be biased." },
        { h: "No substitute", t: "A representation **cannot replace** other evidence the auditor could expect to exist, such as a confirmation or an invoice. Getting one does not cut the work needed elsewhere." },
        { h: "Where they help most", t: "They are most useful on matters where **little other evidence** exists: management's **intentions**, its **plans**, or facts only it knows, such as all related parties." },
        { h: "Conflicting evidence", t: "If a representation is **inconsistent** with other evidence, the auditor performs **further procedures** to resolve it and reconsiders how far management can be trusted." },
        { h: "Doubts about integrity", t: "Serious doubt about management's **integrity**, **competence** or diligence may make all its representations **unreliable**, and may affect the auditor's report." },
        { h: "Refusal to give them", t: "If management will not give a representation, the auditor **discusses** it, re-evaluates management's **integrity** and decides the effect on the **opinion**." },
        { h: "The required ones", t: "If the representations on management's **responsibilities** are refused or unreliable, the auditor must **disclaim** an opinion." }
      ],
      visual: {
        kind: "scale", title: "Reliability of evidence",
        left: { h: "Less reliable", t: "Oral, internal, from management" },
        right: { h: "More reliable", t: "Written, external, gathered by the auditor" },
        marks: [
          { at: 10, h: "Oral explanation" },
          { at: 35, h: "Written representation" },
          { at: 65, h: "Client's own documents" },
          { at: 90, h: "Third-party confirmation" }
        ]
      },
      terms: [
        { t: "Management integrity", d: "The honesty and ethical values of management, which affect how far its statements can be believed." },
        { t: "Disclaimer of opinion", d: "A report in which the auditor states that it does not express an opinion, because it cannot obtain sufficient appropriate evidence and the possible effects are material and pervasive." }
      ],
      example: {
        scenario: "The finance director of Brockworth Co offers a written representation that receivables of $2.6m are all recoverable, so 'there is no need to circularise customers'. The auditor's ageing shows $0.4m over a year old.",
        steps: [
          "Rule: a representation cannot replace evidence the auditor could expect to exist.",
          "Confirmations and receipts after the year end are available, so the circularisation should go ahead.",
          "Rule: where a representation conflicts with other evidence, further procedures are needed.",
          "The $0.4m of old debts conflicts with 'all recoverable', so the auditor tests those balances and reconsiders reliance on the director."
        ],
        answer: "The representation is no substitute for testing receivables; the auditor continues the work and investigates the old debts."
      },
      traps: [
        { wrong: "A written representation is strong evidence because it is in writing.", right: "Writing helps, but it is still management's own statement and weak on its own." },
        { wrong: "A representation can replace a test that is costly.", right: "It cannot replace evidence the auditor could expect to exist." },
        { wrong: "A refused representation is a minor matter.", right: "It may cast doubt on integrity and affect the opinion, even forcing a disclaimer." }
      ],
      check: {
        q: "Why are written representations alone not sufficient appropriate evidence?",
        options: ["They come from management, whose statements are being audited", "They are always given orally", "They are prepared by the auditor"],
        answer: 0,
        why: "Representations are internally generated by management, so the auditor needs other evidence before relying on the matters they cover."
      }
    },
    e3c: {
      cap: "What must be covered",
      tldr: "Management confirms its responsibilities, full access and complete records; other ISAs add matters such as fraud and related parties.",
      icon: "layers",
      points: [
        { h: "Preparing the statements", t: "Management confirms it has fulfilled its responsibility for **preparing the financial statements** under the applicable framework, including a true and fair view, as set out in the terms of the engagement." },
        { h: "Information and access", t: "Management confirms it has given the auditor **all relevant information and access** agreed in the terms of the engagement." },
        { h: "All transactions recorded", t: "Management confirms that **all transactions** have been recorded and are reflected in the financial statements." },
        { h: "Fraud and laws", t: "Other ISAs require representations that management has told the auditor of all known or suspected **fraud** and of all known **non-compliance with laws and regulations**." },
        { h: "Related parties and events", t: "Also: all **related parties** and their transactions are disclosed, and all **events after the reporting period** that need adjusting or disclosing have been dealt with." },
        { h: "Misstatements and claims", t: "Also: the effects of **uncorrected misstatements** are immaterial, with a list attached, and all known **litigation and claims** have been disclosed and accounted for." },
        { h: "Estimates and going concern", t: "Also: significant **assumptions** in accounting estimates are reasonable, and, where doubt exists, management's **plans** for the future are feasible." },
        { h: "Specific matters", t: "The auditor may ask for **other representations** on matters material to the statements where the evidence relies on management's intentions or knowledge, such as holding an investment long term." }
      ],
      visual: {
        kind: "compare", title: "The representation letter",
        cols: ["Kind", "Examples"],
        rows: [
          { h: "Required by ISA 580", cells: ["Always", "Responsibility for statements, access, all transactions"] },
          { h: "Required by other ISAs", cells: ["Always, by topic", "Fraud, laws, related parties, later events, claims"] },
          { h: "More by topic", cells: ["When relevant", "Uncorrected misstatements, estimates, going concern plans"] },
          { h: "Specific", cells: ["As needed", "Intentions, such as keeping an asset"] }
        ]
      },
      terms: [
        { t: "Related party", d: "A person or entity closely connected to the reporting entity, such as a director, a close family member or a company under common control." },
        { t: "Uncorrected misstatements", d: "Misstatements found by the auditor that management has decided not to correct." },
        { t: "Terms of the engagement", d: "The agreed basis of the audit, set out in the engagement letter, including management's responsibilities." }
      ],
      example: {
        scenario: "Hindmarsh Co holds shares in a supplier, classified as a long-term investment. The directors say they will keep the shares for at least five years. No other evidence of this intention exists. Hindmarsh also has a $0.3m legal claim against it.",
        steps: [
          "The classification depends on the directors' intention, which only they know.",
          "So a specific representation on the intention to hold the shares long term is appropriate.",
          "Rule: ISA 501 requires a representation that all known litigation and claims have been disclosed.",
          "The auditor still asks the lawyers about the $0.3m claim; the representation supports, but does not replace, that evidence."
        ],
        answer: "The letter should include the general representations plus confirmations on the intention to hold the shares and on litigation and claims."
      },
      traps: [
        { wrong: "Written representations are optional.", right: "ISA 580 requires the representations on responsibilities, access and complete recording." },
        { wrong: "Any matter can be covered by a representation instead of testing.", right: "Specific representations suit matters of intention or knowledge, alongside other evidence." },
        { wrong: "The uncorrected misstatements list is kept by the auditor only.", right: "A summary is included in or attached to the representation." },
        { wrong: "Ask for a written representation on any balance, such as purchases or additions to plant.", right: "Ask only where judgement or intent is involved or no other evidence exists; invoices, bank records and inspection cover purchases and additions." }
      ],
      check: {
        q: "Which of these is a representation ISA 580 always requires?",
        options: ["That all transactions have been recorded", "That the entity will make a profit next year", "That the audit fee is reasonable"],
        answer: 0,
        why: "ISA 580 requires management to confirm that all transactions have been recorded and reflected in the financial statements."
      }
    }
  },
  questions: [
    // e3a: what written representations are and how they are obtained
    {
      id: "e3a-01", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "A written representation is a written statement by ________ provided to the auditor to confirm certain matters or to support other audit evidence.\nWhich word correctly completes this sentence?",
      options: ["the shareholders of the entity", "management", "the entity's bank or other lenders", "the audit engagement partner"],
      answer: 1,
      wrong: { 0: "Shareholders do not give representations to the auditor.", 2: "A bank gives confirmations, which are external evidence, not representations.", 3: "The auditor receives representations; it does not give them." },
      why: "ISA 580 defines a written representation as a written statement by management provided to the auditor to confirm matters or support other evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-02", o: "e3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are NOT written representations under ISA 580?",
      options: ["The financial statements themselves", "The entity's books and records", "A signed letter confirming all related parties have been disclosed", "A signed letter confirming the directors' plans for a loss-making division", "A signed letter confirming all transactions have been recorded"],
      answer: [0, 1],
      wrong: { 2: "This is a written representation on related parties.", 3: "This is a written representation on management's plans.", 4: "This is one of the representations ISA 580 always requires." },
      why: "ISA 580 states that written representations do not include the financial statements, the assertions in them, or the supporting books and records.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-03", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "The auditor of Harlow Vale Co expects to sign the auditor's report on 20 April 20X7. Which is the BEST date for the representation letter?",
      options: ["31 December 20X6, the year end", "1 March 20X7, the day the final audit fieldwork starts", "1 May 20X7, after the report is signed", "20 April 20X7, or just before it"],
      answer: 3,
      wrong: { 0: "The year end is too early: the letter would miss months of events.", 1: "The start of fieldwork is too early to cover matters found later.", 2: "The letter must not be dated after the auditor's report." },
      why: "ISA 580 requires the letter to be dated as near as practicable to, but not after, the date of the auditor's report.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-04", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Why must the representation letter not be dated after the auditor's report?",
      options: ["The auditor's report would then rest on evidence obtained after it was signed", "The tax authority requires it", "Shareholders must sign it at the meeting", "The letter replaces the financial statements once dated"],
      answer: 0,
      wrong: { 1: "The tax authority has no part in the representation letter.", 2: "Management, not shareholders, signs the letter.", 3: "The letter never replaces the financial statements." },
      why: "Representations are evidence for the opinion. The report can be dated only when sufficient appropriate evidence, including the representations, has been obtained.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-05", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "From whom should the auditor normally request written representations?",
      options: ["Management responsible for the statements", "The most junior accounts clerk, who prepared the ledgers himself", "The entity's external lawyers", "The entity's largest customer"],
      answer: 0,
      wrong: { 1: "A junior clerk lacks responsibility for the financial statements as a whole.", 2: "Lawyers give external confirmations on claims, not management representations.", 3: "A customer is a third party, not management." },
      why: "ISA 580 asks for representations from management with appropriate responsibilities for the financial statements and knowledge of the matters, usually the chief executive and finance director.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-06", o: "e3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the representation letter true or false?",
      rows: ["It is addressed to the auditor", "It should cover all periods referred to in the auditor's report", "It is signed by the audit engagement partner", "It may be drafted by the auditor for management to approve and sign"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "The letter is addressed to the auditor, covers all periods in the report and is often drafted by the auditor; management, not the partner, signs it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-07", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "During the audit, the managing director of Pelworth Co told the audit senior that a building will be sold next year. Why should this be confirmed in writing?",
      options: ["Oral statements are not audit evidence at all", "It is clearer and more reliable than an oral statement", "A written confirmation proves the building will be sold", "It allows the auditor to skip reviewing the board minutes on the sale"],
      answer: 1,
      wrong: { 0: "Oral explanations are evidence, but weaker than written ones.", 2: "A representation records an intention; it does not prove it will happen.", 3: "The minutes should still be read for corroboration." },
      why: "Putting important oral explanations in writing makes them clearer and more reliable, and confirms that management stands by them.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-08", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Written representations are needed to confirm management's acknowledgement of its responsibilities.\n2. Written representations are needed for matters where other evidence is limited, such as management's intentions.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: representations cover intentions.", 1: "Statement 1 is also correct: management confirms its responsibilities.", 3: "Both statements describe purposes of representations." },
      why: "Representations confirm that management accepts its responsibilities and give evidence on matters, such as intentions, where little else is available.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-09", o: "e3a", type: "mc", marks: 2, diff: 3,
      stem: "The representation letter of Torrisdale Co was signed on 2 March 20X7. Because of delays, the auditor's report will now be signed on 30 April 20X7. What should the auditor do?",
      options: ["Sign the report on 2 March to match the letter", "Accept the letter as it stands", "Obtain an update dated close to 30 April", "Treat the gap as a limitation on scope and disclaim an opinion"],
      answer: 2,
      wrong: { 0: "The report cannot be dated before all evidence has been obtained.", 1: "A letter two months old would not cover events up to signing.", 3: "Getting an updated representation is easy; there is no limitation that justifies a disclaimer." },
      why: "The letter must be dated as near as practicable to the report date, so the auditor obtains an updated representation covering the period to 30 April.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-10", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Which ISA deals with written representations?",
      options: ["ISA 500", "ISA 570", "ISA 580", "ISA 700"],
      answer: 2,
      wrong: { 0: "ISA 500 covers audit evidence in general.", 1: "ISA 570 covers going concern.", 3: "ISA 700 covers forming an opinion and the auditor's report." },
      why: "ISA 580 Written Representations sets out the auditor's duties to obtain written representations from management.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-11", o: "e3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about how written representations are obtained are correct?",
      options: ["They are usually set out in a letter addressed to the auditor", "They should cover all the financial statements and periods referred to in the report", "They must be signed by every employee in the finance team", "They are dated on the year end date", "They are obtained before the audit plan is drawn up"],
      answer: [0, 1],
      wrong: { 2: "Management with responsibility signs; not every employee.", 3: "The letter is dated close to the report date, not the year end.", 4: "They are obtained at completion, not before planning." },
      why: "Representations are usually given in a letter to the auditor covering all statements and periods in the report, dated close to the report date.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-12", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "At Glenbrae Co the board as a whole, rather than the chief executive, is responsible for preparing the financial statements. From whom should written representations be requested?",
      options: ["The chief executive alone", "The external accountant who keeps the books", "The internal audit team", "Those charged with governance, the board"],
      answer: 3,
      wrong: { 0: "Where the board is responsible, the representations come from it, not one officer.", 1: "An external bookkeeper is not management.", 2: "Internal audit does not carry responsibility for the statements." },
      why: "Representations are requested from those responsible for the financial statements; where that is the board, they come from those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-13", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the MAIN reason the auditor usually drafts the representation letter for management?",
      options: ["To make sure it covers every matter the auditor needs confirmed", "Because management is not allowed to write it", "To remove management's responsibility for it", "So the auditor can sign it on management's behalf"],
      answer: 0,
      wrong: { 1: "Management may write it; the auditor drafting it is a practical choice.", 2: "Management stays responsible for what it signs.", 3: "Management, not the auditor, must sign." },
      why: "The auditor knows which matters need confirming, so drafting the letter makes sure nothing is missed; management then reviews, approves and signs it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-14", o: "e3a", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a written representation as ISA 580 defines it?",
      rows: ["A signed letter from the directors confirming all known claims have been disclosed", "The trial balance", "A confirmation of the year end balance sent by the bank", "A signed letter from the finance director confirming plans to close a division"],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "Letters from management confirming matters are written representations. The trial balance is part of the books and records, and a bank confirmation is external evidence from a third party.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-15", o: "e3a", type: "mc", marks: 2, diff: 3,
      stem: "The finance director of Saltash Moor Co signs the representation letter. The managing director refuses to sign, saying he 'never deals with accounts'. Which response is MOST appropriate?",
      options: ["Accept the finance director's signature alone", "Sign on the managing director's behalf", "Ask a junior accountant who knows the figures to sign instead of him", "Explain that he should sign, and weigh what the refusal means"],
      answer: 3,
      wrong: { 0: "The managing director shares responsibility for the statements; his refusal matters.", 1: "The auditor must never sign management's representations.", 2: "A junior has neither the responsibility nor the authority." },
      why: "Representations come from those with responsibility for the statements. A refusal may cast doubt on management's attitude and affects the auditor's evaluation and report.",
      rev: ['solve', 'fact']
    },
    // e3b: the weight of written representations as evidence
    {
      id: "e3b-01", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following BEST describes the reliability of written representations as audit evidence?",
      options: ["Conclusive, as they are in writing and signed", "More reliable than confirmations from third parties", "Useful, but not sufficient on their own for any matter they cover", "Not audit evidence at all"],
      answer: 2,
      wrong: { 0: "Writing helps, but they are still management's own statements.", 1: "Third-party evidence is generally more reliable than management's.", 3: "ISA 580 treats them as audit evidence, though limited." },
      why: "Written representations are audit evidence, but alone they do not provide sufficient appropriate evidence about any of the matters they deal with.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-02", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Callender Co offer a written representation that inventory of $3.1m exists, and suggest the auditor need not attend the inventory count. How should the auditor respond?",
      options: ["Attend the count, as a representation cannot replace it", "Accept the representation and skip the count", "Accept the representation if the directors sign it twice", "Ask the shareholders to confirm the inventory quantities instead"],
      answer: 0,
      wrong: { 1: "Attendance at the count is required where inventory is material; a representation cannot replace it.", 2: "More signatures do not make management's statement independent.", 3: "Shareholders have no knowledge of inventory quantities." },
      why: "A representation cannot substitute for evidence the auditor could expect to be available, such as attending a material inventory count.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-03", o: "e3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO reasons explain why written representations are a weaker form of audit evidence?",
      options: ["They are generated by the entity rather than an independent source", "Management may be biased towards presenting the statements favourably", "They are always given orally", "They are prepared after the auditor's report", "They are obtained by the auditor directly from third parties"],
      answer: [0, 1],
      wrong: { 2: "Written representations are, by definition, in writing.", 3: "They are dated no later than the auditor's report.", 4: "They come from management, not third parties." },
      why: "Evidence from inside the entity, and from the people whose work is being audited, is less reliable than evidence from independent sources.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-04", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "For which matter would a written representation be the MOST important source of evidence?",
      options: ["The year end bank balance", "The cost of a machine bought in the year", "Management's intention to keep a property for long-term use", "The quantity of inventory at the year end"],
      answer: 2,
      wrong: { 0: "A bank confirmation gives stronger, external evidence.", 1: "The purchase invoice gives documentary evidence.", 3: "Attending the count gives direct evidence." },
      why: "Management's intentions can be known only from management, so a written representation is a key source, supported by minutes or plans where they exist.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-05", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Ormskirk Vale Co represent that no legal claims are pending. The auditor then finds a lawyer's invoice for 'defending the Haversham claim'. What should the auditor do FIRST?",
      options: ["Rely on the representation, as it was signed", "Issue an adverse opinion immediately", "Remove the invoice from the audit file as it is not relevant", "Perform further procedures to resolve the conflict"],
      answer: 3,
      wrong: { 0: "A representation that conflicts with other evidence cannot simply be relied on.", 1: "The auditor first investigates; a modified opinion comes only if a material problem remains.", 2: "Evidence must never be removed from the file." },
      why: "When a representation is inconsistent with other evidence, ISA 580 requires the auditor to perform procedures to resolve it and to reconsider management's reliability.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-06", o: "e3b", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Garthmoor Co concludes that management's integrity is so doubtful that its representation on fulfilling its responsibility for the financial statements cannot be relied on. What must the auditor do?",
      options: ["Issue a qualified opinion", "Issue an unmodified opinion with emphasis of matter", "Issue an adverse opinion", "Disclaim an opinion"],
      answer: 3,
      wrong: { 0: "A qualification is not enough when the basic representations are unreliable.", 1: "An unmodified opinion is impossible without reliable basic representations.", 2: "Adverse is for misstatement found, not for a lack of reliable evidence." },
      why: "ISA 580 requires a disclaimer of opinion where doubt about management's integrity makes the representations on its responsibilities unreliable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-07", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about written representations true or false?",
      rows: ["They can replace other audit evidence the auditor could expect to be available", "They are audit evidence", "A refusal to give one may lead the auditor to reconsider management's integrity", "They are more reliable than a confirmation from a bank"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Representations are evidence but cannot replace other evidence that should be available. A refusal raises questions about integrity. External confirmations are more reliable than management's statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-08", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A written representation is more reliable than an oral one on the same matter.\n2. A written representation is as reliable as a confirmation from an independent third party.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: independent evidence is more reliable.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: writing is more reliable than speech." },
      why: "Written evidence is more reliable than oral evidence, but evidence from an independent source is more reliable than evidence from management.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-09", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Management of Brindle Hythe Co refuses to give a specific representation that all related parties have been disclosed. What should the auditor do?",
      options: ["Discuss it, re-evaluate integrity and consider the opinion", "Ignore it, as the representation is not important", "Resign from the audit immediately, without taking any further steps", "Accept a verbal assurance instead"],
      answer: 0,
      wrong: { 1: "A refused representation is significant and must be followed up.", 2: "Resignation may be considered later, but the auditor first discusses and evaluates.", 3: "A verbal assurance is weaker and does not cure the refusal." },
      why: "If a requested representation is not given, ISA 580 requires the auditor to discuss it with management, re-evaluate management's integrity and decide the effect on the auditor's report.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-10", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Written representations are generally regarded as ________ evidence, because they come from the entity itself.\nWhich word correctly completes this sentence?",
      options: ["external", "independent", "internal", "conclusive"],
      answer: 2,
      wrong: { 0: "External evidence comes from outside the entity.", 1: "They come from management, so they are not independent.", 3: "No single piece of management evidence is conclusive." },
      why: "Representations are generated by management, inside the entity, so they are internal evidence and less reliable than external evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-11", o: "e3b", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO situations would make the auditor of Kelderby Co doubt the reliability of management's written representations?",
      options: ["Management has earlier given explanations that later proved false", "Management has a history of overriding controls", "Management signed the letter on the report date", "The letter is addressed to the auditor", "The letter covers both years in the comparatives"],
      answer: [0, 1],
      wrong: { 2: "Signing on the report date is what ISA 580 wants.", 3: "Addressing it to the auditor is normal.", 4: "Covering all periods in the report is required." },
      why: "Past false explanations and management override both cast doubt on management's integrity, and so on how far its representations can be relied on.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-12", o: "e3b", type: "mc", marks: 2, diff: 3,
      stem: "Management of Wolsingham Co refuses to confirm in writing that it has given the auditor all relevant information and access. What is the consequence for the auditor's report?",
      options: ["A qualified opinion 'except for' the missing letter", "An emphasis of matter paragraph", "A disclaimer of opinion", "No effect, if the auditor had access in practice"],
      answer: 2,
      wrong: { 0: "This representation is fundamental, so its refusal cannot be confined to one area.", 1: "Emphasis of matter cannot deal with missing evidence.", 3: "The refusal itself means the auditor cannot rely on having had full information." },
      why: "This is one of the representations ISA 580 always requires. If management refuses it, the auditor must disclaim an opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-13", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "The finance director of Stanwick Co represents that a $0.5m receivable from a customer in liquidation 'will be recovered in full'. The liquidator expects to pay 10 cents per dollar. Which is the MOST appropriate view?",
      options: ["The representation is sufficient, as the director knows this customer well", "The liquidator's letter should be ignored", "It conflicts with more reliable external evidence", "The receivable should be increased to show interest"],
      answer: 2,
      wrong: { 0: "A representation cannot outweigh more reliable external evidence.", 1: "The liquidator's letter is independent evidence and must be considered.", 3: "There is no basis for increasing the balance." },
      why: "The liquidator's estimate is external, independent evidence, more reliable than management's assertion. The auditor would expect an allowance and question the director's reliability.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-14", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST appropriate use of a written representation?",
      options: ["Confirming that all known claims have been disclosed", "Confirming management's plans for a property it owns but does not use", "Confirming that all related parties have been disclosed", "Confirming the bank balance instead of asking the bank"],
      answer: 3,
      wrong: { 0: "This is a standard representation required by ISA 501.", 1: "Plans and intentions are a proper subject for representations.", 2: "This is a standard representation required by ISA 550." },
      why: "A bank confirmation is available and far more reliable, so a representation must not replace it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-15", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "For each matter at Ruddington Co, would a written representation be one of the auditor's key pieces of evidence, corroborated where possible, or only support for stronger evidence that is available?",
      rows: ["The directors' intention not to sell a subsidiary", "The existence of trade receivables", "The completeness of related party disclosures, where no other record exists"],
      cols: ["Key evidence", "Support only"],
      answer: [0, 1, 0],
      why: "Intentions and matters only management knows rely heavily on representations, though never on them alone. Receivables can be tested by confirmation and after-date cash, so a representation only supports that evidence.",
      rev: ['solve', 'fact']
    },
    // e3c: when representations are required and what they cover
    {
      id: "e3c-01", o: "e3c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following representations does ISA 580 require on every audit?",
      options: ["Management has provided all relevant information and access agreed in the engagement terms", "All transactions have been recorded and are reflected in the financial statements", "The entity will make a profit next year", "The audit fee is fair", "The auditor's report will be unmodified"],
      answer: [0, 1],
      wrong: { 2: "Management cannot confirm future profits, and it is not required.", 3: "The fee is not a matter for representations.", 4: "The opinion is the auditor's decision, not management's." },
      why: "ISA 580 requires representations on fulfilling responsibility for the financial statements, providing all information and access, and recording all transactions.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-02", o: "e3c", type: "match", marks: 2, diff: 2,
      stem: "Match each representation to the ISA that requires it.",
      rows: ["All known or suspected fraud has been disclosed", "All related parties and their transactions have been disclosed", "All events after the reporting period needing adjustment or disclosure have been dealt with", "All known litigation and claims have been disclosed and accounted for"],
      cols: ["ISA 240 Fraud", "ISA 550 Related parties", "ISA 560 Subsequent events", "ISA 501 Specific items"],
      answer: [0, 1, 2, 3],
      why: "Each ISA asks for representations on its own topic: fraud (240), related parties (550), subsequent events (560) and litigation and claims (501).",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-03", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Under ISA 450, what written representation does the auditor request about uncorrected misstatements?",
      options: ["That management believes their effects are immaterial", "That management will correct all of them in next year's financial statements", "That the auditor caused them", "That they are all fraud"],
      answer: 0,
      wrong: { 1: "A promise to correct later is not the representation ISA 450 asks for.", 2: "Misstatements are in management's statements, not caused by the auditor.", 3: "Most uncorrected misstatements are errors or judgements, not fraud." },
      why: "ISA 450 asks management to represent whether it believes the effects of uncorrected misstatements are immaterial, with a summary of them included in or attached to the representation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-04", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Crossland Co holds a property as an investment. Its classification depends on the directors' intention to hold it to earn rentals rather than to sell it. Which evidence should the auditor seek on this intention?",
      options: ["A bank confirmation", "A specific representation, backed by minutes and leases", "A circularisation of tenants only", "Nothing, as intentions cannot be audited and are left out of the audit"],
      answer: 1,
      wrong: { 0: "The bank cannot confirm the directors' intentions.", 2: "Tenants can confirm rentals but not the directors' plans for the property.", 3: "Intentions can be supported by representations and corroborating evidence." },
      why: "Where a matter depends on management's intention, the auditor obtains a specific representation and looks for evidence consistent with it, such as minutes and leases.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-05", o: "e3c", type: "mc", marks: 2, diff: 1,
      stem: "Management confirms it has fulfilled its responsibility for the preparation of the financial statements in accordance with the ________, as set out in the terms of the audit engagement.\nWhich words correctly complete this sentence?",
      options: ["auditor's instructions", "applicable financial reporting framework", "bank's loan conditions", "tax authority's rules"],
      answer: 1,
      wrong: { 0: "Management prepares the statements under the framework, not the auditor's directions.", 2: "Loan conditions do not set how statements are prepared.", 3: "Tax rules do not determine the financial reporting framework." },
      why: "ISA 580 requires management to confirm it has prepared the financial statements in accordance with the applicable financial reporting framework, including fair presentation where relevant.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-06", o: "e3c", type: "mr", marks: 2, diff: 2,
      stem: "The auditor of Wharfedale Co has identified going concern doubts. Which TWO matters should the representation letter include?",
      options: ["Management's plans for future action to deal with the doubts", "The feasibility of those plans", "A guarantee from the auditor about the bank's support", "The auditor's own cash flow forecast", "A confirmation from the bank of new finance"],
      answer: [0, 1],
      wrong: { 2: "The auditor gives no guarantees, and representations come from management.", 3: "The forecast is management's; the auditor tests it.", 4: "A bank confirmation is separate external evidence, not part of management's letter." },
      why: "ISA 570 requires written representations on management's plans for future action and their feasibility where events or conditions cast significant doubt.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-07", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT normally be included in a representation letter?",
      options: ["Management has disclosed all known instances of non-compliance with laws", "The significant assumptions used in accounting estimates are reasonable", "All related parties have been disclosed", "The auditor has complied with ethical requirements on independence"],
      answer: 3,
      wrong: { 0: "ISA 250 asks for this representation.", 1: "ISA 540 asks for representations on estimates.", 2: "ISA 550 asks for this representation." },
      why: "The representation letter is management's confirmation of its own matters; the auditor's independence is confirmed by the auditor, not by management.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-08", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The auditor may ask for written representations on matters beyond those required by the ISAs.\n2. A summary of uncorrected misstatements is included in or attached to the representation letter.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct under ISA 450.", 1: "Statement 1 is also correct: other representations may be requested.", 3: "Both statements are correct." },
      why: "ISA 580 allows other representations where the auditor judges them necessary, and ISA 450 requires a summary of uncorrected misstatements with the representation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-09", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Under ISA 240, management confirms it has disclosed to the auditor its knowledge of fraud or suspected fraud, and also that it ________.\nWhich words correctly complete this sentence?",
      options: ["has never been the victim of fraud", "will refund any losses from fraud", "accepts responsibility for controls against fraud", "has asked the auditor to detect all fraud, however small, in the year"],
      answer: 2,
      wrong: { 0: "Management cannot confirm that no fraud has ever occurred.", 1: "Refunding losses is not part of the representation.", 3: "The auditor's duty is reasonable assurance, not detecting all fraud." },
      why: "ISA 240 requires management to acknowledge its responsibility for internal control designed to prevent and detect fraud, and to disclose known or suspected fraud and its fraud risk assessment.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-10", o: "e3c", type: "match", marks: 2, diff: 2,
      stem: "Is each of these a representation that an ISA requires, or a specific one the auditor may add when relevant?",
      rows: ["All transactions have been recorded", "The directors intend to hold a share investment for the long term", "All related parties have been disclosed", "A customer's large balance will be paid after a dispute is settled"],
      cols: ["Required by an ISA", "Specific, when relevant"],
      answer: [0, 1, 0, 1],
      why: "Recording all transactions (ISA 580) and related parties (ISA 550) are required. Intentions about investments or management's knowledge of a dispute are specific matters added as needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-11", o: "e3c", type: "mc", marks: 2, diff: 3,
      stem: "Under ISA 540, what representation does the auditor seek about accounting estimates such as Clevedon Mills Co's warranty provision?",
      options: ["That the provision will turn out to be exactly right when the claims are settled", "That the auditor approved the estimate", "That no estimates were used", "That the methods, assumptions and data are appropriate"],
      answer: 3,
      wrong: { 0: "Estimates are uncertain by nature, so exactness cannot be confirmed.", 1: "The estimate is management's; the auditor evaluates it.", 2: "The warranty provision is itself an estimate." },
      why: "ISA 540 asks management to represent whether the methods, significant assumptions and data used in making accounting estimates are appropriate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-12", o: "e3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a representation required by ISA 560?",
      options: ["The entity is a going concern", "All later events needing adjustment or disclosure are dealt with", "The financial statements are free from all error, however small, at the reporting date", "The auditor's report may be published"],
      answer: 1,
      wrong: { 0: "Going concern representations come from ISA 570, and cover plans, not a bare statement.", 2: "No one can confirm the statements are free from all error.", 3: "Publication is not a matter for representations." },
      why: "ISA 560 requires management to confirm that all events after the date of the financial statements that need adjusting or disclosing have been dealt with.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-13", o: "e3c", type: "mr", marks: 2, diff: 3,
      stem: "The auditor of Ferrybridge Co found three misstatements that management declined to correct, totalling below materiality. Which TWO steps relate to written representations?",
      options: ["Request a representation that management believes the effects are immaterial", "Attach a summary of the uncorrected misstatements to the representation", "Correct the misstatements in the auditor's own working papers only", "Ask the bank to confirm the misstatements", "Leave the misstatements out of all communications"],
      answer: [0, 1],
      wrong: { 2: "The auditor does not correct the client's figures.", 3: "The bank has no knowledge of the misstatements.", 4: "Uncorrected misstatements are communicated to those charged with governance." },
      why: "ISA 450 requires a representation that management believes the effects of uncorrected misstatements are immaterial, with a summary of them included or attached.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-14", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following BEST explains why ISA 580 requires management to confirm that all transactions have been recorded?",
      options: ["It proves the existence of every asset", "It replaces the auditor's own tests of completeness of income and expenses", "It confirms the auditor's fee has been paid", "It supports completeness, as omissions leave little trace"],
      answer: 3,
      wrong: { 0: "Existence is tested by inspection and confirmation, not this representation.", 1: "Representations support but never replace other tests.", 2: "The fee is not a matter for representations." },
      why: "Unrecorded transactions are hard to detect, so management's confirmation that all transactions are recorded supports the auditor's evidence on completeness.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-15", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Under ISA 250, management of Lynford Co is asked to confirm in writing that ________.\nWhich words correctly complete this sentence?",
      options: ["it has never broken any law or regulation since it was formed", "it has disclosed all known non-compliance", "the auditor has checked every law", "the entity needs no legal advice"],
      answer: 1,
      wrong: { 0: "Management cannot confirm a complete absence of breaches; it confirms disclosure of those known.", 2: "The auditor does not check every law.", 3: "Legal advice is not a matter for the representation." },
      why: "ISA 250 requires a representation that all known actual or suspected non-compliance with laws and regulations, whose effects should be considered, has been disclosed to the auditor.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e3-01", area: "e", o: ["e3a", "e3b", "e3c"],
      scenario: "You are the audit senior on Quillbury Co for the year ended 31 December 20X6. The auditor's report is due to be signed on 25 March 20X7. The audit manager has drafted a representation letter. The finance director signed it on 20 February 20X7 and suggests it 'will do', as he is busy. The letter confirms, among other things, that a $0.9m receivable from Dunlarry Co is fully recoverable; the auditor found that Dunlarry has been paying only part of each invoice since November. The managing director has refused to include a confirmation that all related parties have been disclosed, saying 'that is the auditor's job to find out'. The letter also confirms the directors intend to keep a shareholding in a supplier for at least five years.",
      items: [
        {
          id: "mtq-e3-01-1", type: "mc", marks: 2, diff: 1,
          stem: "What should the auditor do about the date of the representation letter?",
          options: ["Accept 20 February, as it is before the report date", "Obtain an updated letter dated as close as possible to 25 March 20X7", "Date the auditor's report 20 February 20X7", "Ask for the letter to be dated 31 December 20X6"],
          answer: 1,
          wrong: { 0: "A letter five weeks old does not cover events up to signing.", 2: "The report cannot be dated before the audit is complete.", 3: "The year end is even earlier and covers nothing after it." },
          why: "The letter should be dated as near as practicable to, but not after, the date of the auditor's report, so it must be updated.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "How should the auditor treat the representation about the Dunlarry receivable?",
          options: ["Rely on it, as the finance director signed it", "Remove it from the letter and accept the balance without further work", "Increase the receivable to include interest", "Perform further procedures, as it conflicts with other evidence"],
          answer: 3,
          wrong: { 0: "A representation that conflicts with other evidence cannot be relied on as it stands.", 1: "Removing it does not resolve the doubt about recoverability.", 2: "There is no basis for adding interest." },
          why: "Part payments since November contradict 'fully recoverable', so the auditor must resolve the conflict with further evidence and reconsider reliance on management.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO actions should the auditor take on the managing director's refusal about related parties?",
          options: ["Discuss the matter with management and those charged with governance", "Re-evaluate the integrity of management and the reliability of other evidence", "Accept the refusal, as finding related parties is solely the auditor's job", "Sign the confirmation on the managing director's behalf", "Ignore the matter, as related parties are never material"],
          answer: [0, 1],
          wrong: { 2: "Management must identify and disclose related parties; ISA 550 asks it to confirm this.", 3: "The auditor must never sign management's representations.", 4: "Related party matters can be material by their nature." },
          why: "When a representation is refused, ISA 580 requires the auditor to discuss it, re-evaluate management's integrity and consider the effect on the report.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-4", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following a representation that ISA 580 requires on every audit?",
          rows: ["Management has given all relevant information and access", "The directors intend to keep the supplier shareholding for five years", "All transactions have been recorded", "The Dunlarry receivable is recoverable"],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "ISA 580 always requires confirmation of information and access and that all transactions are recorded. Intentions and particular balances are specific representations added when relevant.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Which evidence would BEST support the representation that the directors intend to keep the supplier shareholding for at least five years?",
          options: ["Board minutes recording a decision to hold the shares long term", "A confirmation from the supplier of the number of shares Quillbury holds", "The share certificate held by Quillbury", "The dividend received from the supplier in the year"],
          answer: 0,
          wrong: { 1: "The supplier can confirm the holding, not the directors' intention to keep it.", 2: "The certificate shows ownership, not how long the shares will be held.", 3: "A dividend shows income received, not the directors' plans." },
          why: "An intention is known mainly from management, so the auditor looks for records consistent with it, such as board minutes; ownership evidence does not show intention.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
