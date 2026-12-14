/* ==========================================================================
   Study.Hub Student Dashboard Controller (index.html)
   Calm, low-cognitive-load home screen with 3 clear zones:
   1. Focused Hero (NCEA level + primary action + perched Kōtare mascot)
   2. Two Signature Portals (Learn & Revise / Practice & School)
   3. My Subjects + Compact Focus Row (Continue, Saved/Weak, Progress & WSCW)
   ========================================================================== */

(function () {
  "use strict";

  const esc = (s) => (window.StudyHubUI ? window.StudyHubUI.escapeHtml(s) : String(s == null ? "" : s));

  function initDashboard() {
    const root = document.getElementById("dashboardRoot");
    if (!root || !window.StudyHubStore || !window.STUDYHUB_CURRICULUM) return;

    const store = window.StudyHubStore;
    const cur = window.STUDYHUB_CURRICULUM;
    const Q = window.STUDYHUB_QUESTIONS;

    function render() {
      const profile = store.getProfile();
      const prog = store.getProgress();
      const school = (window.STUDYHUB_SCHOOLS && window.STUDYHUB_SCHOOLS[profile.schoolId]) || { name: "Aotearoa New Zealand" };

      const attemptsArr = Object.values(prog.questionAttempts);
      const totalAttempts = attemptsArr.reduce((a, b) => a + b.attempts, 0);
      const totalCorrect = attemptsArr.reduce((a, b) => a + b.correctCount, 0);
      const accuracyPct = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;
      const lessonsDone = Object.keys(prog.completedLessons).length;

      const lastRecent = prog.recentStandards[0];
      const recommendedStarter =
        cur.standards.find((s) => s.isCoreGuide && s.level === profile.nceaLevel) ||
        cur.standards.find((s) => s.isCoreGuide && s.level === "L2");

      const weakTopics = Object.values(prog.topicStats)
        .filter((t) => t.attempts > 0 && t.correct / t.attempts < 0.75)
        .sort((a, b) => a.correct / a.attempts - b.correct / b.attempts)
        .slice(0, 3);

      const savedStdObjects = prog.savedStandards.map((code) => cur.getStandard(code)).filter(Boolean);
      const lvlLabel = profile.nceaLevel === "Scholarship" ? "NZ Scholarship" : "NCEA " + profile.nceaLevel.replace("L", "Level ");
      const authUser = window.StudyHubAuth ? window.StudyHubAuth.getCurrentUser() : null;
      const displayName = profile.name || (authUser ? authUser.name : "");

      // Check student's next pinned 2026 exam if any
      let nextExamBadge = "";
      if (window.STUDYHUB_EXAM_TIMETABLE_2026 && store.getMyExams) {
        const myIds = store.getMyExams();
        if (myIds.length) {
          const upcoming = window.STUDYHUB_EXAM_TIMETABLE_2026.exams
            .filter((e) => myIds.includes(e.id))
            .map((e) => {
              const p = e.date.split("-").map(Number);
              const t = e.time.split(":").map(Number);
              return Object.assign({ ts: new Date(p[0], p[1] - 1, p[2], t[0], t[1]).getTime() }, e);
            })
            .filter((e) => e.ts > Date.now() - 10800000)
            .sort((a, b) => a.ts - b.ts)[0];
          if (upcoming) {
            const days = Math.max(0, Math.floor((upcoming.ts - Date.now()) / 86400000));
            const dayTxt = days === 0 ? "today" : days === 1 ? "tomorrow" : "in " + days + "d";
            nextExamBadge = `<a href="ncea-guide.html#timetable" class="pill pill-a" style="text-decoration:none;">Next exam: ${esc(upcoming.subject)} (${dayTxt})</a>`;
          }
        }
      }

      const primaryCta = lastRecent
        ? { href: "standard.html?code=" + encodeURIComponent(lastRecent.code), label: "Resume " + lastRecent.code }
        : { href: "practice.html?subject=math", label: "Start Practising" };

      const streakInfo = store.getStudyStreak ? store.getStudyStreak() : { streakDays: 0, todayCount: 0, dailyGoal: 5 };
      const streakBadge = streakInfo.streakDays > 0 ? `<span class="pill pill-a tabular">${streakInfo.streakDays}d streak</span>` : "";

      root.innerHTML = `
        <!-- Zone 1: Calm Hero Banner -->
        <section class="dash-hero">
          <div class="dash-hero-main">
            <div class="dash-hero-kicker">
              <span class="pill pill-accent">${esc(school.shortName || school.name)}</span>
              <span class="pill pill-level">${esc(lvlLabel)}</span>
              ${streakBadge}
              ${nextExamBadge}
            </div>
            <h1>${displayName ? "Welcome back, " + esc(displayName) : "Study calm, study sharp."}</h1>
            <p class="dash-hero-sub">All ${cur.subjects.length} NCEA subjects, strand-based practice, timed exams, and study guides in one quiet workspace.</p>
            <div class="dash-hero-actions">
              <a href="${primaryCta.href}" class="btn btn-primary">${esc(primaryCta.label)}</a>
              <a href="curriculum.html?level=${encodeURIComponent(profile.nceaLevel)}" class="btn btn-secondary">Browse ${esc(lvlLabel)}</a>
              <div class="segmented" role="group" aria-label="Select your NCEA level" style="margin-left:auto;">
                <button type="button" class="seg-btn ${profile.nceaLevel === "L1" ? "active" : ""}" data-set-lvl="L1">L1</button>
                <button type="button" class="seg-btn ${profile.nceaLevel === "L2" ? "active" : ""}" data-set-lvl="L2">L2</button>
                <button type="button" class="seg-btn ${profile.nceaLevel === "L3" ? "active" : ""}" data-set-lvl="L3">L3</button>
                <button type="button" class="seg-btn ${profile.nceaLevel === "Scholarship" ? "active" : ""}" data-set-lvl="Scholarship">Schol</button>
              </div>
            </div>
          </div>
        </section>

        <!-- Zone 2: Two Signature Study Portals -->
        <section class="split-layout">
          <div class="split-panel panel-resources">
            <span class="panel-kicker">Learn &amp; Revise</span>
            <h2>Subjects &amp; Study Resources</h2>
            <p>Achievement standard guides, worked examples, NZQA past papers, and 36 verified study tools including NotebookLM and Desmos.</p>
            <div class="panel-actions">
              <a href="curriculum.html?level=${encodeURIComponent(profile.nceaLevel)}" class="panel-btn">Open Subjects</a>
              <a href="resources.html" class="panel-btn-outline">Resource Hub</a>
            </div>
          </div>
          <div class="split-panel panel-finder">
            <span class="panel-kicker">Practise &amp; Collaborate</span>
            <h2>Strand Practice &amp; School Spaces</h2>
            <p>Drill 182 questions by subject and strand, sit a timed mock exam, or find study groups and Western Springs school rooms.</p>
            <div class="panel-actions">
              <a href="practice.html" class="panel-btn">Start Practice</a>
              <a href="group-finder.html" class="panel-btn-outline">Groups &amp; School</a>
            </div>
          </div>
        </section>

        <!-- Zone 3: My Subjects (Clean, Uncrowded Grid) -->
        <section class="section-block">
          <div class="section-head-row">
            <div>
              <h2 class="section-heading">My Subjects</h2>
              <span class="muted-note">Pinned for quick access. Customise from all ${cur.subjects.length} official NCEA subjects anytime.</span>
            </div>
            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm" id="customiseSubjectsBtn">Customise</button>
              <a href="curriculum.html" class="text-link">All ${cur.subjects.length} subjects</a>
            </div>
          </div>
          <div class="subject-grid">
            ${(profile.subjects && profile.subjects.length ? profile.subjects : ["math", "biology", "history", "english", "physics", "chemistry", "economics", "geography"])
              .map((id) => cur.subjectsById[id])
              .filter(Boolean)
              .map((s) => {
                const subjStds = cur.getBySubject(s.id);
                const coreStds = subjStds.filter((st) => st.isCoreGuide);
                const totalLessons = coreStds.reduce((acc, st) => acc + (st.learnSections || []).length, 0);
                const doneLessons = coreStds.reduce((acc, st) => acc + store.getStandardLessonProgress(st.code, (st.learnSections || []).length).done, 0);
                const subjQs = Q ? Q.getBySubject(s.id) : [];
                const doneQs = subjQs.filter((q) => prog.questionAttempts[q.id] && prog.questionAttempts[q.id].lastCorrect).length;
                const combinedTotal = totalLessons + subjQs.length;
                const pct = combinedTotal > 0 ? Math.round(((doneLessons + doneQs) / combinedTotal) * 100) : 0;

                return `
                  <a href="${s.page}" class="subject-card subject-card-rich ${s.accentClass}">
                    <div class="subject-card-top">
                      <span class="subject-name">${esc(s.name)}</span>
                      <span class="subject-code">${esc(s.code)}</span>
                    </div>
                    <div class="subject-card-meta tabular">${subjStds.length} standard${subjStds.length === 1 ? "" : "s"}${subjQs.length ? ", " + subjQs.length + " questions" : ""}</div>
                    ${
                      pct > 0
                        ? `<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                           <div class="subject-card-pct tabular">${pct}% complete</div>`
                        : `<div class="subject-card-pct">Open guide &rarr;</div>`
                    }
                  </a>`;
              })
              .join("")}
          </div>
        </section>

        <!-- Customise My Subjects Modal -->
        <div class="search-modal-overlay" id="subjectPickerModal" hidden role="dialog" aria-modal="true" aria-label="Customise My Subjects">
          <div class="search-modal" style="max-width:780px;">
            <div class="search-modal-input-row">
              <input type="search" id="subjectPickerSearch" placeholder="Search all ${cur.subjects.length} official NCEA subjects (Accounting, Digital Technologies, Drama, Te Reo Māori...)" autocomplete="off" />
              <button type="button" id="closeSubjectPickerBtn" class="btn-icon-close">Done</button>
            </div>
            <div class="search-modal-results" id="subjectPickerList" style="padding:1rem;"></div>
          </div>
        </div>

        <!-- Compact Focus Row (Only 2 Calm Cards, Zero Empty Clutter) -->
        <section class="section-block">
          <div class="grid-2">
            <div class="card">
              <div class="section-head-row" style="margin-bottom:0.75rem;">
                <h3>${lastRecent ? "Continue Studying" : "Recommended Starting Point"}</h3>
                ${savedStdObjects.length ? `<span class="pill pill-muted tabular">${savedStdObjects.length} saved</span>` : ""}
              </div>
              ${
                lastRecent
                  ? `<div class="continue-box">
                      <span class="pill pill-code">${esc(lastRecent.code)}</span>
                      <h4>${esc(lastRecent.title)}</h4>
                      <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
                        <a href="standard.html?code=${encodeURIComponent(lastRecent.code)}" class="btn btn-primary btn-sm">Resume ${esc(lastRecent.code)}</a>
                        <a href="practice.html?standard=${encodeURIComponent(lastRecent.code)}" class="btn btn-secondary btn-sm">Practice</a>
                      </div>
                    </div>`
                  : `<div class="continue-box">
                      <span class="pill pill-code">${esc(recommendedStarter.code)}</span>
                      <h4>${esc(recommendedStarter.title)}</h4>
                      <p class="muted-note" style="margin-top:4px;">Start with guided concepts, worked examples, and quick self-checks for ${esc(lvlLabel)}.</p>
                      <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap;">
                        <a href="standard.html?code=${encodeURIComponent(recommendedStarter.code)}" class="btn btn-primary btn-sm">Open Learning Page</a>
                        <a href="practice.html#diagnostic" class="btn btn-secondary btn-sm">5-Min Diagnostic</a>
                      </div>
                    </div>`
              }
              ${
                weakTopics.length
                  ? `<div style="margin-top:1.1rem; padding:0.9rem 1rem; border-radius:var(--radius-sm); background-color:var(--bg-elevated);">
                      <div class="muted-note" style="font-weight:600; margin-bottom:0.5rem;">Focus Next</div>
                      <div class="history-list">
                        ${weakTopics
                          .map(
                            (t) => `
                            <a href="standard.html?code=${encodeURIComponent(t.standard)}#practice" class="history-row link-row">
                              <span><strong>${esc(t.topic)}</strong> <span class="muted-note">(${esc(t.standard)})</span></span>
                              <span class="pill pill-warn">Review</span>
                            </a>`
                          )
                          .join("")}
                      </div>
                    </div>`
                  : savedStdObjects.length
                  ? `<div style="margin-top:1.1rem; padding:0.9rem 1rem; border-radius:var(--radius-sm); background-color:var(--bg-elevated);">
                      <div class="muted-note" style="font-weight:600; margin-bottom:0.5rem;">Saved Standards</div>
                      <div class="topic-pills">
                        ${savedStdObjects
                          .slice(0, 6)
                          .map((st) => `<a href="standard.html?code=${encodeURIComponent(st.code)}" class="pill pill-code">${esc(st.code)}</a>`)
                          .join("")}
                      </div>
                    </div>`
                  : ""
              }
            </div>

            <div class="card">
              <div class="section-head-row" style="margin-bottom:0.5rem;">
                <h3>NCEA Planning &amp; Progress</h3>
                <a href="ncea-guide.html" class="text-link">Open NCEA Guide</a>
              </div>
              <p class="muted-note">Plan WSCW courses, simulate Certificate or Course Endorsements, and calculate your University Entrance Rank Score.</p>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
                <a href="ncea-guide.html#timetable" class="btn btn-primary btn-sm">2026 Exam Timetable</a>
                <a href="ncea-guide.html#courses" class="btn btn-secondary btn-sm">Course Planner</a>
                <a href="ncea-guide.html#endorsements" class="btn btn-secondary btn-sm">Endorsements</a>
                <a href="ncea-guide.html#university" class="btn btn-secondary btn-sm">UE Rank Score</a>
              </div>
              <div class="dash-progress-strip">
                <div class="dash-stat-item">
                  <span class="dash-stat-num tabular">${streakInfo.todayCount}/${streakInfo.dailyGoal}</span>
                  <span class="dash-stat-lbl">Daily focus</span>
                </div>
                <div class="dash-stat-item">
                  <span class="dash-stat-num tabular">${attemptsArr.length}</span>
                  <span class="dash-stat-lbl">Questions tried</span>
                </div>
                <div class="dash-stat-item">
                  <span class="dash-stat-num tabular">${accuracyPct !== null ? accuracyPct + "%" : "--"}</span>
                  <span class="dash-stat-lbl">Accuracy</span>
                </div>
                <div class="dash-stat-item">
                  <span class="dash-stat-num tabular">${lessonsDone + prog.examHistory.length}</span>
                  <span class="dash-stat-lbl">Lessons &amp; exams</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;

      // Wire level buttons
      root.querySelectorAll("[data-set-lvl]").forEach((btn) => {
        btn.addEventListener("click", () => {
          store.updateProfile({ nceaLevel: btn.dataset.setLvl });
          if (window.StudyHubUI) window.StudyHubUI.showToast("Switched to " + (btn.dataset.setLvl === "Scholarship" ? "Scholarship" : "NCEA Level " + btn.dataset.setLvl.replace("L", "")));
          render();
        });
      });

      // Customise My Subjects Modal (All 67 NCEA Subjects)
      const customBtn = document.getElementById("customiseSubjectsBtn");
      const pickerModal = document.getElementById("subjectPickerModal");
      const pickerSearch = document.getElementById("subjectPickerSearch");
      const pickerList = document.getElementById("subjectPickerList");
      const closePicker = document.getElementById("closeSubjectPickerBtn");

      if (customBtn && pickerModal) {
        let selectedSet = new Set(profile.subjects && profile.subjects.length ? profile.subjects : ["math", "biology", "history", "english", "physics", "chemistry", "economics", "geography"]);

        const renderPickerList = () => {
          const q = (pickerSearch.value || "").trim().toLowerCase();
          const areas = cur.learningAreas || [];
          const byArea = new Map();
          cur.subjects.forEach((s) => {
            if (q && !(s.name + " " + s.area + " " + s.code).toLowerCase().includes(q)) return;
            if (!byArea.has(s.area)) byArea.set(s.area, []);
            byArea.get(s.area).push(s);
          });

          const orderedAreas = areas.filter((a) => byArea.has(a));
          byArea.forEach((_, k) => { if (!orderedAreas.includes(k)) orderedAreas.push(k); });

          if (!orderedAreas.length) {
            pickerList.innerHTML = `<div class="search-empty">No matching NCEA subjects found.</div>`;
            return;
          }

          pickerList.innerHTML = orderedAreas
            .map((area) => {
              const items = byArea.get(area);
              return `
                <div style="margin-bottom:1rem;">
                  <div style="font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.04em; color:var(--text-muted); margin-bottom:0.45rem;">${esc(area)} (${items.length})</div>
                  <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
                    ${items
                      .map((s) => {
                        const on = selectedSet.has(s.id);
                        return `<button type="button" class="chip-btn ${on ? "active" : ""}" data-toggle-subj="${esc(s.id)}">${on ? "✓ " : ""}${esc(s.name)}</button>`;
                      })
                      .join("")}
                  </div>
                </div>`;
            })
            .join("");

          pickerList.querySelectorAll("[data-toggle-subj]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const id = btn.dataset.toggleSubj;
              if (selectedSet.has(id)) {
                if (selectedSet.size > 1) selectedSet.delete(id);
              } else {
                selectedSet.add(id);
              }
              store.updateProfile({ subjects: Array.from(selectedSet) });
              renderPickerList();
            });
          });
        };

        customBtn.addEventListener("click", () => {
          pickerModal.hidden = false;
          document.body.classList.add("modal-open");
          pickerSearch.value = "";
          renderPickerList();
          setTimeout(() => pickerSearch.focus(), 20);
        });
        const finishPicker = () => {
          pickerModal.hidden = true;
          document.body.classList.remove("modal-open");
          render();
        };
        closePicker.addEventListener("click", finishPicker);
        pickerModal.addEventListener("click", (e) => {
          if (e.target === pickerModal) finishPicker();
        });
        pickerSearch.addEventListener("input", renderPickerList);
      }

      if (window.StudyHubUI && window.StudyHubUI.decorateHeaderMascots) {
        window.StudyHubUI.decorateHeaderMascots();
      }
    }

    document.addEventListener("studyhub:school-changed", render);
    render();
  }

  document.addEventListener("DOMContentLoaded", initDashboard);
})();
