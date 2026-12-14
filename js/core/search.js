/* ==========================================================================
   Study.Hub Platform-Wide Search Engine
   Fast client-side search across Subjects, Standards, Topics, Questions,
   Learning Resources, School Locations, WSCW Courses, Glossary & Pages.
   ========================================================================== */

(function () {
  "use strict";

  const SITE_PAGES = [
    { title: "Student Dashboard", url: "index.html", category: "Pages", subtitle: "Home overview, progress, saved standards, and subject shortcuts" },
    { title: "NCEA Subjects & Standards", url: "curriculum.html", category: "Pages", subtitle: "All 67 official NZQA NCEA subjects across Levels 1 to 3 and Scholarship" },
    { title: "Practice, Flashcards & Timed Exams", url: "practice.html", category: "Pages", subtitle: "182 strand questions, 80 SRS flashcards, diagnostics, adaptive practice, and timed exam mode" },
    { title: "Spaced-Repetition Flashcards (SRS)", url: "practice.html#flashcards", category: "Pages", subtitle: "Active recall flashcard decks across all 8 core NCEA subjects plus custom cards" },
    { title: "2026 NZQA Exam Timetable & Countdown", url: "ncea-guide.html#timetable", category: "Pages", subtitle: "All 127 official 2026 NCEA exam sessions, personal countdown, .ics export, and CAA windows" },
    { title: "NCEA Guide & Calculators", url: "ncea-guide.html", category: "Pages", subtitle: "WSCW course planner, N0-E8 scale, Endorsements, UE Rank Score calculator, and Glossary" },
    { title: "School Spaces & Study Groups", url: "group-finder.html", category: "Pages", subtitle: "16 Aotearoa NZ schools, 63 WSCW rooms, live study groups, Pomodoro timer, and prompts" },
    { title: "Resource Hub", url: "resources.html", category: "Pages", subtitle: "36 verified study tools including NotebookLM, Anki, Desmos, and NZGrapher" },
    { title: "Teacher Studio", url: "teacher.html", category: "Pages", subtitle: "Class management, assignments, student progress, and practice assessment builder" },
    { title: "About Study.Hub & Feedback", url: "about.html", category: "Pages", subtitle: "Meet Kōtare mascot, feedback email, and portfolio" }
  ];

  const QUICK_COMMANDS = [
    { title: "Open Formula & Reference Sheet", action: "open-ref", category: "Commands", badge: "Shift+R", subtitle: "Quick Maths, Physics, Chemistry, Biology, and Humanities cheat sheets" },
    { title: "Toggle Dark / Light Theme", action: "toggle-theme", category: "Commands", badge: "Theme", subtitle: "Switch instantly between Kōtare Midnight Navy and Light mode" },
    { title: "Sign In or Manage Account", action: "open-auth", category: "Commands", badge: "Account", subtitle: "Open Study.Hub local account sign-in, profile stats, or JSON backup" }
  ];

  let cachedIndex = null;

  function buildIndex() {
    if (cachedIndex) return cachedIndex;
    const entries = [];

    // 0. Quick Commands
    QUICK_COMMANDS.forEach((c) => {
      entries.push({
        category: "Commands",
        title: c.title,
        subtitle: c.subtitle,
        url: "#",
        action: c.action,
        badge: c.badge,
        searchText: (c.title + " " + c.subtitle + " command shortcut formula theme login").toLowerCase()
      });
    });

    // 1. Pages
    SITE_PAGES.forEach((p) => {
      entries.push({
        category: "Pages",
        title: p.title,
        subtitle: p.subtitle,
        url: p.url,
        badge: "Page",
        searchText: (p.title + " " + p.subtitle).toLowerCase()
      });
    });

    // 2. Subjects & Standards & Topics & Glossary
    if (window.STUDYHUB_CURRICULUM) {
      const cur = window.STUDYHUB_CURRICULUM;
      cur.subjects.forEach((s) => {
        entries.push({
          category: "Subjects",
          title: s.name + " (" + s.code + ")",
          subtitle: s.summary,
          url: s.page,
          badge: s.group,
          searchText: (s.name + " " + s.code + " " + s.summary + " " + s.group).toLowerCase()
        });
      });

      const seenTopics = new Set();
      cur.standards.forEach((st) => {
        const subjObj = cur.subjectsById[st.subject];
        const subjName = subjObj ? subjObj.name : st.faculty || "NCEA";
        entries.push({
          category: "Standards",
          title: st.code + " " + st.title,
          subtitle: st.level + " " + subjName + " (" + st.assessmentType + ", " + st.credits + " cr" + (st.status === "historical" ? ", Historical" : "") + ")",
          url: "standard.html?code=" + encodeURIComponent(st.code),
          badge: st.level,
          searchText: (st.code + " " + st.title + " " + st.level + " " + subjName + " " + (st.topics || []).join(" ") + " " + st.assessmentType).toLowerCase()
        });

        (st.topics || []).forEach((topic) => {
          const tKey = st.code + "::" + topic;
          if (seenTopics.has(tKey) || !st.isCoreGuide) return;
          seenTopics.add(tKey);
          entries.push({
            category: "Topics",
            title: topic,
            subtitle: st.code + " (" + subjName + ", " + st.level + ")",
            url: "standard.html?code=" + encodeURIComponent(st.code) + "#learn",
            badge: st.code,
            searchText: (topic + " " + st.code + " " + subjName + " " + st.level).toLowerCase()
          });
        });
      });

      (cur.glossary || []).forEach((g) => {
        entries.push({
          category: "NCEA Guide",
          title: g.term,
          subtitle: g.def,
          url: "ncea-guide.html#rules",
          badge: "Glossary",
          searchText: (g.term + " " + g.def + " glossary ncea").toLowerCase()
        });
      });
    }

    // 3. Questions
    if (window.STUDYHUB_QUESTIONS) {
      window.STUDYHUB_QUESTIONS.items.forEach((q) => {
        entries.push({
          category: "Questions",
          title: q.prompt.length > 95 ? q.prompt.slice(0, 92) + "..." : q.prompt,
          subtitle: q.standard + " (" + q.level + ", " + q.difficulty + ", " + q.topic + ")",
          url: "practice.html?q=" + encodeURIComponent(q.id),
          badge: q.difficulty,
          searchText: (q.prompt + " " + q.standard + " " + q.topic + " " + q.subject + " " + q.level + " " + q.difficulty).toLowerCase()
        });
      });
    }

    // 4. Resources
    if (window.STUDYHUB_RESOURCES) {
      window.STUDYHUB_RESOURCES.forEach((r) => {
        entries.push({
          category: "Resources",
          title: r.name,
          subtitle: r.description,
          url: "resources.html?resource=" + encodeURIComponent(r.id),
          externalUrl: r.url,
          badge: r.category,
          searchText: (r.name + " " + r.description + " " + r.category + " " + r.subjects.join(" ") + " " + r.purposes.join(" ")).toLowerCase()
        });
      });
    }

    // 5. Aotearoa NZ Schools & WSCW Locations
    if (window.STUDYHUB_SCHOOLS) {
      Object.values(window.STUDYHUB_SCHOOLS).forEach((s) => {
        entries.push({
          category: "Schools",
          title: s.name,
          subtitle: s.region + " (" + (s.qualifications || "NCEA") + ")",
          url: "group-finder.html",
          action: "select-school:" + s.id,
          badge: s.shortName || "School",
          searchText: (s.name + " " + s.shortName + " " + s.region + " school college high").toLowerCase()
        });
      });
      if (window.STUDYHUB_SCHOOLS.wscw) {
        window.STUDYHUB_SCHOOLS.wscw.locations.forEach((loc) => {
          entries.push({
            category: "Locations",
            title: loc.name,
            subtitle: loc.building + " (" + loc.floor + ", " + loc.category + ")",
            url: "group-finder.html?location=" + encodeURIComponent(loc.id) + "#campusFinder",
            badge: loc.floor,
            searchText: (loc.name + " " + loc.building + " " + loc.floor + " " + loc.category + " wscw western springs").toLowerCase()
          });
        });
      }
    }

    // 6. WSCW Courses
    if (window.WSCW_COURSES) {
      ["y11", "y12", "y13"].forEach((yr) => {
        (window.WSCW_COURSES[yr] || []).forEach((c) => {
          entries.push({
            category: "WSCW Courses",
            title: c.title,
            subtitle: c.faculty + " (" + c.total + " credits: " + c.internal + " int, " + c.external + " ext)",
            url: "ncea-guide.html?year=" + yr + "&course=" + encodeURIComponent(c.id) + "#courses",
            badge: yr.toUpperCase(),
            searchText: (c.title + " " + c.faculty + " " + c.note + " wscw").toLowerCase()
          });
        });
      });
    }

    cachedIndex = entries;
    return entries;
  }

  function search(query, categoryFilter) {
    const index = buildIndex();
    const q = String(query || "").trim().toLowerCase();
    const cat = categoryFilter || "All";

    if (!q) {
      // Return curated quick suggestions & commands
      const quick = index.filter((e) => e.category === "Commands" || e.category === "Pages" || e.category === "Subjects");
      return cat === "All" ? quick.slice(0, 12) : index.filter((e) => e.category === cat).slice(0, 12);
    }

    const tokens = q.split(/\s+/).filter(Boolean);
    const scored = [];

    for (let i = 0; i < index.length; i++) {
      const item = index[i];
      if (cat !== "All" && item.category !== cat) continue;
      let match = true;
      let score = 0;
      const titleLow = item.title.toLowerCase();
      for (let t = 0; t < tokens.length; t++) {
        const tok = tokens[t];
        if (!item.searchText.includes(tok)) {
          match = false;
          break;
        }
        if (titleLow.startsWith(tok)) score += 12;
        else if (titleLow.includes(tok)) score += 6;
        else score += 2;
      }
      if (match) {
        if (item.category === "Subjects" || item.category === "Standards") score += 2;
        scored.push({ item, score });
      }
    }

    scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
    return scored.slice(0, 30).map((s) => s.item);
  }

  window.StudyHubSearch = {
    categories: ["All", "Commands", "Subjects", "Standards", "Topics", "Questions", "Resources", "Schools", "Locations", "WSCW Courses", "NCEA Guide", "Pages"],
    search,
    resetIndex() {
      cachedIndex = null;
    }
  };
})();
