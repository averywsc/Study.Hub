/* ==========================================================================
   Study.Hub Curriculum Explorer & Individual Subject Page Controller
   Powers curriculum.html (all 66 NCEA subjects + 350+ standards),
   subject.html?id=... (any of the 66 NCEA subjects), AND all 8 legacy
   subject pages (math.html..economics.html).
   ========================================================================== */

(function () {
  "use strict";

  const esc = (s) => (window.StudyHubUI ? window.StudyHubUI.escapeHtml(s) : String(s == null ? "" : s));

  function buildStandardCard(st, cur, store) {
    const subj = cur.subjectsById[st.subject];
    const subjLabel = subj ? subj.name : st.faculty || "NCEA";
    const accent = subj ? subj.accentClass : "border-physics";
    const isSaved = store ? store.isStandardSaved(st.code) : false;
    const lessonProg = store ? store.getStandardLessonProgress(st.code, (st.learnSections || []).length) : { done: 0, total: 0, pct: 0 };
    const qCount = window.STUDYHUB_QUESTIONS ? window.STUDYHUB_QUESTIONS.getByStandard(st.code).length : 0;

    return `
      <article class="std-card">
        <div class="std-card-head">
          <div class="std-card-badges">
            <span class="pill pill-code">${esc(st.code)}</span>
            <span class="pill pill-level">${esc(st.level)}</span>
            <span class="pill ${st.assessmentType === "External" ? "pill-ext" : "pill-int"}">${st.credits > 0 ? st.credits + " cr " : ""}${esc(st.assessmentType)}</span>
            ${st.status === "historical" ? `<span class="pill pill-warn">Historical</span>` : ""}
          </div>
          <button type="button" class="btn-save-icon ${isSaved ? "saved" : ""}" data-save-std="${esc(st.code)}" aria-label="${isSaved ? "Remove saved standard" : "Save standard"}">
            ${isSaved ? "Saved" : "Save"}
          </button>
        </div>

        <h3 class="std-card-title">
          <a href="standard.html?code=${encodeURIComponent(st.code)}">${esc(st.title)}</a>
        </h3>
        <p class="std-card-sub">${esc(subjLabel)}</p>
        <p class="std-card-desc">${esc(st.overview)}</p>

        <div class="std-card-foot">
          <div class="std-card-meta">
            ${lessonProg.total > 0 ? `<span class="tabular">${lessonProg.done}/${lessonProg.total} lessons</span>` : ""}
            ${qCount > 0 ? `<span class="tabular">${qCount} question${qCount === 1 ? "" : "s"}</span>` : ""}
          </div>
          <div class="std-card-actions">
            <a href="standard.html?code=${encodeURIComponent(st.code)}" class="btn btn-primary btn-sm">Open Guide</a>
          </div>
        </div>
      </article>
    `;
  }

  function wireSaveButtons(container) {
    const store = window.StudyHubStore;
    if (!store) return;
    container.querySelectorAll("[data-save-std]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.saveStd;
        const saved = store.toggleSavedStandard(code);
        btn.classList.toggle("saved", saved);
        btn.textContent = saved ? "Saved" : "Save";
        if (window.StudyHubUI) {
          window.StudyHubUI.showToast(saved ? code + " saved to your dashboard" : code + " removed from saved");
        }
      });
    });
  }

  function populateGroupedSubjectSelect(selectEl, subjects, includeAllLabel) {
    if (!selectEl) return;
    const groups = new Map();
    subjects.forEach((s) => {
      if (!groups.has(s.group)) groups.set(s.group, []);
      groups.get(s.group).push(s);
    });
    let html = includeAllLabel ? `<option value="all">${esc(includeAllLabel)}</option>` : "";
    groups.forEach((list, grp) => {
      html += `<optgroup label="${esc(grp)}">`;
      list.forEach((s) => {
        html += `<option value="${esc(s.id)}">${esc(s.name)}</option>`;
      });
      html += `</optgroup>`;
    });
    selectEl.innerHTML = html;
  }

  // --- Full Curriculum Explorer (curriculum.html) ---
  function initCurriculumPage() {
    const grid = document.getElementById("curriculumGrid");
    if (!grid || !window.STUDYHUB_CURRICULUM) return;

    const cur = window.STUDYHUB_CURRICULUM;
    const store = window.StudyHubStore;

    // 1. All 66 Official NCEA Subjects Directory
    const subjectRail = document.getElementById("currSubjectRail");
    const areaTabsEl = document.getElementById("currAreaTabs");
    const subjSearchEl = document.getElementById("currSubjSearch");
    const subjCountEl = document.getElementById("currSubjCount");

    if (subjectRail) {
      const areas = ["All Learning Areas", ...Array.from(new Set(cur.subjects.map((s) => s.group)))];
      let activeArea = "All Learning Areas";

      if (areaTabsEl) {
        areaTabsEl.innerHTML = areas
          .map((a, idx) => `<button type="button" class="chip-btn ${idx === 0 ? "active" : ""}" data-area-tab="${esc(a)}">${esc(a)}</button>`)
          .join("");
        areaTabsEl.querySelectorAll("[data-area-tab]").forEach((btn) => {
          btn.addEventListener("click", () => {
            areaTabsEl.querySelectorAll("[data-area-tab]").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeArea = btn.dataset.areaTab;
            renderSubjects();
          });
        });
      }

      function renderSubjects() {
        const q = subjSearchEl ? subjSearchEl.value.trim().toLowerCase() : "";
        const filteredSubjs = cur.subjects.filter((s) => {
          if (activeArea !== "All Learning Areas" && s.group !== activeArea) return false;
          if (q) {
            const hay = (s.name + " " + s.code + " " + s.group + " " + s.summary).toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        if (subjCountEl) {
          subjCountEl.textContent = filteredSubjs.length + " of " + cur.subjects.length + " official NCEA subjects";
        }

        if (!filteredSubjs.length) {
          subjectRail.innerHTML = `<div class="card empty-state" style="grid-column: 1 / -1;">No NCEA subjects match "${esc(subjSearchEl.value)}".</div>`;
          return;
        }

        subjectRail.innerHTML = filteredSubjs
          .map((s) => {
            const stdCount = cur.getBySubject(s.id).length;
            const lvls = (s.levels || []).join(", ");
            return `
              <a href="${s.page}" class="subject-card subject-card-rich ${s.accentClass}">
                <div class="subject-card-top">
                  <span class="subject-name">${esc(s.name)}</span>
                  <span class="subject-code">${esc(s.code)}</span>
                </div>
                <div class="subject-card-meta">${esc(s.group)}</div>
                <div class="subject-card-pct tabular">${esc(lvls)}${stdCount > 0 ? ", " + stdCount + (stdCount === 1 ? " standard" : " standards") : ""}</div>
              </a>`;
          })
          .join("");
      }

      if (subjSearchEl) subjSearchEl.addEventListener("input", renderSubjects);
      renderSubjects();
    }

    // 2. Standards Browser
    const searchInput = document.getElementById("currSearch");
    const levelSel = document.getElementById("currLevel");
    const subjectSel = document.getElementById("currSubject");
    const typeSel = document.getElementById("currType");
    const statusSel = document.getElementById("currStatus");
    const scopeSel = document.getElementById("currScope");
    const countEl = document.getElementById("currCount");

    populateGroupedSubjectSelect(subjectSel, cur.subjects, "All Subjects (" + cur.subjects.length + ")");

    const params = new URLSearchParams(window.location.search);
    if (params.get("level") && levelSel) levelSel.value = params.get("level");
    if (params.get("subject") && subjectSel) subjectSel.value = params.get("subject");
    if (params.get("q") && searchInput) searchInput.value = params.get("q");

    // Tab switching between Subjects (67) and Achievement Standards
    function switchCurrTab(tabId) {
      document.querySelectorAll("[data-currtab]").forEach((b) => b.classList.toggle("active", b.dataset.currtab === tabId));
      document.querySelectorAll("#curr-panel-subjects, #curr-panel-standards").forEach((p) => {
        p.classList.toggle("active", p.id === "curr-panel-" + tabId);
      });
    }
    document.querySelectorAll("[data-currtab]").forEach((btn) => {
      btn.addEventListener("click", () => switchCurrTab(btn.dataset.currtab));
    });
    if (params.get("level") || params.get("subject") || params.get("q") || window.location.hash === "#standards") {
      switchCurrTab("standards");
    }

    const currMoreBtn = document.getElementById("currMoreFiltersBtn");
    const currAdvEl = document.getElementById("currAdvFilters");
    if (currMoreBtn && currAdvEl) {
      currMoreBtn.addEventListener("click", () => {
        const nextHidden = !currAdvEl.hidden;
        currAdvEl.hidden = nextHidden;
        currMoreBtn.setAttribute("aria-expanded", String(!nextHidden));
        currMoreBtn.textContent = nextHidden ? "More Filters" : "Hide Filters";
      });
    }

    function render() {
      const q = (searchInput.value || "").trim().toLowerCase();
      const lvl = levelSel.value;
      const subj = subjectSel.value;
      const type = typeSel.value;
      const status = statusSel.value;
      const scope = scopeSel.value;

      const filtered = cur.standards.filter((st) => {
        if (scope === "guides" && !st.isCoreGuide) return false;
        if (lvl !== "all" && st.level !== lvl) return false;
        if (subj !== "all") {
          const matchesSubj = cur.getBySubject(subj).some((x) => x.code === st.code);
          if (!matchesSubj) return false;
        }
        if (type !== "all" && st.assessmentType !== type) return false;
        if (status !== "all" && st.status !== status) return false;
        if (q) {
          const hay = (st.code + " " + st.title + " " + st.overview + " " + (st.topics || []).join(" ") + " " + (st.faculty || "")).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const levelOrder = { L1: 1, L2: 2, L3: 3, Scholarship: 4 };
      filtered.sort((a, b) => {
        if (a.isCoreGuide !== b.isCoreGuide) return a.isCoreGuide ? -1 : 1;
        const la = levelOrder[a.level] || 9;
        const lb = levelOrder[b.level] || 9;
        if (la !== lb) return la - lb;
        return a.code.localeCompare(b.code);
      });

      if (countEl) {
        countEl.textContent = filtered.length + " standard" + (filtered.length === 1 ? "" : "s") + " shown";
      }

      if (!filtered.length) {
        grid.innerHTML = `<div class="card empty-state" style="grid-column: 1 / -1;">No NCEA standards match your current filters. Try switching Scope to "All Standards" or resetting filters.</div>`;
        return;
      }

      grid.innerHTML = filtered.slice(0, 80).map((st) => buildStandardCard(st, cur, store)).join("");
      wireSaveButtons(grid);
    }

    [searchInput, levelSel, subjectSel, typeSel, statusSel, scopeSel].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", render);
      el.addEventListener("change", render);
    });

    const resetBtn = document.getElementById("currResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        searchInput.value = "";
        levelSel.value = "all";
        subjectSel.value = "all";
        typeSel.value = "all";
        statusSel.value = "current";
        scopeSel.value = "guides";
        render();
      });
    }

    render();
  }

  // --- Individual Subject Pages (math.html..economics.html AND subject.html?id=...) ---
  function initSubjectPage() {
    const root = document.getElementById("subjectPageRoot");
    if (!root || !window.STUDYHUB_CURRICULUM) return;

    const params = new URLSearchParams(window.location.search);
    const subjectKey = document.body.dataset.subject || params.get("id");
    if (!subjectKey) return;

    const cur = window.STUDYHUB_CURRICULUM;
    const store = window.StudyHubStore;
    const subj = cur.subjectsById[subjectKey];

    if (!subj) {
      root.innerHTML = `
        <div class="card empty-state">
          <h2>Subject not found</h2>
          <p>We could not find subject "${esc(subjectKey)}".</p>
          <a href="curriculum.html" class="btn btn-primary" style="margin-top:12px;">Browse All ${cur.subjects.length} NCEA Subjects</a>
        </div>`;
      return;
    }

    document.title = subj.name + " | Study.Hub";

    const allStds = cur.getBySubject(subjectKey);
    const coreCount = allStds.filter((s) => s.isCoreGuide).length;
    const questions = window.STUDYHUB_QUESTIONS ? window.STUDYHUB_QUESTIONS.getBySubject(subjectKey) : [];

    // Find matching WSCW courses for this subject
    const wscwMatches = [];
    if (window.WSCW_COURSES && window.STUDYHUB_ALL_SUBJECTS) {
      ["y11", "y12", "y13"].forEach((yr) => {
        (window.WSCW_COURSES[yr] || []).forEach((c) => {
          if (window.STUDYHUB_ALL_SUBJECTS.matchWscwCourseToSubjectId(c) === subjectKey) {
            wscwMatches.push(Object.assign({ year: yr }, c));
          }
        });
      });
    }

    let activeLevel = "all";
    // If a subject has WSCW standards but no deep core guides yet, automatically show all its standards!
    let showAllWscw = coreCount === 0 && allStds.length > 0;

    function render() {
      const profile = store ? store.getProfile() : { subjects: [] };
      const isInMySubjects = (profile.subjects || []).includes(subjectKey);

      const pool = allStds.filter((st) => showAllWscw || st.isCoreGuide);
      const filtered = pool.filter((st) => activeLevel === "all" || st.level === activeLevel);

      const levelCounts = {
        all: pool.length,
        L1: pool.filter((s) => s.level === "L1").length,
        L2: pool.filter((s) => s.level === "L2").length,
        L3: pool.filter((s) => s.level === "L3").length,
        Scholarship: pool.filter((s) => s.level === "Scholarship").length
      };

      const nzqaList = allStds.filter((s) => s.nzqaYears && s.nzqaYears.length > 0);
      const nzqaSearchForSubj = "https://www.nzqa.govt.nz/ncea/assessment/search.do?query=" + encodeURIComponent(subj.name) + "&view=all&level=01";

      root.innerHTML = `
        <a href="curriculum.html" class="back-btn">Back to All ${cur.subjects.length} NCEA Subjects</a>

        <header class="subject-header ${subj.accentClass}">
          <div class="subject-header-top">
            <div>
              <div class="q-badges" style="margin-bottom:0.5rem;">
                <span class="pill pill-muted">${esc(subj.group)}</span>
                <span class="pill pill-code">${esc(subj.code)}</span>
                ${(subj.levels || []).map((l) => `<span class="pill pill-level">${esc(l)}</span>`).join("")}
              </div>
              <h1>${esc(subj.name)}</h1>
              <p class="subject-standard-tag">${esc(subj.summary)}</p>
            </div>
            <div class="subject-header-actions">
              <button type="button" class="btn ${isInMySubjects ? "btn-primary" : "btn-secondary"}" id="toggleMySubjBtn">
                ${isInMySubjects ? "In My Subjects" : "Add to My Subjects"}
              </button>
              ${questions.length ? `<a href="practice.html?subject=${encodeURIComponent(subjectKey)}" class="btn btn-primary">Practice (${questions.length} ${questions.length === 1 ? "Q" : "Qs"})</a>` : ""}
              <a href="${esc(subj.nzqaSubjectUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Official NZQA Subject Page</a>
            </div>
          </div>
        </header>

        ${
          allStds.length
            ? `
          <div class="filter-toolbar">
            <div class="segmented" role="group" aria-label="Filter by NCEA level">
              <button type="button" class="seg-btn ${activeLevel === "all" ? "active" : ""}" data-subj-lvl="all">All (${levelCounts.all})</button>
              <button type="button" class="seg-btn ${activeLevel === "L1" ? "active" : ""}" data-subj-lvl="L1">Level 1 (${levelCounts.L1})</button>
              <button type="button" class="seg-btn ${activeLevel === "L2" ? "active" : ""}" data-subj-lvl="L2">Level 2 (${levelCounts.L2})</button>
              <button type="button" class="seg-btn ${activeLevel === "L3" ? "active" : ""}" data-subj-lvl="L3">Level 3 (${levelCounts.L3})</button>
              <button type="button" class="seg-btn ${activeLevel === "Scholarship" ? "active" : ""}" data-subj-lvl="Scholarship">Scholarship (${levelCounts.Scholarship})</button>
            </div>
            ${
              coreCount > 0 && allStds.length > coreCount
                ? `<label class="toggle-check">
                    <input type="checkbox" id="toggleAllWscwStds" ${showAllWscw ? "checked" : ""} />
                    <span>Include all internal &amp; WSCW course standards (${allStds.length} total)</span>
                  </label>`
                : ""
            }
          </div>

          <section class="section-block" style="margin-top:0;">
            <div class="section-head-row">
              <h2 class="section-heading">Achievement &amp; Unit Standards</h2>
              <span class="muted-note">Open any standard for learning guidance, criteria, and official NZQA links.</span>
            </div>
            <div class="standards-grid">
              ${
                filtered.length
                  ? filtered.map((st) => buildStandardCard(st, cur, store)).join("")
                  : `<div class="card empty-state" style="grid-column: 1 / -1;">No standards at this level in the current filter. Try selecting "All" or browsing official NZQA standards below.</div>`
              }
            </div>
          </section>`
            : `
          <section class="section-block" style="margin-top:0;">
            <div class="grid-2">
              <div class="card">
                <h3>Official NZQA Standards &amp; Past Exams for ${esc(subj.name)}</h3>
                <p style="margin:8px 0 14px;">Study.Hub keeps official NZQA metadata accurate rather than inventing standards. Use the verified NZQA subject hub and assessment search below to view every current standard, assessment specification, past examination paper, and student exemplar for ${esc(subj.name)}.</p>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                  <a href="${esc(subj.nzqaSubjectUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open NZQA ${esc(subj.name)} Page</a>
                  <a href="${esc(nzqaSearchForSubj)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Search NZQA Standards</a>
                </div>
              </div>
              <div class="card">
                <h3>Study Tools &amp; Exam Techniques</h3>
                <p style="margin:8px 0 14px;">Use Study.Hub's cross-subject revision tools to prepare for ${esc(subj.name)} internal and external assessments.</p>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                  <a href="practice.html#techniques" class="btn btn-secondary btn-sm">Exam Technique Guides</a>
                  <a href="ncea-guide.html#endorsements" class="btn btn-secondary btn-sm">Endorsement Simulator</a>
                  <a href="resources.html" class="btn btn-secondary btn-sm">Resource Hub</a>
                </div>
              </div>
            </div>
          </section>`
        }

        ${
          wscwMatches.length
            ? `
          <section class="section-block">
            <div class="section-head-row">
              <h2 class="section-heading">Western Springs College / Ngā Puna o Waiōrea Courses</h2>
              <a href="ncea-guide.html#courses" class="text-link">Open full WSCW Credit Planner</a>
            </div>
            <div class="grid-3">
              ${wscwMatches
                .map(
                  (c) => `
                  <div class="card">
                    <div class="q-badges" style="margin-bottom:8px;">
                      <span class="pill pill-accent">${esc(c.year.toUpperCase())}</span>
                      <span class="pill pill-muted tabular">${c.total} credits (${c.internal} int, ${c.external} ext)</span>
                    </div>
                    <h4>${esc(c.title)}</h4>
                    <p class="muted-note" style="margin:6px 0 12px;">${esc(c.note)}</p>
                    <a href="ncea-guide.html?year=${esc(c.year)}&course=${encodeURIComponent(c.id)}#courses" class="btn btn-secondary btn-sm">View in Credit Planner</a>
                  </div>`
                )
                .join("")}
            </div>
          </section>`
            : ""
        }

        ${
          nzqaList.length
            ? `
          <section class="section-block" id="practiceSection">
            <div class="section-head-row">
              <h2 class="section-heading">Official NZQA Past Exam Papers &amp; Exemplars</h2>
              <a href="${esc(subj.nzqaSubjectUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">Browse all on NZQA</a>
            </div>
            <div class="nzqa-grid">
              ${nzqaList
                .map(
                  (st) => `
                  <div class="card nzqa-card">
                    <div class="nzqa-card-top">
                      <span class="pill pill-code">${esc(st.code)}</span>
                      <span class="pill pill-level">${esc(st.level)}</span>
                    </div>
                    <h3>${esc(st.title)}</h3>
                    ${st.nzqaYears
                      .map(
                        (y) => `
                        <div class="year-block">
                          <div class="year-label">${esc(y.year)} Official NZQA Resources</div>
                          <div class="year-links">
                            <a href="${y.exam}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Exam Paper</a>
                            ${y.formula ? `<a href="${y.formula}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Formula Sheet</a>` : ""}
                            ${y.excellence ? `<a href="${y.excellence}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Excellence Exemplar</a>` : ""}
                            ${y.merit ? `<a href="${y.merit}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Merit Exemplar</a>` : ""}
                            ${y.achieved ? `<a href="${y.achieved}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Achieved Exemplar</a>` : ""}
                          </div>
                        </div>`
                      )
                      .join("")}
                  </div>`
                )
                .join("")}
            </div>
          </section>`
            : ""
        }
      `;

      wireSaveButtons(root);

      const mySubjBtn = document.getElementById("toggleMySubjBtn");
      if (mySubjBtn && store) {
        mySubjBtn.addEventListener("click", () => {
          const curList = store.getProfile().subjects || [];
          const next = curList.includes(subjectKey)
            ? curList.filter((id) => id !== subjectKey)
            : [...curList, subjectKey];
          store.updateProfile({ subjects: next });
          if (window.StudyHubUI) {
            window.StudyHubUI.showToast(next.includes(subjectKey) ? subj.name + " added to My Subjects" : subj.name + " removed from My Subjects");
          }
          render();
        });
      }

      root.querySelectorAll("[data-subj-lvl]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeLevel = btn.dataset.subjLvl;
          render();
        });
      });

      const toggle = document.getElementById("toggleAllWscwStds");
      if (toggle) {
        toggle.addEventListener("change", () => {
          showAllWscw = toggle.checked;
          render();
        });
      }
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCurriculumPage();
    initSubjectPage();
  });
})();
