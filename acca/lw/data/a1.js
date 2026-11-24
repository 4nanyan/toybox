// ACCA LW part A1: Business, political and legal systems. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).a1 = {
  lessons: {
    a1a: {
      cap: "Systems that interlock",
      tldr: "A country's economy, politics and law shape each other: politics makes the law, and law gives markets the rules they need.",
      icon: "layers",
      points: [
        { h: "Three linked systems", t: "The **economic system** decides how resources are owned and shared out. The **political system** decides who holds power and how rules are made. The **legal system** is the body of rules and the courts that enforce them." },
        { h: "Kinds of economy", t: "In a **market economy**, prices set by supply and demand allocate resources and most property is private. In a **command (planned) economy**, the state owns most resources and decides output. Most countries run a **mixed economy**." },
        { h: "Politics makes the law", t: "The political system decides **who may make law and how**. In a democracy an elected legislature passes laws, and their content tends to reflect the values of those who hold political power." },
        { h: "Law makes markets work", t: "Markets need **property rights** that are protected, **contracts** that courts enforce, **company law** that lets investors limit their risk, and fair, quick ways to settle disputes." },
        { h: "The economy shapes the law", t: "A market economy needs much **contract, company and competition law**. A planned economy relies more on **state orders and regulation**, with less room for private bargains." },
        { h: "The rule of law", t: "Everyone, **including the government**, is subject to the law, which is applied equally by **independent courts**. The certainty this gives encourages trade and investment." },
        { h: "Change spreads", t: "A shift in one system moves the others: a new government that **nationalises** or **privatises** industries needs new laws; a financial crisis brings new regulation." }
      ],
      visual: {
        kind: "compare", title: "Three kinds of economy",
        cols: ["Market", "Mixed", "Command"],
        rows: [
          { h: "Who decides output", cells: ["Buyers and sellers through prices", "Markets, with the state in some sectors", "The state, through a plan"] },
          { h: "Ownership", cells: ["Mostly private", "Private and public", "Mostly state"] },
          { h: "Main role of law", cells: ["Protect property, enforce contracts", "Both, plus regulation of markets", "Carry out state orders"] }
        ]
      },
      terms: [
        { t: "Market economy", d: "An economy in which prices set by supply and demand allocate most resources and most property is privately owned." },
        { t: "Command economy", d: "An economy in which the state owns most resources and decides what is produced and at what price; also called a planned economy." },
        { t: "Mixed economy", d: "An economy that combines private markets with state ownership or control of some sectors." },
        { t: "Rule of law", d: "The principle that everyone, including the government, is bound by the law, which independent courts apply equally." },
        { t: "Property rights", d: "Legal rights to own, use and transfer assets, protected by the courts." }
      ],
      example: {
        scenario: "Varenia's newly elected government decides to move from central planning to a market economy and wants foreign investors to build factories there.",
        steps: [
          "Political system: the new government has the power to change the law and chooses a market economy.",
          "Economic need: private owners must be able to buy, sell and use property and make binding deals.",
          "Legal change: Varenia needs laws on private property, contracts and companies with limited liability.",
          "Enforcement: courts must be independent and enforce those laws, even against the state.",
          "Result: investors who trust the rule of law are more willing to commit money."
        ],
        answer: "The political choice drives new law, and the new law is what lets the market economy work."
      },
      traps: [
        { wrong: "Law stands apart from politics.", right: "Law is made through the political system and reflects its values." },
        { wrong: "A market economy needs little law.", right: "It needs much law: property, contract, company and competition law." },
        { wrong: "Mixed economies are rare.", right: "Most countries combine private markets with some state ownership or control." },
        { wrong: "The rule of law binds only citizens.", right: "It binds the government too, and courts can hold it to the law." }
      ],
      check: {
        q: "In which kind of economy are most resources allocated by prices set by supply and demand?",
        options: ["A market economy", "A command economy", "A state-run economy"],
        answer: 0,
        why: "In a market economy, buyers and sellers decide through prices; in a command economy the state decides."
      }
    },
    a1b: {
      cap: "Separation of powers",
      tldr: "Law-making, carrying out the law and judging are kept in separate hands, so no one body holds all power and each checks the others.",
      icon: "scale",
      points: [
        { h: "Three powers", t: "The **legislature** makes law. The **executive** (government, ministers, civil service, police) runs the state and puts the law into effect. The **judiciary** (judges and courts) interprets and applies the law and decides disputes." },
        { h: "Why divide them", t: "If one body made, carried out and judged the law, nothing would stop it abusing power. **Montesquieu** argued that liberty is safest when the three powers are in different hands." },
        { h: "Checks and balances", t: "Each branch limits the others: the legislature **questions and funds** the executive; courts check that the executive acts **within its legal powers**; judges cannot be removed just for ruling against the government." },
        { h: "Judicial independence", t: "Judges decide on the **law and the evidence**, free from pressure by government or the parties. **Security of tenure** and protected pay support this." },
        { h: "What it means for law", t: "Government needs **legal authority** for what it does. Through **judicial review**, a court can declare an executive act unlawful if it goes beyond the powers the law gives." },
        { h: "Delegated legislation", t: "The legislature may let ministers make **detailed rules** under a statute. Such rules are valid only **within the powers given**; beyond them they are ultra vires." },
        { h: "Strict or partial", t: "In a **presidential system** the branches are sharply separated. In a **parliamentary system** ministers usually sit in, and answer to, the legislature, so separation is partial." }
      ],
      visual: {
        kind: "compare", title: "The three branches",
        cols: ["Legislature", "Executive", "Judiciary"],
        rows: [
          { h: "Main role", cells: ["Makes and changes the law", "Runs the state, applies the law", "Interprets law, decides disputes"] },
          { h: "Who", cells: ["An elected assembly or parliament", "Head of government, ministers, officials, police", "Judges and courts"] },
          { h: "Its check", cells: ["Questions ministers, approves spending", "Proposes policy, carries it out", "Reviews whether acts are lawful"] }
        ]
      },
      terms: [
        { t: "Legislature", d: "The body that makes and changes the law, such as a parliament or assembly." },
        { t: "Executive", d: "The branch that runs the state and puts the law into effect: the government, ministers, officials and police." },
        { t: "Judiciary", d: "The judges and courts, which interpret and apply the law and decide disputes." },
        { t: "Separation of powers", d: "The principle that the legislative, executive and judicial powers should be held by different bodies." },
        { t: "Checks and balances", d: "The ways each branch of the state can limit the power of the others." },
        { t: "Judicial independence", d: "The freedom of judges to decide cases on the law and evidence without pressure from government or anyone else." },
        { t: "Judicial review", d: "A court's power to check whether a public body acted within the powers the law gives it." },
        { t: "Delegated legislation", d: "Detailed rules made by a minister or other body under powers given by the legislature." }
      ],
      example: {
        scenario: "In Torvia, a roads statute lets the transport minister approve a new road only after a public inquiry. The minister approves a road across Bryn's farm without holding one, and Bryn goes to court.",
        steps: [
          "Identify the branches: the minister is the executive; the statute came from the legislature; the court is the judiciary.",
          "Find the source of power: the minister may act only as the statute allows.",
          "Apply the limit: the statute requires an inquiry first, and none was held.",
          "Judicial review: the court checks the decision against the statute and finds it outside the minister's powers."
        ],
        answer: "The court can declare the approval unlawful: the executive is held to the limits the legislature set."
      },
      traps: [
        { wrong: "The courts are part of the executive.", right: "The executive is the government and officials; the courts form the separate judiciary." },
        { wrong: "Separation means the branches never meet.", right: "They interact all the time; the point is that each checks the others." },
        { wrong: "Ministers' rules need no legal basis.", right: "Delegated legislation is valid only within the powers the statute gives." },
        { wrong: "Judges should follow the government's wishes.", right: "Judicial independence requires judges to decide on law and evidence alone." }
      ],
      check: {
        q: "Which branch of the state mainly makes new laws?",
        options: ["The legislature", "The executive", "The judiciary"],
        answer: 0,
        why: "The legislature makes law; the executive puts it into effect and the judiciary interprets and applies it."
      }
    },
    a1c: {
      cap: "Criminal or civil?",
      tldr: "Criminal law punishes wrongs to society, proved beyond reasonable doubt; civil law settles private disputes on the balance of probabilities.",
      icon: "law",
      points: [
        { h: "Purpose", t: "**Criminal law** sets out conduct the state forbids and **punishes** it to protect society. **Civil law** sets rights and duties between persons and gives the wronged party a **remedy**." },
        { h: "Parties", t: "In a criminal case the **state prosecutes** the accused (the defendant). In a civil case the **claimant**, the person wronged, sues the **defendant**." },
        { h: "Standard of proof", t: "Criminal: guilt must be proved **beyond reasonable doubt**, and the burden is on the prosecution. Civil: the claimant must prove the case **on the balance of probabilities**, meaning more likely than not." },
        { h: "Outcome", t: "A criminal defendant is **convicted or acquitted**; sanctions include **fines** (paid to the state) and **imprisonment**. A civil defendant is **liable or not liable**; remedies include **damages** paid to the claimant and **injunctions**." },
        { h: "Areas of each", t: "Civil: **contract, tort, property, family, company and employment** law. Criminal: offences such as **theft, fraud, assault and bribery**." },
        { h: "One act, two cases", t: "The same events can lead to **both** a prosecution and a civil claim. Each uses its own standard, so an acquittal does **not** stop a civil claim succeeding." }
      ],
      visual: {
        kind: "compare", title: "Criminal and civil cases",
        cols: ["Criminal", "Civil"],
        rows: [
          { h: "Purpose", cells: ["Punish wrongs against society", "Remedy a wrong to a person"] },
          { h: "Who starts it", cells: ["The state (the prosecution)", "The person wronged (the claimant)"] },
          { h: "Standard of proof", cells: ["Beyond reasonable doubt", "Balance of probabilities"] },
          { h: "Finding", cells: ["Guilty or not guilty", "Liable or not liable"] },
          { h: "Result", cells: ["Fine, imprisonment, community order", "Damages, injunction, other remedies"] }
        ]
      },
      terms: [
        { t: "Prosecution", d: "The side, usually acting for the state, that brings a criminal case against an accused person." },
        { t: "Claimant", d: "The person who brings a civil case, claiming to have been wronged." },
        { t: "Defendant", d: "The person against whom a civil claim or criminal charge is brought." },
        { t: "Beyond reasonable doubt", d: "The criminal standard of proof: the court must be sure of guilt, with no reasonable doubt left." },
        { t: "Balance of probabilities", d: "The civil standard of proof: the claimant's version must be more likely than not to be true." },
        { t: "Burden of proof", d: "The duty of a party to prove its case: the prosecution in criminal cases, usually the claimant in civil cases." },
        { t: "Damages", d: "A sum of money a civil court orders the defendant to pay the claimant to compensate for loss." },
        { t: "Injunction", d: "A court order telling a party to do, or stop doing, something." }
      ],
      example: {
        scenario: "Gareth, a van driver, runs a red light and injures Tove, a cyclist. The state prosecutes him for dangerous driving, and Tove wants money for her lost wages and medical costs.",
        steps: [
          "Criminal case: the state prosecutes Gareth; it must prove guilt beyond reasonable doubt; if convicted he may be fined or imprisoned, and any fine goes to the state.",
          "Civil case: Tove, as claimant, sues Gareth in tort for negligence.",
          "Standard: Tove must show on the balance of probabilities that his careless driving caused her injury.",
          "Remedy: if he is liable, the court orders damages paid to Tove.",
          "Link: even if Gareth were acquitted, Tove could still win on the lower civil standard."
        ],
        answer: "One accident gives rise to two separate cases with different parties, standards of proof and outcomes."
      },
      traps: [
        { wrong: "Civil cases are brought by the state.", right: "The person who was wronged, the claimant, brings a civil case." },
        { wrong: "A criminal fine compensates the victim.", right: "A fine is paid to the state; compensation comes through damages in a civil claim." },
        { wrong: "An acquittal ends every claim.", right: "A civil claim may still succeed on the lower standard of proof." },
        { wrong: "Civil courts find people guilty.", right: "Civil courts find a defendant liable or not liable; guilt belongs to criminal cases." }
      ],
      check: {
        q: "Which side must prove its case in a criminal trial?",
        options: ["The prosecution", "The defendant", "The judge"],
        answer: 0,
        why: "In criminal cases the burden of proof is on the prosecution; the defendant does not have to prove innocence."
      }
    },
    a1d: {
      cap: "Common v civil law",
      tldr: "Common law grows from judges' decisions bound by precedent; civil law applies written codes, and past cases guide rather than bind.",
      icon: "book",
      points: [
        { h: "Common law", t: "Began in **England** and spread to countries such as the **USA, Australia and India**. Much of the law is made by **judges deciding cases**, alongside legislation." },
        { h: "Binding precedent", t: "Under **stare decisis**, a court must follow the legal reasoning of a **higher court** in an earlier case whose **material facts** are the same. Like cases are decided alike." },
        { h: "Ratio and obiter", t: "The **ratio decidendi** is the legal reason needed for the decision, and it binds. **Obiter dicta** are other remarks, such as views on different facts: they only **persuade**." },
        { h: "Avoiding a precedent", t: "A court may **distinguish** an earlier case whose material facts differ. A higher court may **overrule** a precedent in a later case, or **reverse** a decision on appeal in the same case." },
        { h: "Statute and cases", t: "Legislation is a major source in common law systems too, and it **prevails over conflicting case law**. Judges interpret statutes and their interpretations become precedents." },
        { h: "Civil law", t: "Rooted in **Roman law** and built on **codes** setting out general principles, such as France's **Napoleonic Code** (1804) and Germany's civil code. Found across continental Europe, Latin America and much of Asia." },
        { h: "Judges in civil law", t: "Judges **apply the code** to the facts; earlier decisions guide but generally **do not bind**. Legal scholars' writings carry weight, and trials tend to be **inquisitorial**, with the judge leading the inquiry." },
        { h: "Presumptions in reading statutes", t: "Unless the words clearly say otherwise, judges presume a statute does **not change the common law**, create **crimes without fault**, act **retrospectively**, **bind the Crown** or take **property** without compensation." }
      ],
      visual: {
        kind: "compare", title: "Two families of legal systems",
        cols: ["Common law", "Civil law"],
        rows: [
          { h: "Origin", cells: ["English judges' decisions", "Roman law and later codes"] },
          { h: "Main source", cells: ["Case law and statute", "Written codes and statute"] },
          { h: "Past decisions", cells: ["Higher courts' ratios bind", "Guide, but generally do not bind"] },
          { h: "Trial style", cells: ["Adversarial: parties lead", "Inquisitorial: judge leads"] },
          { h: "Examples", cells: ["England, USA, Australia, India", "France, Germany, most of Latin America"] },
          { h: "Strength", cells: ["Certainty; grows case by case", "Accessible and systematic"] },
          { h: "Weakness", cells: ["Rigid and hard to search", "Slow to meet new situations"] }
        ]
      },
      terms: [
        { t: "Precedent", d: "An earlier court decision that later courts follow on the same point of law." },
        { t: "Stare decisis", d: "The doctrine that courts stand by earlier decisions of higher courts on the same point of law." },
        { t: "Ratio decidendi", d: "The legal reason needed for a court's decision; the part of a judgment that binds later courts." },
        { t: "Obiter dicta", d: "Remarks in a judgment that were not needed for the decision; they persuade but do not bind." },
        { t: "Distinguishing", d: "Declining to follow an earlier decision because the material facts of the present case differ." },
        { t: "Overruling", d: "A higher court in a later case deciding that an earlier precedent was wrong, so it no longer binds." },
        { t: "Codification", d: "Gathering the law of an area into one systematic written code." },
        { t: "Inquisitorial system", d: "A way of trying cases in which the judge leads the investigation of the facts." },
        { t: "Adversarial system", d: "A way of trying cases in which each party presents its case and the judge acts as neutral referee." }
      ],
      example: {
        scenario: "A trial court in a common law country hears a claim against Ashgrove Bakery. An appeal court decided an earlier case on a similar point, and one appeal judge added a view on what would happen if the goods had been perishable.",
        steps: [
          "Find the ratio: the legal reason the appeal court needed to reach its decision.",
          "Check the hierarchy: the appeal court is higher, so its ratio binds the trial court.",
          "Compare material facts: if they are the same, the trial court must follow the ratio.",
          "If a material fact differs, the trial court may distinguish the earlier case.",
          "The remark about perishable goods is obiter: the trial court may take it into account but is not bound by it."
        ],
        answer: "The trial court follows the appeal court's ratio unless it can distinguish the case; the obiter remark only persuades."
      },
      traps: [
        { wrong: "Everything a judge says binds later courts.", right: "Only the ratio decidendi binds; obiter dicta persuade." },
        { wrong: "Common law countries have no legislation.", right: "Statute is a main source and prevails over conflicting case law." },
        { wrong: "Civil law judges are bound by earlier cases.", right: "Earlier decisions guide them, but the code is the main source." },
        { wrong: "Overruling and reversing are the same.", right: "Reversing changes the decision in the same case on appeal; overruling sets aside a precedent in a later case." },
        { wrong: "A presumption overrides what the statute says.", right: "It gives way to clear words or necessary implication; it only guides the reading of unclear ones." }
      ],
      check: {
        q: "From which tradition did civil law systems mainly develop?",
        options: ["Roman law", "English judges' decisions", "Religious texts"],
        answer: 0,
        why: "Civil law systems grew from Roman law, later set out in national codes such as the Napoleonic Code."
      }
    },
    a1e: {
      cap: "Sharia law",
      tldr: "Sharia rests on the Qur'an and Sunnah, then scholars' consensus and analogy; it guides all conduct, including trade and family life.",
      icon: "book",
      points: [
        { h: "What Sharia is", t: "**Sharia** is Islamic law: a code for the whole of life, covering worship, family, property and trade. **Fiqh** is the human understanding of it worked out by jurists." },
        { h: "Primary sources", t: "The **Qur'an**, the holy book of Islam, comes first. The **Sunnah**, the practice and sayings of the Prophet Muhammad as reported in the **hadith**, comes second." },
        { h: "Secondary sources", t: "**Ijma** is the consensus of qualified scholars. **Qiyas** is reasoning by analogy: a rule is extended to a new case that shares its cause, as the ban on wine extends to other intoxicants." },
        { h: "Independent reasoning", t: "Where the sources give no clear answer, a qualified jurist may use **ijtihad**, independent reasoning within the framework of the sources." },
        { h: "Schools of law", t: "Four main Sunni schools (**Hanafi, Maliki, Shafi'i, Hanbali**) and the Shia **Ja'fari** school agree on the essentials and differ on detail." },
        { h: "Five kinds of act", t: "Acts are **obligatory, recommended, permitted, disliked or forbidden** (haram). Most everyday dealings are simply permitted." },
        { h: "How it is applied", t: "Some states base most of their law on Sharia; many apply it to **family and inheritance** alongside civil or common law; elsewhere it guides Muslims' private conduct and contracts." },
        { h: "Commercial rules", t: "**Riba** (interest) is forbidden, and **gharar** (excessive uncertainty) and **maysir** (gambling) are avoided. Islamic finance shares profit and risk instead, for example through a sale at a disclosed mark-up." }
      ],
      visual: {
        kind: "flow", title: "Where a Sharia ruling is sought",
        steps: [
          { h: "Qur'an", t: "The holy book: the first and highest source" },
          { h: "Sunnah", t: "The Prophet's practice and sayings, reported in the hadith" },
          { h: "Ijma", t: "Consensus of qualified scholars on a point" },
          { h: "Qiyas", t: "Analogy from an existing rule to a like case" },
          { h: "Ijtihad", t: "A qualified jurist's reasoning where the sources are silent" }
        ]
      },
      terms: [
        { t: "Sharia", d: "Islamic law, drawn from religious sources and covering all areas of life, including trade." },
        { t: "Fiqh", d: "Islamic jurisprudence: the human understanding of Sharia worked out by jurists." },
        { t: "Qur'an", d: "The holy book of Islam and the first source of Sharia." },
        { t: "Sunnah", d: "The practice and sayings of the Prophet Muhammad, the second primary source of Sharia." },
        { t: "Hadith", d: "A report of what the Prophet Muhammad said or did, through which the Sunnah is known." },
        { t: "Ijma", d: "The consensus of qualified Islamic scholars on a point of law." },
        { t: "Qiyas", d: "Reasoning by analogy, applying an existing rule to a new case that shares its cause." },
        { t: "Ijtihad", d: "Independent reasoning by a qualified jurist where the sources give no clear answer." },
        { t: "Riba", d: "Interest or unjustified gain on a loan, forbidden under Sharia." }
      ],
      example: {
        scenario: "Almara Bank operates in a state that requires finance to comply with Sharia. A customer, Rashida, wants money to buy delivery vans.",
        steps: [
          "Start with the primary sources: the Qur'an and Sunnah forbid riba, so a loan at interest is not allowed.",
          "Scholarly consensus (ijma) confirms the ban applies to bank lending.",
          "Find a permitted form: the bank can buy the vans itself and resell them to Rashida at a disclosed mark-up, paid in instalments.",
          "Check other rules: the vans, price and payment dates are clearly stated, so there is no excessive uncertainty (gharar)."
        ],
        answer: "Rashida gets the vans through a permitted sale rather than an interest-bearing loan."
      },
      traps: [
        { wrong: "Sharia covers only religious worship.", right: "It covers all of life, including family, property and commerce." },
        { wrong: "Qiyas is a primary source.", right: "The primary sources are the Qur'an and Sunnah; ijma and qiyas are secondary." },
        { wrong: "Sharia is applied the same way everywhere.", right: "Schools of law and states differ in how, and how far, they apply it." },
        { wrong: "Ijma means a vote of all believers.", right: "It is the consensus of qualified scholars." }
      ],
      check: {
        q: "Which is the first and highest source of Sharia?",
        options: ["The Qur'an", "Ijma", "Qiyas"],
        answer: 0,
        why: "The Qur'an comes first, followed by the Sunnah; ijma and qiyas are secondary sources."
      }
    }
  },
  questions: [
    // a1a: economic, political and legal systems
    {
      id: "a1a-01", o: "a1a", type: "mc", marks: 1, diff: 1,
      stem: "In a ________ economy, the state owns most resources and decides what is produced.\nWhich word correctly completes this sentence?",
      options: ["free market", "mixed", "command"],
      answer: 2,
      wrong: { 0: "In a free market economy, prices and private owners decide what is produced.", 1: "A mixed economy combines markets with some state ownership; the state does not decide most output." },
      why: "In a command (planned) economy, the state owns most resources and sets output and prices through a central plan.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-02", o: "a1a", type: "mc", marks: 1, diff: 1,
      stem: "Which legal rule does a market economy most need in order to work?",
      options: ["Rules letting the state set every price", "Rules that make contracts enforceable", "Rules forbidding private ownership of land"],
      answer: 1,
      wrong: { 0: "State price-setting belongs to a command economy, not a market one.", 2: "A market economy depends on private property, not a ban on it." },
      why: "Market exchange depends on traders being able to rely on their bargains, so courts must enforce contracts and protect property.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-03", o: "a1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct under the rule of law?",
      options: ["Ministers are bound by the law just as private citizens are", "Ministers may set aside the law when acting for the public good", "Ministers are bound by the law only when Parliament is sitting"],
      answer: 0,
      wrong: { 1: "No one is above the law: a minister cannot set it aside for reasons of policy.", 2: "The law binds the government at all times, not only while Parliament sits." },
      why: "The rule of law requires that everyone, including those in government, is subject to the same law, applied equally by independent courts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-04", o: "a1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a feature of a mixed economy?",
      options: ["Some sectors owned or run by the state", "No state role in setting market rules", "Private businesses trading in markets"],
      answer: 1,
      wrong: { 0: "State ownership or control of some sectors is a defining feature of a mixed economy.", 2: "Private trading in markets is the other half of a mixed economy." },
      why: "A mixed economy combines private markets with state ownership or control of some sectors, and the state regulates how markets work, so a state with no role in the rules is not a mixed economy.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-05", o: "a1a", type: "mc", marks: 1, diff: 1,
      stem: "The system that decides who holds power in a country and how its laws are made is its ________ system.\nWhich word correctly completes this sentence?",
      options: ["economic", "legal", "political"],
      answer: 2,
      wrong: { 0: "The economic system decides how resources are owned and allocated.", 1: "The legal system is the body of rules and courts; who makes those rules is decided by the political system." },
      why: "The political system sets who holds power and the process for making law; the legal system then applies and enforces that law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-06", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "The new government of Ostrand decides to sell the state-owned railway to private investors. Which change in Ostrand's legal system is most likely to follow?",
      options: [
        "The abolition of contract law in Ostrand",
        "An end to the independence of Ostrand's judges",
        "A ban on any foreign investment in Ostrand",
        "New laws on the railway's sale and regulation"
      ],
      answer: 3,
      wrong: { 0: "Private ownership needs contract law more, not less.", 1: "Privatisation gives no reason to weaken the courts; investors want them independent.", 2: "Selling to private investors makes outside investment more likely, not banned." },
      why: "A political decision to privatise changes the economic system, and the law must change with it: new rules transfer ownership and regulate the new private operator.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-07", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about how a country's economy, politics and law interact true or false?",
      rows: [
        "Independent courts that enforce contracts encourage investment",
        "In a command economy, private contracts are the main way goods are allocated",
        "The content of a country's laws tends to reflect the values of those holding political power",
        "Most countries today have a mixed economy"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Investors want certainty that courts will enforce bargains. A command economy allocates goods through a state plan, not private contracts. Laws come through the political system, so reflect its values. Most economies mix markets with some state ownership.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-08", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Why does company law that allows limited liability support a market economy?",
      options: [
        "It removes the need for companies to keep accounts",
        "Investors risk only what they put in",
        "It ensures that companies cannot fail",
        "It lets the state decide what each company makes"
      ],
      answer: 1,
      wrong: { 0: "Limited liability companies must keep accounts; it is a condition of the privilege.", 2: "Companies can still fail; limited liability only limits what members lose.", 3: "State direction of output is a feature of a command economy." },
      why: "Limited liability caps an investor's loss at the amount invested, which makes people more willing to put money into businesses and so helps markets grow.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-09", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) A market economy can work well without any law of contract.\n(2) In a market economy, the law protects property and enforces contracts so that prices can do their work.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is correct, so the answer is the reverse.", 2: "Statement 1 is false: without enforceable contracts, traders could not rely on their bargains.", 3: "Statement 2 is correct: property and contract law are what let markets function." },
      why: "Markets rely on law: owners need protected property rights and traders need courts that enforce their agreements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-10", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the economic system it describes.",
      rows: [
        "Prices set by supply and demand allocate most resources",
        "A central plan sets output and prices",
        "The state runs some sectors while private firms trade in others"
      ],
      cols: ["Market", "Command", "Mixed"],
      answer: [0, 1, 2],
      why: "A market economy relies on prices; a command economy on a state plan; a mixed economy combines private markets with some state ownership or control.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-11", o: "a1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following best describes the rule of law?",
      options: ["The ruling party may set laws aside whenever it wishes to", "Laws are applied equally to all by independent courts", "Judges make all laws without a legislature"],
      answer: 1,
      wrong: { 0: "Setting laws aside at will is the opposite of the rule of law.", 2: "The rule of law is about everyone being bound by law, not about who makes it." },
      why: "The rule of law means everyone, including the government, is subject to the law, and independent courts apply it equally.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-12", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Kemal is advising a company that is thinking of building a factory abroad. Which TWO legal features of the host country would most reassure him that the investment is safe?",
      options: [
        "Courts that are independent of the government",
        "Property that the state may take without compensation",
        "Contracts that the courts reliably enforce",
        "Laws that ministers can change overnight by decree",
        "A ban on taking profits out of the country"
      ],
      answer: [0, 2],
      wrong: { 1: "Taking property without compensation is a major risk to an investor.", 3: "Laws that change at short notice create uncertainty.", 4: "A ban on moving profits out makes investment less attractive." },
      why: "Investors look for the rule of law: independent courts and reliable enforcement of contracts give the certainty they need before committing money.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-13", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a way in which a country's legal system supports its economy?",
      options: [
        "Protecting the ownership of property",
        "Enforcing contracts between traders",
        "Guaranteeing every business a profit",
        "Allowing companies to exist as separate legal persons"
      ],
      answer: 2,
      wrong: { 0: "Protected property rights are a basic support for markets.", 1: "Enforceable contracts let traders rely on their bargains.", 3: "Separate legal personality lets companies own assets, trade and raise capital." },
      why: "Law supports the economy by protecting property, enforcing contracts and providing business forms such as companies. It cannot and does not guarantee profits; businesses still bear market risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-14", o: "a1a", type: "mc", marks: 1, diff: 2,
      stem: "A change of government that leads to the ________ of private industries will need new laws transferring their ownership to the state.\nWhich word correctly completes this sentence?",
      options: ["privatisation", "nationalisation", "decentralisation"],
      answer: 1,
      wrong: { 0: "Privatisation moves ownership from the state to private owners, the opposite direction.", 2: "Decentralisation moves power to local or regional bodies; it does not transfer ownership to the state." },
      why: "Nationalisation transfers private industries into state ownership. It is a political decision that changes the economic system and needs new law to carry it out.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-15", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Lindqvist, a student, lists examples of how economic, political and legal systems depend on one another. Is each a correct example?",
      rows: [
        "A legislature elected by voters passes a new consumer protection law",
        "Courts enforce a supply contract between two private firms",
        "A planned economy relies mainly on prices set freely in markets",
        "A financial crisis leads the government to bring in stricter banking rules"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "The political system makes law; the legal system enforces bargains the economy relies on; economic events lead to new law. A planned economy relies on a state plan, not free market prices.",
      rev: ['solve', 'fact']
    },

    // a1b: separation of powers
    {
      id: "a1b-01", o: "a1b", type: "mc", marks: 1, diff: 1,
      stem: "The branch of the state that interprets the law and decides disputes is the ________.\nWhich word correctly completes this sentence?",
      options: ["executive", "judiciary", "legislature"],
      answer: 1,
      wrong: { 0: "The executive runs the state and puts the law into effect.", 2: "The legislature makes the law." },
      why: "The judiciary, made up of judges and courts, interprets and applies the law and resolves disputes.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-02", o: "a1b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is part of the executive?",
      options: ["A national police force", "A supreme court", "An elected parliament"],
      answer: 0,
      wrong: { 1: "Courts form the judiciary.", 2: "A parliament is the legislature." },
      why: "The executive puts the law into effect and runs the state: the government, ministers, civil servants and law enforcement bodies such as the police.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-03", o: "a1b", type: "mc", marks: 1, diff: 1,
      stem: "The idea that liberty is safest when making the law, carrying it out and judging are in different hands is associated with which writer?",
      options: ["Montesquieu", "Thomas Hobbes", "Adam Smith"],
      answer: 0,
      wrong: { 1: "Hobbes argued for a single, undivided sovereign power, the opposite of separating powers.", 2: "Adam Smith wrote on markets and the division of labour, not the division of state power." },
      why: "Montesquieu argued in the eighteenth century that if the legislative, executive and judicial powers were held by the same body, liberty would be at risk, so they should be separated.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-04", o: "a1b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following does NOT help to keep judges independent?",
      options: ["Judges cannot be removed because the government dislikes their rulings", "Judges' pay cannot be cut to punish them", "Judges follow ministers' instructions in sensitive cases"],
      answer: 2,
      wrong: { 0: "Security of tenure lets judges rule against the government without fear for their jobs.", 1: "Protected pay means a judge's income cannot be used to pressure them." },
      why: "Security of tenure and protected pay keep judges independent. Taking instructions from ministers would destroy that independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-05", o: "a1b", type: "mc", marks: 1, diff: 2,
      stem: "When a court checks whether a minister acted within the powers the law gives, it is carrying out ________.\nWhich words correctly complete this sentence?",
      options: ["delegated legislation", "a criminal trial", "judicial review"],
      answer: 2,
      wrong: { 0: "Delegated legislation is rule-making by ministers under a statute, not a court's check on it.", 1: "A criminal trial decides whether a person committed an offence." },
      why: "Judicial review is the court's power to check that public bodies, including ministers, act within their legal powers. It is a key check by the judiciary on the executive.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-06", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "In Velmark, a statute lets the health minister close a hospital only after consulting local people. The minister closes a hospital without any consultation. If the decision is challenged in court, what is the most likely outcome?",
      options: [
        "The court cannot act, as ministers answer only to the legislature",
        "The legislature must hold a trial of the minister",
        "The closure stands, because the executive outranks the courts",
        "The court may rule the closure beyond the minister's powers"
      ],
      answer: 3,
      wrong: { 0: "Courts can review whether ministers acted within the law, as well as the legislature holding them to account.", 1: "The legislature does not try cases; that is the judiciary's role.", 2: "No branch outranks the law; the courts can hold the executive to its legal limits." },
      why: "The minister's power comes from the statute and is limited by it. Through judicial review, the court can declare an act outside those powers unlawful.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-07", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Match each activity to the branch of the state that carries it out.",
      rows: [
        "Passing a new statute on consumer rights",
        "Collecting taxes under a tax law",
        "Deciding a dispute over a broken contract",
        "Making detailed rules under powers given by a statute"
      ],
      cols: ["Legislature", "Executive", "Judiciary"],
      answer: [0, 1, 2, 1],
      why: "The legislature makes law; the executive puts it into effect, including by collecting taxes and making delegated legislation; the judiciary decides disputes.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-08", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the separation of powers true or false?",
      rows: [
        "In a parliamentary system, ministers are usually also members of the legislature",
        "Separation of powers means the three branches have no contact with one another",
        "Checks and balances let each branch limit the power of the others",
        "Rules a minister makes outside the powers given by a statute are still valid"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Parliamentary systems draw ministers from the legislature, so separation is partial. The branches interact constantly, checking one another. Delegated legislation outside the statute's powers is ultra vires and invalid.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-09", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) The main purpose of the separation of powers is to stop any one body holding unchecked power.\n(2) Under the separation of powers, the judiciary makes most new laws.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: making law is the legislature's role.", 3: "Statement 1 is correct: dividing power prevents its abuse." },
      why: "The powers are divided so that no single body can make, carry out and judge the law. The legislature makes law; the judiciary interprets and applies it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-10", o: "a1b", type: "mc", marks: 2, diff: 3,
      stem: "Why does the separation of powers matter to a business?",
      options: [
        "Businesses need not obey any regulations made by ministers",
        "The business may choose which judge hears its case",
        "The legislature cannot pass any new tax",
        "Government action needs a legal basis a court can check"
      ],
      answer: 3,
      wrong: { 0: "Regulations made within a minister's powers bind businesses.", 1: "Parties do not pick their judge; that would undermine impartiality.", 2: "Making tax law is a normal power of the legislature." },
      why: "Because the executive must act within the law and courts can review its actions, a business can challenge a government decision that has no legal basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-11", o: "a1b", type: "mc", marks: 1, diff: 2,
      stem: "A statute allows a minister to set speed limits on roads. Rules the minister makes under it are an example of ________.\nWhich words correctly complete this sentence?",
      options: ["case law", "delegated legislation", "a constitution"],
      answer: 1,
      wrong: { 0: "Case law comes from judges' decisions.", 2: "A constitution sets the basic structure of the state; it is not made by a minister." },
      why: "Delegated legislation is made by the executive under powers the legislature has given it in a statute, and is valid only within those powers.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-12", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are checks the legislature typically has on the executive?",
      options: [
        "Questioning ministers about their decisions",
        "Approving the government's spending",
        "Deciding criminal cases against ministers",
        "Appointing every civil servant",
        "Overturning court judgments in individual cases"
      ],
      answer: [0, 1],
      wrong: { 2: "Deciding criminal cases is for the courts.", 3: "Appointing officials is an executive task.", 4: "Overturning individual judgments would breach judicial independence." },
      why: "The legislature holds the executive to account by questioning ministers and controlling the money the government may spend.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-13", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a role of the executive?",
      options: [
        "Putting laws into effect",
        "Running public services",
        "Deciding whether a law was broken in a dispute",
        "Making government policy and carrying it out day to day"
      ],
      answer: 2,
      wrong: { 0: "Putting laws into effect is the executive's core task.", 1: "Public services are run by government departments and officials.", 3: "Government policy is set and carried out by the executive." },
      why: "Deciding disputes, including whether a law was broken, belongs to the judiciary. The executive runs the state and applies the law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-14", o: "a1b", type: "mc", marks: 1, diff: 1,
      stem: "The ministers and officials who run the country day to day form the ________.\nWhich word correctly completes this sentence?",
      options: ["judiciary", "legislature", "executive"],
      answer: 2,
      wrong: { 0: "The judiciary is the judges and courts.", 1: "The legislature makes law; it does not run the country day to day." },
      why: "The executive is the government and its officials, who run the state and put the law into effect.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-15", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Imara is a judge in Dornland. Would each of the following breach her independence?",
      rows: [
        "A minister phones her to ask for a lighter sentence for a party donor",
        "An appeal court overturns one of her decisions",
        "The government cuts her salary after she rules against it",
        "The legislature passes a new law she must apply in future cases"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Pressure from ministers and punishing a judge's pay attack independence. Appeals are a normal part of the judicial system, and the legislature may change the law for the future; judges then apply it.",
      rev: ['solve', 'fact']
    },

    // a1c: criminal and civil law
    {
      id: "a1c-01", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "In a civil case, the person who brings the action is the ________.\nWhich word correctly completes this sentence?",
      options: ["claimant", "prosecution", "accused"],
      answer: 0,
      wrong: { 1: "The prosecution brings criminal cases.", 2: "The accused is the person charged in a criminal case." },
      why: "In civil law, the person who claims to have been wronged brings the action as claimant against the defendant.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-02", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "The standard of proof in a criminal case is ________.\nWhich words correctly complete this sentence?",
      options: ["beyond all possible doubt", "on the balance of probabilities", "beyond reasonable doubt"],
      answer: 2,
      wrong: { 0: "The law does not demand certainty beyond all possible doubt.", 1: "The balance of probabilities is the civil standard." },
      why: "The prosecution must prove guilt beyond reasonable doubt: the court must be sure, though not certain beyond every conceivable doubt.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-03", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "A company is convicted of an offence and fined. To whom is the fine paid?",
      options: ["The victim of the offence", "The state", "The company's shareholders"],
      answer: 1,
      wrong: { 0: "A fine punishes; a victim is compensated through a civil claim for damages.", 2: "Shareholders may bear the cost of a fine indirectly; they never receive it." },
      why: "Criminal sanctions punish the offender on behalf of society, so fines go to the state. A victim seeks compensation through a civil claim for damages.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-04", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a remedy a civil court may give?",
      options: ["Imprisonment", "An award of damages", "An injunction"],
      answer: 0,
      wrong: { 1: "Damages compensate the claimant and are the usual civil remedy.", 2: "An injunction orders a defendant to do or stop doing something; it is a civil remedy." },
      why: "Civil remedies put right a wrong: damages compensate the claimant and an injunction orders the defendant to act or stop. Imprisonment is a punishment in criminal cases.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-05", o: "a1c", type: "match", marks: 1, diff: 1,
      stem: "Is each of the following mainly a matter of criminal law or civil law?",
      rows: ["Stealing goods from a shop", "Failing to pay for goods delivered under a contract"],
      cols: ["Criminal", "Civil"],
      answer: [0, 1],
      why: "Theft is an offence the state prosecutes. Not paying under a contract is a breach of contract, a private dispute settled in the civil courts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-06", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Darius, driving carelessly, injures a pedestrian, Sunniva. He is prosecuted and acquitted. Sunniva then sues him for her losses. Which statement is correct?",
      options: [
        "Her claim must fail, as the acquittal proves he was not at fault",
        "She wins if negligence is shown on the balance of probabilities",
        "She can succeed only if she proves negligence beyond reasonable doubt",
        "Her claim must be brought by the state on her behalf"
      ],
      answer: 1,
      wrong: { 0: "An acquittal means guilt was not proved to the criminal standard; it does not prove he was not at fault.", 2: "That is the criminal standard; civil claims use the balance of probabilities.", 3: "The person wronged brings a civil claim herself, as claimant." },
      why: "Criminal and civil cases are separate. The civil standard is lower, so Sunniva can win if his negligence is more likely than not, even though the prosecution failed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-07", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Is each feature typical of a criminal case or a civil case?",
      rows: [
        "Must be proved beyond reasonable doubt",
        "Can end in an award of damages",
        "Can end in a prison sentence as punishment",
        "The burden of proof is usually on the claimant"
      ],
      cols: ["Criminal", "Civil"],
      answer: [0, 1, 0, 1],
      why: "Criminal cases use the higher standard and can end in punishment such as prison. Civil cases are brought by a claimant, who usually bears the burden of proof, and can end in damages.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-08", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) In a criminal case the burden of proof is on the prosecution.\n(2) In a civil case the defendant must prove that they are not liable.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: in a civil case the claimant normally has to prove the claim.", 3: "Statement 1 is correct: the accused does not have to prove innocence." },
      why: "The party bringing the case usually carries the burden: the prosecution in a criminal case and the claimant in a civil case.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-09", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of criminal law?",
      options: [
        "To compensate people who have suffered loss",
        "To settle disputes over the terms of contracts",
        "To decide who owns disputed property",
        "To punish conduct that harms society"
      ],
      answer: 3,
      wrong: { 0: "Compensation is the aim of civil remedies such as damages.", 1: "Contract disputes are civil matters.", 2: "Ownership disputes are civil matters of property law." },
      why: "Criminal law defines offences against society and punishes those who commit them; civil law gives individuals remedies for wrongs done to them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-10", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a matter of civil law?",
      options: ["Fraud on a bank by a company director", "Bribery of a public official", "A claim that a builder broke a contract"],
      answer: 2,
      wrong: { 0: "Fraud is a criminal offence.", 1: "Bribery is a criminal offence." },
      why: "Breach of contract is a private dispute between the parties, settled in the civil courts with remedies such as damages.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-11", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about civil law are correct?",
      options: [
        "Cases are brought by the state in its own name",
        "Its main aim is to put right a wrong done to a person",
        "A defendant found liable is said to be convicted",
        "Cases are decided on the balance of probabilities",
        "Its main sanction is imprisonment"
      ],
      answer: [1, 3],
      wrong: { 0: "The state brings criminal cases; civil cases are brought by the person wronged.", 2: "Conviction is the criminal outcome; a civil defendant is found liable.", 4: "Imprisonment is a criminal punishment; civil remedies are mainly damages and injunctions." },
      why: "Civil law gives a remedy to the person wronged, and a claim succeeds if it is proved more likely than not.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-12", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Elspeth sues her former landlord, Corwin Lets Ltd, for not returning her deposit. Which of the following is NOT true of her case?",
      options: [
        "It is a civil case",
        "Elspeth is the claimant",
        "Corwin Lets Ltd, the company she sues, is the defendant",
        "She must prove her case beyond reasonable doubt"
      ],
      answer: 3,
      wrong: { 0: "A dispute over a deposit is a private, civil matter.", 1: "Elspeth brings the claim, so she is the claimant.", 2: "The party being sued is the defendant." },
      why: "In a civil case the claimant needs to prove her case only on the balance of probabilities; beyond reasonable doubt is the criminal standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-13", o: "a1c", type: "mc", marks: 1, diff: 1,
      stem: "Dara injures a pedestrian by driving carelessly. Which of the following is correct?",
      options: ["Dara may be prosecuted, but the pedestrian then cannot sue", "The pedestrian may sue Dara, but then the state cannot prosecute", "Dara may be both prosecuted and sued over the same events"],
      answer: 2,
      wrong: { 0: "A prosecution does not stop the victim's civil claim; the two are separate.", 1: "A civil claim does not stop the state prosecuting the offence." },
      why: "Criminal and civil proceedings are separate, so one act can be both an offence and a civil wrong: the state may prosecute and the victim may sue over the same events.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-14", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about civil and criminal proceedings true or false?",
      rows: [
        "The term 'defendant' is used in both criminal and civil cases",
        "A civil case ends in a verdict of guilty or not guilty",
        "An injunction orders a party to do, or stop doing, something",
        "Damages awarded in a civil case are paid to the state"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The person charged or sued is the defendant in both kinds of case. Civil cases find a defendant liable or not liable. An injunction is an order to act or refrain. Damages go to the claimant.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-15", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Why is the standard of proof higher in criminal cases than in civil cases?",
      options: [
        "Criminal cases always involve larger sums of money",
        "Civil courts have no power to hear witnesses",
        "Criminal trials are always heard by more senior judges",
        "A conviction can cost a person their liberty"
      ],
      answer: 3,
      wrong: { 0: "Criminal cases need not involve money at all.", 1: "Civil courts hear witnesses routinely.", 2: "The standard depends on the kind of case, not the seniority of the judge." },
      why: "A criminal conviction can lead to punishment, including imprisonment, and lasting stigma, so the law requires guilt to be proved beyond reasonable doubt.",
      rev: ['solve', 'fact']
    },

    // a1d: common law and civil law systems
    {
      id: "a1d-01", o: "a1d", type: "mc", marks: 1, diff: 1,
      stem: "The part of a judgment that binds later courts is the ________.\nWhich words correctly complete this sentence?",
      options: ["obiter dicta", "ratio decidendi", "summary of facts"],
      answer: 1,
      wrong: { 0: "Obiter dicta are remarks not needed for the decision; they only persuade.", 2: "The facts are not binding; the legal reason applied to them is." },
      why: "The ratio decidendi is the legal reason needed for the decision. Under binding precedent, lower courts must follow it in cases with the same material facts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-02", o: "a1d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following countries has a legal system based mainly on the common law?",
      options: ["France", "Germany", "Australia"],
      answer: 2,
      wrong: { 0: "France is a civil law country built on the Napoleonic Code.", 1: "Germany is a civil law country with a civil code." },
      why: "The common law spread from England to countries such as Australia, the USA and India, where judges' decisions are a main source of law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-03", o: "a1d", type: "mc", marks: 1, diff: 1,
      stem: "In a civil law system, judges start from ________, which set out the general principles they apply to the facts of a case.\nWhich words correctly complete this sentence?",
      options: ["binding earlier judgments", "comprehensive codes", "local customs"],
      answer: 1,
      wrong: { 0: "Binding precedent is the hallmark of common law; civil law judges start from the code.", 2: "Custom plays only a minor role; codes are the core of civil law systems." },
      why: "Civil law systems gather the law into comprehensive codes of general principles, which judges apply to the facts before them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-04", o: "a1d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a feature of a common law system?",
      options: ["Binding precedent", "One code covering all private law", "Much law made by judges deciding cases"],
      answer: 1,
      wrong: { 0: "Under binding precedent lower courts must follow higher courts' decisions: a core common law feature.", 2: "Judge-made law is central to common law systems." },
      why: "Common law systems develop much of their law through judges' decisions, which bind lower courts under precedent. A comprehensive code is the hallmark of a civil law system.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-05", o: "a1d", type: "mc", marks: 1, diff: 2,
      stem: "When a court finds that the material facts of a case differ from those of an earlier case, so that its ratio does not apply, the court is ________ the earlier case.\nWhich word correctly completes this sentence?",
      options: ["overruling", "reversing", "distinguishing"],
      answer: 2,
      wrong: { 0: "Overruling is a higher court holding a precedent wrong in a later case.", 1: "Reversing is a higher court changing the decision in the same case on appeal." },
      why: "Distinguishing lets a court avoid a precedent by showing a material difference in the facts, so the earlier ratio does not govern the new case.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-06", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "A trial court in a common law country hears Fenwick's claim. An appeal court in the same system decided an earlier case with the same material facts, and one appeal judge also remarked how she would have decided on different facts. Which statement is correct?",
      options: [
        "The trial court must follow both the ratio and the remark",
        "The trial court must follow the ratio and may take note of the remark",
        "The trial court may ignore the earlier case, as it bound only its parties",
        "The trial court must follow the remark but not the ratio"
      ],
      answer: 1,
      wrong: { 0: "The remark is obiter dicta, which persuades but does not bind.", 2: "A higher court's ratio binds lower courts in later cases with the same material facts.", 3: "It is the ratio that binds; the remark is only persuasive." },
      why: "The appeal court is higher, and the facts match, so its ratio decidendi binds the trial court. The remark on different facts is obiter dicta and only persuasive.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-07", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Match each description of how precedent works to the correct term.",
      rows: [
        "A higher court in a later case holding an earlier precedent wrong",
        "The legal reason needed for the decision",
        "A higher court changing the decision in the same case on appeal",
        "A remark in passing that was not needed for the decision"
      ],
      cols: ["Ratio decidendi", "Obiter dicta", "Overruling", "Reversing"],
      answer: [2, 0, 3, 1],
      why: "The ratio is the binding legal reason; obiter dicta are other remarks. Overruling sets aside a precedent in a later case; reversing changes the outcome of the same case on appeal.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-08", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about common law and civil law systems true or false?",
      rows: [
        "In a common law system, legislation prevails over conflicting case law",
        "In a civil law system, earlier decisions generally bind later courts as they do in common law",
        "Civil law systems are rooted in Roman law",
        "Judges in civil law systems play no part in interpreting the code"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Statute overrides case law in common law systems. In civil law, earlier decisions guide but generally do not bind. Civil law grew from Roman law, and its judges interpret the code as they apply it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-09", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Binding precedent gives certainty, because like cases are decided alike.\n(2) Binding precedent can be rigid, because a lower court must follow a binding decision it thinks is wrong.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: rigidity is a recognised drawback of precedent.", 1: "Statement 1 is also correct: certainty is the main advantage of precedent.", 3: "Both statements are correct." },
      why: "Precedent lets people predict how courts will decide, but it also ties lower courts to decisions they may disagree with until a higher court overrules them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-10", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "What does stare decisis mean in a common law system?",
      options: [
        "Judges apply a written code without regard to earlier cases",
        "Only the legislature may decide what the law means",
        "Judges must follow the views of leading legal scholars",
        "Courts follow higher courts' rulings on the same point"
      ],
      answer: 3,
      wrong: { 0: "This describes a civil law approach, not stare decisis.", 1: "Courts interpret the law; that is the judiciary's role.", 2: "Scholars' views carry weight mainly in civil law systems and do not bind." },
      why: "Stare decisis ('to stand by things decided') is the doctrine of binding precedent: lower courts follow the ratio of higher courts in cases with the same material facts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-11", o: "a1d", type: "mc", marks: 1, diff: 2,
      stem: "In which kind of system does the judge mainly lead the inquiry into the facts?",
      options: ["Adversarial", "Inquisitorial", "Appellate"],
      answer: 1,
      wrong: { 0: "In an adversarial system, the parties present the facts and the judge acts as referee.", 2: "'Appellate' describes a court that hears appeals, not a way of finding facts." },
      why: "Civil law systems tend to be inquisitorial: the judge questions witnesses and directs the investigation. Common law systems tend to be adversarial.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-12", o: "a1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about civil law systems are correct?",
      options: [
        "Judges are bound by every earlier decision of any court",
        "The main source of law is a comprehensive code",
        "They are found mainly in countries once ruled from England",
        "Judges make most new law in deciding cases",
        "Writings of legal scholars carry significant weight"
      ],
      answer: [1, 4],
      wrong: { 0: "Earlier decisions guide civil law judges but generally do not bind them.", 2: "Countries once ruled from England mostly have common law systems.", 3: "Making law through decided cases is a feature of common law." },
      why: "Civil law systems are built on codes of general principles, and scholarly commentary on the codes is an important guide to their meaning.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-13", o: "a1d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a way a common law court can avoid following an earlier decision?",
      options: [
        "Distinguishing it on its material facts",
        "Showing it was made by a lower court",
        "A higher court overruling it",
        "Treating it as void because it is old"
      ],
      answer: 3,
      wrong: { 0: "Distinguishing is the main way to avoid a precedent.", 1: "Decisions of lower courts do not bind higher courts.", 2: "A higher court can overrule a precedent." },
      why: "A binding ratio does not lose force with age. It can be avoided by distinguishing, because it came from a lower court, or by being overruled by a higher court.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-14", o: "a1d", type: "mc", marks: 1, diff: 1,
      stem: "France's civil code of 1804, a model for many later codes, is known as the ________.\nWhich words correctly complete this sentence?",
      options: ["Magna Carta", "Napoleonic Code", "Justinian Code"],
      answer: 1,
      wrong: { 0: "Magna Carta was an English charter of 1215 limiting the king's power, not a civil code.", 2: "Justinian's compilation was Roman law of the sixth century, an ancestor of the codes." },
      why: "The Napoleonic Code of 1804 codified French private law and influenced codes across Europe and Latin America.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-15", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Gwilym is choosing where to open an office. In country X, contract law is found mainly in a civil code; in country Y, much of it is in court decisions. What should he expect from local lawyers?",
      options: [
        "In X, start from the code; in Y, from leading cases and statute",
        "In X, every earlier decision binds; in Y, only the code matters",
        "In both, judges may ignore earlier decisions and codes",
        "In Y, there is no legislation on contracts at all"
      ],
      answer: 0,
      wrong: { 1: "This reverses the two systems: codes lead in X, binding cases in Y.", 2: "Judges in both systems are bound by the law: codes in one, precedent and statute in the other.", 3: "Common law countries also have legislation, which prevails over case law." },
      why: "In a civil law system the code is the starting point; in a common law system, binding precedents and statute together make up the law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-16", o: "a1d", type: "mc", marks: 1, diff: 1,
      stem: "Unless a statute clearly says otherwise, judges presume that it does not apply ________.\nWhich word(s) correctly complete this sentence?",
      options: ["to companies", "retrospectively", "in civil cases"],
      answer: 1,
      wrong: { 0: "No presumption keeps companies outside statutes; they are legal persons bound by the law.", 2: "Statutes govern civil matters as much as criminal ones." },
      why: "The presumption against retrospective effect: a statute is read as applying only to events after it comes into force, unless it clearly provides otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-17", o: "a1d", type: "mc", marks: 1, diff: 2,
      stem: "A new statute makes it an offence to sell a listed chemical without saying anything about the seller's state of mind. Which presumption may lead a court to require proof of fault?",
      options: ["Against altering the common law", "Against binding the Crown", "Against liability without fault"],
      answer: 2,
      wrong: { 0: "This presumption protects existing common law rules; it is not the one about a guilty mind.", 1: "This presumption is about whether the state is bound, not about the accused's fault." },
      why: "Judges presume Parliament does not intend criminal liability without fault (mens rea), as in Sweet v Parsley (1969), unless the statute says so expressly or by necessary implication.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-18", o: "a1d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a presumption judges apply when reading a statute?",
      options: ["That it binds the Crown", "That it is not retrospective", "That it leaves the common law unchanged"],
      answer: 0,
      wrong: { 1: "Judges do presume a statute does not act retrospectively.", 2: "Judges do presume a statute does not alter the common law beyond what its words require." },
      why: "The presumption runs the other way: a statute is presumed not to bind the Crown unless it says so or necessarily implies it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-19", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "A statute passed in 2026 imposes a new levy on imported machinery. Hestia Imports receives a demand for the levy on machinery it imported in 2024. The statute does not say whether it covers earlier imports.\nHow is a court likely to read it?",
      options: [
        "As void, since Parliament may never pass a retrospective statute",
        "As covering the 2024 imports, since the levy is now law",
        "As not covering them: statutes are presumed not retrospective",
        "As covering them only if Hestia was at fault"
      ],
      answer: 2,
      wrong: { 0: "A presumption is not a ban: clear words can make a statute retrospective.", 1: "Being in force now does not reach back to past events without clear words.", 3: "Fault matters to the presumption about criminal liability, not to whether a levy reaches back." },
      why: "Without clear words, a statute is presumed to apply only to events after it comes into force, so the 2024 imports fall outside the levy.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-20", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about how judges read statutes true or false?",
      rows: [
        "A presumption gives way where the statute's words clearly show a different intention",
        "Judges presume that Parliament intends to change the common law as far as possible",
        "Judges presume that a statute does not bind the Crown unless it says so or necessarily implies it",
        "Judges presume that a statute may take a person's property without compensation"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Presumptions guide the reading of unclear words and yield to clear ones. Judges presume a statute does not alter the common law, does not bind the Crown and does not take property without compensation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-21", o: "a1d", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. The presumption against criminal liability without fault may lead a court to require a guilty mind for an offence the statute describes without one.\n2. Presumptions bind Parliament, so no statute can create an offence of strict liability.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: Parliament can rebut any presumption by clear words.", 2: "Statement 2 is wrong, as strict liability offences exist where a statute clearly creates them.", 3: "Statement 1 is right: silence on fault leads the court to read a fault element in." },
      why: "Presumptions are rules of reading, not limits on Parliament. A statute silent on fault is read as needing it, but clear words or necessary implication can create strict liability.",
      rev: ['solve', 'fact']
    },

    // a1e: Sharia law
    {
      id: "a1e-01", o: "a1e", type: "mc", marks: 1, diff: 1,
      stem: "The practice and sayings of the Prophet Muhammad, a primary source of Sharia, are known as the ________.\nWhich word correctly completes this sentence?",
      options: ["ijma", "qiyas", "Sunnah"],
      answer: 2,
      wrong: { 0: "Ijma is the consensus of scholars, a secondary source.", 1: "Qiyas is reasoning by analogy, a secondary source." },
      why: "The Sunnah, known through reports called hadith, is the second primary source of Sharia after the Qur'an.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-02", o: "a1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a secondary source of Sharia?",
      options: ["The Qur'an", "Qiyas", "The Sunnah"],
      answer: 1,
      wrong: { 0: "The Qur'an is the first primary source.", 2: "The Sunnah is the second primary source." },
      why: "The primary sources are the Qur'an and the Sunnah. Ijma (consensus) and qiyas (analogy) are secondary sources that work from them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-03", o: "a1e", type: "mc", marks: 1, diff: 1,
      stem: "What does ijma mean in Sharia?",
      options: ["Reasoning by analogy from a ruling in the Qur'an or Sunnah", "The recorded sayings and practice of the Prophet", "The agreement of qualified jurists on a point of law"],
      answer: 2,
      wrong: { 0: "Reasoning by analogy is qiyas, another secondary source.", 1: "The Prophet's sayings and practice are the Sunnah, a primary source." },
      why: "Ijma is the consensus of qualified jurists on a legal question; it is a secondary source, ranking after the Qur'an and Sunnah.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-04", o: "a1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following sources of Sharia rests on human reasoning rather than on revelation?",
      options: ["The Qur'an", "The Sunnah", "Ijma"],
      answer: 2,
      wrong: { 0: "The Qur'an is held to be the revealed word of God, the first primary source.", 1: "The Sunnah, the Prophet's sayings and practice, is treated as inspired guidance and a primary source." },
      why: "The Qur'an and the Sunnah are the revealed, primary sources; ijma, the consensus of qualified jurists, and qiyas are secondary sources worked out by human reasoning from them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-05", o: "a1e", type: "mc", marks: 1, diff: 2,
      stem: "Extending a rule in the Qur'an to a new situation that shares its cause is called ________.\nWhich word correctly completes this sentence?",
      options: ["fatwa", "qiyas", "ijma"],
      answer: 1,
      wrong: { 0: "A fatwa is a scholar's opinion on a point of Sharia, not the method of analogy.", 2: "Ijma is scholarly consensus, not analogy." },
      why: "Qiyas is reasoning by analogy: where a new case shares the cause of an existing rule, the same rule applies to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-06", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Scholars are asked whether a new drug that intoxicates is forbidden, although the Qur'an mentions only wine. They conclude that it is, because it has the same intoxicating effect. Which source of Sharia are they using?",
      options: ["Ijma", "Riba", "The Sunnah", "Qiyas"],
      answer: 3,
      wrong: { 0: "Ijma is consensus; here the scholars reason from the cause of an existing rule.", 1: "Riba is interest, which Sharia forbids; it is not a source of law.", 2: "The scholars are reasoning from the Qur'an's rule, not citing the Prophet's practice." },
      why: "Applying the ban on wine to another substance with the same effect is qiyas, reasoning by analogy from the cause of an existing rule.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-07", o: "a1e", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the source of Sharia it describes.",
      rows: [
        "The holy book of Islam",
        "Consensus of qualified jurists",
        "Reasoning from an existing rule to a like case",
        "The practice and sayings of the Prophet"
      ],
      cols: ["Qur'an", "Sunnah", "Ijma", "Qiyas"],
      answer: [0, 2, 3, 1],
      why: "The Qur'an and Sunnah are the primary sources; ijma (consensus) and qiyas (analogy) are the secondary sources built on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-08", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about Sharia true or false?",
      rows: [
        "Sharia covers commercial dealings as well as worship",
        "Every Muslim-majority country applies Sharia in the same way",
        "Hanafi and Maliki are schools of Islamic law",
        "Qiyas ranks above the Qur'an as a source of law"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Sharia guides all of life, including trade. States and schools differ in how far and how they apply it. Hanafi and Maliki are two of the four Sunni schools. The Qur'an is the highest source; qiyas is secondary.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-09", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) In many countries, Sharia applies to family and inheritance matters while other areas follow civil or common law.\n(2) Sharia is applied only in countries that have no written laws.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: countries that apply Sharia also have written laws and codes.", 3: "Statement 1 is correct: many states combine Sharia in personal matters with other systems." },
      why: "Many states apply Sharia to personal status, such as marriage and inheritance, alongside codes or common law in other areas.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-10", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes fiqh?",
      options: [
        "The holy text believed to be the word of God",
        "Jurists' human understanding of Sharia",
        "A ban on interest in financial dealings",
        "A court that hears only family disputes"
      ],
      answer: 1,
      wrong: { 0: "That is the Qur'an.", 2: "That is the ban on riba.", 3: "Fiqh is a body of jurisprudence, not a court." },
      why: "Fiqh is Islamic jurisprudence: the detailed rules scholars derive from the sources of Sharia, which is why schools of law can differ on detail.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-11", o: "a1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following transactions does Sharia forbid?",
      options: ["A sale at a disclosed mark-up", "A partnership sharing profit and loss", "A loan that charges interest"],
      answer: 2,
      wrong: { 0: "A sale at a disclosed mark-up is a permitted way to finance a purchase.", 1: "Sharing profit and loss is the basis of permitted Islamic partnerships." },
      why: "Sharia forbids riba, interest charged on a loan. Islamic finance uses sales and profit-sharing instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-12", o: "a1e", type: "mr", marks: 2, diff: 2,
      stem: "Hadiza runs a trading firm in a state where contracts must comply with Sharia. Which TWO features should her contracts avoid?",
      options: [
        "Excessive uncertainty about what is being sold",
        "Interest charged on late payment",
        "A price agreed and stated at the outset",
        "Goods that the seller owns at the time of sale",
        "Delivery terms set out clearly"
      ],
      answer: [0, 1],
      wrong: { 2: "A clear, agreed price removes uncertainty, which Sharia favours.", 3: "Selling goods one owns is the normal, permitted position.", 4: "Clear delivery terms reduce uncertainty." },
      why: "Sharia forbids riba (interest) and gharar (excessive uncertainty), so contracts should state clearly what is sold, the price and the terms, with no interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-13", o: "a1e", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT one of the five categories into which Sharia sorts human acts?",
      options: ["Customary", "Recommended", "Forbidden", "Disliked"],
      answer: 0,
      wrong: { 1: "Recommended acts are one of the five categories.", 2: "Forbidden (haram) acts are one of the five categories.", 3: "Disliked acts are one of the five categories." },
      why: "Sharia sorts acts as obligatory, recommended, permitted, disliked or forbidden. Custom may be taken into account by jurists, but it is not one of these categories.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-14", o: "a1e", type: "mc", marks: 1, diff: 2,
      stem: "Where the Qur'an and Sunnah give no clear answer, a qualified jurist may use independent reasoning, known as ________.\nWhich word correctly completes this sentence?",
      options: ["ijtihad", "riba", "hadith"],
      answer: 0,
      wrong: { 1: "Riba is interest, which Sharia forbids.", 2: "A hadith is a report of the Prophet's words or deeds." },
      why: "Ijtihad is the effort of a qualified jurist to reach a ruling by reasoning within the framework of the sources.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-15", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a school of Islamic law?",
      rows: ["Shafi'i", "Hanbali", "Mudaraba", "Ja'fari"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Shafi'i and Hanbali are two of the four Sunni schools, and Ja'fari is the main Shia school. A mudaraba is an Islamic finance contract in which one party provides capital and the other manages it.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "a1c-16", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about criminal and civil law true or false?",
      rows: [
        "In a civil case the state prosecutes the defendant",
        "The standard of proof in a civil case is beyond reasonable doubt",
        "The main aim of a criminal case is to compensate the victim",
        "The person who brings a criminal case is called the claimant"
      ],
      cols: ["True","False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. A civil case is brought by the claimant and decided on the balance of probabilities, and usually ends in compensation. A criminal case is brought by the state's prosecution, proved beyond reasonable doubt, and aims to punish.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-22", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Mireille Fontaine, a lawyer trained in a civil law country, advises a client whose dispute will be heard by a lower court in a common law country. No statute covers the point. Five years ago a higher court in that country decided a case on materially the same facts. Which statement best describes the effect of the earlier decision on the lower court?",
      options: [
        "It binds the lower court through its obiter dicta",
        "It may guide the lower court, but cannot bind it",
        "It binds the lower court only once a statute adopts it",
        "It binds the lower court through its ratio decidendi"
      ],
      answer: 3,
      wrong: { 0: "Obiter dicta are remarks by the way; they persuade but never bind.", 1: "That describes earlier decisions in a civil law system, not precedent under stare decisis.", 2: "Case law binds by itself in a common law system; no statute is needed." },
      why: "Under stare decisis a lower court must follow the ratio decidendi of a higher court's earlier decision on materially the same facts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-16", o: "a1e", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the sources of Sharia law true or false?",
      rows: [
        "The Qur'an is the first source of Sharia law",
        "The Sunnah is drawn from the reported practice and sayings of the Prophet",
        "Qiyas extends an existing rule to a new case by analogy",
        "Ijma is the consensus of qualified scholars"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: the Qur'an comes first and the Sunnah second; ijma (scholars' consensus) and qiyas (reasoning by analogy) follow.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a1-01", area: "a", o: ["a1c", "a1d"],
      scenario: "Rufus, a lorry driver for Tamsin Freight Ltd, falls asleep at the wheel and crashes into a shop, injuring the owner, Ines. The state prosecutes Rufus for dangerous driving. Ines also starts a case against Rufus and Tamsin Freight Ltd to recover her lost earnings and repair costs. The country has a common law system. Ines's lawyer points to an earlier appeal court decision on facts like hers. In that decision one judge also said, in passing, how he would have decided had the driver been self-employed.",
      items: [
        {
          id: "mtq-a1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements true or false?",
          rows: [
            "The case against Rufus for dangerous driving must be proved beyond reasonable doubt",
            "Ines must prove her claim beyond reasonable doubt",
            "If Rufus is convicted and fined, the fine is paid to Ines",
            "Ines is the claimant in her own case"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1, 0],
          why: "The prosecution must prove guilt beyond reasonable doubt. Ines's civil claim needs only the balance of probabilities. A fine is paid to the state. As the person bringing the civil claim, Ines is the claimant.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-2", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO statements about the earlier appeal court decision are correct?",
          options: [
            "Its ratio binds the trial court if the material facts are the same",
            "The judge's remark about a self-employed driver binds the trial court",
            "The trial court may distinguish it if a material fact differs",
            "The trial court may ignore it because it involved different parties",
            "It binds only if it was decided within the last ten years"
          ],
          answer: [0, 2],
          wrong: { 1: "That remark was not needed for the decision, so it is obiter dicta and only persuasive.", 3: "A precedent binds later cases on the same point whoever the parties are.", 4: "A precedent does not expire with age." },
          why: "A higher court's ratio binds lower courts in cases with the same material facts, unless the case can be distinguished. Remarks made in passing are obiter and persuade only.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-3", type: "mc", marks: 1, diff: 1,
          stem: "Which remedy is Ines most likely to seek in her own case?",
          options: ["Damages", "A prison sentence", "A fine"],
          answer: 0,
          wrong: { 1: "Prison is a criminal punishment, not a civil remedy.", 2: "A fine is a criminal sanction paid to the state." },
          why: "Ines wants compensation for her lost earnings and repair costs, which a civil court gives as damages.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-4", type: "mc", marks: 1, diff: 1,
          stem: "Ines's case for her lost earnings is best described as a case in:",
          options: ["criminal law", "civil law", "constitutional law"],
          answer: 1,
          wrong: { 0: "The prosecution of Rufus is the criminal case; Ines's claim for compensation is separate.", 2: "Constitutional law concerns the powers of the state, not a private claim for loss." },
          why: "A claim by a person who has suffered loss against the one who caused it is a civil matter, here the tort of negligence.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
