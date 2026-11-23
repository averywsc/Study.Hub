/* ==========================================================================
   Study.Hub Teacher Studio Controller (teacher.html)
   Role-gated teacher workspace: Class Management, Assignments linked to
   NCEA standards, Student Progress (real JSON snapshot import + optional
   clearly-labelled sample dataset), and Practice Assessment Builder with
   direct Timed Exam launch & shareable exam URLs.
   ========================================================================== */

(function () {
  "use strict";

  const esc = (s) => (window.StudyHubUI ? window.StudyHubUI.escapeHtml(s) : String(s == null ? "" : s));

  function initTeacherPage() {
    const root = document.getElementById("teacherRoot");
    if (!root || !window.StudyHubStore || !window.STUDYHUB_CURRICULUM || !window.STUDYHUB_QUESTIONS) return;

    const store = window.StudyHubStore;
    const cur = window.STUDYHUB_CURRICULUM;
    const Q = window.STUDYHUB_QUESTIONS;
    let activeTab = "classes";

    function renderAuthGate() {
      const hasPin = store.hasTeacherPasscode();
      root.innerHTML = `
        <div class="teacher-gate-wrap">
          <div class="card teacher-gate-card">
            <span class="pill pill-accent">Teacher Access Separation</span>
            <h2 style="margin-top:10px;">${hasPin ? "Unlock Teacher Studio" : "Set Up Teacher Studio Access"}</h2>
            <p class="muted-note" style="margin:8px 0 18px;">
              ${
                hasPin
                  ? "Enter your Teacher Studio passcode to access class rosters, assignments, student progress reports, and custom assessment creation."
                  : "Teacher tools are separated from the student interface. Set a local teacher passcode (at least 4 characters) to protect this browser's teacher workspace."
              }
            </p>

            <form id="teacherAuthForm" class="form-stack">
              ${
                !hasPin
                  ? `<label class="field-group">
                      <span>Teacher Name</span>
                      <input type="text" id="teacherNameInit" class="input" placeholder="e.g. Ms. Patel" required />
                    </label>`
                  : ""
              }
              <label class="field-group">
                <span>${hasPin ? "Passcode" : "Create Passcode"}</span>
                <input type="password" id="teacherPinInput" class="input" minlength="4" placeholder="Enter 4+ characters" required autocomplete="off" />
              </label>
              <button type="submit" class="btn btn-primary">${hasPin ? "Unlock Teacher Studio" : "Create Passcode & Enter"}</button>
              <p class="muted-note" id="teacherAuthErr" style="color:var(--status-danger);"></p>
            </form>

            <div class="callout callout-info" style="margin-top:20px;">
              <strong>Hosting &amp; Multi-User Architecture Note</strong>
              <p>Because Study.Hub is deployed on static GitHub Pages, local passcodes and browser storage protect single-device teacher workspaces only. Multi-teacher accounts, private school-wide databases, and live student submission sync require connecting an authenticated backend (such as Supabase, Firebase Auth + Firestore, or a school-hosted PHP/SQL server). You can export/import JSON snapshots and share Assessment Links directly today.</p>
            </div>
          </div>
        </div>
      `;

      document.getElementById("teacherAuthForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const pin = document.getElementById("teacherPinInput").value.trim();
        const err = document.getElementById("teacherAuthErr");
        if (pin.length < 4) {
          err.textContent = "Passcode must be at least 4 characters.";
          return;
        }
        if (!hasPin) {
          const name = document.getElementById("teacherNameInit").value.trim();
          const data = store.getTeacherData();
          data.teacherName = name || "Teacher";
          store.saveTeacherData(data);
          store.setTeacherPasscode(pin);
          renderWorkspace();
        } else if (store.verifyTeacherPasscode(pin)) {
          renderWorkspace();
        } else {
          err.textContent = "Incorrect passcode.";
        }
      });
    }

    function renderWorkspace() {
      const data = store.getTeacherData();
      const coreStds = cur.standards.filter((s) => s.isCoreGuide);

      root.innerHTML = `
        <div class="teacher-header card">
          <div>
            <span class="pill pill-accent">Teacher Studio</span>
            <h2 style="margin-top:8px;">Kia ora${data.teacherName ? ", " + esc(data.teacherName) : ""}</h2>
            <p class="muted-note">Manage classes, assign NCEA standards, monitor imported student snapshots, and assemble timed practice assessments from the central Question Bank.</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn btn-secondary btn-sm" id="exportTeacherJsonBtn">Backup Workspace JSON</button>
            <button type="button" class="btn btn-ghost btn-sm" id="lockTeacherBtn">Lock Session</button>
          </div>
        </div>

        <div class="segmented teacher-tabs" role="tablist">
          <button type="button" class="seg-btn ${activeTab === "classes" ? "active" : ""}" data-ttab="classes">Classes (${data.classes.length})</button>
          <button type="button" class="seg-btn ${activeTab === "assignments" ? "active" : ""}" data-ttab="assignments">Assignments (${data.assignments.length})</button>
          <button type="button" class="seg-btn ${activeTab === "progress" ? "active" : ""}" data-ttab="progress">Student Progress (${data.studentReports.length})</button>
          <button type="button" class="seg-btn ${activeTab === "assessments" ? "active" : ""}" data-ttab="assessments">Assessment Builder (${data.assessments.length})</button>
        </div>

        <div id="teacherTabBody" style="margin-top:20px;"></div>
      `;

      document.getElementById("lockTeacherBtn").addEventListener("click", () => {
        store.lockTeacherSession();
        renderAuthGate();
      });

      document.getElementById("exportTeacherJsonBtn").addEventListener("click", () => {
        const exportObj = Object.assign({}, data, { passcodeHash: undefined });
        const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "studyhub-teacher-workspace.json";
        a.click();
        URL.revokeObjectURL(url);
      });

      root.querySelectorAll("[data-ttab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.dataset.ttab;
          renderWorkspace();
        });
      });

      const body = document.getElementById("teacherTabBody");

      // ---------------- TAB 1: CLASS MANAGEMENT ----------------
      if (activeTab === "classes") {
        body.innerHTML = `
          <div class="grid-2">
            <div class="card">
              <h3>Create a Class</h3>
              <form id="createClassForm" class="form-stack" style="margin-top:12px;">
                <label class="field-group">
                  <span>Class Name</span>
                  <input type="text" id="clsName" class="input" placeholder="e.g. 12MAT-A (Level 2 Advanced Maths)" required />
                </label>
                <div class="form-row-2">
                  <label class="field-group">
                    <span>Subject</span>
                    <select id="clsSubject" class="select">
                      ${cur.subjects.map((s) => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("")}
                    </select>
                  </label>
                  <label class="field-group">
                    <span>NCEA Level</span>
                    <select id="clsLevel" class="select">
                      <option value="L1">Level 1</option>
                      <option value="L2" selected>Level 2</option>
                      <option value="L3">Level 3</option>
                      <option value="Scholarship">Scholarship</option>
                    </select>
                  </label>
                </div>
                <label class="field-group">
                  <span>Initial Student Roster (comma-separated names or codes, optional)</span>
                  <input type="text" id="clsStudents" class="input" placeholder="e.g. Aroha K., Liam T., Priya S." />
                </label>
                <button type="submit" class="btn btn-primary btn-sm">Add Class</button>
              </form>
            </div>

            <div class="card">
              <h3>Your Classes</h3>
              ${
                data.classes.length
                  ? `<div class="examples-stack" style="margin-top:12px;">
                      ${data.classes
                        .map((cls) => {
                          const subj = cur.subjectsById[cls.subject];
                          return `
                            <div class="sub-card">
                              <div class="section-head-row">
                                <div>
                                  <strong>${esc(cls.name)}</strong>
                                  <div class="muted-note">${esc(subj ? subj.name : cls.subject)} (${esc(cls.level)}): ${cls.students.length} students</div>
                                </div>
                                <button type="button" class="btn btn-ghost btn-sm" data-del-cls="${esc(cls.id)}">Remove</button>
                              </div>
                              <div class="topic-pills" style="margin:10px 0;">
                                ${cls.students.length ? cls.students.map((st, idx) => `<span class="topic-pill">${esc(st)} <button type="button" class="inline-x" data-rm-stu="${esc(cls.id)}" data-stu-idx="${idx}" aria-label="Remove student">x</button></span>`).join("") : `<span class="muted-note">No students added yet</span>`}
                              </div>
                              <div class="inline-add-row">
                                <input type="text" class="input" id="addStu_${esc(cls.id)}" placeholder="Add student name or ID..." />
                                <button type="button" class="btn btn-secondary btn-sm" data-add-stu="${esc(cls.id)}">Add</button>
                              </div>
                            </div>`;
                        })
                        .join("")}
                    </div>`
                  : `<p class="muted-note" style="margin-top:12px;">No classes created yet. Add your first class on the left to organise students by subject and NCEA level.</p>`
              }
            </div>
          </div>
        `;

        document.getElementById("createClassForm").addEventListener("submit", (e) => {
          e.preventDefault();
          const name = document.getElementById("clsName").value.trim();
          const subject = document.getElementById("clsSubject").value;
          const level = document.getElementById("clsLevel").value;
          const students = document
            .getElementById("clsStudents")
            .value.split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          data.classes.unshift({ id: "cls_" + Date.now(), name, subject, level, students });
          store.saveTeacherData(data);
          renderWorkspace();
        });

        body.querySelectorAll("[data-del-cls]").forEach((b) => {
          b.addEventListener("click", () => {
            data.classes = data.classes.filter((c) => c.id !== b.dataset.delCls);
            store.saveTeacherData(data);
            renderWorkspace();
          });
        });

        body.querySelectorAll("[data-add-stu]").forEach((b) => {
          b.addEventListener("click", () => {
            const cls = data.classes.find((c) => c.id === b.dataset.addStu);
            const inp = document.getElementById("addStu_" + b.dataset.addStu);
            const val = inp ? inp.value.trim() : "";
            if (cls && val) {
              cls.students.push(val);
              store.saveTeacherData(data);
              renderWorkspace();
            }
          });
        });

        body.querySelectorAll("[data-rm-stu]").forEach((b) => {
          b.addEventListener("click", () => {
            const cls = data.classes.find((c) => c.id === b.dataset.rmStu);
            if (cls) {
              cls.students.splice(Number(b.dataset.stuIdx), 1);
              store.saveTeacherData(data);
              renderWorkspace();
            }
          });
        });
      }

      // ---------------- TAB 2: ASSIGNMENTS ----------------
      if (activeTab === "assignments") {
        body.innerHTML = `
          <div class="grid-2">
            <div class="card">
              <h3>Create Assignment</h3>
              <form id="createAssignForm" class="form-stack" style="margin-top:12px;">
                <label class="field-group">
                  <span>Assignment Title</span>
                  <input type="text" id="asgTitle" class="input" placeholder="e.g. Week 6 Discriminant & Logs Practice" required />
                </label>
                <div class="form-row-2">
                  <label class="field-group">
                    <span>Class</span>
                    <select id="asgClass" class="select">
                      <option value="General">All / Unassigned Class</option>
                      ${data.classes.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join("")}
                    </select>
                  </label>
                  <label class="field-group">
                    <span>Due Date</span>
                    <input type="date" id="asgDue" class="input" required />
                  </label>
                </div>
                <label class="field-group">
                  <span>Achievement Standard</span>
                  <select id="asgStandard" class="select">
                    ${coreStds.map((s) => `<option value="${esc(s.code)}">${esc(s.code)} (${esc(s.level)}) ${esc(s.title.slice(0, 50))}</option>`).join("")}
                  </select>
                </label>
                <label class="field-group">
                  <span>Learning Activity &amp; Shared Resource Notes</span>
                  <textarea id="asgNotes" class="textarea" rows="3" placeholder="e.g. Complete Guided Learn sections 1 and 2, then attempt 5 practice questions..."></textarea>
                </label>
                <button type="submit" class="btn btn-primary btn-sm">Create Assignment</button>
              </form>
            </div>

            <div class="card">
              <h3>Active Assignments</h3>
              ${
                data.assignments.length
                  ? `<div class="examples-stack" style="margin-top:12px;">
                      ${data.assignments
                        .map(
                          (a) => `
                          <div class="sub-card">
                            <div class="section-head-row">
                              <div>
                                <span class="pill pill-code">${esc(a.standard)}</span>
                                <span class="pill pill-muted">${esc(a.className)}</span>
                                <h4 style="margin-top:6px;">${esc(a.title)}</h4>
                              </div>
                              <span class="pill pill-level">Due ${esc(a.dueDate)}</span>
                            </div>
                            ${a.notes ? `<p class="muted-note" style="margin:8px 0;">${esc(a.notes)}</p>` : ""}
                            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
                              <a href="standard.html?code=${encodeURIComponent(a.standard)}" class="btn btn-secondary btn-sm">Open Standard Page</a>
                              <button type="button" class="btn btn-ghost btn-sm" data-copy-asg="${esc(a.id)}">Copy Student Brief</button>
                              <button type="button" class="btn btn-ghost btn-sm" data-del-asg="${esc(a.id)}">Delete</button>
                            </div>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : `<p class="muted-note" style="margin-top:12px;">No assignments created yet.</p>`
              }
            </div>
          </div>
        `;

        document.getElementById("createAssignForm").addEventListener("submit", (e) => {
          e.preventDefault();
          data.assignments.unshift({
            id: "asg_" + Date.now(),
            title: document.getElementById("asgTitle").value.trim(),
            className: document.getElementById("asgClass").value,
            dueDate: document.getElementById("asgDue").value,
            standard: document.getElementById("asgStandard").value,
            notes: document.getElementById("asgNotes").value.trim()
          });
          store.saveTeacherData(data);
          renderWorkspace();
        });

        body.querySelectorAll("[data-del-asg]").forEach((b) => {
          b.addEventListener("click", () => {
            data.assignments = data.assignments.filter((a) => a.id !== b.dataset.delAsg);
            store.saveTeacherData(data);
            renderWorkspace();
          });
        });

        body.querySelectorAll("[data-copy-asg]").forEach((b) => {
          b.addEventListener("click", () => {
            const asg = data.assignments.find((a) => a.id === b.dataset.copyAsg);
            if (!asg) return;
            const text = asg.title + " (" + asg.standard + ") - Due " + asg.dueDate + "\n" + (asg.notes || "") + "\nStudy link: " + window.location.href.replace(/teacher\.html.*$/, "standard.html?code=" + encodeURIComponent(asg.standard));
            navigator.clipboard.writeText(text).then(() => {
              if (window.StudyHubUI) window.StudyHubUI.showToast("Student brief copied to clipboard");
            });
          });
        });
      }

      // ---------------- TAB 3: STUDENT PROGRESS ----------------
      if (activeTab === "progress") {
        // Aggregate topic struggles across imported student reports
        const topicAgg = {};
        data.studentReports.forEach((rep) => {
          Object.values(rep.topicStats || {}).forEach((t) => {
            const key = t.standard + " " + t.topic;
            if (!topicAgg[key]) topicAgg[key] = { label: key, attempts: 0, correct: 0 };
            topicAgg[key].attempts += t.attempts || 0;
            topicAgg[key].correct += t.correct || 0;
          });
        });
        const struggleList = Object.values(topicAgg)
          .filter((t) => t.attempts > 0)
          .map((t) => Object.assign({}, t, { pct: Math.round((t.correct / t.attempts) * 100) }))
          .sort((a, b) => a.pct - b.pct);

        body.innerHTML = `
          <div class="card" style="margin-bottom:20px;">
            <div class="section-head-row">
              <div>
                <h3>Import Student Progress Snapshots</h3>
                <p class="muted-note">Students can click "Export Progress JSON" on their Dashboard and send you their file. Import real snapshots below, or import this browser's current student data to verify analytics.</p>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <label class="btn btn-primary btn-sm" style="cursor:pointer;">
                  Import Student JSON
                  <input type="file" id="importStudentFile" accept=".json" hidden />
                </label>
                <button type="button" class="btn btn-secondary btn-sm" id="importLocalStudentBtn">Import This Browser's Progress</button>
                <button type="button" class="btn btn-ghost btn-sm" id="loadSampleProgressBtn">Load Sample Dataset (Preview)</button>
              </div>
            </div>
          </div>

          <div class="grid-2">
            <div class="card">
              <h3>Student Overview (${data.studentReports.length})</h3>
              ${
                data.studentReports.length
                  ? `<div class="history-list" style="margin-top:12px;">
                      ${data.studentReports
                        .map(
                          (rep, i) => `
                          <div class="history-row">
                            <div>
                              <strong>${esc(rep.studentName)} ${rep.isSample ? `<span class="pill pill-warn">Sample Preview</span>` : ""}</strong>
                              <div class="muted-note">${esc(rep.nceaLevel)} | ${rep.lessonsCompleted || 0} lessons | ${rep.questionsAttempted || 0} Qs (${rep.accuracyPct || 0}% accuracy)</div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-sm" data-rm-rep="${i}">Remove</button>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : `<p class="muted-note" style="margin-top:12px;">No student snapshots imported yet.</p>`
              }
            </div>

            <div class="card">
              <h3>Class-Wide Areas Requiring Attention</h3>
              ${
                struggleList.length
                  ? `<div class="mastery-list" style="margin-top:12px;">
                      ${struggleList
                        .slice(0, 8)
                        .map(
                          (t) => `
                          <div class="mastery-item">
                            <div class="mastery-top">
                              <strong>${esc(t.label)}</strong>
                              <span class="pill ${t.pct < 65 ? "pill-warn" : "pill-a"} tabular">${t.pct}%</span>
                            </div>
                            <div class="muted-note">${t.correct} / ${t.attempts} class attempts correct</div>
                            <div class="progress-track"><div class="progress-fill ${t.pct < 65 ? "tier-review" : "tier-strong"}" style="width:${t.pct}%"></div></div>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : `<p class="muted-note" style="margin-top:12px;">Import student snapshots to see which topics students are finding most challenging.</p>`
              }
            </div>
          </div>
        `;

        document.getElementById("importStudentFile").addEventListener("change", (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(reader.result);
              if (parsed && parsed.schema === "studyhub-student-snapshot-v1") {
                data.studentReports.unshift(parsed);
                store.saveTeacherData(data);
                if (window.StudyHubUI) window.StudyHubUI.showToast("Imported " + parsed.studentName);
                renderWorkspace();
              } else if (window.StudyHubUI) {
                window.StudyHubUI.showToast("File is not a valid Study.Hub student snapshot");
              }
            } catch (err) {
              if (window.StudyHubUI) window.StudyHubUI.showToast("Could not parse JSON file");
            }
          };
          reader.readAsText(file);
        });

        document.getElementById("importLocalStudentBtn").addEventListener("click", () => {
          const snap = store.exportStudentSnapshot();
          data.studentReports.unshift(snap);
          store.saveTeacherData(data);
          if (window.StudyHubUI) window.StudyHubUI.showToast("Imported current browser student progress");
          renderWorkspace();
        });

        document.getElementById("loadSampleProgressBtn").addEventListener("click", () => {
          const samples = [
            {
              schema: "studyhub-student-snapshot-v1",
              isSample: true,
              studentName: "Sample Student A",
              nceaLevel: "L2",
              lessonsCompleted: 5,
              questionsAttempted: 9,
              accuracyPct: 56,
              topicStats: {
                "math::AS91261::Quadratics & Discriminant": { standard: "AS91261", topic: "Quadratics & Discriminant", attempts: 4, correct: 1 },
                "math::AS91261::Logarithms": { standard: "AS91261", topic: "Logarithms", attempts: 5, correct: 4 }
              }
            },
            {
              schema: "studyhub-student-snapshot-v1",
              isSample: true,
              studentName: "Sample Student B",
              nceaLevel: "L2",
              lessonsCompleted: 8,
              questionsAttempted: 12,
              accuracyPct: 83,
              topicStats: {
                "math::AS91261::Quadratics & Discriminant": { standard: "AS91261", topic: "Quadratics & Discriminant", attempts: 3, correct: 2 },
                "chem::AS91164::Lewis Structures & VSEPR Shapes": { standard: "AS91164", topic: "Lewis Structures & VSEPR Shapes", attempts: 4, correct: 4 }
              }
            }
          ];
          data.studentReports = [...samples, ...data.studentReports.filter((r) => !r.isSample)];
          store.saveTeacherData(data);
          renderWorkspace();
        });

        body.querySelectorAll("[data-rm-rep]").forEach((b) => {
          b.addEventListener("click", () => {
            data.studentReports.splice(Number(b.dataset.rmRep), 1);
            store.saveTeacherData(data);
            renderWorkspace();
          });
        });
      }

      // ---------------- TAB 4: PRACTICE ASSESSMENT BUILDER ----------------
      if (activeTab === "assessments") {
        body.innerHTML = `
          <div class="grid-2">
            <div class="card">
              <h3>Build a Practice Assessment</h3>
              <p class="muted-note" style="margin-bottom:12px;">Select questions from Study.Hub's central Question Bank, set the exam timer, and generate a direct Timed Exam link for students.</p>
              <form id="buildAssessmentForm" class="form-stack">
                <label class="field-group">
                  <span>Assessment Title</span>
                  <input type="text" id="asmTitle" class="input" placeholder="e.g. Level 2 Algebra & Calculus Checkpoint" required />
                </label>
                <div class="form-row-2">
                  <label class="field-group">
                    <span>Filter Bank by Subject</span>
                    <select id="asmFilterSubj" class="select">
                      <option value="all">All Subjects</option>
                      ${cur.subjects.map((s) => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("")}
                    </select>
                  </label>
                  <label class="field-group">
                    <span>Time Limit (minutes)</span>
                    <input type="number" id="asmMinutes" class="input" min="5" max="180" value="25" required />
                  </label>
                </div>
                <div class="bank-picker-list" id="asmQuestionPicker"></div>
                <button type="submit" class="btn btn-primary btn-sm">Save Practice Assessment</button>
              </form>
            </div>

            <div class="card">
              <h3>Saved Practice Assessments (${data.assessments.length})</h3>
              ${
                data.assessments.length
                  ? `<div class="examples-stack" style="margin-top:12px;">
                      ${data.assessments
                        .map((a) => {
                          const payload = btoa(encodeURIComponent(JSON.stringify({ title: a.title, minutes: a.minutes, questionIds: a.questionIds })));
                          const examUrl = "practice.html?exam=" + payload + "#exam";
                          return `
                            <div class="sub-card">
                              <div class="section-head-row">
                                <strong>${esc(a.title)}</strong>
                                <span class="pill pill-level tabular">${a.questionIds.length} Qs, ${a.minutes} min</span>
                              </div>
                              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
                                <a href="${examUrl}" class="btn btn-primary btn-sm">Launch Timed Exam</a>
                                <button type="button" class="btn btn-secondary btn-sm" data-copy-exam="${esc(examUrl)}">Copy Student Exam Link</button>
                                <button type="button" class="btn btn-ghost btn-sm" data-del-asm="${esc(a.id)}">Delete</button>
                              </div>
                            </div>`;
                        })
                        .join("")}
                    </div>`
                  : `<p class="muted-note" style="margin-top:12px;">No custom assessments built yet. Tick questions on the left and save to create a launchable Timed Exam.</p>`
              }
            </div>
          </div>
        `;

        const picker = document.getElementById("asmQuestionPicker");
        const filterSubj = document.getElementById("asmFilterSubj");
        const selectedQIds = new Set();

        function renderPicker() {
          const s = filterSubj.value;
          const items = Q.items.filter((i) => s === "all" || i.subject === s);
          picker.innerHTML = items
            .map(
              (q) => `
              <label class="picker-q-row">
                <input type="checkbox" value="${esc(q.id)}" ${selectedQIds.has(q.id) ? "checked" : ""} />
                <div>
                  <div class="q-badges">
                    <span class="pill pill-code">${esc(q.standard)}</span>
                    <span class="pill pill-muted">${esc(q.difficulty)}</span>
                    <span class="pill pill-muted">${esc(q.type)}</span>
                  </div>
                  <div class="picker-q-text">${esc(q.prompt.slice(0, 95))}${q.prompt.length > 95 ? "..." : ""}</div>
                </div>
              </label>`
            )
            .join("");

          picker.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
            cb.addEventListener("change", () => {
              if (cb.checked) selectedQIds.add(cb.value);
              else selectedQIds.delete(cb.value);
            });
          });
        }

        filterSubj.addEventListener("change", renderPicker);
        renderPicker();

        document.getElementById("buildAssessmentForm").addEventListener("submit", (e) => {
          e.preventDefault();
          if (selectedQIds.size === 0) {
            if (window.StudyHubUI) window.StudyHubUI.showToast("Select at least one question from the bank");
            return;
          }
          data.assessments.unshift({
            id: "asm_" + Date.now(),
            title: document.getElementById("asmTitle").value.trim(),
            minutes: Number(document.getElementById("asmMinutes").value) || 20,
            questionIds: Array.from(selectedQIds)
          });
          store.saveTeacherData(data);
          if (window.StudyHubUI) window.StudyHubUI.showToast("Practice assessment saved");
          renderWorkspace();
        });

        body.querySelectorAll("[data-copy-exam]").forEach((b) => {
          b.addEventListener("click", () => {
            const fullUrl = window.location.href.replace(/teacher\.html.*$/, b.dataset.copyExam);
            navigator.clipboard.writeText(fullUrl).then(() => {
              if (window.StudyHubUI) window.StudyHubUI.showToast("Shareable exam link copied");
            });
          });
        });

        body.querySelectorAll("[data-del-asm]").forEach((b) => {
          b.addEventListener("click", () => {
            data.assessments = data.assessments.filter((a) => a.id !== b.dataset.delAsm);
            store.saveTeacherData(data);
            renderWorkspace();
          });
        });
      }
    }

    if (store.isTeacherUnlocked()) renderWorkspace();
    else renderAuthGate();
  }

  document.addEventListener("DOMContentLoaded", initTeacherPage);
})();
