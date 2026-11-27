// ACCA Audit and Assurance (AA), International (INT): the syllabus as this app teaches it, following ACCA's syllabus
// and study guide for September 2026 to June 2027, which has no changes from the year before (downloaded from ACCA's
// site 2026-11-23, UTC; AA is an Applied Skills paper sat as a computer-based exam in the March, June, September and
// December sessions). AA has one version, set on the International Standards on Auditing (ACCA's variant list names
// no UK version of AA, only of AAA), so this is the INT paper. Area, subject area (part) and outcome codes (ref) are
// ACCA's; every outcome text is written in this app's own words (no ACCA text is copied: ACCA forbids reproducing its
// material). Several of ACCA's outcomes are taught as one where they belong together, and a long ACCA outcome (one
// with a list of sub-points, such as C1(b), C3(b) or D4(b)) may be taught as two or more (all list the same ref, or
// the sub-points they cover). ACCA's list under D4(b) runs (i), (ii), (iii), (v), (vi), (vii), with no (iv); the
// refs keep ACCA's numbering. Area F (employability and technology skills: working the exam software) is not taught:
// it has no subject matter of its own, like the same area in FA, FR, LW and MA. No subject area is split: the longest
// (A2, B6, D4) fit in 8 app outcomes or fewer.
// Ids (part id, outcome id) never change once live. An outcome outside the current syllabus keeps its id and content
// with off: true (never taught, asked or counted).
window.ACCA_AA = {
  meta: {
    paper: 'AA',
    name: 'Audit and Assurance',
    // the variant taught: International (INT), the only one ACCA sets for AA
    // the exam window the content aims at
    syllabus: '2026-09/2027-06',
    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)
    counts: { questions: 1817, mtq: 47, cr: 21 },
    verified: true,
    // the parts that have a content file (acca/aa/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'e1', 'e2', 'e3', 'e4', 'e5'],
    // The exam (ACCA's study guide, section 7 "Approach to examining the syllabus", and section 9): a three-hour
    // computer-based exam for 100 marks, all questions compulsory, with 10 extra minutes before the start to read the
    // instructions; Section A has 3 objective test cases of 10 marks, each a scenario with 5 objective test questions
    // of 2 marks (30 marks; there are no standalone single questions, so otq2 and otq1 are 0); Section B has 3
    // constructed-response questions, one of 30 marks and two of 20 marks (70 marks), drawn mainly from planning and
    // risk assessment, internal control and audit evidence (areas B, C and D), though they may bring in topics from
    // other areas (the March/June 2025 examiner's report's questions also asked about ethics, going concern and the
    // auditor's report); pass mark 50%. The engine has one size of Section B question: cr is the count, crMarks the
    // most common size (20), and crMarksList the real sizes in order. The engine has no constructed-response question
    // yet: a mock that leaves them out is marked out of 30
    exam: { minutes: 180, passMark: 50, otq2: 0, otq1: 0, mtq: 3, mtqMarks: 10, cr: 3, crMarks: 20, crMarksList: [30, 20, 20], crAreas: ['a', 'b', 'c', 'd', 'e'], mtqTaskMarks: 2, sections: { B: 'A', C: 'B' } }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'Audit framework and regulation',
      parts: [
        { id: 'a1', code: 'A1', title: 'Audit and other assurance work', outcomes: [
          { id: 'a1a', ref: 'A1(a)', text: 'Describe what an external audit sets out to achieve and the principles an auditor works by.' },
          { id: 'a1b', ref: 'A1(b)', text: 'Explain how audits and other assurance work grew up and what they are for.' },
          { id: 'a1c', ref: 'A1(c)', text: 'Explain accountability, stewardship and the agency problem between owners and managers, and why they create a need for audit.' },
          { id: 'a1d', ref: 'A1(d), A1(e)', text: 'Define an assurance engagement, say what it aims to do, and name and explain its five elements.' },
          { id: 'a1e', ref: 'A1(f)', text: 'Tell the kinds of assurance engagement apart, from a full audit to a review.' },
          { id: 'a1f', ref: 'A1(g)', text: 'Explain reasonable and limited assurance, how an audit differs from a review in the comfort it gives, and what a true and fair view means.' }
        ] },
        { id: 'a2', code: 'A2', title: 'Regulating external audit', outcomes: [
          { id: 'a2a', ref: 'A2(a), A2(b)', text: 'Describe the rules and bodies that external audit works within, and explain why and how auditors are regulated.' },
          { id: 'a2b', ref: 'A2(c)', text: 'Explain how auditors are appointed and removed, how they resign, and the rights they have along the way.' },
          { id: 'a2c', ref: 'A2(d)', text: 'Explain the rights an auditor has to information and to be heard, and the duties an auditor owes.' },
          { id: 'a2d', ref: 'A2(e)', text: 'Describe what an external audit cannot do and why it never gives complete certainty.' },
          { id: 'a2e', ref: 'A2(f), A2(g)', text: 'Explain how International Standards on Auditing are written, what authority they have, and how they sit beside a country’s own standards.' },
          { id: 'a2f', ref: 'A2(h)', text: 'Explain why an audit firm needs a system of quality management and what it is meant to achieve.' },
          { id: 'a2g', ref: 'A2(i)', text: 'Explain the quality controls a firm needs over its people and resources, the way engagements are carried out, monitoring and putting things right, and meeting ethical rules.' },
          { id: 'a2h', ref: 'A2(j)', text: 'Spot weaknesses in a firm’s quality management in a scenario and recommend how to fix them.' }
        ] },
        { id: 'a3', code: 'A3', title: 'Corporate governance and audit committees', outcomes: [
          { id: 'a3a', ref: 'A3(a)', text: 'Explain what corporate governance is for and why it matters to shareholders, others and auditors.' },
          { id: 'a3b', ref: 'A3(b)', text: 'Explain the parts of international governance codes, such as the OECD principles, that matter most to an auditor.' },
          { id: 'a3c', ref: 'A3(c)', text: 'Describe what good governance asks of directors, such as managing risk and internal control, and what auditors must report on it.' },
          { id: 'a3d', ref: 'A3(d)', text: 'Spot governance weaknesses in a scenario and recommend changes that would bring the company in line with good practice.' },
          { id: 'a3e', ref: 'A3(e)', text: 'Describe how an audit committee is made up and what it does, and weigh up its benefits and limits.' },
          { id: 'a3f', ref: 'A3(f)', text: 'Explain why internal control and risk management matter to a business and its directors.' }
        ] },
        { id: 'a4', code: 'A4', title: 'Professional ethics', outcomes: [
          { id: 'a4a', ref: 'A4(a)', text: 'Define the five fundamental principles (integrity, objectivity, professional competence and due care, confidentiality, professional behaviour) and apply them to cases.' },
          { id: 'a4b', ref: 'A4(b)', text: 'Apply the conceptual framework: identify self-interest, self-review, advocacy, familiarity and intimidation threats in a scenario.' },
          { id: 'a4c', ref: 'A4(c)', text: 'Suggest safeguards that bring a threat down to an acceptable level, and say when none would be enough.' },
          { id: 'a4d', ref: 'A4(d)', text: 'Describe what an auditor must do about independence, conflicts of interest and keeping client information confidential.' },
          { id: 'a4e', ref: 'A4(e)', text: 'Explain what an auditor should do on finding that the ethics code has been breached.' }
        ] }
      ]
    },
    {
      id: 'b', letter: 'B', title: 'Planning and risk assessment',
      parts: [
        { id: 'b1', code: 'B1', title: 'Taking on an audit client', outcomes: [
          { id: 'b1a', ref: 'B1(a)', text: 'Explain the ethical and ISA checks a firm makes before it accepts a new audit or keeps an existing one.' },
          { id: 'b1b', ref: 'B1(b)', text: 'Explain the preconditions that must be in place before an audit can be accepted.' },
          { id: 'b1c', ref: 'B1(c)', text: 'Describe the steps by which a firm wins and takes up an audit appointment.' },
          { id: 'b1d', ref: 'B1(d)', text: 'Explain why an engagement letter is needed and what it sets out.' }
        ] },
        { id: 'b2', code: 'B2', title: 'Scepticism and judgement', outcomes: [
          { id: 'b2a', ref: 'B2(a)', text: 'State what an auditor sets out to achieve overall and why the audit must follow the ISAs.' },
          { id: 'b2b', ref: 'B2(b)', text: 'Explain professional scepticism and professional judgement, and show how each shapes the planning and doing of an audit.' }
        ] },
        { id: 'b3', code: 'B3', title: 'Audit risk and materiality', outcomes: [
          { id: 'b3a', ref: 'B3(a)', text: 'Explain the parts of audit risk (inherent, control and detection risk) and how they combine.' },
          { id: 'b3b', ref: 'B3(b)', text: 'Identify audit risks in a scenario, explain how each could misstate the financial statements, and give the auditor’s response.' },
          { id: 'b3c', ref: 'B3(c)', text: 'Explain materiality and performance materiality and why the auditor sets both.' },
          { id: 'b3d', ref: 'B3(d)', text: 'Calculate materiality from figures such as profit before tax, revenue or total assets, and judge whether an item is material.' }
        ] },
        { id: 'b4', code: 'B4', title: 'Understanding the client', outcomes: [
          { id: 'b4a', ref: 'B4(a)', text: 'Explain how the auditor comes to understand the business, its environment and the financial reporting rules it follows.' },
          { id: 'b4b', ref: 'B4(b)', text: 'Explain what analytical procedures are and why they are used when planning an audit.' },
          { id: 'b4c', ref: 'B4(c)', text: 'Calculate and interpret ratios, such as margins, receivables and inventory days, to point to areas of risk.' }
        ] },
        { id: 'b5', code: 'B5', title: 'Fraud, laws and regulations', outcomes: [
          { id: 'b5a', ref: 'B5(a)', text: 'Explain how a risk of fraud or misstatement changes the audit strategy and the amount of work done.' },
          { id: 'b5b', ref: 'B5(b)', text: 'Explain who is responsible for preventing and detecting fraud and error, and what internal and external auditors each must do about it.' },
          { id: 'b5c', ref: 'B5(c)', text: 'Explain what an auditor must do about the client’s compliance with laws and regulations, and what to do on finding a breach.' }
        ] },
        { id: 'b6', code: 'B6', title: 'Audit planning and documentation', outcomes: [
          { id: 'b6a', ref: 'B6(a)', text: 'Explain why an audit is planned and what good planning brings.' },
          { id: 'b6b', ref: 'B6(b), B6(c)', text: 'Describe what goes into the overall audit strategy and the detailed audit plan, and how one leads to the other.' },
          { id: 'b6c', ref: 'B6(d)', text: 'Tell an interim audit from a final audit.' },
          { id: 'b6d', ref: 'B6(e)', text: 'Explain what an interim audit is for and the work usually done at that visit.' },
          { id: 'b6e', ref: 'B6(f)', text: 'Explain how the results of the interim audit change the work done at the final audit.' },
          { id: 'b6f', ref: 'B6(g), B6(h)', text: 'Explain why audit work must be documented, and describe the form and contents of working papers.' },
          { id: 'b6g', ref: 'B6(i)', text: 'Explain how working papers are kept safe and for how long they are kept.' }
        ] }
      ]
    },
    {
      id: 'c', letter: 'C', title: 'Internal control',
      parts: [
        { id: 'c1', code: 'C1', title: 'The five parts of internal control', outcomes: [
          { id: 'c1a', ref: 'C1(a)', text: 'Explain why the auditor must understand the parts of internal control that bear on the financial statements.' },
          { id: 'c1b', ref: 'C1(b)(i)-(iii)', text: 'Describe the control environment, the entity’s own risk assessment, and how it monitors its controls.' },
          { id: 'c1c', ref: 'C1(b)(iv)-(v)', text: 'Describe the information system and communication, and the control activities that prevent or catch errors.' }
        ] },
        { id: 'c2', code: 'C2', title: 'Recording and evaluating controls', outcomes: [
          { id: 'c2a', ref: 'C2(a)', text: 'Explain how auditors record a system of control with narrative notes, flowcharts and questionnaires, and the strengths of each.' },
          { id: 'c2b', ref: 'C2(b)', text: 'Evaluate controls in a scenario and decide which weaknesses are deficiencies and which are significant deficiencies.' },
          { id: 'c2c', ref: 'C2(c)', text: 'Explain why even well-designed internal controls can fail.' }
        ] },
        { id: 'c3', code: 'C3', title: 'Tests of controls in each system', outcomes: [
          { id: 'c3a', ref: 'C3(a)', text: 'Describe IT controls: general controls over the whole IT environment and controls over processing.' },
          { id: 'c3b', ref: 'C3(b)', text: 'Explain control objectives, control activities, direct and indirect controls, and what a test of control does.' },
          { id: 'c3c', ref: 'C3(b)(i)', text: 'For the sales system, give the control objectives, the controls that meet them and tests of those controls.' },
          { id: 'c3d', ref: 'C3(b)(ii)', text: 'For the purchases system, give the control objectives, the controls that meet them and tests of those controls.' },
          { id: 'c3e', ref: 'C3(b)(iii)', text: 'For the payroll system, give the control objectives, the controls that meet them and tests of those controls.' },
          { id: 'c3f', ref: 'C3(b)(iv)', text: 'For the inventory system, give the control objectives, the controls that meet them and tests of those controls.' },
          { id: 'c3g', ref: 'C3(b)(v)-(vi)', text: 'For bank and cash and for non-current assets, give the control objectives, the controls that meet them and tests of those controls.' }
        ] },
        { id: 'c4', code: 'C4', title: 'Reporting control weaknesses', outcomes: [
          { id: 'c4a', ref: 'C4(a)', text: 'Explain how and to whom significant control deficiencies are reported.' },
          { id: 'c4b', ref: 'C4(b)', text: 'Write up a control deficiency for a report to management: the weakness, what it could lead to, and a practical recommendation.' },
          { id: 'c4c', ref: 'C4(c)', text: 'Explain why the auditor must communicate with those charged with governance, and what they are told.' }
        ] },
        { id: 'c5', code: 'C5', title: 'Internal audit and external audit', outcomes: [
          { id: 'c5a', ref: 'C5(a)', text: 'Explain the factors a business weighs when deciding whether it needs an internal audit function.' },
          { id: 'c5b', ref: 'C5(b)', text: 'Describe good practice in how an internal audit function is set up and run, including its independence.' },
          { id: 'c5c', ref: 'C5(c)', text: 'Compare internal and external audit: who they report to, what they look at, and why they exist.' }
        ] },
        { id: 'c6', code: 'C6', title: 'What internal audit does', outcomes: [
          { id: 'c6a', ref: 'C6(a)', text: 'Explain how wide internal audit’s work can reach and what limits it.' },
          { id: 'c6b', ref: 'C6(b)', text: 'Explain outsourcing internal audit and weigh its advantages against its drawbacks.' },
          { id: 'c6c', ref: 'C6(c)', text: 'Explain what internal audit assignments look at: value for money, IT, financial, compliance, fraud investigation and customer experience.' },
          { id: 'c6d', ref: 'C6(d)', text: 'Explain operational internal audit assignments and what they aim to improve.' },
          { id: 'c6e', ref: 'C6(e)', text: 'Describe how an internal audit report is laid out, and make recommendations to management and those charged with governance.' }
        ] }
      ]
    },
    {
      id: 'd', letter: 'D', title: 'Audit evidence',
      parts: [
        { id: 'd1', code: 'D1', title: 'Assertions and audit evidence', outcomes: [
          { id: 'd1a', ref: 'D1(a)', text: 'Explain the assertions the financial statements make about transactions and events, and about balances at the year end, with their disclosures.' },
          { id: 'd1b', ref: 'D1(b)', text: 'Describe the ways of gathering evidence: inspection, observation, external confirmation, recalculation, reperformance, analytical procedures and enquiry.' },
          { id: 'd1c', ref: 'D1(c), D1(d)', text: 'Explain what makes evidence sufficient and appropriate, and judge how relevant and reliable a given piece of evidence is.' }
        ] },
        { id: 'd2', code: 'D2', title: 'Substantive procedures', outcomes: [
          { id: 'd2a', ref: 'D2(a)', text: 'Explain substantive procedures and how they are chosen to test an assertion.' },
          { id: 'd2b', ref: 'D2(b)', text: 'Explain how analytical procedures work as substantive tests, with examples.' },
          { id: 'd2c', ref: 'D2(c)', text: 'Explain why accounting estimates are hard to audit and how the auditor approaches them.' },
          { id: 'd2d', ref: 'D2(d)', text: 'Explain why small businesses often have weaker controls, and what evidence is likely to be available there.' },
          { id: 'd2e', ref: 'D2(e)', text: 'Tell a test of control from a substantive procedure and say when each is used.' }
        ] },
        { id: 'd3', code: 'D3', title: 'Audit sampling', outcomes: [
          { id: 'd3a', ref: 'D3(a)', text: 'Define audit sampling and explain why auditors test samples rather than every item.' },
          { id: 'd3b', ref: 'D3(b)', text: 'Tell statistical from non-statistical sampling.' },
          { id: 'd3c', ref: 'D3(c)', text: 'Apply the main ways of choosing a sample (random, systematic, monetary unit, haphazard, block) and other ways of picking items to test.' },
          { id: 'd3d', ref: 'D3(d)', text: 'Evaluate the results of a sample and decide whether more testing is needed.' }
        ] },
        { id: 'd4', code: 'D4', title: 'Auditing the figures in the accounts', outcomes: [
          { id: 'd4a', ref: 'D4(a)', text: 'Give the audit objectives and procedures for receivables, prepayments and other current assets, including confirming balances with customers and testing that revenue is complete and real.' },
          { id: 'd4b', ref: 'D4(b)(i)-(iii)', text: 'Give the procedures for the inventory count, whether at the year end or under continuous counting: what the auditor does there and how cut-off is tested.' },
          { id: 'd4c', ref: 'D4(b)(v)-(vii)', text: 'Give the procedures for inventory held by others, for how inventory is valued, and for other evidence on inventory.' },
          { id: 'd4d', ref: 'D4(c)', text: 'Give the procedures for payables, accruals and other current liabilities, including supplier statements and confirmations, and for purchases, expenses and payroll.' },
          { id: 'd4e', ref: 'D4(d)', text: 'Give the procedures for bank and cash, including the bank confirmation letter and counting cash.' },
          { id: 'd4f', ref: 'D4(e)', text: 'Give the procedures for tangible and intangible non-current assets, their depreciation, and the gain or loss on disposal.' },
          { id: 'd4g', ref: 'D4(f)', text: 'Give the procedures for loans and other non-current liabilities, provisions and contingencies.' },
          { id: 'd4h', ref: 'D4(g)', text: 'Give the procedures for share capital, reserves and directors’ pay.' }
        ] },
        { id: 'd5', code: 'D5', title: 'Data analytics and audit software', outcomes: [
          { id: 'd5a', ref: 'D5(a), D5(b)', text: 'Explain how audit software, test data and other data analytics tools are used in an audit, with examples.' },
          { id: 'd5b', ref: 'D5(c)', text: 'Weigh up the benefits and the challenges of using automated tools on an audit.' }
        ] },
        { id: 'd6', code: 'D6', title: 'Relying on the work of others', outcomes: [
          { id: 'd6a', ref: 'D6(a)', text: 'Explain why an auditor uses the work of others.' },
          { id: 'd6b', ref: 'D6(b)', text: 'Explain how far an external auditor may rely on an expert or on internal audit, and the checks made first.' },
          { id: 'd6c', ref: 'D6(c)', text: 'Explain what the auditor must consider when a client hands work, such as payroll, to a service organisation.' },
          { id: 'd6d', ref: 'D6(d)', text: 'Explain when, if ever, the auditor’s report may mention the work of others.' }
        ] },
        { id: 'd7', code: 'D7', title: 'Auditing not-for-profit organisations', outcomes: [
          { id: 'd7a', ref: 'D7(a)', text: 'Apply audit methods to a charity or other not-for-profit body, allowing for its aims, its funding and its risks.' }
        ] }
      ]
    },
    {
      id: 'e', letter: 'E', title: 'Review and reporting',
      parts: [
        { id: 'e1', code: 'E1', title: 'Events after the year end', outcomes: [
          { id: 'e1a', ref: 'E1(a), E1(b)', text: 'Explain why the auditor reviews events after the year end and what the auditor must do before and after the report is signed.' },
          { id: 'e1b', ref: 'E1(c)', text: 'Describe the procedures for reviewing events after the year end.' }
        ] },
        { id: 'e2', code: 'E2', title: 'Going concern', outcomes: [
          { id: 'e2a', ref: 'E2(a), E2(b)', text: 'Explain the going concern basis, why it matters, and why the auditor must review it.' },
          { id: 'e2b', ref: 'E2(c)', text: 'Explain what management and the auditor are each responsible for on going concern.' },
          { id: 'e2c', ref: 'E2(d)', text: 'Identify signs in a scenario, financial and otherwise, that a business may not be able to carry on.' },
          { id: 'e2d', ref: 'E2(e)', text: 'Describe the procedures for a going concern review, such as reviewing cash flow forecasts and finance agreements.' },
          { id: 'e2e', ref: 'E2(f)', text: 'Explain what the financial statements must disclose when there is doubt about going concern.' },
          { id: 'e2f', ref: 'E2(g)', text: 'Explain how the findings of a going concern review change the auditor’s report.' }
        ] },
        { id: 'e3', code: 'E3', title: 'Written representations', outcomes: [
          { id: 'e3a', ref: 'E3(a)', text: 'Explain what written representations are for and how they are obtained.' },
          { id: 'e3b', ref: 'E3(b)', text: 'Judge how much weight written representations carry as evidence.' },
          { id: 'e3c', ref: 'E3(c)', text: 'Explain when written representations are required and the matters they usually cover.' }
        ] },
        { id: 'e4', code: 'E4', title: 'Final review and uncorrected misstatements', outcomes: [
          { id: 'e4a', ref: 'E4(a)', text: 'Explain why an overall review at the end of the audit is needed to confirm there is enough appropriate evidence.' },
          { id: 'e4b', ref: 'E4(b)', text: 'Describe the procedures for the final review of the financial statements.' },
          { id: 'e4c', ref: 'E4(c)', text: 'Explain why misstatements that management will not correct matter to the auditor.' },
          { id: 'e4d', ref: 'E4(d)', text: 'Evaluate uncorrected misstatements in a scenario: whether they are material and what they mean for the opinion.' }
        ] },
        { id: 'e5', code: 'E5', title: 'The auditor’s report', outcomes: [
          { id: 'e5a', ref: 'E5(a)', text: 'Identify and describe the sections of the independent auditor’s report.' },
          { id: 'e5b', ref: 'E5(b)', text: 'Explain an unmodified opinion and when it is given.' },
          { id: 'e5c', ref: 'E5(c)', text: 'Explain when the opinion must be modified: a material misstatement, or being unable to get enough evidence.' },
          { id: 'e5d', ref: 'E5(d)', text: 'Decide which modified opinion fits (qualified, adverse or disclaimer) and how the report changes.' },
          { id: 'e5e', ref: 'E5(e)', text: 'Describe key audit matters, emphasis of matter and other matter paragraphs: what goes in each and where it sits.' }
        ] }
      ]
    }
  ]
};
// Every part's storage key: acca-aa-<part>-v1 (e.g. acca-aa-a1-v1)
window.ACCA_AA.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-aa-' + p.id + '-v1'; }));
