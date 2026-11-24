/* ==========================================================================
   Study.Hub Searchable Resource Hub Controller (resources.html)
   Filterable catalogue of verified NZ & global study websites + preserved
   Study.Hub subject library links.
   ========================================================================== */

(function () {
  "use strict";

  const esc = (s) => (window.StudyHubUI ? window.StudyHubUI.escapeHtml(s) : String(s == null ? "" : s));

  function initResourcesPage() {
    const grid = document.getElementById("resourceHubGrid");
    if (!grid || !window.STUDYHUB_RESOURCES) return;

    const resources = window.STUDYHUB_RESOURCES;
    const searchEl = document.getElementById("resourceSearch");
    const catEl = document.getElementById("resCategoryFilter");
    const subjEl = document.getElementById("resSubjectFilter");
    const purpEl = document.getElementById("resPurposeFilter");
    const countEl = document.getElementById("resCount");

    const categories = Array.from(new Set(resources.map((r) => r.category)));
    const subjects = Array.from(new Set(resources.flatMap((r) => r.subjects))).sort();
    const purposes = Array.from(new Set(resources.flatMap((r) => r.purposes))).sort();

    catEl.innerHTML = `<option value="all">All Categories</option>` + categories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    subjEl.innerHTML = `<option value="all">All Subjects</option>` + subjects.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
    purpEl.innerHTML = `<option value="all">All Purposes</option>` + purposes.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join("");

    const params = new URLSearchParams(window.location.search);
    const highlightId = params.get("resource") || "";

    function render() {
      const q = (searchEl.value || "").trim().toLowerCase();
      const cat = catEl.value;
      const subj = subjEl.value;
      const purp = purpEl.value;

      const filtered = resources.filter((r) => {
        if (cat !== "all" && r.category !== cat) return false;
        if (subj !== "all" && !r.subjects.includes(subj) && !r.subjects.includes("All Subjects")) return false;
        if (purp !== "all" && !r.purposes.includes(purp)) return false;
        if (q) {
          const hay = (r.name + " " + r.description + " " + r.useFor + " " + r.category + " " + r.subjects.join(" ") + " " + r.purposes.join(" ")).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (countEl) countEl.textContent = filtered.length + " verified resource" + (filtered.length === 1 ? "" : "s");

      if (!filtered.length) {
        grid.innerHTML = `<div class="card empty-state" style="grid-column: 1 / -1;">No resources match your current filters.</div>`;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (r) => `
          <article class="card resource-hub-card ${highlightId === r.id ? "highlighted-card" : ""}" id="res-${esc(r.id)}">
            <div class="q-badges">
              <span class="pill pill-accent">${esc(r.category)}</span>
            </div>
            <h3>${esc(r.name)}</h3>
            <p class="res-desc">${esc(r.description)}</p>
            <div class="res-use-box">
              <span class="res-use-label">Best used for</span>
              <p>${esc(r.useFor)}</p>
            </div>
            <div class="res-card-foot">
              <span class="muted-note">${esc(r.subjects.slice(0, 2).join(", "))}</span>
              <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open &#8599;</a>
            </div>
          </article>`
        )
        .join("");

      // Also filter the preserved Study.Hub Subject cards section below by search query
      document.querySelectorAll(".subject-lib-box").forEach((box) => {
        const match = !q || box.textContent.toLowerCase().includes(q);
        box.style.display = match ? "" : "none";
      });
    }

    [searchEl, catEl, subjEl, purpEl].forEach((el) => {
      el.addEventListener("input", render);
      el.addEventListener("change", render);
    });

    const resetBtn = document.getElementById("resResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        searchEl.value = "";
        catEl.value = "all";
        subjEl.value = "all";
        purpEl.value = "all";
        render();
      });
    }

    document.querySelectorAll("[data-restab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tabId = btn.dataset.restab;
        document.querySelectorAll("[data-restab]").forEach((b) => b.classList.toggle("active", b.dataset.restab === tabId));
        document.querySelectorAll("#res-panel-tools, #res-panel-libraries").forEach((p) => {
          p.classList.toggle("active", p.id === "res-panel-" + tabId);
        });
      });
    });

    const resMoreBtn = document.getElementById("resMoreFiltersBtn");
    const resAdvEl = document.getElementById("resAdvFilters");
    if (resMoreBtn && resAdvEl) {
      resMoreBtn.addEventListener("click", () => {
        const nextHidden = !resAdvEl.hidden;
        resAdvEl.hidden = nextHidden;
        resMoreBtn.setAttribute("aria-expanded", String(!nextHidden));
        resMoreBtn.textContent = nextHidden ? "More Filters" : "Hide Filters";
      });
    }

    render();

    // Render all 66 official NCEA Subject Libraries with Learning Area tabs
    const allSubjGrid = document.getElementById("resAllSubjectsGrid");
    const areaTabs = document.getElementById("resSubjectAreaTabs");
    if (allSubjGrid && window.STUDYHUB_CURRICULUM) {
      const allSubjs = window.STUDYHUB_CURRICULUM.subjects;
      const areas = ["All Subjects", ...Array.from(new Set(allSubjs.map((s) => s.group)))];
      let activeArea = "All Subjects";

      if (areaTabs) {
        areaTabs.innerHTML = areas
          .map((a, idx) => `<button type="button" class="chip-btn ${idx === 0 ? "active" : ""}" data-res-area="${esc(a)}">${esc(a)}</button>`)
          .join("");
        areaTabs.querySelectorAll("[data-res-area]").forEach((btn) => {
          btn.addEventListener("click", () => {
            areaTabs.querySelectorAll("[data-res-area]").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeArea = btn.dataset.resArea;
            renderSubjectLibraries();
          });
        });
      }

      function renderSubjectLibraries() {
        const q = (searchEl.value || "").trim().toLowerCase();
        const filtered = allSubjs.filter((s) => {
          if (activeArea !== "All Subjects" && s.group !== activeArea) return false;
          if (q && !(s.name + " " + s.code + " " + s.group).toLowerCase().includes(q)) return false;
          return true;
        });
        allSubjGrid.innerHTML = filtered
          .map(
            (s) => `
            <a href="${s.page}" class="subject-card subject-card-rich ${s.accentClass}">
              <div class="subject-card-top"><span class="subject-name">${esc(s.name)}</span><span class="subject-code">${esc(s.code)}</span></div>
              <span class="muted-note">${esc(s.group)} (${(s.levels || []).join(", ")})</span>
            </a>`
          )
          .join("");
      }

      searchEl.addEventListener("input", renderSubjectLibraries);
      renderSubjectLibraries();
    }
  }

  document.addEventListener("DOMContentLoaded", initResourcesPage);
})();
