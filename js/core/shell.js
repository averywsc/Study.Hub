/* ==========================================================================
   Study.Hub Shared Application Shell
   Renders consistent navbar, school switcher, global search modal (Ctrl+K),
   settings dropdown (Theme, Text Size, Dyslexic Font), mobile nav, and toasts.
   ========================================================================== */

(function () {
  "use strict";

  const NAV_ITEMS = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "curriculum", label: "Subjects", href: "curriculum.html" },
    { id: "practice", label: "Practice", href: "practice.html" },
    { id: "ncea-guide", label: "NCEA Guide", href: "ncea-guide.html" },
    { id: "group-finder", label: "School", href: "group-finder.html" },
    { id: "resources", label: "Resources", href: "resources.html" },
    { id: "about", label: "About", href: "about.html" }
  ];

  // Stylized swooping Kōtare corner design for the top-left navbar corner
  const KOTARE_NAV_CORNER_SVG = `
    <svg viewBox="0 0 96 68" fill="none" aria-hidden="true">
      <path d="M-4 14 C14 4, 34 8, 52 24 L26 36 C12 34, 2 26, -4 14 Z" fill="#6b9673" opacity="0.88"/>
      <path d="M-6 58 C12 46, 26 34, 44 26 C55 21, 65 20, 72 24 C67 36, 56 46, 40 53 C24 60, 8 62, -6 58 Z" fill="#4f7797"/>
      <path d="M18 36 C32 29, 46 27, 60 27 C53 38, 40 46, 24 48 Z" fill="#8bb4d6" opacity="0.9"/>
      <path d="M58 23 C63 18, 69 19, 72 23 L84 25.5 L71 29.5 C66 30.5, 61 29, 58 26 Z" fill="#f1eadb"/>
      <path d="M62 24.5 L70 25.5" stroke="#162235" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="65.8" cy="24.2" r="1.8" fill="#162235"/>
      <circle cx="66.3" cy="23.6" r="0.6" fill="#ffffff"/>
    </svg>
  `;

  // Full-character perched Kōtare (NZ Kingfisher) site mascot illustration
  const KOTARE_MASCOT_SVG = `
    <svg viewBox="0 0 140 124" fill="none" aria-hidden="true">
      <!-- Subtle branch perch -->
      <path d="M18 112 C48 106, 86 105, 124 111" stroke="#6b9673" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>
      <path d="M98 107 C106 100, 114 98, 120 100" stroke="#6b9673" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>
      <!-- Tail feathers -->
      <path d="M40 84 L16 116 L28 118 L48 92 Z" fill="#3a5d7a"/>
      <path d="M45 86 L26 118 L36 117 L52 92 Z" fill="#4f7797"/>
      <!-- Perched feet -->
      <path d="M64 98 L61 108 M69 99 L69 108 M76 98 L79 107" stroke="#c89a6a" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Warm cream chest & collar -->
      <path d="M52 54 C46 72, 54 96, 74 99 C91 101, 102 88, 99 70 C97 58, 90 48, 82 44 C70 43, 58 46, 52 54 Z" fill="#f1eadb"/>
      <!-- Layered sage-green & slate-blue wing -->
      <path d="M42 54 C38 72, 46 89, 64 94 C74 96, 82 90, 84 80 C86 67, 78 52, 64 46 C54 44, 46 47, 42 54 Z" fill="#4f7797"/>
      <path d="M45 55 C44 68, 52 80, 66 84 C74 86, 80 80, 80 71 C79 60, 72 51, 61 48 C53 46, 47 49, 45 55 Z" fill="#6b9673"/>
      <path d="M50 65 C55 74, 65 79, 75 79" stroke="#8bb4d6" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
      <path d="M48 73 C54 81, 63 86, 73 86" stroke="#8bb4d6" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
      <!-- Head & signature kingfisher crown -->
      <path d="M56 44 C56 26, 70 16, 86 18 C98 20, 105 29, 104 41 C103 49, 96 54, 86 54 C74 54, 62 51, 56 44 Z" fill="#5d8c68"/>
      <path d="M62 24 C72 16, 86 16, 95 22 C87 22, 76 23, 66 28 Z" fill="#8bb4d6" opacity="0.55"/>
      <!-- Cream neck collar band -->
      <path d="M58 45 C69 51, 86 52, 99 45 C98 51, 91 55, 81 56 C69 57, 60 52, 58 45 Z" fill="#f1eadb"/>
      <!-- Dark eye mask stripe -->
      <path d="M74 34 C82 32, 94 32, 103 35 C102 39, 95 41, 86 40 C79 39, 75 37, 74 34 Z" fill="#18263a"/>
      <!-- Expressive friendly eye with glint -->
      <circle cx="89.5" cy="34.5" r="4.2" fill="#0f1726"/>
      <circle cx="91" cy="33.1" r="1.45" fill="#ffffff"/>
      <circle cx="88.2" cy="35.8" r="0.65" fill="#8bb4d6"/>
      <!-- Signature straight kingfisher beak -->
      <path d="M101 32 L131 37.5 L101 42.5 Z" fill="#23344d"/>
      <path d="M101 32 L131 37.5 L102 37.2 Z" fill="#3a5273"/>
      <path d="M101 38 L124 38.2 L101 42.2 Z" fill="#d9cbb0" opacity="0.72"/>
    </svg>
  `;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function showToast(message, duration) {
    let container = document.getElementById("shToastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "shToastContainer";
      container.className = "sh-toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "sh-toast";
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("visible"));
    setTimeout(() => {
      toast.classList.remove("visible");
      setTimeout(() => toast.remove(), 250);
    }, duration || 2800);
  }

  function buildSchoolOptionsHtml(selectedId) {
    const schools = window.STUDYHUB_SCHOOLS ? Object.values(window.STUDYHUB_SCHOOLS) : [];
    if (!schools.length) {
      return `<option value="wscw">Western Springs College / Ngā Puna o Waiōrea</option><option value="general">All Aotearoa NZ Schools</option>`;
    }
    const byRegion = new Map();
    schools.forEach((s) => {
      if (!byRegion.has(s.region)) byRegion.set(s.region, []);
      byRegion.get(s.region).push(s);
    });
    let html = "";
    byRegion.forEach((list, reg) => {
      html += `<optgroup label="${escapeHtml(reg)}">`;
      list.forEach((s) => {
        html += `<option value="${escapeHtml(s.id)}" ${selectedId === s.id ? "selected" : ""}>${escapeHtml(s.name)}</option>`;
      });
      html += `</optgroup>`;
    });
    return html;
  }

  function renderNavbar() {
    const mount = document.getElementById("appNavbar");
    if (!mount) return;
    const activePage = document.body.dataset.page || "home";
    const profile = window.StudyHubStore ? window.StudyHubStore.getProfile() : { schoolId: "wscw" };

    const navAccent =
      activePage === "resources"
        ? "nav-resources"
        : activePage === "group-finder"
        ? "nav-finder"
        : "";

    const linksHtml = NAV_ITEMS.map((item) => {
      const isActive = activePage === item.id || (activePage === "subject" && item.id === "curriculum") || (activePage === "standard" && item.id === "curriculum");
      return `<a href="${item.href}" class="${isActive ? "active" : ""}">${item.label}</a>`;
    }).join("");

    mount.innerHTML = `
      <header class="navbar ${navAccent}" role="banner">
        <div class="navbar-corner-bird" aria-hidden="true">${KOTARE_NAV_CORNER_SVG}</div>
        <div class="navbar-inner">
          <a href="index.html" class="nav-logo" aria-label="Study.Hub Home">
            <span>Study</span><span class="brand-dot">.</span><span>Hub</span>
          </a>

          <nav class="nav-links" id="primaryNavLinks" aria-label="Main navigation">
            ${linksHtml}
          </nav>

          <div class="nav-actions">
            <button type="button" id="globalSearchTrigger" class="nav-search-btn" aria-label="Search Study.Hub (Ctrl+K)">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <circle cx="9" cy="9" r="6"/>
                <path d="M13.5 13.5L17.5 17.5" stroke-linecap="round"/>
              </svg>
              <span class="nav-search-label">Search</span>
              <kbd class="nav-kbd">Ctrl K</kbd>
            </button>

            <button type="button" id="navAccountBtn" class="nav-account-btn" aria-label="Account and sign in"></button>

            <div class="settings-menu">
              <button type="button" id="settingsMenuBtn" class="settings-menu-btn" aria-haspopup="true" aria-expanded="false">
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                  <circle cx="10" cy="10" r="3"/>
                  <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" stroke-linecap="round"/>
                </svg>
                <span>Settings</span>
              </button>
              <div class="settings-menu-dropdown" id="settingsMenuDropdown" role="menu">
                <div class="settings-group">
                  <p class="settings-label">Theme</p>
                  <div class="settings-row">
                    <button type="button" class="settings-option" data-theme="dark">Dark Navy</button>
                    <button type="button" class="settings-option" data-theme="light">Light</button>
                  </div>
                </div>
                <div class="settings-group">
                  <p class="settings-label">Text Size</p>
                  <div class="settings-row">
                    <button type="button" class="settings-option" data-textsize="small">Small</button>
                    <button type="button" class="settings-option" data-textsize="normal">Normal</button>
                    <button type="button" class="settings-option" data-textsize="large">Large</button>
                  </div>
                </div>
                <div class="settings-group">
                  <p class="settings-label">Reading Font</p>
                  <div class="settings-row">
                    <button type="button" class="settings-option" data-font="default">DM Sans</button>
                    <button type="button" class="settings-option" data-font="dyslexic">Dyslexic-friendly</button>
                  </div>
                </div>
                <div class="settings-group">
                  <p class="settings-label">School Profile (16 NZ Schools)</p>
                  <select id="globalSchoolSelect" class="settings-select" aria-label="Select school">
                    ${buildSchoolOptionsHtml(profile.schoolId)}
                  </select>
                </div>
                <div class="settings-group" style="margin-top:0.85rem; margin-bottom:0;">
                  <p class="settings-label">Account &amp; Tools</p>
                  <div class="settings-row">
                    <button type="button" class="settings-option" id="settingsEditNameBtn">Display Name</button>
                    <button type="button" class="settings-option" id="settingsExportBtn">Export JSON</button>
                  </div>
                  <div class="settings-row" style="margin-top:0.45rem;">
                    <a href="teacher.html" class="settings-option" style="text-align:center; text-decoration:none;">Teacher Studio</a>
                  </div>
                </div>
              </div>
            </div>

            <button type="button" id="mobileMenuBtn" class="mobile-menu-btn" aria-label="Open menu" aria-expanded="false">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>
        <div class="mobile-nav-drawer" id="mobileNavDrawer" hidden>
          ${linksHtml}
        </div>
      </header>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("appFooter");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-corner-bird" aria-hidden="true">${KOTARE_MASCOT_SVG}</div>
        <div class="footer-inner">
          <div class="footer-brand">
            <strong>Study.Hub</strong>
            <span>NCEA Learning Platform for Aotearoa New Zealand Secondary Students</span>
          </div>
          <div class="footer-links">
            <a href="curriculum.html">Curriculum</a>
            <a href="practice.html">Question Bank</a>
            <a href="ncea-guide.html">WSCW NCEA Guide</a>
            <a href="group-finder.html">Groups &amp; School</a>
            <a href="resources.html">Resource Hub</a>
            <a href="teacher.html">Teachers</a>
            <a href="about.html">About</a>
            <a href="https://averybeuth.xyz/" target="_blank" rel="noopener noreferrer">averybeuth.xyz</a>
          </div>
        </div>
      </footer>
    `;
  }

  function initSettingsControls() {
    const store = window.StudyHubStore;
    if (!store) return;

    const btn = document.getElementById("settingsMenuBtn");
    const dropdown = document.getElementById("settingsMenuDropdown");
    const options = document.querySelectorAll(".settings-option");
    const schoolSelect = document.getElementById("globalSchoolSelect");

    function syncSelected() {
      const theme = store.getTheme();
      const size = store.getTextSize();
      const font = store.getFont();
      options.forEach((opt) => {
        const active =
          (opt.dataset.theme && opt.dataset.theme === theme) ||
          (opt.dataset.textsize && opt.dataset.textsize === size) ||
          (opt.dataset.font && opt.dataset.font === font);
        opt.classList.toggle("selected", !!active);
        opt.setAttribute("aria-pressed", String(!!active));
      });
    }

    syncSelected();

    if (btn && dropdown) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = dropdown.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
      dropdown.addEventListener("click", (e) => e.stopPropagation());
      document.addEventListener("click", () => {
        if (dropdown.classList.contains("open")) {
          dropdown.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    }

    options.forEach((opt) => {
      opt.addEventListener("click", () => {
        if (opt.dataset.theme) store.setTheme(opt.dataset.theme);
        if (opt.dataset.textsize) store.setTextSize(opt.dataset.textsize);
        if (opt.dataset.font) store.setFont(opt.dataset.font);
        syncSelected();
      });
    });

    if (schoolSelect) {
      schoolSelect.addEventListener("change", () => {
        store.updateProfile({ schoolId: schoolSelect.value });
        showToast("School profile updated");
        document.dispatchEvent(new CustomEvent("studyhub:school-changed", { detail: { schoolId: schoolSelect.value } }));
      });
    }

    const editNameBtn = document.getElementById("settingsEditNameBtn");
    if (editNameBtn) {
      editNameBtn.addEventListener("click", () => {
        const curName = store.getProfile().name || "";
        const next = window.prompt("Enter your first name (saved only on this device):", curName);
        if (next !== null) {
          store.updateProfile({ name: next.trim().slice(0, 40) });
          showToast("Display name updated");
          document.dispatchEvent(new CustomEvent("studyhub:school-changed"));
        }
      });
    }

    const exportBtn = document.getElementById("settingsExportBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const snapshot = store.exportStudentSnapshot();
        const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "studyhub-progress-" + (snapshot.studentName || "student").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
        a.click();
        URL.revokeObjectURL(url);
        showToast("Progress snapshot downloaded");
      });
    }

    // Mobile nav toggle
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileNavDrawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const nextHidden = !mobileDrawer.hidden;
        mobileDrawer.hidden = nextHidden;
        mobileBtn.setAttribute("aria-expanded", String(!nextHidden));
      });
    }
  }

  function initGlobalSearchModal() {
    const trigger = document.getElementById("globalSearchTrigger");
    if (!trigger || !window.StudyHubSearch) return;

    const overlay = document.createElement("div");
    overlay.id = "globalSearchOverlay";
    overlay.className = "search-modal-overlay";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Search Study.Hub");

    const cats = window.StudyHubSearch.categories;
    overlay.innerHTML = `
      <div class="search-modal">
        <div class="search-modal-input-row">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="9" cy="9" r="6"/>
            <path d="M13.5 13.5L17.5 17.5" stroke-linecap="round"/>
          </svg>
          <input type="search" id="globalSearchInput" placeholder="Search standards (AS91261), subjects, topics, questions, rooms, resources..." autocomplete="off" />
          <button type="button" id="globalSearchClose" class="btn-icon-close" aria-label="Close search">Esc</button>
        </div>
        <div class="search-modal-cats" id="globalSearchCats">
          ${cats.map((c, idx) => `<button type="button" class="chip-btn ${idx === 0 ? "active" : ""}" data-search-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("")}
        </div>
        <div class="search-modal-results" id="globalSearchResults"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    const input = document.getElementById("globalSearchInput");
    const resultsEl = document.getElementById("globalSearchResults");
    const closeBtn = document.getElementById("globalSearchClose");
    const catBtns = overlay.querySelectorAll("[data-search-cat]");

    let activeCat = "All";
    let activeIdx = 0;
    let currentItems = [];

    function renderResults() {
      currentItems = window.StudyHubSearch.search(input.value, activeCat);
      activeIdx = 0;

      if (!currentItems.length) {
        resultsEl.innerHTML = `<div class="search-empty">No matching results found for "${escapeHtml(input.value)}". Try another keyword or switch category.</div>`;
        return;
      }

      resultsEl.innerHTML = currentItems
        .map(
          (item, i) => `
          <a href="${item.url}" class="search-result-row ${i === 0 ? "focused" : ""}" data-res-idx="${i}" ${item.action ? `data-cmd-action="${escapeHtml(item.action)}"` : ""}>
            <div class="search-result-main">
              <div class="search-result-title">${escapeHtml(item.title)}</div>
              <div class="search-result-sub">${escapeHtml(item.subtitle)}</div>
            </div>
            <div class="search-result-tags">
              <span class="pill pill-muted">${escapeHtml(item.category)}</span>
              ${item.badge ? `<span class="pill pill-accent">${escapeHtml(item.badge)}</span>` : ""}
            </div>
          </a>`
        )
        .join("");

      resultsEl.querySelectorAll("[data-cmd-action]").forEach((row) => {
        row.addEventListener("click", (e) => {
          e.preventDefault();
          runSearchAction(row.dataset.cmdAction, row.getAttribute("href"));
        });
      });
    }

    function runSearchAction(action, fallbackUrl) {
      closeSearch();
      if (action === "open-ref") {
        if (window.StudyHubOpenReference) window.StudyHubOpenReference("math");
        return;
      }
      if (action === "toggle-theme" && window.StudyHubStore) {
        const next = window.StudyHubStore.getTheme() === "dark" ? "light" : "dark";
        window.StudyHubStore.setTheme(next);
        showToast("Switched to " + (next === "dark" ? "Dark Navy" : "Light") + " theme");
        return;
      }
      if (action === "open-auth") {
        if (window.StudyHubOpenAuth) window.StudyHubOpenAuth("signin");
        return;
      }
      if (action && action.startsWith("select-school:")) {
        const sid = action.slice("select-school:".length);
        if (window.StudyHubStore) window.StudyHubStore.updateProfile({ schoolId: sid });
        const sel = document.getElementById("globalSchoolSelect");
        if (sel) sel.value = sid;
        document.dispatchEvent(new CustomEvent("studyhub:school-changed", { detail: { schoolId: sid } }));
        showToast("School profile switched");
        if (fallbackUrl && !window.location.pathname.endsWith("group-finder.html")) {
          window.location.href = fallbackUrl;
        }
        return;
      }
      if (fallbackUrl && fallbackUrl !== "#") window.location.href = fallbackUrl;
    }

    function openSearch(initialQuery) {
      overlay.hidden = false;
      document.body.classList.add("modal-open");
      if (typeof initialQuery === "string") input.value = initialQuery;
      renderResults();
      setTimeout(() => input.focus(), 20);
    }

    function closeSearch() {
      overlay.hidden = true;
      document.body.classList.remove("modal-open");
    }

    trigger.addEventListener("click", () => openSearch());
    closeBtn.addEventListener("click", closeSearch);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeSearch();
    });

    input.addEventListener("input", renderResults);

    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        catBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCat = btn.dataset.searchCat;
        renderResults();
        input.focus();
      });
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (overlay.hidden) openSearch();
        else closeSearch();
        return;
      }
      if (e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "r") {
        const tag = (e.target && e.target.tagName) || "";
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT" && overlay.hidden) {
          e.preventDefault();
          if (window.StudyHubOpenReference) window.StudyHubOpenReference();
          return;
        }
      }
      if (overlay.hidden) return;
      if (e.key === "Escape") {
        closeSearch();
      } else if (e.key === "ArrowDown" && currentItems.length) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % currentItems.length;
        updateFocusRow();
      } else if (e.key === "ArrowUp" && currentItems.length) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + currentItems.length) % currentItems.length;
        updateFocusRow();
      } else if (e.key === "Enter" && currentItems[activeIdx]) {
        e.preventDefault();
        const picked = currentItems[activeIdx];
        if (picked.action) runSearchAction(picked.action, picked.url);
        else window.location.href = picked.url;
      }
    });

    function updateFocusRow() {
      const rows = resultsEl.querySelectorAll(".search-result-row");
      rows.forEach((r, i) => {
        r.classList.toggle("focused", i === activeIdx);
        if (i === activeIdx) r.scrollIntoView({ block: "nearest" });
      });
    }

    window.StudyHubOpenSearch = openSearch;
  }

  const KOTARE_TIPS_BY_PAGE = {
    home: [
      { text: "Kia ora! I am Kōtare, your study mascot. Pick a subject in Practice to drill strands like Algebra or Statistics, or launch a 5-minute diagnostic.", cta: "Open Practice", href: "practice.html?subject=math" },
      { text: "Short 25-minute focused study sprints beat marathon cramming. Pair a standard lesson with 5 practice questions right after.", cta: "Browse 67 Subjects", href: "curriculum.html" },
      { text: "Need to check your credits, Endorsements, or University Entrance Rank Score? Head to the WSCW NCEA Guide.", cta: "NCEA Calculators", href: "ncea-guide.html" }
    ],
    practice: [
      { text: "Use the Focus Strand pills to target one skill at a time (like Algebra or Organic Chemistry) until your working feels automatic.", cta: "Exam Techniques", href: "#techniques" },
      { text: "For Excellence in NCEA externals, explain WHY each step or mechanism works rather than stopping at a single definition.", cta: "Try Adaptive Mode", href: "#adaptive" },
      { text: "Upload your notes or NZQA exemplars into NotebookLM from the Resource Hub to generate custom self-test questions.", cta: "Open Resource Hub", href: "resources.html" }
    ],
    curriculum: [
      { text: "All 67 official NZQA NCEA subjects are here. Filter by Learning Area or press Ctrl+K anytime to jump straight to a standard code.", cta: "Start Practising", href: "practice.html" },
      { text: "Save the achievement standards you are taking this year so they stay pinned on your Dashboard.", cta: "Go to Dashboard", href: "index.html" }
    ],
    subject: [
      { text: "Click any Achievement Standard card to open its full Learn, Worked Examples, Practice, and Exam Prep page.", cta: "Subject Practice", href: "practice.html" },
      { text: "Compare Current and Historical standards carefully so you revise the exact version assessed this year.", cta: "WSCW NCEA Guide", href: "ncea-guide.html" }
    ],
    standard: [
      { text: "Work through the Learn tab first, then try a Worked Example with the solution covered before jumping into Practice.", cta: "More Questions", href: "practice.html" },
      { text: "Check the Common Mistakes box on this standard page before every mock exam: avoiding predictable traps is fast Merit/Excellence marks.", cta: "Exam Techniques", href: "practice.html#techniques" }
    ],
    "ncea-guide": [
      { text: "Remember: University Entrance Rank Score counts your best 80 credits at Level 3 across up to 5 approved subjects (E = 4, M = 3, A = 2).", cta: "Practice Externals", href: "practice.html" },
      { text: "Course Endorsement needs 14+ credits at Merit or Excellence in one subject, including at least 3 internal and 3 external credits.", cta: "Browse Standards", href: "curriculum.html" }
    ],
    "group-finder": [
      { text: "Studying with a small group works best when everyone attempts 3 questions solo first, then teaches their method to the group.", cta: "Practice Bank", href: "practice.html" },
      { text: "Use the School Space Finder to locate quiet corners like the Library, Waihanga spaces, or study rooms before booking a session.", cta: "Resource Hub", href: "resources.html" }
    ],
    resources: [
      { text: "Try NotebookLM to turn your class PDFs into audio summaries and study guides, then lock key definitions into Anki flashcards.", cta: "Practice Questions", href: "practice.html" },
      { text: "Desmos and NZGrapher are essential for visualising functions, calculus gradients, and bivariate statistics.", cta: "Math Practice", href: "practice.html?subject=math" }
    ],
    teacher: [
      { text: "Build a custom Timed Exam from any of the 182 practice questions and share the generated link straight with your class.", cta: "View Question Bank", href: "practice.html" }
    ],
    about: [
      { text: "Kia ora! The Kōtare (New Zealand kingfisher) is sharp-eyed, patient, and decisive: everything we want your NCEA study sessions to feel like.", cta: "Start Studying", href: "practice.html" }
    ]
  };

  function decorateHeaderMascots() {
    const targets = document.querySelectorAll(".page-header, .std-hero, .subject-header, .dash-hero");
    targets.forEach((el) => {
      if (el.querySelector(".hero-corner-mascot")) return;
      const badge = document.createElement("div");
      badge.className = "hero-corner-mascot";
      badge.setAttribute("aria-hidden", "true");
      badge.innerHTML = KOTARE_MASCOT_SVG;
      el.appendChild(badge);
    });
    const aboutSlot = document.getElementById("aboutMascotSlot");
    if (aboutSlot && !aboutSlot.innerHTML.trim()) {
      aboutSlot.innerHTML = KOTARE_MASCOT_SVG;
    }
  }

  let kotareCheerFn = null;

  function initKotareMascot() {
    if (document.getElementById("kotareDock")) return;
    const pageId = document.body.dataset.page || "home";
    const tips = KOTARE_TIPS_BY_PAGE[pageId] || KOTARE_TIPS_BY_PAGE.home;
    let tipIdx = 0;
    let bubbleOpen = false;
    let minimized = false;
    try {
      minimized = localStorage.getItem("studyhub_kotare_min") === "1";
    } catch (e) {}

    const dock = document.createElement("aside");
    dock.id = "kotareDock";
    dock.className = "kotare-dock";
    dock.setAttribute("aria-label", "Kōtare Study Mascot");
    document.body.appendChild(dock);

    function triggerHop() {
      dock.classList.remove("hop");
      void dock.offsetWidth;
      dock.classList.add("hop");
    }

    function renderDock(customCheer) {
      dock.classList.toggle("bubble-open", bubbleOpen);
      if (minimized) {
        dock.innerHTML = `
          <button type="button" class="kotare-restore-btn" id="kotareRestoreBtn" title="Bring back Kōtare study mascot">
            <span>Show Kōtare</span>
          </button>
        `;
        document.getElementById("kotareRestoreBtn").addEventListener("click", () => {
          minimized = false;
          bubbleOpen = true;
          try { localStorage.setItem("studyhub_kotare_min", "0"); } catch (e) {}
          renderDock();
          triggerHop();
        });
        return;
      }

      const tip = tips[tipIdx % tips.length];
      const msgText = customCheer || tip.text;

      dock.innerHTML = `
        ${
          bubbleOpen
            ? `<div class="kotare-bubble" role="status">
                <div class="kotare-bubble-head">
                  <span class="kotare-bubble-name">Kōtare Study Mascot</span>
                  <div style="display:flex; gap:4px;">
                    <button type="button" class="kotare-bubble-close" id="kotareMinBtn" title="Tuck mascot away">Tuck away</button>
                    <button type="button" class="kotare-bubble-close" id="kotareCloseBtn" aria-label="Close tip">Close</button>
                  </div>
                </div>
                <p class="kotare-bubble-text">${escapeHtml(msgText)}</p>
                <div class="kotare-bubble-actions">
                  <a href="${escapeHtml(tip.href)}" class="btn btn-green btn-sm">${escapeHtml(tip.cta)}</a>
                  <div class="kotare-bubble-btns">
                    <button type="button" class="btn btn-ghost btn-sm" id="kotareNextTipBtn">Next tip</button>
                  </div>
                </div>
              </div>`
            : ""
        }
        <button type="button" class="kotare-trigger" id="kotareTriggerBtn" aria-expanded="${String(bubbleOpen)}" aria-label="Kōtare study tip companion">
          <span class="kotare-pill-tag">${bubbleOpen ? "Kōtare" : "Kōtare tip"}</span>
          <span class="kotare-bird-wrap">${KOTARE_MASCOT_SVG}</span>
        </button>
      `;

      document.getElementById("kotareTriggerBtn").addEventListener("click", () => {
        bubbleOpen = !bubbleOpen;
        renderDock();
        triggerHop();
      });

      const closeBtn = document.getElementById("kotareCloseBtn");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          bubbleOpen = false;
          renderDock();
        });
      }
      const minBtn = document.getElementById("kotareMinBtn");
      if (minBtn) {
        minBtn.addEventListener("click", () => {
          minimized = true;
          bubbleOpen = false;
          try { localStorage.setItem("studyhub_kotare_min", "1"); } catch (e) {}
          renderDock();
        });
      }
      const nextBtn = document.getElementById("kotareNextTipBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          tipIdx = (tipIdx + 1) % tips.length;
          renderDock();
          triggerHop();
        });
      }
    }

    kotareCheerFn = (msg) => {
      if (minimized) return;
      dock.classList.add("peek-tip");
      const tag = dock.querySelector(".kotare-pill-tag");
      if (tag && !bubbleOpen) tag.textContent = msg;
      triggerHop();
      setTimeout(() => {
        dock.classList.remove("peek-tip");
        const t2 = dock.querySelector(".kotare-pill-tag");
        if (t2 && !bubbleOpen) t2.textContent = "Kōtare tip";
      }, 2600);
    };

    renderDock();
  }

  function initAccountModal() {
    const auth = window.StudyHubAuth;
    const store = window.StudyHubStore;
    const triggerBtn = document.getElementById("navAccountBtn");
    if (!auth || !triggerBtn) return;

    function refreshNavAccountBtn() {
      const user = auth.getCurrentUser();
      if (user) {
        const firstName = user.name.split(/\s+/)[0];
        triggerBtn.innerHTML = `<span class="nav-avatar-dot">${escapeHtml(user.initials)}</span><span>${escapeHtml(firstName)}</span>`;
      } else {
        triggerBtn.innerHTML = `<span>Sign in</span>`;
      }
    }

    refreshNavAccountBtn();

    const overlay = document.createElement("div");
    overlay.id = "studyHubAuthOverlay";
    overlay.className = "search-modal-overlay";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Study.Hub Account");
    document.body.appendChild(overlay);

    let mode = "signin"; // signin | register

    function closeModal() {
      overlay.hidden = true;
      document.body.classList.remove("modal-open");
    }

    function openModal(initialMode) {
      if (initialMode) mode = initialMode;
      renderModal();
      overlay.hidden = false;
      document.body.classList.add("modal-open");
    }

    function renderModal(errMsg) {
      const user = auth.getCurrentUser();
      const accounts = auth.getAccounts();

      if (user) {
        const prog = store ? store.getProgress() : { completedLessons: {}, questionAttempts: {}, savedStandards: [] };
        const lessons = Object.keys(prog.completedLessons || {}).length;
        const qs = Object.keys(prog.questionAttempts || {}).length;
        const saved = (prog.savedStandards || []).length;

        overlay.innerHTML = `
          <div class="auth-modal">
            <div class="auth-modal-head">
              <div>
                <h2>Your Study.Hub Account</h2>
                <p class="muted-note">Progress and saved standards stay tied to this profile.</p>
              </div>
              <button type="button" class="btn-icon-close" id="authCloseBtn">Esc</button>
            </div>

            <div class="auth-profile-card">
              <div class="auth-avatar-lg">${escapeHtml(user.initials)}</div>
              <div>
                <strong style="display:block; font-size:1rem;">${escapeHtml(user.name)}</strong>
                <span class="muted-note">${escapeHtml(user.identifier)}</span>
              </div>
            </div>

            <div class="dash-progress-strip" style="margin-top:0; grid-template-columns:repeat(3, minmax(0, 1fr));">
              <div class="dash-stat-item">
                <span class="dash-stat-num tabular">${lessons}</span>
                <span class="dash-stat-lbl">Lessons</span>
              </div>
              <div class="dash-stat-item">
                <span class="dash-stat-num tabular">${qs}</span>
                <span class="dash-stat-lbl">Questions</span>
              </div>
              <div class="dash-stat-item">
                <span class="dash-stat-num tabular">${saved}</span>
                <span class="dash-stat-lbl">Saved</span>
              </div>
            </div>

            <div class="auth-actions-stack">
              <button type="button" class="btn btn-secondary" id="authExportBackupBtn">Download Account Backup (JSON)</button>
              <label class="btn btn-secondary" style="cursor:pointer;">
                <span>Restore Backup File</span>
                <input type="file" id="authImportBackupInput" accept="application/json" style="display:none;" />
              </label>
              <button type="button" class="btn btn-ghost" id="authSignOutBtn">Sign Out</button>
            </div>

            <div class="auth-notice">
              Accounts are saved in this browser only: you need to use the same browser to stay signed in, or download a backup file anytime to move your progress.
            </div>
          </div>
        `;

        document.getElementById("authCloseBtn").addEventListener("click", closeModal);
        document.getElementById("authSignOutBtn").addEventListener("click", () => {
          auth.signOut();
          refreshNavAccountBtn();
          closeModal();
          showToast("Signed out to Guest mode");
          window.location.reload();
        });
        document.getElementById("authExportBackupBtn").addEventListener("click", () => {
          if (!store) return;
          const backup = store.exportFullAccountBackup({ name: user.name, identifier: user.identifier });
          const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "studyhub-backup-" + user.identifier.replace(/[^a-z0-9]+/gi, "-") + ".json";
          a.click();
          URL.revokeObjectURL(url);
          showToast("Account backup downloaded");
        });
        document.getElementById("authImportBackupInput").addEventListener("change", (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file || !store) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(reader.result);
              if (store.importFullAccountBackup(parsed)) {
                showToast("Backup restored! Refreshing...");
                setTimeout(() => window.location.reload(), 500);
              } else {
                showToast("That file is not a valid Study.Hub backup");
              }
            } catch (err) {
              showToast("Could not read backup file");
            }
          };
          reader.readAsText(file);
        });
        return;
      }

      overlay.innerHTML = `
        <div class="auth-modal">
          <div class="auth-modal-head">
            <div>
              <h2>${mode === "signin" ? "Sign in to Study.Hub" : "Create a Study.Hub Account"}</h2>
              <p class="muted-note">${mode === "signin" ? "Access your saved standards, subjects, and practice progress." : "Keep your NCEA progress separate on shared devices."}</p>
            </div>
            <button type="button" class="btn-icon-close" id="authCloseBtn">Esc</button>
          </div>

          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab ${mode === "signin" ? "active" : ""}" data-auth-mode="signin">Sign In</button>
            <button type="button" class="auth-tab ${mode === "register" ? "active" : ""}" data-auth-mode="register">Create Account</button>
          </div>

          ${errMsg ? `<div class="auth-error" role="alert">${escapeHtml(errMsg)}</div>` : ""}

          ${
            mode === "signin"
              ? `<form id="authSignInForm" class="form-stack">
                  <label class="field-group">
                    <span>Username or Email</span>
                    <input type="text" id="authLoginId" class="input" placeholder="e.g. tommy or tommy@school.nz" autocomplete="username" required />
                  </label>
                  <label class="field-group">
                    <span>Password</span>
                    <input type="password" id="authLoginPw" class="input" placeholder="Enter your password" autocomplete="current-password" required />
                  </label>
                  <button type="submit" class="btn btn-primary">Sign In</button>
                </form>
                ${
                  accounts.length
                    ? `<div style="margin-top:1.1rem;">
                        <p class="settings-label">Accounts on this device</p>
                        <div class="auth-accounts-list">
                          ${accounts
                            .map(
                              (a) => `
                              <div class="auth-account-row">
                                <span><strong>${escapeHtml(a.name)}</strong> <span class="muted-note">${escapeHtml(a.identifier)}</span></span>
                                <button type="button" class="btn btn-ghost btn-sm" data-prefill-id="${escapeHtml(a.identifier)}">Select</button>
                              </div>`
                            )
                            .join("")}
                        </div>
                      </div>`
                    : ""
                }`
              : `<form id="authRegisterForm" class="form-stack">
                  <label class="field-group">
                    <span>Your Name</span>
                    <input type="text" id="authRegName" class="input" placeholder="e.g. Tommy Rhind" autocomplete="name" required />
                  </label>
                  <label class="field-group">
                    <span>Username or Email</span>
                    <input type="text" id="authRegId" class="input" placeholder="e.g. tommy or tommy@school.nz" autocomplete="username" required />
                  </label>
                  <label class="field-group">
                    <span>Password (6+ characters)</span>
                    <input type="password" id="authRegPw" class="input" placeholder="Create a password" autocomplete="new-password" minlength="6" required />
                  </label>
                  <div class="form-row-2">
                    <label class="field-group">
                      <span>NCEA Level</span>
                      <select id="authRegLevel" class="select">
                        <option value="L1">Level 1</option>
                        <option value="L2" selected>Level 2</option>
                        <option value="L3">Level 3</option>
                        <option value="Scholarship">Scholarship</option>
                      </select>
                    </label>
                    <label class="field-group">
                      <span>School</span>
                      <select id="authRegSchool" class="select">
                        ${buildSchoolOptionsHtml(store ? store.getProfile().schoolId : "wscw")}
                      </select>
                    </label>
                  </div>
                  <button type="submit" class="btn btn-green">Create Account</button>
                </form>`
          }

          <div class="auth-notice">
            You need to use the same browser to stay signed in and keep your account progress (passwords are hashed locally with SHA-256; you can also export a backup file anytime).
          </div>
        </div>
      `;

      document.getElementById("authCloseBtn").addEventListener("click", closeModal);
      overlay.querySelectorAll("[data-auth-mode]").forEach((b) => {
        b.addEventListener("click", () => {
          mode = b.dataset.authMode;
          renderModal();
        });
      });
      overlay.querySelectorAll("[data-prefill-id]").forEach((b) => {
        b.addEventListener("click", () => {
          const inp = document.getElementById("authLoginId");
          if (inp) {
            inp.value = b.dataset.prefillId;
            const pw = document.getElementById("authLoginPw");
            if (pw) pw.focus();
          }
        });
      });

      const signInForm = document.getElementById("authSignInForm");
      if (signInForm) {
        signInForm.addEventListener("submit", async (e) => {
          e.preventDefault();
          const res = await auth.signIn({
            identifier: document.getElementById("authLoginId").value,
            password: document.getElementById("authLoginPw").value
          });
          if (!res.ok) {
            renderModal(res.error);
            return;
          }
          refreshNavAccountBtn();
          closeModal();
          showToast("Welcome back, " + res.user.name);
          setTimeout(() => window.location.reload(), 350);
        });
      }

      const regForm = document.getElementById("authRegisterForm");
      if (regForm) {
        regForm.addEventListener("submit", async (e) => {
          e.preventDefault();
          const res = await auth.register({
            name: document.getElementById("authRegName").value,
            identifier: document.getElementById("authRegId").value,
            password: document.getElementById("authRegPw").value,
            nceaLevel: document.getElementById("authRegLevel").value,
            schoolId: document.getElementById("authRegSchool").value,
            keepGuestData: true
          });
          if (!res.ok) {
            renderModal(res.error);
            return;
          }
          refreshNavAccountBtn();
          closeModal();
          showToast("Account created for " + res.user.name);
          setTimeout(() => window.location.reload(), 350);
        });
      }
    }

    triggerBtn.addEventListener("click", () => openModal("signin"));
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !overlay.hidden) closeModal();
    });

    window.StudyHubOpenAuth = openModal;
  }

  function initReferenceDrawer() {
    const sheets = window.STUDYHUB_REFERENCE_SHEETS;
    if (!Array.isArray(sheets) || !sheets.length) return;

    const overlay = document.createElement("div");
    overlay.id = "refDrawerOverlay";
    overlay.className = "ref-drawer-overlay";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "NCEA Formula and Reference Sheet");
    document.body.appendChild(overlay);

    let activeId = sheets[0].id;

    function mapSubjectToSheet(subjId) {
      if (!subjId) return activeId;
      if (["math", "physics", "chemistry", "biology"].includes(subjId)) return subjId;
      if (["english", "history", "geography", "economics"].includes(subjId)) return "humanities";
      return activeId;
    }

    function renderDrawer() {
      const sheet = sheets.find((s) => s.id === activeId) || sheets[0];
      overlay.innerHTML = `
        <div class="ref-drawer">
          <div class="ref-drawer-head">
            <div>
              <h2>NCEA Formula &amp; Reference Sheet</h2>
              <p class="muted-note">Quick equations, reagents, and essay frameworks while you study.</p>
            </div>
            <button type="button" class="btn-icon-close" id="refDrawerCloseBtn">Esc</button>
          </div>
          <div class="ref-tabs" role="tablist">
            ${sheets
              .map(
                (s) => `<button type="button" class="chip-btn ${s.id === sheet.id ? "active" : ""}" data-ref-tab="${escapeHtml(s.id)}">${escapeHtml(s.label)}</button>`
              )
              .join("")}
          </div>
          <div class="ref-note">${escapeHtml(sheet.note)}</div>
          <div class="ref-groups">
            ${sheet.groups
              .map(
                (g) => `
                <section class="ref-group">
                  <h3>${escapeHtml(g.title)}</h3>
                  <div class="ref-rows">
                    ${g.rows
                      .map(
                        (r) => `
                        <div class="ref-row">
                          <span class="ref-key">${escapeHtml(r[0])}</span>
                          <span class="ref-val">${escapeHtml(r[1])}</span>
                        </div>`
                      )
                      .join("")}
                  </div>
                </section>`
              )
              .join("")}
          </div>
        </div>
      `;

      document.getElementById("refDrawerCloseBtn").addEventListener("click", closeDrawer);
      overlay.querySelectorAll("[data-ref-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.dataset.refTab;
          renderDrawer();
        });
      });
    }

    function openDrawer(subjHint) {
      activeId = mapSubjectToSheet(subjHint);
      renderDrawer();
      overlay.hidden = false;
      document.body.classList.add("modal-open");
    }

    function closeDrawer() {
      overlay.hidden = true;
      document.body.classList.remove("modal-open");
    }

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeDrawer();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !overlay.hidden) closeDrawer();
    });

    window.StudyHubOpenReference = openDrawer;
  }

  // Apply appearance immediately so there is zero flash
  if (window.StudyHubStore) {
    window.StudyHubStore.applyAppearance();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.StudyHubStore) window.StudyHubStore.applyAppearance();
    renderNavbar();
    renderFooter();
    initSettingsControls();
    initAccountModal();
    initReferenceDrawer();
    initGlobalSearchModal();
    initKotareMascot();
    decorateHeaderMascots();
    // Re-check once after dynamic page controllers render hero banners
    setTimeout(decorateHeaderMascots, 60);
    setTimeout(decorateHeaderMascots, 260);
  });

  window.StudyHubUI = {
    escapeHtml,
    showToast,
    KOTARE_MASCOT_SVG,
    decorateHeaderMascots,
    kotareCheer(msg) {
      if (kotareCheerFn) kotareCheerFn(msg);
    }
  };
})();
