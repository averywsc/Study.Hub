/* ==========================================================================
   Study.Hub Extensible School Configuration System
   First school: Western Springs College / Ngā Puna o Waiōrea (WSCW)
   Designed so additional NZ schools can be added without modifying app code.
   ========================================================================== */

(function () {
  "use strict";

  function makeSpace(name, building, floor, category, verifiedNote, needsConfirmation) {
    return {
      id: (building + "-" + floor + "-" + name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
      name,
      building,
      floor,
      category,
      verifiedInfo: verifiedNote,
      needsConfirmation:
        needsConfirmation ||
        "Exact doorway directions, seating capacity, and current room timetable allocation need confirmation from school reception or the WSCW student portal."
    };
  }

  const WSCW_LOCATIONS = [
    // --- School Spaces (19) ---
    makeSpace("A Block", "School Spaces", "School Ground", "Teaching Block", "Verified school building at Western Springs College / Ngā Puna o Waiōrea."),
    makeSpace("Gym", "School Spaces", "School Ground", "Sport & Recreation", "Verified indoor sports and physical education facility at school."),
    makeSpace("Hall", "School Spaces", "School Ground", "Assembly & Events", "Verified main school hall used for assemblies, exams, and school gatherings."),
    makeSpace("Ken Havill Centre for Learning", "School Spaces", "Multi-Level (L1 to L3)", "Learning Complex", "Verified three-level main learning building (Levels 1, 2, and 3) housing classrooms, study hubs, and the Library."),
    makeSpace("Ngā Oho", "School Spaces", "School Ground", "School Space", "Verified named space at Western Springs College / Ngā Puna o Waiōrea."),
    makeSpace("PH Block", "School Spaces", "School Ground", "Teaching Block", "Verified school teaching block at Western Springs College."),
    makeSpace("TAPAC", "School Spaces", "School Ground", "Performing Arts", "Verified Performing Arts Centre (The Auckland Performing Arts Centre) located on the school grounds."),
    makeSpace("Te Rehu", "School Spaces", "School Ground", "School Space", "Verified named school space at Western Springs College / Ngā Puna o Waiōrea."),
    makeSpace("Te Whakamanu", "School Spaces", "School Ground", "School Space", "Verified named school space at Western Springs College / Ngā Puna o Waiōrea."),
    makeSpace("Te Wharau", "School Spaces", "School Ground", "School Space", "Verified named school space at Western Springs College / Ngā Puna o Waiōrea."),
    makeSpace("Turf Court", "School Spaces", "Outdoor", "Sport & Recreation", "Verified outdoor artificial turf court at school."),
    makeSpace("Under Cover Court", "School Spaces", "Outdoor Covered", "Sport & Recreation", "Verified covered outdoor court space at school."),
    makeSpace("Waiora", "School Spaces", "School Ground", "School Space", "Verified named school space at Western Springs College / Ngā Puna o Waiōrea."),
    makeSpace("Waiōrea Tari", "School Spaces", "Multi-Level (L1 to L2)", "Ngā Puna o Waiōrea", "Verified Ngā Puna o Waiōrea administration and learning building (Levels 1 and 2)."),
    makeSpace("Waioteao", "School Spaces", "Multi-Level (L1 to L2)", "Ngā Puna o Waiōrea", "Verified Ngā Puna o Waiōrea learning building connected with Waiōrea Tari (Levels 1 and 2)."),
    makeSpace("Whare Ahikaa", "School Spaces", "School Ground", "Ngā Puna o Waiōrea", "Verified named whare space at school."),
    makeSpace("Whare Puoro", "School Spaces", "School Ground", "Music & Performing Arts", "Verified music / puoro school building."),
    makeSpace("WSCW Northern Fields", "School Spaces", "Outdoor", "Sport & Recreation", "Verified outdoor northern playing fields at Western Springs College."),
    makeSpace("Y Block", "School Spaces", "School Ground", "Teaching Block", "Verified school teaching block at Western Springs College."),

    // --- Ken Havill Centre for Learning: Level 1 (11) ---
    makeSpace("Cox's Bay", "Ken Havill Centre for Learning", "Level 1", "Learning Space", "Verified Level 1 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Grey Lynn", "Ken Havill Centre for Learning", "Level 1", "Learning Space", "Verified Level 1 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Herne Bay", "Ken Havill Centre for Learning", "Level 1", "Learning Space", "Verified Level 1 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Hunua", "Ken Havill Centre for Learning", "Level 1", "Learning Space", "Verified Level 1 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Library", "Ken Havill Centre for Learning", "Level 1", "Library & Study Hub", "Verified school Library located on Level 1 of the Ken Havill Centre for Learning. Suitable for quiet individual and group revision."),
    makeSpace("Maungakiekie", "Ken Havill Centre for Learning", "Level 1", "Learning Space", "Verified Level 1 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Ōwairaka", "Ken Havill Centre for Learning", "Level 1", "Learning Space", "Verified Level 1 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Rangitoto", "Ken Havill Centre for Learning", "Level 1", "Learning Space", "Verified Level 1 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Takarunga", "Ken Havill Centre for Learning", "Level 1", "Learning Space", "Verified Level 1 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("The Terraces", "Ken Havill Centre for Learning", "Level 1", "Shared Study Space", "Verified shared space on Level 1 of the Ken Havill Centre for Learning."),
    makeSpace("Waitakere", "Ken Havill Centre for Learning", "Level 1", "Learning Space", "Verified Level 1 learning space inside the Ken Havill Centre for Learning."),

    // --- Ken Havill Centre for Learning: Level 2 (12) ---
    makeSpace("Central Resource Hub", "Ken Havill Centre for Learning", "Level 2", "Shared Study Space", "Verified shared resource hub on Level 2 of the Ken Havill Centre for Learning."),
    makeSpace("Freemans Bay", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Kauri", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Kawakawa", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Kingsland", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Morningside", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Newton", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Pōhutukawa", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Ponsonby", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Pūriri", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Titoki", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Tōtara", "Ken Havill Centre for Learning", "Level 2", "Learning Space", "Verified Level 2 learning space inside the Ken Havill Centre for Learning."),

    // --- Ken Havill Centre for Learning: Level 3 (9) ---
    makeSpace("Huia", "Ken Havill Centre for Learning", "Level 3", "Learning Space", "Verified Level 3 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Kiwi", "Ken Havill Centre for Learning", "Level 3", "Learning Space", "Verified Level 3 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Kōtare", "Ken Havill Centre for Learning", "Level 3", "Learning Space", "Verified Level 3 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Pārera", "Ken Havill Centre for Learning", "Level 3", "Learning Space", "Verified Level 3 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Pt Chevalier", "Ken Havill Centre for Learning", "Level 3", "Learning Space", "Verified Level 3 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Pūkeko", "Ken Havill Centre for Learning", "Level 3", "Learning Space", "Verified Level 3 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Rūrū", "Ken Havill Centre for Learning", "Level 3", "Learning Space", "Verified Level 3 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("St Marys Bay", "Ken Havill Centre for Learning", "Level 3", "Learning Space", "Verified Level 3 learning space inside the Ken Havill Centre for Learning."),
    makeSpace("Westmere", "Ken Havill Centre for Learning", "Level 3", "Learning Space", "Verified Level 3 learning space inside the Ken Havill Centre for Learning."),

    // --- Waiōrea Tari / Waioteao: Level 1 (7) ---
    makeSpace("Waihanga Rua", "Waiōrea Tari / Waioteao", "Level 1", "Ngā Puna o Waiōrea", "Verified Level 1 learning space in Waiōrea Tari / Waioteao."),
    makeSpace("Waihanga Tahi", "Waiōrea Tari / Waioteao", "Level 1", "Ngā Puna o Waiōrea", "Verified Level 1 learning space in Waiōrea Tari / Waioteao."),
    makeSpace("Waioteao Ruma Hui", "Waiōrea Tari / Waioteao", "Level 1", "Meeting & Study Room", "Verified Level 1 meeting room (Ruma Hui) in Waiōrea Tari / Waioteao."),
    makeSpace("Wairua Rua", "Waiōrea Tari / Waioteao", "Level 1", "Ngā Puna o Waiōrea", "Verified Level 1 learning space in Waiōrea Tari / Waioteao."),
    makeSpace("Wairua Tahi", "Waiōrea Tari / Waioteao", "Level 1", "Ngā Puna o Waiōrea", "Verified Level 1 learning space in Waiōrea Tari / Waioteao."),
    makeSpace("Waiata Rua", "Waiōrea Tari / Waioteao", "Level 1", "Ngā Puna o Waiōrea", "Verified Level 1 learning space in Waiōrea Tari / Waioteao."),
    makeSpace("Waiata Tahi", "Waiōrea Tari / Waioteao", "Level 1", "Ngā Puna o Waiōrea", "Verified Level 1 learning space in Waiōrea Tari / Waioteao."),

    // --- Waiōrea Tari / Waioteao: Level 2 (5) ---
    makeSpace("Waikanae", "Waiōrea Tari / Waioteao", "Level 2", "Ngā Puna o Waiōrea", "Verified Level 2 learning space in Waiōrea Tari / Waioteao."),
    makeSpace("Waimarie Rua", "Waiōrea Tari / Waioteao", "Level 2", "Ngā Puna o Waiōrea", "Verified Level 2 learning space in Waiōrea Tari / Waioteao."),
    makeSpace("Waimarie Tahi", "Waiōrea Tari / Waioteao", "Level 2", "Ngā Puna o Waiōrea", "Verified Level 2 learning space in Waiōrea Tari / Waioteao."),
    makeSpace("Waipuna", "Waiōrea Tari / Waioteao", "Level 2", "Ngā Puna o Waiōrea", "Verified Level 2 learning space in Waiōrea Tari / Waioteao."),
    makeSpace("Waitangi", "Waiōrea Tari / Waioteao", "Level 2", "Ngā Puna o Waiōrea", "Verified Level 2 learning space in Waiōrea Tari / Waioteao.")
  ];

  window.STUDYHUB_SCHOOLS = {
    wscw: {
      id: "wscw",
      name: "Western Springs College / Ngā Puna o Waiōrea",
      shortName: "WSCW",
      region: "Tāmaki Makaurau, Auckland",
      website: "https://westernsprings.school.nz/",
      hasCampusFinder: true,
      hasCoursePlanner: true,
      note: "Includes official WSCW & Ngā Puna o Waiōrea course book data (Years 11 to 13) and the verified school space directory.",
      locations: WSCW_LOCATIONS
    },
    general: {
      id: "general",
      name: "All Aotearoa New Zealand Schools",
      shortName: "General NCEA",
      region: "Aotearoa New Zealand",
      website: "https://www.nzqa.govt.nz/",
      hasCampusFinder: false,
      hasCoursePlanner: false,
      note: "General NCEA mode covering national NZQA Achievement Standards, practice, exams, and study resources without school-specific spaces.",
      locations: []
    }
  };
})();
