(() => {
  "use strict";

  const STORAGE_KEY = "nchu_multi_quiz_v2";
  const LEGACY_STORAGE_KEY = "nchu_nutrition_quiz_v1";
  const THEME_STORAGE_KEY = "nchu_study_theme";
  const RAW_SUBJECTS = window.QUIZ_SUBJECTS || { order: [], subjects: {} };
  const SUBJECT_ORDER = Array.isArray(RAW_SUBJECTS.order) ? RAW_SUBJECTS.order : [];
  const SUBJECTS = RAW_SUBJECTS.subjects || {};
  const DISPLAY_LETTERS = ["A", "B", "C", "D"];

  // Build per-subject lookup maps
  const QUESTION_MAPS = {};
  SUBJECT_ORDER.forEach((subjId) => {
    const map = new Map();
    const qs = (SUBJECTS[subjId] && SUBJECTS[subjId].questions) || [];
    qs.forEach((q) => map.set(q.id, q));
    QUESTION_MAPS[subjId] = map;
  });

  // ==================== STATE ====================
  let state = loadState();
  let currentView = "home";
  let showCurrentQuestionZh = false;
  let lastResult = null;
  let reviewFilter = "all";
  let reviewShowAllZh = false;
  let poolTab = "unfinished";
  let studyShowAns = true;
  let studyOnlyAns = false;
  let studyShowZh = true;
  let studyRevealedIds = new Set();
  let toastTimer = null;

  function defaultSubjectState() {
    return {
      completedIds: [],
      stats: {},
      itemUpdatedAt: {},
      activeSession: null,
      studyBookmarkId: null,
      bookmarkUpdatedAt: 0,
      sessionUpdatedAt: 0,
      resetAt: 0,
      updatedAt: 0,
    };
  }

  function defaultState() {
    const subjectsState = {};
    SUBJECT_ORDER.forEach((id) => {
      subjectsState[id] = defaultSubjectState();
    });
    return {
      version: 2,
      currentSubject: SUBJECT_ORDER[0] || "nutrition",
      subjects: subjectsState,
      prefs: {
        lastMode: "instant",
        globalShowZh: false,
      },
      updatedAt: 0,
    };
  }

  function sanitizeSubjectState(rawSubj, qMap) {
    if (!rawSubj || typeof rawSubj !== "object") return defaultSubjectState();

    const validCompleted = Array.isArray(rawSubj.completedIds)
      ? Array.from(new Set(rawSubj.completedIds.filter((id) => qMap.has(id))))
      : [];

    const validStats = {};
    if (rawSubj.stats && typeof rawSubj.stats === "object") {
      for (const [id, st] of Object.entries(rawSubj.stats)) {
        if (qMap.has(id) && st && typeof st === "object") {
          validStats[id] = {
            correct: Math.max(0, Number(st.correct) || 0),
            wrong: Math.max(0, Number(st.wrong) || 0),
          };
        }
      }
    }

    let activeSession = null;
    if (
      rawSubj.activeSession &&
      Array.isArray(rawSubj.activeSession.items) &&
      rawSubj.activeSession.items.length > 0 &&
      rawSubj.activeSession.items.every(
        (it) => it && qMap.has(it.id) && Array.isArray(it.optionOrder) && it.optionOrder.length === 4
      )
    ) {
      activeSession = {
        mode: "instant",
        items: rawSubj.activeSession.items,
        answers: rawSubj.activeSession.answers && typeof rawSubj.activeSession.answers === "object"
          ? rawSubj.activeSession.answers
          : {},
        guesses: rawSubj.activeSession.guesses && typeof rawSubj.activeSession.guesses === "object"
          ? rawSubj.activeSession.guesses
          : {},
        instantOutcomes: rawSubj.activeSession.instantOutcomes && typeof rawSubj.activeSession.instantOutcomes === "object"
          ? rawSubj.activeSession.instantOutcomes
          : {},
        currentIndex: Math.min(
          Math.max(0, Number(rawSubj.activeSession.currentIndex) || 0),
          rawSubj.activeSession.items.length - 1
        ),
        startedAt: Number(rawSubj.activeSession.startedAt) || Date.now(),
      };
    }

    const studyBookmarkId = typeof rawSubj.studyBookmarkId === "string" && qMap.has(rawSubj.studyBookmarkId)
      ? rawSubj.studyBookmarkId
      : null;

    const itemUpdatedAt = {};
    if (rawSubj.itemUpdatedAt && typeof rawSubj.itemUpdatedAt === "object") {
      for (const [id, ts] of Object.entries(rawSubj.itemUpdatedAt)) {
        const numTs = Number(ts);
        if (qMap.has(id) && Number.isFinite(numTs) && numTs > 0) {
          itemUpdatedAt[id] = numTs;
        }
      }
    }

    return {
      completedIds: validCompleted,
      stats: validStats,
      itemUpdatedAt,
      activeSession,
      studyBookmarkId,
      bookmarkUpdatedAt: Number(rawSubj.bookmarkUpdatedAt) || 0,
      sessionUpdatedAt: Number(rawSubj.sessionUpdatedAt) || 0,
      resetAt: Number(rawSubj.resetAt) || 0,
      updatedAt: Number(rawSubj.updatedAt) || 0,
    };
  }

  function loadState() {
    const fallback = defaultState();
    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY);
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        if (parsed && typeof parsed === "object") {
          const subjectsState = {};
          SUBJECT_ORDER.forEach((id) => {
            const rawSubj = parsed.subjects && parsed.subjects[id];
            subjectsState[id] = sanitizeSubjectState(rawSubj, QUESTION_MAPS[id]);
          });
          const curSubj = SUBJECTS[parsed.currentSubject] ? parsed.currentSubject : (SUBJECT_ORDER[0] || "nutrition");
          const prefs = {
            lastMode: "instant",
            globalShowZh: Boolean(parsed.prefs && parsed.prefs.globalShowZh),
          };
          return {
            version: 2,
            currentSubject: curSubj,
            subjects: subjectsState,
            prefs,
            updatedAt: Number(parsed.updatedAt) || 0,
          };
        }
      }

      // One-time migration from v1 single-subject nutrition storage if present
      const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (rawV1) {
        const parsedV1 = JSON.parse(rawV1);
        if (parsedV1 && typeof parsedV1 === "object" && QUESTION_MAPS.nutrition) {
          fallback.subjects.nutrition = sanitizeSubjectState(parsedV1, QUESTION_MAPS.nutrition);
          if (parsedV1.prefs) {
            fallback.prefs = {
              lastMode: "instant",
              globalShowZh: Boolean(parsedV1.prefs.globalShowZh),
            };
          }
          localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
        }
      }
      return fallback;
    } catch {
      return fallback;
    }
  }

  function saveState({ touch = true } = {}) {
    try {
      if (touch) {
        state.updatedAt = Date.now();
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (touch && window.NCHUCloudSync) {
        window.NCHUCloudSync.notifyLocalChange("kumar");
      }
    } catch {
      showToast("瀏覽器儲存空間不足，無法自動存檔");
    }
  }

  function mergeSubjectCloud(lSubj, rSubj, qMap) {
    const ls = lSubj ? sanitizeSubjectState(lSubj, qMap) : defaultSubjectState();
    const rs = rSubj ? sanitizeSubjectState(rSubj, qMap) : defaultSubjectState();

    const lReset = Number(ls.resetAt) || 0;
    const rReset = Number(rs.resetAt) || 0;
    const lUpd = Number(ls.updatedAt) || 0;
    const rUpd = Number(rs.updatedAt) || 0;

    if (rReset > 0 && rReset > lUpd) return rs;
    if (lReset > 0 && lReset > rUpd) return ls;

    const lDone = new Set(ls.completedIds);
    const rDone = new Set(rs.completedIds);
    const lTimes = ls.itemUpdatedAt || {};
    const rTimes = rs.itemUpdatedAt || {};
    const allQids = new Set([
      ...ls.completedIds,
      ...rs.completedIds,
      ...Object.keys(ls.stats || {}),
      ...Object.keys(rs.stats || {}),
      ...Object.keys(lTimes),
      ...Object.keys(rTimes),
    ]);

    const mergedCompleted = [];
    const mergedStats = {};
    const mergedTimes = {};

    for (const qid of allQids) {
      if (!qMap.has(qid)) continue;
      const lt = Number(lTimes[qid]) || 0;
      const rt = Number(rTimes[qid]) || 0;
      const lHasDone = lDone.has(qid);
      const rHasDone = rDone.has(qid);
      const lsStat = ls.stats[qid];
      const rsStat = rs.stats[qid];

      let done = false;
      if (lt === 0 && rt === 0) {
        done = lHasDone || rHasDone;
      } else if (rt > lt) {
        done = rHasDone;
      } else if (lt > rt) {
        done = lHasDone;
      } else {
        done = lHasDone || rHasDone;
      }
      if (done) mergedCompleted.push(qid);

      if (lsStat || rsStat) {
        const lc = lsStat ? lsStat.correct : 0;
        const lw = lsStat ? lsStat.wrong : 0;
        const rc = rsStat ? rsStat.correct : 0;
        const rw = rsStat ? rsStat.wrong : 0;
        mergedStats[qid] = {
          correct: Math.max(lc, rc),
          wrong: Math.max(lw, rw),
        };
      }

      const maxT = Math.max(lt, rt);
      if (maxT > 0) mergedTimes[qid] = maxT;
    }

    const lBmT = Number(ls.bookmarkUpdatedAt) || 0;
    const rBmT = Number(rs.bookmarkUpdatedAt) || 0;
    const useRemoteBm = rBmT > lBmT || (rBmT === lBmT && !ls.studyBookmarkId && rs.studyBookmarkId);

    const lSesT = Number(ls.sessionUpdatedAt) || (ls.activeSession ? ls.activeSession.startedAt || 0 : 0);
    const rSesT = Number(rs.sessionUpdatedAt) || (rs.activeSession ? rs.activeSession.startedAt || 0 : 0);
    const useRemoteSes = rSesT > lSesT || (rSesT === lSesT && !ls.activeSession && rs.activeSession);

    return {
      completedIds: mergedCompleted,
      stats: mergedStats,
      itemUpdatedAt: mergedTimes,
      activeSession: useRemoteSes ? rs.activeSession : ls.activeSession,
      studyBookmarkId: useRemoteBm ? rs.studyBookmarkId : ls.studyBookmarkId,
      bookmarkUpdatedAt: Math.max(lBmT, rBmT),
      sessionUpdatedAt: Math.max(lSesT, rSesT),
      resetAt: Math.max(lReset, rReset),
      updatedAt: Math.max(lUpd, rUpd),
    };
  }

  function mergeKumarCloud(local, remote) {
    if (!local && !remote) return JSON.parse(JSON.stringify(state));
    if (!local) return remote;
    if (!remote) return local;

    const mergedSubjects = {};
    SUBJECT_ORDER.forEach((id) => {
      mergedSubjects[id] = mergeSubjectCloud(
        local.subjects && local.subjects[id],
        remote.subjects && remote.subjects[id],
        QUESTION_MAPS[id]
      );
    });

    const lUpd = Number(local.updatedAt) || 0;
    const rUpd = Number(remote.updatedAt) || 0;
    const prefSrc = rUpd >= lUpd ? remote : local;

    return {
      version: 2,
      currentSubject: SUBJECTS[prefSrc.currentSubject] ? prefSrc.currentSubject : (SUBJECT_ORDER[0] || "nutrition"),
      subjects: mergedSubjects,
      prefs: {
        lastMode: "instant",
        globalShowZh: Boolean(prefSrc.prefs && prefSrc.prefs.globalShowZh),
      },
      updatedAt: Math.max(lUpd, rUpd),
    };
  }

  function applyKumarCloud(merged) {
    if (!merged || typeof merged !== "object") return;
    const next = defaultState();
    SUBJECT_ORDER.forEach((id) => {
      const rawSubj = merged.subjects && merged.subjects[id];
      next.subjects[id] = sanitizeSubjectState(rawSubj, QUESTION_MAPS[id]);
    });
    next.currentSubject = SUBJECTS[merged.currentSubject] ? merged.currentSubject : getSubjectId();
    next.prefs = {
      lastMode: "instant",
      globalShowZh: Boolean(merged.prefs && merged.prefs.globalShowZh),
    };
    next.updatedAt = Number(merged.updatedAt) || 0;
    state = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
    if (currentView === "quiz") {
      if (getSubjState().activeSession) renderQuiz();
      else {
        switchView("home");
        renderHome();
      }
    } else if (currentView === "pool") {
      renderPool();
    } else if (currentView === "study") {
      renderStudy();
    } else {
      renderHome();
    }
  }

  function clearKumarLocal() {
    state = defaultState();
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    switchView("home");
    renderHome();
  }

  // ==================== SUBJECT ACCESSORS ====================
  function getSubjectId() {
    return SUBJECTS[state.currentSubject] ? state.currentSubject : (SUBJECT_ORDER[0] || "nutrition");
  }

  function getSubject() {
    return SUBJECTS[getSubjectId()] || { id: "nutrition", nameZh: "營養與保健", quizSize: 50, weeks: [], questions: [] };
  }

  function getQuizData() {
    return getSubject().questions || [];
  }

  function getQuizSize() {
    const qs = getQuizData();
    return Math.min(getSubject().quizSize || 50, qs.length);
  }

  function getQuestionMap() {
    return QUESTION_MAPS[getSubjectId()] || new Map();
  }

  function getSubjState(subjId) {
    const id = subjId || getSubjectId();
    if (!state.subjects[id]) {
      state.subjects[id] = defaultSubjectState();
    }
    return state.subjects[id];
  }

  function switchSubject(subjId) {
    if (!SUBJECTS[subjId] || subjId === getSubjectId()) return;
    state.currentSubject = subjId;
    saveState();
    initPoolWeekOptions();
    initStudyWeekOptions();
    if (currentView === "pool") {
      renderPool();
    } else if (currentView === "study") {
      renderStudy();
    } else {
      renderHome();
    }
  }

  // ==================== HELPERS ====================
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getCompletedSet(subjId) {
    return new Set(getSubjState(subjId).completedIds);
  }

  function getUnfinishedIds(subjId) {
    const sid = subjId || getSubjectId();
    const qs = (SUBJECTS[sid] && SUBJECTS[sid].questions) || [];
    const done = getCompletedSet(sid);
    return qs.filter((q) => !done.has(q.id)).map((q) => q.id);
  }

  function setQuestionCompleted(id, isCompleted, subjId) {
    const st = getSubjState(subjId);
    const set = new Set(st.completedIds);
    if (isCompleted) {
      set.add(id);
    } else {
      set.delete(id);
    }
    st.completedIds = Array.from(set);
    const now = Date.now();
    if (!st.itemUpdatedAt) st.itemUpdatedAt = {};
    st.itemUpdatedAt[id] = now;
    st.updatedAt = now;
  }

  function bumpStat(id, isCorrect, subjId) {
    const st = getSubjState(subjId);
    if (!st.stats[id]) {
      st.stats[id] = { correct: 0, wrong: 0 };
    }
    if (isCorrect) {
      st.stats[id].correct += 1;
    } else {
      st.stats[id].wrong += 1;
    }
    const now = Date.now();
    if (!st.itemUpdatedAt) st.itemUpdatedAt = {};
    st.itemUpdatedAt[id] = now;
    st.updatedAt = now;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.round(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return mins > 0 ? `${mins} 分 ${secs} 秒` : `${secs} 秒`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add("hidden");
    }, 2600);
  }

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.add("hidden");
      sec.classList.remove("active");
    });
    const target = document.getElementById(`view-${viewName}`);
    if (target) {
      target.classList.remove("hidden");
      target.classList.add("active");
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ==================== HOME VIEW ====================
  function renderHome() {
    const activeId = getSubjectId();
    const subj = getSubject();
    const subjState = getSubjState();
    const quizData = getQuizData();
    const quizSize = getQuizSize();

    // Update subject switcher tabs
    SUBJECT_ORDER.forEach((id) => {
      const btn = document.getElementById(`subj-btn-${id}`);
      const badge = document.getElementById(`subj-badge-${id}`);
      const sMeta = SUBJECTS[id];
      const sData = getSubjState(id);
      const isAct = id === activeId;
      if (btn) {
        btn.classList.toggle("active", isAct);
        btn.setAttribute("aria-selected", String(isAct));
      }
      if (badge && sMeta) {
        badge.textContent = `${sData.completedIds.length} / ${sMeta.totalQuestions}`;
        badge.className = `pill ${isAct ? "pill-teal" : "pill-neutral"}`;
      }
    });

    document.getElementById("home-subject-title").textContent = subj.nameZh;

    const total = quizData.length;
    const completedCount = subjState.completedIds.length;
    const unfinishedCount = total - completedCount;
    const masteryPct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    document.getElementById("home-mastery-pct").textContent = `${masteryPct}%`;
    document.getElementById("home-progress-fill").style.width = `${masteryPct}%`;
    document.getElementById("home-unfinished-count").textContent = String(unfinishedCount);
    document.getElementById("home-completed-count").textContent = String(completedCount);

    let totalCorrect = 0;
    let totalWrong = 0;
    Object.values(subjState.stats).forEach((s) => {
      totalCorrect += s.correct || 0;
      totalWrong += s.wrong || 0;
    });
    const totalAttempts = totalCorrect + totalWrong;
    if (totalAttempts > 0) {
      const acc = Math.round((totalCorrect / totalAttempts) * 100);
      document.getElementById("home-accuracy").textContent = `${acc}%`;
      document.getElementById("home-attempts-hint").textContent = `累計 ${totalAttempts} 題次（對 ${totalCorrect} / 錯 ${totalWrong}）`;
    } else {
      document.getElementById("home-accuracy").textContent = "—";
      document.getElementById("home-attempts-hint").textContent = "尚未作答";
    }

    // Draw preview
    const drawUnfinished = Math.min(quizSize, unfinishedCount);
    const drawBackfill = Math.max(0, quizSize - drawUnfinished);
    const previewEl = document.getElementById("draw-preview");
    if (total === 0) {
      previewEl.innerHTML = "尚未載入題庫資料。";
    } else if (drawBackfill === 0) {
      previewEl.innerHTML = `【${escapeHtml(subj.nameZh)}】本次將抽出 <strong>${quizSize} 題</strong>：全部來自 <strong>未完成區</strong>（剩 ${unfinishedCount} 題未完成）。`;
    } else if (unfinishedCount === 0) {
      previewEl.innerHTML = `【${escapeHtml(subj.nameZh)}】未完成區已全部清空！本次將從 <strong>已完成區隨機補抽 ${drawBackfill} 題</strong>複習（若答錯會退回未完成區）。`;
    } else {
      previewEl.innerHTML = `【${escapeHtml(subj.nameZh)}】未完成區目前剩 <strong>${unfinishedCount} 題</strong>（不足 ${quizSize} 題），本次將抽 <strong>${drawUnfinished} 題未完成</strong> + <strong>${drawBackfill} 題已完成區補抽</strong>（補抽題答錯將退回未完成區）。`;
    }

    // Resume banner
    const banner = document.getElementById("resume-banner");
    if (subjState.activeSession && subjState.activeSession.items.length > 0) {
      const s = subjState.activeSession;
      const answeredCount = Object.keys(s.answers).length;
      document.getElementById("resume-desc").textContent =
        `【${subj.nameZh}】即時刷題模式・已作答 ${answeredCount} / ${s.items.length} 題（目前停在第 ${s.currentIndex + 1} 題）`;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  // ==================== QUIZ START & RENDER ====================
  function startNewQuiz() {
    const subj = getSubject();
    const subjState = getSubjState();
    const quizData = getQuizData();
    const quizSize = getQuizSize();

    if (quizData.length === 0) {
      showToast("題庫尚未載入");
      return;
    }

    if (subjState.activeSession && Object.keys(subjState.activeSession.answers).length > 0) {
      const ok = window.confirm(`「${subj.nameZh}」還有一份尚未結束的測驗，開始新測驗將會覆蓋上次進度，確定要重新抽 50 題嗎？`);
      if (!ok) return;
    }

    const mode = "instant";
    state.prefs.lastMode = mode;

    const unfinishedIds = getUnfinishedIds();
    const fromUnfinished = shuffle(unfinishedIds).slice(0, quizSize);
    const needed = Math.max(0, quizSize - fromUnfinished.length);
    const fromCompleted = needed > 0 ? shuffle(subjState.completedIds).slice(0, needed) : [];

    const combined = [
      ...fromUnfinished.map((id) => ({ id, fromPool: "unfinished" })),
      ...fromCompleted.map((id) => ({ id, fromPool: "completed" })),
    ];

    const items = shuffle(combined).map((entry) => ({
      id: entry.id,
      fromPool: entry.fromPool,
      optionOrder: shuffle(DISPLAY_LETTERS),
    }));

    const now = Date.now();
    subjState.activeSession = {
      mode,
      items,
      answers: {},
      guesses: {},
      instantOutcomes: {},
      currentIndex: 0,
      startedAt: now,
    };
    subjState.sessionUpdatedAt = now;
    subjState.updatedAt = now;
    saveState();
    showCurrentQuestionZh = state.prefs.globalShowZh;
    switchView("quiz");
    renderQuiz();
  }

  function resumeQuiz() {
    const subjState = getSubjState();
    if (!subjState.activeSession) return;
    showCurrentQuestionZh = state.prefs.globalShowZh;
    switchView("quiz");
    renderQuiz();
  }

  function renderQuiz() {
    const subj = getSubject();
    const subjState = getSubjState();
    const session = subjState.activeSession;
    const qMap = getQuestionMap();

    if (!session) {
      switchView("home");
      renderHome();
      return;
    }

    const total = session.items.length;
    const idx = session.currentIndex;
    const item = session.items[idx];
    const q = qMap.get(item.id);
    if (!q) return;

    const isMock = session.mode === "mock";
    const answeredCount = Object.keys(session.answers).length;
    const unfinishedDrawCount = session.items.filter((x) => x.fromPool === "unfinished").length;
    const backfillDrawCount = total - unfinishedDrawCount;

    // Header
    document.getElementById("quiz-subject-badge").textContent = subj.nameZh;
    const badge = document.getElementById("quiz-mode-badge");
    badge.textContent = isMock ? "模擬考" : "即時刷題";
    badge.className = `pill ${isMock ? "pill-amber" : "pill-teal"}`;
    document.getElementById("quiz-counter").textContent = `${idx + 1} / ${total}`;
    document.getElementById("quiz-progress-fill").style.width = `${Math.round(((idx + 1) / total) * 100)}%`;

    const globalZhBtn = document.getElementById("btn-global-zh");
    globalZhBtn.textContent = state.prefs.globalShowZh ? "中譯：開" : "中譯：關";
    globalZhBtn.setAttribute("aria-pressed", String(state.prefs.globalShowZh));

    // Deck summary strip
    document.getElementById("quiz-deck-summary").innerHTML =
      `<span>${escapeHtml(subj.nameZh)}・未完成 ${unfinishedDrawCount} 題${backfillDrawCount > 0 ? ` + 補抽 ${backfillDrawCount} 題` : ""}</span>` +
      `<span>已作答 ${answeredCount} / ${total} 題</span>`;

    // Card meta
    document.getElementById("q-week-tag").textContent = `Week ${q.week}・${q.weekTitleZh}`;
    const srcTag = document.getElementById("q-source-tag");
    if (item.fromPool === "completed") {
      srcTag.textContent = "已完成區補抽";
      srcTag.className = "pill pill-amber";
    } else {
      srcTag.textContent = "未完成題";
      srcTag.className = "pill pill-teal";
    }

    // Question & Zh toggle
    const showZh = state.prefs.globalShowZh || showCurrentQuestionZh;
    const toggleQZhBtn = document.getElementById("btn-toggle-q-zh");
    toggleQZhBtn.textContent = showZh ? "隱藏中文翻譯" : "顯示中文翻譯";
    toggleQZhBtn.disabled = state.prefs.globalShowZh;

    document.getElementById("q-text-en").textContent = `${idx + 1}. ${q.question}`;
    const qZhEl = document.getElementById("q-text-zh");
    qZhEl.textContent = q.questionZh;
    qZhEl.classList.toggle("hidden", !showZh);

    // Options
    const chosenOriginal = session.answers[idx] || null;
    const isInstantLocked = !isMock && Boolean(chosenOriginal);
    const optionsEl = document.getElementById("options-list");
    optionsEl.innerHTML = "";

    item.optionOrder.forEach((origKey, optIdx) => {
      const displayLetter = DISPLAY_LETTERS[optIdx];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.disabled = isInstantLocked;

      if (isMock) {
        if (chosenOriginal === origKey) btn.classList.add("selected");
      } else if (isInstantLocked) {
        if (origKey === q.answer) {
          btn.classList.add("correct");
        } else if (chosenOriginal === origKey) {
          btn.classList.add("wrong");
        }
      }

      btn.innerHTML =
        `<span class="option-letter">${displayLetter}</span>` +
        `<span class="option-body">` +
        `<div class="option-en">${escapeHtml(q.options[origKey])}</div>` +
        `<div class="option-zh ${showZh ? "" : "hidden"}">${escapeHtml(q.optionsZh[origKey])}</div>` +
        `</span>`;

      btn.addEventListener("click", () => handleSelectOption(origKey));
      optionsEl.appendChild(btn);
    });

    // Guess toggle button
    const isGuessed = Boolean(session.guesses && session.guesses[idx]);
    const guessBtn = document.getElementById("btn-toggle-guess");
    const guessCheck = guessBtn.querySelector(".guess-check");
    const guessLabel = document.getElementById("guess-btn-label");
    guessBtn.classList.toggle("active", isGuessed);
    guessBtn.setAttribute("aria-pressed", String(isGuessed));
    if (guessCheck) guessCheck.textContent = isGuessed ? "☑" : "☐";
    guessLabel.textContent = isGuessed
      ? "已標註：這題是用猜的（猜對歸入未完成區與錯題）"
      : "這題是用猜的（猜對也歸未完成區與錯題）";

    // Instant feedback banner
    const fbEl = document.getElementById("instant-feedback");
    if (!isMock && isInstantLocked) {
      const rawCorrect = chosenOriginal === q.answer;
      const correctDisplayIdx = item.optionOrder.indexOf(q.answer);
      const correctDisplayLetter = DISPLAY_LETTERS[correctDisplayIdx];
      fbEl.classList.remove("hidden", "is-correct", "is-wrong", "is-guessed");
      if (rawCorrect && !isGuessed) {
        fbEl.classList.add("is-correct");
        document.getElementById("feedback-title").textContent = "答對了！已放入「已完成區」";
        document.getElementById("feedback-detail").textContent =
          `正解為 ${correctDisplayLetter}. ${q.options[q.answer]}`;
      } else if (rawCorrect && isGuessed) {
        fbEl.classList.add("is-guessed");
        const guessTitle = item.fromPool === "completed"
          ? "補抽題猜對！已退回「未完成區」並計入錯題"
          : "猜對了！但已標註為「用猜的」，歸入未完成區並計入錯題";
        document.getElementById("feedback-title").textContent = guessTitle;
        document.getElementById("feedback-detail").textContent =
          `正解為 ${correctDisplayLetter}. ${q.options[q.answer]}（下次抽題仍會出現）`;
      } else {
        fbEl.classList.add("is-wrong");
        const demoteText = item.fromPool === "completed"
          ? "補抽題答錯，已退回「未完成區」"
          : "答錯了，已保留在「未完成區」";
        document.getElementById("feedback-title").textContent = demoteText;
        document.getElementById("feedback-detail").textContent =
          `正確答案：${correctDisplayLetter}. ${q.options[q.answer]}（${q.optionsZh[q.answer]}）`;
      }
    } else {
      fbEl.classList.add("hidden");
    }

    // Footer buttons
    const prevBtn = document.getElementById("btn-prev-q");
    const nextBtn = document.getElementById("btn-next-q");
    const submitBtn = document.getElementById("btn-submit-exam");

    prevBtn.disabled = idx === 0;

    if (isMock) {
      nextBtn.textContent = idx === total - 1 ? "最後一題" : "下一題";
      nextBtn.disabled = idx === total - 1;
      nextBtn.classList.remove("hidden");
      submitBtn.classList.remove("hidden");
      submitBtn.textContent = `交卷批改 (${answeredCount}/${total})`;
    } else {
      submitBtn.classList.add("hidden");
      nextBtn.disabled = false;
      nextBtn.classList.remove("hidden");
      if (idx === total - 1) {
        nextBtn.textContent = answeredCount === total ? "完成並查看結算" : "前往未作答／結算";
      } else {
        nextBtn.textContent = "下一題";
      }
    }
  }

  function toggleCurrentGuess() {
    const subjState = getSubjState();
    const session = subjState.activeSession;
    if (!session) return;
    const idx = session.currentIndex;
    const item = session.items[idx];
    const q = getQuestionMap().get(item.id);
    if (!q) return;

    if (!session.guesses || typeof session.guesses !== "object") {
      session.guesses = {};
    }
    const prevGuessed = Boolean(session.guesses[idx]);
    const nextGuessed = !prevGuessed;
    if (nextGuessed) {
      session.guesses[idx] = true;
    } else {
      delete session.guesses[idx];
    }

    const chosenOrig = session.answers[idx];
    if (chosenOrig) {
      const rawCorrect = chosenOrig === q.answer;
      const prevOutcome = session.instantOutcomes && session.instantOutcomes[idx];
      const prevPassed = prevOutcome ? Boolean(prevOutcome.passed) : (rawCorrect && !prevGuessed);
      const nextPassed = rawCorrect && !nextGuessed;

      if (prevPassed !== nextPassed) {
        if (!subjState.stats[item.id]) {
          subjState.stats[item.id] = { correct: 0, wrong: 0 };
        }
        const st = subjState.stats[item.id];
        if (prevPassed && !nextPassed) {
          st.correct = Math.max(0, (st.correct || 0) - 1);
          st.wrong = (st.wrong || 0) + 1;
          setQuestionCompleted(item.id, false);
          showToast("已標註用猜的：移至未完成區並計入錯題");
        } else if (!prevPassed && nextPassed) {
          st.wrong = Math.max(0, (st.wrong || 0) - 1);
          st.correct = (st.correct || 0) + 1;
          setQuestionCompleted(item.id, true);
          showToast("已取消標註：移回已完成區");
        }
      }
      if (!session.instantOutcomes || typeof session.instantOutcomes !== "object") {
        session.instantOutcomes = {};
      }
      session.instantOutcomes[idx] = { rawCorrect, isGuessed: nextGuessed, passed: nextPassed };
    }

    subjState.sessionUpdatedAt = Date.now();
    subjState.updatedAt = subjState.sessionUpdatedAt;
    saveState();
    renderQuiz();
  }

  function handleSelectOption(origKey) {
    const subjState = getSubjState();
    const session = subjState.activeSession;
    if (!session) return;
    const idx = session.currentIndex;
    const item = session.items[idx];
    const q = getQuestionMap().get(item.id);
    if (!q) return;

    if (session.mode === "instant") {
      if (session.answers[idx]) return;
      session.answers[idx] = origKey;
      const rawCorrect = origKey === q.answer;
      const isGuessed = Boolean(session.guesses && session.guesses[idx]);
      const passed = rawCorrect && !isGuessed;
      setQuestionCompleted(item.id, passed);
      bumpStat(item.id, passed);
      if (!session.instantOutcomes || typeof session.instantOutcomes !== "object") {
        session.instantOutcomes = {};
      }
      session.instantOutcomes[idx] = { rawCorrect, isGuessed, passed };
      subjState.sessionUpdatedAt = Date.now();
      subjState.updatedAt = subjState.sessionUpdatedAt;
      saveState();
      renderQuiz();
    } else {
      session.answers[idx] = origKey;
      subjState.sessionUpdatedAt = Date.now();
      subjState.updatedAt = subjState.sessionUpdatedAt;
      saveState();
      renderQuiz();
    }
  }

  function goToQuestion(newIdx) {
    const subjState = getSubjState();
    const session = subjState.activeSession;
    if (!session) return;
    if (newIdx < 0 || newIdx >= session.items.length) return;
    session.currentIndex = newIdx;
    subjState.sessionUpdatedAt = Date.now();
    subjState.updatedAt = subjState.sessionUpdatedAt;
    showCurrentQuestionZh = false;
    saveState();
    renderQuiz();
  }

  function handleNextClick() {
    const session = getSubjState().activeSession;
    if (!session) return;
    const total = session.items.length;
    if (session.currentIndex < total - 1) {
      goToQuestion(session.currentIndex + 1);
      return;
    }

    if (session.mode === "instant") {
      const answeredCount = Object.keys(session.answers).length;
      if (answeredCount < total) {
        const firstEmpty = session.items.findIndex((_, i) => !session.answers[i]);
        const ok = window.confirm(
          `尚有 ${total - answeredCount} 題未作答。要跳到第 ${firstEmpty + 1} 題繼續寫，還是直接結算？（按「取消」跳去未作答題，按「確定」直接結算）`
        );
        if (!ok && firstEmpty >= 0) {
          goToQuestion(firstEmpty);
          return;
        }
      }
      finalizeInstantSession();
    }
  }

  function finalizeInstantSession() {
    const subjState = getSubjState();
    const session = subjState.activeSession;
    const qMap = getQuestionMap();
    if (!session) return;

    const results = session.items.map((item, idx) => {
      const q = qMap.get(item.id);
      const chosenOrig = session.answers[idx] || null;
      const rawCorrect = chosenOrig === q.answer;
      const isGuessed = Boolean(session.guesses && session.guesses[idx]);
      const isCorrect = rawCorrect && !isGuessed;
      if (!chosenOrig) {
        setQuestionCompleted(item.id, false);
        bumpStat(item.id, false);
      }
      return { index: idx, item, question: q, chosenOrig, rawCorrect, isGuessed, isCorrect };
    });

    buildAndShowResult(session, results);
  }

  function submitMockExam() {
    const subjState = getSubjState();
    const session = subjState.activeSession;
    const qMap = getQuestionMap();
    if (!session) return;
    const total = session.items.length;
    const answeredCount = Object.keys(session.answers).length;
    const unanswered = total - answeredCount;
    if (unanswered > 0) {
      const ok = window.confirm(`尚有 ${unanswered} 題未作答，未作答題目將視為答錯並放入未完成區，確定現在交卷嗎？`);
      if (!ok) return;
    }

    const results = session.items.map((item, idx) => {
      const q = qMap.get(item.id);
      const chosenOrig = session.answers[idx] || null;
      const isCorrect = chosenOrig === q.answer;
      setQuestionCompleted(item.id, isCorrect);
      bumpStat(item.id, isCorrect);
      return { index: idx, item, question: q, chosenOrig, isCorrect };
    });

    buildAndShowResult(session, results);
  }

  function buildAndShowResult(session, results) {
    const subj = getSubject();
    const subjState = getSubjState();
    const durationMs = Date.now() - (session.startedAt || Date.now());
    const correctCount = results.filter((r) => r.isCorrect).length;
    const wrongCount = results.length - correctCount;
    const guessedCorrectCount = results.filter((r) => r.rawCorrect && r.isGuessed).length;
    const demotedCount = results.filter((r) => !r.isCorrect && r.item.fromPool === "completed").length;
    const promotedCount = results.filter((r) => r.isCorrect && r.item.fromPool === "unfinished").length;

    lastResult = {
      subjectId: subj.id,
      subjectNameZh: subj.nameZh,
      totalInSubject: subj.totalQuestions,
      mode: session.mode,
      durationMs,
      total: results.length,
      correctCount,
      wrongCount,
      guessedCorrectCount,
      demotedCount,
      promotedCount,
      results,
    };

    subjState.activeSession = null;
    subjState.sessionUpdatedAt = Date.now();
    subjState.updatedAt = subjState.sessionUpdatedAt;
    saveState();
    reviewFilter = "all";
    reviewShowAllZh = state.prefs.globalShowZh;
    switchView("result");
    renderResult();
  }

  // ==================== RESULT VIEW ====================
  function renderResult() {
    if (!lastResult) {
      switchView("home");
      renderHome();
      return;
    }

    const r = lastResult;
    const subjState = getSubjState(r.subjectId);
    const pct = r.total > 0 ? Math.round((r.correctCount / r.total) * 100) : 0;
    document.getElementById("res-subject-badge").textContent = r.subjectNameZh;
    document.getElementById("res-score-num").textContent = String(r.correctCount);
    document.querySelector(".score-den").textContent = `/ ${r.total}`;
    document.getElementById("res-pct").textContent = `正確率 ${pct}%`;
    document.getElementById("res-summary-text").textContent =
      `模式：${r.mode === "mock" ? "模擬考" : "即時刷題"}・作答時間 ${formatDuration(r.durationMs)}・本科總進度 ${subjState.completedIds.length} / ${r.totalInSubject} 題`;

    const badges = [];
    badges.push(`<span class="pill pill-success">答對（已完成區）：${r.correctCount} 題</span>`);
    badges.push(`<span class="pill pill-danger">答錯／未答（未完成區）：${r.wrongCount} 題</span>`);
    if (r.guessedCorrectCount > 0) {
      badges.push(`<span class="pill pill-amber">猜對歸未完成與錯題：${r.guessedCorrectCount} 題</span>`);
    }
    if (r.promotedCount > 0) {
      badges.push(`<span class="pill pill-teal">本次新完成：+${r.promotedCount} 題</span>`);
    }
    if (r.demotedCount > 0) {
      badges.push(`<span class="pill pill-amber">補抽答錯退回：${r.demotedCount} 題</span>`);
    }
    document.getElementById("res-badges").innerHTML = badges.join("");

    document.querySelectorAll(".seg-btn").forEach((btn) => {
      const f = btn.dataset.filter;
      btn.classList.toggle("active", f === reviewFilter);
      if (f === "all") btn.textContent = `全部 (${r.total})`;
      if (f === "wrong") btn.textContent = `只看錯題 (${r.wrongCount})`;
      if (f === "correct") btn.textContent = `只看答對 (${r.correctCount})`;
    });
    document.getElementById("btn-review-zh-all").textContent = reviewShowAllZh ? "收合全部中譯" : "展開全部中譯";

    const filtered = r.results.filter((entry) => {
      if (reviewFilter === "wrong") return !entry.isCorrect;
      if (reviewFilter === "correct") return entry.isCorrect;
      return true;
    });

    const listEl = document.getElementById("review-list");
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state">這個篩選條件下沒有題目。</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((entry) => {
        const q = entry.question;
        const { item, chosenOrig, rawCorrect, isGuessed, isCorrect, index } = entry;
        const isGuessedRight = Boolean(rawCorrect && isGuessed);
        const poolMsg = isCorrect
          ? "已放入已完成區"
          : isGuessedRight
          ? item.fromPool === "completed"
            ? "補抽猜對・退回未完成區"
            : "用猜的・歸入未完成區"
          : item.fromPool === "completed"
          ? "補抽答錯・已退回未完成區"
          : "留在未完成區";

        const statusLabel = isCorrect
          ? "答對"
          : isGuessedRight
          ? "猜對（算錯題）"
          : chosenOrig
          ? "答錯"
          : "未作答";
        const statusCls = isCorrect ? "pill-success" : isGuessedRight ? "pill-amber" : "pill-danger";

        const optsHtml = item.optionOrder
          .map((origKey, oIdx) => {
            const letter = DISPLAY_LETTERS[oIdx];
            const isAns = origKey === q.answer;
            const isUserWrong = !isCorrect && !isGuessedRight && chosenOrig === origKey;
            const cls = isAns ? "is-ans" : isUserWrong ? "is-user-wrong" : "";
            const marker = isAns
              ? isGuessedRight
                ? " ✓ 正解（你用猜的選中）"
                : " ✓ 正解"
              : isUserWrong
              ? " ✗ 你的選擇"
              : "";
            return (
              `<div class="review-opt ${cls}">` +
              `<div><strong>${letter}.</strong> ${escapeHtml(q.options[origKey])}${marker}</div>` +
              `<div class="option-zh ${reviewShowAllZh ? "" : "hidden"}">${escapeHtml(q.optionsZh[origKey])}</div>` +
              `</div>`
            );
          })
          .join("");

        return (
          `<article class="review-item ${isCorrect ? "is-correct" : "is-wrong"}">` +
          `<div class="review-head">` +
          `<span class="pill ${statusCls}">#${index + 1} ${statusLabel}</span>` +
          `<span class="pill pill-neutral">Week ${q.week}・Q${q.num}</span>` +
          `<span class="pill ${isCorrect ? "pill-teal" : "pill-amber"}">${poolMsg}</span>` +
          `</div>` +
          `<p class="review-q-en">${escapeHtml(q.question)}</p>` +
          `<p class="review-q-zh ${reviewShowAllZh ? "" : "hidden"}">${escapeHtml(q.questionZh)}</p>` +
          `<div class="review-opts">${optsHtml}</div>` +
          `</article>`
        );
      })
      .join("");
  }

  // ==================== NAVIGATOR MODAL ====================
  function openNavModal() {
    const session = getSubjState().activeSession;
    const qMap = getQuestionMap();
    if (!session) return;
    const isMock = session.mode === "mock";
    const total = session.items.length;
    const answeredCount = Object.keys(session.answers).length;

    document.getElementById("nav-modal-sub").textContent = `已作答 ${answeredCount} / ${total} 題，點擊題號快速跳轉`;

    const gridEl = document.getElementById("nav-grid");
    gridEl.innerHTML = "";
    session.items.forEach((item, i) => {
      const q = qMap.get(item.id);
      const ans = session.answers[i];
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "nav-cell";
      cell.textContent = String(i + 1);
      if (i === session.currentIndex) cell.classList.add("is-current");
      if (ans) {
        if (isMock) {
          cell.classList.add("is-answered");
        } else {
          const passed = ans === q.answer && !(session.guesses && session.guesses[i]);
          cell.classList.add(passed ? "is-correct" : "is-wrong");
        }
      }
      cell.addEventListener("click", () => {
        closeNavModal();
        goToQuestion(i);
      });
      gridEl.appendChild(cell);
    });

    const modalSubmitBtn = document.getElementById("btn-modal-submit");
    modalSubmitBtn.classList.toggle("hidden", !isMock);
    document.getElementById("nav-modal").classList.remove("hidden");
  }

  function closeNavModal() {
    document.getElementById("nav-modal").classList.add("hidden");
  }

  // ==================== POOL MANAGER VIEW ====================
  function initPoolWeekOptions() {
    const subj = getSubject();
    const sel = document.getElementById("pool-week-filter");
    sel.innerHTML = `<option value="all">全部週次 (共 ${subj.totalQuestions || 0} 題)</option>`;
    (subj.weeks || []).forEach((w) => {
      const opt = document.createElement("option");
      opt.value = String(w.week);
      opt.textContent = `Week ${w.week}・${w.titleZh} (${w.count} 題)`;
      sel.appendChild(opt);
    });
  }

  function openPool(tabName) {
    if (tabName === "completed" || tabName === "unfinished") {
      poolTab = tabName;
    }
    initPoolWeekOptions();
    switchView("pool");
    renderPool();
  }

  function renderPool() {
    const activeId = getSubjectId();
    const subjState = getSubjState();
    const quizData = getQuizData();
    const doneSet = getCompletedSet();
    const unfinishedTotal = quizData.length - doneSet.size;
    const completedTotal = doneSet.size;

    SUBJECT_ORDER.forEach((id) => {
      const btn = document.getElementById(`pool-subj-${id}`);
      if (btn) btn.classList.toggle("active", id === activeId);
    });

    document.getElementById("tab-unfinished-count").textContent = String(unfinishedTotal);
    document.getElementById("tab-completed-count").textContent = String(completedTotal);
    document.getElementById("tab-unfinished").classList.toggle("active", poolTab === "unfinished");
    document.getElementById("tab-completed").classList.toggle("active", poolTab === "completed");

    const keyword = document.getElementById("pool-search").value.trim().toLowerCase();
    const weekFilter = document.getElementById("pool-week-filter").value;
    const sortBy = document.getElementById("pool-sort").value;

    let items = quizData.filter((q) => (poolTab === "completed" ? doneSet.has(q.id) : !doneSet.has(q.id)));

    if (weekFilter !== "all") {
      const targetWeek = Number(weekFilter);
      items = items.filter((q) => q.week === targetWeek);
    }

    if (keyword) {
      items = items.filter((q) => {
        const hay = [
          q.id,
          `week ${q.week}`,
          q.weekTitleEn,
          q.weekTitleZh,
          q.question,
          q.questionZh,
          ...Object.values(q.options),
          ...Object.values(q.optionsZh),
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(keyword);
      });
    }

    if (sortBy === "wrong_desc") {
      items.sort((a, b) => {
        const wa = (subjState.stats[a.id] && subjState.stats[a.id].wrong) || 0;
        const wb = (subjState.stats[b.id] && subjState.stats[b.id].wrong) || 0;
        if (wb !== wa) return wb - wa;
        return a.week - b.week || a.num - b.num;
      });
    } else {
      items.sort((a, b) => a.week - b.week || a.num - b.num);
    }

    const listEl = document.getElementById("pool-list");
    if (items.length === 0) {
      listEl.innerHTML = `<div class="card empty-state">${
        poolTab === "completed" ? "已完成區目前沒有符合條件的題目。" : "未完成區目前沒有符合條件的題目！"
      }</div>`;
      return;
    }

    listEl.innerHTML = "";
    items.forEach((q) => {
      const st = subjState.stats[q.id] || { correct: 0, wrong: 0 };
      const card = document.createElement("article");
      card.className = "pool-item";

      const isDone = poolTab === "completed";
      card.innerHTML =
        `<div class="pool-item-top">` +
        `<div class="pool-item-meta">` +
        `<span class="pill pill-neutral">Week ${q.week}・Q${q.num}</span>` +
        `<span class="pill pill-success">對 ${st.correct}</span>` +
        `<span class="pill ${st.wrong > 0 ? "pill-danger" : "pill-neutral"}">錯 ${st.wrong}</span>` +
        `</div>` +
        `<button class="btn btn-outline btn-xs js-move-btn" type="button">${
          isDone ? "移回未完成區" : "標記已完成"
        }</button>` +
        `</div>` +
        `<p class="pool-item-q">${escapeHtml(q.question)}</p>` +
        `<div class="pool-item-detail hidden">` +
        `<div class="q-text-zh">${escapeHtml(q.questionZh)}</div>` +
        `<div style="margin-top:8px;"><strong>正解 (${q.answer})：</strong>${escapeHtml(q.options[q.answer])}</div>` +
        `<div class="option-zh">${escapeHtml(q.optionsZh[q.answer])}</div>` +
        `</div>` +
        `<div class="pool-item-actions">` +
        `<button class="btn btn-ghost btn-xs js-detail-btn" type="button">查看中文與正解</button>` +
        `</div>`;

      const detailEl = card.querySelector(".pool-item-detail");
      const detailBtn = card.querySelector(".js-detail-btn");
      detailBtn.addEventListener("click", () => {
        const hidden = detailEl.classList.toggle("hidden");
        detailBtn.textContent = hidden ? "查看中文與正解" : "收合中文與正解";
      });

      card.querySelector(".js-move-btn").addEventListener("click", () => {
        setQuestionCompleted(q.id, !isDone);
        saveState();
        showToast(isDone ? "已移回未完成區" : "已標記為已完成");
        renderPool();
      });

      listEl.appendChild(card);
    });
  }

  // ==================== STUDY / REVIEW VIEW ====================
  function initStudyWeekOptions() {
    const subj = getSubject();
    const sel = document.getElementById("study-week-filter");
    if (!sel) return;
    sel.innerHTML = `<option value="all">全部週次 (共 ${subj.totalQuestions || 0} 題)</option>`;
    (subj.weeks || []).forEach((w) => {
      const opt = document.createElement("option");
      opt.value = String(w.week);
      opt.textContent = `Week ${w.week}・${w.titleZh} (${w.count} 題)`;
      sel.appendChild(opt);
    });
  }

  function openStudy() {
    initStudyWeekOptions();
    switchView("study");
    renderStudy();
    updateStudyTopBtn();
  }

  function updateStudyTopBtn() {
    const btn = document.getElementById("btn-study-top");
    if (!btn) return;
    const show = currentView === "study" && window.scrollY > 360;
    btn.classList.toggle("hidden", !show);
  }

  function setStudyBookmark(qid) {
    const subjState = getSubjState();
    const qMap = getQuestionMap();
    const nextId = qid && qMap.has(qid) ? qid : null;
    subjState.studyBookmarkId = nextId;
    subjState.bookmarkUpdatedAt = Date.now();
    subjState.updatedAt = subjState.bookmarkUpdatedAt;
    saveState();
    if (nextId) {
      const q = qMap.get(nextId);
      showToast(`已將 Week ${q.week}・Q${q.num} 設為書籤`);
    } else {
      showToast("已清除書籤");
    }
    renderStudy();
  }

  function jumpToStudyBookmark() {
    const bookmarkId = getSubjState().studyBookmarkId;
    if (!bookmarkId) return;
    const listEl = document.getElementById("study-list");
    let target = listEl ? listEl.querySelector(`[data-qid="${bookmarkId}"]`) : null;
    if (!target) {
      document.getElementById("study-search").value = "";
      document.getElementById("study-week-filter").value = "all";
      document.getElementById("study-scope-filter").value = "all";
      renderStudy();
      target = listEl ? listEl.querySelector(`[data-qid="${bookmarkId}"]`) : null;
    }
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.remove("bookmark-flash");
    void target.offsetWidth;
    target.classList.add("bookmark-flash");
  }

  function renderStudy() {
    const activeId = getSubjectId();
    const subj = getSubject();
    const subjState = getSubjState();
    const quizData = getQuizData();
    const doneSet = getCompletedSet();

    SUBJECT_ORDER.forEach((id) => {
      const btn = document.getElementById(`study-subj-${id}`);
      if (btn) btn.classList.toggle("active", id === activeId);
    });

    const qMap = getQuestionMap();
    const bookmarkBar = document.getElementById("study-bookmark-bar");
    const bookmarkQ = subjState.studyBookmarkId ? qMap.get(subjState.studyBookmarkId) : null;
    if (bookmarkBar) {
      if (bookmarkQ) {
        document.getElementById("study-bookmark-title").textContent =
          `Week ${bookmarkQ.week}・Q${bookmarkQ.num}（${bookmarkQ.weekTitleZh}）`;
        document.getElementById("study-bookmark-preview").textContent = bookmarkQ.question;
        bookmarkBar.classList.remove("hidden");
      } else {
        bookmarkBar.classList.add("hidden");
      }
    }

    const showAnsBtn = document.getElementById("btn-study-show-ans");
    showAnsBtn.textContent = studyShowAns ? "顯示正解：開" : "顯示正解：關";
    showAnsBtn.classList.toggle("active", studyShowAns);
    showAnsBtn.setAttribute("aria-pressed", String(studyShowAns));

    const onlyAnsBtn = document.getElementById("btn-study-only-ans");
    onlyAnsBtn.textContent = studyOnlyAns ? "只看正解：開" : "只看正解：關";
    onlyAnsBtn.classList.toggle("active", studyOnlyAns);
    onlyAnsBtn.setAttribute("aria-pressed", String(studyOnlyAns));

    const showZhBtn = document.getElementById("btn-study-show-zh");
    showZhBtn.textContent = studyShowZh ? "中文翻譯：開" : "中文翻譯：關";
    showZhBtn.classList.toggle("active", studyShowZh);
    showZhBtn.setAttribute("aria-pressed", String(studyShowZh));

    const keyword = document.getElementById("study-search").value.trim().toLowerCase();
    const weekFilter = document.getElementById("study-week-filter").value;
    const scopeFilter = document.getElementById("study-scope-filter").value;

    let items = quizData.slice();
    if (weekFilter !== "all") {
      const targetWeek = Number(weekFilter);
      items = items.filter((q) => q.week === targetWeek);
    }

    if (scopeFilter === "unfinished") {
      items = items.filter((q) => !doneSet.has(q.id));
    } else if (scopeFilter === "wrong") {
      items = items.filter((q) => ((subjState.stats[q.id] && subjState.stats[q.id].wrong) || 0) > 0);
    }

    if (keyword) {
      items = items.filter((q) => {
        const hay = [
          q.id,
          `week ${q.week}`,
          `q${q.num}`,
          q.weekTitleEn,
          q.weekTitleZh,
          q.question,
          q.questionZh,
          ...Object.values(q.options),
          ...Object.values(q.optionsZh),
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(keyword);
      });
    }

    items.sort((a, b) => a.week - b.week || a.num - b.num);

    const weekLabel = weekFilter === "all" ? "全部週次" : `Week ${weekFilter}`;
    document.getElementById("study-count-info").textContent =
      `目前顯示：【${subj.nameZh}・${weekLabel}】共 ${items.length} 題（純複習瀏覽不會改動已完成／未完成區進度）`;

    const listEl = document.getElementById("study-list");
    if (items.length === 0) {
      listEl.innerHTML = `<div class="card empty-state">沒有符合篩選條件的題目。</div>`;
      return;
    }

    listEl.innerHTML = "";
    items.forEach((q) => {
      const isDone = doneSet.has(q.id);
      const st = subjState.stats[q.id] || { correct: 0, wrong: 0 };
      const isRevealed = studyShowAns || studyRevealedIds.has(q.id);
      const isBookmarked = subjState.studyBookmarkId === q.id;

      const card = document.createElement("article");
      card.className = `study-item${isBookmarked ? " is-bookmarked" : ""}`;
      card.dataset.qid = q.id;

      let bodyHtml = "";
      if (studyOnlyAns) {
        if (isRevealed) {
          bodyHtml =
            `<div class="study-answer-box">` +
            `<div><strong>正解 (${q.answer})：</strong>${escapeHtml(q.options[q.answer])}</div>` +
            `<div class="option-zh ${studyShowZh ? "" : "hidden"}">${escapeHtml(q.optionsZh[q.answer])}</div>` +
            `</div>`;
        }
      } else {
        const optsHtml = DISPLAY_LETTERS.map((letter) => {
          const isAns = isRevealed && letter === q.answer;
          return (
            `<div class="study-opt ${isAns ? "is-answer" : ""}">` +
            `<div><strong>${letter}.</strong> ${escapeHtml(q.options[letter])}${isAns ? " ✓ 正解" : ""}</div>` +
            `<div class="option-zh ${studyShowZh ? "" : "hidden"}">${escapeHtml(q.optionsZh[letter])}</div>` +
            `</div>`
          );
        }).join("");
        bodyHtml = `<div class="study-opts">${optsHtml}</div>`;
      }

      const toggleAnsHtml = !studyShowAns
        ? `<div class="study-item-actions"><button class="btn btn-outline btn-xs js-study-reveal" type="button">${
            isRevealed ? "隱藏正解" : "顯示正解"
          }</button></div>`
        : "";

      card.innerHTML =
        `<div class="study-item-head">` +
        `<div class="study-item-meta">` +
        `<span class="pill pill-neutral">Week ${q.week}・Q${q.num}</span>` +
        `<span class="pill ${isDone ? "pill-success" : "pill-amber"}">${isDone ? "已完成" : "未完成"}</span>` +
        (st.wrong > 0 ? `<span class="pill pill-danger">曾錯 ${st.wrong} 次</span>` : "") +
        `</div>` +
        `<div class="study-item-head-right">` +
        `<span class="section-sub">${escapeHtml(q.weekTitleZh)}</span>` +
        `<button class="btn btn-outline btn-xs study-bookmark-btn js-study-bookmark${isBookmarked ? " active" : ""}" type="button" aria-pressed="${isBookmarked}">${
          isBookmarked ? "🔖 上次讀到這裡" : "🔖 設為書籤"
        }</button>` +
        `</div>` +
        `</div>` +
        `<p class="review-q-en">${escapeHtml(q.question)}</p>` +
        `<p class="review-q-zh ${studyShowZh ? "" : "hidden"}">${escapeHtml(q.questionZh)}</p>` +
        bodyHtml +
        toggleAnsHtml;

      const bookmarkBtn = card.querySelector(".js-study-bookmark");
      if (bookmarkBtn) {
        bookmarkBtn.addEventListener("click", () => {
          setStudyBookmark(isBookmarked ? null : q.id);
        });
      }

      const revealBtn = card.querySelector(".js-study-reveal");
      if (revealBtn) {
        revealBtn.addEventListener("click", () => {
          if (studyRevealedIds.has(q.id)) {
            studyRevealedIds.delete(q.id);
          } else {
            studyRevealedIds.add(q.id);
          }
          renderStudy();
        });
      }

      listEl.appendChild(card);
    });
  }

  // ==================== BACKUP & RESET ====================
  function exportProgress() {
    const subjectsExport = {};
    SUBJECT_ORDER.forEach((id) => {
      const s = getSubjState(id);
      subjectsExport[id] = {
        completedIds: s.completedIds,
        stats: s.stats,
        studyBookmarkId: s.studyBookmarkId || null,
      };
    });
    const payload = {
      version: 2,
      app: "nchu-multi-quiz",
      exportedAt: new Date().toISOString(),
      currentSubject: getSubjectId(),
      subjects: subjectsExport,
      prefs: state.prefs,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    a.href = url;
    a.download = `nchu-quiz-progress-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("已匯出兩科進度 JSON 備份");
  }

  function importProgressFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || typeof parsed !== "object") throw new Error("Invalid format");

        if (parsed.version === 2 && parsed.subjects && typeof parsed.subjects === "object") {
          let totalDone = 0;
          SUBJECT_ORDER.forEach((id) => {
            if (parsed.subjects[id]) {
              state.subjects[id] = sanitizeSubjectState(parsed.subjects[id], QUESTION_MAPS[id]);
              state.subjects[id].activeSession = null;
            }
            totalDone += getSubjState(id).completedIds.length;
          });
          if (parsed.currentSubject && SUBJECTS[parsed.currentSubject]) {
            state.currentSubject = parsed.currentSubject;
          }
          if (parsed.prefs && typeof parsed.prefs === "object") {
            state.prefs.lastMode = parsed.prefs.lastMode === "mock" ? "mock" : "instant";
            state.prefs.globalShowZh = Boolean(parsed.prefs.globalShowZh);
          }
          saveState();
          initPoolWeekOptions();
          initStudyWeekOptions();
          renderHome();
          showToast(`匯入成功：兩科合計已還原 ${totalDone} 題已完成紀錄`);
          return;
        }

        // Legacy v1 single-subject backup (nutrition)
        if (Array.isArray(parsed.completedIds) && QUESTION_MAPS.nutrition) {
          state.subjects.nutrition = sanitizeSubjectState(parsed, QUESTION_MAPS.nutrition);
          state.subjects.nutrition.activeSession = null;
          saveState();
          initPoolWeekOptions();
          initStudyWeekOptions();
          renderHome();
          showToast(`匯入成功：營養與保健已還原 ${state.subjects.nutrition.completedIds.length} 題`);
          return;
        }

        throw new Error("Unsupported format");
      } catch {
        showToast("匯入失敗：檔案格式不正確");
      }
    };
    reader.readAsText(file, "utf-8");
  }

  function resetCurrentSubjectProgress() {
    const subj = getSubject();
    const ok = window.confirm(
      `確定要重置「${subj.nameZh}」的全部進度嗎？這會把本科全部 ${subj.totalQuestions} 題移回「未完成區」，並清除本科對錯紀錄與進行中測驗（另一科不受影響）。`
    );
    if (!ok) return;
    const now = Date.now();
    state.subjects[subj.id] = {
      ...defaultSubjectState(),
      resetAt: now,
      updatedAt: now,
    };
    saveState();
    showToast(`已重置「${subj.nameZh}」進度`);
    if (currentView === "pool") {
      renderPool();
    } else {
      switchView("home");
      renderHome();
    }
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Subject switching on Home
    SUBJECT_ORDER.forEach((id) => {
      const btn = document.getElementById(`subj-btn-${id}`);
      if (btn) {
        btn.addEventListener("click", () => switchSubject(id));
      }
      const pBtn = document.getElementById(`pool-subj-${id}`);
      if (pBtn) {
        pBtn.addEventListener("click", () => switchSubject(id));
      }
      const sBtn = document.getElementById(`study-subj-${id}`);
      if (sBtn) {
        sBtn.addEventListener("click", () => switchSubject(id));
      }
    });

    // Home
    document.getElementById("btn-start-quiz").addEventListener("click", startNewQuiz);
    document.getElementById("btn-resume-quiz").addEventListener("click", resumeQuiz);
    document.getElementById("btn-discard-session").addEventListener("click", () => {
      const subj = getSubject();
      if (!window.confirm(`確定要放棄「${subj.nameZh}」上次未完成的測驗嗎？（即時刷題中已答完的題目分區紀錄仍會保留）`)) return;
      const curSubjState = getSubjState();
      curSubjState.activeSession = null;
      curSubjState.sessionUpdatedAt = Date.now();
      curSubjState.updatedAt = curSubjState.sessionUpdatedAt;
      saveState();
      renderHome();
      showToast("已清除未完成測驗草稿");
    });

    document.getElementById("btn-open-study").addEventListener("click", openStudy);
    document.getElementById("btn-open-study-cta").addEventListener("click", openStudy);
    document.getElementById("btn-open-pool").addEventListener("click", () => openPool("unfinished"));
    document.getElementById("stat-unfinished-btn").addEventListener("click", () => openPool("unfinished"));
    document.getElementById("stat-completed-btn").addEventListener("click", () => openPool("completed"));

    document.getElementById("btn-export-json").addEventListener("click", exportProgress);
    document.getElementById("btn-import-json").addEventListener("click", () => {
      const inp = document.getElementById("input-import-file");
      inp.value = "";
      inp.click();
    });
    document.getElementById("input-import-file").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      importProgressFile(file);
    });
    document.getElementById("btn-reset-all-home").addEventListener("click", resetCurrentSubjectProgress);

    // Quiz
    document.getElementById("btn-quiz-back").addEventListener("click", () => {
      saveState();
      switchView("home");
      renderHome();
    });
    document.getElementById("btn-global-zh").addEventListener("click", () => {
      state.prefs.globalShowZh = !state.prefs.globalShowZh;
      saveState();
      renderQuiz();
    });
    document.getElementById("btn-toggle-q-zh").addEventListener("click", () => {
      if (state.prefs.globalShowZh) return;
      showCurrentQuestionZh = !showCurrentQuestionZh;
      renderQuiz();
    });
    document.getElementById("btn-toggle-guess").addEventListener("click", toggleCurrentGuess);
    document.getElementById("btn-prev-q").addEventListener("click", () => {
      const s = getSubjState().activeSession;
      if (s) goToQuestion(s.currentIndex - 1);
    });
    document.getElementById("btn-next-q").addEventListener("click", handleNextClick);
    document.getElementById("btn-submit-exam").addEventListener("click", submitMockExam);
    document.getElementById("btn-open-grid").addEventListener("click", openNavModal);
    document.getElementById("btn-footer-grid").addEventListener("click", openNavModal);

    // Modal
    document.getElementById("nav-modal-backdrop").addEventListener("click", closeNavModal);
    document.getElementById("btn-close-grid").addEventListener("click", closeNavModal);
    document.getElementById("btn-modal-submit").addEventListener("click", () => {
      closeNavModal();
      submitMockExam();
    });

    // Result
    document.getElementById("btn-result-home").addEventListener("click", () => {
      switchView("home");
      renderHome();
    });
    document.getElementById("btn-res-to-home").addEventListener("click", () => {
      switchView("home");
      renderHome();
    });
    document.getElementById("btn-result-pool").addEventListener("click", () => openPool("unfinished"));
    document.getElementById("btn-retry-50").addEventListener("click", () => {
      if (lastResult && SUBJECTS[lastResult.subjectId]) {
        state.currentSubject = lastResult.subjectId;
      }
      startNewQuiz();
    });
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        reviewFilter = btn.dataset.filter;
        renderResult();
      });
    });
    document.getElementById("btn-review-zh-all").addEventListener("click", () => {
      reviewShowAllZh = !reviewShowAllZh;
      renderResult();
    });

    // Pool
    document.getElementById("btn-pool-home").addEventListener("click", () => {
      switchView("home");
      renderHome();
    });
    document.getElementById("btn-pool-reset").addEventListener("click", resetCurrentSubjectProgress);
    document.getElementById("tab-unfinished").addEventListener("click", () => {
      poolTab = "unfinished";
      renderPool();
    });
    document.getElementById("tab-completed").addEventListener("click", () => {
      poolTab = "completed";
      renderPool();
    });
    document.getElementById("pool-search").addEventListener("input", renderPool);
    document.getElementById("pool-week-filter").addEventListener("change", renderPool);
    document.getElementById("pool-sort").addEventListener("change", renderPool);

    // Study
    document.getElementById("btn-study-home").addEventListener("click", () => {
      switchView("home");
      renderHome();
    });
    document.getElementById("btn-study-start-quiz").addEventListener("click", startNewQuiz);
    document.getElementById("btn-study-jump-bookmark").addEventListener("click", jumpToStudyBookmark);
    document.getElementById("btn-study-clear-bookmark").addEventListener("click", () => setStudyBookmark(null));
    document.getElementById("study-search").addEventListener("input", renderStudy);
    document.getElementById("study-week-filter").addEventListener("change", renderStudy);
    document.getElementById("study-scope-filter").addEventListener("change", renderStudy);
    document.getElementById("btn-study-show-ans").addEventListener("click", () => {
      studyShowAns = !studyShowAns;
      studyRevealedIds.clear();
      renderStudy();
    });
    document.getElementById("btn-study-only-ans").addEventListener("click", () => {
      studyOnlyAns = !studyOnlyAns;
      renderStudy();
    });
    document.getElementById("btn-study-show-zh").addEventListener("click", () => {
      studyShowZh = !studyShowZh;
      renderStudy();
    });
    document.getElementById("btn-study-top").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    window.addEventListener("scroll", updateStudyTopBtn, { passive: true });

    // Desktop keyboard shortcuts while in Quiz view
    document.addEventListener("keydown", (e) => {
      const session = getSubjState().activeSession;
      if (currentView !== "quiz" || !session) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT")) {
        return;
      }
      const modalOpen = !document.getElementById("nav-modal").classList.contains("hidden");
      if (e.key === "Escape" && modalOpen) {
        closeNavModal();
        return;
      }
      if (modalOpen) return;

      const idx = session.currentIndex;
      const item = session.items[idx];
      if (!item) return;

      if (["1", "2", "3", "4"].includes(e.key)) {
        const optIdx = Number(e.key) - 1;
        handleSelectOption(item.optionOrder[optIdx]);
      } else if (e.key === "ArrowLeft") {
        goToQuestion(idx - 1);
      } else if (e.key === "ArrowRight") {
        handleNextClick();
      } else if (e.key.toLowerCase() === "t" && !state.prefs.globalShowZh) {
        showCurrentQuestionZh = !showCurrentQuestionZh;
        renderQuiz();
      } else if (e.key.toLowerCase() === "g") {
        toggleCurrentGuess();
      }
    });
  }

  // ==================== THEME ====================
  function applyTheme(theme, { persist = true } = {}) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.dataset.theme = "dark";
    } else {
      delete document.documentElement.dataset.theme;
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0c0c0d" : "#1E6B52");
    const label = isDark ? "切換淺色模式" : "切換深色模式";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.textContent = isDark ? "☀️" : "🌙";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.title = label;
      btn.setAttribute("aria-label", label);
    });
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
      } catch {
        // Ignore storage quota errors
      }
      if (window.NCHUCloudSync) {
        window.NCHUCloudSync.notifyThemeChange(isDark ? "dark" : "light");
      }
    }
  }

  // ==================== INIT ====================
  if (window.NCHUCloudSync) {
    window.NCHUCloudSync.register({
      appKey: "kumar",
      storageKeys: [STORAGE_KEY, LEGACY_STORAGE_KEY],
      readLocal: () => JSON.parse(JSON.stringify(state)),
      merge: mergeKumarCloud,
      applyMerged: applyKumarCloud,
      clearLocal: clearKumarLocal,
    });
  }
  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", { persist: false });
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  });
  initPoolWeekOptions();
  initStudyWeekOptions();
  bindEvents();
  renderHome();
})();
