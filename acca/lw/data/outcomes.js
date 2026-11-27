// ACCA Corporate and Business Law (LW), Global variant (LW-GLO): the syllabus as this app teaches it, following ACCA's
// syllabus and study guide for September 2026 to June 2027, which has no changes from the year before (downloaded
// from ACCA's site 2026-11-22, UTC; LW is an on-demand computer-based exam, and this study guide's window runs from
// September to June). Area, subject area (part) and outcome codes (ref) are ACCA's; every outcome text is written in
// this app's own words (no ACCA text is copied: ACCA forbids reproducing its material). Several of ACCA's outcomes are
// taught as one where they belong together, and a long ACCA outcome (one with a list of sub-points, such as B2(c) or
// H1(c)) may be taught as two or more (all list the same ref). The Global variant teaches international instruments
// (the UN Convention on Contracts for the International Sale of Goods, ICC Incoterms, the UNCITRAL model laws) and
// general company law, never one country's own statutes. No subject area is split: the longest (D4) has 8 outcomes.
// Ids (part id, outcome id) never change once live. An outcome outside the current syllabus keeps its id and content
// with off: true (never taught, asked or counted).
window.ACCA_LW = {
  meta: {
    paper: 'LW',
    name: 'Corporate and Business Law',
    // the variant taught: Global (LW-GLO)
    // the exam window the content aims at
    syllabus: '2026-09/2027-06',
    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)
    counts: { questions: 1705, mtq: 36, cr: 0 },
    verified: true,
    // the parts that have a content file (acca/lw/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'b1', 'b2', 'c1', 'd1', 'd2', 'd3', 'd4', 'e1', 'e2', 'e3', 'f1', 'f2', 'f3', 'g1', 'h1'],
    // The exam (ACCA's study guide, section 7 "Approach to examining the syllabus"): a two-hour computer-based exam;
    // Section A has 25 objective test questions of 2 marks and 20 of 1 mark; Section B has 5 multi-task questions of
    // 6 marks; all questions are compulsory; pass mark 50% (section 9). Section 7 does not tie the multi-task
    // questions to any area, so they may come from any part
    // (caseShare: in ACCA's 2025 LW-GLO specimen 8 of 25 two-mark and 1 of 20 one-mark questions open with a case of over 40 words; the mock draws the same share, acca/shared/engine.js)
    exam: { minutes: 120, passMark: 50, otq2: 25, otq1: 20, mtq: 5, mtqMarks: 6, caseShare: { 2: 0.32, 1: 0.05 } }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'Essential elements of legal systems',
      parts: [
        { id: 'a1', code: 'A1', title: 'Business, political and legal systems', outcomes: [
          { id: 'a1a', ref: 'A1(a)', text: 'Explain how a country’s economic, political and legal systems shape and depend on one another.' },
          { id: 'a1b', ref: 'A1(b)', text: 'Explain why power is divided between the legislature, the executive and the judiciary, and what this division means for the law.' },
          { id: 'a1c', ref: 'A1(c)', text: 'Tell criminal law from civil law by their purpose, the parties, the standard of proof and the outcome of a case.' },
          { id: 'a1d', ref: 'A1(d)', text: 'Describe how common law systems, built on judges’ decisions and precedent, differ from civil law systems built on written codes.' },
          { id: 'a1e', ref: 'A1(d)', text: 'Describe where Sharia law comes from and how it works as a legal system.' }
        ] },
        { id: 'a2', code: 'A2', title: 'International trade and conflict of laws', outcomes: [
          { id: 'a2a', ref: 'A2(a)', text: 'Explain why trade across borders raises the question of which country’s law applies, and why international rules are needed to answer it.' },
          { id: 'a2b', ref: 'A2(b)', text: 'Explain what international treaties, conventions and model laws are for and how each comes to bind or guide states and businesses.' },
          { id: 'a2c', ref: 'A2(c)', text: 'Describe how the UN, the WTO and the OECD promote and regulate international trade.' },
          { id: 'a2d', ref: 'A2(c)', text: 'Describe how the ICC, UNIDROIT, UNCITRAL and the courts promote and regulate international trade.' }
        ] },
        { id: 'a3', code: 'A3', title: 'Alternative dispute resolution', outcomes: [
          { id: 'a3a', ref: 'A3(a)', text: 'Describe how disputes are settled in court and by alternatives such as negotiation, mediation, conciliation and arbitration.' },
          { id: 'a3b', ref: 'A3(a)', text: 'Weigh up the advantages and drawbacks of going to court against those of each alternative way of settling a dispute.' },
          { id: 'a3c', ref: 'A3(b)', text: 'Explain what international trade courts and arbitration bodies, including the ICC’s International Court of Arbitration, do.' },
          { id: 'a3d', ref: 'A3(c)', text: 'Apply the UNCITRAL Model Law on International Commercial Arbitration to decide when it applies, whether an arbitration agreement is valid and how far courts may step in.' },
          { id: 'a3e', ref: 'A3(c), A3(d)', text: 'Explain how an arbitral tribunal is formed, how an arbitrator can be challenged, and how the tribunal rules on its own jurisdiction and runs the proceedings.' },
          { id: 'a3f', ref: 'A3(c), A3(e)', text: 'Explain the form and effect of an arbitral award and the limited grounds on which it may be set aside or refused enforcement.' }
        ] }
      ]
    },
    {
      id: 'b', letter: 'B', title: 'International business transactions',
      parts: [
        { id: 'b1', code: 'B1', title: 'The CISG and ICC Incoterms', outcomes: [
          { id: 'b1a', ref: 'B1(a)', text: 'Decide whether the UN Convention on Contracts for the International Sale of Goods (CISG) applies to a sale, and which sales and matters it leaves out.' },
          { id: 'b1b', ref: 'B1(a)', text: 'Explain the Convention’s general rules: how it is interpreted, the parties’ freedom to exclude it, the role of usage and practice, and the freedom of form.' },
          { id: 'b1c', ref: 'B1(b)', text: 'Apply the Convention’s rules on offers: what makes a proposal an offer, and when an offer takes effect, may be withdrawn or revoked, and ends.' },
          { id: 'b1d', ref: 'B1(b)', text: 'Apply the Convention’s rules on acceptance: how and when it takes effect, late acceptance, and replies that add to or change the offer.' },
          { id: 'b1e', ref: 'B1(c)', text: 'Explain what the ICC Incoterms are and how a chosen term divides costs, risk and duties such as carriage, insurance and customs between seller and buyer.' }
        ] },
        { id: 'b2', code: 'B2', title: 'Obligations of seller and buyer', outcomes: [
          { id: 'b2a', ref: 'B2(a)', text: 'Apply the Convention’s rules on where and when the seller must deliver the goods and hand over the documents.' },
          { id: 'b2b', ref: 'B2(a)', text: 'Decide whether goods conform to the contract, what the buyer must do to examine them and give notice, and the seller’s duty to deliver goods free of third-party claims.' },
          { id: 'b2c', ref: 'B2(a)', text: 'Apply the remedies the buyer has when the seller breaches the contract, such as performance, extra time, avoidance and a price reduction.' },
          { id: 'b2d', ref: 'B2(b)', text: 'Apply the Convention’s rules on the buyer’s duties to pay the price, including where and when, and to take delivery.' },
          { id: 'b2e', ref: 'B2(b)', text: 'Apply the remedies the seller has when the buyer breaches the contract, such as requiring payment, extra time and avoidance.' },
          { id: 'b2f', ref: 'B2(c)', text: 'Decide when a breach is fundamental, and apply the rules on anticipatory breach and on breach of a contract delivered in instalments.' },
          { id: 'b2g', ref: 'B2(c)', text: 'Calculate damages and interest under the Convention, and decide when a party is exempt from liability for an impediment beyond its control.' },
          { id: 'b2h', ref: 'B2(c)', text: 'Explain what follows when a contract is avoided, and each party’s duty to take care of goods held for the other.' },
          { id: 'b2i', ref: 'B2(d)', text: 'Decide when the risk of loss or damage to the goods passes from seller to buyer, with and without carriage and for goods sold in transit.' }
        ] }
      ]
    },
    {
      id: 'c', letter: 'C', title: 'Transportation and payment of international business transactions',
      parts: [
        { id: 'c1', code: 'C1', title: 'Transport documents and payment', outcomes: [
          { id: 'c1a', ref: 'C1(a)', text: 'Define a bill of lading and explain its three roles: a receipt for the goods, evidence of the contract of carriage and a document of title.' },
          { id: 'c1b', ref: 'C1(b)', text: 'Explain how a bank transfer moves money from payer to payee through the banks involved.' },
          { id: 'c1c', ref: 'C1(c)', text: 'Apply the UNCITRAL Model Law on International Credit Transfers to the duties of the sender and the banks, and to who bears a late or failed transfer.' },
          { id: 'c1d', ref: 'C1(d)', text: 'Explain what an international bill of exchange and an international promissory note are under the UN Convention, and how they are transferred.' },
          { id: 'c1e', ref: 'C1(d)', text: 'Apply the Convention’s rules on the rights of a holder and a protected holder and the liability of the drawer, maker, acceptor and endorsers.' },
          { id: 'c1f', ref: 'C1(e)', text: 'Explain how a documentary letter of credit works, who takes part, and why the bank pays against documents, not goods.' },
          { id: 'c1g', ref: 'C1(e)', text: 'Explain what a letter of comfort is and why it usually gives the lender less legal protection than a guarantee.' }
        ] }
      ]
    },
    {
      id: 'd', letter: 'D', title: 'The formation and constitution of business organisations',
      parts: [
        { id: 'd1', code: 'D1', title: 'Agency law', outcomes: [
          { id: 'd1a', ref: 'D1(a)', text: 'Explain what an agent does for a principal, with examples such as partners and company directors.' },
          { id: 'd1b', ref: 'D1(b)', text: 'Explain how an agency comes about: by agreement, by ratification, by necessity or by estoppel.' },
          { id: 'd1c', ref: 'D1(c)', text: 'Tell an agent’s actual authority, express or implied, from the apparent authority the principal’s conduct gives the agent.' },
          { id: 'd1d', ref: 'D1(d)', text: 'Decide when the principal, the agent or both are liable to a third party, including when the agent acts without authority or for an undisclosed principal.' }
        ] },
        { id: 'd2', code: 'D2', title: 'Partnerships', outcomes: [
          { id: 'd2a', ref: 'D2(a)', text: 'Describe the kinds of law that govern ordinary partnerships with unlimited liability and limited partnerships, and how the two differ.' },
          { id: 'd2b', ref: 'D2(b)', text: 'Explain how a partnership is formed and what the partnership agreement usually covers.' },
          { id: 'd2c', ref: 'D2(c)', text: 'Explain when a partner, as an agent of the firm, binds the partnership and the other partners.' },
          { id: 'd2d', ref: 'D2(d)', text: 'Decide which partners, including new, retiring and limited partners, are liable for the firm’s debts.' },
          { id: 'd2e', ref: 'D2(e)', text: 'Explain how a partnership ends and the rights and liabilities of the partners afterwards, including the order in which its assets are applied.' }
        ] },
        { id: 'd3', code: 'D3', title: 'Corporations and legal personality', outcomes: [
          { id: 'd3a', ref: 'D3(a)', text: 'Tell sole traders, partnerships and companies apart by ownership, liability, formalities and legal status.' },
          { id: 'd3b', ref: 'D3(b)', text: 'Explain what limited liability means for a company’s members and its creditors.' },
          { id: 'd3c', ref: 'D3(c)', text: 'Tell the main kinds of company apart, above all private and public companies.' },
          { id: 'd3d', ref: 'D3(d)', text: 'Show how a company’s separate legal personality makes it distinct from its members, with the effect that the veil of incorporation hides them.' },
          { id: 'd3e', ref: 'D3(e)', text: 'Recognise when the law or the courts lift the veil of incorporation and look at the people behind the company.' }
        ] },
        { id: 'd4', code: 'D4', title: 'Forming and constituting a company', outcomes: [
          { id: 'd4a', ref: 'D4(a)', text: 'Explain who a promoter is, the duties a promoter owes the company, and the company’s remedies when they are breached.' },
          { id: 'd4b', ref: 'D4(b)', text: 'Explain who is bound by a contract made for a company before it exists, and how that risk can be managed.' },
          { id: 'd4c', ref: 'D4(c)', text: 'Describe how private and public companies are registered, including streamlined registration of a ready-made company.' },
          { id: 'd4d', ref: 'D4(d)', text: 'Describe the registers, records and returns a company must keep or file, including the confirmation statement and the register of people with significant control.' },
          { id: 'd4e', ref: 'D4(e)', text: 'Analyse the effect of a company’s constitution as a contract binding the company and its members.' },
          { id: 'd4f', ref: 'D4(f)', text: 'Describe what the model articles of association cover.' },
          { id: 'd4g', ref: 'D4(g)', text: 'Explain how the articles of association may be changed and the limits on changing them.' },
          { id: 'd4h', ref: 'D4(h)', text: 'Explain the rules on which names a company may and may not use, and how a name can be challenged or changed.' }
        ] }
      ]
    },
    {
      id: 'e', letter: 'E', title: 'Capital and the financing of companies',
      parts: [
        { id: 'e1', code: 'E1', title: 'Share capital', outcomes: [
          { id: 'e1a', ref: 'E1(a)', text: 'Explain the different meanings of capital, such as issued, called-up and paid-up capital.' },
          { id: 'e1b', ref: 'E1(b)', text: 'Tell ordinary and preference shares and other classes apart by their rights, and explain what treasury shares are.' },
          { id: 'e1c', ref: 'E1(b)', text: 'Explain how the rights attached to a class of shares may be changed and how dissenting holders are protected.' },
          { id: 'e1d', ref: 'E1(c)', text: 'Explain how directors are authorised to allot shares and the pre-emption rights of existing members.' },
          { id: 'e1e', ref: 'E1(c)', text: 'Tell a rights issue from a bonus issue by who takes part, what is paid and the effect on the company.' },
          { id: 'e1f', ref: 'E1(d)', text: 'Explain why shares may not be issued below their nominal value and how an issue above it creates share premium.' }
        ] },
        { id: 'e2', code: 'E2', title: 'Loan capital', outcomes: [
          { id: 'e2a', ref: 'E2(a)', text: 'Explain where a company’s power to borrow comes from.' },
          { id: 'e2b', ref: 'E2(b)', text: 'Explain what loan capital and a debenture are.' },
          { id: 'e2c', ref: 'E2(c)', text: 'Compare loan capital with share capital, and the rights of debenture holders with those of shareholders.' },
          { id: 'e2d', ref: 'E2(d)', text: 'Explain what a charge over a company’s assets is, and tell a fixed charge from a floating charge and its crystallisation.' },
          { id: 'e2e', ref: 'E2(d)', text: 'Decide which of several charges over the same assets has priority.' },
          { id: 'e2f', ref: 'E2(e)', text: 'Explain why company charges must be registered, how it is done, and what follows if a charge is not registered in time.' }
        ] },
        { id: 'e3', code: 'E3', title: 'Capital maintenance and dividends', outcomes: [
          { id: 'e3a', ref: 'E3(a)', text: 'Explain why the law protects creditors by keeping a company’s capital intact.' },
          { id: 'e3b', ref: 'E3(a)', text: 'Explain how and when a company may reduce its capital or buy back its own shares.' },
          { id: 'e3c', ref: 'E3(b)', text: 'Apply the rule that dividends may only be paid from distributable profits, with the extra net-asset test for public companies.' },
          { id: 'e3d', ref: 'E3(b)', text: 'Explain who must repay an unlawful dividend and who may be liable for paying it.' }
        ] }
      ]
    },
    {
      id: 'f', letter: 'F', title: 'Management, administration and the regulation of companies',
      parts: [
        { id: 'f1', code: 'F1', title: 'Company directors', outcomes: [
          { id: 'f1a', ref: 'F1(a)', text: 'Explain the part directors play in running a company.' },
          { id: 'f1b', ref: 'F1(a)', text: 'Tell executive from non-executive directors, de jure from de facto directors, and identify a shadow director.' },
          { id: 'f1c', ref: 'F1(b)', text: 'Explain how directors are appointed and the ways they leave office, including removal by the members.' },
          { id: 'f1d', ref: 'F1(b)', text: 'Explain when and why a court may disqualify a person from acting as a director, and the effect of disqualification.' },
          { id: 'f1e', ref: 'F1(c)', text: 'Decide when the board, a managing director or chief executive, or a single director can bind the company to a contract.' },
          { id: 'f1f', ref: 'F1(d)', text: 'Explain the duties directors owe their company, such as acting within powers, promoting its success, using care and skill and avoiding conflicts of interest.' },
          { id: 'f1g', ref: 'F1(d)', text: 'Explain the controls the law puts on dealings between a company and its directors, including loans, substantial property deals and long service contracts.' }
        ] },
        { id: 'f2', code: 'F2', title: 'Other company officers', outcomes: [
          { id: 'f2a', ref: 'F2(a)', text: 'Explain how a company secretary is appointed, what the secretary does, and when the secretary can bind the company.' },
          { id: 'f2b', ref: 'F2(b)', text: 'Explain how a company auditor is appointed and the auditor’s duties and rights.' },
          { id: 'f2c', ref: 'F2(b)', text: 'Explain how an auditor is removed or resigns, and the safeguards that apply when an auditor leaves.' }
        ] },
        { id: 'f3', code: 'F3', title: 'Company meetings and resolutions', outcomes: [
          { id: 'f3a', ref: 'F3(a)', text: 'Tell an annual general meeting from other general meetings, and say which companies must hold one.' },
          { id: 'f3b', ref: 'F3(b)', text: 'Tell ordinary, special and written resolutions apart by the majority each needs and the decisions each is used for.' },
          { id: 'f3c', ref: 'F3(c)', text: 'Explain who may call a general meeting, including members and the court, and the notice it needs.' },
          { id: 'f3d', ref: 'F3(c)', text: 'Explain how a meeting is run: the quorum, the chair, votes on a show of hands and on a poll, proxies and minutes.' }
        ] }
      ]
    },
    {
      id: 'g', letter: 'G', title: 'Insolvency law',
      parts: [
        { id: 'g1', code: 'G1', title: 'Insolvency and administration', outcomes: [
          { id: 'g1a', ref: 'G1(a)', text: 'Explain a members’ voluntary liquidation of a solvent company, including the declaration of solvency, and how it is carried out.' },
          { id: 'g1b', ref: 'G1(a)', text: 'Explain a creditors’ voluntary liquidation of an insolvent company and how it is carried out.' },
          { id: 'g1c', ref: 'G1(b)', text: 'Explain compulsory liquidation by the court: who may apply, the grounds, and the steps from the petition to the winding-up order.' },
          { id: 'g1d', ref: 'G1(c)', text: 'Apply the order in which a company’s debts are paid in a liquidation, from fixed charge holders down to the members.' },
          { id: 'g1e', ref: 'G1(d)', text: 'Explain what administration is for and why it may be chosen instead of liquidation.' },
          { id: 'g1f', ref: 'G1(e)', text: 'Explain how an administrator is appointed and what the appointment does, such as the moratorium on claims against the company.' },
          { id: 'g1g', ref: 'G1(e)', text: 'Explain the powers and duties of an administrator.' }
        ] }
      ]
    },
    {
      id: 'h', letter: 'H', title: 'Corporate fraudulent and criminal behaviour',
      parts: [
        { id: 'h1', code: 'H1', title: 'Fraudulent and criminal behaviour', outcomes: [
          { id: 'h1a', ref: 'H1(a)', text: 'Recognise insider dealing, who counts as an insider, and how the law controls it.' },
          { id: 'h1b', ref: 'H1(b)', text: 'Recognise market abuse and how the law controls it.' },
          { id: 'h1c', ref: 'H1(c)', text: 'Recognise money laundering, its stages and the main offences linked to it.' },
          { id: 'h1d', ref: 'H1(c)', text: 'Describe the risk management practices and internal controls a business needs to prevent money laundering.' },
          { id: 'h1e', ref: 'H1(c)', text: 'Describe customer due diligence, reliance on others and record keeping, and how compliance with anti-money-laundering rules is monitored and communicated within a business.' },
          { id: 'h1f', ref: 'H1(d)', text: 'Recognise bribery, the offences of giving and taking a bribe, and a company’s liability for failing to prevent it.' },
          { id: 'h1g', ref: 'H1(e)', text: 'Discuss crimes that can arise in running and winding up a company, including failing to prevent tax evasion being facilitated or fraud, and which bodies these offences apply to.' },
          { id: 'h1h', ref: 'H1(f)', text: 'Recognise fraudulent and wrongful trading and the liability of the directors involved.' }
        ] }
      ]
    }
  ]
};
// Every part's storage key: acca-lw-<part>-v1 (e.g. acca-lw-a1-v1)
window.ACCA_LW.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-lw-' + p.id + '-v1'; }));
