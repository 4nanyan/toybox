// ACCA Business and Technology (BT): the syllabus as this app teaches it. Areas A to F and their subject areas
// follow the published structure of the BT syllabus; every outcome below is written in this app's own words
// (no ACCA text is copied: ACCA forbids reproducing its material). The reference codes (ref) are this app's best
// reading of the study guide and are not yet checked against the current one (meta.verified):
// acca/tools/check_outcomes.py compares them with a study guide PDF the learner downloads for private use.
// Ids (area, part key, outcome id) never change once live; an outcome dropped from the syllabus gets off: true.
window.ACCA_BT = {
  meta: {
    paper: 'BT',
    name: 'Business and Technology',
    // the exam year the content aims at (ACCA's syllabus year runs September to August)
    syllabus: '2025-09/2027-06',
    verified: false,
    // the parts that have a content file (acca/bt/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'],
    exam: { minutes: 120, passMark: 50, otq2: 30, otq1: 16, mtq: 6, mtqMarks: 4 }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'The business organisation, its stakeholders and the external environment',
      parts: [
        { id: 'a1', title: 'Purpose and types of organisation', outcomes: [
          { id: 'a1a', ref: 'A1(a)', text: 'Define a business organisation and explain why organisations exist.' },
          { id: 'a1b', ref: 'A1(b)', text: 'Describe the features business organisations have in common.' },
          { id: 'a1c', ref: 'A1(c)', text: 'Compare commercial, not-for-profit, public sector, non-governmental and cooperative organisations.' },
          { id: 'a1d', ref: 'A1(d)', text: 'Distinguish the public, private and voluntary sectors and what each tries to achieve.' }
        ] },
        { id: 'a2', title: 'Stakeholders', outcomes: [
          { id: 'a2a', ref: 'A2(a)', text: 'Identify internal, connected and external stakeholders and what each wants.' },
          { id: 'a2b', ref: 'A2(b)', text: 'Use the power and interest of stakeholders (Mendelow) to decide how to manage them.' },
          { id: 'a2c', ref: 'A2(c)', text: 'Explain how the aims of stakeholders conflict and how an organisation balances them.' }
        ] },
        { id: 'a3', title: 'Political and legal factors', outcomes: [
          { id: 'a3a', ref: 'A3(a)', text: 'Explain how the political system and government policy affect business.' },
          { id: 'a3b', ref: 'A3(b)', text: 'Describe the legal framework a business works within and where law comes from.' },
          { id: 'a3c', ref: 'A3(c)', text: 'Explain the main areas of employment law: contracts, dismissal, redundancy, discrimination, health and safety.' },
          { id: 'a3d', ref: 'A3(d)', text: 'Explain the principles of data protection and the rights of the people whose data is held.' },
          { id: 'a3e', ref: 'A3(e)', text: 'Explain how the law protects consumers.' }
        ] },
        { id: 'a4', title: 'Macroeconomic factors', outcomes: [
          { id: 'a4a', ref: 'A4(a)', text: 'Explain the main objectives of macroeconomic policy.' },
          { id: 'a4b', ref: 'A4(b)', text: 'Explain the business cycle and how each phase affects organisations.' },
          { id: 'a4c', ref: 'A4(c)', text: 'Explain fiscal policy: government spending, taxation and borrowing, and their effects.' },
          { id: 'a4d', ref: 'A4(d)', text: 'Explain monetary policy, interest rates and the money supply, and their effects.' },
          { id: 'a4e', ref: 'A4(e)', text: 'Explain inflation and unemployment: their kinds, causes and costs.' },
          { id: 'a4f', ref: 'A4(f)', text: 'Explain the balance of payments and exchange rates and how they affect business.' },
          { id: 'a4g', ref: 'A4(g)', text: 'Explain international trade, protectionism and trading blocs.' }
        ] },
        { id: 'a5', title: 'Microeconomic factors', outcomes: [
          { id: 'a5a', ref: 'A5(a)', text: 'Explain demand, supply and how a market reaches equilibrium.' },
          { id: 'a5b', ref: 'A5(b)', text: 'Calculate and interpret elasticities of demand (price, income, cross).' },
          { id: 'a5c', ref: 'A5(c)', text: 'Explain what shifts the demand and supply curves and what moves along them.' },
          { id: 'a5d', ref: 'A5(d)', text: 'Describe market structures: perfect competition, monopoly, oligopoly and monopolistic competition.' },
          { id: 'a5e', ref: 'A5(e)', text: 'Explain the effects of maximum and minimum prices set by government.' }
        ] },
        { id: 'a6', title: 'Social and demographic factors', outcomes: [
          { id: 'a6a', ref: 'A6(a)', text: 'Explain how social and cultural trends affect business.' },
          { id: 'a6b', ref: 'A6(b)', text: 'Explain how demographic change affects demand and the supply of labour.' }
        ] },
        { id: 'a7', title: 'Technological factors', outcomes: [
          { id: 'a7a', ref: 'A7(a)', text: 'Explain how technology changes products, processes and business models.' },
          { id: 'a7b', ref: 'A7(b)', text: 'Explain how automation, artificial intelligence and digital platforms change work and organisations.' }
        ] },
        { id: 'a8', title: 'Competitive factors', outcomes: [
          { id: 'a8a', ref: 'A8(a)', text: 'Analyse the external environment with PESTEL.' },
          { id: 'a8b', ref: 'A8(b)', text: 'Analyse an industry with Porter\'s five forces.' },
          { id: 'a8c', ref: 'A8(c)', text: 'Analyse how an organisation adds value with Porter\'s value chain.' },
          { id: 'a8d', ref: 'A8(d)', text: 'Use SWOT analysis and Porter\'s generic strategies to assess competitive position.' }
        ] }
      ]
    },
    { id: 'b', letter: 'B', title: 'Business organisation structure, culture, governance and sustainability', parts: [] },
    { id: 'c', letter: 'C', title: 'Business functions, regulation and technology', parts: [] },
    { id: 'd', letter: 'D', title: 'Leadership and management', parts: [] },
    { id: 'e', letter: 'E', title: 'Personal effectiveness and communication', parts: [] },
    { id: 'f', letter: 'F', title: 'Professional ethics in accounting and business', parts: [] }
  ]
};
// Every part's storage key, the same form as the language parts: acca-bt-<part>-v1 (e.g. acca-bt-a1-v1)
window.ACCA_BT.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-bt-' + p.id + '-v1'; }));
