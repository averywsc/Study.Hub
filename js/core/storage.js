/* ==========================================================================
   Study.Hub Core Persistence & State Manager
   Unified localStorage store for settings, learning progress, practice
   mastery, WSCW planner, and Teacher Studio.
   ========================================================================== */

(function () {
  "use strict";

  const KEYS = {
    theme: "theme",
    textSize: "textSize",
    font: "font",
    activeAccount: "studyhub_active_account_id",
    profile: "studyhub_profile_v2",
    progress: "studyhub_progress_v2",
    wscwPlanner: "studyhub_wscw_planner_v2",
    myExams: "studyhub_my_exams_2026",
    flashcards: "studyhub_flashcards_v1",
    teacher: "studyhub_teacher_v2",
    teacherSession: "studyhub_teacher_unlocked"
  };

  function getActiveAccountId() {
    try {
      return localStorage.getItem(KEYS.activeAccount) || "";
    } catch (e) {
      return "";
    }
  }

  function scopedKey(baseKey) {
    const uid = getActiveAccountId();
    return uid ? "studyhub_u_" + uid + "_" + baseKey : baseKey;
  }

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  const DEFAULT_PROFILE = {
    name: "",
    nceaLevel: "L2",
    schoolId: "wscw",
    subjects: ["math", "biology", "chemistry", "physics", "english", "history", "geography", "economics"]
  };

  const DEFAULT_PROGRESS = {
    savedStandards: [],
    recentStandards: [],
    completedLessons: {},
    questionAttempts: {},
    topicStats: {},
    diagnostics: [],
    examHistory: [],
    activityLog: []
  };

  const DEFAULT_TEACHER = {
    passcodeHash: "",
    teacherName: "",
    schoolId: "wscw",
    classes: [],
    assignments: [],
    assessments: [],
    studentReports: []
  };

  function simpleHash(str) {
    let h = 2166136261;
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "sh_" + (h >>> 0).toString(16);
  }

  const Store = {
    // --- Appearance & Accessibility Settings (preserves legacy Study.Hub keys) ---
    getTheme() {
      const saved = localStorage.getItem(KEYS.theme);
      return saved === "light" || saved === "dark" ? saved : "dark";
    },
    setTheme(theme) {
      const val = theme === "light" ? "light" : "dark";
      localStorage.setItem(KEYS.theme, val);
      document.body.classList.toggle("dark-mode", val === "dark");
      document.documentElement.setAttribute("data-theme", val);
    },
    getTextSize() {
      const saved = localStorage.getItem(KEYS.textSize);
      return ["small", "normal", "large"].includes(saved) ? saved : "normal";
    },
    setTextSize(size) {
      const val = ["small", "normal", "large"].includes(size) ? size : "normal";
      localStorage.setItem(KEYS.textSize, val);
      document.documentElement.classList.remove("text-small", "text-large");
      if (val === "small") document.documentElement.classList.add("text-small");
      if (val === "large") document.documentElement.classList.add("text-large");
    },
    getFont() {
      const saved = localStorage.getItem(KEYS.font);
      return saved === "dyslexic" ? "dyslexic" : "default";
    },
    setFont(font) {
      const val = font === "dyslexic" ? "dyslexic" : "default";
      localStorage.setItem(KEYS.font, val);
      document.documentElement.classList.toggle("font-dyslexic", val === "dyslexic");
    },
    applyAppearance() {
      this.setTheme(this.getTheme());
      this.setTextSize(this.getTextSize());
      this.setFont(this.getFont());
    },

    // --- Student Profile ---
    getProfile() {
      return Object.assign({}, DEFAULT_PROFILE, safeRead(scopedKey(KEYS.profile), {}));
    },
    updateProfile(patch) {
      const next = Object.assign(this.getProfile(), patch);
      safeWrite(scopedKey(KEYS.profile), next);
      return next;
    },

    // --- Learning Progress ---
    getProgress() {
      const raw = safeRead(scopedKey(KEYS.progress), {});
      return Object.assign({}, DEFAULT_PROGRESS, raw, {
        savedStandards: Array.isArray(raw.savedStandards) ? raw.savedStandards : [],
        recentStandards: Array.isArray(raw.recentStandards) ? raw.recentStandards : [],
        completedLessons: raw.completedLessons && typeof raw.completedLessons === "object" ? raw.completedLessons : {},
        questionAttempts: raw.questionAttempts && typeof raw.questionAttempts === "object" ? raw.questionAttempts : {},
        topicStats: raw.topicStats && typeof raw.topicStats === "object" ? raw.topicStats : {},
        diagnostics: Array.isArray(raw.diagnostics) ? raw.diagnostics : [],
        examHistory: Array.isArray(raw.examHistory) ? raw.examHistory : [],
        activityLog: Array.isArray(raw.activityLog) ? raw.activityLog : []
      });
    },
    saveProgress(progress) {
      safeWrite(scopedKey(KEYS.progress), progress);
    },

    logActivity(type, title, detail, link) {
      const p = this.getProgress();
      p.activityLog.unshift({
        id: "act_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        type,
        title,
        detail: detail || "",
        link: link || "",
        timestamp: new Date().toISOString()
      });
      p.activityLog = p.activityLog.slice(0, 40);
      if (!p.studyDays || typeof p.studyDays !== "object") p.studyDays = {};
      const todayKey = new Date().toISOString().slice(0, 10);
      p.studyDays[todayKey] = (p.studyDays[todayKey] || 0) + 1;
      this.saveProgress(p);
    },

    getStudyStreak() {
      const p = this.getProgress();
      const map = p.studyDays && typeof p.studyDays === "object" ? p.studyDays : {};
      const todayKey = new Date().toISOString().slice(0, 10);
      const todayCount = map[todayKey] || 0;
      let streakDays = 0;
      const cursor = new Date();
      if (!map[todayKey]) cursor.setDate(cursor.getDate() - 1);
      while (true) {
        const key = cursor.toISOString().slice(0, 10);
        if (map[key] && map[key] > 0) {
          streakDays++;
          cursor.setDate(cursor.getDate() - 1);
        } else {
          break;
        }
      }
      return { streakDays, todayCount, dailyGoal: 5, activeDaysTotal: Object.keys(map).length };
    },

    toggleSavedStandard(code) {
      const p = this.getProgress();
      const idx = p.savedStandards.indexOf(code);
      let saved;
      if (idx >= 0) {
        p.savedStandards.splice(idx, 1);
        saved = false;
      } else {
        p.savedStandards.unshift(code);
        saved = true;
      }
      this.saveProgress(p);
      return saved;
    },
    isStandardSaved(code) {
      return this.getProgress().savedStandards.includes(code);
    },

    recordStandardVisit(code, title, subject) {
      if (!code) return;
      const p = this.getProgress();
      p.recentStandards = p.recentStandards.filter((item) => item.code !== code);
      p.recentStandards.unshift({
        code,
        title: title || code,
        subject: subject || "",
        visitedAt: new Date().toISOString()
      });
      p.recentStandards = p.recentStandards.slice(0, 12);
      this.saveProgress(p);
    },

    toggleLessonComplete(standardCode, lessonId) {
      const p = this.getProgress();
      const key = standardCode + "::" + lessonId;
      const next = !p.completedLessons[key];
      if (next) {
        p.completedLessons[key] = new Date().toISOString();
      } else {
        delete p.completedLessons[key];
      }
      this.saveProgress(p);
      if (next) {
        this.logActivity("lesson", "Completed learning section", standardCode, "standard.html?code=" + encodeURIComponent(standardCode));
      }
      return next;
    },
    isLessonComplete(standardCode, lessonId) {
      return !!this.getProgress().completedLessons[standardCode + "::" + lessonId];
    },
    getStandardLessonProgress(standardCode, totalLessons) {
      const p = this.getProgress();
      const prefix = standardCode + "::";
      const done = Object.keys(p.completedLessons).filter((k) => k.startsWith(prefix)).length;
      return {
        done,
        total: totalLessons || 0,
        pct: totalLessons > 0 ? Math.min(100, Math.round((done / totalLessons) * 100)) : 0
      };
    },

    recordQuestionAttempt(question, isCorrect, userAnswer, selfGrade) {
      const p = this.getProgress();
      const qid = question.id;
      const prev = p.questionAttempts[qid] || {
        attempts: 0,
        correctCount: 0,
        lastCorrect: false,
        lastAnswer: "",
        selfGrade: "",
        standard: question.standard,
        subject: question.subject,
        topic: question.topic,
        difficulty: question.difficulty
      };
      prev.attempts += 1;
      if (isCorrect) prev.correctCount += 1;
      prev.lastCorrect = !!isCorrect;
      prev.lastAnswer = userAnswer || "";
      prev.selfGrade = selfGrade || (isCorrect ? question.difficulty : "Not Achieved");
      prev.lastAttemptAt = new Date().toISOString();
      p.questionAttempts[qid] = prev;

      const topicKey = question.subject + "::" + question.standard + "::" + question.topic;
      const t = p.topicStats[topicKey] || {
        subject: question.subject,
        standard: question.standard,
        topic: question.topic,
        attempts: 0,
        correct: 0,
        difficultiesPassed: []
      };
      t.attempts += 1;
      if (isCorrect) {
        t.correct += 1;
        if (!t.difficultiesPassed.includes(question.difficulty)) {
          t.difficultiesPassed.push(question.difficulty);
        }
      }
      t.lastUpdated = new Date().toISOString();
      p.topicStats[topicKey] = t;

      this.saveProgress(p);
      return { questionStat: prev, topicStat: t };
    },

    // Honest mastery calculation: never claims "Strong" from a single question
    getTopicMasteryLevel(stat) {
      if (!stat || stat.attempts === 0) {
        return { label: "Not started", tier: "none", pct: 0, detail: "No questions attempted yet" };
      }
      const accuracy = stat.correct / stat.attempts;
      if (stat.attempts < 3) {
        return {
          label: "Early evidence",
          tier: "early",
          pct: Math.round(accuracy * 55),
          detail: stat.correct + " of " + stat.attempts + " correct (attempt 3+ questions for reliable mastery)"
        };
      }
      if (accuracy >= 0.8 && (stat.difficultiesPassed || []).length >= 2) {
        return {
          label: "Strong",
          tier: "strong",
          pct: Math.round(accuracy * 100),
          detail: stat.correct + " of " + stat.attempts + " correct across multiple difficulty levels"
        };
      }
      if (accuracy >= 0.6) {
        return {
          label: "Developing",
          tier: "developing",
          pct: Math.round(accuracy * 85),
          detail: stat.correct + " of " + stat.attempts + " correct"
        };
      }
      return {
        label: "Needs review",
        tier: "review",
        pct: Math.max(10, Math.round(accuracy * 100)),
        detail: stat.correct + " of " + stat.attempts + " correct"
      };
    },

    recordDiagnostic(result) {
      const p = this.getProgress();
      p.diagnostics.unshift(Object.assign({ timestamp: new Date().toISOString() }, result));
      p.diagnostics = p.diagnostics.slice(0, 20);
      this.saveProgress(p);
      this.logActivity(
        "diagnostic",
        "Diagnostic completed: " + result.scopeLabel,
        result.score + " / " + result.total + " correct",
        "practice.html#diagnostic"
      );
    },

    recordExamResult(result) {
      const p = this.getProgress();
      p.examHistory.unshift(Object.assign({ timestamp: new Date().toISOString() }, result));
      p.examHistory = p.examHistory.slice(0, 25);
      this.saveProgress(p);
      this.logActivity(
        "exam",
        "Timed exam completed: " + result.title,
        result.summaryText || "",
        "practice.html#exam"
      );
    },

    exportStudentSnapshot() {
      const profile = this.getProfile();
      const progress = this.getProgress();
      const attempts = Object.values(progress.questionAttempts);
      const totalAttempts = attempts.reduce((a, b) => a + b.attempts, 0);
      const totalCorrect = attempts.reduce((a, b) => a + b.correctCount, 0);
      return {
        schema: "studyhub-student-snapshot-v1",
        exportedAt: new Date().toISOString(),
        studentName: profile.name || "Unnamed Student",
        nceaLevel: profile.nceaLevel,
        schoolId: profile.schoolId,
        savedStandards: progress.savedStandards,
        lessonsCompleted: Object.keys(progress.completedLessons).length,
        questionsAttempted: attempts.length,
        totalAttempts,
        accuracyPct: totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0,
        topicStats: progress.topicStats,
        examHistory: progress.examHistory.slice(0, 10)
      };
    },

    // --- WSCW Course Planner Persistence ---
    getWscwPlanner() {
      return safeRead(scopedKey(KEYS.wscwPlanner), null);
    },
    saveWscwPlanner(stateObj) {
      safeWrite(scopedKey(KEYS.wscwPlanner), stateObj);
    },

    // --- 2026 Exam Countdown & Personal Exam Planner ---
    getMyExams() {
      const list = safeRead(scopedKey(KEYS.myExams), []);
      return Array.isArray(list) ? list : [];
    },
    toggleMyExam(examId) {
      const list = this.getMyExams();
      const idx = list.indexOf(examId);
      let added;
      if (idx >= 0) {
        list.splice(idx, 1);
        added = false;
      } else {
        list.push(examId);
        added = true;
      }
      safeWrite(scopedKey(KEYS.myExams), list);
      return added;
    },
    isMyExam(examId) {
      return this.getMyExams().includes(examId);
    },

    // --- Spaced Repetition Flashcards (SRS) & Custom Cards ---
    getFlashcardStore() {
      const raw = safeRead(scopedKey(KEYS.flashcards), {});
      return {
        reviews: raw && raw.reviews && typeof raw.reviews === "object" ? raw.reviews : {},
        custom: raw && Array.isArray(raw.custom) ? raw.custom : []
      };
    },
    saveFlashcardStore(data) {
      safeWrite(scopedKey(KEYS.flashcards), data);
    },
    recordFlashcardReview(cardId, rating) {
      // rating: "again" | "good" | "easy"
      const fs = this.getFlashcardStore();
      const prev = fs.reviews[cardId] || { intervalDays: 0, reps: 0 };
      const now = Date.now();
      let intervalDays = 0;
      let reps = prev.reps || 0;
      if (rating === "again") {
        intervalDays = 0;
        reps = 0;
      } else if (rating === "good") {
        reps += 1;
        intervalDays = reps === 1 ? 1 : reps === 2 ? 3 : Math.min(30, Math.round((prev.intervalDays || 2) * 1.9));
      } else {
        reps += 1;
        intervalDays = reps === 1 ? 4 : Math.min(45, Math.round((prev.intervalDays || 4) * 2.4));
      }
      fs.reviews[cardId] = {
        reps,
        intervalDays,
        lastRating: rating,
        lastReviewedAt: new Date(now).toISOString(),
        dueAt: new Date(now + intervalDays * 86400000).toISOString()
      };
      this.saveFlashcardStore(fs);
      return fs.reviews[cardId];
    },
    addCustomFlashcard(card) {
      const fs = this.getFlashcardStore();
      const item = Object.assign({ id: "fc-custom-" + Date.now().toString(36), isCustom: true }, card);
      fs.custom.unshift(item);
      this.saveFlashcardStore(fs);
      return item;
    },
    deleteCustomFlashcard(cardId) {
      const fs = this.getFlashcardStore();
      fs.custom = fs.custom.filter((c) => c.id !== cardId);
      delete fs.reviews[cardId];
      this.saveFlashcardStore(fs);
    },

    // --- Full Account Data Export / Import / Migration ---
    getActiveAccountId,
    migrateGuestToAccount(uid, profileOverrides) {
      if (!uid) return;
      const guestProfile = Object.assign({}, DEFAULT_PROFILE, safeRead(KEYS.profile, {}), profileOverrides || {});
      const guestProgress = safeRead(KEYS.progress, null);
      const guestWscw = safeRead(KEYS.wscwPlanner, null);
      const guestExams = safeRead(KEYS.myExams, null);
      const guestCards = safeRead(KEYS.flashcards, null);
      safeWrite("studyhub_u_" + uid + "_" + KEYS.profile, guestProfile);
      if (guestProgress) safeWrite("studyhub_u_" + uid + "_" + KEYS.progress, guestProgress);
      if (guestWscw) safeWrite("studyhub_u_" + uid + "_" + KEYS.wscwPlanner, guestWscw);
      if (guestExams) safeWrite("studyhub_u_" + uid + "_" + KEYS.myExams, guestExams);
      if (guestCards) safeWrite("studyhub_u_" + uid + "_" + KEYS.flashcards, guestCards);
    },
    exportFullAccountBackup(accountMeta) {
      return {
        schema: "studyhub-account-backup-v1",
        exportedAt: new Date().toISOString(),
        account: accountMeta || null,
        profile: this.getProfile(),
        progress: this.getProgress(),
        wscwPlanner: this.getWscwPlanner(),
        myExams: this.getMyExams(),
        flashcards: this.getFlashcardStore()
      };
    },
    importFullAccountBackup(payload) {
      if (!payload || payload.schema !== "studyhub-account-backup-v1") return false;
      if (payload.profile) safeWrite(scopedKey(KEYS.profile), Object.assign({}, DEFAULT_PROFILE, payload.profile));
      if (payload.progress) safeWrite(scopedKey(KEYS.progress), Object.assign({}, DEFAULT_PROGRESS, payload.progress));
      if (payload.wscwPlanner) safeWrite(scopedKey(KEYS.wscwPlanner), payload.wscwPlanner);
      if (Array.isArray(payload.myExams)) safeWrite(scopedKey(KEYS.myExams), payload.myExams);
      if (payload.flashcards) safeWrite(scopedKey(KEYS.flashcards), payload.flashcards);
      return true;
    },

    // --- Teacher Studio Workspace ---
    getTeacherData() {
      const raw = safeRead(scopedKey(KEYS.teacher), {});
      return Object.assign({}, DEFAULT_TEACHER, raw, {
        classes: Array.isArray(raw.classes) ? raw.classes : [],
        assignments: Array.isArray(raw.assignments) ? raw.assignments : [],
        assessments: Array.isArray(raw.assessments) ? raw.assessments : [],
        studentReports: Array.isArray(raw.studentReports) ? raw.studentReports : []
      });
    },
    saveTeacherData(data) {
      safeWrite(scopedKey(KEYS.teacher), data);
    },
    hasTeacherPasscode() {
      return !!this.getTeacherData().passcodeHash;
    },
    setTeacherPasscode(pin) {
      const data = this.getTeacherData();
      data.passcodeHash = simpleHash(pin);
      this.saveTeacherData(data);
      sessionStorage.setItem(KEYS.teacherSession, "1");
    },
    verifyTeacherPasscode(pin) {
      const data = this.getTeacherData();
      if (!data.passcodeHash) return false;
      const ok = data.passcodeHash === simpleHash(pin);
      if (ok) sessionStorage.setItem(KEYS.teacherSession, "1");
      return ok;
    },
    isTeacherUnlocked() {
      return sessionStorage.getItem(KEYS.teacherSession) === "1" && this.hasTeacherPasscode();
    },
    lockTeacherSession() {
      sessionStorage.removeItem(KEYS.teacherSession);
    },

    // Helper: format relative dates
    formatShortDate(iso) {
      if (!iso) return "";
      try {
        const d = new Date(iso);
        return d.toLocaleDateString("en-NZ", { day: "numeric", month: "short" });
      } catch (e) {
        return "";
      }
    }
  };

  window.StudyHubStore = Store;
})();
