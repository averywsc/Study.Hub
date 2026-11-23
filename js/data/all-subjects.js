/* ==========================================================================
   Study.Hub Complete Official NZQA NCEA Subjects Catalogue (All 66 Subjects)
   Covers every official NCEA subject across The New Zealand Curriculum,
   Te Marautanga o Aotearoa, and Co-Requisite Literacy & Numeracy.
   ========================================================================== */

(function () {
  "use strict";

  function nzqaSubjUrl(slug) {
    return "https://www.nzqa.govt.nz/ncea/subjects/" + slug + "/levels/";
  }

  function makeSubject(id, name, code, group, accentClass, layoutType, levels, nzqaSlug, summary, legacyPage) {
    return {
      id,
      name,
      code,
      group,
      accentClass,
      layoutType,
      levels,
      nzqaSubjectUrl: nzqaSlug ? nzqaSubjUrl(nzqaSlug) : "https://www.nzqa.govt.nz/ncea/subjects/",
      page: legacyPage || ("subject.html?id=" + encodeURIComponent(id)),
      isCoreEight: !!legacyPage,
      summary
    };
  }

  const ALL_NCEA_SUBJECTS = [
    // --- Core / English & Literacy ---
    makeSubject("english", "English", "ENGL", "English & Literacy", "border-lit", "essay", ["L1", "L2", "L3", "Scholarship"], "english", "Studied written and visual text analysis, unfamiliar text close reading, crafted writing, and critical literary response.", "english.html"),
    makeSubject("eap", "English for Academic Purposes", "EAP", "English & Literacy", "border-lit", "essay", ["L2", "L3"], "english-language", "Academic reading, writing, and research communication standards preparing learners for tertiary study."),
    makeSubject("esol", "English Language (ESOL)", "ESOL", "English & Literacy", "border-lit", "essay", ["L1", "L2", "L3"], "english-language", "English language reading, writing, listening, and speaking unit standards for English language learners."),
    makeSubject("literacy-numeracy", "Literacy & Numeracy Co-Requisite", "CAA", "English & Literacy", "border-lit", "humanities", ["L1"], "litnum", "Mandatory 20-credit NCEA Co-requisite covering Reading (US32403), Writing (US32405), and Numeracy (US32406) digital assessments."),

    // --- Mathematics & Statistics ---
    makeSubject("math", "Mathematics and Statistics", "MATH", "Mathematics & Statistics", "border-math", "stem", ["L1", "L2", "L3", "Scholarship"], "mathematics", "Algebra, calculus, probability, statistical inference, and mathematical reasoning across Levels 1 to 3 and Scholarship Calculus/Statistics.", "math.html"),
    makeSubject("calculus", "Calculus", "CALC", "Mathematics & Statistics", "border-math", "stem", ["L3", "Scholarship"], "mathematics", "Level 3 and NZ Scholarship Calculus: complex numbers, conic sections, differentiation, integration, and differential equations."),
    makeSubject("statistics", "Statistics", "STAT", "Mathematics & Statistics", "border-math", "stem", ["L2", "L3", "Scholarship"], "mathematics", "Probability concepts, probability distributions, bivariate and time-series analysis, formal inference, and statistical experiments."),

    // --- Sciences ---
    makeSubject("biology", "Biology", "BIOL", "Sciences", "border-bio", "science", ["L1", "L2", "L3", "Scholarship"], "biology", "Genetics, gene expression, cellular processes, speciation, plant and animal responses, and human evolution.", "biology.html"),
    makeSubject("chemistry", "Chemistry", "CHEM", "Sciences", "border-chem", "science", ["L1", "L2", "L3", "Scholarship"], "chemistry", "Bonding and structure, organic chemistry, chemical reactivity, thermochemistry, spectroscopy, and aqueous equilibrium.", "chemistry.html"),
    makeSubject("physics", "Physics", "PHYS", "Sciences", "border-physics", "stem", ["L1", "L2", "L3", "Scholarship"], "physics", "Mechanics, waves, electricity and electromagnetism, rotational motion, SHM, and modern physics.", "physics.html"),
    makeSubject("science", "Science", "SCI", "Sciences", "border-bio", "science", ["L1", "L2", "L3"], "science", "Integrated general science standards including Level 1 Chemistry & Biology, Physics Earth & Space Science, and multi-discipline senior science."),
    makeSubject("earth-space-science", "Earth and Space Science", "ESS", "Sciences", "border-physics", "science", ["L1", "L2", "L3", "Scholarship"], "earth-and-space-science", "Extreme Earth events, geological dating, stars and planetary systems, ocean processes, and atmospheric systems."),
    makeSubject("ag-hort", "Agricultural and Horticultural Science", "AGRI", "Sciences", "border-bio", "science", ["L1", "L2", "L3", "Scholarship"], "agricultural-and-horticultural-science", "Primary production systems, soil and plant management, livestock reproduction, environmental sustainability, and market profitability."),
    makeSubject("agribusiness", "Agribusiness", "AGBU", "Sciences", "border-bio", "economics", ["L2", "L3"], "agricultural-and-horticultural-science", "Agribusiness innovation, value chains, capital expenditure, future-proofing, and strategic primary-sector decision making."),

    // --- Social Sciences & Commerce ---
    makeSubject("history", "History", "HIST", "Social Sciences & Commerce", "border-history", "humanities", ["L1", "L2", "L3", "Scholarship"], "history", "Historical source analysis, causes and consequences, historical perspectives, and Aotearoa New Zealand contexts.", "history.html"),
    makeSubject("geography", "Geography", "GEOG", "Social Sciences & Commerce", "border-geo", "humanities", ["L1", "L2", "L3", "Scholarship"], "geography", "Natural environments, interacting processes, cultural processes, differences in development, and spatial analysis.", "geography.html"),
    makeSubject("economics", "Economics", "ECON", "Social Sciences & Commerce", "border-econ", "economics", ["L1", "L2", "L3", "Scholarship"], "economics", "Inflation, international trade, economic growth, market efficiency, market failure, and macroeconomic policy.", "economics.html"),
    makeSubject("accounting", "Accounting", "ACCT", "Social Sciences & Commerce", "border-econ", "economics", ["L1", "L2", "L3", "Scholarship"], "accounting", "Accounting subsystems, company financial statements, partnerships, management accounting decision-making, and annual report interpretation."),
    makeSubject("business-studies", "Business Studies", "BUSI", "Social Sciences & Commerce", "border-econ", "economics", ["L1", "L2", "L3"], "business-studies", "Internal business operations, market research, human resources, marketing planning, and exporting strategies."),
    makeSubject("commerce", "Commerce", "COMM", "Social Sciences & Commerce", "border-econ", "economics", ["L1"], "commerce", "Level 1 Commerce covering financial decision-making, price determination, interdependent financial relationships, and financial viability."),
    makeSubject("classical-studies", "Classical Studies", "CLAS", "Social Sciences & Commerce", "border-history", "essay", ["L2", "L3", "Scholarship"], "classical-studies", "Ancient Greek and Roman literature, art and architecture, ideology, historical figures, and lasting classical influence."),
    makeSubject("media-studies", "Media Studies", "MEDI", "Social Sciences & Commerce", "border-lit", "essay", ["L1", "L2", "L3", "Scholarship"], "media-studies", "Genre analysis, media representation, narrative conventions, media industry ownership, and original media production."),
    makeSubject("psychology", "Psychology", "PSYC", "Social Sciences & Commerce", "border-chem", "science", ["L1", "L2", "L3"], "psychology", "Psychological approaches, historical debates, research design and ethics, applied psychology, and contemporary practice issues."),
    makeSubject("social-studies", "Social Studies", "SOST", "Social Sciences & Commerce", "border-history", "humanities", ["L1", "L2", "L3"], "social-studies", "Social inquiry, social justice, rights and responsibilities, ideological conflict, and social action in Aotearoa New Zealand."),
    makeSubject("legal-studies", "Legal Studies", "LEGL", "Social Sciences & Commerce", "border-history", "humanities", ["L2", "L3"], "legal-studies", "New Zealand legal systems, law making, justice concepts, litigation and dispute resolution, and contemporary legal issues."),
    makeSubject("religious-studies", "Religious Studies", "RELS", "Social Sciences & Commerce", "border-history", "essay", ["L1", "L2", "L3", "Scholarship"], "religious-studies", "Sacred texts, religious traditions, ethical principles, worldviews, and contemporary religious responses in Aotearoa and globally."),
    makeSubject("education-sustainability", "Education for Sustainability", "EFS", "Social Sciences & Commerce", "border-geo", "humanities", ["L2", "L3"], "education-for-sustainability", "Biophysical, social, economic, and cultural dimensions of sustainability and personal/community sustainability actions."),
    makeSubject("pacific-studies", "Pacific Studies", "PACI", "Social Sciences & Commerce", "border-geo", "humanities", ["L2", "L3"], "pacific-studies", "Pacific societies, leadership, migration, cultural identity, and contemporary Pacific issues in Aotearoa and Oceania."),
    makeSubject("sociology", "Sociology", "SOCI", "Social Sciences & Commerce", "border-history", "humanities", ["L2", "L3"], "social-studies", "Social structures, stratification, cultural norms, social change, and sociological research perspectives."),
    makeSubject("philosophy", "Philosophy", "PHIL", "Social Sciences & Commerce", "border-history", "essay", ["L1", "L2", "L3"], "religious-studies", "Critical thinking, ethics, epistemology, logic, and examining major philosophical traditions and contemporary dilemmas."),

    // --- Technology ---
    makeSubject("digital-technologies", "Digital Technologies", "DTEC", "Technology", "border-physics", "stem", ["L1", "L2", "L3", "Scholarship"], "digital-technologies", "Programming, computer science concepts (algorithms, complexity, encryption, formal languages), human-computer interaction, and digital media."),
    makeSubject("dvc", "Design and Visual Communication", "DVC", "Technology", "border-physics", "humanities", ["L1", "L2", "L3", "Scholarship"], "design-and-visual-communication", "Spatial and product design, visual communication techniques, design heritage, presentation graphics, and iterative design development."),
    makeSubject("technology", "Technology (Design, Textiles & Processing)", "TECH", "Technology", "border-chem", "humanities", ["L1", "L2", "L3", "Scholarship"], "technology", "Technological practice, prototyping, materials and processing technology, product design, textiles, and food technology."),
    makeSubject("materials-processing", "Materials and Processing Technology", "MPT", "Technology", "border-chem", "humanities", ["L1"], "materials-and-processing-technology", "Level 1 Materials and Processing Technology covering purposeful outcomes, sustainable material choices, and construction processes."),

    // --- The Arts ---
    makeSubject("visual-arts", "Visual Arts (Design, Painting, Photography, Printmaking & Sculpture)", "ART", "The Arts", "border-lit", "humanities", ["L1", "L2", "L3", "Scholarship"], "visual-arts", "Established art-making conventions, drawing inquiry, iterative idea development, and systematic external folio boards across five visual art fields."),
    makeSubject("art-history", "Art History", "ARTH", "The Arts", "border-lit", "essay", ["L2", "L3", "Scholarship"], "art-history", "Visual analysis of artworks, historical and cultural context, artistic movements, and New Zealand art traditions."),
    makeSubject("drama", "Drama", "DRAM", "The Arts", "border-lit", "essay", ["L1", "L2", "L3", "Scholarship"], "drama", "Drama techniques, devising original theatre, scripted performance, theatre forms and periods, and live performance evaluation."),
    makeSubject("music", "Music", "MUSI", "The Arts", "border-chem", "humanities", ["L1", "L2", "L3", "Scholarship"], "music", "Solo and group performance, original composition, score reading and harmonic conventions, music technology, and NZ music research."),
    makeSubject("dance", "Dance", "DANC", "The Arts", "border-lit", "humanities", ["L1", "L2", "L3", "Scholarship"], "dance", "Choreography, dance performance across genres, repertoire analysis, dance perspectives, and live dance evaluation."),
    makeSubject("performing-arts-tech", "Performing Arts Technology", "PAT", "The Arts", "border-chem", "humanities", ["L1", "L2", "L3"], "performing-arts-technology", "Stage lighting, live sound engineering, stagecraft, set and costume design, and event production unit standards."),

    // --- Health & Physical Education ---
    makeSubject("health", "Health", "HLTH", "Health & Physical Education", "border-bio", "humanities", ["L1", "L2", "L3", "Scholarship"], "health", "Hauora models, determinants of health, ethical health dilemmas, health promotion, and analysing New Zealand and international health issues."),
    makeSubject("physical-education", "Physical Education", "PED", "Health & Physical Education", "border-bio", "science", ["L1", "L2", "L3", "Scholarship"], "physical-education", "Biophysical principles (anatomy, biomechanics, skill learning, exercise physiology), socio-cultural sport issues, leadership, and applied performance."),
    makeSubject("home-economics", "Home Economics", "HMEC", "Health & Physical Education", "border-geo", "humanities", ["L1", "L2", "L3"], "home-economics", "Food and nutrition, determinants of food choices, sustainable food practices, health promotion, and food advertising analysis."),
    makeSubject("outdoor-education", "Outdoor Education", "OED", "Health & Physical Education", "border-geo", "humanities", ["L1", "L2", "L3"], "physical-education", "Outdoor risk management, leadership, environmental care, kayaking, tramping, and practical outdoor recreation standards."),

    // --- Learning Languages ---
    makeSubject("chinese", "Chinese (Mandarin)", "CHIN", "Learning Languages", "border-econ", "essay", ["L1", "L2", "L3", "Scholarship"], "chinese", "Listening, reading, spoken interaction, and written communication in Mandarin Chinese across everyday and societal contexts."),
    makeSubject("french", "French", "FREN", "Learning Languages", "border-physics", "essay", ["L1", "L2", "L3", "Scholarship"], "french", "French comprehension, spoken interaction, presentation, and writing across cultural and global contexts."),
    makeSubject("german", "German", "GERM", "Learning Languages", "border-history", "essay", ["L1", "L2", "L3", "Scholarship"], "german", "German listening, reading, spoken interaction, and writing skills from Level 1 to Scholarship."),
    makeSubject("japanese", "Japanese", "JAPA", "Learning Languages", "border-lit", "essay", ["L1", "L2", "L3", "Scholarship"], "japanese", "Japanese listening, reading (hiragana, katakana, kanji), spoken interaction, and written communication."),
    makeSubject("korean", "Korean", "KORE", "Learning Languages", "border-physics", "essay", ["L1", "L2", "L3"], "korean", "Korean language listening, reading, spoken interaction, and writing using Hangul."),
    makeSubject("spanish", "Spanish", "SPAN", "Learning Languages", "border-econ", "essay", ["L1", "L2", "L3", "Scholarship"], "spanish", "Spanish listening, reading, spoken interaction, and writing across Hispanic cultures and contexts."),
    makeSubject("latin", "Latin", "LATI", "Learning Languages", "border-history", "essay", ["L1", "L2", "L3", "Scholarship"], "latin", "Translation and literary analysis of authentic Roman prose and verse, grammar, and classical linguistic heritage."),
    makeSubject("samoan", "Gagana Sāmoa (Samoan)", "SAMO", "Learning Languages", "border-geo", "essay", ["L1", "L2", "L3", "Scholarship"], "samoan", "Gagana Sāmoa listening, reading, spoken communication, writing, and Fa'a Sāmoa cultural understanding."),
    makeSubject("tongan", "Lea Faka-Tonga", "TONG", "Learning Languages", "border-geo", "essay", ["L1", "L2", "L3"], "lea-faka-tonga", "Lea Faka-Tonga listening, reading, spoken interaction, writing, and Tongan cultural contexts."),
    makeSubject("cook-islands-maori", "Cook Islands Māori (Te Reo Māori Kūki 'Āirani)", "CIMA", "Learning Languages", "border-geo", "essay", ["L1", "L2", "L3"], "cook-islands-maori", "Cook Islands Māori spoken, listening, reading, and written communication grounded in Kūki 'Āirani culture."),
    makeSubject("tokelau", "Gagana Tokelau", "TOKE", "Learning Languages", "border-geo", "essay", ["L1", "L2", "L3"], "gagana-tokelau", "Gagana Tokelau language communication and cultural contexts across NCEA Levels 1 to 3."),
    makeSubject("niue", "Vagahau Niue", "NIUE", "Learning Languages", "border-geo", "essay", ["L1", "L2", "L3"], "vagahau-niue", "Vagahau Niue spoken and written language proficiency grounded in Niuean heritage."),
    makeSubject("nzsl", "New Zealand Sign Language (NZSL)", "NZSL", "Learning Languages", "border-physics", "humanities", ["L1", "L2", "L3"], "new-zealand-sign-language", "Visual-gestural reception, interactive signing, presentation, and Deaf culture in Aotearoa New Zealand."),

    // --- Te Marautanga o Aotearoa & Ngā Kaupapa Māori ---
    makeSubject("te-reo-maori", "Te Reo Māori", "MAOR", "Te Marautanga o Aotearoa & Māori", "border-bio", "essay", ["L1", "L2", "L3", "Scholarship"], "te-reo-maori", "Whakarongo, kōrero, pānui, tuhituhi, and tikanga Māori across NCEA Levels 1 to 3 and NZ Scholarship."),
    makeSubject("te-reo-rangatira", "Te Reo Rangatira", "TRRA", "Te Marautanga o Aotearoa & Māori", "border-bio", "essay", ["L1", "L2", "L3", "Scholarship"], "te-reo-rangatira", "Advanced Māori-medium literary, rhetorical, and linguistic mastery across whaikōrero, mōteatea, and critical writing."),
    makeSubject("te-ao-haka", "Te Ao Haka", "TAHK", "Te Marautanga o Aotearoa & Māori", "border-bio", "humanities", ["L1", "L2", "L3"], "te-ao-haka", "Culturally responsive Māori performing arts combining tikanga, haka, waiata, poi, and performance analysis."),
    makeSubject("maori-performing-arts", "Māori Performing Arts (Field Māori)", "MPA", "Te Marautanga o Aotearoa & Māori", "border-bio", "humanities", ["L1", "L2", "L3"], "maori-performing-arts", "Māori Performing Arts unit standards covering waiata ā-ringa, haka, poi, mōteatea, and whakaeke."),
    makeSubject("pangarau", "Pāngarau", "PANG", "Te Marautanga o Aotearoa & Māori", "border-math", "stem", ["L1", "L2", "L3"], "pangarau", "Māori-medium mathematics and statistics across Te Marautanga o Aotearoa (including Level 1 Pāngarau and Te Reo Pāngarau co-requisite)."),
    makeSubject("putaiao", "Pūtaiao", "PUTA", "Te Marautanga o Aotearoa & Māori", "border-bio", "science", ["L1", "L2", "L3"], "putaiao", "Māori-medium sciences integrating mātauranga Māori and scientific inquiry across biological, chemical, and physical worlds."),
    makeSubject("tikanga-a-iwi", "Tikanga ā-Iwi", "TIKA", "Te Marautanga o Aotearoa & Māori", "border-history", "humanities", ["L1", "L2", "L3"], "tikanga-a-iwi", "Māori-medium social sciences exploring identity, whakapapa, governance, Treaty contexts, and social change."),
    makeSubject("hauora", "Hauora", "HAUO", "Te Marautanga o Aotearoa & Māori", "border-bio", "humanities", ["L1", "L2", "L3"], "hauora", "Māori-medium holistic wellbeing covering taha tinana, taha hinengaro, taha whānau, and taha wairua."),
    makeSubject("hangarau", "Hangarau", "HANG", "Te Marautanga o Aotearoa & Māori", "border-chem", "humanities", ["L1", "L2", "L3"], "hangarau", "Māori-medium technology and design grounded in kaitiakitanga and innovative technological practice."),
    makeSubject("toi-ataata", "Toi Ataata & Toi Puoro", "TOIA", "Te Marautanga o Aotearoa & Māori", "border-lit", "humanities", ["L1", "L2", "L3"], "nga-toi", "Māori-medium visual arts (Toi Ataata), music (Toi Puoro), and performing arts (Ngā Mahi a te Rēhia).")
  ];

  // Additional verified official NZQA core standards across the expanded subjects
  const EXTRA_STANDARDS = [
    {
      code: "AS91176",
      title: "Prepare financial information for an entity that operates accounting subsystems",
      level: "L2",
      subject: "accounting",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "Current",
      status: "current",
      topics: ["Balance Day Adjustments", "Income Statement", "Statement of Financial Position", "Cash Flow Statement"],
      overview: "Core Level 2 Accounting external assessing preparation of general purpose financial statements incorporating balance day adjustments (accruals, prepayments, depreciation, doubtful debts).",
      whatAssessmentInvolves: "External written exam (5 credits) requiring accurate Income Statement, Balance Sheet, and Cash Flow Statement layouts.",
      objectives: ["Apply balance day adjustments accurately using accrual accounting.", "Classify revenue, expenses, assets, liabilities, and equity properly."],
      requiredKnowledge: ["Accounting equation (Assets = Liabilities + Equity)", "Double-entry debits and credits"],
      formulas: [{ name: "Accounting Equation", expr: "Assets = Liabilities + Equity", note: "Must always balance in the Statement of Financial Position" }],
      terminology: [{ term: "Accrual Basis", def: "Recognising income when earned and expenses when incurred, regardless of when cash changes hands." }],
      learnSections: [{ id: "acc-l2-bda", title: "Mastering Balance Day Adjustments", summary: "Getting accrued/prepaid items and depreciation right every time.", content: "For every balance day adjustment, check BOTH statements it touches: for example, accrued wages increase the Wages expense in the Income Statement AND create a Current Liability (Accrued Expenses) in the Balance Sheet.", keyPoints: ["Always check whether GST applies to an adjustment (GST never applies to depreciation, wages, or interest)."] }],
      workedExamples: [],
      commonMistakes: ["Putting Accrued Expenses under Current Assets instead of Current Liabilities."],
      ameCriteria: { achieved: "Prepare financial statements with core classifications.", merit: "Process balance day adjustments accurately across statements.", excellence: "Handle complex multi-step adjustments (such as asset disposal or GST-inclusive prepayments) cleanly." },
      examTips: ["Check that Total Assets equals Total Equity + Liabilities before moving to the next question."],
      nzqaYears: []
    },
    {
      code: "AS91406",
      title: "Demonstrate understanding of company financial statement preparation",
      level: "L3",
      subject: "accounting",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "Current",
      status: "current",
      topics: ["Company Equity & Share Issues", "Dividends & Tax", "Statement of Cash Flows", "Notes to Financial Statements"],
      overview: "Level 3 Accounting external covering New Zealand reporting entity company financial statements, share issues, dividends, income tax, and property, plant and equipment notes.",
      whatAssessmentInvolves: "External examination (5 credits) applying NZ IFRS reporting rules to company accounts.",
      objectives: ["Prepare company Income Statements, Balance Sheets, Cash Flow Statements, and PPE notes."],
      requiredKnowledge: ["Level 2 AS91176 Accounting"],
      formulas: [],
      terminology: [{ term: "Retained Earnings", def: "Accumulated company net profits kept in the business after paying dividends to shareholders." }],
      learnSections: [{ id: "acc-l3-comp", title: "Company Equity and Cash Flows", summary: "Tracking share issues, dividends, and operating cash inflows.", content: "Distinguish operating, investing (buying/selling PPE), and financing (share issues, loans, dividends paid) cash flows cleanly. Reconstruct ledger accounts (such as Accounts Receivable or Tax Payable) to derive exact cash paid or received.", keyPoints: ["Depreciation is a non-cash expense and never appears inside a Statement of Cash Flows."] }],
      workedExamples: [],
      commonMistakes: ["Including depreciation or revaluation gains as cash items in the Cash Flow Statement."],
      ameCriteria: { achieved: "Prepare basic company financial statements.", merit: "Apply company adjustments and notes accurately.", excellence: "Reconstruct complex cash flow figures and comprehensive notes with high accuracy." },
      examTips: ["Sketch mini T-accounts in the margin to derive Cash Received from Customers and Tax Paid."],
      nzqaYears: []
    },
    {
      code: "AS91898",
      title: "Demonstrate understanding of a computer science concept",
      level: "L2",
      subject: "digital-technologies",
      assessmentType: "External",
      credits: 3,
      assessmentYear: "Current",
      status: "current",
      topics: ["Algorithms & Searching/Sorting", "Data Representation & Compression", "Encryption & Security", "Human-Computer Interaction"],
      overview: "NCEA Level 2 Digital Technologies external report investigating a core Computer Science topic (such as algorithms, compression, encryption, or HCI) using concrete examples.",
      whatAssessmentInvolves: "Externally assessed written report submitted through NZQA examining how a CS concept works, its trade-offs, and real-world applications.",
      objectives: ["Explain how a chosen CS concept operates step-by-step with real examples.", "Compare efficiency, limitations, and trade-offs across alternative approaches."],
      requiredKnowledge: ["CS Field Guide (csfieldguide.org.nz) fundamentals"],
      formulas: [],
      terminology: [{ term: "Time Complexity", def: "How the number of operations an algorithm takes grows as input size n increases (e.g. O(n) linear vs O(log n) binary search)." }],
      learnSections: [{ id: "dtec-l2-cs", title: "Comparing Algorithms & Evaluating Trade-Offs", summary: "Using concrete step counts and real scenarios for Excellence.", content: "Do not just define binary search or Huffman coding in theory. Trace an actual example step by step, compare worst-case step counts against a simpler method (like linear search on 1,000,000 items: up to 1,000,000 steps vs at most 20 steps!), and discuss trade-offs such as the prerequisite cost of keeping data sorted.", keyPoints: ["Use CS Field Guide interactives to generate authentic visual examples for your report."] }],
      workedExamples: [],
      commonMistakes: ["Writing textbook definitions without tracing concrete examples or comparing competing approaches."],
      ameCriteria: { achieved: "Describe the computer science concept and its use.", merit: "Explain how it works with concrete examples and impact.", excellence: "Compare alternatives critically and evaluate trade-offs in real-world applications." },
      examTips: ["Always compare at least two algorithms or techniques side by side using concrete data."],
      nzqaYears: []
    },
    {
      code: "AS91908",
      title: "Demonstrate understanding of complex computer science concepts",
      level: "L3",
      subject: "digital-technologies",
      assessmentType: "External",
      credits: 3,
      assessmentYear: "Current",
      status: "current",
      topics: ["Formal Languages & Regex/FSM", "Complexity & Tractability", "AI / Machine Learning", "Computer Graphics & Network Protocols"],
      overview: "NCEA Level 3 Digital Technologies external examining advanced computer science areas such as tractability (NP-hard problems), formal languages, encryption, or computer vision.",
      whatAssessmentInvolves: "Externally assessed report evaluating complex CS algorithms, tractability limits, or formal models.",
      objectives: ["Explain intractable problems (e.g. Travelling Salesperson) and heuristic approximation trade-offs."],
      requiredKnowledge: ["AS91898 Level 2 CS Concepts"],
      formulas: [],
      terminology: [{ term: "Intractable Problem", def: "A problem whose best known exact algorithm takes exponential or factorial time, making large inputs practically unsolvable." }],
      learnSections: [{ id: "dtec-l3-tract", title: "Tractability, Heuristics, and Formal Models", summary: "Explaining why exponential growth defeats faster hardware.", content: "For an O(n!) problem like brute-force Travelling Salesperson, doubling computer speed adds barely a single extra city. Explain clearly why heuristic algorithms (like nearest-neighbour or greedy methods) trade guaranteed optimality for fast, practical solutions.", keyPoints: ["Quantify growth explicitly: compare n=10 vs n=25 operations."] }],
      workedExamples: [],
      commonMistakes: ["Suggesting faster CPUs will eventually solve exponential/factorial intractable problems."],
      ameCriteria: { achieved: "Describe the complex CS concept accurately.", merit: "Explain mechanisms and limitations with concrete examples.", excellence: "Evaluate theoretical boundaries, heuristics, and real-world engineering trade-offs perceptively." },
      examTips: ["Connect mathematical growth rates directly to practical computing time (seconds vs millennia)."],
      nzqaYears: []
    },
    {
      code: "AS91191",
      title: "Demonstrate understanding of the causes of extreme Earth events in New Zealand",
      level: "L2",
      subject: "earth-space-science",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Plate Tectonics & Subduction", "NZ Earthquakes & Faults", "Volcanism (Taupō / Auckland)", "Tsunami Generation"],
      overview: "NCEA Level 2 Earth and Space Science external examining the tectonic processes along the Pacific-Australian plate boundary that cause New Zealand's earthquakes, volcanoes, and tsunami.",
      whatAssessmentInvolves: "External written exam (4 credits) linking mantle convection, subduction/transform margins, magma chemistry, and seismic wave energy.",
      objectives: ["Explain subduction (Hikurangi) and transform/oblique (Alpine Fault) plate boundary processes in Aotearoa.", "Link magma silica content and gas pressure to effusive (basalt) vs explosive (rhyolite) eruptions."],
      requiredKnowledge: ["Earth's crust, mantle, and tectonic plates"],
      formulas: [],
      terminology: [{ term: "Subduction Zone", def: "Convergent boundary where dense oceanic lithosphere sinks beneath continental crust, driving deep earthquakes and flux-melted volcanism." }],
      learnSections: [{ id: "ess-l2-nz", title: "Linking Plate Boundaries to Aotearoa's Hazards", summary: "Comparing basaltic vs rhyolitic eruptions and subduction earthquakes.", content: "In the North Island, the dense oceanic Pacific Plate subducts beneath the continental Australian Plate, releasing water into the overlying mantle wedge to lower its melting point (flux melting) and feed Taupō Volcanic Zone volcanoes. High-silica rhyolite magma is viscous, trapping gases until pressure builds for violent explosive eruptions, whereas low-silica basalt magma (Auckland Volcanic Field) flows easily for gentler eruptions.", keyPoints: ["Always link plate type (oceanic vs continental) and density to why one plate subducts."] }],
      workedExamples: [],
      commonMistakes: ["Saying the subducting slab itself melts directly to form all magma (flux melting of the overlying mantle wedge is the primary mechanism)."],
      ameCriteria: { achieved: "Describe tectonic causes of NZ earthquakes, volcanoes, or tsunami.", merit: "Explain plate mechanics, magma viscosity, or seismic energy in depth.", excellence: "Link subsurface geological processes comprehensively to surface hazard characteristics in specific NZ settings." },
      examTips: ["Draw a crisp labelled subduction cross-section to anchor your written explanation."],
      nzqaYears: []
    },
    {
      code: "AS91876",
      title: "Analyse a significant issue in psychological practice",
      level: "L3",
      subject: "psychology",
      assessmentType: "External",
      credits: 3,
      assessmentYear: "Current",
      status: "current",
      topics: ["Cultural Bias & Aotearoa Contexts", "Ethical Practice & Informed Consent", "Validity & Reliability of Psychological Tests", "Evidence-Based Practice"],
      overview: "NCEA Level 3 Psychology external examining a major contemporary issue in psychological practice such as cultural bias in Western diagnostic frameworks, ethical dilemmas, or replication.",
      whatAssessmentInvolves: "External examination / assessment analysing psychological theory, research evidence, and impacts on practitioners and clients in Aotearoa.",
      objectives: ["Analyse how a practice issue affects reliability, validity, ethics, and equity for diverse communities."],
      requiredKnowledge: ["Level 2 Psychology approaches & research ethics"],
      formulas: [],
      terminology: [{ term: "Cultural Responsiveness", def: "Ensuring psychological models and assessments respect clients' cultural worldviews (such as Māori hauora models like Te Whare Tapa Whā)." }],
      learnSections: [{ id: "psyc-l3-issue", title: "Evaluating Practice Issues with Evidence", summary: "Connecting research studies to real impacts in Aotearoa.", content: "Evaluate both sides of a psychological practice issue using named studies, ethical principles (informed consent, do no harm, cultural safety), and concrete recommendations for improving practice in Aotearoa New Zealand.", keyPoints: ["Cite specific psychological studies and link explicitly to client outcomes."] }],
      workedExamples: [],
      commonMistakes: ["Giving personal opinion without anchoring claims in psychological research or ethical codes."],
      ameCriteria: { achieved: "Describe the psychological practice issue.", merit: "Explain the issue in depth using psychological evidence.", excellence: "Critically evaluate wider ethical, cultural, and professional implications for practice." },
      examTips: ["Integrate Aotearoa New Zealand perspectives (such as Te Whare Tapa Whā or culturally safe assessment) where relevant."],
      nzqaYears: []
    },
    {
      code: "AS91200",
      title: "Examine ideas and values of the classical world",
      level: "L2",
      subject: "classical-studies",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Classical Literature & Epic (Homer / Virgil / Tragedy)", "Heroism, Kleos & Pietas", "Power, Fate & the Gods", "Classical Social Values"],
      overview: "NCEA Level 2 Classical Studies external essay examining ideas and values (such as heroism, honour, revenge, loyalty, or fate) in a studied Greek or Roman literary text.",
      whatAssessmentInvolves: "External essay (4 credits) supported by specific primary evidence and classical context.",
      objectives: ["Analyse how classical texts express Greek or Roman beliefs, values, and social hierarchies."],
      requiredKnowledge: ["Studied classical text (e.g. The Odyssey, Antigone, Medea, The Aeneid)"],
      formulas: [],
      terminology: [{ term: "Kleos & Time", def: "Ancient Greek concepts of everlasting glory/fame (kleos) and tangible public honour/respect (time)." }],
      learnSections: [{ id: "clas-l2-vals", title: "Anchoring Essays in Ancient Context", summary: "Using Greek/Roman terminology and primary evidence.", content: "Always evaluate characters through the lens of ancient Greek or Roman social expectations (such as xenia/guest-friendship, hubris, or Roman pietas) rather than purely modern assumptions, and back every point with exact episodes or quotations.", keyPoints: ["Define and weave key classical terms (xenia, hubris, kleos, pietas) accurately into your analysis."] }],
      workedExamples: [],
      commonMistakes: ["Judging ancient characters solely by modern standards without referencing ancient Greek/Roman cultural codes."],
      ameCriteria: { achieved: "Describe classical ideas and values with text references.", merit: "Explain in depth how the text conveys classical values.", excellence: "Perceptively analyse the wider socio-political context and limitations of primary evidence." },
      examTips: ["Reference exact scenes, characters, and ancient cultural terms in every paragraph."],
      nzqaYears: []
    },
    {
      code: "AS91251",
      title: "Demonstrate understanding of an aspect of a media genre",
      level: "L2",
      subject: "media-studies",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Genre Conventions & Subversion", "Audience Expectations", "Commercial & Technological Drivers", "Social/Historical Changes in Genre"],
      overview: "NCEA Level 2 Media Studies external essay examining how and why a media genre (such as Sci-Fi, Horror, Teen Film, or Documentary) develops, changes, or responds to society and commerce.",
      whatAssessmentInvolves: "External written essay (4 credits) using evidence from at least two media texts within your studied genre.",
      objectives: ["Explain how genre conventions evolve due to societal shifts, audience tastes, technology, and commercial imperatives."],
      requiredKnowledge: ["2+ studied genre films/texts with specific scenes and box-office/context details"],
      formulas: [],
      terminology: [{ term: "Genre Hybridity", def: "Blending conventions of two or more genres to refresh audience appeal and reach broader commercial demographics." }],
      learnSections: [{ id: "med-l2-genre", title: "Linking Text Evidence to Industry & Society", summary: "Why Excellence goes beyond listing conventions.", content: "Achieved describes genre conventions; Merit explains WHY a change happened (technology, commercial risk, changing social anxieties); Excellence evaluates the wider implications for the genre's future, audiences, and media industry.", keyPoints: ["Always cite at least two contrasting texts from different eras or sub-genres."] }],
      workedExamples: [],
      commonMistakes: ["Describing plot of two films without connecting changes to commercial, technological, or societal causes."],
      ameCriteria: { achieved: "Describe an aspect of a media genre with examples.", merit: "Explain how and why the genre feature operates or evolved.", excellence: "Evaluate wider implications for audiences, society, and the media industry." },
      examTips: ["Keep specific release years, directors, and scene details ready for at least 2 to 3 genre texts."],
      nzqaYears: []
    },
    {
      code: "AS90843",
      title: "Demonstrate understanding of the internal operations of a large business",
      level: "L2",
      subject: "business-studies",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Organisational Structure", "Production Processes & Quality Management", "Corporate Social Responsibility (CSR)", "Roles & Skills of Managers"],
      overview: "NCEA Level 2 Business Studies external examining how large NZ businesses (>20 employees) manage organisational structure, production, quality, and social responsibility.",
      whatAssessmentInvolves: "External exam (4 credits) applying business concepts to unseen scenarios and a studied NZ large business case study.",
      objectives: ["Evaluate tall vs flat organisational structures, job/batch/flow production, and Kaizen/TQM quality methods."],
      requiredKnowledge: ["Studied large New Zealand business case study (e.g. Air NZ, Whittaker's, Fonterra)"],
      formulas: [],
      terminology: [{ term: "Span of Control", def: "The number of subordinates directly reporting to one manager; wide in flat structures, narrow in tall structures." }],
      learnSections: [{ id: "bus-l2-ops", title: "Linking Internal Operations to Business Success", summary: "Always trace operational decisions to profit, efficiency, and brand reputation.", content: "For Excellence, never stop at defining a concept like Total Quality Management or CSR. Connect it explicitly to reduced waste, staff motivation, customer loyalty, and long-term profitability using specific details from your studied NZ business.", keyPoints: ["Weave real facts from your studied NZ large business directly into every extended response."] }],
      workedExamples: [],
      commonMistakes: ["Giving generic business definitions without linking to the specific scenario or studied NZ business."],
      ameCriteria: { achieved: "State and describe internal business concepts.", merit: "Explain thoroughly how operational decisions affect the business.", excellence: "Evaluate impacts comprehensively, weighing short-term costs against long-term strategic advantages." },
      examTips: ["Always include Māori business concepts (such as Kaitiakitanga or Whanaungatanga) where relevant to CSR and stakeholder value."],
      nzqaYears: []
    },
    {
      code: "AS91235",
      title: "Analyse an adolescent health issue",
      level: "L2",
      subject: "health",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "Current",
      status: "current",
      topics: ["Te Whare Tapa Whā / Hauora", "Personal, Interpersonal & Societal Influences", "Consequences for Wellbeing", "Health-Enhancing Strategies"],
      overview: "NCEA Level 2 Health external analysing an adolescent health issue across personal, interpersonal, and societal influences, consequences on all four dimensions of hauora, and collective strategies.",
      whatAssessmentInvolves: "External written exam (5 credits) using resource material and socio-ecological health frameworks.",
      objectives: ["Analyse interconnected personal, interpersonal, and societal determinants and propose realistic health-promoting strategies."],
      requiredKnowledge: ["Hauora (Te Whare Tapa Whā), Socio-ecological perspective, Health Promotion"],
      formulas: [],
      terminology: [{ term: "Socio-Ecological Perspective", def: "Recognising that individual health is shaped simultaneously by personal choices, interpersonal relationships, and wider societal norms/policies." }],
      learnSections: [{ id: "hlth-l2-sep", title: "Connecting Personal, Interpersonal, and Societal Layers", summary: "How to achieve Excellence in Health externals.", content: "Show explicitly how the three layers interact: for instance, how societal social-media norms influence peer group expectations (interpersonal), which shape individual self-talk and sleep (personal) across taha hinengaro, taha tinana, taha whānau, and taha wairua.", keyPoints: ["Always link strategies directly back to the exact influences you identified."] }],
      workedExamples: [],
      commonMistakes: ["Focusing only on personal willpower while ignoring interpersonal and societal determinants."],
      ameCriteria: { achieved: "Describe influences, consequences, and strategies.", merit: "Explain clearly how influences connect to hauora dimensions.", excellence: "Critically analyse interrelated determinants and evaluate sustainable multi-level strategies." },
      examTips: ["Check that every strategy targets personal, interpersonal, AND societal levels."],
      nzqaYears: []
    },
    {
      code: "AS91286",
      title: "Pānui kia mōhio ki te reo o te ao torotoro",
      level: "L2",
      subject: "te-reo-maori",
      assessmentType: "External",
      credits: 6,
      assessmentYear: "Current",
      status: "current",
      topics: ["Pānui (Reading Comprehension)", "Kīwaha & Whakataukī", "Sentence Structures & Passive Voice", "Cultural Contexts"],
      overview: "NCEA Level 2 Te Reo Māori reading external (6 credits) assessing comprehension of written te reo Māori texts exploring familiar and wider community contexts.",
      whatAssessmentInvolves: "External reading examination (6 credits) answering comprehension and inference questions in English or te reo Māori based on unseen passages.",
      objectives: ["Comprehend explicit details, implied attitudes, and cultural nuances in extended te reo Māori passages."],
      requiredKnowledge: ["Level 1/2 vocabulary, tense markers (kua, i, ka, kei te), passives, and kīwaha"],
      formulas: [],
      terminology: [{ term: "Kīwaha", def: "Colloquial idioms in te reo Māori whose meaning goes beyond literal word-for-word translation." }],
      learnSections: [{ id: "maor-l2-panui", title: "Reading Beyond Literal Translation", summary: "Catching tense markers, negation, and implied meaning.", content: "Pay close attention to tense and aspect markers (i, kua, ka, e ... ana) and negation forms (kāore, kāhore, ehara, kaua) because a single particle can completely flip the meaning of a sentence. Look for context clues around unfamiliar kupu before guessing.", keyPoints: ["Explain both WHAT happened and WHY/HOW the writer feels to reach Merit and Excellence."] }],
      workedExamples: [],
      commonMistakes: ["Missing tense markers or negations, or leaving out supporting details from the passage."],
      ameCriteria: { achieved: "Demonstrate understanding of general meaning in the texts.", merit: "Demonstrate clear understanding of specific details and nuances.", excellence: "Demonstrate thorough, perceptive comprehension including implied meaning and idiomatic language." },
      examTips: ["Include every relevant detail from the text in your answers: never over-summarise."],
      nzqaYears: []
    },
    {
      code: "US32406",
      title: "Use mathematics and statistics to meet the numeracy demands of a range of situations",
      level: "L1",
      subject: "literacy-numeracy",
      assessmentType: "External",
      credits: 10,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["Percentages, Ratios & Budgets", "Measurement & Time", "Reading Charts, Tables & Maps", "Probability & Evaluating Claims"],
      overview: "Mandatory 10-credit NCEA Numeracy Co-requisite digital Common Assessment Activity (CAA). Graded Achieved or Not Achieved; required once to unlock NCEA Level 1, 2, or 3.",
      whatAssessmentInvolves: "Digital online NZQA assessment sat at school during Term 2 or Term 3 windows with unlimited retry opportunities.",
      objectives: ["Formulate mathematical approaches to everyday NZ problems, perform accurate calculations, and explain whether answers or claims are reasonable."],
      requiredKnowledge: ["Everyday arithmetic, percentages, reading timetables/graphs, unit conversions"],
      formulas: [{ name: "Percentage Change", expr: "((New - Old) / Old) × 100%", note: "Used for discounts, GST, and price increases" }],
      terminology: [{ term: "Co-Requisite", def: "A mandatory 20-credit Literacy (5R+5W) and Numeracy (10) benchmark that sits separately outside your 60 subject credits." }],
      learnSections: [{ id: "caa-num", title: "How to Pass the Numeracy CAA on Your First Attempt", summary: "Showing clear reasoning and checking reasonableness.", content: "The Numeracy CAA tests three big ideas: (1) choosing the right calculation for an everyday situation, (2) calculating accurately (watch units like grams vs kg, minutes vs hours, GST 15%), and (3) explaining clearly WHY a claim or graph is misleading or reasonable using actual numbers.", keyPoints: ["When asked 'Is this claim correct? Explain', ALWAYS include a supporting number or calculation in your explanation."] }],
      workedExamples: [],
      commonMistakes: ["Writing 'Yes' or 'No' on an explain question without showing the numerical evidence."],
      ameCriteria: { achieved: "Consistently demonstrate foundational numeracy across all three process ideas.", merit: "Unit Standard graded Achieved / Not Achieved only.", excellence: "Unit Standard graded Achieved / Not Achieved only." },
      examTips: ["Practice on the NZQA EVE digital platform beforehand so you are comfortable with the on-screen calculator and tools."],
      nzqaYears: []
    }
  ];

  // Smart mapper from any WSCW course title/faculty into the exact official subject ID
  function matchWscwCourseToSubjectId(course) {
    const title = (course.title || "").toLowerCase();
    const fac = (course.faculty || "").toLowerCase();

    if (title.includes("calculus")) return "calculus";
    if (title.includes("statistic")) return "statistics";
    if (title.includes("pangarau") || title.includes("pāngarau")) return "pangarau";
    if (title.includes("math")) return "math";
    if (title.includes("pūtaiao") || title.includes("putaiao")) return "putaiao";
    if (title.includes("biolog")) return "biology";
    if (title.includes("chemis")) return "chemistry";
    if (title.includes("physic")) return "physics";
    if (title.includes("earth") && title.includes("space")) return "earth-space-science";
    if (title.includes("science")) return "science";
    if (title.includes("academic purposes") || title.includes("eap")) return "eap";
    if (title.includes("esol") || title.includes("english language")) return "esol";
    if (title.includes("english") || title.includes("pakeha")) return "english";
    if (title.includes("art history")) return "art-history";
    if (title.includes("history")) return "history";
    if (title.includes("geograph")) return "geography";
    if (title.includes("econom")) return "economics";
    if (title.includes("account")) return "accounting";
    if (title.includes("business")) return "business-studies";
    if (title.includes("commerce")) return "commerce";
    if (title.includes("classic")) return "classical-studies";
    if (title.includes("media")) return "media-studies";
    if (title.includes("psycholog")) return "psychology";
    if (title.includes("philosoph")) return "philosophy";
    if (title.includes("digital")) return "digital-technologies";
    if (title.includes("visual communication") || title.includes("dvc") || title.includes("11tvc")) return "dvc";
    if (title.includes("food") || title.includes("nutrition") || title.includes("home econ")) return "home-economics";
    if (title.includes("technology") || title.includes("textiles") || title.includes("design tech")) return "technology";
    if (title.includes("performing arts tech")) return "performing-arts-tech";
    if (title.includes("art") || title.includes("painting") || title.includes("photography")) return "visual-arts";
    if (title.includes("dance")) return "dance";
    if (title.includes("drama")) return "drama";
    if (title.includes("music")) return "music";
    if (title.includes("outdoor")) return "outdoor-education";
    if (title.includes("physical education") || title.includes("hakinakina")) return "physical-education";
    if (title.includes("health")) return "health";
    if (title.includes("chinese")) return "chinese";
    if (title.includes("french")) return "french";
    if (title.includes("german")) return "german";
    if (title.includes("japanese")) return "japanese";
    if (title.includes("korean")) return "korean";
    if (title.includes("spanish")) return "spanish";
    if (title.includes("samoan") || title.includes("sāmoa")) return "samoan";
    if (title.includes("rangatira")) return "te-reo-rangatira";
    if (title.includes("te reo")) return "te-reo-maori";
    if (title.includes("haka")) return "te-ao-haka";
    if (fac.includes("technology")) return "technology";
    if (fac.includes("arts")) return "visual-arts";
    if (fac.includes("health")) return "health";
    return "social-studies";
  }

  window.STUDYHUB_ALL_SUBJECTS = {
    subjects: ALL_NCEA_SUBJECTS,
    extraStandards: EXTRA_STANDARDS,
    matchWscwCourseToSubjectId
  };
})();
