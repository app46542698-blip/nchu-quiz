(() => {
  "use strict";

  const DATA = window.ELECTRONICS_CH6_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "nchu_electronics_ch6_v1";
  const THEME_STORAGE_KEY = "nchu_study_theme";

  const ALL_BY_KIND = {
    problem: DATA.problems || [],
    example: DATA.examples || [],
    midterm1: DATA.midterm1 || [],
  };

  const ITEM_MAP = new Map();
  [...ALL_BY_KIND.problem, ...ALL_BY_KIND.example, ...ALL_BY_KIND.midterm1].forEach((item) => {
    ITEM_MAP.set(item.id, item);
  });

  const DEFAULT_ID = DATA.meta && DATA.meta.defaultId ? DATA.meta.defaultId : "p6.1";

  // ==================== STATE ====================
  let persisted = loadState();
  const urlParams = new URLSearchParams(window.location.search);
  const urlId = urlParams.get("id");
  const urlTab = urlParams.get("tab");
  const urlSub = urlParams.get("sub");
  let activeId = ITEM_MAP.has(persisted.lastItemId) ? persisted.lastItemId : DEFAULT_ID;
  if (urlId && ITEM_MAP.has(urlId)) {
    activeId = urlId;
  } else if (urlTab === "midterm1" && ALL_BY_KIND.midterm1.length > 0) {
    activeId = ALL_BY_KIND.midterm1[0].id;
  } else if (urlTab === "example" && ALL_BY_KIND.example.length > 0) {
    activeId = ALL_BY_KIND.example[0].id;
  } else if (urlTab === "problem" && ALL_BY_KIND.problem.length > 0) {
    activeId = ALL_BY_KIND.problem[0].id;
  }
  const activeSubpartByItem = new Map();
  {
    const initItem = ITEM_MAP.get(activeId);
    if (urlSub && initItem && Array.isArray(initItem.subparts) && initItem.subparts.length > 0) {
      if (urlSub === "all" || initItem.subparts.some((s) => s.key === urlSub)) {
        activeSubpartByItem.set(activeId, urlSub);
      }
    }
  }
  let activeKind = (ITEM_MAP.get(activeId) && ITEM_MAP.get(activeId).kind) || "problem";
  if (!urlId && urlTab === "configs") {
    activeKind = "configs";
  }
  const CONFIG_PAIRS = [
    {
      key: "pair-1",
      shortLabel: "1. CS vs CE",
      badge: "第 1 組",
      title: "主力反相增益級：CS vs CE",
      subtitle: "Hybrid-π 模型（含虛線 r_o）｜Table 6.4 & Table 6.5",
      diffPoints: [
        "<b>輸入電阻差異：</b>MOS 的 R_in = ∞（i_g = 0，無輸入分壓衰減，v_gs = v_sig）；BJT 的 R_in = r_π（會產生 r_π / (r_π + R_sig) 分壓衰減）。",
        "<b>增益與線性度：</b>兩者皆反相且 A_vo = −g_m(R_D∥r_o) 或 −g_m(R_C∥r_o)；相同電流下 BJT 的 g_m 遠大於 MOS，但小訊號線性上限 |v_π| 較窄（≤ 5~10 mV）。",
        "<b>輸出電阻：</b>兩者 R_o 皆排除外接 R_L（v_sig = 0），分別為 R_D∥r_o 與 R_C∥r_o。",
      ],
      relatedProblems: ["p6.60", "p6.61", "p6.62", "p6.74", "p6.75", "p6.76", "p6.77", "p6.88", "p6.90"],
      mosImg: { src: "./assets/electronics-ch6/cfg_01_mos_cs.webp", caption: "MOSFET #1 · Common-Source (CS) 共源極放大器（Fig. 6.36）" },
      bjtImg: { src: "./assets/electronics-ch6/cfg_05_bjt_ce.webp", caption: "BJT #1 · Common-Emitter (CE) 共射極放大器（Fig. 6.37）" },
    },
    {
      key: "pair-2",
      shortLabel: "2. CS+Rs vs CE+Re",
      badge: "第 2 組",
      title: "源／射極退化增益級：CS + R_s vs CE + R_e",
      subtitle: "T 模型（r_o → ∞）｜Table 6.4 & Table 6.5",
      diffPoints: [
        "<b>易混淆節點電壓：</b>v_g (= v_i) 與 v_b (= v_i) 是<b>對地</b>跨整個串聯支路 (1/g_m + R_s 或 r_e + R_e)；v_gs 與 v_π 只跨在 1/g_m 或 r_e 兩端。",
        "<b>反射法則與輸入阻抗：</b>MOS 的 R_in 仍為 ∞；BJT 的 R_in 放大至 (β+1)(r_e + R_e)，增益穩定度與線性範圍放大 (1 + R_e/r_e) ≈ (1 + g_m R_e) 倍。",
        "<b>直覺公式：</b>忽略 r_o 時，增益 ≈ −(汲極／集極總電阻) / (源極／射極總電阻)；若計入有限 r_o，R_o 會被放大（CS+R_s: r_o≫R_s；CE+R_e: r_o≫R_e∥r_π）。",
      ],
      relatedProblems: ["p6.63", "p6.64", "p6.78", "p6.79", "p6.80", "p6.81"],
      mosImg: { src: "./assets/electronics-ch6/cfg_02_mos_cs_rs.webp", caption: "MOSFET #2 · CS + R_s 源極退化共源極（Fig. 6.38）" },
      bjtImg: { src: "./assets/electronics-ch6/cfg_06_bjt_ce_re.webp", caption: "BJT #2 · CE + R_e 射極退化共射極（Fig. 6.39）" },
    },
    {
      key: "pair-3",
      shortLabel: "3. CG vs CB",
      badge: "第 3 組",
      title: "共閘／共基極高頻級：CG vs CB",
      subtitle: "T 模型（r_o → ∞）｜Table 6.4 & Table 6.5",
      diffPoints: [
        "<b>輸入端與極性：</b>G / B 交流接地，改從 S / E 端輸入，兩者皆<b>同相放大</b>（A_vo = +g_m R_D / +g_m R_C）；因 G/B 接地，v_gs = −v_i（CG）、v_π = −v_i（CB）。",
        "<b>電流方向對照：</b>T 模型向下電流 i = −g_m v_i、i_e = −v_i/r_e，流入汲極／集極電阻形成正輸出電壓（無負號）。",
        "<b>阻抗與應用：</b>R_in 極低（1/g_m 或 r_e），除非訊號源內阻極低否則輸入衰減明顯；優勢是無米勒效應、高頻頻寬極佳（Cascode 上管）。",
      ],
      relatedProblems: ["p6.65", "p6.82", "p6.83", "p6.84"],
      mosImg: { src: "./assets/electronics-ch6/cfg_03_mos_cg.webp", caption: "MOSFET #3 · Common-Gate (CG) 共閘極放大器（Fig. 6.40）" },
      bjtImg: { src: "./assets/electronics-ch6/cfg_07_bjt_cb.webp", caption: "BJT #3 · Common-Base (CB) 共基極放大器（Fig. 6.41）" },
    },
    {
      key: "pair-4",
      shortLabel: "4. CD vs CC (隨耦器)",
      badge: "第 4 組",
      title: "電壓隨耦緩衝器：CD (Source Follower) vs CC (Emitter Follower)",
      subtitle: "T 模型（含虛線 r_o 接地）｜Table 6.4 & Table 6.5",
      diffPoints: [
        "<b>單向 vs 雙向網路：</b>CD（Source Follower）仍為單向，R_in = ∞、R_o = (1/g_m)∥r_o；CC（Emitter Follower）為<b>雙向網路</b>，R_in 含外接 R_L，R_out 含反射的 R_sig/(β+1)。",
        "<b>區分 R_out 與 R_o（CC 必考）：</b>令 v_sig = 0 往射極看回得到 R_out = [r_e + R_sig/(β+1)]∥r_o；令 v_i = 0（基極直接接地）才會得到 R_o = r_e∥r_o。",
        "<b>定位：</b>D / C 交流接地、S / E 端輸出，皆為高輸入阻抗、低輸出阻抗、同相近單位增益（A_vo ≈ 1）的緩衝級與輸出級。",
      ],
      relatedProblems: ["p6.67", "p6.68", "p6.85", "p6.86", "p6.87", "p6.89"],
      mosImg: { src: "./assets/electronics-ch6/cfg_04_mos_cd.webp", caption: "MOSFET #4 · Common-Drain / Source Follower (CD)（Fig. 6.43）" },
      bjtImg: { src: "./assets/electronics-ch6/cfg_08_bjt_cc.webp", caption: "BJT #4 · Common-Collector / Emitter Follower (CC)（Fig. 6.44 & 6.46）" },
    },
  ];
  const CONFIG_GROUP_KEYS = [...CONFIG_PAIRS.map((p) => p.key), "all"];
  let activeConfigGroup = "pair-1";
  let configCompareLayout = "stack"; // "stack" | "side"
  let filters = {
    search: "",
    section: "all",
    status: "all",
    tags: new Set(),
  };
  let solImgExpandedForCurrent = Boolean(persisted.autoExpandSolImg);
  let solGuideExpandedForCurrent = Boolean(persisted.autoExpandSolGuide);
  let hintExpandedForCurrent = false;
  let rawScanExpandedForCurrent = false;
  let zhExpandedForCurrent = Boolean(persisted.globalShowZh);
  let activeFormulaTabId = DATA.formulaSheet.tabs[0].id;
  let lbZoomScale = 1; // 1 means fit-to-screen
  let suppressNextViewportClick = false;
  let activeSplitDrag = null;
  let activeFigurePan = null;

  function clampSplitRatio(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 46;
    return Math.min(72, Math.max(28, Math.round(n * 10) / 10));
  }

  function defaultState() {
    return {
      statuses: {}, // { [id]: "unseen" | "review" | "mastered" | "wtf" }
      statusUpdatedAt: {}, // { [id]: epochMs }
      autoExpandSolImg: false,
      autoExpandSolGuide: false,
      globalShowZh: false,
      sidebarCollapsed: false,
      solutionLayout: "side",
      splitRatio: 46,
      lastItemId: DEFAULT_ID,
      updatedAt: 0,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const st = defaultState();
      if (parsed && typeof parsed === "object") {
        if (parsed.statuses && typeof parsed.statuses === "object") {
          for (const [id, val] of Object.entries(parsed.statuses)) {
            if (ITEM_MAP.has(id) && (val === "unseen" || val === "review" || val === "mastered" || val === "wtf")) {
              st.statuses[id] = val;
            }
          }
        }
        if (parsed.statusUpdatedAt && typeof parsed.statusUpdatedAt === "object") {
          for (const [id, ts] of Object.entries(parsed.statusUpdatedAt)) {
            const numTs = Number(ts);
            if (ITEM_MAP.has(id) && Number.isFinite(numTs) && numTs > 0) {
              st.statusUpdatedAt[id] = numTs;
            }
          }
        }
        const legacyAuto = Boolean(parsed.autoExpandSolution);
        st.autoExpandSolImg = typeof parsed.autoExpandSolImg === "boolean" ? parsed.autoExpandSolImg : legacyAuto;
        st.autoExpandSolGuide = typeof parsed.autoExpandSolGuide === "boolean" ? parsed.autoExpandSolGuide : legacyAuto;
        st.globalShowZh = Boolean(parsed.globalShowZh);
        st.sidebarCollapsed = Boolean(parsed.sidebarCollapsed);
        st.solutionLayout = parsed.solutionLayout === "stack" ? "stack" : "side";
        st.splitRatio = clampSplitRatio(parsed.splitRatio);
        if (typeof parsed.lastItemId === "string" && ITEM_MAP.has(parsed.lastItemId)) {
          st.lastItemId = parsed.lastItemId;
        }
        st.updatedAt = Number(parsed.updatedAt) || 0;
      }
      return st;
    } catch {
      return defaultState();
    }
  }

  function saveState({ touch = true } = {}) {
    try {
      persisted.lastItemId = activeId;
      if (touch) {
        persisted.updatedAt = Date.now();
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
      if (touch && window.NCHUCloudSync) {
        window.NCHUCloudSync.notifyLocalChange("electronics_ch6");
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  function readCloudPayload() {
    return {
      statuses: { ...(persisted.statuses || {}) },
      statusUpdatedAt: { ...(persisted.statusUpdatedAt || {}) },
      autoExpandSolImg: Boolean(persisted.autoExpandSolImg),
      autoExpandSolGuide: Boolean(persisted.autoExpandSolGuide),
      globalShowZh: Boolean(persisted.globalShowZh),
      lastItemId: ITEM_MAP.has(persisted.lastItemId) ? persisted.lastItemId : DEFAULT_ID,
      updatedAt: Number(persisted.updatedAt) || 0,
    };
  }

  function mergeCloudState(local, remote) {
    if (!local && !remote) return readCloudPayload();
    if (!local) return remote;
    if (!remote) return local;

    const lStat = local.statuses || {};
    const rStat = remote.statuses || {};
    const lTimes = local.statusUpdatedAt || {};
    const rTimes = remote.statusUpdatedAt || {};
    const allIds = new Set([
      ...Object.keys(lStat),
      ...Object.keys(rStat),
      ...Object.keys(lTimes),
      ...Object.keys(rTimes),
    ]);

    const mergedStatuses = {};
    const mergedTimes = {};
    for (const id of allIds) {
      if (!ITEM_MAP.has(id)) continue;
      const lVal = lStat[id] || "unseen";
      const rVal = rStat[id] || "unseen";
      const lTs = Number(lTimes[id]) || 0;
      const rTs = Number(rTimes[id]) || 0;

      let chosenVal = "unseen";
      let chosenTs = Math.max(lTs, rTs);

      if (lTs === 0 && rTs === 0) {
        chosenVal = lVal !== "unseen" ? lVal : rVal;
      } else if (rTs > lTs) {
        chosenVal = rVal;
      } else if (lTs > rTs) {
        chosenVal = lVal;
      } else {
        chosenVal = lVal !== "unseen" ? lVal : rVal;
      }

      if (chosenVal !== "unseen" && (chosenVal === "review" || chosenVal === "mastered" || chosenVal === "wtf")) {
        mergedStatuses[id] = chosenVal;
      }
      if (chosenTs > 0) {
        mergedTimes[id] = chosenTs;
      }
    }

    const lUpd = Number(local.updatedAt) || 0;
    const rUpd = Number(remote.updatedAt) || 0;
    const preferRemote = rUpd >= lUpd;
    const prefSrc = preferRemote ? remote : local;

    return {
      statuses: mergedStatuses,
      statusUpdatedAt: mergedTimes,
      autoExpandSolImg: Boolean(prefSrc.autoExpandSolImg),
      autoExpandSolGuide: Boolean(prefSrc.autoExpandSolGuide),
      globalShowZh: Boolean(prefSrc.globalShowZh),
      lastItemId: ITEM_MAP.has(prefSrc.lastItemId) ? prefSrc.lastItemId : DEFAULT_ID,
      updatedAt: Math.max(lUpd, rUpd),
    };
  }

  function applyCloudState(merged) {
    if (!merged || typeof merged !== "object") return;
    const next = defaultState();
    next.splitRatio = persisted.splitRatio;
    next.solutionLayout = persisted.solutionLayout;
    next.sidebarCollapsed = persisted.sidebarCollapsed;

    if (merged.statuses && typeof merged.statuses === "object") {
      for (const [id, val] of Object.entries(merged.statuses)) {
        if (ITEM_MAP.has(id) && (val === "review" || val === "mastered" || val === "wtf")) {
          next.statuses[id] = val;
        }
      }
    }
    if (merged.statusUpdatedAt && typeof merged.statusUpdatedAt === "object") {
      for (const [id, ts] of Object.entries(merged.statusUpdatedAt)) {
        const numTs = Number(ts);
        if (ITEM_MAP.has(id) && Number.isFinite(numTs) && numTs > 0) {
          next.statusUpdatedAt[id] = numTs;
        }
      }
    }
    next.autoExpandSolImg = Boolean(merged.autoExpandSolImg);
    next.autoExpandSolGuide = Boolean(merged.autoExpandSolGuide);
    next.globalShowZh = Boolean(merged.globalShowZh);
    next.lastItemId = ITEM_MAP.has(merged.lastItemId) ? merged.lastItemId : activeId;
    next.updatedAt = Number(merged.updatedAt) || 0;

    persisted = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
    renderAll();
  }

  function clearCloudLocalState() {
    const keepLayout = {
      splitRatio: persisted.splitRatio,
      solutionLayout: persisted.solutionLayout,
      sidebarCollapsed: persisted.sidebarCollapsed,
    };
    persisted = { ...defaultState(), ...keepLayout };
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    renderAll();
  }

  function getStatus(id) {
    return persisted.statuses[id] || "unseen";
  }

  function getActiveSubpartKey(item) {
    if (!item || !Array.isArray(item.subparts) || item.subparts.length === 0) return null;
    const saved = activeSubpartByItem.get(item.id);
    if (saved === "all") return "all";
    if (saved && item.subparts.some((s) => s.key === saved)) return saved;
    return item.subparts[0].key;
  }

  function getActiveSubpart(item) {
    const key = getActiveSubpartKey(item);
    if (!key || key === "all") return null;
    return item.subparts.find((s) => s.key === key) || item.subparts[0];
  }

  function applyTheme(theme, { persist = true } = {}) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.dataset.theme = "dark";
    } else {
      delete document.documentElement.dataset.theme;
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0c0c0d" : "#1E6B52");
    if (elBtnToggleTheme) {
      elBtnToggleTheme.textContent = isDark ? "☀️" : "🌙";
      elBtnToggleTheme.setAttribute("aria-pressed", String(isDark));
      const lbl = isDark ? "切換淺色模式" : "切換深色模式";
      elBtnToggleTheme.title = lbl;
      elBtnToggleTheme.setAttribute("aria-label", lbl);
    }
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

  function setStatus(id, status) {
    if (status === "unseen") {
      delete persisted.statuses[id];
    } else {
      persisted.statuses[id] = status;
    }
    persisted.statusUpdatedAt[id] = Date.now();
    saveState();
    renderAll();
  }

  // ==================== DOM REFS ====================
  const elTabProblems = document.getElementById("tab-problems");
  const elTabExamples = document.getElementById("tab-examples");
  const elTabMidterm1 = document.getElementById("tab-midterm1");
  const elTabConfigs = document.getElementById("tab-configs");
  const elBtnGlobalZh = document.getElementById("btn-global-zh");
  const elAutoExpandGroup = document.querySelector(".auto-expand-group");
  const elBtnAutoSolImg = document.getElementById("btn-auto-sol-img");
  const elBtnAutoSolGuide = document.getElementById("btn-auto-sol-guide");
  const elBtnOpenFormulas = document.getElementById("btn-open-formulas");
  const elBtnToggleTheme = document.getElementById("btn-toggle-theme");

  const elWorkspaceShell = document.querySelector(".workspace-shell");
  const elSidebar = document.getElementById("sidebar-nav");
  const elDrawerBackdrop = document.getElementById("drawer-backdrop");
  const elBtnDrawerOpen = document.getElementById("btn-drawer-open");
  const elBtnDrawerClose = document.getElementById("btn-drawer-close");

  const elProgressTitle = document.getElementById("sidebar-progress-title");
  const elMasteredPct = document.getElementById("sidebar-mastered-pct");
  const elProgressFill = document.getElementById("sidebar-progress-fill");
  const elCntMastered = document.getElementById("cnt-mastered");
  const elCntReview = document.getElementById("cnt-review");
  const elCntWtf = document.getElementById("cnt-wtf");
  const elCntUnseen = document.getElementById("cnt-unseen");

  const elSearchInput = document.getElementById("search-input");
  const elSectionFilterGroup = document.getElementById("section-filter-group");
  const elTagFilterGroup = document.getElementById("tag-filter-group");
  const elSectionPills = document.getElementById("section-pills");
  const elStatusPills = document.getElementById("status-pills");
  const elTagPills = document.getElementById("tag-pills");
  const elGridMatchSummary = document.getElementById("grid-match-summary");
  const elBtnResetFilters = document.getElementById("btn-reset-filters");
  const elNumberGrid = document.getElementById("number-grid");

  const elFocusContent = document.getElementById("focus-content");
  const elBtnPrev = document.getElementById("btn-prev-item");
  const elBtnNext = document.getElementById("btn-next-item");
  const elNavPosLabel = document.getElementById("nav-position-label");

  // Lightbox
  const elLightboxModal = document.getElementById("lightbox-modal");
  const elLightboxImg = document.getElementById("lightbox-img");
  const elLightboxCaption = document.getElementById("lightbox-caption");
  const elLightboxStage = document.getElementById("lightbox-stage");
  const elLbZoomLabel = document.getElementById("lb-zoom-label");
  const elLbZoomIn = document.getElementById("lb-zoom-in");
  const elLbZoomOut = document.getElementById("lb-zoom-out");
  const elLbZoomFit = document.getElementById("lb-zoom-fit");
  const elLbClose = document.getElementById("lb-close");

  // Formula Modal
  const elFormulaModal = document.getElementById("formula-modal");
  const elFormulaTabs = document.getElementById("formula-tabs");
  const elFormulaBody = document.getElementById("formula-body");
  const elBtnCloseFormulas = document.getElementById("btn-close-formulas");

  // ==================== FILTERING ====================
  function getFilteredItems() {
    const list = ALL_BY_KIND[activeKind] || [];
    const q = filters.search.trim().toLowerCase();

    return list.filter((item) => {
      if (activeKind === "problem" && filters.section !== "all" && item.section !== filters.section) {
        return false;
      }
      const st = getStatus(item.id);
      if (filters.status !== "all" && st !== filters.status) {
        return false;
      }
      if (activeKind === "problem" && filters.tags.size > 0) {
        if (filters.tags.has("essential") && !item.essential) return false;
        if (filters.tags.has("design") && !item.design) return false;
        if (filters.tags.has("hard") && !(item.difficulty >= 1)) return false;
      }
      if (q) {
        const enPlain = item.enProblem ? item.enProblem.replace(/<[^>]+>/g, " ") : "";
        const hay = `${item.number} ${item.displayTitle || ""} ${item.keywords || ""} ${enPlain} ${(item.topics || []).join(" ")} ${(item.devices || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMathNotation(str) {
    return escapeHtml(str)
      .replace(/([A-Za-z\u0370-\u03ff]\u0302?)_([A-Za-z0-9\u03c0,]+)('?)/g, '<span class="math"><i>$1</i><sub>$2</sub>$3</span>')
      .replace(/\^(-?[0-9]+)/g, "<sup>$1</sup>");
  }

  // ==================== RENDERING ====================
  function renderProgress() {
    const list = ALL_BY_KIND[activeKind] || [];
    let mastered = 0;
    let review = 0;
    let wtf = 0;
    let unseen = 0;
    for (const item of list) {
      const st = getStatus(item.id);
      if (st === "mastered") mastered++;
      else if (st === "review") review++;
      else if (st === "wtf") wtf++;
      else unseen++;
    }
    const pct = list.length ? Math.round((mastered / list.length) * 100) : 0;
    if (activeKind === "problem") {
      elProgressTitle.textContent = "習題複習進度（137 題）";
    } else if (activeKind === "example") {
      elProgressTitle.textContent = "課本例題進度（12 題）";
    } else if (activeKind === "configs") {
      elProgressTitle.textContent = "MOS / BJT 四大組態圖卡（4 組）";
      elMasteredPct.textContent = "8 張";
      elProgressFill.style.width = "100%";
      elCntMastered.textContent = 4;
      elCntReview.textContent = 0;
      if (elCntWtf) elCntWtf.textContent = 0;
      elCntUnseen.textContent = 0;
      return;
    } else {
      elProgressTitle.textContent = `期中一複習進度（${list.length} 題）`;
    }
    elMasteredPct.textContent = `${pct}%`;
    elProgressFill.style.width = `${pct}%`;
    elCntMastered.textContent = mastered;
    elCntReview.textContent = review;
    if (elCntWtf) elCntWtf.textContent = wtf;
    elCntUnseen.textContent = unseen;
  }

  function renderSidebarGrid(filtered) {
    const isProb = activeKind === "problem";
    elSectionFilterGroup.classList.toggle("hidden", !isProb);
    elTagFilterGroup.classList.toggle("hidden", !isProb);

    const readyCount = filtered.filter((x) => x.ready).length;
    elGridMatchSummary.textContent = `符合 ${filtered.length} 題（已收錄 ${readyCount} 題）`;

    if (activeKind === "configs") {
      elGridMatchSummary.textContent = "4 組對照（共 8 張高解析圖卡）";
      elNumberGrid.innerHTML = `
        <div class="configs-sidebar-list">
          ${CONFIG_PAIRS.map(
            (p) => `
            <button class="configs-sidebar-btn ${activeConfigGroup === p.key ? "active" : ""}" data-config-group="${p.key}" type="button">
              <span>${escapeHtml(p.shortLabel)}</span>
              <small>${escapeHtml(p.title)}</small>
            </button>`
          ).join("")}
          <button class="configs-sidebar-btn ${activeConfigGroup === "all" ? "active" : ""}" data-config-group="all" type="button">
            <span>全部 4 組總覽</span>
            <small>一次展開 8 張 MOS / BJT 組態圖卡</small>
          </button>
        </div>
      `;
      return;
    }

    if (filtered.length === 0) {
      elNumberGrid.innerHTML = `<p style="font-size:0.84rem;color:var(--text-muted);margin:6px 0;">沒有符合目前篩選條件的題目。</p>`;
      return;
    }

    if (activeKind === "example") {
      const html = `
        <div>
          <h3 class="section-group-title">Chapter 6 Worked Examples (6.1–6.12)</h3>
          <div class="num-cells examples-cells">
            ${filtered
              .map((item) => renderNumberBtn(item, `Ex ${item.number}`))
              .join("")}
          </div>
        </div>`;
      elNumberGrid.innerHTML = html;
      return;
    }

    if (activeKind === "midterm1") {
      const html = `
        <div>
          <h3 class="section-group-title">115-1 電子學 (I) 期中一（共 ${filtered.length} 題・100%）</h3>
          <div class="num-cells examples-cells">
            ${filtered
              .map((item) => renderNumberBtn(item, `Q${item.number}`))
              .join("")}
          </div>
        </div>`;
      elNumberGrid.innerHTML = html;
      return;
    }

    // Group by section 6.1 ~ 6.5
    const groups = new Map();
    for (const sec of DATA.sections) groups.set(sec.id, []);
    for (const item of filtered) {
      if (!groups.has(item.section)) groups.set(item.section, []);
      groups.get(item.section).push(item);
    }

    const parts = [];
    for (const sec of DATA.sections) {
      const items = groups.get(sec.id) || [];
      if (items.length === 0) continue;
      parts.push(`
        <div>
          <h3 class="section-group-title">${sec.code} ${escapeHtml(sec.zhTitle)}（${items.length}）</h3>
          <div class="num-cells">
            ${items.map((item) => renderNumberBtn(item, item.number)).join("")}
          </div>
        </div>
      `);
    }
    elNumberGrid.innerHTML = parts.join("");
  }

  function renderNumberBtn(item, label) {
    const st = getStatus(item.id);
    const activeCls = item.id === activeId ? "active" : "";
    const readyCls = item.ready ? "is-ready" : "is-placeholder";
    const star = item.difficulty ? "*".repeat(item.difficulty) : "";
    const prefix = item.design ? "D" : "";
    const titleTip = item.ready
      ? `${label}（試作已收錄完整圖文）`
      : `${label}（待批次補齊）`;

    return `
      <button class="num-btn status-${st} ${activeCls} ${readyCls}" data-id="${item.id}" data-status="${st}" type="button" title="${escapeHtml(titleTip)}">
        <span class="status-dot ${st}" aria-hidden="true"></span>
        <span>${escapeHtml(prefix + label + star)}</span>
      </button>
    `;
  }

  function renderFocusCard(filtered) {
    const item = ITEM_MAP.get(activeId);
    if (!item) {
      elFocusContent.innerHTML = "";
      return;
    }

    const secObj = DATA.sections.find((s) => s.id === item.section);
    const secLabel = item.subtitle
      ? item.subtitle
      : (secObj ? `Section ${secObj.code} · ${secObj.title}（${secObj.zhTitle}）` : "");
    const st = getStatus(item.id);
    const titleText = item.kind === "midterm1"
      ? (item.displayTitle || `期中一 第 ${item.number} 題`)
      : (item.kind === "example" ? `Example ${item.number}` : `Problem ${item.number}`);

    const badges = [];
    if (item.kind === "midterm1" && item.points) badges.push(`<span class="pill pill-teal">配分 ${item.points}%</span>`);
    else if (item.essential) badges.push(`<span class="pill pill-green">綠字必考題</span>`);
    if (item.design) badges.push(`<span class="pill pill-amber">設計題 D</span>`);
    if (item.kind !== "midterm1" && item.difficulty > 0) badges.push(`<span class="pill pill-amber">難度 ${"*".repeat(item.difficulty)}</span>`);
    (item.devices || []).forEach((d) => badges.push(`<span class="pill pill-neutral">${escapeHtml(d)}</span>`));
    (item.topics || []).forEach((t) => badges.push(`<span class="pill pill-neutral">${escapeHtml(t)}</span>`));

    const headerHtml = `
      <section class="card prob-header-card">
        <div>
          <div class="prob-title-row">
            <h2 class="prob-title">${escapeHtml(titleText)}</h2>
          </div>
          <p class="prob-section-label">${escapeHtml(secLabel)}</p>
          <div class="prob-badges">${badges.join("")}</div>
        </div>
        <div class="mastery-picker" role="group" aria-label="標記熟練度">
          <button class="m-pick-btn ${st === "unseen" ? "active" : ""}" data-status="unseen" type="button">未看</button>
          <button class="m-pick-btn ${st === "review" ? "active" : ""}" data-status="review" type="button">待加強</button>
          <button class="m-pick-btn ${st === "mastered" ? "active" : ""}" data-status="mastered" type="button">已精熟</button>
          <button class="m-pick-btn ${st === "wtf" ? "active" : ""}" data-status="wtf" type="button">這三小</button>
        </div>
      </section>
    `;

    if (!item.ready) {
      elFocusContent.innerHTML = `
        ${headerHtml}
        <section class="card placeholder-card">
          <div class="placeholder-icon">🧩</div>
          <h3 class="placeholder-title">${escapeHtml(titleText)} 尚未批次匯入</h3>
          <p class="placeholder-desc">
            目前為<b>單題版面試作預覽</b>，已完整製作 <b>Problem 6.6</b>（含課本原題與電路裁切圖、官方解答手冊推導、繁體中文題意翻譯與解題重點導讀）。確認版面風格合用後，就會批次補齊全部 137 題習題與 12 題例題！
          </p>
          <button id="btn-back-to-sample" class="btn btn-primary" type="button">
            回到試作範例：Problem 6.6
          </button>
        </section>
      `;
      updateNavBar(filtered, item);
      return;
    }

    // Full content for ready item
    const hasEnText = Boolean(item.enProblem);
    const hasSubparts = Array.isArray(item.subparts) && item.subparts.length > 0;
    const activeSubKey = getActiveSubpartKey(item);
    const activeSub = getActiveSubpart(item);
    const subIdx = activeSub ? item.subparts.findIndex((s) => s.key === activeSub.key) : -1;

    const mainImgs = activeSub && Array.isArray(activeSub.diagramImages)
      ? activeSub.diagramImages
      : (hasEnText ? (item.diagramImages || []) : (item.problemImages || []));
    const rawScanImgs = hasEnText ? (item.rawProblemImages || []) : [];
    const activeSolImgs = activeSub && Array.isArray(activeSub.solutionImages)
      ? activeSub.solutionImages
      : (item.solutionImages || []);
    const activeHint = (activeSub && activeSub.zhHint) || item.zhHint || "";
    const activeGuide = (activeSub && activeSub.zhGuide) || item.zhGuide;

    const renderImgGrid = (imgs) =>
      imgs
        .map(
          (img) => `
          <figure class="figure-frame" data-zoom="1">
            <div class="figure-viewport" title="點擊放大 +20%（達 180% 再點回 100%），放大後可拖曳移動">
              <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" draggable="false">
            </div>
            <figcaption class="figure-caption">
              <span class="figure-caption-text">${escapeHtml(img.caption)}</span>
              <div class="figure-zoom-controls">
                <button class="fig-z-btn" data-fig-zoom="out" type="button" title="縮小" aria-label="縮小圖片" disabled>−</button>
                <span class="fig-z-pct">100%</span>
                <button class="fig-z-btn" data-fig-zoom="in" type="button" title="放大" aria-label="放大圖片">+</button>
                <button class="fig-z-btn fig-z-reset hidden" data-fig-zoom="reset" type="button" title="重設為 100%">重設</button>
              </div>
            </figcaption>
          </figure>
        `
        )
        .join("");

    const probImgHtml = renderImgGrid(mainImgs);
    const rawScanImgHtml = renderImgGrid(rawScanImgs);
    const solImgHtml = renderImgGrid(activeSolImgs);

    const stepsHtml = (activeGuide && activeGuide.steps ? activeGuide.steps : [])
      .map(
        (step) => `
          <div class="step-card">
            <div class="step-title">${step.title}</div>
            <div class="step-body">${step.html}</div>
          </div>
        `
      )
      .join("");

    const pitfallsHtml = (activeGuide && activeGuide.pitfalls && activeGuide.pitfalls.length > 0)
      ? `
        <div class="pitfalls-box">
          <div class="pitfalls-title">⚡ 考點與易錯提醒</div>
          <ul class="pitfalls-list">
            ${activeGuide.pitfalls.map((p) => `<li>${p}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    const zhToggleBtnHtml = item.zhTranslation
      ? `<button id="btn-toggle-zh" class="btn btn-ghost btn-xs q-zh-btn" type="button" aria-expanded="${zhExpandedForCurrent}">
          ${zhExpandedForCurrent ? "隱藏中文翻譯" : "顯示中文翻譯"}
        </button>`
      : "";

    const zhBoxHtml = item.zhTranslation
      ? `<div id="zh-box" class="zh-box ${zhExpandedForCurrent ? "" : "hidden"}">
          <div class="zh-box-label">繁體中文題意</div>
          <p class="zh-box-text">${item.zhTranslation}</p>
        </div>`
      : "";

    const enProblemHtml = hasEnText
      ? `
        <div class="en-problem-box">
          <div class="en-problem-head">
            <span class="en-problem-label">英文原題（可選取複製）</span>
            ${zhToggleBtnHtml}
          </div>
          <div class="en-problem-text">${item.enProblem}</div>
        </div>
        ${zhBoxHtml}
      `
      : "";

    const subpartPickerHtml = hasSubparts
      ? `
        <div class="subpart-picker" role="region" aria-label="選擇小題">
          <div class="subpart-picker-head">
            <span class="subpart-picker-title">
              選擇小題（共 ${item.subparts.length} 小題）${
                activeSub
                  ? `· 目前：<b>${escapeHtml(activeSub.label)} ${escapeHtml(activeSub.shortTitle || "")}</b>`
                  : `· 目前：<b>全部總覽</b>`
              }
            </span>
            <div class="subpart-step-btns">
              <button class="btn btn-ghost btn-xs" data-subpart-step="-1" type="button" ${subIdx === 0 ? "disabled" : ""} title="上一小題">‹ 上一小題</button>
              <button class="btn btn-ghost btn-xs" data-subpart-step="1" type="button" ${subIdx >= item.subparts.length - 1 ? "disabled" : ""} title="下一小題">下一小題 ›</button>
            </div>
          </div>
          <div class="subpart-pills" role="tablist" aria-label="小題切換">
            ${item.subparts
              .map(
                (s) => `
                <button class="subpart-pill ${activeSubKey === s.key ? "active" : ""}" data-subpart="${escapeHtml(s.key)}" type="button" role="tab" aria-selected="${activeSubKey === s.key}">${escapeHtml(s.label)}</button>
              `
              )
              .join("")}
            <button class="subpart-pill subpart-pill-all ${activeSubKey === "all" ? "active" : ""}" data-subpart="all" type="button" role="tab" aria-selected="${activeSubKey === "all"}">全部總覽</button>
          </div>
        </div>
      `
      : "";

    const anySolOpen = solImgExpandedForCurrent || solGuideExpandedForCurrent;
    const isSideLayout = persisted.solutionLayout !== "stack";
    const splitRatio = clampSplitRatio(persisted.splitRatio);

    const solImgBtnOpenText = item.kind === "midterm1" ? "▲ 收合解答圖表" : "▲ 收合官方解答原圖";
    const solImgBtnClosedText = item.kind === "midterm1" ? "▼ 展開解答圖表" : "▼ 展開官方解答原圖";
    const solImgBlockHeading = item.kind === "midterm1" ? "1. 解答波形與電路圖解" : "1. 官方解答手冊原圖（確保公式與數值零誤差）";
    const solDefaultHint = item.kind === "midterm1"
      ? "預設遮蔽解答，可分別展開解答圖表或繁中導讀"
      : "預設遮蔽解答，可分別展開官方原圖或繁中導讀";
    const solSubTagHtml = hasSubparts
      ? ` <span class="sol-sub-tag">${activeSub ? escapeHtml(activeSub.label) : "全部"}</span>`
      : "";

    const bodyHtml = `
      ${headerHtml}

      <div class="study-split ${isSideLayout ? "layout-side" : "layout-stack"} ${anySolOpen ? "has-solution-open" : ""}" style="--split-left: ${splitRatio}%;">
        <!-- Problem Statement Card -->
        <section class="card problem-card" aria-label="題目區">
          ${!hasEnText && zhToggleBtnHtml ? `<div class="card-section-head"><span></span>${zhToggleBtnHtml}</div>` : ""}

          ${enProblemHtml}

          ${!hasEnText ? zhBoxHtml : ""}

          ${subpartPickerHtml}

          ${mainImgs.length > 0 ? `<div class="image-grid">${probImgHtml}</div>` : ""}

          ${
            activeHint || rawScanImgs.length > 0
              ? `
              <div class="hint-toggle-row">
                ${
                  activeHint
                    ? `<button id="btn-toggle-hint" class="btn btn-outline btn-sm" type="button" aria-expanded="${hintExpandedForCurrent}">
                        ${hintExpandedForCurrent ? "隱藏解題提示" : "💡 查看解題提示（不破梗答案）"}
                      </button>`
                    : ""
                }
                ${
                  rawScanImgs.length > 0
                    ? `<button id="btn-toggle-raw-scan" class="btn btn-ghost btn-sm" type="button" aria-expanded="${rawScanExpandedForCurrent}">
                        ${rawScanExpandedForCurrent ? "隱藏原書題目掃描圖" : "📷 檢視原書題目掃描圖"}
                      </button>`
                    : ""
                }
              </div>
              ${
                activeHint
                  ? `<div id="hint-box" class="hint-box ${hintExpandedForCurrent ? "" : "hidden"}">${activeHint}</div>`
                  : ""
              }
              ${
                rawScanImgs.length > 0
                  ? `<div id="raw-scan-box" class="raw-scan-box ${rawScanExpandedForCurrent ? "" : "hidden"}">
                      <div class="image-grid">${rawScanImgHtml}</div>
                    </div>`
                  : ""
              }
            `
              : ""
          }
        </section>

        <div
          id="split-resizer"
          class="split-resizer desktop-only"
          role="separator"
          aria-orientation="vertical"
          aria-label="拖曳調整題目與解答寬度比例"
          aria-valuemin="28"
          aria-valuemax="72"
          aria-valuenow="${Math.round(splitRatio)}"
          tabindex="0"
          title="拖曳調整題目與解答占比（雙擊還原預設）"
        >
          <span class="split-resizer-grip" aria-hidden="true"></span>
        </div>

        <!-- Solution Card -->
        <section class="card solution-card ${anySolOpen ? "is-expanded" : "is-collapsed"}" aria-label="解答區">
          <div class="solution-card-head">
            <h3 class="card-section-title">✅ 解答與導讀${solSubTagHtml}</h3>
            <button id="btn-toggle-sol-layout" class="btn btn-ghost btn-xs desktop-only" type="button" title="切換解答並排或上下排列">
              ${isSideLayout ? "⬍ 改上下排" : "◫ 移至右側"}
            </button>
          </div>
          <div class="solution-bar">
            <div class="solution-btn-group">
              <button id="btn-toggle-sol-img" class="btn ${solImgExpandedForCurrent ? "btn-outline" : "btn-primary"} btn-reveal-sol" type="button" aria-expanded="${solImgExpandedForCurrent}">
                ${solImgExpandedForCurrent ? solImgBtnOpenText : solImgBtnClosedText}
              </button>
              <button id="btn-toggle-sol-guide" class="btn ${solGuideExpandedForCurrent ? "btn-outline" : "btn-primary-soft"} btn-reveal-sol" type="button" aria-expanded="${solGuideExpandedForCurrent}">
                ${solGuideExpandedForCurrent ? "▲ 收合繁中解題導讀" : "▼ 展開繁中解題導讀"}
              </button>
            </div>
            ${
              anySolOpen && activeGuide && activeGuide.finalAnswer
                ? `<span class="final-ans-pill">最終答案：${formatMathNotation(activeGuide.finalAnswer)}</span>`
                : `<span style="font-size:0.82rem;color:var(--text-muted);">${solDefaultHint}</span>`
            }
          </div>

          <div id="solution-body" class="solution-body ${anySolOpen ? "" : "hidden"}">
            <div id="sol-img-block" class="${solImgExpandedForCurrent ? "" : "hidden"}">
              <h4 class="subblock-title">${solImgBlockHeading}</h4>
              <div class="image-grid">
                ${solImgHtml}
              </div>
            </div>

            <div id="sol-guide-block" class="${solGuideExpandedForCurrent ? "" : "hidden"}">
              <h4 class="subblock-title">2. 繁體中文解題重點導讀</h4>
              ${
                activeGuide && activeGuide.concept
                  ? `<div class="guide-concept"><b>核心觀念：</b>${activeGuide.concept}</div>`
                  : ""
              }
              <div class="guide-steps">${stepsHtml}</div>
              ${pitfallsHtml}
            </div>
          </div>
        </section>
      </div>
    `;

    elFocusContent.innerHTML = bodyHtml;
    updateNavBar(filtered, item);
  }

  function updateNavBar(filtered, item) {
    const idx = filtered.findIndex((x) => x.id === item.id);
    const label = item.kind === "midterm1"
      ? `期中一 第 ${item.number} 題`
      : (item.kind === "example" ? `Example ${item.number}` : `Problem ${item.number}`);
    if (idx === -1) {
      elNavPosLabel.textContent = `${label}（不在目前篩選中）`;
      elBtnPrev.disabled = true;
      elBtnNext.disabled = true;
    } else {
      elNavPosLabel.textContent = `${label}・篩選列表第 ${idx + 1} / ${filtered.length} 題`;
      elBtnPrev.disabled = idx <= 0;
      elBtnNext.disabled = idx >= filtered.length - 1;
    }
  }

  function renderConfigFigure(img) {
    return `
      <figure class="figure-frame" data-zoom="1">
        <div class="figure-viewport" title="點擊放大 +20%（達 180% 再點回 100%），放大後可拖曳移動">
          <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" draggable="false">
        </div>
        <figcaption class="figure-caption">
          <span class="figure-caption-text">${escapeHtml(img.caption)}</span>
          <div class="figure-zoom-controls">
            <button class="fig-z-btn" data-fig-zoom="out" type="button" title="縮小" aria-label="縮小圖片" disabled>−</button>
            <span class="fig-z-pct">100%</span>
            <button class="fig-z-btn" data-fig-zoom="in" type="button" title="放大" aria-label="放大圖片">+</button>
            <button class="fig-z-btn fig-z-reset hidden" data-fig-zoom="reset" type="button" title="重設為 100%">重設</button>
            <button class="fig-z-btn" data-zoom-src="${escapeHtml(img.src)}" data-zoom-caption="${escapeHtml(img.caption)}" type="button" title="全螢幕檢視">全螢幕</button>
          </div>
        </figcaption>
      </figure>
    `;
  }

  function renderConfigsWorkspace() {
    const isSide = configCompareLayout === "side";
    const pairsToRender = activeConfigGroup === "all"
      ? CONFIG_PAIRS
      : CONFIG_PAIRS.filter((p) => p.key === activeConfigGroup);

    const pillsHtml = `
      <button class="configs-group-pill ${activeConfigGroup === "pair-1" ? "active" : ""}" data-config-group="pair-1" type="button">1. CS vs CE</button>
      <button class="configs-group-pill ${activeConfigGroup === "pair-2" ? "active" : ""}" data-config-group="pair-2" type="button">2. CS+R<sub>s</sub> vs CE+R<sub>e</sub></button>
      <button class="configs-group-pill ${activeConfigGroup === "pair-3" ? "active" : ""}" data-config-group="pair-3" type="button">3. CG vs CB</button>
      <button class="configs-group-pill ${activeConfigGroup === "pair-4" ? "active" : ""}" data-config-group="pair-4" type="button">4. CD vs CC (隨耦器)</button>
      <button class="configs-group-pill ${activeConfigGroup === "all" ? "active" : ""}" data-config-group="all" type="button">全部 4 組總覽</button>
    `;

    const cardsHtml = pairsToRender
      .map((pair) => {
        const validProbs = (pair.relatedProblems || []).filter((id) => ITEM_MAP.has(id));
        const probLinksHtml = validProbs.length
          ? `
            <div class="configs-prob-links">
              <span class="configs-prob-label">相關習題快速跳轉：</span>
              ${validProbs
                .map((id) => {
                  const it = ITEM_MAP.get(id);
                  return `<button class="configs-prob-chip" data-jump-prob="${escapeHtml(id)}" type="button">${escapeHtml(it.number)}</button>`;
                })
                .join("")}
            </div>`
          : "";
        return `
          <section class="card configs-pair-card" aria-label="${escapeHtml(pair.title)}">
            <div class="configs-pair-head">
              <div>
                <div class="configs-pair-title-row">
                  <span class="pill pill-teal">${escapeHtml(pair.badge)}</span>
                  <h3 class="configs-pair-title">${formatMathNotation(pair.title)}</h3>
                </div>
                <p class="configs-pair-sub">${formatMathNotation(pair.subtitle)}</p>
              </div>
            </div>
            <div class="configs-diff-box">
              <div class="configs-diff-title">⚡ MOS vs BJT 對照重點</div>
              <ul class="configs-diff-list">
                ${pair.diffPoints.map((pt) => `<li>${formatMathNotation(pt).replace(/&lt;b&gt;/g, "<b>").replace(/&lt;\/b&gt;/g, "</b>")}</li>`).join("")}
              </ul>
              ${probLinksHtml}
            </div>
            <div class="configs-figure-grid ${isSide ? "is-side-by-side" : ""}">
              ${renderConfigFigure(pair.mosImg)}
              ${renderConfigFigure(pair.bjtImg)}
            </div>
          </section>
        `;
      })
      .join("");

    elFocusContent.innerHTML = `
      <section class="card configs-nav-card" aria-label="MOS 與 BJT 四大組態圖卡導覽">
        <div class="configs-nav-head">
          <div>
            <h2 class="configs-nav-title">MOS、BJT 四大放大器組態對照圖</h2>
            <p class="configs-nav-sub">依 Sedra/Smith 8th Ed. Table 6.4 &amp; Table 6.5 分為 4 組對照（共 8 張高解析雙圖：交流電路＋π / T 小訊號模型），點擊圖片可放大或點「全螢幕」檢視。</p>
          </div>
          <button id="btn-toggle-config-layout" class="btn btn-outline btn-sm desktop-only" type="button" title="切換上下大圖對照或左右並排對照">
            ${isSide ? "⬍ 改上下大圖" : "◫ 改左右並排"}
          </button>
        </div>
        <div class="configs-pill-row" role="tablist" aria-label="選擇組態對照">
          ${pillsHtml}
        </div>
      </section>
      ${cardsHtml}
    `;

    const idx = CONFIG_GROUP_KEYS.indexOf(activeConfigGroup);
    if (activeConfigGroup === "all") {
      elNavPosLabel.textContent = "MOS、BJT 四大組態圖・全部 4 組總覽（共 8 張）";
    } else {
      const pair = CONFIG_PAIRS.find((p) => p.key === activeConfigGroup);
      elNavPosLabel.textContent = `MOS、BJT 四大組態圖・${pair ? pair.shortLabel : ""}（第 ${idx + 1} / ${CONFIG_GROUP_KEYS.length} 頁）`;
    }
    elBtnPrev.disabled = idx <= 0;
    elBtnNext.disabled = idx >= CONFIG_GROUP_KEYS.length - 1;
  }

  function renderAll() {
    const isConfigs = activeKind === "configs";
    elTabProblems.classList.toggle("active", activeKind === "problem");
    elTabProblems.setAttribute("aria-selected", String(activeKind === "problem"));
    elTabExamples.classList.toggle("active", activeKind === "example");
    elTabExamples.setAttribute("aria-selected", String(activeKind === "example"));
    if (elTabMidterm1) {
      elTabMidterm1.classList.toggle("active", activeKind === "midterm1");
      elTabMidterm1.setAttribute("aria-selected", String(activeKind === "midterm1"));
    }
    if (elTabConfigs) {
      elTabConfigs.classList.toggle("active", isConfigs);
      elTabConfigs.setAttribute("aria-selected", String(isConfigs));
    }
    if (elBtnGlobalZh) elBtnGlobalZh.classList.toggle("hidden", isConfigs);
    if (elAutoExpandGroup) elAutoExpandGroup.classList.toggle("hidden", isConfigs);
    if (elBtnAutoSolImg) {
      const imgOn = Boolean(persisted.autoExpandSolImg);
      elBtnAutoSolImg.classList.toggle("active", imgOn);
      elBtnAutoSolImg.setAttribute("aria-pressed", String(imgOn));
    }
    if (elBtnAutoSolGuide) {
      const guideOn = Boolean(persisted.autoExpandSolGuide);
      elBtnAutoSolGuide.classList.toggle("active", guideOn);
      elBtnAutoSolGuide.setAttribute("aria-pressed", String(guideOn));
    }
    if (elBtnGlobalZh) {
      const zhOn = Boolean(persisted.globalShowZh);
      elBtnGlobalZh.textContent = zhOn ? "中譯：開" : "中譯：關";
      elBtnGlobalZh.setAttribute("aria-pressed", String(zhOn));
      elBtnGlobalZh.classList.toggle("btn-primary-soft", zhOn);
      elBtnGlobalZh.classList.toggle("btn-outline", !zhOn);
    }

    const filtered = getFilteredItems();
    applySidebarState();
    renderProgress();
    renderSidebarGrid(filtered);
    if (isConfigs) {
      renderConfigsWorkspace();
    } else {
      renderFocusCard(filtered);
    }
  }

  function applySidebarState() {
    const isOpen = elSidebar.classList.contains("open");
    const label = isOpen ? "關閉題號導覽" : "開啟題號導覽";
    elBtnDrawerOpen.textContent = "☰";
    elBtnDrawerOpen.title = label;
    elBtnDrawerOpen.setAttribute("aria-label", label);
    elBtnDrawerOpen.setAttribute("aria-expanded", String(isOpen));
  }

  // ==================== NAVIGATION ====================
  function selectItem(id, { closeDrawer = true } = {}) {
    if (!ITEM_MAP.has(id)) return;
    const item = ITEM_MAP.get(id);
    activeKind = item.kind;
    activeId = id;
    solImgExpandedForCurrent = Boolean(persisted.autoExpandSolImg);
    solGuideExpandedForCurrent = Boolean(persisted.autoExpandSolGuide);
    hintExpandedForCurrent = false;
    rawScanExpandedForCurrent = false;
    zhExpandedForCurrent = Boolean(persisted.globalShowZh);
    saveState();
    renderAll();
    if (closeDrawer) setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stepRelative(delta) {
    if (activeKind === "configs") {
      const idx = CONFIG_GROUP_KEYS.indexOf(activeConfigGroup);
      const nextIdx = idx + delta;
      if (nextIdx >= 0 && nextIdx < CONFIG_GROUP_KEYS.length) {
        activeConfigGroup = CONFIG_GROUP_KEYS[nextIdx];
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const filtered = getFilteredItems();
    if (filtered.length === 0) return;
    const idx = filtered.findIndex((x) => x.id === activeId);
    if (idx === -1) {
      selectItem(filtered[0].id, { closeDrawer: false });
      return;
    }
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < filtered.length) {
      selectItem(filtered[nextIdx].id, { closeDrawer: false });
    }
  }

  function setDrawerOpen(open) {
    elSidebar.classList.toggle("open", open);
    elDrawerBackdrop.classList.toggle("hidden", !open);
    applySidebarState();
  }

  // ==================== LIGHTBOX ====================
  function openLightbox(src, caption) {
    lbZoomScale = 1;
    elLightboxImg.src = src;
    elLightboxImg.alt = caption || "";
    elLightboxCaption.textContent = caption || "圖片檢視";
    applyLightboxZoom();
    elLightboxModal.classList.remove("hidden");
  }

  function closeLightbox() {
    elLightboxModal.classList.add("hidden");
    elLightboxImg.src = "";
  }

  function applyLightboxZoom() {
    if (lbZoomScale <= 1) {
      elLightboxStage.classList.remove("zoomed");
      elLightboxImg.style.width = "";
      elLbZoomLabel.textContent = "適應";
    } else {
      elLightboxStage.classList.add("zoomed");
      elLightboxImg.style.width = `${Math.round(lbZoomScale * 100)}%`;
      elLbZoomLabel.textContent = `${Math.round(lbZoomScale * 100)}%`;
    }
  }

  // ==================== FORMULA CHEAT SHEET ====================
  function renderFormulaModal() {
    const tabs = DATA.formulaSheet.tabs || [];
    elFormulaTabs.innerHTML = tabs
      .map(
        (t) =>
          `<button class="formula-tab ${t.id === activeFormulaTabId ? "active" : ""}" data-ftab="${t.id}" type="button" role="tab">${escapeHtml(t.label)}</button>`
      )
      .join("");

    const tab = tabs.find((t) => t.id === activeFormulaTabId) || tabs[0];
    if (!tab) return;

    const parts = [];
    if (tab.note) {
      parts.push(`<p class="formula-note">${formatMathNotation(tab.note)}</p>`);
    }
    if (tab.cards) {
      for (const card of tab.cards) {
        parts.push(`
          <div class="formula-card">
            <h3 class="formula-card-title">${formatMathNotation(card.title)}</h3>
            <div class="formula-table-wrap">
              <table class="formula-table">
                <tbody>
                  ${card.rows
                    .map(
                      ([k, v]) => `
                      <tr>
                        <td class="formula-kv-name">${formatMathNotation(k)}</td>
                        <td class="formula-kv-expr">${formatMathNotation(v)}</td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        `);
      }
    }
    if (tab.table) {
      parts.push(`
        <div class="formula-card">
          <div class="formula-table-wrap">
            <table class="formula-table">
              <thead>
                <tr>
                  ${tab.table.headers.map((h) => `<th>${formatMathNotation(h)}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${tab.table.rows
                  .map(
                    (row) => `
                    <tr>
                      ${row.map((cell, ci) => `<td class="${ci > 0 ? "formula-kv-expr" : "formula-kv-name"}">${formatMathNotation(cell)}</td>`).join("")}
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `);
    }
    elFormulaBody.innerHTML = parts.join("");
  }

  function openFormulaModal() {
    renderFormulaModal();
    elFormulaModal.classList.remove("hidden");
  }

  function closeFormulaModal() {
    elFormulaModal.classList.add("hidden");
  }

  // ==================== EVENT LISTENERS ====================
  elTabProblems.addEventListener("click", () => {
    if (activeKind === "problem") return;
    activeKind = "problem";
    const list = getFilteredItems();
    if (!ITEM_MAP.get(activeId) || ITEM_MAP.get(activeId).kind !== "problem") {
      activeId = ITEM_MAP.has("p6.6") ? "p6.6" : (list[0] && list[0].id) || "p6.1";
    }
    solImgExpandedForCurrent = Boolean(persisted.autoExpandSolImg);
    solGuideExpandedForCurrent = Boolean(persisted.autoExpandSolGuide);
    hintExpandedForCurrent = false;
    rawScanExpandedForCurrent = false;
    zhExpandedForCurrent = Boolean(persisted.globalShowZh);
    renderAll();
  });

  elTabExamples.addEventListener("click", () => {
    if (activeKind === "example") return;
    activeKind = "example";
    const list = getFilteredItems();
    activeId = (list[0] && list[0].id) || "ex6.1";
    solImgExpandedForCurrent = Boolean(persisted.autoExpandSolImg);
    solGuideExpandedForCurrent = Boolean(persisted.autoExpandSolGuide);
    hintExpandedForCurrent = false;
    rawScanExpandedForCurrent = false;
    zhExpandedForCurrent = Boolean(persisted.globalShowZh);
    renderAll();
  });

  if (elTabMidterm1) {
    elTabMidterm1.addEventListener("click", () => {
      if (activeKind === "midterm1") return;
      activeKind = "midterm1";
      const list = getFilteredItems();
      activeId = (list[0] && list[0].id) || "m1.1";
      solImgExpandedForCurrent = Boolean(persisted.autoExpandSolImg);
      solGuideExpandedForCurrent = Boolean(persisted.autoExpandSolGuide);
      hintExpandedForCurrent = false;
      rawScanExpandedForCurrent = false;
      zhExpandedForCurrent = Boolean(persisted.globalShowZh);
      renderAll();
    });
  }

  if (elTabConfigs) {
    elTabConfigs.addEventListener("click", () => {
      if (activeKind === "configs") return;
      activeKind = "configs";
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (elBtnGlobalZh) {
    elBtnGlobalZh.addEventListener("click", () => {
      persisted.globalShowZh = !persisted.globalShowZh;
      zhExpandedForCurrent = persisted.globalShowZh;
      saveState();
      renderAll();
    });
  }

  if (elBtnAutoSolImg) {
    elBtnAutoSolImg.addEventListener("click", () => {
      persisted.autoExpandSolImg = !persisted.autoExpandSolImg;
      solImgExpandedForCurrent = persisted.autoExpandSolImg;
      saveState();
      renderAll();
    });
  }

  if (elBtnAutoSolGuide) {
    elBtnAutoSolGuide.addEventListener("click", () => {
      persisted.autoExpandSolGuide = !persisted.autoExpandSolGuide;
      solGuideExpandedForCurrent = persisted.autoExpandSolGuide;
      saveState();
      renderAll();
    });
  }

  if (elBtnToggleTheme) {
    elBtnToggleTheme.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  elBtnDrawerOpen.addEventListener("click", () => {
    setDrawerOpen(!elSidebar.classList.contains("open"));
  });
  elBtnDrawerClose.addEventListener("click", () => setDrawerOpen(false));
  elDrawerBackdrop.addEventListener("click", () => setDrawerOpen(false));

  elSearchInput.addEventListener("input", () => {
    filters.search = elSearchInput.value;
    renderAll();
  });

  elSectionPills.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-section]");
    if (!btn) return;
    filters.section = btn.dataset.section;
    for (const p of elSectionPills.querySelectorAll(".f-pill")) {
      p.classList.toggle("active", p === btn);
    }
    renderAll();
  });

  elStatusPills.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-status]");
    if (!btn) return;
    filters.status = btn.dataset.status;
    for (const p of elStatusPills.querySelectorAll(".f-pill")) {
      p.classList.toggle("active", p === btn);
    }
    renderAll();
  });

  elTagPills.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tag]");
    if (!btn) return;
    const tag = btn.dataset.tag;
    if (filters.tags.has(tag)) filters.tags.delete(tag);
    else filters.tags.add(tag);
    btn.classList.toggle("active", filters.tags.has(tag));
    renderAll();
  });

  elNumberGrid.addEventListener("click", (e) => {
    const cfgBtn = e.target.closest("[data-config-group]");
    if (cfgBtn) {
      activeConfigGroup = cfgBtn.dataset.configGroup;
      renderAll();
      setDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const btn = e.target.closest("[data-id]");
    if (!btn) return;
    selectItem(btn.dataset.id);
  });

  elBtnResetFilters.addEventListener("click", () => {
    filters.search = "";
    filters.section = "all";
    filters.status = "all";
    filters.tags.clear();
    elSearchInput.value = "";
    for (const p of elSectionPills.querySelectorAll(".f-pill")) p.classList.toggle("active", p.dataset.section === "all");
    for (const p of elStatusPills.querySelectorAll(".f-pill")) p.classList.toggle("active", p.dataset.status === "all");
    for (const p of elTagPills.querySelectorAll(".f-pill")) p.classList.remove("active");
    renderAll();
  });

  function setFigureZoom(frame, nextScale, focusPoint) {
    if (!frame) return;
    const viewport = frame.querySelector(".figure-viewport");
    const img = viewport && viewport.querySelector("img");
    if (!viewport || !img) return;

    const clamped = Math.min(3, Math.max(1, Math.round(nextScale * 100) / 100));
    const prevScale = Number(frame.dataset.zoom || "1");
    let ratioX = 0.5;
    let ratioY = 0.5;
    let relX = viewport.clientWidth / 2;
    let relY = viewport.clientHeight / 2;

    if (prevScale > 1 && viewport.scrollWidth > 0 && viewport.scrollHeight > 0) {
      const vpRect = viewport.getBoundingClientRect();
      relX = focusPoint ? Math.min(Math.max(focusPoint.clientX - vpRect.left, 0), viewport.clientWidth) : viewport.clientWidth / 2;
      relY = focusPoint ? Math.min(Math.max(focusPoint.clientY - vpRect.top, 0), viewport.clientHeight) : viewport.clientHeight / 2;
      ratioX = (viewport.scrollLeft + relX) / viewport.scrollWidth;
      ratioY = (viewport.scrollTop + relY) / viewport.scrollHeight;
    } else if (focusPoint) {
      const vpRect = viewport.getBoundingClientRect();
      if (vpRect.width > 0 && vpRect.height > 0) {
        ratioX = Math.min(Math.max((focusPoint.clientX - vpRect.left) / vpRect.width, 0), 1);
        ratioY = Math.min(Math.max((focusPoint.clientY - vpRect.top) / vpRect.height, 0), 1);
      }
    }

    frame.dataset.zoom = String(clamped);
    const zoomed = clamped > 1.001;
    frame.classList.toggle("is-zoomed", zoomed);
    img.style.width = zoomed ? `${Math.round(clamped * 100)}%` : "";

    if (zoomed) {
      const targetLeft = Math.max(0, ratioX * viewport.scrollWidth - relX);
      const targetTop = Math.max(0, ratioY * viewport.scrollHeight - relY);
      viewport.scrollLeft = targetLeft;
      viewport.scrollTop = targetTop;
    } else {
      viewport.scrollLeft = 0;
      viewport.scrollTop = 0;
    }

    const pctEl = frame.querySelector(".fig-z-pct");
    const outBtn = frame.querySelector('[data-fig-zoom="out"]');
    const inBtn = frame.querySelector('[data-fig-zoom="in"]');
    const resetBtn = frame.querySelector('[data-fig-zoom="reset"]');
    if (pctEl) pctEl.textContent = `${Math.round(clamped * 100)}%`;
    if (outBtn) outBtn.disabled = clamped <= 1.001;
    if (inBtn) inBtn.disabled = clamped >= 2.999;
    if (resetBtn) resetBtn.classList.toggle("hidden", !zoomed);
  }

  elFocusContent.addEventListener("pointerdown", (e) => {
    const resizer = e.target.closest("#split-resizer");
    if (resizer) {
      const splitEl = resizer.closest(".study-split");
      if (!splitEl) return;
      e.preventDefault();
      activeSplitDrag = {
        pointerId: e.pointerId,
        resizer,
        splitEl,
      };
      document.body.classList.add("is-split-resizing");
      if (resizer.setPointerCapture) {
        try {
          resizer.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture errors
        }
      }
      return;
    }

    if (e.target.closest("[data-fig-zoom]")) return;
    const viewport = e.target.closest(".figure-viewport");
    if (viewport) {
      const frame = viewport.closest(".figure-frame");
      if (frame && frame.classList.contains("is-zoomed")) {
        e.preventDefault();
        activeFigurePan = {
          pointerId: e.pointerId,
          viewport,
          startX: e.clientX,
          startY: e.clientY,
          scrollLeft: viewport.scrollLeft,
          scrollTop: viewport.scrollTop,
          moved: false,
        };
        viewport.classList.add("is-panning");
        if (viewport.setPointerCapture) {
          try {
            viewport.setPointerCapture(e.pointerId);
          } catch {
            // Ignore capture errors
          }
        }
      }
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (activeSplitDrag && e.pointerId === activeSplitDrag.pointerId) {
      const rect = activeSplitDrag.splitEl.getBoundingClientRect();
      if (rect.width > 0) {
        const resizerHalf = 9;
        const pct = clampSplitRatio(((e.clientX - rect.left - resizerHalf) / rect.width) * 100);
        persisted.splitRatio = pct;
        activeSplitDrag.splitEl.style.setProperty("--split-left", `${pct}%`);
        activeSplitDrag.resizer.setAttribute("aria-valuenow", String(Math.round(pct)));
      }
      return;
    }

    if (activeFigurePan && e.pointerId === activeFigurePan.pointerId) {
      const dx = e.clientX - activeFigurePan.startX;
      const dy = e.clientY - activeFigurePan.startY;
      if (!activeFigurePan.moved && Math.hypot(dx, dy) > 4) {
        activeFigurePan.moved = true;
      }
      if (activeFigurePan.moved) {
        activeFigurePan.viewport.scrollLeft = activeFigurePan.scrollLeft - dx;
        activeFigurePan.viewport.scrollTop = activeFigurePan.scrollTop - dy;
      }
    }
  });

  function finishPointerInteractions(e) {
    if (activeSplitDrag && (!e || e.pointerId === activeSplitDrag.pointerId)) {
      document.body.classList.remove("is-split-resizing");
      activeSplitDrag = null;
      saveState({ touch: false });
    }
    if (activeFigurePan && (!e || e.pointerId === activeFigurePan.pointerId)) {
      if (activeFigurePan.moved) {
        suppressNextViewportClick = true;
      }
      activeFigurePan.viewport.classList.remove("is-panning");
      activeFigurePan = null;
    }
  }

  window.addEventListener("pointerup", finishPointerInteractions);
  window.addEventListener("pointercancel", finishPointerInteractions);

  elFocusContent.addEventListener("dblclick", (e) => {
    const resizer = e.target.closest("#split-resizer");
    if (!resizer) return;
    const splitEl = resizer.closest(".study-split");
    persisted.splitRatio = 46;
    if (splitEl) splitEl.style.setProperty("--split-left", "46%");
    resizer.setAttribute("aria-valuenow", "46");
    saveState({ touch: false });
  });

  elFocusContent.addEventListener("keydown", (e) => {
    const resizer = e.target.closest("#split-resizer");
    if (!resizer) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    e.stopPropagation();
    const delta = e.key === "ArrowLeft" ? -3 : 3;
    const next = clampSplitRatio(persisted.splitRatio + delta);
    persisted.splitRatio = next;
    const splitEl = resizer.closest(".study-split");
    if (splitEl) splitEl.style.setProperty("--split-left", `${next}%`);
    resizer.setAttribute("aria-valuenow", String(Math.round(next)));
    saveState({ touch: false });
  });

  elFocusContent.addEventListener("click", (e) => {
    const cfgGroupBtn = e.target.closest("[data-config-group]");
    if (cfgGroupBtn) {
      activeConfigGroup = cfgGroupBtn.dataset.configGroup;
      renderAll();
      return;
    }

    const cfgLayoutBtn = e.target.closest("#btn-toggle-config-layout");
    if (cfgLayoutBtn) {
      configCompareLayout = configCompareLayout === "side" ? "stack" : "side";
      renderConfigsWorkspace();
      return;
    }

    const jumpProbBtn = e.target.closest("[data-jump-prob]");
    if (jumpProbBtn) {
      selectItem(jumpProbBtn.dataset.jumpProb, { closeDrawer: true });
      return;
    }

    const figZoomBtn = e.target.closest("[data-fig-zoom]");
    if (figZoomBtn) {
      const frame = figZoomBtn.closest(".figure-frame");
      const current = Number((frame && frame.dataset.zoom) || "1");
      const action = figZoomBtn.dataset.figZoom;
      if (action === "in") setFigureZoom(frame, current + 0.2);
      else if (action === "out") setFigureZoom(frame, current - 0.2);
      else setFigureZoom(frame, 1);
      return;
    }

    const viewport = e.target.closest(".figure-viewport");
    if (viewport) {
      if (suppressNextViewportClick) {
        suppressNextViewportClick = false;
        return;
      }
      const frame = viewport.closest(".figure-frame");
      const current = Number((frame && frame.dataset.zoom) || "1");
      const nextScale = current >= 1.799 ? 1 : Math.min(1.8, Math.round((current + 0.2) * 100) / 100);
      setFigureZoom(frame, nextScale, { clientX: e.clientX, clientY: e.clientY });
      return;
    }

    const pickBtn = e.target.closest(".m-pick-btn");
    if (pickBtn) {
      setStatus(activeId, pickBtn.dataset.status);
      return;
    }

    const subBtn = e.target.closest("[data-subpart]");
    if (subBtn) {
      activeSubpartByItem.set(activeId, subBtn.dataset.subpart);
      renderFocusCard(getFilteredItems());
      return;
    }

    const subStepBtn = e.target.closest("[data-subpart-step]");
    if (subStepBtn) {
      const item = ITEM_MAP.get(activeId);
      if (item && Array.isArray(item.subparts) && item.subparts.length > 0) {
        const delta = Number(subStepBtn.dataset.subpartStep) || 0;
        const curKey = getActiveSubpartKey(item);
        const curIdx = item.subparts.findIndex((s) => s.key === curKey);
        let nextIdx = curIdx === -1 ? (delta > 0 ? 0 : item.subparts.length - 1) : curIdx + delta;
        nextIdx = Math.max(0, Math.min(item.subparts.length - 1, nextIdx));
        activeSubpartByItem.set(activeId, item.subparts[nextIdx].key);
        renderFocusCard(getFilteredItems());
      }
      return;
    }

    const zhBtn = e.target.closest("#btn-toggle-zh");
    if (zhBtn) {
      zhExpandedForCurrent = !zhExpandedForCurrent;
      renderAll();
      return;
    }

    const hintBtn = e.target.closest("#btn-toggle-hint");
    if (hintBtn) {
      hintExpandedForCurrent = !hintExpandedForCurrent;
      renderAll();
      return;
    }

    const rawScanBtn = e.target.closest("#btn-toggle-raw-scan");
    if (rawScanBtn) {
      rawScanExpandedForCurrent = !rawScanExpandedForCurrent;
      renderAll();
      return;
    }

    const solImgBtn = e.target.closest("#btn-toggle-sol-img");
    if (solImgBtn) {
      solImgExpandedForCurrent = !solImgExpandedForCurrent;
      renderAll();
      return;
    }

    const solGuideBtn = e.target.closest("#btn-toggle-sol-guide");
    if (solGuideBtn) {
      solGuideExpandedForCurrent = !solGuideExpandedForCurrent;
      renderAll();
      return;
    }

    const solLayoutBtn = e.target.closest("#btn-toggle-sol-layout");
    if (solLayoutBtn) {
      persisted.solutionLayout = persisted.solutionLayout === "stack" ? "side" : "stack";
      saveState({ touch: false });
      renderAll();
      return;
    }

    const zoomBtn = e.target.closest("[data-zoom-src]");
    if (zoomBtn) {
      openLightbox(zoomBtn.dataset.zoomSrc, zoomBtn.dataset.zoomCaption);
      return;
    }

    const backSampleBtn = e.target.closest("#btn-back-to-sample");
    if (backSampleBtn) {
      selectItem("p6.6", { closeDrawer: false });
    }
  });

  elBtnPrev.addEventListener("click", () => stepRelative(-1));
  elBtnNext.addEventListener("click", () => stepRelative(1));

  // Lightbox controls
  elLbZoomIn.addEventListener("click", () => {
    lbZoomScale = Math.min(3, +(lbZoomScale + 0.2).toFixed(2));
    applyLightboxZoom();
  });

  elLbZoomOut.addEventListener("click", () => {
    lbZoomScale = Math.max(1, +(lbZoomScale - 0.2).toFixed(2));
    applyLightboxZoom();
  });

  elLbZoomFit.addEventListener("click", () => {
    lbZoomScale = 1;
    applyLightboxZoom();
  });

  elLightboxImg.addEventListener("dblclick", () => {
    lbZoomScale = lbZoomScale > 1 ? 1 : 1.8;
    applyLightboxZoom();
  });

  elLbClose.addEventListener("click", closeLightbox);
  elLightboxModal.addEventListener("click", (e) => {
    if (e.target.dataset.closeModal === "lightbox") closeLightbox();
  });

  // Formula Modal controls
  elBtnOpenFormulas.addEventListener("click", openFormulaModal);
  elBtnCloseFormulas.addEventListener("click", closeFormulaModal);
  elFormulaModal.addEventListener("click", (e) => {
    if (e.target.dataset.closeModal === "formula") closeFormulaModal();
  });
  elFormulaTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ftab]");
    if (!btn) return;
    activeFormulaTabId = btn.dataset.ftab;
    renderFormulaModal();
  });

  // Keyboard shortcuts (ignored inside inputs or open modals)
  document.addEventListener("keydown", (e) => {
    const lightboxOpen = !elLightboxModal.classList.contains("hidden");
    const formulaOpen = !elFormulaModal.classList.contains("hidden");

    if (e.key === "Escape") {
      if (lightboxOpen) {
        closeLightbox();
        return;
      }
      if (formulaOpen) {
        closeFormulaModal();
        return;
      }
      if (elSidebar.classList.contains("open")) {
        setDrawerOpen(false);
        return;
      }
    }

    if (lightboxOpen || formulaOpen) return;

    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepRelative(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepRelative(1);
    } else if (e.key === " ") {
      if (activeKind === "configs") return;
      const item = ITEM_MAP.get(activeId);
      if (item && item.ready) {
        e.preventDefault();
        const next = !(solImgExpandedForCurrent || solGuideExpandedForCurrent);
        solImgExpandedForCurrent = next;
        solGuideExpandedForCurrent = next;
        renderAll();
      }
    } else if (e.key === "t" || e.key === "T") {
      if (activeKind === "configs") return;
      const item = ITEM_MAP.get(activeId);
      if (item && item.zhTranslation) {
        zhExpandedForCurrent = !zhExpandedForCurrent;
        renderAll();
      }
    } else if (e.key === "[") {
      if (window.innerWidth > 960) {
        persisted.sidebarCollapsed = !persisted.sidebarCollapsed;
        saveState({ touch: false });
        applySidebarState();
      }
    } else if (activeKind === "configs") {
      return;
    } else if (e.key === "1") {
      setStatus(activeId, "unseen");
    } else if (e.key === "2") {
      setStatus(activeId, "review");
    } else if (e.key === "3") {
      setStatus(activeId, "mastered");
    } else if (e.key === "4") {
      setStatus(activeId, "wtf");
    }
  });

  if (window.NCHUCloudSync) {
    window.NCHUCloudSync.register({
      appKey: "electronics_ch6",
      storageKeys: [STORAGE_KEY],
      readLocal: readCloudPayload,
      merge: mergeCloudState,
      applyMerged: applyCloudState,
      clearLocal: clearCloudLocalState,
    });
  }

  // Sync theme button state with <head> initializer & render initial UI
  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", { persist: false });
  renderAll();
})();
