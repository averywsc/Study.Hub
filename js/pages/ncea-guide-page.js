/* ==========================================================================
   Study.Hub Integrated WSCW NCEA Guide Controller (from nceaexp)
   Preserves 100% of nceaexp functionality, adds localStorage persistence for
   timetable selections, and deep-links standards to Study.Hub learning pages.
   ========================================================================== */

(function () {
  "use strict";

  const esc = (s) => (window.StudyHubUI ? window.StudyHubUI.escapeHtml(s) : String(s == null ? "" : s));

  const WSCW_STATE = {
    activeYear: "y12",
    selected: {
      y11: new Set(),
      y12: new Set(),
      y13: new Set()
    }
  };

  const YEAR_INFO = {
    y11: {
      label: "Year 11",
      targetSubjects: 6,
      bannerTitle: "Year 11 at WSCW: Two Pathways",
      bannerText:
        "Springs (mainstream) students take 6 subjects (English, Mathematics, Science, plus 3 options) on a 2-year NCEA Level 2 pathway, where each course offers one Level 2 standard (typically 2 to 6 credits, banking roughly 20 to 30 Level 2 credits before Year 12). Ngā Puna o Waiōrea students take Level 1 courses (20 credits each in Pāngarau, Pūtaiao, Te Reo Māori or Te Reo Rangatira, plus options) toward NCEA Level 1. All Year 11 students also complete the 20-credit Literacy and Numeracy Co-requisite."
    },
    y12: {
      label: "Year 12 (Level 2)",
      targetSubjects: 6,
      bannerTitle: "Year 12 (NCEA Level 2) at WSCW",
      bannerText:
        "Year 12 students take English (or Te Reo Pākehā / ESOL) plus 5 optional subjects (4 options for Waiōrea students). Most WSCW Level 2 courses offer 16 to 22 credits. Combined with any Level 2 credits banked in Year 11, you need 60 Level 2 credits plus the Co-requisite for NCEA Level 2, and 50 Merit or Excellence credits for a Certificate Endorsement."
    },
    y13: {
      label: "Year 13 (Level 3)",
      targetSubjects: 5,
      bannerTitle: "Year 13 (NCEA Level 3) at WSCW",
      bannerText:
        "Year 13 students choose 5 subjects (English must be included if you have not yet gained UE Literacy). All WSCW Level 3 courses offer at least 14 credits. Most courses require 12 Level 2 credits in that subject or HOD approval. For University Entrance, make sure at least 3 of your subjects are UE-approved with 14+ credits each."
    }
  };

  function persistPlanner() {
    if (!window.StudyHubStore) return;
    window.StudyHubStore.saveWscwPlanner({
      activeYear: WSCW_STATE.activeYear,
      selected: {
        y11: Array.from(WSCW_STATE.selected.y11),
        y12: Array.from(WSCW_STATE.selected.y12),
        y13: Array.from(WSCW_STATE.selected.y13)
      }
    });
  }

  function findCourseIdByMatch(year, substrings) {
    const list = (window.WSCW_COURSES && window.WSCW_COURSES[year]) || [];
    for (const sub of substrings) {
      const found = list.find((c) => c.title.toLowerCase().includes(sub.toLowerCase()));
      if (found) return found.id;
    }
    return null;
  }

  function loadTypicalForYear(year) {
    const presets = {
      y11: [
        ["year 11 english (11eng)"],
        ["year 11 mathematics"],
        ["year 11 science (11sci)"],
        ["year 11 business"],
        ["year 11 history"],
        ["year 11 visual art"]
      ],
      y12: [
        ["level 2 english & te reo"],
        ["level 2 advanced mathematics"],
        ["level 2 biology"],
        ["level 2 chemistry"],
        ["level 2 history"],
        ["level 2 economics"]
      ],
      y13: [
        ["level 3 english & te reo"],
        ["level 3 calculus"],
        ["level 3 biology"],
        ["level 3 chemistry"],
        ["level 3 economics"]
      ]
    };
    WSCW_STATE.selected[year].clear();
    (presets[year] || []).forEach((matchers) => {
      const id = findCourseIdByMatch(year, matchers);
      if (id) WSCW_STATE.selected[year].add(id);
    });
  }

  function switchView(viewName) {
    const tabs = document.querySelectorAll(".guide-tab");
    const panels = document.querySelectorAll(".view-panel");
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.view === viewName));
    panels.forEach((p) => p.classList.toggle("active", p.id === "view-" + viewName));
    try {
      if (history.replaceState) history.replaceState(null, "", "#" + viewName);
    } catch (e) {}
  }

  function initViewNavigation() {
    document.querySelectorAll(".guide-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        switchView(tab.dataset.view);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const hash = window.location.hash.replace("#", "");
    if (["courses", "timetable", "basics", "endorsements", "university", "rules", "links"].includes(hash)) {
      switchView(hash);
    }
  }

  function resolveStandardLink(rawCode) {
    if (!window.STUDYHUB_CURRICULUM) return null;
    const found = window.STUDYHUB_CURRICULUM.getStandard(rawCode);
    return found ? "standard.html?code=" + encodeURIComponent(found.code) : null;
  }

  let setUeSubjectsExternal = null;

  function importSelectedY13IntoRankCalculator() {
    if (!setUeSubjectsExternal || !window.WSCW_COURSES) return;
    const allY13 = window.WSCW_COURSES.y13 || [];
    const picked = allY13.filter((c) => WSCW_STATE.selected.y13.has(c.id) && c.ueApproved).slice(0, 5);
    if (!picked.length) return;

    const mapped = picked.map((c) => {
      const cr = Math.min(c.typical, 24);
      const e = Math.round(cr * 0.5);
      const m = Math.round(cr * 0.35);
      const a = Math.max(0, cr - e - m);
      return { name: c.title.replace(/^Level 3\s+/i, ""), e, m, a };
    });

    while (mapped.length < 5) {
      mapped.push({ name: "Approved Subject " + (mapped.length + 1), e: 0, m: 0, a: 0 });
    }
    setUeSubjectsExternal(mapped);
    if (window.StudyHubUI) window.StudyHubUI.showToast("Imported your WSCW Year 13 subjects");
  }

  function initWscwCoursePlanner() {
    if (!window.WSCW_COURSES) return;

    const saved = window.StudyHubStore ? window.StudyHubStore.getWscwPlanner() : null;
    if (saved && saved.selected) {
      WSCW_STATE.activeYear = saved.activeYear || "y12";
      ["y11", "y12", "y13"].forEach((yr) => {
        WSCW_STATE.selected[yr] = new Set(saved.selected[yr] || []);
      });
    } else {
      loadTypicalForYear("y11");
      loadTypicalForYear("y12");
      loadTypicalForYear("y13");
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get("year") && ["y11", "y12", "y13"].includes(params.get("year"))) {
      WSCW_STATE.activeYear = params.get("year");
    }

    const yearBtns = document.querySelectorAll("[data-year]");
    const searchInput = document.getElementById("courseSearch");
    const facultySel = document.getElementById("facultyFilter");
    const pathwaySel = document.getElementById("pathwayFilter");
    const loadSampleBtn = document.getElementById("loadSampleTimetable");
    const clearBtn = document.getElementById("clearTimetable");

    function populateFacultyFilter() {
      const courses = window.WSCW_COURSES[WSCW_STATE.activeYear] || [];
      const faculties = Array.from(new Set(courses.map((c) => c.faculty))).sort();
      const prev = facultySel.value;
      facultySel.innerHTML =
        `<option value="all">All Learning Areas</option>` +
        faculties.map((f) => `<option value="${esc(f)}">${esc(f)}</option>`).join("");
      if (faculties.includes(prev)) facultySel.value = prev;
    }

    function renderSummary() {
      const yr = WSCW_STATE.activeYear;
      const info = YEAR_INFO[yr];
      const allCourses = window.WSCW_COURSES[yr] || [];
      const chosen = allCourses.filter((c) => WSCW_STATE.selected[yr].has(c.id));

      const totalTypical = chosen.reduce((acc, c) => acc + c.typical, 0);
      const totalInt = chosen.reduce((acc, c) => acc + c.internal, 0);
      const totalExt = chosen.reduce((acc, c) => acc + c.external, 0);
      const totalUeR = chosen.reduce((acc, c) => acc + c.ueRead, 0);
      const totalUeW = chosen.reduce((acc, c) => acc + c.ueWrite, 0);

      document.getElementById("summaryTitle").textContent = "Your " + info.label + " Timetable Breakdown";
      document.getElementById("summaryHeadline").textContent = chosen.length + " of " + info.targetSubjects + " typical subjects selected";
      document.getElementById("metricTotal").textContent = String(totalTypical);
      document.getElementById("metricInternal").textContent = String(totalInt);
      document.getElementById("metricExternal").textContent = String(totalExt);

      const extraActions = document.getElementById("summaryExtraActions");
      if (yr === "y13" && chosen.length > 0) {
        extraActions.innerHTML = `<button type="button" class="btn btn-primary btn-sm" id="sendToRankBtn">Send to Rank Score Calculator</button>`;
        document.getElementById("sendToRankBtn").addEventListener("click", () => {
          importSelectedY13IntoRankCalculator();
          switchView("university");
        });
      } else {
        extraActions.innerHTML = "";
      }

      const goalEl = document.getElementById("metricGoal");
      const goalLbl = document.getElementById("metricGoalLbl");
      const verdictEl = document.getElementById("summaryVerdict");

      if (yr === "y11") {
        const hasWaiorea = chosen.some((c) => c.pathway.includes("Waiōrea"));
        if (hasWaiorea) {
          goalEl.textContent = totalTypical + " / 60";
          goalLbl.textContent = "Toward NCEA Level 1";
          verdictEl.textContent =
            chosen.length === 0
              ? "Select subjects below to see how many credits you earn across your Year 11 timetable."
              : "Your selection includes Ngā Puna o Waiōrea Level 1 courses totalling " + totalTypical + " credits (" + totalInt + " internal, " + totalExt + " external). You need 60 credits plus the 20-credit Co-requisite for NCEA Level 1.";
        } else {
          goalEl.textContent = totalTypical + " cr";
          goalLbl.textContent = "Early Level 2 credits";
          verdictEl.textContent =
            chosen.length === 0
              ? "Select 6 subjects below to see how many early Level 2 credits you can bank in Year 11."
              : "On the Springs 2-year Level 2 pathway, these " + chosen.length + " subjects offer " + totalTypical + " early Level 2 credits in Year 11 (" + totalInt + " internal, " + totalExt + " external). Passing them leaves you needing " + Math.max(0, 60 - totalTypical) + " more Level 2 credits in Year 12.";
        }
      } else if (yr === "y12") {
        goalEl.textContent = totalTypical + " / 60";
        goalLbl.textContent = "Toward NCEA Level 2";
        const endorsable = chosen.filter((c) => c.total >= 14 && (c.exempt || (c.internal >= 3 && c.external >= 3))).length;
        verdictEl.textContent =
          chosen.length === 0
            ? "Select 6 Year 12 subjects below to calculate your Level 2 credits and UE Literacy options."
            : "You are entered in roughly " + totalTypical + " Level 2 credits (" + totalInt + " internal, " + totalExt + " external) toward the 60 credits needed for NCEA Level 2. " + endorsable + " of your " + chosen.length + " subjects meet the 3 internal + 3 external Course Endorsement structure, and your subjects offer up to " + totalUeR + " UE Reading and " + totalUeW + " UE Writing credits.";
      } else {
        const ueApprovedCount = chosen.filter((c) => c.ueApproved && c.total >= 14).length;
        goalEl.textContent = ueApprovedCount + " / 3";
        goalLbl.textContent = "UE subjects (14+ cr)";
        if (chosen.length === 0) {
          verdictEl.textContent = "Select 5 Year 13 subjects below to check NCEA Level 3 credits and University Entrance eligibility.";
        } else {
          const ueStatus =
            ueApprovedCount >= 3
              ? "Strong UE pathway: " + ueApprovedCount + " of your subjects are UE-approved with 14+ credits (minimum 3 required)."
              : "Watch out for UE: only " + ueApprovedCount + " of your selected subjects are UE-approved with 14+ credits (University Entrance requires 3).";
          verdictEl.textContent = "Your timetable offers roughly " + totalTypical + " Level 3 credits (" + totalInt + " internal, " + totalExt + " external) toward the 60 credits needed for NCEA Level 3. " + ueStatus + " Available UE Literacy across these courses: " + totalUeR + " Reading and " + totalUeW + " Writing credits.";
        }
      }

      const breakdown = document.getElementById("selectedBreakdown");
      if (!chosen.length) {
        breakdown.innerHTML = "";
      } else {
        breakdown.innerHTML = chosen
          .map((c) => {
            const splitText =
              c.typical !== c.total
                ? c.typical + " typical cr (" + c.total + " cr menu: " + c.internal + " int, " + c.external + " ext)"
                : c.total + " credits (" + c.internal + " internal, " + c.external + " external)";
            return `
              <div class="selected-chip">
                <div>
                  <div class="selected-chip-name">${esc(c.title)}</div>
                  <div class="selected-chip-meta tabular">${splitText}</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-remove-id="${esc(c.id)}">Remove</button>
              </div>
            `;
          })
          .join("");

        breakdown.querySelectorAll("[data-remove-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            WSCW_STATE.selected[yr].delete(btn.dataset.removeId);
            persistPlanner();
            renderAll();
          });
        });
      }
    }

    function renderCourseGrid() {
      const yr = WSCW_STATE.activeYear;
      const courses = window.WSCW_COURSES[yr] || [];
      const q = searchInput.value.trim().toLowerCase();
      const fac = facultySel.value;
      const pwy = pathwaySel.value;

      const filtered = courses.filter((c) => {
        if (fac !== "all" && c.faculty !== fac) return false;
        if (yr === "y11" && pwy !== "all" && c.pathway !== pwy) return false;
        if (!q) return true;
        const inTitle = c.title.toLowerCase().includes(q) || c.faculty.toLowerCase().includes(q) || c.note.toLowerCase().includes(q);
        const inStds = c.standards.some((s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q));
        return inTitle || inStds;
      });

      const grid = document.getElementById("wscwCourseGrid");
      if (!filtered.length) {
        grid.innerHTML = `<div class="card empty-state" style="grid-column: 1 / -1;">No WSCW courses match your current search filter.</div>`;
        return;
      }

      const highlightCourse = params.get("course");

      grid.innerHTML = filtered
        .map((c) => {
          const isSelected = WSCW_STATE.selected[yr].has(c.id);
          const canEndorse = yr !== "y11" && c.total >= 14 && (c.exempt || (c.internal >= 3 && c.external >= 3));
          const creditDisplay = c.typical !== c.total ? c.typical + " cr" : c.total + " cr";
          const creditSub = c.typical !== c.total ? "from " + c.total + " offered" : c.internal + " int, " + c.external + " ext";

          const tags = [];
          if (yr === "y11") tags.push(`<span class="tag tag-neutral">${esc(c.pathway)}</span>`);
          if (yr === "y13") {
            tags.push(c.ueApproved ? `<span class="tag tag-a">UE Approved</span>` : `<span class="tag tag-na">Not UE Approved</span>`);
          }
          if (c.ueRead > 0 || c.ueWrite > 0) {
            tags.push(`<span class="tag tag-m tabular">UE Lit: ${c.ueRead}R / ${c.ueWrite}W</span>`);
          }
          if (yr !== "y11" && c.exempt) {
            tags.push(`<span class="tag tag-e">Endorsement Exempt</span>`);
          } else if (yr !== "y11" && !canEndorse && c.total >= 14) {
            tags.push(`<span class="tag tag-neutral">Internal Only</span>`);
          }

          const stdRows = c.standards.length
            ? c.standards
                .map((s) => {
                  const ueBits = [];
                  if (s.ueR) ueBits.push("UE Reading");
                  if (s.ueW) ueBits.push("UE Writing");
                  const ueStr = ueBits.length ? " (" + ueBits.join(", ") + ")" : "";
                  const stdUrl = resolveStandardLink(s.code);
                  return `
                    <div class="std-item">
                      <div>
                        <div class="std-code">
                          ${stdUrl ? `<a href="${stdUrl}">${esc(s.code)}</a>` : esc(s.code)}${esc(ueStr)}
                        </div>
                        <div class="std-name">${esc(s.name)}</div>
                      </div>
                      <div class="std-right tabular">
                        ${s.credits} cr
                        <span class="std-mode">${esc(s.mode)}</span>
                      </div>
                    </div>
                  `;
                })
                .join("")
            : `<div class="muted-note">Individualised standards confirmed with the department.</div>`;

          const autoOpen = highlightCourse === c.id;

          return `
            <article class="course-card ${isSelected ? "selected" : ""}" id="course-${esc(c.id)}">
              <div class="course-card-top">
                <div>
                  <div class="course-faculty">${esc(c.faculty)}</div>
                  <div class="course-title">${esc(c.title)}</div>
                </div>
                <div class="credit-pill tabular">
                  <span class="credit-pill-num">${creditDisplay}</span>
                  <span class="credit-pill-sub">${creditSub}</span>
                </div>
              </div>
              ${tags.length ? `<div class="course-meta-tags">${tags.join("")}</div>` : ""}
              <p class="course-note">${esc(c.note)}</p>
              <div class="course-actions">
                <button type="button" class="btn ${isSelected ? "btn-primary" : "btn-secondary"} btn-sm" data-toggle-course="${esc(c.id)}">
                  ${isSelected ? "In Timetable (Remove)" : "Add to Timetable"}
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-toggle-stds="${esc(c.id)}">
                  ${autoOpen ? "Hide Standards" : "Show Standards (" + c.standards.length + ")"}
                </button>
              </div>
              <div class="standards-drawer ${autoOpen ? "open" : ""}" id="stds-${esc(c.id)}">
                ${stdRows}
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll("[data-toggle-course]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.toggleCourse;
          if (WSCW_STATE.selected[yr].has(id)) WSCW_STATE.selected[yr].delete(id);
          else WSCW_STATE.selected[yr].add(id);
          persistPlanner();
          renderAll();
        });
      });

      grid.querySelectorAll("[data-toggle-stds]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.toggleStds;
          const drawer = document.getElementById("stds-" + id);
          if (drawer) {
            const open = drawer.classList.toggle("open");
            btn.textContent = open ? "Hide Standards" : "Show Standards (" + drawer.querySelectorAll(".std-item").length + ")";
          }
        });
      });
    }

    function renderAll() {
      const yr = WSCW_STATE.activeYear;
      const info = YEAR_INFO[yr];
      yearBtns.forEach((b) => b.classList.toggle("active", b.dataset.year === yr));
      pathwaySel.style.display = yr === "y11" ? "inline-block" : "none";
      document.getElementById("yearPathwayBanner").innerHTML = `
        <h3>${esc(info.bannerTitle)}</h3>
        <p>${esc(info.bannerText)}</p>
      `;
      renderSummary();
      renderCourseGrid();
    }

    yearBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        WSCW_STATE.activeYear = btn.dataset.year;
        searchInput.value = "";
        pathwaySel.value = "all";
        populateFacultyFilter();
        facultySel.value = "all";
        persistPlanner();
        renderAll();
      });
    });

    searchInput.addEventListener("input", renderCourseGrid);
    facultySel.addEventListener("change", renderCourseGrid);
    pathwaySel.addEventListener("change", renderCourseGrid);

    loadSampleBtn.addEventListener("click", () => {
      loadTypicalForYear(WSCW_STATE.activeYear);
      persistPlanner();
      renderAll();
    });

    clearBtn.addEventListener("click", () => {
      WSCW_STATE.selected[WSCW_STATE.activeYear].clear();
      persistPlanner();
      renderAll();
    });

    populateFacultyFilter();
    renderAll();
  }

  function initGradeScaleExplorer() {
    const descriptions = {
      N0: "<strong>N0 (0 points, No Relevant Evidence):</strong> Question left blank, or nothing written relates to the assessment criteria.",
      N1: "<strong>N1 (1 point, Minimal Evidence):</strong> A tiny fragment of relevant knowledge, well below Achieved.",
      N2: "<strong>N2 (2 points, Near Achieved):</strong> Partial understanding shown, but missed essential steps or made key errors.",
      A3: "<strong>A3 (3 points, Low Achieved):</strong> Meets the minimum criteria for Achieved on this question with minor errors or limited depth.",
      A4: "<strong>A4 (4 points, Solid Achieved):</strong> Clear, reliable demonstration of Achieved-level understanding throughout.",
      M5: "<strong>M5 (5 points, Low Merit):</strong> Shows in-depth reasoning needed for Merit, with small gaps or slight inconsistency.",
      M6: "<strong>M6 (6 points, High Merit):</strong> Strong, thorough Merit-level explanation, justification, or multi-step reasoning.",
      E7: "<strong>E7 (7 points, Low Excellence):</strong> Comprehensive, Excellence-level work on this question with minor slips or a small omission.",
      E8: "<strong>E8 (8 points, Top Excellence):</strong> Complete, perceptive, accurate mastery of every part of the question."
    };
    const btns = document.querySelectorAll("[data-scale]");
    const out = document.getElementById("scaleExplain");
    if (!out) return;
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        out.innerHTML = descriptions[btn.dataset.scale] || "";
      });
    });
  }

  function initCertSimulator() {
    const simE = document.getElementById("simE");
    const simM = document.getElementById("simM");
    const simA = document.getElementById("simA");
    const simRead = document.getElementById("simRead");
    const simWrite = document.getElementById("simWrite");
    const simNum = document.getElementById("simNum");
    if (!simE || !simM || !simA) return;

    let selectedLevel = 2;
    const levelBtns = document.querySelectorAll("[data-cert-level]");

    function render() {
      const e = Number(simE.value);
      const m = Number(simM.value);
      const a = Number(simA.value);
      const total = e + m + a;
      const mPlusE = e + m;

      const coReqCredits = (simRead.checked ? 5 : 0) + (simWrite.checked ? 5 : 0) + (simNum.checked ? 10 : 0);
      const coReqOk = simRead.checked && simWrite.checked && simNum.checked;
      const creditsOk = total >= 60;
      const passedCert = creditsOk && coReqOk;

      document.getElementById("simEVal").textContent = e + " cr";
      document.getElementById("simMVal").textContent = m + " cr";
      document.getElementById("simAVal").textContent = a + " cr";

      const scaleMax = Math.max(100, total);
      document.getElementById("simBarE").style.width = (e / scaleMax) * 100 + "%";
      document.getElementById("simBarM").style.width = (m / scaleMax) * 100 + "%";
      document.getElementById("simBarA").style.width = (a / scaleMax) * 100 + "%";

      const badgeRow = document.getElementById("simBadgeRow");
      const headline = document.getElementById("simHeadline");
      const summary = document.getElementById("simSummary");

      if (!passedCert) {
        badgeRow.innerHTML = `<span class="tag tag-na">Not Yet Awarded</span>`;
        headline.textContent = "NCEA Level " + selectedLevel + ": In Progress";
        const missing = [];
        if (!creditsOk) missing.push(60 - total + " more Level " + selectedLevel + "+ subject credits");
        if (!coReqOk) missing.push("remaining Co-requisite standards (" + (20 - coReqCredits) + " cr)");
        summary.textContent = "Still needed: " + missing.join(" and ") + ".";
      } else if (e >= 50) {
        badgeRow.innerHTML = `<span class="tag tag-e">Endorsed with Excellence</span>`;
        headline.textContent = "NCEA Level " + selectedLevel + ": Excellence";
        summary.textContent = "You have " + e + " Excellence credits (" + total + " total) plus the 20-credit Co-requisite, earning the highest certificate endorsement.";
      } else if (mPlusE >= 50) {
        badgeRow.innerHTML = `<span class="tag tag-m">Endorsed with Merit</span>`;
        headline.textContent = "NCEA Level " + selectedLevel + ": Merit";
        summary.textContent = "You have " + mPlusE + " Merit and Excellence credits combined. You need " + (50 - e) + " more Excellence credits to reach Excellence Endorsement.";
      } else {
        badgeRow.innerHTML = `<span class="tag tag-a">NCEA Level ${selectedLevel} Achieved</span>`;
        headline.textContent = "NCEA Level " + selectedLevel + ": Passed";
        summary.textContent = "Certificate requirements met. Earn " + (50 - mPlusE) + " more Merit or Excellence credits to reach Merit Endorsement.";
      }

      const checks = [
        { label: "60+ credits at Level " + selectedLevel + "+", val: total + " / 60", ok: creditsOk },
        { label: "20-credit Co-requisite", val: coReqCredits + " / 20", ok: coReqOk },
        { label: "Merit endorsement (50+ M/E)", val: mPlusE + " / 50", ok: mPlusE >= 50 },
        { label: "Excellence endorsement (50+ E)", val: e + " / 50", ok: e >= 50 }
      ];

      document.getElementById("simChecklist").innerHTML = checks
        .map((c) => `<li><span>${c.label} (${c.val})</span><span class="${c.ok ? "status-ok" : "status-no"}">${c.ok ? "Met" : "Needed"}</span></li>`)
        .join("");
    }

    levelBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        levelBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedLevel = Number(btn.dataset.certLevel);
        render();
      });
    });

    [simE, simM, simA, simRead, simWrite, simNum].forEach((el) => {
      el.addEventListener("input", render);
      el.addEventListener("change", render);
    });
    render();
  }

  function initCourseEndorsementTester() {
    const rowsContainer = document.getElementById("courseRows");
    const subjectTypeSel = document.getElementById("courseSubjectType");
    const presetSelect = document.getElementById("loadWscwCoursePreset");
    const addBtn = document.getElementById("addAssessmentBtn");
    const presetTrapBtn = document.getElementById("presetTrapBtn");
    if (!rowsContainer || !subjectTypeSel || !presetSelect) return;

    const allPresetCourses = [
      ...((window.WSCW_COURSES && window.WSCW_COURSES.y12) || []),
      ...((window.WSCW_COURSES && window.WSCW_COURSES.y13) || [])
    ].filter((c) => c.standards && c.standards.length > 0);

    presetSelect.innerHTML =
      `<option value="">Load a WSCW subject...</option>` +
      allPresetCourses.map((c) => `<option value="${esc(c.id)}">${esc(c.title)} (${c.total} cr)</option>`).join("");

    let assessments = [
      { name: "91153 Practical Investigation", type: "internal", credits: 4, grade: "E" },
      { name: "91154 Biological Issue", type: "internal", credits: 3, grade: "E" },
      { name: "91155 Gas Exchange", type: "internal", credits: 3, grade: "E" },
      { name: "91156 Life Processes at Cellular Level", type: "external", credits: 4, grade: "E" },
      { name: "91157 Genetic Variation and Change", type: "external", credits: 4, grade: "M" }
    ];

    function evaluate() {
      const isExempt = subjectTypeSel.value === "exempt";
      const totals = {
        E: { all: 0, int: 0, ext: 0 },
        ME: { all: 0, int: 0, ext: 0 },
        AME: { all: 0, int: 0, ext: 0 }
      };

      assessments.forEach((item) => {
        const cr = Math.max(0, Number(item.credits) || 0);
        const isInt = item.type === "internal";
        if (item.grade === "E") {
          totals.E.all += cr; totals.ME.all += cr; totals.AME.all += cr;
          if (isInt) { totals.E.int += cr; totals.ME.int += cr; totals.AME.int += cr; }
          else { totals.E.ext += cr; totals.ME.ext += cr; totals.AME.ext += cr; }
        } else if (item.grade === "M") {
          totals.ME.all += cr; totals.AME.all += cr;
          if (isInt) { totals.ME.int += cr; totals.AME.int += cr; }
          else { totals.ME.ext += cr; totals.AME.ext += cr; }
        } else if (item.grade === "A") {
          totals.AME.all += cr;
          if (isInt) totals.AME.int += cr;
          else totals.AME.ext += cr;
        }
      });

      const passesTier = (b) => b.all >= 14 && (isExempt || (b.int >= 3 && b.ext >= 3));
      let tier = "NONE";
      if (passesTier(totals.E)) tier = "E";
      else if (passesTier(totals.ME)) tier = "M";
      else if (passesTier(totals.AME)) tier = "A";

      const badgeEl = document.getElementById("courseBadge");
      const headlineEl = document.getElementById("courseHeadline");
      const diagEl = document.getElementById("courseDiagnosis");

      if (tier === "E") {
        badgeEl.innerHTML = `<span class="tag tag-e">Course Endorsed with Excellence</span>`;
        headlineEl.textContent = "Endorsed with Excellence";
        diagEl.textContent = isExempt
          ? "You have " + totals.E.all + " Excellence credits in a single year (3+3 rule exempt for this course)."
          : "You have " + totals.E.all + " Excellence credits (" + totals.E.int + " Internal, " + totals.E.ext + " External) in one year.";
      } else if (tier === "M") {
        badgeEl.innerHTML = `<span class="tag tag-m">Course Endorsed with Merit</span>`;
        headlineEl.textContent = "Endorsed with Merit";
        if (!isExempt && totals.E.all >= 14 && (totals.E.int < 3 || totals.E.ext < 3)) {
          diagEl.textContent = "You have " + totals.E.all + " Excellence credits, but only " + totals.E.int + " Internal E and " + totals.E.ext + " External E (both must be at least 3). Your Merit + Excellence split still earns Merit Endorsement.";
        } else {
          diagEl.textContent = "You meet the Merit criteria with " + totals.ME.all + " Merit/Excellence credits (" + totals.ME.int + " Internal, " + totals.ME.ext + " External).";
        }
      } else if (tier === "A") {
        badgeEl.innerHTML = `<span class="tag tag-a">Course Endorsed with Achieved</span>`;
        headlineEl.textContent = "Endorsed with Achieved";
        diagEl.textContent = "You have " + totals.AME.all + " passed credits (" + totals.AME.int + " Internal, " + totals.AME.ext + " External), qualifying for Achieved Course Endorsement.";
      } else {
        badgeEl.innerHTML = `<span class="tag tag-na">No Course Endorsement</span>`;
        headlineEl.textContent = "Not Yet Endorsed";
        diagEl.textContent =
          totals.AME.all >= 14 && !isExempt
            ? "You have " + totals.AME.all + " passed credits, but you do not meet the 3 Internal + 3 External split (" + totals.AME.int + " Internal, " + totals.AME.ext + " External)."
            : "You currently have " + totals.AME.all + " passed credits. At least 14 credits in one calendar year are required.";
      }

      const checks = [
        { label: "Excellence tier (" + totals.E.all + " cr: " + totals.E.int + " int, " + totals.E.ext + " ext)", ok: passesTier(totals.E) },
        { label: "Merit tier (" + totals.ME.all + " cr: " + totals.ME.int + " int, " + totals.ME.ext + " ext)", ok: passesTier(totals.ME) },
        { label: "Achieved tier (" + totals.AME.all + " cr: " + totals.AME.int + " int, " + totals.AME.ext + " ext)", ok: passesTier(totals.AME) }
      ];

      document.getElementById("courseChecklist").innerHTML = checks
        .map((c) => `<li><span>${c.label}</span><span class="${c.ok ? "status-ok" : "status-no"}">${c.ok ? "Met" : "Not Met"}</span></li>`)
        .join("");
    }

    function renderRows() {
      rowsContainer.innerHTML = "";
      assessments.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "row-grid-course";
        row.innerHTML = `
          <input type="text" class="input" value="${esc(item.name)}" aria-label="Standard name" data-field="name" />
          <select class="select" aria-label="Type" data-field="type">
            <option value="internal" ${item.type === "internal" ? "selected" : ""}>Internal</option>
            <option value="external" ${item.type === "external" ? "selected" : ""}>External</option>
          </select>
          <input type="number" class="input tabular" min="1" max="20" value="${item.credits}" aria-label="Credits" data-field="credits" />
          <select class="select" aria-label="Grade" data-field="grade">
            <option value="E" ${item.grade === "E" ? "selected" : ""}>Excellence</option>
            <option value="M" ${item.grade === "M" ? "selected" : ""}>Merit</option>
            <option value="A" ${item.grade === "A" ? "selected" : ""}>Achieved</option>
            <option value="NA" ${item.grade === "NA" ? "selected" : ""}>Not Achieved</option>
          </select>
          <button type="button" class="btn btn-ghost btn-sm" data-rm="${idx}">Remove</button>
        `;
        row.querySelectorAll("[data-field]").forEach((inp) => {
          const update = () => {
            const f = inp.dataset.field;
            assessments[idx][f] = f === "credits" ? Number(inp.value) : inp.value;
            evaluate();
          };
          inp.addEventListener("input", update);
          inp.addEventListener("change", update);
        });
        row.querySelector("[data-rm]").addEventListener("click", () => {
          if (assessments.length > 1) {
            assessments.splice(idx, 1);
            renderRows();
          }
        });
        rowsContainer.appendChild(row);
      });
      evaluate();
    }

    presetSelect.addEventListener("change", () => {
      const id = presetSelect.value;
      if (!id) return;
      const found = allPresetCourses.find((c) => c.id === id);
      if (!found) return;
      subjectTypeSel.value = found.exempt ? "exempt" : "standard";
      assessments = found.standards.slice(0, 8).map((s) => ({
        name: s.code + " " + s.name.slice(0, 32),
        type: s.mode.toLowerCase() === "external" ? "external" : "internal",
        credits: s.credits,
        grade: "E"
      }));
      renderRows();
    });

    addBtn.addEventListener("click", () => {
      assessments.push({ name: "Standard " + (assessments.length + 1), type: "internal", credits: 4, grade: "M" });
      renderRows();
    });

    presetTrapBtn.addEventListener("click", () => {
      presetSelect.value = "";
      subjectTypeSel.value = "standard";
      assessments = [
        { name: "Internal 1 (Writing)", type: "internal", credits: 6, grade: "E" },
        { name: "Internal 2 (Connections)", type: "internal", credits: 4, grade: "E" },
        { name: "Internal 3 (Research)", type: "internal", credits: 4, grade: "E" },
        { name: "External Exam (Written Text)", type: "external", credits: 4, grade: "M" }
      ];
      renderRows();
    });

    subjectTypeSel.addEventListener("change", evaluate);
    renderRows();
  }

  function initUeRankCalculator() {
    const container = document.getElementById("ueSubjectRows");
    const ueL3 = document.getElementById("ueL3");
    const ueLit = document.getElementById("ueLit");
    const ueNum = document.getElementById("ueNum");
    const resetBtn = document.getElementById("resetUeBtn");
    const importBtn = document.getElementById("importY13Btn");
    if (!container) return;

    const defaultSubjects = () => [
      { name: "English & Te Reo Pakeha", e: 12, m: 6, a: 0 },
      { name: "Calculus", e: 10, m: 8, a: 0 },
      { name: "Biology", e: 9, m: 9, a: 0 },
      { name: "Chemistry", e: 9, m: 6, a: 4 },
      { name: "Economics", e: 6, m: 10, a: 4 }
    ];

    let subjects = defaultSubjects();

    function calculate() {
      let poolE = 0, poolM = 0, poolA = 0, approved14 = 0;

      subjects.forEach((s, idx) => {
        const e = Math.max(0, Math.floor(Number(s.e) || 0));
        const m = Math.max(0, Math.floor(Number(s.m) || 0));
        const a = Math.max(0, Math.floor(Number(s.a) || 0));
        const rawTotal = e + m + a;
        if (rawTotal >= 14) approved14++;

        const capE = Math.min(e, 24);
        const capM = Math.min(m, 24 - capE);
        const capA = Math.min(a, 24 - capE - capM);
        const cappedTotal = capE + capM + capA;

        poolE += capE;
        poolM += capM;
        poolA += capA;

        const capCell = container.querySelector('[data-cap-idx="' + idx + '"]');
        if (capCell) capCell.textContent = rawTotal > 24 ? cappedTotal + " (cap)" : cappedTotal + " cr";
      });

      const usedE = Math.min(poolE, 80);
      const usedM = Math.min(poolM, 80 - usedE);
      const usedA = Math.min(poolA, 80 - usedE - usedM);
      const usedTotal = usedE + usedM + usedA;
      const rankScore = usedE * 4 + usedM * 3 + usedA * 2;

      const hasUE = ueL3.checked && ueLit.checked && ueNum.checked && approved14 >= 3;

      document.getElementById("ueRankScore").textContent = String(rankScore);
      document.getElementById("ueCreditSummary").textContent =
        "Best " + usedTotal + " of 80 Level 3 credits counted (" + usedE + " E x 4 + " + usedM + " M x 3 + " + usedA + " A x 2)";

      document.getElementById("ueStatusBadge").innerHTML = hasUE
        ? `<span class="tag tag-a">University Entrance Met</span>`
        : `<span class="tag tag-na">UE Requirements Incomplete</span>`;

      const checks = [
        { label: "NCEA Level 3 (60+ cr + Co-req)", ok: ueL3.checked },
        { label: "3 approved subjects with 14+ cr (" + approved14 + " of 3)", ok: approved14 >= 3 },
        { label: "UE Literacy (5 Reading + 5 Writing at L2+)", ok: ueLit.checked },
        { label: "UE Numeracy (10 cr at L1+)", ok: ueNum.checked }
      ];
      document.getElementById("ueChecklist").innerHTML = checks
        .map((c) => `<li><span>${c.label}</span><span class="${c.ok ? "status-ok" : "status-no"}">${c.ok ? "Met" : "Needed"}</span></li>`)
        .join("");

      const bench = document.getElementById("ueBenchmarks");
      if (!hasUE) {
        bench.textContent = "Complete all 4 UE requirements above to qualify for direct entry into a New Zealand university degree.";
      } else if (rankScore >= 280) {
        bench.textContent = "280+ Rank Score: competitive for nearly all New Zealand degrees (including Biomedical Science and Engineering) and major entrance scholarships.";
      } else if (rankScore >= 250) {
        bench.textContent = "250 to 279 Rank Score: clears guaranteed entry for most competitive degrees nationwide (check specific Calculus, Physics, or portfolio requirements).";
      } else if (rankScore >= 180) {
        bench.textContent = "180 to 249 Rank Score: clears guaranteed entry for most Bachelor of Arts, Science, Commerce, and Design programmes.";
      } else {
        bench.textContent = "Standard UE range: qualifies for general Bachelor's programmes across most New Zealand universities.";
      }
    }

    function renderRows() {
      container.innerHTML = "";
      subjects.forEach((subj, idx) => {
        const row = document.createElement("div");
        row.className = "row-grid-ue";
        row.innerHTML = `
          <input type="text" class="input" value="${esc(subj.name)}" aria-label="Subject ${idx + 1}" data-f="name" />
          <input type="number" class="input tabular" min="0" max="36" value="${subj.e}" aria-label="Excellence credits" data-f="e" />
          <input type="number" class="input tabular" min="0" max="36" value="${subj.m}" aria-label="Merit credits" data-f="m" />
          <input type="number" class="input tabular" min="0" max="36" value="${subj.a}" aria-label="Achieved credits" data-f="a" />
          <span class="tabular muted-note" data-cap-idx="${idx}">0 cr</span>
        `;
        row.querySelectorAll("[data-f]").forEach((inp) => {
          inp.addEventListener("input", () => {
            const f = inp.dataset.f;
            subjects[idx][f] = f === "name" ? inp.value : Number(inp.value);
            calculate();
          });
        });
        container.appendChild(row);
      });
      calculate();
    }

    setUeSubjectsExternal = (newSubjects) => {
      subjects = newSubjects;
      renderRows();
    };

    [ueL3, ueLit, ueNum].forEach((cb) => cb.addEventListener("change", calculate));
    resetBtn.addEventListener("click", () => {
      subjects = defaultSubjects();
      ueL3.checked = true;
      ueLit.checked = true;
      ueNum.checked = true;
      renderRows();
    });
    importBtn.addEventListener("click", importSelectedY13IntoRankCalculator);
    renderRows();
  }

  function initAccordions() {
    document.querySelectorAll(".faq-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
        const word = btn.querySelector(".faq-toggle-word");
        if (word) word.textContent = open ? "Hide" : "Show";
      });
    });
  }

  function initGlossary() {
    const grid = document.getElementById("glossaryGrid");
    const search = document.getElementById("glossarySearch");
    const catBtns = document.querySelectorAll("[data-gloss-cat]");
    if (!grid || !search || !window.STUDYHUB_CURRICULUM) return;

    const items = window.STUDYHUB_CURRICULUM.glossary || [];
    let activeCat = "all";

    function render() {
      const q = search.value.trim().toLowerCase();
      const filtered = items.filter((item) => {
        const catOk = activeCat === "all" || item.cat === activeCat;
        const textOk = !q || item.term.toLowerCase().includes(q) || item.def.toLowerCase().includes(q);
        return catOk && textOk;
      });
      if (!filtered.length) {
        grid.innerHTML = `<div class="card empty-state" style="grid-column: 1 / -1;">No glossary terms match "${esc(search.value)}".</div>`;
        return;
      }
      grid.innerHTML = filtered
        .map(
          (item) => `
          <div class="glossary-item">
            <h4>${esc(item.term)}</h4>
            <p>${esc(item.def)}</p>
          </div>`
        )
        .join("");
    }

    search.addEventListener("input", render);
    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        catBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCat = btn.dataset.glossCat;
        render();
      });
    });
    render();
  }

  function initExamTimetablePlanner() {
    const root = document.getElementById("examTimetableRoot");
    const data = window.STUDYHUB_EXAM_TIMETABLE_2026;
    const store = window.StudyHubStore;
    if (!root || !data) return;

    let searchQuery = "";
    let levelFilter = store ? store.getProfile().nceaLevel || "all" : "all";
    if (!["L1", "L2", "L3", "Scholarship"].includes(levelFilter)) levelFilter = "all";

    function formatDateHeading(isoDate) {
      const parts = isoDate.split("-").map(Number);
      const d = new Date(parts[0], parts[1] - 1, parts[2]);
      return d.toLocaleDateString("en-NZ", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    }

    function formatShortExamDate(isoDate, timeStr) {
      const parts = isoDate.split("-").map(Number);
      const d = new Date(parts[0], parts[1] - 1, parts[2]);
      const dayTxt = d.toLocaleDateString("en-NZ", { weekday: "short", day: "numeric", month: "short" });
      return dayTxt + ", " + (timeStr === "09:30" ? "9:30am" : "2:00pm");
    }

    function getCountdownText(isoDate, timeStr) {
      const parts = isoDate.split("-").map(Number);
      const t = timeStr.split(":").map(Number);
      const examDate = new Date(parts[0], parts[1] - 1, parts[2], t[0], t[1], 0);
      const diffMs = examDate.getTime() - Date.now();
      if (diffMs <= -10800000) return { text: "Completed", past: true };
      if (diffMs <= 0) return { text: "In progress", past: false };
      const days = Math.floor(diffMs / 86400000);
      const hrs = Math.floor((diffMs % 86400000) / 3600000);
      if (days === 0) return { text: "Today (" + Math.max(1, hrs) + "h)", past: false };
      if (days === 1) return { text: "Tomorrow", past: false };
      return { text: days + " days away", past: false };
    }

    function exportPinnedIcs(pinnedExams) {
      const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Study.Hub//2026 NCEA Exams//EN"];
      pinnedExams.forEach((ex) => {
        const ymd = ex.date.replace(/-/g, "");
        const startH = ex.time === "09:30" ? "093000" : "140000";
        const endH = ex.time === "09:30" ? "123000" : "170000";
        lines.push("BEGIN:VEVENT");
        lines.push("UID:" + ex.id + "@studyhub.nz");
        lines.push("DTSTART:" + ymd + "T" + startH);
        lines.push("DTEND:" + ymd + "T" + endH);
        lines.push("SUMMARY:NCEA " + ex.level + " " + ex.subject + " Exam");
        lines.push("DESCRIPTION:Official 2026 NZQA Examination (" + (ex.time === "09:30" ? "9:30am" : "2:00pm") + ")");
        lines.push("END:VEVENT");
      });
      lines.push("END:VCALENDAR");
      const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "studyhub-2026-ncea-exams.ics";
      a.click();
      URL.revokeObjectURL(url);
      if (window.StudyHubUI) window.StudyHubUI.showToast("Calendar file (.ics) downloaded");
    }

    function readPinnedExams() {
      if (store && typeof store.getMyExams === "function") return store.getMyExams();
      try {
        const raw = JSON.parse(localStorage.getItem("studyhub_my_exams_2026") || "[]");
        return Array.isArray(raw) ? raw : [];
      } catch (e) {
        return [];
      }
    }

    function togglePinnedExam(examId) {
      if (store && typeof store.toggleMyExam === "function") return store.toggleMyExam(examId);
      const list = readPinnedExams();
      const idx = list.indexOf(examId);
      let added;
      if (idx >= 0) {
        list.splice(idx, 1);
        added = false;
      } else {
        list.push(examId);
        added = true;
      }
      try { localStorage.setItem("studyhub_my_exams_2026", JSON.stringify(list)); } catch (e) {}
      return added;
    }

    function render() {
      const pinnedIds = readPinnedExams();
      const pinnedExams = data.exams
        .filter((e) => pinnedIds.includes(e.id))
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

      const q = searchQuery.trim().toLowerCase();
      const filtered = data.exams.filter((e) => {
        if (levelFilter !== "all" && e.level !== levelFilter) return false;
        if (q && !(e.subject + " " + e.level + " " + e.date).toLowerCase().includes(q)) return false;
        return true;
      });

      const byDate = new Map();
      filtered.forEach((e) => {
        if (!byDate.has(e.date)) byDate.set(e.date, { am: [], pm: [] });
        if (e.time === "09:30") byDate.get(e.date).am.push(e);
        else byDate.get(e.date).pm.push(e);
      });

      root.innerHTML = `
        <div class="summary-panel">
          <div class="summary-top">
            <div>
              <div class="summary-kicker">My 2026 Exam Countdown &amp; Revision Planner</div>
              <h2>${pinnedExams.length ? pinnedExams.length + " exam" + (pinnedExams.length === 1 ? "" : "s") + " in your personal schedule" : "Click any exam below to build your personal countdown"}</h2>
            </div>
            <div class="summary-actions">
              ${pinnedExams.length ? `<button type="button" class="btn btn-primary btn-sm" id="exportExamIcsBtn">Add to Calendar (.ics)</button>` : ""}
              <a href="${esc(data.pdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Official NZQA PDF &#8599;</a>
            </div>
          </div>

          ${
            pinnedExams.length
              ? `<div class="exam-countdown-grid">
                  ${pinnedExams
                    .map((ex) => {
                      const cd = getCountdownText(ex.date, ex.time);
                      const pracLink = ex.subjectId && ["math", "biology", "chemistry", "physics", "english", "history", "geography", "economics"].includes(ex.subjectId)
                        ? "practice.html?subject=" + encodeURIComponent(ex.subjectId)
                        : ex.subjectId
                        ? "subject.html?id=" + encodeURIComponent(ex.subjectId)
                        : "curriculum.html";
                      return `
                        <div class="exam-countdown-tile">
                          <div class="exam-cd-top">
                            <span class="pill pill-level">${esc(ex.level)}</span>
                            <span class="exam-cd-days tabular">${esc(cd.text)}</span>
                          </div>
                          <strong>${esc(ex.subject)}</strong>
                          <span class="muted-note">${esc(formatShortExamDate(ex.date, ex.time))}</span>
                          <div style="display:flex; gap:8px; margin-top:auto; padding-top:4px; flex-wrap:wrap;">
                            <a href="${pracLink}" class="btn btn-secondary btn-sm">Revise</a>
                            <button type="button" class="btn btn-ghost btn-sm" data-toggle-exam="${esc(ex.id)}">Remove</button>
                          </div>
                        </div>`;
                    })
                    .join("")}
                </div>`
              : `<p class="muted-note">Select your 2026 NCEA or Scholarship exams from the official NZQA timetable below to track live countdowns, export them to your calendar, and jump straight into subject practice.</p>`
          }
        </div>

        <div class="section-head-row" style="margin-top:1.5rem;">
          <div>
            <h2 class="section-heading">Official 2026 NZQA Examination Timetable</h2>
            <span class="muted-note">10 November to 4 December 2026. Click any exam chip to pin or remove it from your countdown.</span>
          </div>
          <span class="muted-note tabular">${filtered.length} exam session${filtered.length === 1 ? "" : "s"}</span>
        </div>

        <div class="filter-bar-calm">
          <input type="search" id="ttSearchInput" class="input" value="${esc(searchQuery)}" placeholder="Search subject (English, Calculus, Biology, History, Te Reo Māori...)" aria-label="Search 2026 exams" />
          <select id="ttLevelFilter" class="select" aria-label="Filter exam level">
            <option value="all" ${levelFilter === "all" ? "selected" : ""}>All Levels</option>
            <option value="L1" ${levelFilter === "L1" ? "selected" : ""}>Level 1</option>
            <option value="L2" ${levelFilter === "L2" ? "selected" : ""}>Level 2</option>
            <option value="L3" ${levelFilter === "L3" ? "selected" : ""}>Level 3</option>
            <option value="Scholarship" ${levelFilter === "Scholarship" ? "selected" : ""}>Scholarship</option>
          </select>
        </div>

        <div class="exam-day-list">
          ${
            byDate.size
              ? Array.from(byDate.entries())
                  .map(([dateKey, sessions]) => `
                    <article class="exam-day-block">
                      <div class="exam-day-head">
                        <h3>${esc(formatDateHeading(dateKey))}</h3>
                      </div>
                      <div class="exam-session-grid">
                        <div class="exam-session-col">
                          <div class="exam-session-lbl">Morning (9:30am)</div>
                          <div class="exam-chips-wrap">
                            ${
                              sessions.am.length
                                ? sessions.am
                                    .map((ex) => {
                                      const on = pinnedIds.includes(ex.id);
                                      return `<button type="button" class="exam-item-chip ${on ? "pinned" : ""}" data-toggle-exam="${esc(ex.id)}"><span class="exam-lvl-tag">${esc(ex.level === "Scholarship" ? "Schol" : ex.level)}</span><span>${on ? "✓ " : ""}${esc(ex.subject)}</span></button>`;
                                    })
                                    .join("")
                                : `<span class="muted-note">No matching exams</span>`
                            }
                          </div>
                        </div>
                        <div class="exam-session-col">
                          <div class="exam-session-lbl">Afternoon (2:00pm)</div>
                          <div class="exam-chips-wrap">
                            ${
                              sessions.pm.length
                                ? sessions.pm
                                    .map((ex) => {
                                      const on = pinnedIds.includes(ex.id);
                                      return `<button type="button" class="exam-item-chip ${on ? "pinned" : ""}" data-toggle-exam="${esc(ex.id)}"><span class="exam-lvl-tag">${esc(ex.level === "Scholarship" ? "Schol" : ex.level)}</span><span>${on ? "✓ " : ""}${esc(ex.subject)}</span></button>`;
                                    })
                                    .join("")
                                : `<span class="muted-note">No matching exams</span>`
                            }
                          </div>
                        </div>
                      </div>
                    </article>`)
                  .join("")
              : `<div class="card empty-state">No 2026 exams match that search.</div>`
          }
        </div>

        <section class="section-block">
          <div class="section-head-row">
            <div>
              <h2 class="section-heading">2026 Literacy &amp; Numeracy (CAA / TAPā) Assessment Windows</h2>
              <span class="muted-note">Candidates can sit multiple assessment events if they do not achieve on their first attempt.</span>
            </div>
            <a href="${esc(data.assessmentPdfUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">Full 2026 Assessment PDF &#8599;</a>
          </div>
          <div class="caa-rows-grid">
            ${data.caaWindows
              .map(
                (w) => `
                <div class="caa-row-card">
                  <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
                    <span class="pill pill-code">${esc(w.standard)}</span>
                    <span class="pill pill-muted">${esc(w.term)} ${esc(w.event)}</span>
                  </div>
                  <strong style="margin-top:4px;">${esc(w.subject)}</strong>
                  <span class="muted-note">${esc(w.dates)} (${esc(w.method)})</span>
                </div>`
              )
              .join("")}
          </div>
        </section>

        <section class="section-block">
          <h2 class="section-heading" style="margin-bottom:0.85rem;">2026 Final Dates for Portfolios &amp; Reports</h2>
          <div class="grid-3">
            ${data.portfolios
              .map(
                (p) => `
                <div class="card">
                  <span class="pill pill-level" style="margin-bottom:8px;">NZQA Final Submission</span>
                  <h3>${esc(p.label)}</h3>
                  <ul class="study-guide-list" style="margin-top:10px;">
                    ${p.items.map((it) => `<li>${esc(it)}</li>`).join("")}
                  </ul>
                </div>`
              )
              .join("")}
          </div>
        </section>
      `;

      const searchEl = document.getElementById("ttSearchInput");
      if (searchEl) {
        searchEl.addEventListener("input", (e) => {
          searchQuery = e.target.value;
          render();
          const refreshed = document.getElementById("ttSearchInput");
          if (refreshed) {
            refreshed.focus();
            refreshed.setSelectionRange(refreshed.value.length, refreshed.value.length);
          }
        });
      }
      const lvlEl = document.getElementById("ttLevelFilter");
      if (lvlEl) {
        lvlEl.addEventListener("change", (e) => {
          levelFilter = e.target.value;
          render();
        });
      }
      const icsBtn = document.getElementById("exportExamIcsBtn");
      if (icsBtn) {
        icsBtn.addEventListener("click", () => exportPinnedIcs(pinnedExams));
      }
      root.querySelectorAll("[data-toggle-exam]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const added = togglePinnedExam(btn.dataset.toggleExam);
          if (window.StudyHubUI) window.StudyHubUI.showToast(added ? "Added to your 2026 Exam Countdown" : "Removed from your exams");
          render();
        });
      });
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initViewNavigation();
    initWscwCoursePlanner();
    initExamTimetablePlanner();
    initGradeScaleExplorer();
    initCertSimulator();
    initCourseEndorsementTester();
    initUeRankCalculator();
    initAccordions();
    initGlossary();
  });
})();
