/* ==========================================================================
   Study.Hub Learning, Question Bank, Diagnostics, Adaptive Practice,
   Technique Guides & Timed Examination Mode Controller
   ========================================================================== */

(function () {
  "use strict";

  const esc = (s) => (window.StudyHubUI ? window.StudyHubUI.escapeHtml(s) : String(s == null ? "" : s));

  function gradeObjectiveAnswer(q, rawVal) {
    if (q.type === "mcq") {
      if (rawVal === "" || rawVal == null) return { answered: false, correct: false };
      return { answered: true, correct: Number(rawVal) === q.answerIndex };
    }
    if (q.type === "numeric") {
      const cleaned = String(rawVal || "").trim().replace(/[^0-9.\-+]/g, "");
      if (!cleaned) return { answered: false, correct: false };
      const num = parseFloat(cleaned);
      if (isNaN(num)) return { answered: true, correct: false };
      return { answered: true, correct: Math.abs(num - q.answer) <= (q.tolerance || 0.05) };
    }
    return { answered: String(rawVal || "").trim().length > 0, correct: null }; // Extended requires rubric/human judgement
  }

  function initPracticePage() {
    const root = document.getElementById("practiceApp");
    if (!root || !window.STUDYHUB_QUESTIONS || !window.STUDYHUB_CURRICULUM) return;

    const Q = window.STUDYHUB_QUESTIONS;
    const cur = window.STUDYHUB_CURRICULUM;
    const store = window.StudyHubStore;
    const params = new URLSearchParams(window.location.search);

    // --- Tab Switching ---
    function switchTab(tabId) {
      document.querySelectorAll(".practice-tab").forEach((b) => b.classList.toggle("active", b.dataset.ptab === tabId));
      document.querySelectorAll(".practice-panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + tabId));
      try {
        if (history.replaceState) history.replaceState(null, "", "#" + tabId);
      } catch (e) {}
    }

    document.querySelectorAll(".practice-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.ptab));
    });

    const hash = window.location.hash.replace("#", "");
    if (["bank", "flashcards", "diagnostic", "adaptive", "exam", "techniques"].includes(hash)) {
      switchTab(hash);
    }

    const openRefBtn = document.getElementById("openRefSheetBtn");
    if (openRefBtn) {
      openRefBtn.addEventListener("click", () => {
        const subjSel = document.getElementById("qbSubject");
        const activeSubj = subjSel && subjSel.value !== "all" ? subjSel.value : "math";
        if (window.StudyHubOpenReference) window.StudyHubOpenReference(activeSubj);
      });
    }

    // =========================================================================
    // 1. CENTRAL QUESTION BANK (Subject-First + Strand Filtering + Study Guides)
    // =========================================================================
    const qbSearch = document.getElementById("qbSearch");
    const qbLevel = document.getElementById("qbLevel");
    const qbSubject = document.getElementById("qbSubject");
    const qbStandard = document.getElementById("qbStandard");
    const qbDiff = document.getElementById("qbDiff");
    const qbType = document.getElementById("qbType");
    const qbList = document.getElementById("qbList");
    const qbCount = document.getElementById("qbCount");
    const qbSubjectPills = document.getElementById("qbSubjectPills");
    const qbStrandPills = document.getElementById("qbStrandPills");
    const qbStudyGuideSlot = document.getElementById("qbStudyGuideSlot");

    const CORE_ORDER = ["math", "biology", "chemistry", "physics", "english", "history", "geography", "economics"];
    const uniqueStds = Array.from(new Set(Q.items.map((i) => i.standard))).sort();
    const practiceSubjIds = Array.from(new Set(Q.items.map((i) => i.subject)));
    const practiceSubjObjs = practiceSubjIds
      .map((id) => cur.subjectsById[id])
      .filter(Boolean)
      .sort((a, b) => {
        const ai = CORE_ORDER.indexOf(a.id);
        const bi = CORE_ORDER.indexOf(b.id);
        if (ai !== -1 && bi !== -1) return ai - bi;
        if (ai !== -1) return -1;
        if (bi !== -1) return 1;
        return a.name.localeCompare(b.name);
      });

    qbSubject.innerHTML =
      `<option value="all">All Subjects (${Q.items.length})</option>` +
      practiceSubjObjs
        .map((s) => {
          const cnt = Q.items.filter((q) => q.subject === s.id).length;
          return `<option value="${esc(s.id)}">${esc(s.name)} (${cnt})</option>`;
        })
        .join("");

    let activeStrand = params.get("strand") || "all";

    if (params.get("subject") && practiceSubjIds.includes(params.get("subject"))) {
      qbSubject.value = params.get("subject");
    }
    if (params.get("level")) qbLevel.value = params.get("level");
    if (params.get("q")) {
      const targetQ = Q.getById(params.get("q"));
      if (targetQ) qbSearch.value = targetQ.standard;
    }

    let openDiagnosticFor = null;
    let openExamFor = null;

    function syncStandardsDropdown() {
      const subj = qbSubject.value;
      const pool = Q.items.filter((i) => {
        if (subj !== "all" && i.subject !== subj) return false;
        if (activeStrand !== "all" && i.strand !== activeStrand) return false;
        return true;
      });
      const stds = Array.from(new Set(pool.map((i) => i.standard))).sort();
      const prevVal = qbStandard.value;
      qbStandard.innerHTML =
        `<option value="all">All Standards (${stds.length})</option>` +
        stds.map((code) => `<option value="${esc(code)}">${esc(code)}</option>`).join("");
      if (stds.includes(prevVal)) qbStandard.value = prevVal;
      else qbStandard.value = "all";
    }

    function renderSubjectPills() {
      if (!qbSubjectPills) return;
      const curSubj = qbSubject.value;
      const pillSubjects = CORE_ORDER.map((id) => cur.subjectsById[id]).filter(Boolean);
      const html = [
        `<button type="button" class="subject-pill ${curSubj === "all" ? "active" : ""}" data-pick-subj="all">All Subjects <span class="pill-cnt tabular">${Q.items.length}</span></button>`
      ];
      pillSubjects.forEach((s) => {
        const cnt = Q.items.filter((q) => q.subject === s.id).length;
        const shortLabel = s.id === "math" ? "Mathematics" : s.name;
        html.push(
          `<button type="button" class="subject-pill ${curSubj === s.id ? "active" : ""}" data-pick-subj="${esc(s.id)}">${esc(shortLabel)} <span class="pill-cnt tabular">${cnt}</span></button>`
        );
      });
      qbSubjectPills.innerHTML = html.join("");
      qbSubjectPills.querySelectorAll("[data-pick-subj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          qbSubject.value = btn.dataset.pickSubj;
          activeStrand = "all";
          qbStandard.value = "all";
          refreshSubjectUI();
          renderQuestionBank();
        });
      });
    }

    function renderStrandPills() {
      if (!qbStrandPills) return;
      const subj = qbSubject.value;
      if (subj === "all") {
        qbStrandPills.hidden = true;
        qbStrandPills.innerHTML = "";
        return;
      }
      const strands = Q.getStrandsForSubject ? Q.getStrandsForSubject(subj) : [];
      if (!strands.length) {
        qbStrandPills.hidden = true;
        qbStrandPills.innerHTML = "";
        return;
      }
      if (activeStrand !== "all" && !strands.includes(activeStrand)) activeStrand = "all";
      const totalForSubj = Q.items.filter((q) => q.subject === subj).length;
      qbStrandPills.hidden = false;
      qbStrandPills.innerHTML =
        `<span class="strand-label">Focus Strand</span>` +
        `<button type="button" class="strand-pill ${activeStrand === "all" ? "active" : ""}" data-pick-strand="all">All Strands (${totalForSubj})</button>` +
        strands
          .map((st) => {
            const cnt = Q.items.filter((q) => q.subject === subj && q.strand === st).length;
            return `<button type="button" class="strand-pill ${activeStrand === st ? "active" : ""}" data-pick-strand="${esc(st)}">${esc(st)} (${cnt})</button>`;
          })
          .join("");

      qbStrandPills.querySelectorAll("[data-pick-strand]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeStrand = btn.dataset.pickStrand;
          qbStandard.value = "all";
          renderStrandPills();
          syncStandardsDropdown();
          renderQuestionBank();
        });
      });
    }

    let guideExpanded = false;

    const moreFiltersBtn = document.getElementById("qbMoreFiltersBtn");
    const advFiltersEl = document.getElementById("qbAdvancedFilters");
    if (moreFiltersBtn && advFiltersEl) {
      moreFiltersBtn.addEventListener("click", () => {
        const nextHidden = !advFiltersEl.hidden;
        advFiltersEl.hidden = nextHidden;
        moreFiltersBtn.setAttribute("aria-expanded", String(!nextHidden));
        moreFiltersBtn.textContent = nextHidden ? "More Filters" : "Hide Filters";
      });
    }

    function renderStudyGuideCard() {
      if (!qbStudyGuideSlot) return;
      const subj = qbSubject.value;
      if (subj === "all") {
        qbStudyGuideSlot.innerHTML = "";
        return;
      }

      const guide = Q.getGuideForSubject ? Q.getGuideForSubject(subj) : null;
      const subjObj = cur.subjectsById[subj];
      const subjName = subjObj ? subjObj.name : subj;
      if (!guide) {
        qbStudyGuideSlot.innerHTML = "";
        return;
      }

      qbStudyGuideSlot.innerHTML = `
        <article class="card study-guide-compact">
          <div class="study-guide-compact-main">
            <strong>${esc(guide.title)}</strong>
            <span>${esc(guide.tagline)}</span>
          </div>
          <div class="study-guide-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="toggleGuideBodyBtn">${guideExpanded ? "Hide Study Guide" : "Study Guide &amp; Tools"}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="guideDiagBtn">Diagnostic</button>
            <button type="button" class="btn btn-primary btn-sm" id="guideExamBtn">Timed Exam</button>
          </div>
          <div class="study-guide-expanded-body" id="studyGuideExpandedBody" ${guideExpanded ? "" : "hidden"}>
            <div class="study-guide-grid">
              <div>
                <div class="study-guide-subhead">How to Revise Effectively</div>
                <ul class="study-guide-list">
                  ${guide.howToRevise.map((tip) => `<li>${esc(tip)}</li>`).join("")}
                </ul>
              </div>
              <div>
                <div class="study-guide-subhead">Recommended Study Tools</div>
                <div class="study-guide-chips">
                  ${guide.recommendedTools
                    .map((tool) => `<a href="${esc(tool.url)}" target="_blank" rel="noopener noreferrer" class="study-guide-chip">${esc(tool.name)} &#8599;</a>`)
                    .join("")}
                  <a href="resources.html" class="study-guide-chip">All Study Tools</a>
                </div>
                <div class="study-guide-subhead">Key Achievement Standards</div>
                <div class="study-guide-chips" style="margin-bottom:0;">
                  ${guide.topStandards
                    .map((code) => `<a href="standard.html?code=${encodeURIComponent(code)}" class="pill pill-code">${esc(code)}</a>`)
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        </article>`;

      const toggleBtn = document.getElementById("toggleGuideBodyBtn");
      const bodyEl = document.getElementById("studyGuideExpandedBody");
      if (toggleBtn && bodyEl) {
        toggleBtn.addEventListener("click", () => {
          guideExpanded = !guideExpanded;
          bodyEl.hidden = !guideExpanded;
          toggleBtn.textContent = guideExpanded ? "Hide Study Guide" : "Study Guide & Tools";
        });
      }
      const gDiag = document.getElementById("guideDiagBtn");
      if (gDiag) gDiag.addEventListener("click", () => { if (openDiagnosticFor) openDiagnosticFor(subj, activeStrand); });
      const gExam = document.getElementById("guideExamBtn");
      if (gExam) gExam.addEventListener("click", () => { if (openExamFor) openExamFor(subj, activeStrand); });
    }

    function refreshSubjectUI() {
      renderSubjectPills();
      renderStrandPills();
      renderStudyGuideCard();
      syncStandardsDropdown();
    }

    refreshSubjectUI();
    if (params.get("standard") && uniqueStds.includes(params.get("standard"))) {
      qbStandard.value = params.get("standard");
    }

    function renderQuestionCard(q, prefix) {
      const pfx = prefix || "qb";
      const prev = store ? store.getProgress().questionAttempts[q.id] : null;
      const subj = cur.subjectsById[q.subject];
      const subjName = subj ? subj.name : q.subject;

      let inputHtml = "";
      if (q.type === "mcq") {
        inputHtml = `
          <div class="q-options">
            ${q.options
              .map(
                (opt, i) => `
                <label class="q-option">
                  <input type="radio" name="${pfx}_r_${esc(q.id)}" value="${i}" />
                  <span>${esc(opt)}</span>
                </label>`
              )
              .join("")}
          </div>`;
      } else if (q.type === "numeric") {
        inputHtml = `
          <div class="q-numeric-row">
            <input type="text" class="input" id="${pfx}_n_${esc(q.id)}" placeholder="Enter numeric answer..." />
            ${q.units ? `<span class="q-units">${esc(q.units)}</span>` : ""}
          </div>`;
      } else {
        inputHtml = `
          <textarea class="textarea" id="${pfx}_e_${esc(q.id)}" rows="4" placeholder="Write your answer here, then reveal the rubric and model Excellence solution to self-assess..."></textarea>
          <p class="muted-note" style="margin-top:6px;">Extended responses are evaluated using the NZQA-style rubric checklist rather than automated prose grading.</p>`;
      }

      return `
        <article class="card question-card" data-card-q="${esc(q.id)}">
          <div class="q-header">
            <div class="q-badges">
              <a href="standard.html?code=${encodeURIComponent(q.standard)}" class="pill pill-code">${esc(q.standard)}</a>
              <span class="pill pill-level">${esc(q.strand || subjName)}</span>
              <span class="pill pill-muted">${esc(q.level)} ${esc(q.difficulty)}</span>
              ${prev ? `<span class="pill ${prev.lastCorrect ? "pill-a" : "pill-warn"}">${prev.lastCorrect ? "Done" : "Retry"}</span>` : ""}
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-show-hint="${pfx}_${esc(q.id)}">Hint</button>
          </div>

          <p class="q-prompt">${esc(q.prompt)}</p>
          <div class="q-hint" id="hint_${pfx}_${esc(q.id)}" hidden>${esc(q.hint)}</div>
          ${inputHtml}

          <div class="q-actions">
            <button type="button" class="btn btn-primary btn-sm" data-submit-qb="${pfx}_${esc(q.id)}" data-qid="${esc(q.id)}">
              ${q.type === "extended" ? "Reveal Rubric & Model Answer" : "Check Answer"}
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-reset-qb="${pfx}_${esc(q.id)}" hidden>Retry</button>
          </div>

          <div class="q-feedback" id="fb_${pfx}_${esc(q.id)}" hidden></div>
        </article>
      `;
    }

    function wireQuestionCards(container, prefix, onAfterAttempt) {
      container.querySelectorAll("[data-show-hint]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const el = document.getElementById("hint_" + btn.dataset.showHint);
          if (el) el.hidden = !el.hidden;
        });
      });

      container.querySelectorAll("[data-submit-qb]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.submitQb;
          const q = Q.getById(btn.dataset.qid);
          if (!q) return;
          const fb = document.getElementById("fb_" + key);
          const resetBtn = container.querySelector('[data-reset-qb="' + key + '"]');

          if (q.type === "mcq") {
            const picked = container.querySelector('input[name="' + prefix + "_r_" + q.id + '"]:checked');
            if (!picked) {
              if (window.StudyHubUI) window.StudyHubUI.showToast("Choose an answer option first");
              return;
            }
            const res = gradeObjectiveAnswer(q, picked.value);
            if (store) store.recordQuestionAttempt(q, res.correct, q.options[Number(picked.value)]);
            fb.hidden = false;
            fb.className = "q-feedback " + (res.correct ? "fb-correct" : "fb-wrong");
            fb.innerHTML = `
              <div class="fb-title">${res.correct ? "Correct" : "Incorrect: Answer: " + esc(q.options[q.answerIndex])}</div>
              <p><strong>Worked solution:</strong> ${esc(q.workedSolution)}</p>
              <p><strong>Marking guidance:</strong> ${esc(q.markingGuidance)}</p>
              <p><strong>Common errors:</strong> ${esc(q.commonErrors)}</p>
            `;
            if (res.correct && window.StudyHubUI && window.StudyHubUI.kotareCheer) {
              window.StudyHubUI.kotareCheer("Ka pai! Correct");
            }
            if (resetBtn) resetBtn.hidden = false;
            if (onAfterAttempt) onAfterAttempt(q, res.correct);
          } else if (q.type === "numeric") {
            const inp = document.getElementById(prefix + "_n_" + q.id);
            const res = gradeObjectiveAnswer(q, inp.value);
            if (!res.answered) {
              if (window.StudyHubUI) window.StudyHubUI.showToast("Enter a numeric value first");
              return;
            }
            if (store) store.recordQuestionAttempt(q, res.correct, inp.value);
            fb.hidden = false;
            fb.className = "q-feedback " + (res.correct ? "fb-correct" : "fb-wrong");
            fb.innerHTML = `
              <div class="fb-title">${res.correct ? "Correct (" + q.answer + (q.units ? " " + esc(q.units) : "") + ")" : "Expected " + q.answer + (q.units ? " " + esc(q.units) : "")}</div>
              <p><strong>Worked solution:</strong> ${esc(q.workedSolution)}</p>
              <p><strong>Marking guidance:</strong> ${esc(q.markingGuidance)}</p>
              <p><strong>Common errors:</strong> ${esc(q.commonErrors)}</p>
            `;
            if (res.correct && window.StudyHubUI && window.StudyHubUI.kotareCheer) {
              window.StudyHubUI.kotareCheer("Nice working!");
            }
            if (resetBtn) resetBtn.hidden = false;
            if (onAfterAttempt) onAfterAttempt(q, res.correct);
          } else {
            const txt = document.getElementById(prefix + "_e_" + q.id).value.trim();
            fb.hidden = false;
            fb.className = "q-feedback fb-rubric";
            fb.innerHTML = `
              <div class="fb-title">Rubric Self-Check &amp; Model Response</div>
              <p><strong>Model answer:</strong> ${esc(q.workedSolution)}</p>
              <p><strong>Marking guidance:</strong> ${esc(q.markingGuidance)}</p>
              <p><strong>Common errors:</strong> ${esc(q.commonErrors)}</p>
              ${
                q.rubric
                  ? `<div class="rubric-box">
                      <p class="rubric-head">Tick each criterion met in your response:</p>
                      ${q.rubric.map((r, i) => `<label class="rubric-check"><input type="checkbox" data-rub="${key}" value="${i}" /><span>${esc(r)}</span></label>`).join("")}
                      <button type="button" class="btn btn-secondary btn-sm" style="margin-top:8px;" data-save-rub="${key}">Record Self-Check</button>
                    </div>`
                  : ""
              }
            `;
            const saveRub = fb.querySelector('[data-save-rub="' + key + '"]');
            if (saveRub) {
              saveRub.addEventListener("click", () => {
                const ticked = fb.querySelectorAll('input[data-rub="' + key + '"]:checked').length;
                const passed = ticked >= Math.ceil(q.rubric.length * 0.66);
                const grade = ticked === q.rubric.length ? "Excellence" : ticked >= 2 ? "Merit" : ticked === 1 ? "Achieved" : "Not Achieved";
                if (store) store.recordQuestionAttempt(q, passed, txt.slice(0, 300), grade);
                if (window.StudyHubUI) window.StudyHubUI.showToast("Saved self-check (" + grade + ")");
                if (onAfterAttempt) onAfterAttempt(q, passed);
              });
            }
          }
        });
      });

      container.querySelectorAll("[data-reset-qb]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.resetQb;
          const fb = document.getElementById("fb_" + key);
          if (fb) fb.hidden = true;
          btn.hidden = true;
        });
      });
    }

    function renderQuestionBank() {
      const q = (qbSearch.value || "").trim().toLowerCase();
      const lvl = qbLevel.value;
      const subj = qbSubject.value;
      const std = qbStandard.value;
      const diff = qbDiff.value;
      const type = qbType.value;

      const filtered = Q.items.filter((item) => {
        if (lvl !== "all" && item.level !== lvl) return false;
        if (subj !== "all" && item.subject !== subj) return false;
        if (activeStrand !== "all" && item.strand !== activeStrand) return false;
        if (std !== "all" && item.standard !== std) return false;
        if (diff !== "all" && item.difficulty !== diff) return false;
        if (type !== "all" && item.type !== type) return false;
        if (q) {
          const hay = (item.prompt + " " + item.standard + " " + item.topic + " " + (item.strand || "") + " " + item.subject + " " + item.difficulty).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const strandTag = activeStrand !== "all" ? " in " + activeStrand : "";
      qbCount.textContent = filtered.length + " practice question" + (filtered.length === 1 ? "" : "s") + strandTag;
      if (!filtered.length) {
        qbList.innerHTML = `<div class="card empty-state">No practice questions match those filters. Try widening your level, strand, or question type.</div>`;
        return;
      }

      qbList.innerHTML = filtered.map((item) => renderQuestionCard(item, "qb")).join("");
      wireQuestionCards(qbList, "qb");
    }

    if (qbSubject) {
      qbSubject.addEventListener("change", () => {
        activeStrand = "all";
        qbStandard.value = "all";
        refreshSubjectUI();
        renderQuestionBank();
      });
    }

    [qbSearch, qbLevel, qbStandard, qbDiff, qbType].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", renderQuestionBank);
      el.addEventListener("change", renderQuestionBank);
    });
    renderQuestionBank();

    // Official NZQA Past Papers archive inside Question Bank tab
    const nzqaArchive = document.getElementById("nzqaPastPapersGrid");
    if (nzqaArchive) {
      const withPapers = cur.standards.filter((s) => s.nzqaYears && s.nzqaYears.length > 0);
      nzqaArchive.innerHTML = withPapers
        .map((st) => {
          const y = st.nzqaYears[0];
          return `
            <div class="card nzqa-mini-card">
              <div class="q-badges">
                <span class="pill pill-code">${esc(st.code)}</span>
                <span class="pill pill-level">${esc(st.level)}</span>
                <span class="pill pill-muted">${esc(y.year)} NZQA</span>
              </div>
              <h4><a href="standard.html?code=${encodeURIComponent(st.code)}">${esc(st.title)}</a></h4>
              <div class="year-links">
                <a href="${y.exam}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Past Exam PDF</a>
                ${y.excellence ? `<a href="${y.excellence}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">Excellence Exemplar</a>` : ""}
                ${y.formula ? `<a href="${y.formula}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">Formula Sheet</a>` : ""}
              </div>
            </div>`;
        })
        .join("");
    }

    // =========================================================================
    // 2. DIAGNOSTIC ASSESSMENTS
    // =========================================================================
    const diagRoot = document.getElementById("diagnosticRoot");
    if (diagRoot) {
      let diagState = {
        active: false,
        subject: params.get("subject") || "all",
        strand: params.get("strand") || "all",
        questions: [],
        answers: {},
        submitted: false
      };

      openDiagnosticFor = (subj, strand) => {
        diagState.active = false;
        diagState.subject = subj || "all";
        diagState.strand = strand || "all";
        switchTab("diagnostic");
        renderDiagnostic();
      };

      function renderDiagnostic() {
        const history = store ? store.getProgress().diagnostics : [];
        if (!diagState.active) {
          const strands = diagState.subject !== "all" && Q.getStrandsForSubject ? Q.getStrandsForSubject(diagState.subject) : [];
          if (diagState.strand !== "all" && !strands.includes(diagState.strand)) diagState.strand = "all";
          diagRoot.innerHTML = `
            <div class="card">
              <h3>Test Your Current Understanding</h3>
              <p>A diagnostic checks your understanding across Achieved, Merit, and Excellence questions without time pressure, then identifies which standards and topics need focus next.</p>
              <div class="diag-setup-row">
                <label class="field-group">
                  <span>Choose subject</span>
                  <select id="diagSubjSelect" class="select">
                    <option value="all" ${diagState.subject === "all" ? "selected" : ""}>Mixed Core NCEA Diagnostic</option>
                    ${practiceSubjObjs.map((s) => `<option value="${esc(s.id)}" ${diagState.subject === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}
                  </select>
                </label>
                ${
                  strands.length
                    ? `<label class="field-group">
                        <span>Focus strand (optional)</span>
                        <select id="diagStrandSelect" class="select">
                          <option value="all" ${diagState.strand === "all" ? "selected" : ""}>All Strands</option>
                          ${strands.map((st) => `<option value="${esc(st)}" ${diagState.strand === st ? "selected" : ""}>${esc(st)}</option>`).join("")}
                        </select>
                      </label>`
                    : ""
                }
                <button type="button" class="btn btn-primary" id="startDiagBtn">Start Diagnostic</button>
              </div>
            </div>
            ${
              history.length
                ? `<div class="card" style="margin-top:20px;">
                    <h3>Recent Diagnostics</h3>
                    <div class="history-list">
                      ${history
                        .slice(0, 5)
                        .map(
                          (h) => `
                          <div class="history-row">
                            <div>
                              <strong>${esc(h.scopeLabel)}</strong>
                              <div class="muted-note">${store.formatShortDate(h.timestamp)} ${h.weakTopics && h.weakTopics.length ? "Focus next: " + esc(h.weakTopics.join(", ")) : "Solid baseline across tested topics"}</div>
                            </div>
                            <span class="pill pill-level tabular">${h.score} / ${h.total}</span>
                          </div>`
                        )
                        .join("")}
                    </div>
                  </div>`
                : ""
            }
          `;
          document.getElementById("diagSubjSelect").addEventListener("change", (e) => {
            diagState.subject = e.target.value;
            diagState.strand = "all";
            renderDiagnostic();
          });
          const strandEl = document.getElementById("diagStrandSelect");
          if (strandEl) {
            strandEl.addEventListener("change", (e) => {
              diagState.strand = e.target.value;
            });
          }
          document.getElementById("startDiagBtn").addEventListener("click", () => {
            const subj = document.getElementById("diagSubjSelect").value;
            const strandSel = document.getElementById("diagStrandSelect");
            const strand = strandSel ? strandSel.value : "all";
            const pool = Q.items.filter(
              (i) => i.type !== "extended" && (subj === "all" || i.subject === subj) && (strand === "all" || i.strand === strand)
            );
            const picked = pool.slice(0, Math.min(8, pool.length));
            if (!picked.length) {
              if (window.StudyHubUI) window.StudyHubUI.showToast("Not enough objective questions in this area yet");
              return;
            }
            diagState = { active: true, subject: subj, strand, questions: picked, answers: {}, submitted: false };
            renderDiagnostic();
          });
          return;
        }

        if (!diagState.submitted) {
          diagRoot.innerHTML = `
            <div class="card">
              <div class="section-head-row">
                <h3>Diagnostic in Progress (${diagState.questions.length} questions)</h3>
                <button type="button" class="btn btn-ghost btn-sm" id="cancelDiagBtn">Cancel</button>
              </div>
              <div class="questions-stack" style="margin-top:16px;">
                ${diagState.questions
                  .map((q, idx) => {
                    const inputHtml =
                      q.type === "mcq"
                        ? `<div class="q-options">${q.options
                            .map(
                              (opt, oi) => `
                              <label class="q-option">
                                <input type="radio" name="diag_${esc(q.id)}" value="${oi}" ${diagState.answers[q.id] === String(oi) ? "checked" : ""} />
                                <span>${esc(opt)}</span>
                              </label>`
                            )
                            .join("")}</div>`
                        : `<div class="q-numeric-row"><input type="text" class="input" data-diag-num="${esc(q.id)}" value="${esc(diagState.answers[q.id] || "")}" placeholder="Enter numeric answer..." />${q.units ? `<span class="q-units">${esc(q.units)}</span>` : ""}</div>`;
                    return `
                      <div class="diag-q-item">
                        <div class="q-badges">
                          <span class="pill pill-code">Q${idx + 1}</span>
                          <span class="pill pill-level">${esc(q.standard)}</span>
                          <span class="pill pill-muted">${esc(q.difficulty)}</span>
                          <span class="pill pill-muted">${esc(q.topic)}</span>
                        </div>
                        <p class="q-prompt">${esc(q.prompt)}</p>
                        ${inputHtml}
                      </div>`;
                  })
                  .join("")}
              </div>
              <div style="margin-top:20px; display:flex; gap:12px;">
                <button type="button" class="btn btn-primary" id="submitDiagBtn">Submit &amp; Analyse Results</button>
              </div>
            </div>
          `;

          document.getElementById("cancelDiagBtn").addEventListener("click", () => {
            diagState.active = false;
            renderDiagnostic();
          });
          diagRoot.querySelectorAll('input[type="radio"]').forEach((r) => {
            r.addEventListener("change", () => {
              const qid = r.name.replace("diag_", "");
              diagState.answers[qid] = r.value;
            });
          });
          diagRoot.querySelectorAll("[data-diag-num]").forEach((inp) => {
            inp.addEventListener("input", () => {
              diagState.answers[inp.dataset.diagNum] = inp.value;
            });
          });
          document.getElementById("submitDiagBtn").addEventListener("click", () => {
            let score = 0;
            const strongTopics = [];
            const weakTopics = [];
            const weakStandards = new Set();

            diagState.questions.forEach((q) => {
              const res = gradeObjectiveAnswer(q, diagState.answers[q.id]);
              if (store) store.recordQuestionAttempt(q, !!res.correct, diagState.answers[q.id] || "");
              if (res.correct) {
                score++;
                if (!strongTopics.includes(q.topic)) strongTopics.push(q.topic);
              } else {
                if (!weakTopics.includes(q.topic)) weakTopics.push(q.topic);
                weakStandards.add(q.standard);
              }
            });

            const baseScope =
              diagState.subject === "all"
                ? "Mixed Core NCEA"
                : (cur.subjectsById[diagState.subject] ? cur.subjectsById[diagState.subject].name : diagState.subject);
            const scopeLabel = diagState.strand && diagState.strand !== "all" ? baseScope + " (" + diagState.strand + ")" : baseScope;

            diagState.result = {
              scopeLabel,
              score,
              total: diagState.questions.length,
              strongTopics,
              weakTopics,
              weakStandards: Array.from(weakStandards)
            };
            diagState.submitted = true;
            if (store) store.recordDiagnostic(diagState.result);
            renderDiagnostic();
          });
          return;
        }

        // Diagnostic Report View
        const r = diagState.result;
        const pct = Math.round((r.score / r.total) * 100);
        diagRoot.innerHTML = `
          <div class="card">
            <div class="section-head-row">
              <div>
                <span class="pill pill-level">Diagnostic Complete</span>
                <h3 style="margin-top:8px;">${esc(r.scopeLabel)}: ${r.score} / ${r.total} (${pct}%)</h3>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="newDiagBtn">Run Another Diagnostic</button>
            </div>

            <div class="grid-2" style="margin-top:18px;">
              <div class="callout callout-good">
                <strong>Areas Looking Solid</strong>
                <p>${r.strongTopics.length ? esc(r.strongTopics.join(", ")) : "Keep practising to build confidence across these foundational topics."}</p>
              </div>
              <div class="callout callout-warn">
                <strong>Priority Areas to Review Next</strong>
                <p>${r.weakTopics.length ? esc(r.weakTopics.join(", ")) : "No missed topics in this diagnostic: step up to Excellence and Timed Exam practice."}</p>
                ${
                  r.weakStandards.length
                    ? `<div class="topic-pills" style="margin-top:10px;">
                        ${r.weakStandards.map((code) => `<a href="standard.html?code=${encodeURIComponent(code)}" class="btn btn-secondary btn-sm">Study ${esc(code)}</a>`).join("")}
                      </div>`
                    : ""
                }
              </div>
            </div>

            <div class="questions-stack" style="margin-top:20px;">
              ${diagState.questions
                .map((q) => {
                  const res = gradeObjectiveAnswer(q, diagState.answers[q.id]);
                  return `
                    <div class="q-feedback ${res.correct ? "fb-correct" : "fb-wrong"}">
                      <div class="fb-title">${esc(q.standard)} (${esc(q.topic)}): ${res.correct ? "Correct" : "Needs Review"}</div>
                      <p>${esc(q.prompt)}</p>
                      <p><strong>Explanation:</strong> ${esc(q.workedSolution)}</p>
                    </div>`;
                })
                .join("")}
            </div>
          </div>
        `;
        document.getElementById("newDiagBtn").addEventListener("click", () => {
          diagState.active = false;
          renderDiagnostic();
        });
      }

      renderDiagnostic();
    }

    // =========================================================================
    // 3. ADAPTIVE PRACTICE ENGINE & HONEST TOPIC MASTERY
    // =========================================================================
    const adaptiveRoot = document.getElementById("adaptiveRoot");
    if (adaptiveRoot) {
      const diffOrder = ["Achieved", "Merit", "Excellence", "Scholarship"];
      let targetDiffIdx = 1; // Start at Merit
      let streak = 0;
      let adaptiveSubject = "all";
      let adaptiveStrand = "all";
      let seenIds = new Set();

      function pickNextAdaptiveQuestion() {
        const attempts = store ? store.getProgress().questionAttempts : {};
        const pool = Q.items.filter(
          (q) => (adaptiveSubject === "all" || q.subject === adaptiveSubject) && (adaptiveStrand === "all" || q.strand === adaptiveStrand)
        );
        const targetDiff = diffOrder[targetDiffIdx];

        // Prefer unmastered questions at target difficulty not seen this session
        const scoreQuestion = (q) => {
          let s = 0;
          const att = attempts[q.id];
          if (!seenIds.has(q.id)) s += 20;
          if (!att) s += 12;
          else if (!att.lastCorrect) s += 15; // revisit misses
          else if (att.correctCount >= 2) s -= 25; // avoid repeating mastered questions
          if (q.difficulty === targetDiff) s += 10;
          else if (Math.abs(diffOrder.indexOf(q.difficulty) - targetDiffIdx) === 1) s += 4;
          return s;
        };

        const sorted = pool.slice().sort((a, b) => scoreQuestion(b) - scoreQuestion(a));
        return sorted[0] || null;
      }

      function renderAdaptive() {
        const nextQ = pickNextAdaptiveQuestion();
        const topicStats = store ? Object.values(store.getProgress().topicStats) : [];
        const adpStrands = adaptiveSubject !== "all" && Q.getStrandsForSubject ? Q.getStrandsForSubject(adaptiveSubject) : [];
        if (adaptiveStrand !== "all" && !adpStrands.includes(adaptiveStrand)) adaptiveStrand = "all";

        adaptiveRoot.innerHTML = `
          <div class="grid-adaptive">
            <div>
              <div class="card" style="margin-bottom:16px;">
                <div class="section-head-row">
                  <div>
                    <h3>Adaptive Practice Session</h3>
                    <p class="muted-note">Automatically adjusts between Achieved, Merit, and Excellence based on your accuracy and avoids repeating already mastered items.</p>
                  </div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <select id="adaptiveSubjSel" class="select" aria-label="Adaptive subject">
                      <option value="all">All Subjects</option>
                      ${practiceSubjObjs.map((s) => `<option value="${esc(s.id)}" ${adaptiveSubject === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}
                    </select>
                    ${
                      adpStrands.length
                        ? `<select id="adaptiveStrandSel" class="select" aria-label="Adaptive strand">
                            <option value="all" ${adaptiveStrand === "all" ? "selected" : ""}>All Strands</option>
                            ${adpStrands.map((st) => `<option value="${esc(st)}" ${adaptiveStrand === st ? "selected" : ""}>${esc(st)}</option>`).join("")}
                          </select>`
                        : ""
                    }
                  </div>
                </div>
                <div class="adaptive-status-bar">
                  <span class="pill pill-level">Current target: ${esc(diffOrder[targetDiffIdx])}</span>
                  <span class="pill pill-muted tabular">Streak: ${streak}</span>
                  <button type="button" class="btn btn-secondary btn-sm" id="nextAdaptiveBtn">Next Recommended Question</button>
                </div>
              </div>

              <div id="adaptiveQuestionSlot">
                ${nextQ ? renderQuestionCard(nextQ, "adp") : `<div class="card empty-state">No questions available for this subject filter.</div>`}
              </div>
            </div>

            <aside class="card">
              <h3>Topic Mastery Tracker</h3>
              <p class="muted-note" style="margin-bottom:14px;">Mastery requires 3+ attempts across difficulty levels. Early results are clearly labelled as early evidence.</p>
              <div class="mastery-list">
                ${
                  topicStats.length
                    ? topicStats
                        .sort((a, b) => a.correct / Math.max(1, a.attempts) - b.correct / Math.max(1, b.attempts))
                        .slice(0, 10)
                        .map((st) => {
                          const m = store.getTopicMasteryLevel(st);
                          return `
                            <div class="mastery-item">
                              <div class="mastery-top">
                                <strong>${esc(st.topic)}</strong>
                                <span class="pill pill-mastery-${m.tier}">${esc(m.label)}</span>
                              </div>
                              <div class="muted-note">${esc(st.standard)} (${esc(m.detail)})</div>
                              <div class="progress-track"><div class="progress-fill tier-${m.tier}" style="width:${m.pct}%"></div></div>
                            </div>`;
                        })
                        .join("")
                    : `<p class="muted-note">Attempt questions in Practice, Diagnostics, or Adaptive mode to populate your topic mastery tracker.</p>`
                }
              </div>
            </aside>
          </div>
        `;

        document.getElementById("adaptiveSubjSel").addEventListener("change", (e) => {
          adaptiveSubject = e.target.value;
          adaptiveStrand = "all";
          seenIds.clear();
          renderAdaptive();
        });

        const adpStrandSel = document.getElementById("adaptiveStrandSel");
        if (adpStrandSel) {
          adpStrandSel.addEventListener("change", (e) => {
            adaptiveStrand = e.target.value;
            seenIds.clear();
            renderAdaptive();
          });
        }

        document.getElementById("nextAdaptiveBtn").addEventListener("click", () => {
          if (nextQ) seenIds.add(nextQ.id);
          renderAdaptive();
        });

        if (nextQ) {
          wireQuestionCards(document.getElementById("adaptiveQuestionSlot"), "adp", (q, isCorrect) => {
            seenIds.add(q.id);
            if (isCorrect) {
              streak++;
              if (streak >= 2 && targetDiffIdx < diffOrder.length - 1) {
                targetDiffIdx++;
                streak = 0;
                if (window.StudyHubUI) window.StudyHubUI.showToast("Stepping up to " + diffOrder[targetDiffIdx] + " difficulty");
              }
            } else {
              streak = 0;
              if (targetDiffIdx > 0) {
                targetDiffIdx--;
                if (window.StudyHubUI) window.StudyHubUI.showToast("Adjusting to " + diffOrder[targetDiffIdx] + " to reinforce foundations");
              }
            }
          });
        }
      }

      renderAdaptive();
    }

    // =========================================================================
    // 4. TIMED EXAMINATION MODE (Supports Teacher Custom Assessments too!)
    // =========================================================================
    const examRoot = document.getElementById("examRoot");
    if (examRoot) {
      let examTimerId = null;
      let examState = {
        phase: "setup", // setup | running | review | results
        title: "",
        questions: [],
        durationSec: 1200,
        remainingSec: 1200,
        currentIdx: 0,
        answers: {},
        flagged: new Set(),
        rubricChecks: {}
      };

      function stopExamTimer() {
        if (examTimerId) {
          clearInterval(examTimerId);
          examTimerId = null;
        }
      }

      function formatClock(sec) {
        const s = Math.max(0, sec);
        const m = Math.floor(s / 60);
        const r = s % 60;
        return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
      }

      function launchExam(title, questionList, minutes) {
        stopExamTimer();
        examState = {
          phase: "running",
          title,
          questions: questionList,
          durationSec: minutes * 60,
          remainingSec: minutes * 60,
          currentIdx: 0,
          answers: {},
          flagged: new Set(),
          rubricChecks: {}
        };
        examTimerId = setInterval(() => {
          examState.remainingSec--;
          const clock = document.getElementById("examClockVal");
          if (clock) {
            clock.textContent = formatClock(examState.remainingSec);
            clock.classList.toggle("clock-warn", examState.remainingSec <= 300);
          }
          if (examState.remainingSec <= 0) {
            stopExamTimer();
            finishExam();
          }
        }, 1000);
        renderExam();
      }

      function finishExam() {
        stopExamTimer();
        examState.phase = "results";

        let objTotal = 0;
        let objCorrect = 0;
        let extCount = 0;

        examState.questions.forEach((q) => {
          const val = examState.answers[q.id];
          if (q.type === "extended") {
            extCount++;
          } else {
            objTotal++;
            const res = gradeObjectiveAnswer(q, val);
            if (res.correct) objCorrect++;
            if (store) store.recordQuestionAttempt(q, !!res.correct, String(val || ""));
          }
        });

        const summaryText =
          (objTotal > 0 ? objCorrect + "/" + objTotal + " auto-marked correct" : "") +
          (extCount > 0 ? (objTotal > 0 ? ", " : "") + extCount + " extended response(s) for rubric review" : "");

        if (store) {
          store.recordExamResult({
            title: examState.title,
            totalQuestions: examState.questions.length,
            objCorrect,
            objTotal,
            extCount,
            timeUsedSec: examState.durationSec - examState.remainingSec,
            summaryText
          });
        }
        renderExam();
      }

      let examSetupSubject = params.get("subject") || "all";
      let examSetupStrand = params.get("strand") || "all";

      openExamFor = (subj, strand) => {
        stopExamTimer();
        examState.phase = "setup";
        examSetupSubject = subj || "all";
        examSetupStrand = strand || "all";
        switchTab("exam");
        renderExam();
      };

      function renderExam() {
        const dockEl = document.getElementById("kotareDock");
        if (dockEl) dockEl.classList.toggle("exam-quiet", examState.phase === "running");
        const history = store ? store.getProgress().examHistory : [];

        if (examState.phase === "setup") {
          const teacherAssessments = store ? store.getTeacherData().assessments : [];
          const examStrands = examSetupSubject !== "all" && Q.getStrandsForSubject ? Q.getStrandsForSubject(examSetupSubject) : [];
          if (examSetupStrand !== "all" && !examStrands.includes(examSetupStrand)) examSetupStrand = "all";
          const examStdsPool = Q.items.filter(
            (i) => (examSetupSubject === "all" || i.subject === examSetupSubject) && (examSetupStrand === "all" || i.strand === examSetupStrand)
          );
          const examStds = Array.from(new Set(examStdsPool.map((i) => i.standard))).sort();

          examRoot.innerHTML = `
            <div class="grid-2">
              <div class="card">
                <h3>Configure a Timed Practice Exam</h3>
                <p class="muted-note" style="margin-bottom:16px;">Simulates NCEA examination conditions with a live countdown timer, question navigator, review screen before submission, reliable objective marking, and rubric self-evaluation for extended writing.</p>

                <div class="form-stack">
                  <label class="field-group">
                    <span>Subject</span>
                    <select id="examSubjSel" class="select">
                      <option value="all" ${examSetupSubject === "all" ? "selected" : ""}>Mixed NCEA Paper</option>
                      ${practiceSubjObjs.map((s) => `<option value="${esc(s.id)}" ${examSetupSubject === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}
                    </select>
                  </label>
                  ${
                    examStrands.length
                      ? `<label class="field-group">
                          <span>Strand / Focus Topic (optional)</span>
                          <select id="examStrandSel" class="select">
                            <option value="all" ${examSetupStrand === "all" ? "selected" : ""}>All Strands</option>
                            ${examStrands.map((st) => `<option value="${esc(st)}" ${examSetupStrand === st ? "selected" : ""}>${esc(st)}</option>`).join("")}
                          </select>
                        </label>`
                      : ""
                  }
                  <label class="field-group">
                    <span>Specific Standard (optional)</span>
                    <select id="examStdSel" class="select">
                      <option value="all">All standards in chosen focus</option>
                      ${examStds.map((c) => `<option value="${esc(c)}" ${params.get("standard") === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
                    </select>
                  </label>
                  <label class="field-group">
                    <span>Time Limit (minutes)</span>
                    <select id="examTimeSel" class="select">
                      <option value="10">10 minutes (Quick Sprint)</option>
                      <option value="20" selected>20 minutes (Standard Practice)</option>
                      <option value="45">45 minutes (Full Section)</option>
                      <option value="60">60 minutes (Extended Paper)</option>
                    </select>
                  </label>
                  <button type="button" class="btn btn-primary" id="startExamBtn">Start Timed Examination</button>
                </div>
              </div>

              <div class="card">
                <h3>Custom Teacher Assessments &amp; Exam History</h3>
                ${
                  teacherAssessments.length
                    ? `<p class="muted-note" style="margin-bottom:10px;">Launch a practice assessment created in Teacher Studio:</p>
                       <div class="history-list" style="margin-bottom:18px;">
                         ${teacherAssessments
                           .map(
                             (a) => `
                             <div class="history-row">
                               <div>
                                 <strong>${esc(a.title)}</strong>
                                 <div class="muted-note">${a.questionIds.length} questions (${a.minutes} min)</div>
                               </div>
                               <button type="button" class="btn btn-secondary btn-sm" data-launch-custom="${esc(a.id)}">Start</button>
                             </div>`
                           )
                           .join("")}
                       </div>`
                    : `<p class="muted-note" style="margin-bottom:16px;">Custom assessments built in the Teacher Studio appear here and can also be launched via shared links.</p>`
                }

                <h4>Recent Completed Exams</h4>
                ${
                  history.length
                    ? `<div class="history-list" style="margin-top:10px;">
                        ${history
                          .slice(0, 5)
                          .map(
                            (h) => `
                            <div class="history-row">
                              <div>
                                <strong>${esc(h.title)}</strong>
                                <div class="muted-note">${store.formatShortDate(h.timestamp)} ${esc(h.summaryText)}</div>
                              </div>
                              <span class="pill pill-muted tabular">${Math.max(1, Math.round((h.timeUsedSec || 60) / 60))} min</span>
                            </div>`
                          )
                          .join("")}
                      </div>`
                    : `<p class="muted-note" style="margin-top:8px;">No timed exams completed yet.</p>`
                }
              </div>
            </div>
          `;

          document.getElementById("examSubjSel").addEventListener("change", (e) => {
            examSetupSubject = e.target.value;
            examSetupStrand = "all";
            renderExam();
          });
          const examStrandSelEl = document.getElementById("examStrandSel");
          if (examStrandSelEl) {
            examStrandSelEl.addEventListener("change", (e) => {
              examSetupStrand = e.target.value;
              renderExam();
            });
          }

          document.getElementById("startExamBtn").addEventListener("click", () => {
            const subj = document.getElementById("examSubjSel").value;
            const strandEl = document.getElementById("examStrandSel");
            const strand = strandEl ? strandEl.value : "all";
            const std = document.getElementById("examStdSel").value;
            const mins = Number(document.getElementById("examTimeSel").value) || 20;

            let pool = Q.items.filter((i) => {
              if (std !== "all") return i.standard === std;
              if (subj !== "all" && i.subject !== subj) return false;
              if (strand !== "all" && i.strand !== strand) return false;
              return true;
            });
            if (!pool.length) pool = Q.items.slice(0, 8);
            const subjName = subj !== "all" && cur.subjectsById[subj] ? cur.subjectsById[subj].name : "Mixed NCEA";
            const title =
              std !== "all"
                ? std + " Practice Examination"
                : strand !== "all"
                  ? subjName + " (" + strand + ") Practice Examination"
                  : subj !== "all"
                    ? subjName + " Practice Examination"
                    : "Mixed NCEA Practice Examination";
            launchExam(title, pool.slice(0, 10), mins);
          });

          examRoot.querySelectorAll("[data-launch-custom]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const found = teacherAssessments.find((a) => a.id === btn.dataset.launchCustom);
              if (!found) return;
              const qList = found.questionIds.map((id) => Q.getById(id)).filter(Boolean);
              if (!qList.length) return;
              launchExam(found.title, qList, found.minutes || 20);
            });
          });
          return;
        }

        if (examState.phase === "running") {
          const q = examState.questions[examState.currentIdx];
          const curVal = examState.answers[q.id] != null ? examState.answers[q.id] : "";
          const isFlagged = examState.flagged.has(q.id);

          let inputHtml = "";
          if (q.type === "mcq") {
            inputHtml = `
              <div class="q-options">
                ${q.options
                  .map(
                    (opt, i) => `
                    <label class="q-option">
                      <input type="radio" name="exam_q_opt" value="${i}" ${String(curVal) === String(i) ? "checked" : ""} />
                      <span>${esc(opt)}</span>
                    </label>`
                  )
                  .join("")}
              </div>`;
          } else if (q.type === "numeric") {
            inputHtml = `
              <div class="q-numeric-row">
                <input type="text" class="input" id="examNumericInput" value="${esc(curVal)}" placeholder="Type your numeric answer..." />
                ${q.units ? `<span class="q-units">${esc(q.units)}</span>` : ""}
              </div>`;
          } else {
            const wc = curVal.trim() ? curVal.trim().split(/\s+/).length : 0;
            inputHtml = `
              <textarea class="textarea" id="examTextInput" rows="7" placeholder="Write your complete structured exam response...">${esc(curVal)}</textarea>
              <div class="muted-note" id="examWordCount" style="margin-top:6px;">Word count: ${wc}</div>`;
          }

          examRoot.innerHTML = `
            <div class="exam-shell">
              <div class="exam-topbar card">
                <div>
                  <strong>${esc(examState.title)}</strong>
                  <div class="muted-note">Question ${examState.currentIdx + 1} of ${examState.questions.length} (Hints hidden under exam conditions)</div>
                </div>
                <div class="exam-topbar-right">
                  <div class="exam-clock tabular ${examState.remainingSec <= 300 ? "clock-warn" : ""}" id="examClockVal">${formatClock(examState.remainingSec)}</div>
                  <button type="button" class="btn btn-secondary btn-sm" id="examToReviewBtn">Review &amp; Submit</button>
                </div>
              </div>

              <div class="exam-body-grid">
                <div class="card">
                  <div class="q-header">
                    <div class="q-badges">
                      <span class="pill pill-code">Question ${examState.currentIdx + 1}</span>
                      <span class="pill pill-level">${esc(q.standard)}</span>
                      <span class="pill pill-muted">${esc(q.difficulty)}</span>
                      <span class="pill pill-muted">${q.type === "extended" ? "Extended Response" : q.type === "numeric" ? "Calculation" : "Multiple Choice"}</span>
                    </div>
                    <button type="button" class="btn ${isFlagged ? "btn-primary" : "btn-ghost"} btn-sm" id="flagQBtn">
                      ${isFlagged ? "Flagged for Review" : "Flag for Review"}
                    </button>
                  </div>

                  <p class="q-prompt" style="margin:14px 0 18px;">${esc(q.prompt)}</p>
                  ${inputHtml}

                  <div class="exam-nav-footer">
                    <button type="button" class="btn btn-secondary btn-sm" id="examPrevBtn" ${examState.currentIdx === 0 ? "disabled" : ""}>Previous</button>
                    ${
                      examState.currentIdx < examState.questions.length - 1
                        ? `<button type="button" class="btn btn-primary btn-sm" id="examNextBtn">Next Question</button>`
                        : `<button type="button" class="btn btn-primary btn-sm" id="examReviewLastBtn">Review Before Submitting</button>`
                    }
                  </div>
                </div>

                <aside class="card">
                  <h4>Question Navigator</h4>
                  <div class="exam-nav-grid">
                    ${examState.questions
                      .map((item, idx) => {
                        const ans = String(examState.answers[item.id] || "").trim().length > 0;
                        const flg = examState.flagged.has(item.id);
                        return `<button type="button" class="exam-nav-pill ${idx === examState.currentIdx ? "current" : ""} ${ans ? "answered" : ""} ${flg ? "flagged" : ""}" data-jump-q="${idx}">${idx + 1}</button>`;
                      })
                      .join("")}
                  </div>
                  <div class="exam-legend">
                    <span><i class="leg-dot answered"></i> Answered</span>
                    <span><i class="leg-dot flagged"></i> Flagged</span>
                    <span><i class="leg-dot"></i> Unanswered</span>
                  </div>
                </aside>
              </div>
            </div>
          `;

          if (q.type === "mcq") {
            examRoot.querySelectorAll('input[name="exam_q_opt"]').forEach((r) => {
              r.addEventListener("change", () => {
                examState.answers[q.id] = r.value;
              });
            });
          } else if (q.type === "numeric") {
            document.getElementById("examNumericInput").addEventListener("input", (e) => {
              examState.answers[q.id] = e.target.value;
            });
          } else {
            const ta = document.getElementById("examTextInput");
            ta.addEventListener("input", () => {
              examState.answers[q.id] = ta.value;
              const wc = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
              document.getElementById("examWordCount").textContent = "Word count: " + wc;
            });
          }

          document.getElementById("flagQBtn").addEventListener("click", () => {
            if (examState.flagged.has(q.id)) examState.flagged.delete(q.id);
            else examState.flagged.add(q.id);
            renderExam();
          });

          const prevBtn = document.getElementById("examPrevBtn");
          if (prevBtn) prevBtn.addEventListener("click", () => { examState.currentIdx--; renderExam(); });
          const nextBtn = document.getElementById("examNextBtn");
          if (nextBtn) nextBtn.addEventListener("click", () => { examState.currentIdx++; renderExam(); });
          const goReview = () => { examState.phase = "review"; renderExam(); };
          document.getElementById("examToReviewBtn").addEventListener("click", goReview);
          const revLast = document.getElementById("examReviewLastBtn");
          if (revLast) revLast.addEventListener("click", goReview);

          examRoot.querySelectorAll("[data-jump-q]").forEach((b) => {
            b.addEventListener("click", () => {
              examState.currentIdx = Number(b.dataset.jumpQ);
              renderExam();
            });
          });
          return;
        }

        if (examState.phase === "review") {
          const answeredCount = examState.questions.filter((q) => String(examState.answers[q.id] || "").trim().length > 0).length;
          examRoot.innerHTML = `
            <div class="card">
              <div class="section-head-row">
                <div>
                  <h3>Review Before Submission</h3>
                  <p class="muted-note">${answeredCount} of ${examState.questions.length} questions answered. Time remaining: <strong class="tabular" id="examClockVal">${formatClock(examState.remainingSec)}</strong></p>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" id="backToExamBtn">Return to Exam</button>
              </div>
              <div class="history-list" style="margin:18px 0;">
                ${examState.questions
                  .map((q, idx) => {
                    const ans = String(examState.answers[q.id] || "").trim().length > 0;
                    const flg = examState.flagged.has(q.id);
                    return `
                      <div class="history-row">
                        <div>
                          <strong>Question ${idx + 1}: ${esc(q.standard)} (${esc(q.topic)})</strong>
                          <div class="muted-note">${ans ? "Answered" : "Unanswered"}${flg ? ": Flagged for review" : ""}</div>
                        </div>
                        <button type="button" class="btn btn-ghost btn-sm" data-edit-q="${idx}">Edit</button>
                      </div>`;
                  })
                  .join("")}
              </div>
              <div style="display:flex; gap:12px;">
                <button type="button" class="btn btn-primary" id="confirmSubmitExamBtn">Submit Final Exam</button>
                <button type="button" class="btn btn-ghost" id="discardExamBtn">Exit Without Saving</button>
              </div>
            </div>
          `;
          document.getElementById("backToExamBtn").addEventListener("click", () => { examState.phase = "running"; renderExam(); });
          examRoot.querySelectorAll("[data-edit-q]").forEach((b) => {
            b.addEventListener("click", () => {
              examState.currentIdx = Number(b.dataset.editQ);
              examState.phase = "running";
              renderExam();
            });
          });
          document.getElementById("confirmSubmitExamBtn").addEventListener("click", finishExam);
          document.getElementById("discardExamBtn").addEventListener("click", () => {
            stopExamTimer();
            examState.phase = "setup";
            renderExam();
          });
          return;
        }

        // Results View
        let objTotal = 0, objCorrect = 0, extCount = 0;
        examState.questions.forEach((q) => {
          if (q.type === "extended") extCount++;
          else {
            objTotal++;
            if (gradeObjectiveAnswer(q, examState.answers[q.id]).correct) objCorrect++;
          }
        });

        examRoot.innerHTML = `
          <div class="card">
            <div class="section-head-row">
              <div>
                <span class="pill pill-a">Examination Submitted</span>
                <h3 style="margin-top:8px;">${esc(examState.title)}</h3>
                <p class="muted-note">Time used: ${formatClock(examState.durationSec - examState.remainingSec)} of ${formatClock(examState.durationSec)}</p>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="restartExamSetupBtn">New Practice Exam</button>
            </div>

            <div class="grid-3" style="margin:18px 0;">
              <div class="metric-card">
                <div class="metric-val tabular">${objTotal ? objCorrect + " / " + objTotal : "N/A"}</div>
                <div class="metric-lbl">Auto-marked objective questions</div>
              </div>
              <div class="metric-card">
                <div class="metric-val tabular">${objTotal ? Math.round((objCorrect / objTotal) * 100) + "%" : "Rubric"}</div>
                <div class="metric-lbl">Objective accuracy</div>
              </div>
              <div class="metric-card">
                <div class="metric-val tabular">${extCount}</div>
                <div class="metric-lbl">Extended responses (use rubric below)</div>
              </div>
            </div>

            <div class="questions-stack">
              ${examState.questions
                .map((q, idx) => {
                  const val = examState.answers[q.id];
                  if (q.type === "extended") {
                    return `
                      <div class="q-feedback fb-rubric">
                        <div class="fb-title">Q${idx + 1} (${esc(q.standard)}): Extended Response: Rubric Self-Evaluation Required</div>
                        <p><strong>Your written answer:</strong> ${val ? esc(val) : "<em>No response entered.</em>"}</p>
                        <p><strong>Model Excellence answer:</strong> ${esc(q.workedSolution)}</p>
                        <p><strong>Marking guidance:</strong> ${esc(q.markingGuidance)}</p>
                      </div>`;
                  }
                  const res = gradeObjectiveAnswer(q, val);
                  const userDisp = q.type === "mcq" ? (val !== "" && val != null ? q.options[Number(val)] : "Unanswered") : (val || "Unanswered");
                  const correctDisp = q.type === "mcq" ? q.options[q.answerIndex] : (q.answer + (q.units ? " " + q.units : ""));
                  return `
                    <div class="q-feedback ${res.correct ? "fb-correct" : "fb-wrong"}">
                      <div class="fb-title">Q${idx + 1} (${esc(q.standard)}): ${res.correct ? "Correct" : "Incorrect"}</div>
                      <p><strong>Question:</strong> ${esc(q.prompt)}</p>
                      <p><strong>Your answer:</strong> ${esc(userDisp)} | <strong>Correct answer:</strong> ${esc(correctDisp)}</p>
                      <p><strong>Worked explanation:</strong> ${esc(q.workedSolution)}</p>
                    </div>`;
                })
                .join("")}
            </div>
          </div>
        `;

        document.getElementById("restartExamSetupBtn").addEventListener("click", () => {
          examState.phase = "setup";
          renderExam();
        });
      }

      // Check if launched via Teacher Assessment share payload (?exam=...)
      const examPayload = params.get("exam");
      if (examPayload) {
        try {
          const decoded = JSON.parse(decodeURIComponent(atob(examPayload)));
          if (decoded && Array.isArray(decoded.questionIds)) {
            const qList = decoded.questionIds.map((id) => Q.getById(id)).filter(Boolean);
            if (qList.length) {
              switchTab("exam");
              launchExam(decoded.title || "Teacher Practice Assessment", qList, decoded.minutes || 20);
            } else {
              renderExam();
            }
          } else {
            renderExam();
          }
        } catch (e) {
          renderExam();
        }
      } else {
        renderExam();
      }
    }

    // =========================================================================
    // 6. SPACED-REPETITION FLASHCARDS (SRS) & CUSTOM DECKS
    // =========================================================================
    const fcRoot = document.getElementById("flashcardsRoot");
    if (fcRoot && window.STUDYHUB_FLASHCARDS) {
      let fcSubject = params.get("subject") && CORE_ORDER.includes(params.get("subject")) ? params.get("subject") : "all";
      let fcDueOnly = true;
      let fcFlipped = false;
      let fcSessionQueue = [];
      let fcCurrentId = null;

      function getAllCards() {
        const custom = store && store.getFlashcardStore ? store.getFlashcardStore().custom : [];
        return custom.concat(window.STUDYHUB_FLASHCARDS.items);
      }

      function isCardDue(card, reviews) {
        const r = reviews[card.id];
        if (!r || !r.dueAt) return true;
        return new Date(r.dueAt).getTime() <= Date.now();
      }

      function buildQueue() {
        const reviews = store && store.getFlashcardStore ? store.getFlashcardStore().reviews : {};
        const all = getAllCards().filter((c) => {
          if (fcSubject === "custom") return !!c.isCustom;
          if (fcSubject !== "all" && c.subject !== fcSubject) return false;
          return true;
        });
        const due = all.filter((c) => isCardDue(c, reviews));
        const pool = fcDueOnly && due.length ? due : all;
        fcSessionQueue = pool.map((c) => c.id);
        fcCurrentId = fcSessionQueue[0] || null;
        fcFlipped = false;
      }

      buildQueue();

      function renderFlashcards() {
        const fs = store && store.getFlashcardStore ? store.getFlashcardStore() : { reviews: {}, custom: [] };
        const allCards = getAllCards();
        const subjCards = allCards.filter((c) => {
          if (fcSubject === "custom") return !!c.isCustom;
          return fcSubject === "all" || c.subject === fcSubject;
        });
        const dueCards = subjCards.filter((c) => isCardDue(c, fs.reviews));
        const masteredCount = subjCards.filter((c) => fs.reviews[c.id] && fs.reviews[c.id].intervalDays >= 3).length;

        if (fcCurrentId && !subjCards.some((c) => c.id === fcCurrentId)) {
          buildQueue();
        }
        const currentCard = subjCards.find((c) => c.id === fcCurrentId) || null;
        const deckPills = [
          { id: "all", label: "All Decks", cnt: allCards.length },
          ...CORE_ORDER.map((id) => ({
            id,
            label: id === "math" ? "Mathematics" : (cur.subjectsById[id] ? cur.subjectsById[id].name : id),
            cnt: allCards.filter((c) => c.subject === id).length
          })),
          { id: "custom", label: "My Cards", cnt: fs.custom.length }
        ];

        fcRoot.innerHTML = `
          <div class="section-head-row">
            <div>
              <h2 class="section-heading">Spaced-Repetition Flashcards</h2>
              <p class="muted-note">Active recall decks across every core NCEA subject. Rate each card to schedule your next review automatically.</p>
            </div>
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
              <span class="pill pill-a tabular">${dueCards.length} due now</span>
              <span class="pill pill-muted tabular">${masteredCount}/${subjCards.length} strong</span>
              <button type="button" class="btn btn-secondary btn-sm" id="fcToggleModeBtn">${fcDueOnly ? "Mode: Due First" : "Mode: All Cards"}</button>
            </div>
          </div>

          <div class="subject-pill-rail" role="group" aria-label="Filter flashcard decks">
            ${deckPills
              .map(
                (d) => `<button type="button" class="subject-pill ${fcSubject === d.id ? "active" : ""}" data-fc-subj="${esc(d.id)}">${esc(d.label)} <span class="pill-cnt tabular">${d.cnt}</span></button>`
              )
              .join("")}
          </div>

          <div class="fc-layout">
            <div class="fc-stage">
              ${
                currentCard
                  ? `<button type="button" class="fc-card ${fcFlipped ? "is-back" : ""}" id="fcFlipCardBtn" aria-label="Flip flashcard">
                      <div class="fc-card-top">
                        <span class="fc-side-tag">${fcFlipped ? "Answer &amp; Explanation" : "Question / Prompt"}</span>
                        <div class="q-badges">
                          ${currentCard.standard ? `<span class="pill pill-code">${esc(currentCard.standard)}</span>` : ""}
                          <span class="pill pill-muted">${esc(currentCard.strand || currentCard.subject)}</span>
                        </div>
                      </div>
                      <div class="fc-card-body">${esc(fcFlipped ? currentCard.back : currentCard.front)}</div>
                      <div class="fc-card-foot">
                        <span>${fcFlipped ? "Rate how well you recalled this below" : "Click card or press Space to reveal answer"}</span>
                        <span class="tabular">${fcSessionQueue.length} left in queue</span>
                      </div>
                    </button>
                    ${
                      fcFlipped
                        ? `<div class="fc-rating-row">
                            <button type="button" class="fc-rate-btn fc-rate-again" data-fc-rate="again">Again <span>Review again now (1)</span></button>
                            <button type="button" class="fc-rate-btn fc-rate-good" data-fc-rate="good">Good <span>Next review in 1-3d (2)</span></button>
                            <button type="button" class="fc-rate-btn fc-rate-easy" data-fc-rate="easy">Easy <span>Next review in 4d+ (3)</span></button>
                          </div>`
                        : `<div style="display:flex; justify-content:space-between; gap:8px;">
                            <button type="button" class="btn btn-primary" id="fcRevealBtn">Show Answer</button>
                            <button type="button" class="btn btn-ghost btn-sm" id="fcSkipBtn">Skip Card</button>
                          </div>`
                    }`
                  : `<div class="card empty-state">
                      <h3>Deck complete for now!</h3>
                      <p class="muted-note" style="margin:8px 0 14px;">You have reviewed all cards in this filter. Switch to another subject, create your own custom card, or review all cards again.</p>
                      <button type="button" class="btn btn-primary btn-sm" id="fcResetDeckBtn">Study All Cards in Deck</button>
                    </div>`
              }
            </div>

            <aside class="card">
              <h3>Create a Custom Flashcard</h3>
              <p class="muted-note" style="margin:4px 0 12px;">Add quotes, definitions, or formulas from class. Saved to your browser/account.</p>
              <form id="fcCreateForm" class="form-stack">
                <label class="field-group">
                  <span>Subject</span>
                  <select id="fcNewSubj" class="select">
                    ${CORE_ORDER.map((id) => `<option value="${esc(id)}" ${fcSubject === id ? "selected" : ""}>${esc(id === "math" ? "Mathematics" : (cur.subjectsById[id] ? cur.subjectsById[id].name : id))}</option>`).join("")}
                  </select>
                </label>
                <label class="field-group">
                  <span>Front (Question or Term)</span>
                  <input type="text" id="fcNewFront" class="input" placeholder="e.g. What is Zaitsev's rule?" required />
                </label>
                <label class="field-group">
                  <span>Back (Answer)</span>
                  <textarea id="fcNewBack" class="textarea" rows="3" placeholder="e.g. In elimination, H is preferentially removed from the carbon with fewer H atoms." required></textarea>
                </label>
                <button type="submit" class="btn btn-green btn-sm">Add to Deck</button>
              </form>

              ${
                fs.custom.length
                  ? `<div style="margin-top:1.15rem;">
                      <div class="study-guide-subhead">Your Custom Cards (${fs.custom.length})</div>
                      <div class="history-list">
                        ${fs.custom
                          .slice(0, 5)
                          .map(
                            (c) => `
                            <div class="history-row">
                              <span style="font-size:0.84rem;">${esc(c.front.slice(0, 48))}${c.front.length > 48 ? "..." : ""}</span>
                              <button type="button" class="btn btn-ghost btn-sm" data-fc-del="${esc(c.id)}">Remove</button>
                            </div>`
                          )
                          .join("")}
                      </div>
                    </div>`
                  : ""
              }
            </aside>
          </div>
        `;

        fcRoot.querySelectorAll("[data-fc-subj]").forEach((btn) => {
          btn.addEventListener("click", () => {
            fcSubject = btn.dataset.fcSubj;
            buildQueue();
            renderFlashcards();
          });
        });

        const toggleModeBtn = document.getElementById("fcToggleModeBtn");
        if (toggleModeBtn) {
          toggleModeBtn.addEventListener("click", () => {
            fcDueOnly = !fcDueOnly;
            buildQueue();
            renderFlashcards();
          });
        }

        const flipFn = () => {
          fcFlipped = !fcFlipped;
          renderFlashcards();
        };
        const flipBtn = document.getElementById("fcFlipCardBtn");
        if (flipBtn) flipBtn.addEventListener("click", flipFn);
        const revBtn = document.getElementById("fcRevealBtn");
        if (revBtn) revBtn.addEventListener("click", flipFn);

        const skipBtn = document.getElementById("fcSkipBtn");
        if (skipBtn) {
          skipBtn.addEventListener("click", () => {
            if (fcSessionQueue.length > 1) {
              const first = fcSessionQueue.shift();
              fcSessionQueue.push(first);
              fcCurrentId = fcSessionQueue[0];
              fcFlipped = false;
              renderFlashcards();
            }
          });
        }

        const resetBtn = document.getElementById("fcResetDeckBtn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            fcDueOnly = false;
            buildQueue();
            renderFlashcards();
          });
        }

        fcRoot.querySelectorAll("[data-fc-rate]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (!currentCard) return;
            const rating = btn.dataset.fcRate;
            if (store && store.recordFlashcardReview) store.recordFlashcardReview(currentCard.id, rating);
            fcSessionQueue.shift();
            if (rating === "again") {
              fcSessionQueue.splice(Math.min(2, fcSessionQueue.length), 0, currentCard.id);
            } else if (rating === "easy" && window.StudyHubUI && window.StudyHubUI.kotareCheer) {
              window.StudyHubUI.kotareCheer("Locked in!");
            }
            fcCurrentId = fcSessionQueue[0] || null;
            fcFlipped = false;
            renderFlashcards();
          });
        });

        const createForm = document.getElementById("fcCreateForm");
        if (createForm) {
          createForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!store || !store.addCustomFlashcard) return;
            const subj = document.getElementById("fcNewSubj").value;
            const front = document.getElementById("fcNewFront").value.trim();
            const back = document.getElementById("fcNewBack").value.trim();
            if (!front || !back) return;
            const created = store.addCustomFlashcard({ subject: subj, strand: "Custom", standard: "", front, back });
            if (window.StudyHubUI) window.StudyHubUI.showToast("Custom flashcard added");
            fcSessionQueue.unshift(created.id);
            fcCurrentId = created.id;
            fcFlipped = false;
            renderFlashcards();
          });
        }

        fcRoot.querySelectorAll("[data-fc-del]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (store && store.deleteCustomFlashcard) store.deleteCustomFlashcard(btn.dataset.fcDel);
            buildQueue();
            renderFlashcards();
          });
        });
      }

      document.addEventListener("keydown", (e) => {
        const panel = document.getElementById("panel-flashcards");
        if (!panel || !panel.classList.contains("active")) return;
        const tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (e.code === "Space") {
          e.preventDefault();
          const btn = document.getElementById("fcFlipCardBtn");
          if (btn) btn.click();
        } else if (fcFlipped && (e.key === "1" || e.key === "2" || e.key === "3")) {
          const map = { "1": "again", "2": "good", "3": "easy" };
          const rBtn = fcRoot.querySelector('[data-fc-rate="' + map[e.key] + '"]');
          if (rBtn) rBtn.click();
        }
      });

      renderFlashcards();
    }

    // =========================================================================
    // 5. TECHNIQUE-BASED PRACTICE GUIDES
    // =========================================================================
    const techGrid = document.getElementById("techniquesGrid");
    if (techGrid) {
      techGrid.innerHTML = Q.techniques
        .map(
          (t) => `
          <article class="card technique-card">
            <div class="q-badges">
              <span class="pill pill-level">${esc(t.badge)}</span>
              ${t.subjects.map((s) => `<span class="pill pill-muted">${esc(s)}</span>`).join("")}
            </div>
            <h3>${esc(t.title)}</h3>
            <p class="muted-note">${esc(t.summary)}</p>
            <ol class="tech-steps">
              ${t.steps.map((st) => `<li>${esc(st)}</li>`).join("")}
            </ol>
            <div class="ame-mini-stack">
              <div class="ame-mini ame-mini-a"><strong>Achieved:</strong> ${esc(t.comparison.achieved)}</div>
              <div class="ame-mini ame-mini-m"><strong>Merit:</strong> ${esc(t.comparison.merit)}</div>
              <div class="ame-mini ame-mini-e"><strong>Excellence:</strong> ${esc(t.comparison.excellence)}</div>
            </div>
          </article>`
        )
        .join("");
    }
  }

  document.addEventListener("DOMContentLoaded", initPracticePage);
})();
