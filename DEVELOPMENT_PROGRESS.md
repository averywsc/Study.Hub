# Study.Hub Development Progress & Implementation Checklist

## Audit & Integration Summary

- **Primary Repository**: `C:\Users\Avery\Documents\GitHub\Study.Hub` (static GitHub Pages compatible under `/Study.Hub/`)
- **Integrated Repository**: `C:\Users\Avery\Documents\GitHub\nceaexp` (WSCW NCEA Guide — all 106 official Western Springs College / Ngā Puna o Waiōrea courses, 404 course standard entries, credit planner, N0-E8 grade scale explorer, Certificate & Course Endorsement calculators, UE Rank Score calculator, rules accordions, and 23-term NCEA glossary fully unified into Study.Hub)
- **Complete NCEA Subjects Expansion**: All **67 official NZQA NCEA subjects** across all Learning Areas (English & Literacy, Mathematics & Statistics, Sciences, Social Sciences & Commerce, Technology, The Arts, Health & Physical Education, Learning Languages, and Te Marautanga o Aotearoa & Māori) integrated with dynamic `subject.html?id=...` pages alongside all 8 preserved legacy subject pages (`math.html`..`economics.html`).

## Implementation Checklist

Statuses: `Not started` | `In progress` | `Implemented` | `Tested` | `Blocked`

| Stage | Feature / Component | Status | Notes |
| --- | --- | --- | --- |
| 1 | Audit Study.Hub codebase & live website | Tested | Verified all files + live `averywsc.github.io/Study.Hub/` |
| 1 | Audit nceaexp codebase & WSCW data | Tested | Inspected all 5 files, 106 courses, 404 standards |
| 1 | Verify external resource URLs & NZQA metadata | Tested | Verified URLs via HTTP & official NZQA references |
| 2 | Integrate `wscw-data.js` into `js/data/wscw-courses.js` | Tested | 106 official WSCW courses unified into curriculum & search |
| 2 | Integrate WSCW NCEA Guide (`ncea-guide.html` + `ncea-guide-page.js`) | Tested | Persistent timetable planner, N0-E8 scale, Endorsements, UE Rank Score, Glossary |
| 3 | Complete NCEA Curriculum & All 67 Official Subjects (`all-subjects.js` + `curriculum.js`) | Tested | 67 NZQA subjects, 362 unique standards, 59 full learning guides, Current & Historical L1-L3 & Scholarship |
| 3 | Curriculum Browser (`curriculum.html`), `subject.html` & 8 legacy Subject Pages | Tested | Learning Area filters, search, level filters, save persistence, official NZQA links |
| 4 | Dedicated Standard Learning Pages (`standard.html` + `standard-page.js`) | Tested | Subject-adaptive layout, SVG diagrams, Guided Learn completion, Worked Examples, Practice, Exam Prep, Progress |
| 5 | Central Question Bank & Study Guides (`questions.js`, `questions-stem.js`, `questions-humanities.js`) | Tested | 182 Study.Hub Practice questions (21-26 per core subject across strands like Algebra, Calculus, Statistics & Probability), 8 Subject Study Guides, 7 Technique Guides |
| 5 | Subject-First Learning & Practice System (`practice.html` + `practice-page.js`) | Tested | Subject Pill Rail, Strand Filters, Subject Study Guides & Revision Suggestions, Diagnostics, Adaptive Practice & Mastery, Timed Exam Mode, Techniques |
| 6 | Upgraded Student Dashboard (`index.html` + `dashboard.js`) | Tested | Level switcher, Continue Learning, Saved/Recent, Weak Topics, Customise My Subjects (all 67), JSON progress export |
| 7 | Extensible School System (`js/data/schools.js`) | Tested | Western Springs College / Ngā Puna o Waiōrea + All NZ Schools mode |
| 7 | WSCW School & Group Finder (`group-finder.html` + `group-finder-page.js`) | Tested | All 63 WSCW school spaces by building & floor + preserved live PHP/MySQL study groups, Timer, Prompts, Admin login |
| 8 | Searchable Resource Hub (`resources.html` + `js/data/resources.js`) | Tested | 36 verified NZ & global study tools (including NotebookLM, Anki, Notion, Symbolab, Google Scholar, Connected Papers, Grammarly, Pomofocus) + all 67 NCEA subject libraries |
| 9 | Teacher Studio (`teacher.html` + `teacher-page.js`) | Tested | Role passcode gate, Classes, Assignments, Snapshot Progress Analytics, Assessment Builder + Exam launch |
| 10 | Platform-Wide Search (`js/core/search.js` + `js/core/shell.js`) | Tested | Ctrl+K modal across all 67 subjects, 362 standards, topics, 182 questions, 63 WSCW spaces, 36 resources, WSCW courses, glossary & pages |
| 10 | Brand Identity (Kōtare Bird Mark), Portfolio Link & Theme Parity | Tested | Geometric NZ Kōtare bird favicon/emblem, portfolio link (`https://averybeuth.xyz/`), DM Sans, Deep Navy + Light parity, zero console errors, zero em dashes |
| 11 | End-to-End QA & Final Polish Pass | Tested | All 9 desktop/mobile suites + visual polish re-verification passed |
| 11 | Push / Deploy to GitHub Pages remote | Blocked (local tool) | `git` is not on PATH; local repo ready to push via GitHub Desktop to publish to `https://averywsc.github.io/Study.Hub/` |

## Technical Notes & External Dependencies
- **GitHub Pages Deployment**: All asset and route paths are strictly relative and were verified under `http://127.0.0.1:8765/Study.Hub/` to match `https://averywsc.github.io/Study.Hub/`. Publishing the updated local files to GitHub Pages requires pushing the commit (e.g. via GitHub Desktop).
- **Teacher Multi-User Sync**: Because GitHub Pages serves static files only, Teacher Studio persists locally in `localStorage` and supports JSON snapshot import/export and shareable Timed Exam URLs (`practice.html?exam=...`). School-wide multi-teacher login and live student submission sync require connecting an authenticated backend (such as Supabase, Firebase, or a school server).
