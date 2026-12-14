/* ==========================================================================
   Study.Hub Group Finder & Western Springs College Campus Space Finder
   Preserves live PHP/MySQL study group listings, post/delete, admin panel,
   Pomodoro study timer, and discussion prompts; adds full WSCW Campus Room
   & Learning Space Finder (all 63 verified spaces grouped by building/floor).
   ========================================================================== */

(function () {
  "use strict";

  const esc = (s) => (window.StudyHubUI ? window.StudyHubUI.escapeHtml(s) : String(s == null ? "" : s));

  // =========================================================================
  // 1. WESTERN SPRINGS COLLEGE / NGA PUNA O WAIOREA CAMPUS SPACE FINDER
  // =========================================================================
  function initCampusFinder() {
    const root = document.getElementById("campusFinderRoot");
    if (!root || !window.STUDYHUB_SCHOOLS) return;

    const params = new URLSearchParams(window.location.search);
    let selectedId = params.get("location") || "";

    function renderCampusSection() {
      const profile = window.StudyHubStore ? window.StudyHubStore.getProfile() : { schoolId: "wscw" };
      const school = window.STUDYHUB_SCHOOLS[profile.schoolId] || window.STUDYHUB_SCHOOLS.wscw;

      const allSchools = Object.values(window.STUDYHUB_SCHOOLS);
      const schoolSwitcherHtml = `
        <div class="card" style="margin-bottom:1.25rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap;">
          <div>
            <span class="pill pill-accent">${esc(school.region)}</span>
            <h3 style="margin-top:6px;">${esc(school.name)}</h3>
            <p class="muted-note" style="margin-top:2px;">${esc(school.note)}</p>
          </div>
          <div style="display:flex; gap:0.6rem; align-items:center; flex-wrap:wrap;">
            <select id="inlineSchoolSwitch" class="select" aria-label="Switch Aotearoa NZ school">
              ${allSchools.map((s) => `<option value="${esc(s.id)}" ${s.id === school.id ? "selected" : ""}>${esc(s.name)}${s.hasCampusFinder ? " (63 rooms mapped)" : ""}</option>`).join("")}
            </select>
            ${school.website ? `<a href="${esc(school.website)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">School Site &#8599;</a>` : ""}
          </div>
        </div>`;

      function bindInlineSchoolSwitch() {
        const sw = document.getElementById("inlineSchoolSwitch");
        if (!sw) return;
        sw.addEventListener("change", () => {
          if (window.StudyHubStore) window.StudyHubStore.updateProfile({ schoolId: sw.value });
          const gSel = document.getElementById("globalSchoolSelect");
          if (gSel) gSel.value = sw.value;
          if (window.StudyHubUI) window.StudyHubUI.showToast("Switched school profile");
          document.dispatchEvent(new CustomEvent("studyhub:school-changed", { detail: { schoolId: sw.value } }));
        });
      }

      if (!school.hasCampusFinder) {
        const mailSubj = encodeURIComponent("Add School Spaces & Courses - " + school.name);
        root.innerHTML = `
          ${schoolSwitcherHtml}
          <div class="grid-2">
            <div class="card">
              <span class="pill pill-level" style="margin-bottom:8px;">${esc(school.qualifications || "NCEA Levels 1 to 3")}</span>
              <h3>${esc(school.name)} Study Hub</h3>
              <p class="muted-note" style="margin-top:8px;">Study.Hub never invents fake room layouts. Your school's full NCEA learning suite (all 67 NZQA subjects, 182 strand questions, 80 flashcards, 2026 exam timetable, and study groups) is ready right now.</p>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px;">
                <a href="ncea-guide.html#timetable" class="btn btn-primary btn-sm">2026 Exam Timetable</a>
                <a href="practice.html" class="btn btn-secondary btn-sm">Practice &amp; Flashcards</a>
                <a href="mailto:averybeuth@gmail.com?subject=${mailSubj}" class="btn btn-ghost btn-sm">Submit Room Map</a>
              </div>
            </div>
            <div class="card">
              <span class="pill pill-a" style="margin-bottom:8px;">Fully Mapped Example</span>
              <h3>Western Springs College / Ngā Puna o Waiōrea</h3>
              <p class="muted-note" style="margin-top:8px;">Want to preview a fully mapped school directory? Switch to Western Springs College to browse all 63 verified learning spaces across Ken Havill Centre and Waiōrea Tari / Waioteao.</p>
              <button type="button" class="btn btn-secondary btn-sm" id="switchToWscwBtn" style="margin-top:14px;">Preview WSCW 63 Spaces</button>
            </div>
          </div>`;
        bindInlineSchoolSwitch();
        document.getElementById("switchToWscwBtn").addEventListener("click", () => {
          if (window.StudyHubStore) window.StudyHubStore.updateProfile({ schoolId: "wscw" });
          const sel = document.getElementById("globalSchoolSelect");
          if (sel) sel.value = "wscw";
          renderCampusSection();
        });
        return;
      }

      const locations = school.locations || [];
      const buildings = Array.from(new Set(locations.map((l) => l.building)));
      const floors = Array.from(new Set(locations.map((l) => l.floor)));
      const categories = Array.from(new Set(locations.map((l) => l.category))).sort();

      root.innerHTML = `
        ${schoolSwitcherHtml}
        <div class="campus-finder-header">
          <div>
            <h2 class="section-heading">School Space &amp; Room Finder (${locations.length} verified spaces)</h2>
            <p class="muted-note">Search or filter learning spaces across School Spaces, Ken Havill Centre for Learning (Levels 1 to 3), and Waiōrea Tari / Waioteao (Levels 1 to 2).</p>
          </div>
        </div>

        <div class="filter-bar campus-filter-bar">
          <input type="search" id="campusSearch" class="input" placeholder="Search room or space (e.g. Library, Kauri, Pūkeko, Waihanga Tahi, TAPAC)..." aria-label="Search school locations" />
          <select id="campusBuilding" class="select" aria-label="Filter by building">
            <option value="all">All Buildings (${locations.length})</option>
            ${buildings.map((b) => `<option value="${esc(b)}">${esc(b)}</option>`).join("")}
          </select>
          <select id="campusFloor" class="select" aria-label="Filter by floor">
            <option value="all">All Floors</option>
            ${floors.map((f) => `<option value="${esc(f)}">${esc(f)}</option>`).join("")}
          </select>
          <select id="campusCategory" class="select" aria-label="Filter by category">
            <option value="all">All Categories</option>
            ${categories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}
          </select>
        </div>

        <div class="campus-layout">
          <div id="campusGroupsList" class="campus-groups-list"></div>
          <aside class="card campus-detail-card" id="campusDetailPanel" aria-live="polite"></aside>
        </div>
      `;
      bindInlineSchoolSwitch();

      const searchEl = document.getElementById("campusSearch");
      const bldEl = document.getElementById("campusBuilding");
      const flrEl = document.getElementById("campusFloor");
      const catEl = document.getElementById("campusCategory");
      const listEl = document.getElementById("campusGroupsList");
      const detailEl = document.getElementById("campusDetailPanel");

      function renderDetail() {
        const loc = locations.find((l) => l.id === selectedId) || locations[0];
        if (!loc) return;
        selectedId = loc.id;
        detailEl.innerHTML = `
          <span class="pill pill-accent">${esc(loc.building)}</span>
          <h3 style="margin-top:10px;">${esc(loc.name)}</h3>
          <div class="q-badges" style="margin:10px 0 14px;">
            <span class="pill pill-level">${esc(loc.floor)}</span>
            <span class="pill pill-muted">${esc(loc.category)}</span>
          </div>
          <div class="detail-block">
            <span class="detail-label verified-lbl">Verified Location Information</span>
            <p>${esc(loc.verifiedInfo)}</p>
          </div>
          <div class="detail-block">
            <span class="detail-label tbc-lbl">Needs Confirmation</span>
            <p>${esc(loc.needsConfirmation)}</p>
          </div>
          <div class="detail-actions">
            <button type="button" class="btn btn-primary btn-sm" id="useRoomInGroupBtn">Meet here (Pre-fill Post a Group)</button>
            <a href="${school.website}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">WSCW Website</a>
          </div>
        `;

        document.getElementById("useRoomInGroupBtn").addEventListener("click", () => {
          const modeSel = document.getElementById("modeSelect");
          const joinInp = document.getElementById("joinInput");
          if (modeSel && joinInp) {
            modeSel.value = "in-person";
            modeSel.dispatchEvent(new Event("change"));
            joinInp.value = loc.name + " (" + loc.building + ", " + loc.floor + ")";
            const postSec = document.getElementById("postGroup");
            if (postSec) postSec.scrollIntoView({ behavior: "smooth" });
            joinInp.focus();
            if (window.StudyHubUI) window.StudyHubUI.showToast("Location added to Post a Group form");
          }
        });
      }

      function renderSpaces() {
        const q = (searchEl.value || "").trim().toLowerCase();
        const bld = bldEl.value;
        const flr = flrEl.value;
        const cat = catEl.value;

        const filtered = locations.filter((l) => {
          if (bld !== "all" && l.building !== bld) return false;
          if (flr !== "all" && l.floor !== flr) return false;
          if (cat !== "all" && l.category !== cat) return false;
          if (q) {
            const hay = (l.name + " " + l.building + " " + l.floor + " " + l.category).toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        if (!filtered.length) {
          listEl.innerHTML = `<div class="card empty-state">No WSCW school spaces match "${esc(searchEl.value)}".</div>`;
          return;
        }

        // Group cleanly by Building + Floor
        const groups = new Map();
        filtered.forEach((loc) => {
          const key = loc.building === "School Spaces" ? "School Spaces" : loc.building + ": " + loc.floor;
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(loc);
        });

        let html = "";
        groups.forEach((items, groupName) => {
          html += `
            <div class="campus-group-block">
              <div class="campus-group-head">
                <h4>${esc(groupName)}</h4>
                <span class="pill pill-muted tabular">${items.length}</span>
              </div>
              <div class="room-chip-grid">
                ${items
                  .map(
                    (loc) => `
                    <button type="button" class="room-chip ${loc.id === selectedId ? "selected" : ""}" data-select-room="${esc(loc.id)}">
                      <span class="room-chip-name">${esc(loc.name)}</span>
                      <span class="room-chip-cat">${esc(loc.category)}</span>
                    </button>`
                  )
                  .join("")}
              </div>
            </div>`;
        });
        listEl.innerHTML = html;

        listEl.querySelectorAll("[data-select-room]").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedId = btn.dataset.selectRoom;
            listEl.querySelectorAll(".room-chip").forEach((c) => c.classList.toggle("selected", c.dataset.selectRoom === selectedId));
            renderDetail();
          });
        });

        if (!selectedId || !filtered.some((l) => l.id === selectedId)) {
          selectedId = filtered[0].id;
        }
        renderDetail();
      }

      [searchEl, bldEl, flrEl, catEl].forEach((el) => {
        el.addEventListener("input", renderSpaces);
        el.addEventListener("change", renderSpaces);
      });

      renderSpaces();
    }

    document.addEventListener("studyhub:school-changed", renderCampusSection);
    renderCampusSection();
  }

  // =========================================================================
  // 2. PRESERVED POMODORO STUDY TIMER
  // =========================================================================
  function initStudyTimer() {
    const timerDisplay = document.getElementById("timerDisplay");
    if (!timerDisplay) return;

    const timerLabel = document.getElementById("timerLabel");
    const timerStartBtn = document.getElementById("timerStartBtn");
    const timerPauseBtn = document.getElementById("timerPauseBtn");
    const timerResetBtn = document.getElementById("timerResetBtn");
    const focusInput = document.getElementById("focusInput");
    const focusSecInput = document.getElementById("focusSecInput");
    const breakInput = document.getElementById("breakInput");
    const breakSecInput = document.getElementById("breakSecInput");
    const timerInputs = [focusInput, focusSecInput, breakInput, breakSecInput];

    let secondsLeft = 25 * 60;
    let isBreak = false;
    let intervalId = null;

    function getTotalSeconds(minInput, secInput) {
      const mins = parseInt(minInput.value, 10);
      const secs = parseInt(secInput.value, 10);
      if (isNaN(mins) || isNaN(secs) || mins < 0 || secs < 0 || secs > 59) return null;
      return mins * 60 + secs;
    }

    function formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
    }

    function updateDisplay() {
      timerDisplay.textContent = formatTime(secondsLeft);
      timerLabel.textContent = isBreak ? "Break Time" : "Focus Session";
    }

    function playTimerSound() {
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = "sine";
        oscillator.frequency.value = 880;
        gainNode.gain.setValueAtTime(0.25, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.6);
      } catch (e) {}
    }

    function validateInputs() {
      const f = getTotalSeconds(focusInput, focusSecInput);
      const b = getTotalSeconds(breakInput, breakSecInput);
      if (f === null || b === null || f <= 0 || b <= 0) {
        if (window.StudyHubUI) window.StudyHubUI.showToast("Enter valid positive focus and break durations (seconds 0 to 59)");
        return false;
      }
      return true;
    }

    function tick() {
      if (secondsLeft > 0) {
        secondsLeft--;
        updateDisplay();
      } else {
        clearInterval(intervalId);
        intervalId = null;
        isBreak = !isBreak;
        secondsLeft = isBreak ? getTotalSeconds(breakInput, breakSecInput) : getTotalSeconds(focusInput, focusSecInput);
        updateDisplay();
        playTimerSound();
        if (window.StudyHubUI) {
          window.StudyHubUI.showToast(isBreak ? "Focus session complete! Time for a break." : "Break over! Ready for your next focus session.", 4500);
        }
        timerInputs.forEach((inp) => (inp.disabled = false));
      }
    }

    timerStartBtn.addEventListener("click", () => {
      if (intervalId) return;
      if (!validateInputs()) return;
      timerInputs.forEach((inp) => (inp.disabled = true));
      intervalId = setInterval(tick, 1000);
    });

    timerPauseBtn.addEventListener("click", () => {
      clearInterval(intervalId);
      intervalId = null;
    });

    timerResetBtn.addEventListener("click", () => {
      clearInterval(intervalId);
      intervalId = null;
      timerInputs.forEach((inp) => (inp.disabled = false));
      isBreak = false;
      const total = getTotalSeconds(focusInput, focusSecInput);
      secondsLeft = total && total > 0 ? total : 25 * 60;
      updateDisplay();
    });

    timerInputs.forEach((inp) => {
      inp.addEventListener("input", () => {
        if (intervalId) return;
        const total = isBreak ? getTotalSeconds(breakInput, breakSecInput) : getTotalSeconds(focusInput, focusSecInput);
        if (total !== null && total >= 0) {
          secondsLeft = total;
          updateDisplay();
        }
      });
    });

    updateDisplay();
  }

  // =========================================================================
  // 3. PRESERVED DISCUSSION PROMPTS
  // =========================================================================
  function initDiscussionPrompts() {
    const promptSubject = document.getElementById("promptSubject");
    const promptGrid = document.getElementById("promptGrid");
    if (!promptSubject || !promptGrid) return;

    const prompts = {
      math: [
        "Explain the method you used to solve this problem to someone else in the group.",
        "What is a real-world situation where this equation would apply?",
        "What mistake would a student commonly make on this type of question?",
        "Can you solve this a different way and get the same answer?",
        "What is the first step you always check before starting this type of problem?"
      ],
      biology: [
        "Explain this process in your own words without using the textbook terms.",
        "How does this system connect to something else we have studied?",
        "What would happen if this process failed or stopped working?",
        "Draw a diagram and explain it to the group.",
        "What is an exam question you think could be asked on this topic?"
      ],
      physics: [
        "Explain this concept using an everyday example.",
        "What formula applies here and why?",
        "What would change in this scenario if one variable doubled?",
        "Where do students usually lose marks on this type of question?",
        "Can you explain this without using any numbers?"
      ],
      chemistry: [
        "Explain what is happening at a particle level in this reaction.",
        "Why does this reaction happen the way it does?",
        "What is a real-world example of this reaction or process?",
        "What would you check first if this question stumped you in an exam?",
        "Talk through the steps you would take to answer this question."
      ],
      history: [
        "What is the strongest piece of evidence for this argument?",
        "How would someone with an opposing view respond to this point?",
        "Why did this event happen when it did, not earlier or later?",
        "What is the long-term significance of this event?",
        "How would you structure an essay paragraph on this topic?"
      ],
      geography: [
        "What natural and human factors are both at play here?",
        "How would this event affect a different type of location?",
        "What is the biggest consequence of this event, and why?",
        "How would you explain this concept using a real place we have studied?",
        "What data or evidence supports this idea?"
      ],
      economics: [
        "Explain this concept as if teaching it to someone with no economics background.",
        "What is a real-world example of this happening in New Zealand?",
        "How does this concept connect to inflation or another topic we have studied?",
        "What would happen if this factor changed?",
        "What is a common misconception about this topic?"
      ],
      english: [
        "What is the strongest piece of evidence for this interpretation of the text?",
        "How does this technique affect the reader?",
        "What is an alternative interpretation of this scene or idea?",
        "How does this connect to the wider themes of the text?",
        "What is a strong topic sentence for a paragraph on this idea?"
      ]
    };

    function render() {
      const list = prompts[promptSubject.value] || [];
      promptGrid.innerHTML = list.map((p) => `<div class="prompt-card">${esc(p)}</div>`).join("");
    }
    promptSubject.addEventListener("change", render);
    render();
  }

  // =========================================================================
  // 4. PRESERVED LIVE PHP/MYSQL STUDY GROUP LISTINGS + ADMIN LOGIN
  // =========================================================================
  function initStudyGroupsBackend() {
    const listingGrid = document.getElementById("listingGrid");
    const levelFilter = document.getElementById("levelFilter");
    const modeFilter = document.getElementById("modeFilter");
    const postGroupForm = document.getElementById("postGroupForm");
    if (!listingGrid) return;

    let listings = [];

    function getAdminKey() {
      return sessionStorage.getItem("adminKey") || "";
    }
    function getMyTokens() {
      try { return JSON.parse(localStorage.getItem("myListingTokens") || "{}"); } catch (e) { return {}; }
    }
    function saveMyToken(id, token) {
      const tokens = getMyTokens();
      tokens[id] = token;
      localStorage.setItem("myListingTokens", JSON.stringify(tokens));
    }
    function getMyLinkLabels() {
      try { return JSON.parse(localStorage.getItem("myListingLinkLabels") || "{}"); } catch (e) { return {}; }
    }
    function saveMyLinkLabel(id, label) {
      if (!label) return;
      const labels = getMyLinkLabels();
      labels[id] = label;
      localStorage.setItem("myListingLinkLabels", JSON.stringify(labels));
    }

    function deleteListing(id, token, adminKey) {
      const formData = new FormData();
      formData.append("id", id);
      if (token) formData.append("token", token);
      if (adminKey) formData.append("admin_key", adminKey);
      fetch("https://projectspace.nz/xbbhjgpp/delete-group.php", { method: "POST", body: formData })
        .then((r) => r.json())
        .then((result) => {
          if (result.success) {
            if (window.StudyHubUI) window.StudyHubUI.showToast("Listing deleted");
            loadListings();
          } else if (window.StudyHubUI) {
            window.StudyHubUI.showToast(result.error || "Could not delete listing");
          }
        })
        .catch(() => {
          if (window.StudyHubUI) window.StudyHubUI.showToast("Could not connect to group backend");
        });
    }

    function renderListings() {
      const level = levelFilter.value;
      const mode = modeFilter.value;
      const myTokens = getMyTokens();
      const myLabels = getMyLinkLabels();
      const isAdmin = !!getAdminKey();

      const filtered = listings.filter((item) => {
        return (level === "all" || item.level === level) && (mode === "all" || item.mode === mode);
      });

      if (!filtered.length) {
        listingGrid.innerHTML = `<div class="card empty-state" style="grid-column: 1 / -1;">No study groups match this filter right now. Be the first to post one below.</div>`;
        return;
      }

      listingGrid.innerHTML = filtered
        .map((item) => {
          const isLink = String(item.join_info || "").startsWith("http");
          const label = (item.join_label && item.join_label.trim()) ? item.join_label.trim() : (myLabels[item.id] || "");
          const linkText = label || item.join_info;
          const joinHtml = isLink
            ? `<a href="${esc(item.join_info)}" target="_blank" rel="noopener noreferrer" class="listing-join">${esc(linkText)}</a>`
            : `<span class="listing-join-static">${esc(item.join_info)}</span>`;

          let deleteHtml = "";
          if (isAdmin) {
            deleteHtml = `<button type="button" class="listing-delete-btn admin-delete" data-id="${esc(item.id)}" data-admin="true">Delete (admin)</button>`;
          } else if (myTokens[item.id]) {
            deleteHtml = `<button type="button" class="listing-delete-btn" data-id="${esc(item.id)}">Delete my post</button>`;
          }

          return `
            <div class="listing-card">
              <div class="listing-card-top">
                <span class="listing-subject">${esc(item.subject)}</span>
                <span class="listing-level">${esc(item.level)}</span>
              </div>
              <p class="listing-time">${esc(item.time_text)}</p>
              <div class="listing-card-actions">
                ${joinHtml}
                ${deleteHtml}
              </div>
            </div>`;
        })
        .join("");

      listingGrid.querySelectorAll(".listing-delete-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          if (btn.dataset.admin) {
            if (window.confirm("Delete this listing as admin?")) deleteListing(id, null, getAdminKey());
          } else if (window.confirm("Delete your group listing?")) {
            deleteListing(id, getMyTokens()[id], null);
          }
        });
      });
    }

    function loadListings() {
      listingGrid.innerHTML = `<div class="card empty-state" style="grid-column: 1 / -1;">Loading live study groups...</div>`;
      fetch("https://projectspace.nz/xbbhjgpp/get-listings.php")
        .then((r) => r.json())
        .then((data) => {
          listings = Array.isArray(data) ? data : [];
          renderListings();
        })
        .catch(() => {
          listingGrid.innerHTML = `<div class="card empty-state" style="grid-column: 1 / -1;">Could not reach the live study group server right now. You can still use the WSCW School Space Finder, Study Timer, and Discussion Prompts below.</div>`;
        });
    }

    levelFilter.addEventListener("change", renderListings);
    modeFilter.addEventListener("change", renderListings);
    loadListings();

    // Post Group Form
    if (postGroupForm) {
      const modeSelect = document.getElementById("modeSelect");
      const joinLabel = document.getElementById("joinLabel");
      const joinInput = document.getElementById("joinInput");
      const joinNameField = document.getElementById("joinNameField");
      const joinNameInput = document.getElementById("joinNameInput");

      function updateJoinFieldForMode() {
        if (modeSelect.value === "online") {
          joinLabel.textContent = "Link to join (Zoom, Google Meet, Discord, etc.)";
          joinInput.placeholder = "e.g. https://meet.google.com/xxx-xxxx-xxx";
          joinNameField.classList.remove("is-hidden");
        } else {
          joinLabel.textContent = "Where to meet (pick from WSCW School Finder above or enter room)";
          joinInput.placeholder = "e.g. Library (Ken Havill Centre for Learning, Level 1)";
          joinNameField.classList.add("is-hidden");
          joinNameInput.value = "";
        }
      }
      modeSelect.addEventListener("change", updateJoinFieldForMode);
      updateJoinFieldForMode();

      postGroupForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(postGroupForm);
        const enteredLabel = joinNameInput ? joinNameInput.value.trim() : "";

        fetch("https://projectspace.nz/xbbhjgpp/submit-group.php", { method: "POST", body: formData })
          .then((r) => r.json())
          .then((result) => {
            if (result.success) {
              if (result.id && result.delete_token) saveMyToken(result.id, result.delete_token);
              if (result.id && enteredLabel) saveMyLinkLabel(result.id, enteredLabel);
              if (window.StudyHubUI) window.StudyHubUI.showToast("Group posted successfully");
              postGroupForm.reset();
              updateJoinFieldForMode();
              loadListings();
            } else if (window.StudyHubUI) {
              window.StudyHubUI.showToast(result.error || "Could not post group");
            }
          })
          .catch(() => {
            if (window.StudyHubUI) window.StudyHubUI.showToast("Could not connect to the group server");
          });
      });
    }

    // Preserved Admin Login Panel
    const shAdminToggle = document.getElementById("shAdminToggle");
    const shAdminPanel = document.getElementById("shAdminPanel");
    const shAdminPassword = document.getElementById("shAdminPassword");
    const shAdminLoginBtn = document.getElementById("shAdminLoginBtn");
    const shAdminLogoutBtn = document.getElementById("shAdminLogoutBtn");
    const shAdminStatus = document.getElementById("shAdminStatus");

    if (shAdminToggle && shAdminPanel) {
      function setAdminUI(isLoggedIn) {
        shAdminStatus.textContent = isLoggedIn ? "Logged in as admin." : "";
        shAdminLoginBtn.classList.toggle("is-hidden", isLoggedIn);
        shAdminPassword.classList.toggle("is-hidden", isLoggedIn);
        shAdminLogoutBtn.classList.toggle("is-hidden", !isLoggedIn);
      }
      setAdminUI(!!getAdminKey());

      shAdminToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        shAdminPanel.hidden = !shAdminPanel.hidden;
        shAdminToggle.setAttribute("aria-expanded", String(!shAdminPanel.hidden));
      });
      shAdminPanel.addEventListener("click", (e) => e.stopPropagation());
      document.addEventListener("click", () => {
        shAdminPanel.hidden = true;
        shAdminToggle.setAttribute("aria-expanded", "false");
      });

      shAdminLoginBtn.addEventListener("click", () => {
        const key = shAdminPassword.value.trim();
        if (!key) return;
        shAdminStatus.textContent = "Checking...";
        const fd = new FormData();
        fd.append("admin_key", key);
        fetch("https://projectspace.nz/xbbhjgpp/verify-admin.php", { method: "POST", body: fd })
          .then((r) => r.json())
          .then((result) => {
            if (result.success) {
              sessionStorage.setItem("adminKey", key);
              shAdminPassword.value = "";
              setAdminUI(true);
              renderListings();
            } else {
              setAdminUI(false);
              shAdminStatus.textContent = "Incorrect password.";
            }
          })
          .catch(() => {
            setAdminUI(false);
            shAdminStatus.textContent = "Could not reach server.";
          });
      });

      shAdminLogoutBtn.addEventListener("click", () => {
        sessionStorage.removeItem("adminKey");
        setAdminUI(false);
        renderListings();
      });
    }
  }

  function initGroupFinderTabs() {
    const btns = document.querySelectorAll("[data-gftab]");
    if (!btns.length) return;
    function switchTab(id) {
      btns.forEach((b) => b.classList.toggle("active", b.dataset.gftab === id));
      document.querySelectorAll("#gf-panel-spaces, #gf-panel-groups, #gf-panel-tools").forEach((p) => {
        p.classList.toggle("active", p.id === "gf-panel-" + id);
      });
    }
    btns.forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.gftab)));
    const h = window.location.hash.replace("#", "");
    if (h === "availableGroups" || h === "postGroup" || h === "groups") switchTab("groups");
    else if (h === "studyTimer" || h === "discussionPrompts" || h === "tools") switchTab("tools");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initGroupFinderTabs();
    initCampusFinder();
    initStudyGroupsBackend();
    initStudyTimer();
    initDiscussionPrompts();
  });
})();
