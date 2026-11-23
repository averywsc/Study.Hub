/* ==========================================================================
   Study.Hub Student Dashboard Controller (index.html)
   Purposeful learning overview, NCEA level switcher, continue learning,
   subject shortcuts with live progress, saved/recent standards, weak topics,
   and actionable next steps.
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

      // Determine Continue Learning target
      const lastRecent = prog.recentStandards[0];
      const recommendedStarter =
        cur.standards.find((s) => s.isCoreGuide && s.level === profile.nceaLevel) ||
        cur.standards.find((s) => s.isCoreGuide && s.level === "L2");

      // Topics needing attention (accuracy < 75%)
      const weakTopics = Object.values(prog.topicStats)
        .filter((t) => t.attempts > 0 && t.correct / t.attempts < 0.75)
        .sort((a, b) => a.correct / a.attempts - b.correct / b.attempts)
        .slice(0, 4);

      // Recommended next steps
      const nextSteps = [];
      if (weakTopics.length) {
        nextSteps.push({
          title: "Review " + weakTopics[0].topic,
          detail: weakTopics[0].standard + " (" + weakTopics[0].correct + "/" + weakTopics[0].attempts + " correct so far)",
          href: "standard.html?code=" + encodeURIComponent(weakTopics[0].standard) + "#learn",
          cta: "Open Lesson"
        });
      }
      if (!prog.diagnostics.length) {
        nextSteps.push({
          title: "Take a quick Diagnostic Assessment",
          detail: "Pinpoint strengths and priority revision topics in under 5 minutes.",
          href: "practice.html#diagnostic",
          cta: "Start Diagnostic"
        });
      }
      if (recommendedStarter && (!lastRecent || lastRecent.code !== recommendedStarter.code)) {
        nextSteps.push({
          title: "Explore " + recommendedStarter.code + " (" + recommendedStarter.level + ")",
          detail: recommendedStarter.title,
          href: "standard.html?code=" + encodeURIComponent(recommendedStarter.code),
          cta: "Start Standard"
        });
      }
      if (profile.schoolId === "wscw") {
        nextSteps.push({
          title: "Plan your WSCW credits & UE Rank Score",
          detail: "Check internal/external splits, endorsements, and University Entrance.",
          href: "ncea-guide.html",
          cta: "Open NCEA Guide"
        });
      }

      const savedStdObjects = prog.savedStandards.map((code) => cur.getStandard(code)).filter(Boolean);

      root.innerHTML = `
        <!-- Welcome & Profile Header -->
        <section class="dash-hero">
          <div class="dash-hero-main">
            <div class="dash-hero-kicker">
              <span class="pill pill-accent">${esc(school.name)}</span>
              <span class="pill pill-level">${profile.nceaLevel === "Scholarship" ? "NZ Scholarship" : "NCEA " + esc(profile.nceaLevel.replace("L", "Level "))}</span>
            </div>
            <h1>${profile.name ? "Welcome back, " + esc(profile.name) : "Welcome to Study.Hub"}</h1>
            <p class="dash-hero-sub">Your unified NCEA learning platform for all ${cur.subjects.length} subjects, guided lessons, strand practice, timed exams, and study groups.</p>
            <div class="dash-mascot-quote">
              <strong>Kōtare:</strong>
              <span>${
                totalAttempts > 0
                  ? "Nice momentum! You have completed " + totalAttempts + " practice attempt" + (totalAttempts === 1 ? "" : "s") + (accuracyPct != null ? " (" + accuracyPct + "% accuracy)" : "") + "."
                  : "Ready for " + (profile.nceaLevel === "Scholarship" ? "NZ Scholarship" : "NCEA " + esc(profile.nceaLevel.replace("L", "Level "))) + "? Try a subject strand drill or a 5-minute diagnostic."
              }</span>
            </div>
          </div>
          <div class="dash-hero-controls">
            <div class="segmented" role="group" aria-label="Select your NCEA level">
              <button type="button" class="seg-btn ${profile.nceaLevel === "L1" ? "active" : ""}" data-set-lvl="L1">Level 1</button>
              <button type="button" class="seg-btn ${profile.nceaLevel === "L2" ? "active" : ""}" data-set-lvl="L2">Level 2</button>
              <button type="button" class="seg-btn ${profile.nceaLevel === "L3" ? "active" : ""}" data-set-lvl="L3">Level 3</button>
              <button type="button" class="seg-btn ${profile.nceaLevel === "Scholarship" ? "active" : ""}" data-set-lvl="Scholarship">Scholarship</button>
            </div>
            <div class="dash-hero-mini-actions">
              <button type="button" class="btn btn-ghost btn-sm" id="editStudentNameBtn">${profile.name ? "Edit Name" : "Set Your Name"}</button>
              <button type="button" class="btn btn-secondary btn-sm" id="exportProgressBtn">Export Progress JSON</button>
            </div>
          </div>
        </section>

        <!-- Primary Study Portals (Preserving Study.Hub Signature Split Identity) -->
        <section class="split-layout">
          <div class="split-panel panel-resources">
            <span class="panel-kicker">Learn &amp; Revise</span>
            <h2>Curriculum &amp; Resource Hub</h2>
            <p>Full NCEA Levels 1 to 3 and Scholarship standard learning pages, worked examples, NZQA papers, and curated NZ study tools.</p>
            <div class="panel-actions">
              <a href="curriculum.html?level=${encodeURIComponent(profile.nceaLevel)}" class="panel-btn">Browse Curriculum</a>
              <a href="resources.html" class="panel-btn-outline">Resource Hub</a>
            </div>
          </div>
          <div class="split-panel panel-finder">
            <span class="panel-kicker">Collaborate &amp; Practise</span>
            <h2>Group Finder &amp; Exam Practice</h2>
            <p>Find study groups or Western Springs College learning spaces, run diagnostics, or sit a timed NCEA practice exam.</p>
            <div class="panel-actions">
              <a href="group-finder.html" class="panel-btn">Groups &amp; School</a>
              <a href="practice.html" class="panel-btn-outline">Practice &amp; Exams</a>
            </div>
          </div>
        </section>

        <!-- Purposeful Progress Snapshot -->
        <section class="section-block">
          <div class="grid-4">
            <div class="metric-card">
              <div class="metric-val tabular">${lessonsDone}</div>
              <div class="metric-lbl">Guided lesson sections completed</div>
            </div>
            <div class="metric-card">
              <div class="metric-val tabular">${attemptsArr.length}</div>
              <div class="metric-lbl">Unique questions attempted${accuracyPct !== null ? " (" + accuracyPct + "% accuracy)" : ""}</div>
            </div>
            <div class="metric-card">
              <div class="metric-val tabular">${savedStdObjects.length}</div>
              <div class="metric-lbl">Saved achievement standards</div>
            </div>
            <div class="metric-card">
              <div class="metric-val tabular">${prog.examHistory.length}</div>
              <div class="metric-lbl">Timed practice exams finished</div>
            </div>
          </div>
        </section>

        <!-- Continue Learning & Recommended Next Steps -->
        <section class="section-block">
          <div class="grid-2">
            <div class="card">
              <div class="section-head-row">
                <h3>Continue Learning</h3>
                ${lastRecent ? `<span class="muted-note">Last visited ${store.formatShortDate(lastRecent.visitedAt)}</span>` : ""}
              </div>
              ${
                lastRecent
                  ? `<div class="continue-box">
                      <span class="pill pill-code">${esc(lastRecent.code)}</span>
                      <h4>${esc(lastRecent.title)}</h4>
                      <p class="muted-note">Pick up right where you left off in your guided learning sections and topic practice.</p>
                      <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap;">
                        <a href="standard.html?code=${encodeURIComponent(lastRecent.code)}" class="btn btn-primary btn-sm">Resume ${esc(lastRecent.code)}</a>
                        <a href="practice.html?standard=${encodeURIComponent(lastRecent.code)}" class="btn btn-secondary btn-sm">Practice Questions</a>
                      </div>
                    </div>`
                  : `<div class="continue-box">
                      <span class="pill pill-code">${esc(recommendedStarter.code)}</span>
                      <h4>${esc(recommendedStarter.title)}</h4>
                      <p class="muted-note">Recommended starting standard for ${profile.nceaLevel === "Scholarship" ? "NZ Scholarship" : "NCEA " + esc(profile.nceaLevel.replace("L", "Level "))}.</p>
                      <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap;">
                        <a href="standard.html?code=${encodeURIComponent(recommendedStarter.code)}" class="btn btn-primary btn-sm">Open Learning Page</a>
                        <a href="practice.html#diagnostic" class="btn btn-secondary btn-sm">Run Diagnostic First</a>
                      </div>
                    </div>`
              }
            </div>

            <div class="card">
              <h3>Recommended Next Steps</h3>
              <div class="history-list" style="margin-top:12px;">
                ${nextSteps
                  .slice(0, 3)
                  .map(
                    (ns) => `
                    <div class="history-row">
                      <div>
                        <strong>${esc(ns.title)}</strong>
                        <div class="muted-note">${esc(ns.detail)}</div>
                      </div>
                      <a href="${ns.href}" class="btn btn-secondary btn-sm">${esc(ns.cta)}</a>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- Preserved & Customisable My Subjects Grid (All 66 Official NCEA Subjects Available) -->
        <section class="section-block">
          <div class="section-head-row">
            <div>
              <h2 class="section-heading">My Subjects</h2>
              <span class="muted-note">Pin any of Aotearoa's ${cur.subjects.length} official NCEA subjects to your personal dashboard.</span>
            </div>
            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm" id="customiseSubjectsBtn">Customise My Subjects (${cur.subjects.length})</button>
              <a href="curriculum.html" class="text-link">Browse all ${cur.subjects.length} subjects</a>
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
                    <div class="subject-card-meta tabular">${subjStds.length} standard${subjStds.length === 1 ? "" : "s"}${subjQs.length ? ", " + subjQs.length + " practice Qs" : ""}</div>
                    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                    <div class="subject-card-pct tabular">${pct > 0 ? pct + "% completed" : "Open subject"}</div>
                  </a>`;
              })
              .join("")}
          </div>
        </section>

        <!-- Customise My Subjects Modal (All 66 Official NCEA Subjects) -->
        <div class="search-modal-overlay" id="subjectPickerModal" hidden role="dialog" aria-modal="true" aria-label="Customise My Subjects">
          <div class="search-modal" style="max-width:780px;">
            <div class="search-modal-input-row">
              <input type="search" id="subjectPickerSearch" placeholder="Search all ${cur.subjects.length} official NCEA subjects (Accounting, Digital Technologies, Drama, Te Reo Māori...)" autocomplete="off" />
              <button type="button" id="closeSubjectPickerBtn" class="btn-icon-close">Done</button>
            </div>
            <div class="search-modal-results" id="subjectPickerList" style="padding:1rem;"></div>
          </div>
        </div>

        <!-- Saved Standards, Recently Visited & Topics Needing Attention -->
        <section class="section-block">
          <div class="grid-3">
            <div class="card">
              <div class="section-head-row">
                <h3>Saved Standards</h3>
                <a href="curriculum.html" class="text-link">Add more</a>
              </div>
              ${
                savedStdObjects.length
                  ? `<div class="history-list" style="margin-top:12px;">
                      ${savedStdObjects
                        .slice(0, 6)
                        .map(
                          (st) => `
                          <a href="standard.html?code=${encodeURIComponent(st.code)}" class="history-row link-row">
                            <div>
                              <strong>${esc(st.code)}</strong>
                              <div class="muted-note">${esc(st.title.slice(0, 52))}${st.title.length > 52 ? "..." : ""}</div>
                            </div>
                            <span class="pill pill-level">${esc(st.level)}</span>
                          </a>`
                        )
                        .join("")}
                    </div>`
                  : `<p class="muted-note" style="margin-top:10px;">Save any achievement standard from the Curriculum or a Standard page to pin it here for daily revision.</p>`
              }
            </div>

            <div class="card">
              <h3>Recently Visited</h3>
              ${
                prog.recentStandards.length
                  ? `<div class="history-list" style="margin-top:12px;">
                      ${prog.recentStandards
                        .slice(0, 6)
                        .map(
                          (r) => `
                          <a href="standard.html?code=${encodeURIComponent(r.code)}" class="history-row link-row">
                            <div>
                              <strong>${esc(r.code)}</strong>
                              <div class="muted-note">${esc(r.title.slice(0, 48))}${r.title.length > 48 ? "..." : ""}</div>
                            </div>
                            <span class="muted-note">${store.formatShortDate(r.visitedAt)}</span>
                          </a>`
                        )
                        .join("")}
                    </div>`
                  : `<p class="muted-note" style="margin-top:10px;">Standards you open will appear here so you can return to them in one click.</p>`
              }
            </div>

            <div class="card">
              <h3>Topics Needing Attention</h3>
              ${
                weakTopics.length
                  ? `<div class="history-list" style="margin-top:12px;">
                      ${weakTopics
                        .map(
                          (t) => `
                          <a href="standard.html?code=${encodeURIComponent(t.standard)}#practice" class="history-row link-row">
                            <div>
                              <strong>${esc(t.topic)}</strong>
                              <div class="muted-note">${esc(t.standard)} (${t.correct}/${t.attempts} correct)</div>
                            </div>
                            <span class="pill pill-warn">Review</span>
                          </a>`
                        )
                        .join("")}
                    </div>`
                  : `<p class="muted-note" style="margin-top:10px;">No flagged weak topics yet. Complete a diagnostic or practice set to identify areas that need extra revision.</p>`
              }
            </div>
          </div>
        </section>

        <!-- WSCW NCEA Guide Integration Highlight + Recent Activity -->
        <section class="section-block">
          <div class="grid-2">
            <div class="card">
              <span class="pill pill-accent">Integrated WSCW NCEA Tools</span>
              <h3 style="margin-top:10px;">Courses, Endorsements &amp; University Entrance</h3>
              <p class="muted-note" style="margin:8px 0 14px;">Explore all 106 official Western Springs College &amp; Ngā Puna o Waiōrea courses (Years 11 to 13), simulate Certificate and Course Endorsements, calculate your UE Rank Score out of 320, and search the NCEA glossary.</p>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <a href="ncea-guide.html#courses" class="btn btn-primary btn-sm">WSCW Course Planner</a>
                <a href="ncea-guide.html#endorsements" class="btn btn-secondary btn-sm">Endorsement Simulator</a>
                <a href="ncea-guide.html#university" class="btn btn-secondary btn-sm">UE Rank Score</a>
              </div>
            </div>

            <div class="card">
              <h3>Recent Study Activity</h3>
              ${
                prog.activityLog.length
                  ? `<div class="history-list" style="margin-top:12px;">
                      ${prog.activityLog
                        .slice(0, 5)
                        .map(
                          (a) => `
                          <div class="history-row">
                            <div>
                              <strong>${esc(a.title)}</strong>
                              <div class="muted-note">${esc(a.detail)}</div>
                            </div>
                            <span class="muted-note">${store.formatShortDate(a.timestamp)}</span>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : `<p class="muted-note" style="margin-top:10px;">Your completed lessons, diagnostics, and timed practice exams will be logged here automatically.</p>`
              }
            </div>
          </div>
        </section>
      `;

      // Wire level buttons
      root.querySelectorAll("[data-set-lvl]").forEach((btn) => {
        btn.addEventListener("click", () => {
          store.updateProfile({ nceaLevel: btn.dataset.setLvl });
          render();
        });
      });

      // Wire student name editor
      document.getElementById("editStudentNameBtn").addEventListener("click", () => {
        const current = store.getProfile().name || "";
        const entered = window.prompt("Enter your first name (stored only on this browser):", current);
        if (entered !== null) {
          store.updateProfile({ name: entered.trim().slice(0, 40) });
          render();
        }
      });

      // Customise My Subjects Modal (All 66 Official NCEA Subjects)
      const pickerBtn = document.getElementById("customiseSubjectsBtn");
      const pickerModal = document.getElementById("subjectPickerModal");
      const pickerSearch = document.getElementById("subjectPickerSearch");
      const pickerList = document.getElementById("subjectPickerList");
      const closePicker = document.getElementById("closeSubjectPickerBtn");

      function renderPickerList() {
        const chosen = new Set(store.getProfile().subjects || []);
        const q = (pickerSearch.value || "").trim().toLowerCase();
        const groups = new Map();
        cur.subjects.forEach((s) => {
          if (q && !(s.name + " " + s.code + " " + s.group).toLowerCase().includes(q)) return;
          if (!groups.has(s.group)) groups.set(s.group, []);
          groups.get(s.group).push(s);
        });
        let html = "";
        groups.forEach((list, grp) => {
          html += `<div style="margin-bottom:1.1rem;"><div class="settings-label" style="margin-bottom:0.5rem;">${esc(grp)}</div><div class="room-chip-grid">`;
          list.forEach((s) => {
            const on = chosen.has(s.id);
            html += `<button type="button" class="room-chip ${on ? "selected" : ""}" data-pick-subj="${esc(s.id)}"><span class="room-chip-name">${esc(s.name)}</span><span class="room-chip-cat">${esc(s.code)}${on ? " (Pinned)" : ""}</span></button>`;
          });
          html += `</div></div>`;
        });
        pickerList.innerHTML = html || `<div class="search-empty">No matching NCEA subjects.</div>`;
        pickerList.querySelectorAll("[data-pick-subj]").forEach((b) => {
          b.addEventListener("click", () => {
            const curSet = new Set(store.getProfile().subjects || []);
            if (curSet.has(b.dataset.pickSubj)) curSet.delete(b.dataset.pickSubj);
            else curSet.add(b.dataset.pickSubj);
            store.updateProfile({ subjects: Array.from(curSet) });
            renderPickerList();
          });
        });
      }

      if (pickerBtn && pickerModal) {
        pickerBtn.addEventListener("click", () => {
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

      // Export student snapshot JSON for Teacher Studio
      document.getElementById("exportProgressBtn").addEventListener("click", () => {
        const snapshot = store.exportStudentSnapshot();
        const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "studyhub-progress-" + (snapshot.studentName || "student").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
        a.click();
        URL.revokeObjectURL(url);
        if (window.StudyHubUI) window.StudyHubUI.showToast("Progress snapshot downloaded");
      });
    }

    document.addEventListener("studyhub:school-changed", render);
    render();
  }

  document.addEventListener("DOMContentLoaded", initDashboard);
})();
