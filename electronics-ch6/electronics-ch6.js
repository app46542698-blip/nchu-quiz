(() => {
  "use strict";

  const DATA = window.ELECTRONICS_CH6_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "nchu_electronics_ch6_v1";

  const ALL_BY_KIND = {
    problem: DATA.problems || [],
    example: DATA.examples || [],
  };

  const ITEM_MAP = new Map();
  [...ALL_BY_KIND.problem, ...ALL_BY_KIND.example].forEach((item) => {
    ITEM_MAP.set(item.id, item);
  });

  const DEFAULT_ID = DATA.meta && DATA.meta.defaultId ? DATA.meta.defaultId : "p6.1";

  // ==================== STATE ====================
  let persisted = loadState();
  let activeId = ITEM_MAP.has(persisted.lastItemId) ? persisted.lastItemId : DEFAULT_ID;
  let activeKind = (ITEM_MAP.get(activeId) && ITEM_MAP.get(activeId).kind) || "problem";
  let filters = {
    search: "",
    section: "all",
    status: "all",
    tags: new Set(),
  };
  let solutionExpandedForCurrent = Boolean(persisted.autoExpandSolution);
  let hintExpandedForCurrent = false;
  let activeFormulaTabId = DATA.formulaSheet.tabs[0].id;
  let lbZoomScale = 1; // 1 means fit-to-screen

  function defaultState() {
    return {
      statuses: {}, // { [id]: "unseen" | "review" | "mastered" }
      autoExpandSolution: false,
      lastItemId: DEFAULT_ID,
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
            if (ITEM_MAP.has(id) && (val === "unseen" || val === "review" || val === "mastered")) {
              st.statuses[id] = val;
            }
          }
        }
        st.autoExpandSolution = Boolean(parsed.autoExpandSolution);
        if (typeof parsed.lastItemId === "string" && ITEM_MAP.has(parsed.lastItemId)) {
          st.lastItemId = parsed.lastItemId;
        }
      }
      return st;
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      persisted.lastItemId = activeId;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getStatus(id) {
    return persisted.statuses[id] || "unseen";
  }

  function setStatus(id, status) {
    if (status === "unseen") {
      delete persisted.statuses[id];
    } else {
      persisted.statuses[id] = status;
    }
    saveState();
    renderAll();
  }

  // ==================== DOM REFS ====================
  const elTabProblems = document.getElementById("tab-problems");
  const elTabExamples = document.getElementById("tab-examples");
  const elToggleAutoExpand = document.getElementById("toggle-auto-expand");
  const elBtnOpenFormulas = document.getElementById("btn-open-formulas");

  const elSidebar = document.getElementById("sidebar-nav");
  const elDrawerBackdrop = document.getElementById("drawer-backdrop");
  const elBtnDrawerOpen = document.getElementById("btn-drawer-open");
  const elBtnDrawerClose = document.getElementById("btn-drawer-close");

  const elProgressTitle = document.getElementById("sidebar-progress-title");
  const elMasteredPct = document.getElementById("sidebar-mastered-pct");
  const elProgressFill = document.getElementById("sidebar-progress-fill");
  const elCntMastered = document.getElementById("cnt-mastered");
  const elCntReview = document.getElementById("cnt-review");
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
        const hay = `${item.number} ${item.displayTitle || ""} ${item.keywords || ""} ${(item.topics || []).join(" ")} ${(item.devices || []).join(" ")}`.toLowerCase();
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

  // ==================== RENDERING ====================
  function renderProgress() {
    const list = ALL_BY_KIND[activeKind] || [];
    let mastered = 0;
    let review = 0;
    let unseen = 0;
    for (const item of list) {
      const st = getStatus(item.id);
      if (st === "mastered") mastered++;
      else if (st === "review") review++;
      else unseen++;
    }
    const pct = list.length ? Math.round((mastered / list.length) * 100) : 0;
    elProgressTitle.textContent = activeKind === "problem" ? "習題複習進度（137 題）" : "課本例題進度（12 題）";
    elMasteredPct.textContent = `${pct}%`;
    elProgressFill.style.width = `${pct}%`;
    elCntMastered.textContent = mastered;
    elCntReview.textContent = review;
    elCntUnseen.textContent = unseen;
  }

  function renderSidebarGrid(filtered) {
    const isProb = activeKind === "problem";
    elSectionFilterGroup.classList.toggle("hidden", !isProb);
    elTagFilterGroup.classList.toggle("hidden", !isProb);

    const readyCount = filtered.filter((x) => x.ready).length;
    elGridMatchSummary.textContent = `符合 ${filtered.length} 題（已收錄 ${readyCount} 題）`;

    if (filtered.length === 0) {
      elNumberGrid.innerHTML = `<p style="font-size:0.84rem;color:var(--text-muted);margin:6px 0;">沒有符合目前篩選條件的題目。</p>`;
      return;
    }

    if (!isProb) {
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
      <button class="num-btn ${activeCls} ${readyCls}" data-id="${item.id}" type="button" title="${escapeHtml(titleTip)}">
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
    const secLabel = secObj ? `Section ${secObj.code} · ${secObj.title}（${secObj.zhTitle}）` : "";
    const st = getStatus(item.id);
    const titleText = item.kind === "example" ? `Example ${item.number}` : `Problem ${item.number}`;

    const badges = [];
    if (item.essential) badges.push(`<span class="pill pill-green">綠字必考題</span>`);
    if (item.design) badges.push(`<span class="pill pill-amber">設計題 D</span>`);
    if (item.difficulty > 0) badges.push(`<span class="pill pill-amber">難度 ${"*".repeat(item.difficulty)}</span>`);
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
    const probImgHtml = (item.problemImages || [])
      .map(
        (img) => `
          <figure class="figure-frame">
            <button class="figure-img-btn" data-zoom-src="${escapeHtml(img.src)}" data-zoom-caption="${escapeHtml(img.caption)}" type="button">
              <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}">
              <span class="zoom-chip">🔍 點擊放大</span>
            </button>
            <figcaption class="figure-caption">${escapeHtml(img.caption)}</figcaption>
          </figure>
        `
      )
      .join("");

    const solImgHtml = (item.solutionImages || [])
      .map(
        (img) => `
          <figure class="figure-frame">
            <button class="figure-img-btn" data-zoom-src="${escapeHtml(img.src)}" data-zoom-caption="${escapeHtml(img.caption)}" type="button">
              <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}">
              <span class="zoom-chip">🔍 點擊放大</span>
            </button>
            <figcaption class="figure-caption">${escapeHtml(img.caption)}</figcaption>
          </figure>
        `
      )
      .join("");

    const stepsHtml = (item.zhGuide && item.zhGuide.steps ? item.zhGuide.steps : [])
      .map(
        (step) => `
          <div class="step-card">
            <div class="step-title">${step.title}</div>
            <div class="step-body">${step.html}</div>
          </div>
        `
      )
      .join("");

    const pitfallsHtml = (item.zhGuide && item.zhGuide.pitfalls && item.zhGuide.pitfalls.length > 0)
      ? `
        <div class="pitfalls-box">
          <div class="pitfalls-title">⚡ 考點與易錯提醒</div>
          <ul class="pitfalls-list">
            ${item.zhGuide.pitfalls.map((p) => `<li>${p}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    const bodyHtml = `
      ${headerHtml}

      <!-- Problem Statement Card -->
      <section class="card" aria-label="題目區">
        <div class="card-section-head">
          <h3 class="card-section-title">📘 原書題目與電路圖</h3>
          <span style="font-size:0.78rem;color:var(--text-muted);">點擊圖片可放大檢視</span>
        </div>

        <div class="image-grid">
          ${probImgHtml}
        </div>

        <div class="zh-box">
          <div class="zh-box-label">繁體中文題意</div>
          <p class="zh-box-text">${item.zhTranslation}</p>
        </div>

        ${
          item.zhHint
            ? `
            <div class="hint-toggle-row">
              <button id="btn-toggle-hint" class="btn btn-outline btn-sm" type="button" aria-expanded="${hintExpandedForCurrent}">
                ${hintExpandedForCurrent ? "隱藏解題提示" : "💡 查看解題提示（不破梗答案）"}
              </button>
            </div>
            <div id="hint-box" class="hint-box ${hintExpandedForCurrent ? "" : "hidden"}">
              ${item.zhHint}
            </div>
          `
            : ""
        }
      </section>

      <!-- Solution Card -->
      <section class="card" aria-label="解答區">
        <div class="solution-bar">
          <button id="btn-toggle-solution" class="btn ${solutionExpandedForCurrent ? "btn-outline" : "btn-primary"} btn-reveal-sol" type="button" aria-expanded="${solutionExpandedForCurrent}">
            ${solutionExpandedForCurrent ? "▲ 收合官方解答與導讀" : "▼ 展開官方解答與解題導讀"}
          </button>
          ${
            solutionExpandedForCurrent && item.zhGuide && item.zhGuide.finalAnswer
              ? `<span class="final-ans-pill">最終答案：${escapeHtml(item.zhGuide.finalAnswer)}</span>`
              : `<span style="font-size:0.82rem;color:var(--text-muted);">預設遮蔽解答，先自行列式後再展開對照</span>`
          }
        </div>

        <div id="solution-body" class="solution-body ${solutionExpandedForCurrent ? "" : "hidden"}">
          <div>
            <h4 class="subblock-title">1. 官方解答手冊原圖（確保公式與數值零誤差）</h4>
            <div class="image-grid">
              ${solImgHtml}
            </div>
          </div>

          <div>
            <h4 class="subblock-title">2. 繁體中文解題重點導讀</h4>
            ${
              item.zhGuide && item.zhGuide.concept
                ? `<div class="guide-concept"><b>核心觀念：</b>${item.zhGuide.concept}</div>`
                : ""
            }
            <div class="guide-steps">${stepsHtml}</div>
            ${pitfallsHtml}
          </div>
        </div>
      </section>
    `;

    elFocusContent.innerHTML = bodyHtml;
    updateNavBar(filtered, item);
  }

  function updateNavBar(filtered, item) {
    const idx = filtered.findIndex((x) => x.id === item.id);
    const label = item.kind === "example" ? `Example ${item.number}` : `Problem ${item.number}`;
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

  function renderAll() {
    elTabProblems.classList.toggle("active", activeKind === "problem");
    elTabProblems.setAttribute("aria-selected", String(activeKind === "problem"));
    elTabExamples.classList.toggle("active", activeKind === "example");
    elTabExamples.setAttribute("aria-selected", String(activeKind === "example"));
    elToggleAutoExpand.checked = Boolean(persisted.autoExpandSolution);

    const filtered = getFilteredItems();
    renderProgress();
    renderSidebarGrid(filtered);
    renderFocusCard(filtered);
  }

  // ==================== NAVIGATION ====================
  function selectItem(id, { closeDrawer = true } = {}) {
    if (!ITEM_MAP.has(id)) return;
    const item = ITEM_MAP.get(id);
    activeKind = item.kind;
    activeId = id;
    solutionExpandedForCurrent = Boolean(persisted.autoExpandSolution);
    hintExpandedForCurrent = false;
    saveState();
    renderAll();
    if (closeDrawer) setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stepRelative(delta) {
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
      parts.push(`<p class="formula-note">${escapeHtml(tab.note)}</p>`);
    }
    if (tab.cards) {
      for (const card of tab.cards) {
        parts.push(`
          <div class="formula-card">
            <h3 class="formula-card-title">${escapeHtml(card.title)}</h3>
            <div class="formula-table-wrap">
              <table class="formula-table">
                <tbody>
                  ${card.rows
                    .map(
                      ([k, v]) => `
                      <tr>
                        <td class="formula-kv-name">${escapeHtml(k)}</td>
                        <td class="formula-kv-expr">${escapeHtml(v)}</td>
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
                  ${tab.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${tab.table.rows
                  .map(
                    (row) => `
                    <tr>
                      ${row.map((cell, ci) => `<td class="${ci > 0 ? "formula-kv-expr" : "formula-kv-name"}">${escapeHtml(cell)}</td>`).join("")}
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
    solutionExpandedForCurrent = Boolean(persisted.autoExpandSolution);
    hintExpandedForCurrent = false;
    renderAll();
  });

  elTabExamples.addEventListener("click", () => {
    if (activeKind === "example") return;
    activeKind = "example";
    const list = getFilteredItems();
    activeId = (list[0] && list[0].id) || "ex6.1";
    solutionExpandedForCurrent = Boolean(persisted.autoExpandSolution);
    hintExpandedForCurrent = false;
    renderAll();
  });

  elToggleAutoExpand.addEventListener("change", () => {
    persisted.autoExpandSolution = elToggleAutoExpand.checked;
    solutionExpandedForCurrent = persisted.autoExpandSolution;
    saveState();
    renderAll();
  });

  elBtnDrawerOpen.addEventListener("click", () => setDrawerOpen(true));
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

  elFocusContent.addEventListener("click", (e) => {
    const pickBtn = e.target.closest(".m-pick-btn");
    if (pickBtn) {
      setStatus(activeId, pickBtn.dataset.status);
      return;
    }

    const hintBtn = e.target.closest("#btn-toggle-hint");
    if (hintBtn) {
      hintExpandedForCurrent = !hintExpandedForCurrent;
      renderAll();
      return;
    }

    const solBtn = e.target.closest("#btn-toggle-solution");
    if (solBtn) {
      solutionExpandedForCurrent = !solutionExpandedForCurrent;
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
    lbZoomScale = Math.min(3, +(lbZoomScale === 1 ? 1.5 : lbZoomScale + 0.35).toFixed(2));
    applyLightboxZoom();
  });

  elLbZoomOut.addEventListener("click", () => {
    lbZoomScale = Math.max(1, +(lbZoomScale - 0.35).toFixed(2));
    applyLightboxZoom();
  });

  elLbZoomFit.addEventListener("click", () => {
    lbZoomScale = 1;
    applyLightboxZoom();
  });

  elLightboxImg.addEventListener("dblclick", () => {
    lbZoomScale = lbZoomScale > 1 ? 1 : 1.75;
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
      const item = ITEM_MAP.get(activeId);
      if (item && item.ready) {
        e.preventDefault();
        solutionExpandedForCurrent = !solutionExpandedForCurrent;
        renderAll();
      }
    } else if (e.key === "1") {
      setStatus(activeId, "unseen");
    } else if (e.key === "2") {
      setStatus(activeId, "review");
    } else if (e.key === "3") {
      setStatus(activeId, "mastered");
    }
  });

  // Initial render (default to p6.6 so prototype showcases the complete sample immediately)
  renderAll();
})();
