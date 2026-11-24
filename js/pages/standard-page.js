/* ==========================================================================
   Study.Hub Individual Achievement Standard Learning Page Controller
   Adapts layout to subject type (STEM vs Science vs Essay/Humanities/Econ),
   renders guided lessons, SVG diagrams, worked examples, inline practice,
   NZQA exam preparation, and real-time personal progress tracking.
   ========================================================================== */

(function () {
  "use strict";

  const esc = (s) => (window.StudyHubUI ? window.StudyHubUI.escapeHtml(s) : String(s == null ? "" : s));

  function renderEducationalDiagram(type) {
    if (!type) return "";
    if (type === "quadratic-graph") {
      return `
        <figure class="edu-diagram">
          <svg viewBox="0 0 420 210" role="img" aria-label="Parabola showing discriminant cases">
            <rect width="420" height="210" rx="10" fill="var(--surface-input)"/>
            <line x1="30" y1="150" x2="390" y2="150" stroke="var(--border-strong)" stroke-width="1.5"/>
            <line x1="210" y1="20" x2="210" y2="195" stroke="var(--border-strong)" stroke-width="1.5"/>
            <path d="M 80 40 Q 210 245 340 40" fill="none" stroke="#6b9673" stroke-width="2.6"/>
            <path d="M 110 30 Q 210 150 310 30" fill="none" stroke="#8bb4d6" stroke-width="2.2" stroke-dasharray="5 4"/>
            <path d="M 135 25 Q 210 110 285 25" fill="none" stroke="#c08a5c" stroke-width="2.2" stroke-dasharray="2 4"/>
            <circle cx="152" cy="150" r="4.5" fill="#6b9673"/>
            <circle cx="268" cy="150" r="4.5" fill="#6b9673"/>
            <circle cx="210" cy="150" r="4.5" fill="#8bb4d6"/>
            <text x="380" y="143" fill="var(--text-muted)" font-size="11">x</text>
            <text x="218" y="30" fill="var(--text-muted)" font-size="11">y</text>
            <text x="20" y="190" fill="#8fc49b" font-size="11">Solid: Δ &gt; 0 (2 real roots)</text>
            <text x="165" y="190" fill="#8bb4d6" font-size="11">Dashed: Δ = 0 (tangent)</text>
            <text x="305" y="190" fill="#d9a67a" font-size="11">Dotted: Δ &lt; 0</text>
          </svg>
          <figcaption>Visualising the Discriminant (b² - 4ac): crossing the x-axis twice (Δ &gt; 0), touching once (Δ = 0), or never meeting (Δ &lt; 0).</figcaption>
        </figure>`;
    }
    if (type === "calculus-tangent") {
      return `
        <figure class="edu-diagram">
          <svg viewBox="0 0 420 210" role="img" aria-label="Cubic curve with turning points and tangent">
            <rect width="420" height="210" rx="10" fill="var(--surface-input)"/>
            <line x1="30" y1="165" x2="390" y2="165" stroke="var(--border-strong)" stroke-width="1.5"/>
            <line x1="65" y1="20" x2="65" y2="190" stroke="var(--border-strong)" stroke-width="1.5"/>
            <path d="M 85 160 C 135 20, 185 20, 225 100 C 265 180, 315 170, 365 40" fill="none" stroke="#8bb4d6" stroke-width="2.6"/>
            <line x1="115" y1="54" x2="195" y2="54" stroke="#6b9673" stroke-width="2" stroke-dasharray="5 3"/>
            <line x1="255" y1="151" x2="335" y2="151" stroke="#6b9673" stroke-width="2" stroke-dasharray="5 3"/>
            <circle cx="155" cy="54" r="5" fill="#6b9673"/>
            <circle cx="295" cy="151" r="5" fill="#6b9673"/>
            <text x="112" y="42" fill="#8fc49b" font-size="11">Local Max: f'(x) = 0, f''(x) &lt; 0</text>
            <text x="235" y="182" fill="#8fc49b" font-size="11">Local Min: f'(x) = 0, f''(x) &gt; 0</text>
          </svg>
          <figcaption>At every turning point the tangent is horizontal (f'(x) = 0). The sign of f''(x) confirms concavity.</figcaption>
        </figure>`;
    }
    if (type === "normal-curve") {
      return `
        <figure class="edu-diagram">
          <svg viewBox="0 0 420 210" role="img" aria-label="Normal distribution bell curve">
            <rect width="420" height="210" rx="10" fill="var(--surface-input)"/>
            <path d="M 45 165 C 105 165, 145 45, 210 45 C 275 45, 315 165, 375 165 Z" fill="rgba(139,180,214,0.16)"/>
            <path d="M 155 165 L 155 88 C 175 62, 192 45, 210 45 C 228 45, 245 62, 265 88 L 265 165 Z" fill="rgba(107,150,115,0.28)"/>
            <path d="M 45 165 C 105 165, 145 45, 210 45 C 275 45, 315 165, 375 165" fill="none" stroke="#8bb4d6" stroke-width="2.6"/>
            <line x1="35" y1="165" x2="385" y2="165" stroke="var(--border-strong)" stroke-width="1.5"/>
            <line x1="210" y1="45" x2="210" y2="170" stroke="#8fc49b" stroke-width="1.6" stroke-dasharray="4 3"/>
            <text x="195" y="185" fill="var(--text-primary)" font-size="11">μ (z = 0)</text>
            <text x="140" y="185" fill="var(--text-muted)" font-size="11">μ - σ</text>
            <text x="255" y="185" fill="var(--text-muted)" font-size="11">μ + σ</text>
            <text x="180" y="128" fill="#8fc49b" font-size="12" font-weight="600">~68%</text>
          </svg>
          <figcaption>Normal Distribution N(μ, σ): symmetric about μ with ~68% within ±1σ and ~95% within ±2σ.</figcaption>
        </figure>`;
    }
    if (type === "projectile-arc") {
      return `
        <figure class="edu-diagram">
          <svg viewBox="0 0 420 210" role="img" aria-label="Projectile parabolic trajectory">
            <rect width="420" height="210" rx="10" fill="var(--surface-input)"/>
            <line x1="35" y1="170" x2="385" y2="170" stroke="var(--border-strong)" stroke-width="1.5"/>
            <path d="M 55 170 Q 210 15 365 170" fill="none" stroke="#8bb4d6" stroke-width="2.6" stroke-dasharray="6 4"/>
            <circle cx="55" cy="170" r="5" fill="#6b9673"/>
            <circle cx="210" cy="92" r="5" fill="#d9a67a"/>
            <line x1="210" y1="92" x2="265" y2="92" stroke="#6b9673" stroke-width="2.2"/>
            <line x1="210" y1="92" x2="210" y2="132" stroke="#c08a5c" stroke-width="2.2"/>
            <text x="172" y="76" fill="#eef2f7" font-size="11">Peak: vy = 0, vx constant</text>
            <text x="270" y="96" fill="#8fc49b" font-size="11">vx = v cos θ</text>
            <text x="218" y="132" fill="#d9a67a" font-size="11">Fg = mg (down)</text>
            <text x="168" y="190" fill="var(--text-muted)" font-size="11">Range d = vx × t_total</text>
          </svg>
          <figcaption>Projectile motion splits into constant horizontal velocity (ax = 0) and downward gravitational acceleration (ay = -9.8 m s⁻²).</figcaption>
        </figure>`;
    }
    if (type === "wave-interference") {
      return `
        <figure class="edu-diagram">
          <svg viewBox="0 0 420 200" role="img" aria-label="Refraction across boundary">
            <rect width="420" height="200" rx="10" fill="var(--surface-input)"/>
            <rect x="0" y="100" width="420" height="100" fill="rgba(79,119,151,0.14)"/>
            <line x1="20" y1="100" x2="400" y2="100" stroke="var(--border-strong)" stroke-width="1.8"/>
            <line x1="210" y1="20" x2="210" y2="185" stroke="var(--text-muted)" stroke-width="1.4" stroke-dasharray="4 4"/>
            <line x1="115" y1="28" x2="210" y2="100" stroke="#8fc49b" stroke-width="2.6"/>
            <line x1="210" y1="100" x2="262" y2="180" stroke="#8bb4d6" stroke-width="2.6"/>
            <text x="35" y="42" fill="var(--text-muted)" font-size="11">Air (n₁ = 1.00, faster)</text>
            <text x="35" y="176" fill="var(--text-muted)" font-size="11">Glass (n₂ = 1.50, slower, bends toward normal)</text>
            <text x="218" y="34" fill="var(--text-muted)" font-size="11">Normal (90°)</text>
            <text x="180" y="72" fill="#8fc49b" font-size="11">θ₁</text>
            <text x="216" y="138" fill="#8bb4d6" font-size="11">θ₂</text>
          </svg>
          <figcaption>Snell's Law (n₁ sin θ₁ = n₂ sin θ₂): measure angles from the Normal; speed and wavelength decrease while frequency stays constant.</figcaption>
        </figure>`;
    }
    if (type === "enthalpy-profile") {
      return `
        <figure class="edu-diagram">
          <svg viewBox="0 0 420 200" role="img" aria-label="Exothermic reaction enthalpy profile">
            <rect width="420" height="200" rx="10" fill="var(--surface-input)"/>
            <line x1="55" y1="25" x2="55" y2="175" stroke="var(--border-strong)" stroke-width="1.6"/>
            <line x1="55" y1="175" x2="385" y2="175" stroke="var(--border-strong)" stroke-width="1.6"/>
            <path d="M 75 82 L 145 82 Q 205 20 260 142 L 355 142" fill="none" stroke="#8bb4d6" stroke-width="2.6"/>
            <line x1="145" y1="82" x2="295" y2="82" stroke="var(--text-muted)" stroke-dasharray="4 3"/>
            <line x1="280" y1="82" x2="280" y2="142" stroke="#6b9673" stroke-width="2.2"/>
            <text x="78" y="72" fill="var(--text-primary)" font-size="11">Reactants</text>
            <text x="298" y="135" fill="var(--text-primary)" font-size="11">Products</text>
            <text x="288" y="114" fill="#8fc49b" font-size="11">ΔrH &lt; 0 (Exothermic)</text>
            <text x="186" y="42" fill="#d9a67a" font-size="11">Ea</text>
          </svg>
          <figcaption>Exothermic profile: products hold less enthalpy than reactants because bond formation releases more energy than bond breaking absorbs.</figcaption>
        </figure>`;
    }
    if (type === "ad-as-model") {
      return `
        <figure class="edu-diagram">
          <svg viewBox="0 0 420 210" role="img" aria-label="AD/AS macroeconomic inflation model">
            <rect width="420" height="210" rx="10" fill="var(--surface-input)"/>
            <line x1="65" y1="20" x2="65" y2="175" stroke="var(--border-strong)" stroke-width="1.6"/>
            <line x1="65" y1="175" x2="385" y2="175" stroke="var(--border-strong)" stroke-width="1.6"/>
            <line x1="110" y1="155" x2="330" y2="45" stroke="#c08a5c" stroke-width="2.5"/>
            <line x1="115" y1="50" x2="285" y2="155" stroke="#8bb4d6" stroke-width="2.4"/>
            <line x1="165" y1="40" x2="335" y2="145" stroke="#6b9673" stroke-width="2.6"/>
            <text x="14" y="34" fill="var(--text-muted)" font-size="11">PL</text>
            <text x="330" y="192" fill="var(--text-muted)" font-size="11">Real GDP (Y)</text>
            <text x="335" y="48" fill="#d9a67a" font-size="11">AS</text>
            <text x="288" y="160" fill="#8bb4d6" font-size="11">AD</text>
            <text x="340" y="148" fill="#8fc49b" font-size="11">AD₁</text>
          </svg>
          <figcaption>Demand-Pull Inflation: AD shifts right (AD to AD₁), raising Price Level (PL to PL₁) and Real GDP (Y to Y₁).</figcaption>
        </figure>`;
    }
    if (type === "punnett-visual") {
      return `
        <figure class="edu-diagram">
          <svg viewBox="0 0 420 185" role="img" aria-label="Crossing over between homologous chromosomes">
            <rect width="420" height="185" rx="10" fill="var(--surface-input)"/>
            <rect x="65" y="38" width="16" height="108" rx="8" fill="#6b9673"/>
            <rect x="92" y="38" width="16" height="108" rx="8" fill="#4f7797"/>
            <text x="58" y="28" fill="var(--text-muted)" font-size="11">Homologous Pair</text>
            <path d="M 132 92 L 185 92" stroke="var(--text-muted)" stroke-width="2"/>
            <polygon points="185,87 195,92 185,97" fill="var(--text-muted)"/>
            <rect x="220" y="38" width="16" height="62" rx="6" fill="#6b9673"/>
            <rect x="220" y="96" width="16" height="50" rx="6" fill="#4f7797"/>
            <rect x="250" y="38" width="16" height="62" rx="6" fill="#4f7797"/>
            <rect x="250" y="96" width="16" height="50" rx="6" fill="#6b9673"/>
            <text x="208" y="28" fill="#8fc49b" font-size="11">Recombinant Chromatids</text>
            <text x="290" y="88" fill="var(--text-secondary)" font-size="11">Exchange occurs between</text>
            <text x="290" y="105" fill="var(--text-secondary)" font-size="11">non-sister chromatids</text>
            <text x="290" y="122" fill="var(--text-secondary)" font-size="11">during Prophase I.</text>
          </svg>
          <figcaption>Crossing over creates recombinant allele combinations on linked chromosomes, increasing gamete diversity.</figcaption>
        </figure>`;
    }
    return "";
  }

  function renderInlineQuestion(q, store) {
    const prev = store ? store.getProgress().questionAttempts[q.id] : null;
    const statusBadge = prev
      ? `<span class="pill ${prev.lastCorrect ? "pill-a" : "pill-warn"}">${prev.lastCorrect ? "Answered correctly" : "Attempted (" + prev.attempts + "x)"}</span>`
      : "";

    let inputHtml = "";
    if (q.type === "mcq") {
      inputHtml = `
        <div class="q-options">
          ${q.options
            .map(
              (opt, idx) => `
              <label class="q-option">
                <input type="radio" name="q_${esc(q.id)}" value="${idx}" />
                <span>${esc(opt)}</span>
              </label>`
            )
            .join("")}
        </div>`;
    } else if (q.type === "numeric") {
      inputHtml = `
        <div class="q-numeric-row">
          <input type="text" class="input" id="num_${esc(q.id)}" placeholder="Enter your numeric answer..." aria-label="Numeric answer" />
          ${q.units ? `<span class="q-units">${esc(q.units)}</span>` : ""}
        </div>`;
    } else {
      inputHtml = `
        <textarea class="textarea" id="ext_${esc(q.id)}" rows="5" placeholder="Write your structured NCEA response here, then self-assess against the official-style rubric and model Excellence answer..."></textarea>
        <p class="muted-note" style="margin-top:6px;">Extended written answers require human judgement. After writing your response, use the rubric checklist below to evaluate your answer honestly.</p>`;
    }

    return `
      <div class="card question-card" data-qid="${esc(q.id)}">
        <div class="q-header">
          <div class="q-badges">
            <span class="pill pill-level">${esc(q.difficulty)}</span>
            <span class="pill pill-muted">${esc(q.topic)}</span>
            <span class="pill pill-muted">${esc(q.source)}</span>
            ${statusBadge}
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-hint-btn="${esc(q.id)}">Hint</button>
        </div>

        <p class="q-prompt">${esc(q.prompt)}</p>
        <div class="q-hint" id="hint_${esc(q.id)}" hidden>${esc(q.hint)}</div>

        ${inputHtml}

        <div class="q-actions">
          <button type="button" class="btn btn-primary btn-sm" data-check-q="${esc(q.id)}">
            ${q.type === "extended" ? "Reveal Rubric & Model Answer" : "Check Answer"}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" data-retry-q="${esc(q.id)}" hidden>Try Again</button>
        </div>

        <div class="q-feedback" id="fb_${esc(q.id)}" hidden></div>
      </div>
    `;
  }

  function wireInlineQuestions(root, questions, store, onProgressUpdate) {
    root.querySelectorAll("[data-hint-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = document.getElementById("hint_" + btn.dataset.hintBtn);
        if (el) el.hidden = !el.hidden;
      });
    });

    root.querySelectorAll("[data-check-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.checkQ;
        const q = questions.find((item) => item.id === qid);
        if (!q) return;
        const fb = document.getElementById("fb_" + qid);
        const retryBtn = root.querySelector('[data-retry-q="' + qid + '"]');

        if (q.type === "mcq") {
          const checked = root.querySelector('input[name="q_' + qid + '"]:checked');
          if (!checked) {
            if (window.StudyHubUI) window.StudyHubUI.showToast("Select an option first");
            return;
          }
          const chosen = Number(checked.value);
          const isCorrect = chosen === q.answerIndex;
          if (store) store.recordQuestionAttempt(q, isCorrect, q.options[chosen]);
          fb.hidden = false;
          fb.className = "q-feedback " + (isCorrect ? "fb-correct" : "fb-wrong");
          fb.innerHTML = `
            <div class="fb-title">${isCorrect ? "Correct" : "Not quite: correct answer: " + esc(q.options[q.answerIndex])}</div>
            <p><strong>Worked explanation:</strong> ${esc(q.workedSolution)}</p>
            <p><strong>Marking guidance:</strong> ${esc(q.markingGuidance)}</p>
            <p><strong>Common mistake to avoid:</strong> ${esc(q.commonErrors)}</p>
          `;
          if (retryBtn) retryBtn.hidden = false;
          if (onProgressUpdate) onProgressUpdate();
        } else if (q.type === "numeric") {
          const inp = document.getElementById("num_" + qid);
          const raw = (inp.value || "").trim().replace(/[^0-9.\-+]/g, "");
          const val = parseFloat(raw);
          if (isNaN(val)) {
            if (window.StudyHubUI) window.StudyHubUI.showToast("Enter a valid number");
            return;
          }
          const isCorrect = Math.abs(val - q.answer) <= (q.tolerance || 0.05);
          if (store) store.recordQuestionAttempt(q, isCorrect, String(val));
          fb.hidden = false;
          fb.className = "q-feedback " + (isCorrect ? "fb-correct" : "fb-wrong");
          fb.innerHTML = `
            <div class="fb-title">${isCorrect ? "Correct (" + q.answer + (q.units ? " " + esc(q.units) : "") + ")" : "Expected " + q.answer + (q.units ? " " + esc(q.units) : "") + " (you entered " + esc(raw) + ")"}</div>
            <p><strong>Worked solution:</strong> ${esc(q.workedSolution)}</p>
            <p><strong>Marking guidance:</strong> ${esc(q.markingGuidance)}</p>
            <p><strong>Common mistake to avoid:</strong> ${esc(q.commonErrors)}</p>
          `;
          if (retryBtn) retryBtn.hidden = false;
          if (onProgressUpdate) onProgressUpdate();
        } else {
          // Extended written response: honest self-assessment rubric
          const txt = document.getElementById("ext_" + qid).value.trim();
          fb.hidden = false;
          fb.className = "q-feedback fb-rubric";
          fb.innerHTML = `
            <div class="fb-title">Self-Assessment Rubric &amp; Model Response</div>
            <p><strong>Model Excellence answer:</strong> ${esc(q.workedSolution)}</p>
            <p><strong>Marking criteria:</strong> ${esc(q.markingGuidance)}</p>
            <p><strong>Common error:</strong> ${esc(q.commonErrors)}</p>
            ${
              q.rubric
                ? `<div class="rubric-box">
                    <p class="rubric-head">Tick each criterion you included in your answer:</p>
                    ${q.rubric.map((r, i) => `<label class="rubric-check"><input type="checkbox" data-rubric="${esc(qid)}" value="${i}" /><span>${esc(r)}</span></label>`).join("")}
                    <div style="margin-top:10px;">
                      <button type="button" class="btn btn-secondary btn-sm" data-save-self="${esc(qid)}">Save Self-Assessment</button>
                    </div>
                  </div>`
                : ""
            }
          `;
          const saveSelfBtn = fb.querySelector('[data-save-self="' + qid + '"]');
          if (saveSelfBtn) {
            saveSelfBtn.addEventListener("click", () => {
              const total = q.rubric.length;
              const ticked = fb.querySelectorAll('input[data-rubric="' + qid + '"]:checked').length;
              const passed = ticked >= Math.ceil(total * 0.66);
              const grade = ticked === total ? "Excellence" : ticked >= 2 ? "Merit" : ticked === 1 ? "Achieved" : "Not Achieved";
              if (store) store.recordQuestionAttempt(q, passed, txt.slice(0, 300), grade);
              if (window.StudyHubUI) window.StudyHubUI.showToast("Self-assessment saved (" + grade + ")");
              if (onProgressUpdate) onProgressUpdate();
            });
          }
        }
      });
    });

    root.querySelectorAll("[data-retry-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.retryQ;
        const fb = document.getElementById("fb_" + qid);
        if (fb) fb.hidden = true;
        btn.hidden = true;
        root.querySelectorAll('input[name="q_' + qid + '"]').forEach((r) => (r.checked = false));
        const num = document.getElementById("num_" + qid);
        if (num) {
          num.value = "";
          num.focus();
        }
      });
    });
  }

  function initStandardPage() {
    const root = document.getElementById("standardPageRoot");
    if (!root || !window.STUDYHUB_CURRICULUM) return;

    const cur = window.STUDYHUB_CURRICULUM;
    const store = window.StudyHubStore;
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get("code") || (window.location.hash ? window.location.hash.replace("#", "") : "") || "AS91261";
    const st = cur.getStandard(codeParam);

    if (!st) {
      root.innerHTML = `
        <div class="card empty-state">
          <h2>Standard not found</h2>
          <p>We could not find achievement standard "${esc(codeParam)}" in Study.Hub.</p>
          <a href="curriculum.html" class="btn btn-primary">Browse NCEA Curriculum</a>
        </div>`;
      return;
    }

    document.title = st.code + " " + st.title + " | Study.Hub";
    const subj = cur.subjectsById[st.subject];
    const subjName = subj ? subj.name : st.faculty || "NCEA";
    const layoutType = subj ? subj.layoutType : "humanities";

    if (store) {
      store.recordStandardVisit(st.code, st.title, st.subject);
    }

    const questions = window.STUDYHUB_QUESTIONS ? window.STUDYHUB_QUESTIONS.getByStandard(st.code) : [];
    const fallbackSubjQuestions = questions.length ? questions : (window.STUDYHUB_QUESTIONS ? window.STUDYHUB_QUESTIONS.getBySubject(st.subject).slice(0, 3) : []);

    function renderProgressSummaryHtml() {
      const lessonProg = store ? store.getStandardLessonProgress(st.code, (st.learnSections || []).length) : { done: 0, total: 0, pct: 0 };
      const allAttempts = store ? Object.values(store.getProgress().questionAttempts).filter((a) => a.standard === st.code) : [];
      const correctQs = allAttempts.filter((a) => a.lastCorrect).length;
      const weakTopics = store
        ? Object.values(store.getProgress().topicStats)
            .filter((t) => t.standard === st.code && t.attempts > 0 && t.correct / t.attempts < 0.7)
            .map((t) => t.topic)
        : [];

      return `
        <div class="grid-3">
          <div class="metric-card">
            <div class="metric-val tabular">${lessonProg.pct}%</div>
            <div class="metric-lbl">Guided lessons completed (${lessonProg.done} / ${lessonProg.total})</div>
          </div>
          <div class="metric-card">
            <div class="metric-val tabular">${allAttempts.length}</div>
            <div class="metric-lbl">Practice questions attempted (${correctQs} currently correct)</div>
          </div>
          <div class="metric-card">
            <div class="metric-val">${weakTopics.length ? weakTopics.length + " to review" : (allAttempts.length ? "On track" : "Not started")}</div>
            <div class="metric-lbl">${weakTopics.length ? "Review: " + esc(weakTopics.join(", ")) : "Attempt practice questions to track topic strength"}</div>
          </div>
        </div>
      `;
    }

    const isSaved = store ? store.isStandardSaved(st.code) : false;
    const isStemOrSci = layoutType === "stem" || layoutType === "science";

    root.innerHTML = `
      <div class="std-breadcrumb">
        <a href="curriculum.html">Curriculum</a>
        <span class="crumb-sep">/</span>
        ${subj ? `<a href="${subj.page}">${esc(subj.name)}</a><span class="crumb-sep">/</span>` : ""}
        <span>${esc(st.code)}</span>
      </div>

      <header class="std-hero ${subj ? subj.accentClass : "border-physics"}">
        <div class="std-hero-badges">
          <span class="pill pill-code">${esc(st.code)}</span>
          <span class="pill pill-level">${esc(st.level)}</span>
          <span class="pill ${st.assessmentType === "External" ? "pill-ext" : "pill-int"}">${esc(st.assessmentType)}</span>
          ${st.credits > 0 ? `<span class="pill pill-muted tabular">${st.credits} Credits</span>` : `<span class="pill pill-gold">Scholarship Award</span>`}
          <span class="pill ${st.status === "historical" ? "pill-warn" : "pill-a"}">${st.status === "historical" ? "Historical Standard" : "Current Standard"}</span>
          ${st.ueRead ? `<span class="pill pill-m">UE Reading</span>` : ""}
          ${st.ueWrite ? `<span class="pill pill-m">UE Writing</span>` : ""}
        </div>

        <div class="std-hero-row">
          <div>
            <h1>${esc(st.title)}</h1>
            <p class="std-hero-sub">${esc(subjName)} (${esc(st.assessmentYear)})</p>
          </div>
          <div class="std-hero-actions">
            <button type="button" class="btn btn-secondary" id="stdRefSheetBtn">Formula &amp; Reference Sheet</button>
            <button type="button" class="btn ${isSaved ? "btn-primary" : "btn-secondary"}" id="saveStandardHeroBtn">
              ${isSaved ? "Saved to Dashboard" : "Save Standard"}
            </button>
            <a href="practice.html?standard=${encodeURIComponent(st.code)}#exam" class="btn btn-primary">Timed Practice Exam</a>
          </div>
        </div>

        ${
          st.status === "historical"
            ? `<div class="callout callout-warn" style="margin-top:16px;">
                <strong>Historical Standard Notice:</strong> This standard is no longer assessed for current NCEA credits${st.replacedBy ? ` and was replaced by <a href="standard.html?code=${encodeURIComponent(st.replacedBy)}">${esc(st.replacedBy)}</a>` : ""}. It is kept here clearly labelled for skill practice and historical reference.
              </div>`
            : ""
        }
      </header>

      <nav class="section-jump-tabs" aria-label="Standard sections">
        <a href="#overview" class="jump-tab">Overview</a>
        <a href="#learn" class="jump-tab">Guided Learn</a>
        ${st.workedExamples && st.workedExamples.length ? `<a href="#examples" class="jump-tab">Worked Examples</a>` : ""}
        <a href="#practice" class="jump-tab">Practice</a>
        <a href="#exam-prep" class="jump-tab">Exam Prep &amp; NZQA</a>
        <a href="#my-progress" class="jump-tab">My Progress</a>
      </nav>

      <!-- 1. OVERVIEW -->
      <section class="section-block" id="overview">
        <h2 class="section-heading">Overview &amp; Assessment Expectations</h2>
        <div class="grid-2">
          <div class="card">
            <h3>What This Standard Covers</h3>
            <p>${esc(st.overview)}</p>
            <h4 style="margin-top:16px;">What the Assessment Involves</h4>
            <p>${esc(st.whatAssessmentInvolves)}</p>
            ${
              st.wscwCourses && st.wscwCourses.length
                ? `<h4 style="margin-top:16px;">Offered at Western Springs College / Ngā Puna o Waiōrea</h4>
                   <div class="topic-pills">
                     ${st.wscwCourses.map((c) => `<a href="ncea-guide.html?year=${esc(c.year)}&course=${encodeURIComponent(c.id)}#courses" class="topic-pill link-pill">${esc(c.title)}</a>`).join("")}
                   </div>`
                : ""
            }
          </div>
          <div class="card">
            <h3>Learning Objectives</h3>
            <ul class="clean-list">
              ${(st.objectives || []).map((o) => `<li>${esc(o)}</li>`).join("")}
            </ul>
            ${
              st.requiredKnowledge && st.requiredKnowledge.length
                ? `<h4 style="margin-top:16px;">Assumed Prior Knowledge</h4>
                   <ul class="clean-list">
                     ${st.requiredKnowledge.map((k) => `<li>${esc(k)}</li>`).join("")}
                   </ul>`
                : ""
            }
          </div>
        </div>

        <div class="ame-grid" style="margin-top:18px;">
          <div class="card ame-card ame-a">
            <span class="tag tag-a">Achieved</span>
            <p>${esc(st.ameCriteria ? st.ameCriteria.achieved : "")}</p>
          </div>
          <div class="card ame-card ame-m">
            <span class="tag tag-m">Merit</span>
            <p>${esc(st.ameCriteria ? st.ameCriteria.merit : "")}</p>
          </div>
          <div class="card ame-card ame-e">
            <span class="tag tag-e">Excellence</span>
            <p>${esc(st.ameCriteria ? st.ameCriteria.excellence : "")}</p>
          </div>
        </div>
      </section>

      <!-- 2. GUIDED LEARN (Subject-Adaptive Layout) -->
      <section class="section-block" id="learn">
        <div class="section-head-row">
          <h2 class="section-heading">Guided Learning</h2>
          <span class="muted-note">Work through each focused section in order and tick it off as you go.</span>
        </div>

        ${
          isStemOrSci && st.formulas && st.formulas.length
            ? `<div class="card formula-sheet-card" style="margin-bottom:20px;">
                <h3>${layoutType === "stem" ? "Key Formulas & Mathematical Tools" : "Essential Equations & Quantitative Relationships"}</h3>
                <div class="formula-grid">
                  ${st.formulas
                    .map(
                      (f) => `
                      <div class="formula-tile">
                        <div class="formula-name">${esc(f.name)}</div>
                        <div class="formula-expr">${esc(f.expr)}</div>
                        <div class="formula-note">${esc(f.note)}</div>
                      </div>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }

        ${renderEducationalDiagram(st.diagramType)}

        <div class="learn-stack">
          ${(st.learnSections || [])
            .map((sec, idx) => {
              const done = store ? store.isLessonComplete(st.code, sec.id) : false;
              return `
                <article class="card learn-card ${done ? "lesson-done" : ""}">
                  <div class="learn-card-head">
                    <div>
                      <span class="pill pill-muted">Section ${idx + 1}</span>
                      <h3>${esc(sec.title)}</h3>
                      <p class="learn-summary">${esc(sec.summary)}</p>
                    </div>
                    <button type="button" class="btn ${done ? "btn-primary" : "btn-secondary"} btn-sm" data-toggle-lesson="${esc(sec.id)}">
                      ${done ? "Completed" : "Mark Complete"}
                    </button>
                  </div>
                  <p class="learn-body">${esc(sec.content)}</p>
                  ${
                    sec.keyPoints && sec.keyPoints.length
                      ? `<div class="key-points-box">
                          <h4>Key Takeaways</h4>
                          <ul class="clean-list">
                            ${sec.keyPoints.map((kp) => `<li>${esc(kp)}</li>`).join("")}
                          </ul>
                        </div>`
                      : ""
                  }
                </article>`;
            })
            .join("")}
        </div>

        ${
          !isStemOrSci && st.formulas && st.formulas.length
            ? `<div class="card formula-sheet-card" style="margin-top:20px;">
                <h3>Core Models &amp; Quantitative Formulas</h3>
                <div class="formula-grid">
                  ${st.formulas
                    .map(
                      (f) => `
                      <div class="formula-tile">
                        <div class="formula-name">${esc(f.name)}</div>
                        <div class="formula-expr">${esc(f.expr)}</div>
                        <div class="formula-note">${esc(f.note)}</div>
                      </div>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }

        ${
          st.terminology && st.terminology.length
            ? `<div class="card" style="margin-top:20px;">
                <h3>Key Terminology</h3>
                <div class="term-grid">
                  ${st.terminology
                    .map(
                      (t) => `
                      <div class="term-tile">
                        <strong>${esc(t.term)}</strong>
                        <p>${esc(t.def)}</p>
                      </div>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }
      </section>

      <!-- 3. WORKED EXAMPLES -->
      ${
        st.workedExamples && st.workedExamples.length
          ? `<section class="section-block" id="examples">
              <h2 class="section-heading">Worked Examples</h2>
              <div class="examples-stack">
                ${st.workedExamples
                  .map(
                    (ex) => `
                    <article class="card example-card">
                      <div class="example-top">
                        <h3>${esc(ex.title)}</h3>
                        <span class="pill pill-level">${esc(ex.difficulty)}</span>
                      </div>
                      <div class="example-problem">${esc(ex.problem)}</div>
                      <div class="example-steps">
                        ${ex.steps
                          .map(
                            (s, i) => `
                            <div class="example-step">
                              <span class="step-num">${i + 1}</span>
                              <div>
                                <div class="step-main">${esc(s.step)}</div>
                                <div class="step-why">Why: ${esc(s.why)}</div>
                              </div>
                            </div>`
                          )
                          .join("")}
                      </div>
                      ${ex.alternative ? `<p class="example-alt"><strong>Alternative approach:</strong> ${esc(ex.alternative)}</p>` : ""}
                      ${ex.commonError ? `<p class="example-err"><strong>Common mistake to avoid:</strong> ${esc(ex.commonError)}</p>` : ""}
                    </article>`
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }

      <!-- 4. PRACTICE -->
      <section class="section-block" id="practice">
        <div class="section-head-row">
          <h2 class="section-heading">Topic Practice</h2>
          <a href="practice.html?standard=${encodeURIComponent(st.code)}" class="text-link">Open full Question Bank</a>
        </div>
        ${
          fallbackSubjQuestions.length
            ? `<div class="questions-stack">
                ${!questions.length ? `<p class="muted-note">Showing related ${esc(subjName)} practice questions while more ${esc(st.code)} items are added:</p>` : ""}
                ${fallbackSubjQuestions.map((q) => renderInlineQuestion(q, store)).join("")}
              </div>`
            : `<div class="card empty-state">
                <p>No interactive practice items are authored yet for ${esc(st.code)}. Use the official NZQA links below or browse the central Question Bank.</p>
                <a href="practice.html" class="btn btn-secondary btn-sm">Open Question Bank</a>
              </div>`
        }
      </section>

      <!-- 5. EXAM PREPARATION & NZQA -->
      <section class="section-block" id="exam-prep">
        <h2 class="section-heading">Exam Preparation &amp; Official NZQA Resources</h2>
        <div class="grid-2">
          <div class="card">
            <h3>Common Mistakes to Watch For</h3>
            <ul class="clean-list">
              ${(st.commonMistakes || []).map((m) => `<li>${esc(m)}</li>`).join("")}
            </ul>
            <h4 style="margin-top:16px;">Approaching Unfamiliar Exam Questions</h4>
            <ul class="clean-list">
              ${(st.examTips || []).map((t) => `<li>${esc(t)}</li>`).join("")}
            </ul>
          </div>

          <div class="card">
            <h3>Official NZQA Papers, Schedules &amp; Exemplars</h3>
            <p class="muted-note" style="margin-bottom:14px;">All links open verified official NZQA PDFs or the NZQA Assessment Search directly.</p>
            ${
              st.nzqaYears && st.nzqaYears.length
                ? st.nzqaYears
                    .map(
                      (y) => `
                      <div class="year-block">
                        <div class="year-label">${esc(y.year)} NZQA Pack</div>
                        <div class="year-links">
                          <a href="${y.exam}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Exam Paper</a>
                          ${y.formula ? `<a href="${y.formula}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Formula Sheet</a>` : ""}
                          ${y.excellence ? `<a href="${y.excellence}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Excellence Exemplar</a>` : ""}
                          ${y.merit ? `<a href="${y.merit}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Merit Exemplar</a>` : ""}
                          ${y.achieved ? `<a href="${y.achieved}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Achieved Exemplar</a>` : ""}
                        </div>
                      </div>`
                    )
                    .join("")
                : ""
            }
            <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap;">
              <a href="${st.nzqaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Search ${esc(st.code)} on NZQA</a>
              <a href="practice.html#techniques" class="btn btn-ghost btn-sm">Study Exam Techniques</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. MY PROGRESS -->
      <section class="section-block" id="my-progress">
        <h2 class="section-heading">My Progress on ${esc(st.code)}</h2>
        <div id="stdProgressPanel">
          ${renderProgressSummaryHtml()}
        </div>
      </section>
    `;

    const stdRefBtn = document.getElementById("stdRefSheetBtn");
    if (stdRefBtn) {
      stdRefBtn.addEventListener("click", () => {
        if (window.StudyHubOpenReference) window.StudyHubOpenReference(st.subject);
      });
    }

    // Wire Save button
    const saveBtn = document.getElementById("saveStandardHeroBtn");
    if (saveBtn && store) {
      saveBtn.addEventListener("click", () => {
        const next = store.toggleSavedStandard(st.code);
        saveBtn.className = "btn " + (next ? "btn-primary" : "btn-secondary");
        saveBtn.textContent = next ? "Saved to Dashboard" : "Save Standard";
        if (window.StudyHubUI) window.StudyHubUI.showToast(next ? st.code + " saved to dashboard" : st.code + " removed");
      });
    }

    // Wire lesson completion checkboxes
    root.querySelectorAll("[data-toggle-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!store) return;
        const secId = btn.dataset.toggleLesson;
        const done = store.toggleLessonComplete(st.code, secId);
        btn.className = "btn btn-sm " + (done ? "btn-primary" : "btn-secondary");
        btn.textContent = done ? "Completed" : "Mark Complete";
        const card = btn.closest(".learn-card");
        if (card) card.classList.toggle("lesson-done", done);
        const progPanel = document.getElementById("stdProgressPanel");
        if (progPanel) progPanel.innerHTML = renderProgressSummaryHtml();
      });
    });

    // Wire inline practice questions
    wireInlineQuestions(root, fallbackSubjQuestions, store, () => {
      const progPanel = document.getElementById("stdProgressPanel");
      if (progPanel) progPanel.innerHTML = renderProgressSummaryHtml();
    });
  }

  document.addEventListener("DOMContentLoaded", initStandardPage);
})();
