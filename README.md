# Study.Hub

A comprehensive NCEA learning platform for Aotearoa New Zealand secondary school students, integrating achievement standard learning guides, interactive practice, timed exams, Western Springs College / Ngā Puna o Waiōrea NCEA tools, a searchable resource hub, and live study groups.

Live site: https://averywsc.github.io/Study.Hub/

## Platform Features

- **Student Dashboard (`index.html`)**: NCEA Level selector (Level 1, 2, 3, Scholarship), Continue Learning, purposeful progress metrics, saved and recently visited standards, weak-topic alerts, recommended next steps, 8 core subject shortcuts with progress bars, and student progress JSON export.
- **Complete NCEA Curriculum (`curriculum.html` & `math.html`..`economics.html`)**: Covers NCEA Level 1 (2024+ current standards plus clearly distinguished historical legacy standards), Level 2, Level 3, and New Zealand Scholarship, automatically enriched with all 106 courses and 357 unique standards from Western Springs College / Ngā Puna o Waiōrea.
- **Individual Achievement Standard Learning Pages (`standard.html?code=...`)**: Subject-adaptive layout with Overview, Achieved/Merit/Excellence criteria, Guided Learning sections with completion tracking, inline SVG visual diagrams, Formulas or Frameworks, Key Terminology, Worked Examples, inline Topic Practice, Official NZQA Past Papers & Exemplars, and personal Progress tracking.
- **Practice, Question Bank & Timed Exams (`practice.html`)**: Filterable Study.Hub Practice Question Bank (MCQ, numeric calculations, and rubric self-checked extended responses), Diagnostic Assessments, Adaptive Practice & Honest Topic Mastery, 7 Technique-Based Exam Guides, and Timed Examination Mode with countdown clock, question navigator, review screen, and results history.
- **Integrated WSCW NCEA Guide (`ncea-guide.html`)**: Full integration of `nceaexp` featuring the WSCW Course & Credits Planner (Years 11 to 13, Springs and Ngā Puna o Waiōrea pathways) with persistent timetable saving, How NCEA Works & N0-E8 Grade Scale Explorer, Certificate Endorsement Simulator, Course Endorsement Tester, University Entrance & Rank Score Calculator, NZ Scholarship guide, Rules & Policies, and Searchable NCEA Glossary.
- **Group Finder & Western Springs College Campus Spaces (`group-finder.html`)**: Extensible school configuration featuring all 63 verified Western Springs College / Ngā Puna o Waiōrea campus spaces and rooms (Campus Spaces, Ken Havill Centre Levels 1 to 3, Waiōrea Tari / Waioteao Levels 1 to 2), alongside the preserved live PHP/MySQL study group listings, post/delete controls, admin moderation panel, Pomodoro Study Timer, and subject Discussion Prompts.
- **Resource Hub (`resources.html`)**: 28 verified New Zealand and international educational websites and tools filterable by category, subject, and purpose, plus quick access to Study.Hub subject libraries.
- **Teacher Studio (`teacher.html`)**: Role-separated local teacher workspace with Class Management, Standard-aligned Assignments, Student Progress Snapshot Analytics, and a Practice Assessment Builder that generates launchable Timed Exam links.
- **Platform-Wide Search (`Ctrl+K`) & Accessibility Settings**: Instant search across subjects, standards, topics, questions, resources, campus locations, WSCW courses, glossary terms, and pages; Dark Navy & Light themes, Small/Normal/Large text sizing, and OpenDyslexic font toggle.

## Modular Architecture

All paths are relative for native GitHub Pages compatibility under `/Study.Hub/`:

- `css/style.css` — Unified design system (DM Sans, OpenDyslexic, refined Deep Navy dark theme, Light theme parity)
- `favicon.svg` — Custom Study.Hub brand mark
- `js/data/` — `wscw-courses.js`, `schools.js`, `resources.js`, `curriculum.js`, `questions.js`
- `js/core/` — `storage.js`, `search.js`, `shell.js`
- `js/pages/` — `dashboard.js`, `curriculum-page.js`, `standard-page.js`, `practice-page.js`, `ncea-guide-page.js`, `group-finder-page.js`, `resources-page.js`, `teacher-page.js`

## Backend & Hosting Notes

- Study Group listings connect to the existing PHP/MySQL backend hosted on ProjectSpace (`https://projectspace.nz/xbbhjgpp/`).
- Student progress, timetable plans, saved standards, and single-device Teacher Studio workspaces persist in `localStorage`. Multi-teacher accounts and cross-device classroom syncing require connecting an authenticated backend (such as Supabase, Firebase, or a school server) because GitHub Pages serves static files.

## Portfolio

https://averybeuth.xyz/
