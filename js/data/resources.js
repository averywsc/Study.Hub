/* ==========================================================================
   Study.Hub Verified Resource Hub Data
   All URLs verified against live endpoints.
   ========================================================================== */

(function () {
  "use strict";

  window.STUDYHUB_RESOURCES = [
    // --- NCEA & School Resources ---
    {
      id: "nzqa-search",
      name: "NZQA Assessment Search",
      url: "https://www.nzqa.govt.nz/ncea/assessment/search.do",
      category: "NCEA & School",
      subjects: ["All Subjects"],
      purposes: ["Past Papers", "Official Standards", "Exam Prep"],
      description: "Official New Zealand Qualifications Authority search tool for NCEA Achievement Standards, past examination papers, assessment schedules, and examiner reports.",
      useFor: "Finding official past exam PDFs, cut scores, marking schedules, and verified standard requirements by standard number."
    },
    {
      id: "studyit",
      name: "StudyIt (NCEA Education Hub)",
      url: "https://studyit.govt.nz/",
      category: "NCEA & School",
      subjects: ["English", "Mathematics", "Science", "All Subjects"],
      purposes: ["Revision Notes", "Official Standards", "Exam Prep"],
      description: "Ministry of Education NCEA student resource portal (studyit.govt.nz now directs into ncea.education.govt.nz) with curriculum guidance and learning area information.",
      useFor: "Checking official NCEA standard specifications, learning objectives, and Ministry-aligned curriculum guidance."
    },
    {
      id: "studytime",
      name: "StudyTime",
      url: "https://studytime.co.nz/",
      category: "NCEA & School",
      subjects: ["Mathematics", "Biology", "Chemistry", "Physics", "English", "History", "Economics"],
      purposes: ["Revision Notes", "Exam Prep", "Strategy"],
      description: "New Zealand student-focused NCEA walkthrough guides, cheat sheets, video playlists, and exam strategy articles written in clear, approachable language.",
      useFor: "Quick conceptual recaps, downloadable cheat sheets, and structured revision checklists before externals."
    },
    {
      id: "learncoach",
      name: "LearnCoach",
      url: "https://www.learncoach.com/",
      category: "NCEA & School",
      subjects: ["Mathematics", "Biology", "Chemistry", "Physics", "English", "Accounting", "Economics"],
      purposes: ["Video Tutorials", "Practice Questions", "Exam Prep"],
      description: "Free and structured video tutorials specifically mapped to New Zealand NCEA Level 1, 2, and 3 achievement standards.",
      useFor: "Watching short step-by-step video lessons aligned directly to individual NZQA standard numbers."
    },
    {
      id: "education-perfect",
      name: "Education Perfect",
      url: "https://www.educationperfect.com/",
      category: "NCEA & School",
      subjects: ["All Subjects", "Mathematics", "Science", "English", "Languages"],
      purposes: ["Interactive Lessons", "Practice Questions"],
      description: "Interactive curriculum-aligned learning platform widely used across New Zealand secondary schools for scaffolded lessons and topic quizzes.",
      useFor: "Completing interactive practice tasks, vocabulary drills, and school-assigned revision modules."
    },
    {
      id: "nbts",
      name: "No Brain Too Small",
      url: "https://www.nobraintoosmall.co.nz/",
      category: "NCEA & School",
      subjects: ["Biology", "Chemistry", "Physics", "Science"],
      purposes: ["Revision Notes", "Past Papers", "Exam Prep"],
      description: "Dedicated New Zealand NCEA science revision site curated by NZ teachers, packed with collated past exam questions by topic, flashcards, and concise notes.",
      useFor: "Drilling collated NCEA Physics, Chemistry, and Biology past exam questions grouped by specific sub-topic."
    },
    {
      id: "infinity-plus-one",
      name: "Infinity Plus One",
      url: "https://www.infinityplusone.co.nz/",
      category: "NCEA & School",
      subjects: ["Mathematics"],
      purposes: ["Video Tutorials", "Worked Examples", "Exam Prep"],
      description: "Comprehensive New Zealand mathematics tutorial platform and video archive covering NCEA Level 1, Level 2, Level 3 Calculus, and Statistics.",
      useFor: "Following full worked video walkthroughs of past NCEA Maths and Calculus exams and skill-building playlists."
    },
    {
      id: "ncea-centre",
      name: "NCEA Centre",
      url: "https://nceace.co.nz/",
      category: "NCEA & School",
      subjects: ["All Subjects"],
      purposes: ["Past Papers", "Revision Notes", "Exam Prep"],
      description: "New Zealand student-focused hub for accessing NCEA study materials, standard summaries, and exam preparation links.",
      useFor: "Quickly browsing NCEA subject resources and organising exam preparation."
    },
    {
      id: "high-standards",
      name: "High Standards",
      url: "https://highstandards.co.nz/",
      category: "NCEA & School",
      subjects: ["All Subjects", "Mathematics", "Science", "English", "Humanities"],
      purposes: ["Past Papers", "Revision Notes", "Exam Prep"],
      description: "NZ-built NCEA revision archive featuring organised past examination papers, assessment schedules, and standard summaries across NCEA and Scholarship.",
      useFor: "Accessing past NCEA and Scholarship exam papers alongside marking schedules in one fast interface."
    },
    {
      id: "taku-nzqa",
      name: "Taku NZQA Learner Portal",
      url: "https://taku.nzqa.govt.nz/learner-home/",
      category: "NCEA & School",
      subjects: ["All Subjects"],
      purposes: ["Official Standards", "Exam Prep"],
      description: "Official NZQA student portal for checking live credit totals, endorsements, personalised November exam timetables, and digital assessments (EVE).",
      useFor: "Verifying your official Record of Achievement, UE progress, and sitting digital practice exams."
    },

    // --- Careers & Future Planning ---
    {
      id: "careers-nz",
      name: "Careers NZ",
      url: "https://www.careers.govt.nz/",
      category: "Careers & Future Planning",
      subjects: ["All Subjects"],
      purposes: ["Career Planning", "Subject Selection"],
      description: "Official New Zealand careers guidance platform helping secondary students connect NCEA subjects to university degrees, trades, apprenticeships, and job pathways.",
      useFor: "Checking NCEA subject prerequisites for tertiary study, exploring NZ industries, and building CV or study plans."
    },
    {
      id: "occupations-nz",
      name: "Occupations NZ (Tahatū / Career Navigator)",
      url: "https://occupations.govt.nz/",
      category: "Careers & Future Planning",
      subjects: ["All Subjects"],
      purposes: ["Career Planning", "Subject Selection"],
      description: "New Zealand government occupation and skill explorer showing qualification pathways, expected demand, and training routes across Aotearoa.",
      useFor: "Researching qualification pathways and comparing training options after Year 12 or Year 13."
    },

    // --- Mathematics & Science ---
    {
      id: "nzgrapher",
      name: "NZGrapher",
      url: "https://www.grapher.nz/",
      category: "Mathematics & Science",
      subjects: ["Mathematics", "Biology", "Geography", "Economics"],
      purposes: ["Graphing & Tools", "Internal Assessments"],
      description: "Free web-based statistical graphing application built specifically for New Zealand NCEA Statistics internals (dot plots, box plots, bootstrap CIs, time series, bivariate).",
      useFor: "Generating NCEA-compliant statistical graphs, summary statistics, and formal inference intervals for internal assessments."
    },
    {
      id: "desmos",
      name: "Desmos Graphing Calculator",
      url: "https://www.desmos.com/",
      category: "Mathematics & Science",
      subjects: ["Mathematics", "Physics"],
      purposes: ["Graphing & Tools", "Visualisation"],
      description: "Fast, interactive online graphing calculator for plotting functions, derivatives, transformations, conic sections, and regressions in real time.",
      useFor: "Visualising algebraic equations, calculus turning points, trigonometry graphs, and checking graphical solutions."
    },
    {
      id: "phet",
      name: "PhET Interactive Simulations",
      url: "https://phet.colorado.edu/",
      category: "Mathematics & Science",
      subjects: ["Physics", "Chemistry", "Biology", "Mathematics"],
      purposes: ["Interactive Lessons", "Visualisation"],
      description: "Research-backed interactive science and mathematics simulations developed by the University of Colorado Boulder covering waves, circuits, projectile motion, pH, and molecular shapes.",
      useFor: "Exploring how changing variables affects physical systems, waves, chemical equilibrium, and circuits visually."
    },
    {
      id: "geogebra",
      name: "GeoGebra",
      url: "https://www.geogebra.org/",
      category: "Mathematics & Science",
      subjects: ["Mathematics", "Physics"],
      purposes: ["Graphing & Tools", "Visualisation"],
      description: "Dynamic mathematics suite combining geometry, algebra, 3D graphing, vectors, and calculus in interactive browser tools.",
      useFor: "Exploring geometric constructions, 3D calculus graphs, vectors, and trigonometric relationships."
    },
    {
      id: "wolfram-alpha",
      name: "Wolfram Alpha",
      url: "https://www.wolframalpha.com/",
      category: "Mathematics & Science",
      subjects: ["Mathematics", "Physics", "Chemistry"],
      purposes: ["Worked Examples", "Graphing & Tools"],
      description: "Computational knowledge engine capable of symbolic algebra, differentiation, integration, equation solving, and chemical data lookups.",
      useFor: "Checking your algebraic rearrangements, calculus derivatives/integrals, and unit conversions during self-study."
    },
    {
      id: "khan-academy",
      name: "Khan Academy",
      url: "https://www.khanacademy.org/",
      category: "Mathematics & Science",
      subjects: ["Mathematics", "Biology", "Chemistry", "Physics", "Economics", "History"],
      purposes: ["Video Tutorials", "Practice Questions", "Interactive Lessons"],
      description: "Free world-class library of instructional videos and mastery-based exercises across mathematics, sciences, and macroeconomics.",
      useFor: "Strengthening foundational concepts in algebra, calculus, genetics, organic chemistry, mechanics, and economics."
    },
    {
      id: "science-learning-hub",
      name: "Science Learning Hub (Pokapū Akoranga Pūtaiao)",
      url: "https://www.sciencelearn.org.nz/",
      category: "Mathematics & Science",
      subjects: ["Biology", "Chemistry", "Physics", "Science"],
      purposes: ["Revision Notes", "NZ Contexts", "Internal Assessments"],
      description: "New Zealand government-funded science portal managed by the University of Waikato featuring Aotearoa-specific research, diagrams, and mātauranga Māori links.",
      useFor: "Finding authentic New Zealand scientific contexts for Biology, Chemistry, and Physics internal reports."
    },
    {
      id: "nzmaths",
      name: "NZ Maths",
      url: "https://www.nzmaths.co.nz/",
      category: "Mathematics & Science",
      subjects: ["Mathematics"],
      purposes: ["Practice Questions", "Revision Notes"],
      description: "New Zealand Ministry of Education mathematics teaching and problem-solving bank supporting curriculum progression across Aotearoa.",
      useFor: "Building mathematical reasoning and problem-solving fluency aligned with the New Zealand Curriculum."
    },

    // --- Computing & Technology ---
    {
      id: "cs-field-guide",
      name: "CS Field Guide",
      url: "https://www.csfieldguide.org.nz/",
      category: "Computing & Technology",
      subjects: ["Digital Technology", "Mathematics"],
      purposes: ["Interactive Lessons", "Revision Notes", "Exam Prep"],
      description: "Free interactive online Computer Science textbook created at the University of Canterbury specifically designed around NCEA Digital Technologies standards.",
      useFor: "Mastering algorithms, data representation, encryption, complexity, and formal languages for NCEA Digital Technology externals."
    },

    // --- Writing & Language ---
    {
      id: "maori-dictionary",
      name: "Te Aka Māori Dictionary",
      url: "https://maoridictionary.co.nz/",
      category: "Writing & Language",
      subjects: ["Te Reo Māori", "History", "Geography", "English", "All Subjects"],
      purposes: ["Writing & Referencing", "NZ Contexts"],
      description: "Authoritative online te reo Māori dictionary with audio pronunciation, grammatical notes, idioms, and kupu across Aotearoa contexts.",
      useFor: "Checking accurate macrons, meanings, and pronunciation of te reo Māori kupu across all NCEA subjects."
    },
    {
      id: "zbib",
      name: "ZoteroBib (Zbib)",
      url: "https://zbib.org/",
      category: "Writing & Language",
      subjects: ["English", "History", "Geography", "Biology", "All Subjects"],
      purposes: ["Writing & Referencing", "Internal Assessments"],
      description: "Fast, free, no-account bibliography generator supporting APA 7, MLA, and Chicago referencing directly from URLs, DOIs, or ISBNs.",
      useFor: "Formatting accurate reference lists and bibliographies for NCEA research internals without manual formatting errors."
    },
    {
      id: "hemingway",
      name: "Hemingway Editor",
      url: "https://hemingwayapp.com/",
      category: "Writing & Language",
      subjects: ["English", "History", "Geography", "Economics"],
      purposes: ["Writing & Referencing", "Internal Assessments"],
      description: "Clean prose readability tool that highlights overly dense sentences, passive voice, and unclear phrasing in essays and reports.",
      useFor: "Polishing clarity, conciseness, and sentence flow in English essays, History research reports, and Economics evaluations."
    },

    // --- Revision & Study Tools + NZ Humanities ---
    {
      id: "notebooklm",
      name: "NotebookLM (Google)",
      url: "https://notebooklm.google.com/",
      category: "Revision & Study Tools",
      subjects: ["All Subjects"],
      purposes: ["AI Study Assistant", "Revision Notes", "Exam Prep"],
      description: "Google's source-grounded AI study notebook: upload your class slides, NZQA exemplars, PDFs, or Google Docs to generate summaries, study guides, quizzes, and audio overviews grounded strictly in your notes.",
      useFor: "Turning your own NCEA class notes and past exam schedules into personalised revision guides, flashcards, and Q&A podcasts."
    },
    {
      id: "anki",
      name: "Anki Flashcards",
      url: "https://apps.ankiweb.net/",
      category: "Revision & Study Tools",
      subjects: ["All Subjects", "Biology", "Chemistry", "Languages", "History"],
      purposes: ["Flashcards & Memory", "Exam Prep"],
      description: "Free open-source spaced-repetition flashcard app that schedules reviews right before you are about to forget a formula, definition, quote, or organic reagent.",
      useFor: "Long-term memorisation of NCEA Biology definitions, Chemistry organic reaction maps, Physics formulas, and language vocabulary."
    },
    {
      id: "notion",
      name: "Notion",
      url: "https://www.notion.so/",
      category: "Revision & Study Tools",
      subjects: ["All Subjects"],
      purposes: ["Revision Notes", "Organisation & Planning"],
      description: "Flexible workspace for organising NCEA revision timetables, internal assessment deadlines, standard checklists, and linked study notes.",
      useFor: "Building a structured NCEA study dashboard, tracking internal due dates, and storing organised subject notes."
    },
    {
      id: "symbolab",
      name: "Symbolab",
      url: "https://www.symbolab.com/",
      category: "Mathematics & Science",
      subjects: ["Mathematics", "Physics"],
      purposes: ["Worked Examples", "Graphing & Tools"],
      description: "Step-by-step algebraic, calculus, trigonometry, and equation solver showing intermediate algebraic manipulation lines clearly.",
      useFor: "Checking step-by-step algebra rearrangements, differentiation, and integration working when revising Level 1 to Level 3 Maths."
    },
    {
      id: "google-scholar",
      name: "Google Scholar",
      url: "https://scholar.google.com/",
      category: "Revision & Study Tools",
      subjects: ["Biology", "History", "Geography", "Psychology", "Economics", "All Subjects"],
      purposes: ["Internal Assessments", "Research"],
      description: "Search engine for peer-reviewed academic journals, New Zealand university theses, and authoritative research papers.",
      useFor: "Finding credible academic sources for Level 2 and Level 3 Biology, Psychology, History, and Geography internal reports."
    },
    {
      id: "connected-papers",
      name: "Connected Papers",
      url: "https://www.connectedpapers.com/",
      category: "Revision & Study Tools",
      subjects: ["Biology", "Psychology", "History", "Geography", "All Subjects"],
      purposes: ["Internal Assessments", "Research"],
      description: "Visual research graph tool that maps related academic papers around a seed study so you can rapidly discover supporting or contrasting evidence.",
      useFor: "Expanding your bibliography and comparing perspectives in senior NCEA and Scholarship research internals."
    },
    {
      id: "grammarly",
      name: "Grammarly",
      url: "https://www.grammarly.com/",
      category: "Writing & Language",
      subjects: ["English", "History", "Geography", "Economics", "All Subjects"],
      purposes: ["Writing & Referencing", "Internal Assessments"],
      description: "Writing clarity and grammar checker helping students catch punctuation slips, awkward phrasing, and tone issues in draft reports.",
      useFor: "Proofreading internal assessment drafts for clarity, grammar, and formal academic register before submission."
    },
    {
      id: "pomofocus",
      name: "Pomofocus",
      url: "https://pomofocus.io/",
      category: "Revision & Study Tools",
      subjects: ["All Subjects"],
      purposes: ["Organisation & Planning", "Exam Prep"],
      description: "Distraction-free web Pomodoro timer paired with a lightweight task checklist for structured 25-minute focus blocks.",
      useFor: "Structuring afternoon revision blocks alongside Study.Hub's built-in Study Timer."
    },
    {
      id: "quizlet",
      name: "Quizlet",
      url: "https://quizlet.com/",
      category: "Revision & Study Tools",
      subjects: ["All Subjects"],
      purposes: ["Flashcards & Memory", "Practice Questions"],
      description: "Digital flashcard and active-recall platform for memorising key definitions, biological terms, formulas, quotes, and historical dates.",
      useFor: "Active recall practice with NCEA vocabulary, physics formulas, organic functional groups, and essay quotes."
    },
    {
      id: "te-ara",
      name: "Te Ara, The Encyclopedia of New Zealand",
      url: "https://teara.govt.nz/",
      category: "Revision & Study Tools",
      subjects: ["History", "Geography", "Economics", "Biology"],
      purposes: ["NZ Contexts", "Internal Assessments", "Revision Notes"],
      description: "Authoritative New Zealand government encyclopedia covering Aotearoa's history, environments, economy, people, and social change.",
      useFor: "Reliable, citable New Zealand case studies for History, Geography, and Economics assessments."
    },
    {
      id: "nzhistory",
      name: "NZHistory",
      url: "https://nzhistory.govt.nz/",
      category: "Revision & Study Tools",
      subjects: ["History", "English"],
      purposes: ["NZ Contexts", "Internal Assessments", "Revision Notes"],
      description: "Manatū Taonga (Ministry for Culture and Heritage) portal providing primary sources, timelines, and in-depth essays on major Aotearoa New Zealand historical events.",
      useFor: "Researching causes, consequences, and primary source contexts for NCEA Level 1, 2, and 3 History standards."
    },
    {
      id: "papers-past",
      name: "Papers Past (National Library of NZ)",
      url: "https://paperspast.natlib.govt.nz/",
      category: "Revision & Study Tools",
      subjects: ["History", "English", "Geography"],
      purposes: ["NZ Contexts", "Internal Assessments"],
      description: "Digitised archive of historical New Zealand newspapers, magazines, letters, diaries, and parliamentary papers maintained by the National Library.",
      useFor: "Finding authentic primary sources and historical perspectives for NCEA History internal investigations."
    }
  ];
})();
