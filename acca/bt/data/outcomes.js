// ACCA Business and Technology (BT): the syllabus as this app teaches it, following ACCA's syllabus and study guide
// for exams from September 2026 to June 2027 (checked against it 2026-11-19; ACCA lists no changes from the
// 2025-26 guide). Area, subject area (part) and outcome codes (ref) are ACCA's; every outcome text is written in
// this app's own words (no ACCA text is copied: ACCA forbids reproducing its material).
// Ids (part id, outcome id) never change once live, so they do not always match the codes: a part's code is its
// place in the syllabus (part a8 is A9 Competitive factors, part a9 is A8 Environmental factors), and the pages show
// and sort by the code. An outcome outside the current syllabus keeps its id and content with off: true (never
// taught, asked or counted).
window.ACCA_BT = {
  meta: {
    paper: 'BT',
    // the same exam on ACCA's FIA route (FIA's name for it)
    fia: 'FBT',
    name: 'Business and Technology',
    // the exam window the content aims at (ACCA's syllabus year runs September to the following June or August)
    syllabus: '2026-09/2027-06',
    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)
    counts: { questions: 2000, mtq: 64, cr: 0 },
    verified: true,
    // the parts that have a content file (acca/bt/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'b1', 'b2', 'b3', 'b4', 'b5', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'e1', 'e2', 'e3', 'e4', 'e5', 'f1', 'f2', 'f3', 'f4'],
    // (caseShare: 13 of the 46 Section A questions of ACCA's 2025 BT specimen open with a case of over 40 words; the
    // mock draws the same share, acca/shared/engine.js)
    exam: { minutes: 120, passMark: 50, otq2: 30, otq1: 16, mtq: 6, mtqMarks: 4, caseShare: 0.28 }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'The business organisation and its external environment',
      parts: [
        { id: 'a1', code: 'A1', title: 'Purpose and types of organisation', outcomes: [
          { id: 'a1a', ref: 'A1(a)', text: 'Define a business organisation and explain why organisations are formed.' },
          { id: 'a1b', ref: 'A1(b)', text: 'Describe the features business organisations have in common.' },
          { id: 'a1e', ref: 'A1(c)', text: 'Describe the ways business organisations differ: ownership, control, size, legal form, purpose and funding.' },
          { id: 'a1d', ref: 'A1(d)', text: 'List the sectors organisations work in and what each tries to achieve.' },
          { id: 'a1c', ref: 'A1(e)', text: 'Identify commercial, not-for-profit, public sector, non-governmental and cooperative organisations and their main features.' }
        ] },
        { id: 'a2', code: 'A2', title: 'Stakeholders', outcomes: [
          { id: 'a2d', ref: 'A2(a)', text: 'Define stakeholders and explain the agency relationship and how it varies between types of organisation.' },
          { id: 'a2a', ref: 'A2(b), A2(c)', text: 'Identify internal, connected and external stakeholders, their main groups, what each wants and their effect on the organisation.' },
          { id: 'a2c', ref: 'A2(d)', text: 'Explain how stakeholder groups interact and how their aims conflict.' },
          { id: 'a2b', ref: 'A2(e)', text: 'Compare the power and interest of stakeholders (Mendelow) and how their needs should be handled.' }
        ] },
        { id: 'a3', code: 'A3', title: 'Political and legal factors', outcomes: [
          { id: 'a3a', ref: 'A3(a)', text: 'Explain how the political system and government policy affect the organisation.' },
          { id: 'a3b', ref: 'A3(b)', text: 'Describe where legal authority comes from: supra-national bodies, national and regional governments.' },
          { id: 'a3d', ref: 'A3(c)', text: 'Identify the principles of data protection and data security.' },
          { id: 'a3f', ref: 'A3(d)', text: 'Describe the legal responsibilities of individuals and organisations for data protection and security.' },
          { id: 'a3c', ref: '', off: true, text: 'Employment law (not in the 2026-27 syllabus).' },
          { id: 'a3e', ref: '', off: true, text: 'Consumer protection (not in the 2026-27 syllabus).' }
        ] },
        { id: 'a4', code: 'A4', title: 'Macroeconomic factors', outcomes: [
          { id: 'a4a', ref: 'A4(a)', text: 'Define macroeconomic policy and explain its objectives.' },
          { id: 'a4b', ref: 'A4(b)', text: 'Explain what sets the level of business activity and how its rise and fall (the business cycle) affects people, households and businesses.' },
          { id: 'a4e', ref: 'A4(c)', text: 'Explain how inflation and unemployment affect individuals, households and businesses.' },
          { id: 'a4f', ref: 'A4(c)', text: 'Explain international payments disequilibrium: the balance of payments and exchange rates, and their effects.' },
          { id: 'a4g', ref: 'A4(d)', text: 'Describe the economic policies of governments and supra-national bodies, including trade policy.' },
          { id: 'a4c', ref: 'A4(d), A4(e)', text: 'Describe fiscal policy and its effects on individuals, households and businesses.' },
          { id: 'a4d', ref: 'A4(d), A4(e)', text: 'Describe monetary policy and its effects on individuals, households and businesses.' }
        ] },
        { id: 'a5', code: 'A5', title: 'Microeconomic factors', outcomes: [
          { id: 'a5a', ref: 'A5(a)', text: 'Define demand and supply and explain how a market reaches equilibrium.' },
          { id: 'a5c', ref: 'A5(a)', text: 'Explain what shifts the demand and supply curves and what moves along them.' },
          { id: 'a5b', ref: 'A5(b)', text: 'Explain elasticity of demand and the effect of substitutes and complements.' },
          { id: 'a5f', ref: 'A5(c)', text: 'Explain how costs behave in the short run and the long run.' },
          { id: 'a5d', ref: 'A5(d)', text: 'Describe perfect competition, oligopoly, monopolistic competition and monopoly.' },
          { id: 'a5e', ref: '', off: true, text: 'Maximum and minimum prices (not in the 2026-27 syllabus).' }
        ] },
        { id: 'a6', code: 'A6', title: 'Social and demographic factors', outcomes: [
          { id: 'a6a', ref: 'A6(a)', text: 'Explain the medium and long-term effects of social and cultural trends on business and the economy.' },
          { id: 'a6b', ref: 'A6(a)', text: 'Explain the medium and long-term effects of demographic change on demand and the supply of labour.' },
          { id: 'a6c', ref: 'A6(b)', text: 'Explain the measures governments may take in response to demographic change.' }
        ] },
        { id: 'a7', code: 'A7', title: 'Technological factors', outcomes: [
          { id: 'a7b', ref: 'A7(a)', text: 'Explain how technological change affects structure and strategy: downsizing, delayering and outsourcing.' },
          { id: 'a7a', ref: 'A7(b)', text: 'Describe how information technology and information systems change business processes.' },
          { id: 'a7c', ref: 'A7(b)', text: 'Explain how advances in technology change the role of the accountant.' }
        ] },
        { id: 'a9', code: 'A8', title: 'Environmental and sustainability factors', outcomes: [
          { id: 'a9a', ref: 'A8(a)', text: 'List ways a business affects, and is affected by, its physical environment.' },
          { id: 'a9b', ref: 'A8(b)', text: 'Describe how businesses can operate more sustainably and limit environmental damage.' },
          { id: 'a9c', ref: 'A8(c)', text: 'Identify the benefits of economic sustainability to stakeholders.' }
        ] },
        { id: 'a8', code: 'A9', title: 'Competitive factors', outcomes: [
          { id: 'a8d', ref: 'A9(a)', text: 'Identify strengths, weaknesses, opportunities and threats (SWOT) and the main sources of competitive advantage.' },
          { id: 'a8c', ref: 'A9(b)', text: 'Identify the elements of Porter\'s value chain.' },
          { id: 'a8e', ref: 'A9(b)', text: 'Explain what a value network is.' },
          { id: 'a8b', ref: 'A9(c)', text: 'Explain the forces that set the level of competition in an industry (Porter\'s five forces).' },
          { id: 'a8f', ref: 'A9(d)', text: 'Describe the key activities of an organisation that affect its competitiveness.' },
          { id: 'a8a', ref: 'A3-A9', text: 'Sort the factors of the external environment with PESTEL (a frame for this whole area).' }
        ] }
      ]
    },
    {
      id: 'b', letter: 'B', title: 'Organisational structure, culture, governance and sustainability',
      parts: [
        { id: 'b1', code: 'B1', title: 'Formal and informal organisation', outcomes: [
          { id: 'b1a', ref: 'B1(a)', text: 'Explain the informal organisation and how it relates to the formal one.' },
          { id: 'b1b', ref: 'B1(b)', text: 'Describe the effects of the informal organisation on the business.' }
        ] },
        { id: 'b2', code: 'B2', title: 'Organisational structure', outcomes: [
          { id: 'b2a', ref: 'B2(a)', text: 'Explain the ways organisations are structured: entrepreneurial, functional, matrix, divisional and boundaryless.' },
          { id: 'b2b', ref: 'B2(b)', text: 'Explain basic structure ideas: ownership and management, direction and management, span of control, scalar chain, tall and flat, outsourcing, offshoring, shared services.' },
          { id: 'b2c', ref: 'B2(c)', text: 'Explain strategic, tactical and operational levels (Anthony).' },
          { id: 'b2d', ref: 'B2(d)', text: 'Explain centralisation and decentralisation and their advantages and disadvantages.' },
          { id: 'b2e', ref: 'B2(e)', text: 'Describe the roles of the main departments: research and development, purchasing, production, service operations, marketing, administration, finance.' },
          { id: 'b2f', ref: 'B2(f)', text: 'Explain the role of marketing: what it is, the marketing mix, and how the marketing plan relates to the strategic plan.' }
        ] },
        { id: 'b3', code: 'B3', title: 'Organisational culture', outcomes: [
          { id: 'b3a', ref: 'B3(a)', text: 'Define organisational culture.' },
          { id: 'b3b', ref: 'B3(b)', text: 'Describe what shapes an organisation\'s culture.' },
          { id: 'b3c', ref: 'B3(c)', text: 'Explain the work of Schein, Handy and Hofstede on culture.' }
        ] },
        { id: 'b4', code: 'B4', title: 'Committees and corporate governance', outcomes: [
          { id: 'b4a', ref: 'B4(a), B4(b)', text: 'Explain why businesses use committees and the types of committee.' },
          { id: 'b4c', ref: 'B4(c), B4(d)', text: 'List the advantages and disadvantages of committees and the roles of the chair and the secretary.' },
          { id: 'b4e', ref: 'B4(e)', text: 'Explain agency in corporate governance.' },
          { id: 'b4f', ref: 'B4(f)', text: 'Explain the main points of good corporate governance: executive and non-executive directors, remuneration and audit committees, public oversight.' }
        ] },
        { id: 'b5', code: 'B5', title: 'Sustainable business practices', outcomes: [
          { id: 'b5a', ref: 'B5(a), B5(b)', text: 'Define social responsibility and explain why organisations should keep proper standards of it.' },
          { id: 'b5c', ref: 'B5(c), B5(d)', text: 'Explain how organisations meet their social and environmental responsibilities to internal, connected and external stakeholders.' }
        ] }
      ]
    },
    {
      id: 'c', letter: 'C', title: 'Business functions, regulation and technology',
      parts: [
        { id: 'c1', code: 'C1', title: 'Accounting and other business functions', outcomes: [
          { id: 'c1a', ref: 'C1(a)', text: 'Explain how accounting relates to procurement, production, marketing and other functions.' },
          { id: 'c1b', ref: 'C1(b)', text: 'Explain the financial side of production and production planning.' },
          { id: 'c1c', ref: 'C1(c), C1(d)', text: 'Identify the financial issues of marketing and the costs and benefits of good service.' }
        ] },
        { id: 'c2', code: 'C2', title: 'Accounting and finance functions', outcomes: [
          { id: 'c2a', ref: 'C2(a)', text: 'Explain what the accounting function contributes to policies, procedures and performance.' },
          { id: 'c2b', ref: 'C2(b)', text: 'Describe the financial accounting functions: recording, coding and processing, preparing financial statements.' },
          { id: 'c2c', ref: 'C2(c)', text: 'Describe the management accounting functions: costs and revenues, information for decisions, budgets and budgetary control.' },
          { id: 'c2d', ref: 'C2(d)', text: 'Describe the finance and treasury functions: tax, finance, working capital, treasury and risk.' },
          { id: 'c2e', ref: 'C2(e)', text: 'Describe internal and external audit.' }
        ] },
        { id: 'c3', code: 'C3', title: 'Regulation and financial crime', outcomes: [
          { id: 'c3a', ref: 'C3(a), C3(b)', text: 'Explain the basic legal duties to keep records and prepare, audit and file financial reports, and what follows if they are not met.' },
          { id: 'c3c', ref: 'C3(c)', text: 'Explain how the accountancy profession regulates itself through reporting standards and their monitoring.' },
          { id: 'c3d', ref: 'C3(d), C3(e), C3(f)', text: 'Explain when fraud is likely, its types and its effects on the organisation.' },
          { id: 'c3g', ref: 'C3(g), C3(h)', text: 'Explain managers\' part in preventing and detecting fraud and why procedures for clients\' money matter.' },
          { id: 'c3i', ref: 'C3(i), C3(j), C3(k)', text: 'Define money laundering, its offences and how it is detected, prevented and reported.' }
        ] },
        { id: 'c4', code: 'C4', title: 'Financial information', outcomes: [
          { id: 'c4a', ref: 'C4(a)', text: 'Explain what the statement of profit or loss, statement of financial position, statement of cash flows and sustainability and integrated reports are used for.' },
          { id: 'c4b', ref: 'C4(b)', text: 'Describe the purpose of cost schedules, budgets and variance reports.' }
        ] },
        { id: 'c5', code: 'C5', title: 'Financial systems and technology', outcomes: [
          { id: 'c5a', ref: 'C5(a), C5(b)', text: 'Identify system needs and describe the main financial systems: invoicing, payroll, credit control, cash and working capital.' },
          { id: 'c5c', ref: 'C5(c)', text: 'Identify weaknesses, errors and inefficiencies in accounting systems.' },
          { id: 'c5d', ref: 'C5(d)', text: 'Identify business uses of spreadsheets, databases and accounting packages.' }
        ] },
        { id: 'c6', code: 'C6', title: 'Internal controls', outcomes: [
          { id: 'c6a', ref: 'C6(a), C6(b)', text: 'Explain internal control, internal checks and why internal financial controls matter.' },
          { id: 'c6c', ref: 'C6(c), C6(d)', text: 'Describe management\'s responsibility for internal financial control and the features of effective controls, including authorisation.' },
          { id: 'c6e', ref: 'C6(e)', text: 'Describe general and application controls in IT systems.' }
        ] },
        { id: 'c7', code: 'C7', title: 'Advances in technology', outcomes: [
          { id: 'c7a', ref: 'C7(a)', text: 'Describe cloud computing in accountancy and its benefits.' },
          { id: 'c7b', ref: 'C7(b)', text: 'Explain how automation and artificial intelligence affect accountants.' },
          { id: 'c7c', ref: 'C7(c)', text: 'Describe how big data and data analytics improve accountancy and audit.' },
          { id: 'c7d', ref: 'C7(d)', text: 'Describe blockchain and distributed ledgers in accountancy.' },
          { id: 'c7e', ref: 'C7(e), C7(f)', text: 'Define cyber security, the risks of cyber-attacks and the ways IT systems are protected.' }
        ] }
      ]
    },
    {
      id: 'd', letter: 'D', title: 'Leadership and management',
      parts: [
        { id: 'd1', code: 'D1', title: 'Leadership, management and supervision', outcomes: [
          { id: 'd1a', ref: 'D1(a)', text: 'Define leadership, management and supervision and tell them apart.' },
          { id: 'd1b', ref: 'D1(b)', text: 'Explain management: the classical theories (Fayol, Taylor) and the work of a manager (Mintzberg, Drucker).' },
          { id: 'd1c', ref: 'D1(c)', text: 'Explain managerial authority and responsibility.' },
          { id: 'd1d', ref: 'D1(d)', text: 'Explain approaches to leadership (Adair, Fiedler, Bennis).' },
          { id: 'd1e', ref: 'D1(e)', text: 'Describe leadership styles (Ashridge; Blake and Mouton).' }
        ] },
        { id: 'd2', code: 'D2', title: 'Individual and group behaviour', outcomes: [
          { id: 'd2a', ref: 'D2(a), D2(b), D2(c)', text: 'Describe individual and group behaviour, what each adds to success and their approaches to work.' }
        ] },
        { id: 'd3', code: 'D3', title: 'Teams', outcomes: [
          { id: 'd3a', ref: 'D3(a), D3(b)', text: 'Explain how a team differs from a group and what teams are for.' },
          { id: 'd3c', ref: 'D3(c)', text: 'Explain the manager\'s part in building a team (Belbin\'s roles, Tuckman\'s stages).' },
          { id: 'd3d', ref: 'D3(d), D3(e)', text: 'List what makes teams effective or not and the ways to build them.' }
        ] },
        { id: 'd4', code: 'D4', title: 'Motivation', outcomes: [
          { id: 'd4a', ref: 'D4(a)', text: 'Define motivation and why it matters.' },
          { id: 'd4b', ref: 'D4(b)', text: 'Explain the motivation theories of Maslow, Herzberg and McGregor.' },
          { id: 'd4c', ref: 'D4(c)', text: 'Explain how reward systems motivate teams and individuals.' }
        ] },
        { id: 'd5', code: 'D5', title: 'Learning and training', outcomes: [
          { id: 'd5a', ref: 'D5(a)', text: 'Explain the benefits of learning and development at work.' },
          { id: 'd5b', ref: 'D5(b)', text: 'Describe the learning process (Honey and Mumford, Kolb).' },
          { id: 'd5c', ref: 'D5(c), D5(d)', text: 'Describe the training process and the difference between training, development and education.' }
        ] },
        { id: 'd6', code: 'D6', title: 'Performance appraisal', outcomes: [
          { id: 'd6a', ref: 'D6(a), D6(b), D6(c)', text: 'Define appraisal, its process, its benefits and the barriers to it.' }
        ] }
      ]
    },
    {
      id: 'e', letter: 'E', title: 'Personal effectiveness and communication in business',
      parts: [
        { id: 'e1', code: 'E1', title: 'Personal effectiveness', outcomes: [
          { id: 'e1a', ref: 'E1(a), E1(b), E1(c)', text: 'Explain time management, its barriers and how technology helps personal effectiveness.' }
        ] },
        { id: 'e2', code: 'E2', title: 'Ineffectiveness at work', outcomes: [
          { id: 'e2a', ref: 'E2(a), E2(b)', text: 'Identify how people and teams are ineffective and the effect on performance.' }
        ] },
        { id: 'e3', code: 'E3', title: 'Competence and personal development', outcomes: [
          { id: 'e3a', ref: 'E3(a), E3(b)', text: 'Explain competence frameworks and continuing professional development.' },
          { id: 'e3c', ref: 'E3(c)', text: 'Explain coaching, mentoring and counselling.' },
          { id: 'e3d', ref: 'E3(d)', text: 'Describe how a personal development plan is made and followed through.' }
        ] },
        { id: 'e4', code: 'E4', title: 'Conflict', outcomes: [
          { id: 'e4a', ref: 'E4(a), E4(b), E4(c)', text: 'Identify where conflict arises at work, its effects and how it is managed.' }
        ] },
        { id: 'e5', code: 'E5', title: 'Communicating in business', outcomes: [
          { id: 'e5a', ref: 'E5(a), E5(b)', text: 'Describe the methods and patterns of communication and the information each level of the organisation needs.' },
          { id: 'e5c', ref: 'E5(c), E5(d), E5(e)', text: 'Identify the effects of poor communication, good information and communication, and how barriers are overcome.' }
        ] }
      ]
    },
    {
      id: 'f', letter: 'F', title: 'Professional ethics',
      parts: [
        { id: 'f1', code: 'F1', title: 'Fundamental principles', outcomes: [
          { id: 'f1a', ref: 'F1(a)', text: 'Define business ethics and why it matters.' },
          { id: 'f1b', ref: 'F1(b)', text: 'Describe the five principles of the IESBA code: integrity, objectivity, professional competence, confidentiality, professional behaviour.' },
          { id: 'f1c', ref: 'F1(c), F1(d)', text: 'Describe the values that support ethical behaviour and acting in the public interest.' }
        ] },
        { id: 'f2', code: 'F2', title: 'Regulators and professional bodies', outcomes: [
          { id: 'f2a', ref: 'F2(a), F2(b)', text: 'Explain codes of ethics and conduct and how professional bodies and regulators promote ethics and punish wrongdoing.' },
          { id: 'f2c', ref: 'F2(c), F2(d)', text: 'Identify what makes a profession and the accountant\'s part in ethical behaviour.' },
          { id: 'f2e', ref: 'F2(e)', text: 'Explain when and to whom illegal or unethical conduct should be reported.' }
        ] },
        { id: 'f3', code: 'F3', title: 'Corporate codes of ethics', outcomes: [
          { id: 'f3a', ref: 'F3(a), F3(b), F3(c)', text: 'Define a corporate code of ethics, its contents and its benefits.' }
        ] },
        { id: 'f4', code: 'F4', title: 'Ethical conflicts and dilemmas', outcomes: [
          { id: 'f4a', ref: 'F4(a), F4(b)', text: 'Describe where ethical conflicts arise and the main threats to ethical behaviour.' },
          { id: 'f4c', ref: 'F4(c), F4(d)', text: 'Describe ethical dilemmas at work and the main safeguards.' }
        ] }
      ]
    }
  ]
};
// Every part's storage key, the same form as the language parts: acca-bt-<part>-v1 (e.g. acca-bt-a1-v1). Parts are
// shown in the order of their codes
window.ACCA_BT.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-bt-' + p.id + '-v1'; }));
