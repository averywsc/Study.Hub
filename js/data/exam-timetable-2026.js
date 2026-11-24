/* ==========================================================================
   Official 2026 NZQA NCEA & New Zealand Scholarship Assessment Timetable
   Source: NZQA (https://www2.nzqa.govt.nz/ncea/exam-timetable-and-key-assessment-dates/exam-timetable/)
   Includes all 17 end-of-year examination days (10 Nov - 4 Dec 2026),
   portfolio submission deadlines, and 2026 CAA Literacy & Numeracy / TRMPā windows.
   ========================================================================== */

(function () {
  "use strict";

  // Helper to create concise exam entries mapped to Study.Hub subject ids where applicable
  function ex(id, date, time, level, subject, subjectId) {
    return { id, date, time, level, subject, subjectId: subjectId || "" };
  }

  const EXAMS_2026 = [
    // Tuesday, 10 November 2026
    ex("2026-11-10-am-l1-math", "2026-11-10", "09:30", "L1", "Mathematics and Statistics", "math"),
    ex("2026-11-10-am-l2-geo", "2026-11-10", "09:30", "L2", "Geography", "geography"),
    ex("2026-11-10-am-l2-lat", "2026-11-10", "09:30", "L2", "Latin", "latin"),
    ex("2026-11-10-am-l3-dan", "2026-11-10", "09:30", "L3", "Dance", "dance"),
    ex("2026-11-10-am-s-cls", "2026-11-10", "09:30", "Scholarship", "Classical Studies", "classical-studies"),
    ex("2026-11-10-pm-l1-tah", "2026-11-10", "14:00", "L1", "Te Ao Haka", "te-ao-haka"),
    ex("2026-11-10-pm-l2-jpn", "2026-11-10", "14:00", "L2", "Japanese", "japanese"),
    ex("2026-11-10-pm-l3-dtec", "2026-11-10", "14:00", "L3", "Digital Technologies", "digital-technologies"),
    ex("2026-11-10-pm-l3-sam", "2026-11-10", "14:00", "L3", "Samoan", "samoan"),
    ex("2026-11-10-pm-s-med", "2026-11-10", "14:00", "Scholarship", "Media Studies", "media-studies"),

    // Wednesday, 11 November 2026
    ex("2026-11-11-am-l3-eng", "2026-11-11", "09:30", "L3", "English", "english"),
    ex("2026-11-11-pm-l1-kor", "2026-11-11", "14:00", "L1", "Korean", "korean"),
    ex("2026-11-11-pm-l1-tok", "2026-11-11", "14:00", "L1", "Gagana Tokelau", "gagana-tokelau"),
    ex("2026-11-11-pm-l2-tah", "2026-11-11", "14:00", "L2", "Te Ao Haka", "te-ao-haka"),
    ex("2026-11-11-pm-l3-cim", "2026-11-11", "14:00", "L3", "Cook Islands Māori", "cook-islands-maori"),
    ex("2026-11-11-pm-s-geo", "2026-11-11", "14:00", "Scholarship", "Geography", "geography"),

    // Thursday, 12 November 2026
    ex("2026-11-12-am-l2-eng", "2026-11-12", "09:30", "L2", "English", "english"),
    ex("2026-11-12-am-s-chem", "2026-11-12", "09:30", "Scholarship", "Chemistry", "chemistry"),
    ex("2026-11-12-pm-l1-pess", "2026-11-12", "14:00", "L1", "Physics and Earth Space Science", "physics"),
    ex("2026-11-12-pm-l2-chi", "2026-11-12", "14:00", "L2", "Chinese", "chinese"),
    ex("2026-11-12-pm-l3-tah", "2026-11-12", "14:00", "L3", "Te Ao Haka", "te-ao-haka"),
    ex("2026-11-12-pm-l3-phys", "2026-11-12", "14:00", "L3", "Physics", "physics"),
    ex("2026-11-12-pm-s-fre", "2026-11-12", "14:00", "Scholarship", "French", "french"),

    // Monday, 16 November 2026
    ex("2026-11-16-am-l1-fre", "2026-11-16", "09:30", "L1", "French", "french"),
    ex("2026-11-16-am-l2-ton", "2026-11-16", "09:30", "L2", "Lea Faka-Tonga", "lea-faka-tonga"),
    ex("2026-11-16-am-l2-trm", "2026-11-16", "09:30", "L2", "Te Reo Māori", "te-reo-maori"),
    ex("2026-11-16-am-l3-calc", "2026-11-16", "09:30", "L3", "Calculus", "math"),
    ex("2026-11-16-am-s-sam", "2026-11-16", "09:30", "Scholarship", "Samoan", "samoan"),
    ex("2026-11-16-pm-l1-trm", "2026-11-16", "14:00", "L1", "Te Reo Māori", "te-reo-maori"),
    ex("2026-11-16-pm-l2-chem", "2026-11-16", "14:00", "L2", "Chemistry", "chemistry"),
    ex("2026-11-16-pm-l3-ger", "2026-11-16", "14:00", "L3", "German", "german"),
    ex("2026-11-16-pm-l3-hist", "2026-11-16", "14:00", "L3", "History", "history"),
    ex("2026-11-16-pm-s-stat", "2026-11-16", "14:00", "Scholarship", "Statistics", "math"),

    // Tuesday, 17 November 2026
    ex("2026-11-17-am-l1-eng", "2026-11-17", "09:30", "L1", "English", "english"),
    ex("2026-11-17-am-s-acc", "2026-11-17", "09:30", "Scholarship", "Accounting", "accounting"),
    ex("2026-11-17-pm-l1-geo", "2026-11-17", "14:00", "L1", "Geography", "geography"),
    ex("2026-11-17-pm-l2-dan", "2026-11-17", "14:00", "L2", "Dance", "dance"),
    ex("2026-11-17-pm-l2-kor", "2026-11-17", "14:00", "L2", "Korean", "korean"),
    ex("2026-11-17-pm-l3-bio", "2026-11-17", "14:00", "L3", "Biology", "biology"),
    ex("2026-11-17-pm-s-arth", "2026-11-17", "14:00", "Scholarship", "Art History", "art-history"),

    // Wednesday, 18 November 2026
    ex("2026-11-18-am-l1-hist", "2026-11-18", "09:30", "L1", "History", "history"),
    ex("2026-11-18-am-l2-arth", "2026-11-18", "09:30", "L2", "Art History", "art-history"),
    ex("2026-11-18-am-l3-hlth", "2026-11-18", "09:30", "L3", "Health", "health"),
    ex("2026-11-18-am-l3-jpn", "2026-11-18", "09:30", "L3", "Japanese", "japanese"),
    ex("2026-11-18-am-s-phys", "2026-11-18", "09:30", "Scholarship", "Physics", "physics"),
    ex("2026-11-18-pm-l2-phys", "2026-11-18", "14:00", "L2", "Physics", "physics"),
    ex("2026-11-18-pm-l3-econ", "2026-11-18", "14:00", "L3", "Economics", "economics"),
    ex("2026-11-18-pm-s-psy", "2026-11-18", "14:00", "Scholarship", "Psychology", "psychology"),

    // Thursday, 19 November 2026
    ex("2026-11-19-am-l2-math", "2026-11-19", "09:30", "L2", "Mathematics and Statistics", "math"),
    ex("2026-11-19-am-l3-musm", "2026-11-19", "09:30", "L3", "Making Music", "music"),
    ex("2026-11-19-am-l3-spa", "2026-11-19", "09:30", "L3", "Spanish", "spanish"),
    ex("2026-11-19-am-s-econ", "2026-11-19", "09:30", "Scholarship", "Economics", "economics"),
    ex("2026-11-19-pm-l1-cbio", "2026-11-19", "14:00", "L1", "Chemistry and Biology", "biology"),
    ex("2026-11-19-pm-l2-acc", "2026-11-19", "14:00", "L2", "Accounting", "accounting"),
    ex("2026-11-19-pm-s-bio", "2026-11-19", "14:00", "Scholarship", "Biology", "biology"),

    // Friday, 20 November 2026
    ex("2026-11-20-am-l2-bio", "2026-11-20", "09:30", "L2", "Biology", "biology"),
    ex("2026-11-20-am-l3-chi", "2026-11-20", "09:30", "L3", "Chinese", "chinese"),
    ex("2026-11-20-am-l3-dra", "2026-11-20", "09:30", "L3", "Drama", "drama"),
    ex("2026-11-20-pm-l1-rel", "2026-11-20", "14:00", "L1", "Religious Studies", "religious-studies"),
    ex("2026-11-20-pm-l2-cim", "2026-11-20", "14:00", "L2", "Cook Islands Māori", "cook-islands-maori"),
    ex("2026-11-20-pm-l2-dra", "2026-11-20", "14:00", "L2", "Drama", "drama"),
    ex("2026-11-20-pm-l3-chem", "2026-11-20", "14:00", "L3", "Chemistry", "chemistry"),
    ex("2026-11-20-pm-s-ag", "2026-11-20", "14:00", "Scholarship", "Agricultural and Horticultural Science", "agricultural-horticultural-science"),

    // Monday, 23 November 2026
    ex("2026-11-23-am-l1-jpn", "2026-11-23", "09:30", "L1", "Japanese", "japanese"),
    ex("2026-11-23-am-l2-fre", "2026-11-23", "09:30", "L2", "French", "french"),
    ex("2026-11-23-am-l3-lat", "2026-11-23", "09:30", "L3", "Latin", "latin"),
    ex("2026-11-23-am-l3-psy", "2026-11-23", "09:30", "L3", "Psychology", "psychology"),
    ex("2026-11-23-am-l3-trr", "2026-11-23", "09:30", "L3", "Te Reo Rangatira", "te-reo-rangatira"),
    ex("2026-11-23-am-s-eng", "2026-11-23", "09:30", "Scholarship", "English", "english"),
    ex("2026-11-23-pm-l1-spa", "2026-11-23", "14:00", "L1", "Spanish", "spanish"),
    ex("2026-11-23-pm-l2-bus", "2026-11-23", "14:00", "L2", "Business Studies", "business-studies"),
    ex("2026-11-23-pm-l3-ag", "2026-11-23", "14:00", "L3", "Agricultural and Horticultural Science", "agricultural-horticultural-science"),
    ex("2026-11-23-pm-s-ess", "2026-11-23", "14:00", "Scholarship", "Earth and Space Science", "earth-space-science"),

    // Tuesday, 24 November 2026
    ex("2026-11-24-am-l1-com", "2026-11-24", "09:30", "L1", "Commerce", "economics"),
    ex("2026-11-24-am-l2-ag", "2026-11-24", "09:30", "L2", "Agricultural and Horticultural Science", "agricultural-horticultural-science"),
    ex("2026-11-24-am-l3-stat", "2026-11-24", "09:30", "L3", "Statistics", "math"),
    ex("2026-11-24-am-s-trr", "2026-11-24", "09:30", "Scholarship", "Te Reo Rangatira", "te-reo-rangatira"),
    ex("2026-11-24-pm-l2-hist", "2026-11-24", "14:00", "L2", "History", "history"),
    ex("2026-11-24-pm-l3-geo", "2026-11-24", "14:00", "L3", "Geography", "geography"),

    // Wednesday, 25 November 2026
    ex("2026-11-25-am-l1-hlth", "2026-11-25", "09:30", "L1", "Health Studies", "health"),
    ex("2026-11-25-am-l2-trr", "2026-11-25", "09:30", "L2", "Te Reo Rangatira", "te-reo-rangatira"),
    ex("2026-11-25-am-l3-ton", "2026-11-25", "09:30", "L3", "Lea Faka-Tonga", "lea-faka-tonga"),
    ex("2026-11-25-am-s-calc", "2026-11-25", "09:30", "Scholarship", "Calculus", "math"),
    ex("2026-11-25-pm-l1-sci", "2026-11-25", "14:00", "L1", "Science", "science"),
    ex("2026-11-25-pm-l2-cls", "2026-11-25", "14:00", "L2", "Classical Studies", "classical-studies"),
    ex("2026-11-25-pm-l3-acc", "2026-11-25", "14:00", "L3", "Accounting", "accounting"),
    ex("2026-11-25-pm-s-dra", "2026-11-25", "14:00", "Scholarship", "Drama", "drama"),

    // Thursday, 26 November 2026
    ex("2026-11-26-am-l1-dtec", "2026-11-26", "09:30", "L1", "Digital Technologies", "digital-technologies"),
    ex("2026-11-26-am-l2-med", "2026-11-26", "09:30", "L2", "Media Studies", "media-studies"),
    ex("2026-11-26-am-l3-trm", "2026-11-26", "09:30", "L3", "Te Reo Māori", "te-reo-maori"),
    ex("2026-11-26-pm-l1-niu", "2026-11-26", "14:00", "L1", "Vagahau Niue", "vagahau-niue"),
    ex("2026-11-26-pm-l2-hlth", "2026-11-26", "14:00", "L2", "Health", "health"),
    ex("2026-11-26-pm-l3-med", "2026-11-26", "14:00", "L3", "Media Studies", "media-studies"),
    ex("2026-11-26-pm-s-chi", "2026-11-26", "14:00", "Scholarship", "Chinese", "chinese"),

    // Friday, 27 November 2026
    ex("2026-11-27-am-l1-cim", "2026-11-27", "09:30", "L1", "Te Reo Māori Kūki 'Āirani", "cook-islands-maori"),
    ex("2026-11-27-am-l2-econ", "2026-11-27", "09:30", "L2", "Economics", "economics"),
    ex("2026-11-27-am-l3-muss", "2026-11-27", "09:30", "L3", "Music Studies", "music"),
    ex("2026-11-27-am-s-spa", "2026-11-27", "09:30", "Scholarship", "Spanish", "spanish"),
    ex("2026-11-27-pm-l2-dtec", "2026-11-27", "14:00", "L2", "Digital Technologies", "digital-technologies"),
    ex("2026-11-27-pm-l3-arth", "2026-11-27", "14:00", "L3", "Art History", "art-history"),
    ex("2026-11-27-pm-s-hist", "2026-11-27", "14:00", "Scholarship", "History", "history"),

    // Tuesday, 1 December 2026
    ex("2026-12-01-am-l1-soc", "2026-12-01", "09:30", "L1", "Social Studies", "social-studies"),
    ex("2026-12-01-am-l2-ess", "2026-12-01", "09:30", "L2", "Earth and Space Science", "earth-space-science"),
    ex("2026-12-01-am-l3-cls", "2026-12-01", "09:30", "L3", "Classical Studies", "classical-studies"),
    ex("2026-12-01-am-s-trm", "2026-12-01", "09:30", "Scholarship", "Te Reo Māori", "te-reo-maori"),
    ex("2026-12-01-pm-l1-ton", "2026-12-01", "14:00", "L1", "Lea Faka-Tonga", "lea-faka-tonga"),
    ex("2026-12-01-pm-l2-mus", "2026-12-01", "14:00", "L2", "Music", "music"),
    ex("2026-12-01-pm-l3-hec", "2026-12-01", "14:00", "L3", "Home Economics", "home-economics"),
    ex("2026-12-01-pm-s-dtec", "2026-12-01", "14:00", "Scholarship", "Digital Technologies", "digital-technologies"),

    // Wednesday, 2 December 2026
    ex("2026-12-02-am-l1-ag", "2026-12-02", "09:30", "L1", "Agricultural and Horticultural Science", "agricultural-horticultural-science"),
    ex("2026-12-02-am-l2-ger", "2026-12-02", "09:30", "L2", "German", "german"),
    ex("2026-12-02-am-l2-soc", "2026-12-02", "09:30", "L2", "Social Studies", "social-studies"),
    ex("2026-12-02-am-l3-fre", "2026-12-02", "09:30", "L3", "French", "french"),
    ex("2026-12-02-am-s-jpn", "2026-12-02", "09:30", "Scholarship", "Japanese", "japanese"),
    ex("2026-12-02-pm-l1-sam", "2026-12-02", "14:00", "L1", "Gagana Sāmoa", "samoan"),
    ex("2026-12-02-pm-l3-ess", "2026-12-02", "14:00", "L3", "Earth and Space Science", "earth-space-science"),
    ex("2026-12-02-pm-s-rel", "2026-12-02", "14:00", "Scholarship", "Religious Studies", "religious-studies"),

    // Thursday, 3 December 2026
    ex("2026-12-03-am-l1-ger", "2026-12-03", "09:30", "L1", "German", "german"),
    ex("2026-12-03-am-l2-hec", "2026-12-03", "09:30", "L2", "Home Economics", "home-economics"),
    ex("2026-12-03-am-l3-kor", "2026-12-03", "09:30", "L3", "Korean", "korean"),
    ex("2026-12-03-pm-l1-chi", "2026-12-03", "14:00", "L1", "Chinese", "chinese"),
    ex("2026-12-03-pm-l2-efs", "2026-12-03", "14:00", "L2", "Education for Sustainability", "education-for-sustainability"),
    ex("2026-12-03-pm-l2-sam", "2026-12-03", "14:00", "L2", "Samoan", "samoan"),
    ex("2026-12-03-pm-l3-bus", "2026-12-03", "14:00", "L3", "Business Studies", "business-studies"),

    // Friday, 4 December 2026
    ex("2026-12-04-am-l2-spa", "2026-12-04", "09:30", "L2", "Spanish", "spanish"),
    ex("2026-12-04-am-l3-soc", "2026-12-04", "09:30", "L3", "Social Studies", "social-studies"),
    ex("2026-12-04-am-s-ger", "2026-12-04", "09:30", "Scholarship", "German", "german")
  ];

  const PORTFOLIO_DEADLINES_2026 = [
    {
      date: "2026-10-21",
      label: "Wednesday 21 October 2026",
      items: ["Level 1 Visual Arts"]
    },
    {
      date: "2026-10-28",
      label: "Wednesday 28 October 2026",
      items: [
        "Level 1: Dance, DVC, Drama, Materials & Processing Technology, Music, NZSL, Physical Education",
        "Level 2: DVC, Technology, Visual Arts",
        "Level 3: DVC, Education for Sustainability, Technology",
        "Scholarship: Dance, DVC, Music, Health & Physical Education, Technology"
      ]
    },
    {
      date: "2026-11-02",
      label: "Monday 2 November 2026",
      items: ["Level 3 Visual Arts", "Scholarship Visual Arts"]
    }
  ];

  const CAA_LITNUM_2026 = [
    { term: "Term 2", dates: "18 - 29 May 2026", subject: "Literacy (Reading)", standard: "US32403", group: "LitNum", event: "Event 1", method: "CAA / TAPā" },
    { term: "Term 2", dates: "18 - 29 May 2026", subject: "Literacy (Writing)", standard: "US32405", group: "LitNum", event: "Event 1", method: "CAA / TAPā" },
    { term: "Term 2", dates: "18 - 29 May 2026", subject: "Numeracy", standard: "US32406", group: "LitNum", event: "Event 1", method: "CAA / TAPā" },
    { term: "Term 2", dates: "18 - 29 May 2026", subject: "Pāngarau", standard: "US32412", group: "TRMPā", event: "Event 1", method: "TAPā" },
    { term: "Term 2", dates: "18 - 29 May 2026", subject: "Te Reo Matatini (Te Reo Torohū)", standard: "US32413", group: "TRMPā", event: "Event 1", method: "TAPā" },
    { term: "Term 2", dates: "18 - 29 May 2026", subject: "Te Reo Matatini (Te Reo Whakaputa)", standard: "US32415", group: "TRMPā", event: "Event 1", method: "Kete Manarua" },
    { term: "Term 3", dates: "7 - 18 September 2026", subject: "Literacy (Reading)", standard: "US32403", group: "LitNum", event: "Event 2", method: "CAA / TAPā" },
    { term: "Term 3", dates: "7 - 18 September 2026", subject: "Literacy (Writing)", standard: "US32405", group: "LitNum", event: "Event 2", method: "CAA / TAPā" },
    { term: "Term 3", dates: "7 - 18 September 2026", subject: "Numeracy", standard: "US32406", group: "LitNum", event: "Event 2", method: "CAA / TAPā" },
    { term: "Term 3", dates: "7 - 18 September 2026", subject: "Pāngarau", standard: "US32412", group: "TRMPā", event: "Event 2", method: "TAPā" },
    { term: "Term 3", dates: "7 - 18 September 2026", subject: "Te Reo Matatini (Te Reo Torohū)", standard: "US32413", group: "TRMPā", event: "Event 2", method: "TAPā" },
    { term: "Term 4", dates: "28 October 2026", subject: "Pāngarau", standard: "US32412", group: "TRMPā", event: "Event 3", method: "Kete Manarua" },
    { term: "Term 4", dates: "28 October 2026", subject: "Te Reo Matatini (Te Reo Whakaputa)", standard: "US32415", group: "TRMPā", event: "Event 2", method: "Kete Manarua" }
  ];

  window.STUDYHUB_EXAM_TIMETABLE_2026 = {
    year: 2026,
    sourceUrl: "https://www2.nzqa.govt.nz/ncea/exam-timetable-and-key-assessment-dates/exam-timetable/",
    pdfUrl: "https://www2.nzqa.govt.nz/assets/NCEA/2026-Exam-Timetable.pdf",
    assessmentPdfUrl: "https://www2.nzqa.govt.nz/assets/NCEA/NCEA-and-Schol-Assessment-Timetable-2026.pdf",
    exams: EXAMS_2026,
    portfolios: PORTFOLIO_DEADLINES_2026,
    caaWindows: CAA_LITNUM_2026
  };
})();
