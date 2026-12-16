(() => {
  "use strict";

  const FIREBASE_SDK_VERSION = "11.6.0";
  const OWNER_UID_KEY = "nchu_sync_owner_uid";
  const THEME_KEY = "nchu_study_theme";
  const THEME_TS_KEY = "nchu_study_theme_updated_at";
  const ALL_PROGRESS_KEYS = [
    "nchu_electronics_ch6_v1",
    "nchu_multi_quiz_v2",
    "nchu_nutrition_quiz_v1",
    THEME_TS_KEY,
    OWNER_UID_KEY,
  ];

  const adapters = new Map(); // appKey -> adapter
  const syncedApps = new Set();
  const unsubByApp = new Map();
  const debounceTimers = new Map();
  const dirtyApps = new Set();

  let fb = null; // { app, auth, db, modAuth, modFs, provider }
  let fbInitPromise = null;
  let currentUser = null;
  let syncStatus = "signed_out"; // signed_out | unconfigured | syncing | synced | offline | error
  let lastSyncAt = 0;
  let lastErrorMsg = "";
  let isApplyingRemote = false;
  let menuOpen = false;
  let toastTimer = null;

  function getConfig() {
    return window.NCHU_FIREBASE_CONFIG || {};
  }

  function isConfigured() {
    const cfg = getConfig();
    return Boolean(
      cfg &&
        typeof cfg.apiKey === "string" &&
        cfg.apiKey.trim() &&
        typeof cfg.projectId === "string" &&
        cfg.projectId.trim()
    );
  }

  function isRestrictedWebView() {
    const ua = navigator.userAgent || "";
    return /Line\/|FBAN|FBAV|Instagram|MicroMessenger/i.test(ua);
  }

  function deepEqual(a, b) {
    if (a === b) return true;
    if (a === null || b === null || typeof a !== typeof b) return false;
    if (typeof a !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i += 1) {
        if (!deepEqual(a[i], b[i])) return false;
      }
      return true;
    }
    const keysA = Object.keys(a).filter((k) => a[k] !== undefined);
    const keysB = Object.keys(b).filter((k) => b[k] !== undefined);
    if (keysA.length !== keysB.length) return false;
    for (const k of keysA) {
      if (!Object.prototype.hasOwnProperty.call(b, k) || !deepEqual(a[k], b[k])) return false;
    }
    return true;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg, duration = 4200) {
    let el = document.getElementById("nchu-sync-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "nchu-sync-toast";
      el.className = "sync-toast hidden";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add("hidden");
    }, duration);
  }

  function dispatchSyncEvent(appKey) {
    window.dispatchEvent(
      new CustomEvent("nchu-sync-updated", {
        detail: {
          appKey: appKey || null,
          uid: currentUser ? currentUser.uid : null,
        },
      })
    );
  }

  // ==================== BUILT-IN GLOBAL THEME ADAPTER ====================
  function readThemeLocal() {
    let theme = "light";
    let updatedAt = 0;
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === "dark" || t === "light") theme = t;
      else if (document.documentElement.dataset.theme === "dark") theme = "dark";
      updatedAt = Number(localStorage.getItem(THEME_TS_KEY) || "0") || 0;
    } catch {
      theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    }
    return { theme, updatedAt };
  }

  function applyThemeMerged(merged) {
    if (!merged || (merged.theme !== "dark" && merged.theme !== "light")) return;
    const isDark = merged.theme === "dark";
    if (isDark) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0c0c0d" : "#1E6B52");

    try {
      localStorage.setItem(THEME_KEY, merged.theme);
      localStorage.setItem(THEME_TS_KEY, String(Number(merged.updatedAt) || 0));
    } catch {
      // Ignore storage errors
    }

    const label = isDark ? "切換淺色模式" : "切換深色模式";
    const icon = isDark ? "☀️" : "🌙";
    ["#btn-toggle-theme", "#btn-portal-theme", "[data-theme-toggle]"].forEach((sel) => {
      document.querySelectorAll(sel).forEach((btn) => {
        btn.textContent = icon;
        btn.setAttribute("aria-pressed", String(isDark));
        btn.title = label;
        btn.setAttribute("aria-label", label);
      });
    });
  }

  adapters.set("global", {
    appKey: "global",
    storageKeys: [THEME_TS_KEY],
    readLocal: readThemeLocal,
    merge(local, remote) {
      if (!local) return remote ? { theme: remote.theme === "dark" ? "dark" : "light", updatedAt: Number(remote.updatedAt) || 0 } : readThemeLocal();
      if (!remote) return local;
      const lTs = Number(local.updatedAt) || 0;
      const rTs = Number(remote.updatedAt) || 0;
      return rTs >= lTs
        ? { theme: remote.theme === "dark" ? "dark" : "light", updatedAt: rTs }
        : { theme: local.theme === "dark" ? "dark" : "light", updatedAt: lTs };
    },
    applyMerged: applyThemeMerged,
    clearLocal() {
      try {
        localStorage.removeItem(THEME_TS_KEY);
      } catch {
        // Ignore storage errors
      }
    },
  });

  // ==================== FIREBASE BOOTSTRAP ====================
  async function ensureFirebase() {
    if (fb) return fb;
    if (!isConfigured()) return null;
    if (fbInitPromise) return fbInitPromise;

    fbInitPromise = (async () => {
      const base = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;
      const [modApp, modAuth, modFs] = await Promise.all([
        import(`${base}/firebase-app.js`),
        import(`${base}/firebase-auth.js`),
        import(`${base}/firebase-firestore.js`),
      ]);
      const app = modApp.getApps().length ? modApp.getApps()[0] : modApp.initializeApp(getConfig());
      const auth = modAuth.getAuth(app);
      const db = modFs.getFirestore(app);
      const provider = new modAuth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      fb = { app, auth, db, modAuth, modFs, provider };
      return fb;
    })();

    try {
      return await fbInitPromise;
    } catch (err) {
      fbInitPromise = null;
      throw err;
    }
  }

  // ==================== UI RENDERING ====================
  function statusMeta() {
    if (!isConfigured()) return { dotCls: "is-offline", short: "未設定雲端", detail: "尚未填入 shared/firebase-config.js" };
    if (syncStatus === "syncing") return { dotCls: "is-syncing", short: "同步中", detail: "正在與雲端同步資料…" };
    if (syncStatus === "offline") return { dotCls: "is-offline", short: "離線待傳", detail: "目前離線，恢復連線後將自動同步" };
    if (syncStatus === "error") return { dotCls: "is-error", short: "同步異常", detail: lastErrorMsg || "請稍後重試立即同步" };
    const t = lastSyncAt ? new Date(lastSyncAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "剛剛";
    return { dotCls: "", short: "已同步", detail: `上次同步：${t}` };
  }

  function renderWidgets() {
    const containers = document.querySelectorAll("[data-sync-widget]");
    if (containers.length === 0) return;

    const configured = isConfigured();
    const meta = statusMeta();

    containers.forEach((box) => {
      box.classList.add("sync-widget");
      if (!currentUser) {
        box.innerHTML = `
          <button class="sync-login-btn ${configured ? "" : "is-unconfigured"}" data-sync-action="signin" type="button" title="${configured ? "登入 Google 帳號跨裝置同步進度" : "尚未設定 Firebase Config（點擊查看說明）"}">
            <span aria-hidden="true">☁️</span>
            <span>登入同步</span>
          </button>
        `;
        return;
      }

      const name = currentUser.displayName || currentUser.email || "已登入";
      const email = currentUser.email || "";
      const initial = (name.trim()[0] || "U").toUpperCase();
      const avatarHtml = currentUser.photoURL
        ? `<img class="sync-avatar" src="${escapeHtml(currentUser.photoURL)}" alt="" referrerpolicy="no-referrer">`
        : `<span class="sync-avatar" aria-hidden="true">${escapeHtml(initial)}</span>`;

      box.innerHTML = `
        <button class="sync-user-btn" data-sync-action="toggle-menu" type="button" aria-expanded="${menuOpen}" title="帳號同步管理（${escapeHtml(email)}）">
          ${avatarHtml}
          <span class="sync-state-dot ${meta.dotCls}" aria-hidden="true"></span>
          <span class="sync-state-text">${escapeHtml(meta.short)}</span>
        </button>
        <div class="sync-menu ${menuOpen ? "" : "hidden"}" role="dialog" aria-label="跨裝置同步選單">
          <div class="sync-menu-profile">
            ${avatarHtml}
            <div class="sync-menu-meta">
              <div class="sync-menu-name">${escapeHtml(name)}</div>
              <div class="sync-menu-email">${escapeHtml(email)}</div>
            </div>
          </div>
          <div class="sync-menu-status">${escapeHtml(meta.detail)}</div>
          <div class="sync-menu-actions">
            <button class="sync-menu-btn" data-sync-action="sync-now" type="button">🔄 立即同步</button>
            <button class="sync-menu-btn is-danger" data-sync-action="signout" type="button">登出（清空本機快取）</button>
          </div>
        </div>
      `;
    });
  }

  // ==================== SYNC ENGINE ====================
  async function writeRemote(appKey, payload) {
    if (!fb || !currentUser) return;
    if (!navigator.onLine) {
      dirtyApps.add(appKey);
      syncStatus = "offline";
      renderWidgets();
      return;
    }
    syncStatus = "syncing";
    renderWidgets();
    try {
      const ref = fb.modFs.doc(fb.db, "users", currentUser.uid, "apps", appKey);
      await fb.modFs.setDoc(ref, {
        ...payload,
        schemaVersion: 1,
        serverUpdatedAt: fb.modFs.serverTimestamp(),
      });
      dirtyApps.delete(appKey);
      lastSyncAt = Date.now();
      lastErrorMsg = "";
      syncStatus = "synced";
    } catch (err) {
      dirtyApps.add(appKey);
      lastErrorMsg = err && err.message ? err.message : "寫入失敗";
      syncStatus = navigator.onLine ? "error" : "offline";
    }
    renderWidgets();
  }

  function scheduleUpload(appKey) {
    const adapter = adapters.get(appKey);
    if (!adapter || !currentUser || isApplyingRemote) return;
    dirtyApps.add(appKey);
    clearTimeout(debounceTimers.get(appKey));
    const timer = setTimeout(() => {
      debounceTimers.delete(appKey);
      if (!currentUser || isApplyingRemote) return;
      writeRemote(appKey, adapter.readLocal());
    }, 1000);
    debounceTimers.set(appKey, timer);
  }

  function cleanRemoteDoc(data) {
    if (!data || typeof data !== "object") return null;
    const copy = { ...data };
    delete copy.serverUpdatedAt;
    delete copy.schemaVersion;
    return copy;
  }

  async function attachAndSyncAdapter(adapter, allowLocalMerge) {
    if (!fb || !currentUser) return;
    const key = adapter.appKey;
    if (syncedApps.has(key)) return;
    syncedApps.add(key);

    const ref = fb.modFs.doc(fb.db, "users", currentUser.uid, "apps", key);
    try {
      const snap = await fb.modFs.getDoc(ref);
      const localState = allowLocalMerge ? adapter.readLocal() : null;
      if (snap.exists()) {
        const remoteState = cleanRemoteDoc(snap.data());
        const merged = adapter.merge(localState, remoteState);
        isApplyingRemote = true;
        try {
          adapter.applyMerged(merged);
        } finally {
          isApplyingRemote = false;
        }
        dispatchSyncEvent(key);
        if (!deepEqual(merged, remoteState)) {
          await writeRemote(key, merged);
        } else {
          lastSyncAt = Date.now();
          syncStatus = navigator.onLine ? "synced" : "offline";
          renderWidgets();
        }
      } else if (localState) {
        await writeRemote(key, localState);
      }
    } catch (err) {
      lastErrorMsg = err && err.message ? err.message : "初始同步失敗";
      syncStatus = navigator.onLine ? "error" : "offline";
      renderWidgets();
    }

    const unsub = fb.modFs.onSnapshot(
      ref,
      (snap) => {
        if (snap.metadata && snap.metadata.hasPendingWrites) return;
        if (!snap.exists()) return;
        const remoteState = cleanRemoteDoc(snap.data());
        const currentLocal = adapter.readLocal();
        const merged = adapter.merge(currentLocal, remoteState);

        if (!deepEqual(merged, currentLocal)) {
          isApplyingRemote = true;
          try {
            adapter.applyMerged(merged);
          } finally {
            isApplyingRemote = false;
          }
          dispatchSyncEvent(key);
        }
        if (!deepEqual(merged, remoteState)) {
          scheduleUpload(key);
        } else {
          lastSyncAt = Date.now();
          syncStatus = navigator.onLine ? "synced" : "offline";
          renderWidgets();
        }
      },
      (err) => {
        lastErrorMsg = err && err.message ? err.message : "即時監聽中斷";
        syncStatus = navigator.onLine ? "error" : "offline";
        renderWidgets();
      }
    );
    unsubByApp.set(key, unsub);
  }

  function clearAllLocalProgressKeys() {
    const keys = new Set(ALL_PROGRESS_KEYS);
    adapters.forEach((adapter) => {
      if (Array.isArray(adapter.storageKeys)) {
        adapter.storageKeys.forEach((k) => keys.add(k));
      }
    });
    keys.forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {
        // Ignore storage errors
      }
    });
  }

  function stopListenersAndTimers() {
    unsubByApp.forEach((unsub) => {
      try {
        unsub();
      } catch {
        // Ignore unsubscribe error
      }
    });
    unsubByApp.clear();
    syncedApps.clear();
    debounceTimers.forEach((t) => clearTimeout(t));
    debounceTimers.clear();
    dirtyApps.clear();
  }

  async function handleAuthChange(user) {
    stopListenersAndTimers();
    currentUser = user || null;

    if (!user) {
      syncStatus = isConfigured() ? "signed_out" : "unconfigured";
      menuOpen = false;
      renderWidgets();
      dispatchSyncEvent(null);
      return;
    }

    let prevOwner = "";
    try {
      prevOwner = localStorage.getItem(OWNER_UID_KEY) || "";
    } catch {
      prevOwner = "";
    }
    const allowLocalMerge = !prevOwner || prevOwner === user.uid;

    if (!allowLocalMerge) {
      isApplyingRemote = true;
      try {
        clearAllLocalProgressKeys();
        adapters.forEach((adapter) => {
          if (typeof adapter.clearLocal === "function") adapter.clearLocal();
        });
      } finally {
        isApplyingRemote = false;
      }
    }

    try {
      localStorage.setItem(OWNER_UID_KEY, user.uid);
    } catch {
      // Ignore storage errors
    }

    syncStatus = navigator.onLine ? "syncing" : "offline";
    renderWidgets();

    for (const adapter of adapters.values()) {
      await attachAndSyncAdapter(adapter, allowLocalMerge);
    }
  }

  // ==================== PUBLIC ACTIONS ====================
  async function signIn() {
    if (!isConfigured()) {
      showToast("尚未設定 Firebase Config：請依 FIREBASE_SYNC_SETUP.md 填入 shared/firebase-config.js 後即可啟用雲端同步。", 5500);
      return;
    }
    if (isRestrictedWebView()) {
      showToast("Google 登入不支援 LINE / IG 內建瀏覽器，請點擊右上角「在 Chrome / Safari 中開啟」後再登入。", 6000);
      return;
    }
    try {
      const f = await ensureFirebase();
      await f.modAuth.signInWithPopup(f.auth, f.provider);
      showToast("已登入 Google 帳號，進度將自動跨裝置即時同步");
    } catch (err) {
      const code = err && err.code ? err.code : "";
      if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
        try {
          const f = await ensureFirebase();
          await f.modAuth.signInWithRedirect(f.auth, f.provider);
          return;
        } catch (err2) {
          showToast(`登入失敗：${err2.message || code}`);
          return;
        }
      }
      if (code !== "auth/popup-closed-by-user") {
        showToast(`登入失敗：${(err && err.message) || code || "未知錯誤"}`);
      }
    }
  }

  async function signOut() {
    menuOpen = false;
    stopListenersAndTimers();
    isApplyingRemote = true;
    try {
      clearAllLocalProgressKeys();
      adapters.forEach((adapter) => {
        if (typeof adapter.clearLocal === "function") adapter.clearLocal();
      });
    } finally {
      isApplyingRemote = false;
    }

    if (fb && fb.auth) {
      try {
        await fb.modAuth.signOut(fb.auth);
      } catch {
        // Ignore signOut network errors
      }
    }
    currentUser = null;
    syncStatus = isConfigured() ? "signed_out" : "unconfigured";
    renderWidgets();
    dispatchSyncEvent(null);
    showToast("已登出並清空此裝置的學習進度快取");
  }

  async function syncNow() {
    if (!fb || !currentUser) return;
    if (!navigator.onLine) {
      syncStatus = "offline";
      renderWidgets();
      showToast("目前為離線狀態，恢復網路後會自動同步");
      return;
    }
    syncStatus = "syncing";
    renderWidgets();
    const tasks = [];
    for (const key of adapters.keys()) {
      clearTimeout(debounceTimers.get(key));
      debounceTimers.delete(key);
      const adapter = adapters.get(key);
      if (dirtyApps.has(key)) {
        tasks.push(writeRemote(key, adapter.readLocal()));
      } else {
        const ref = fb.modFs.doc(fb.db, "users", currentUser.uid, "apps", key);
        tasks.push(
          fb.modFs.getDoc(ref).then((snap) => {
            if (snap.exists()) {
              const remoteState = cleanRemoteDoc(snap.data());
              const localState = adapter.readLocal();
              const merged = adapter.merge(localState, remoteState);
              if (!deepEqual(merged, localState)) {
                isApplyingRemote = true;
                try {
                  adapter.applyMerged(merged);
                } finally {
                  isApplyingRemote = false;
                }
                dispatchSyncEvent(key);
              }
              if (!deepEqual(merged, remoteState)) {
                return writeRemote(key, merged);
              }
            }
          })
        );
      }
    }
    try {
      await Promise.all(tasks);
      lastSyncAt = Date.now();
      syncStatus = "synced";
      showToast("已完成雙向同步");
    } catch (err) {
      lastErrorMsg = err && err.message ? err.message : "同步失敗";
      syncStatus = "error";
    }
    renderWidgets();
  }

  function initDomEvents() {
    document.addEventListener("click", (e) => {
      const actionBtn = e.target.closest("[data-sync-action]");
      if (actionBtn) {
        const action = actionBtn.dataset.syncAction;
        if (action === "signin") {
          signIn();
        } else if (action === "toggle-menu") {
          menuOpen = !menuOpen;
          renderWidgets();
        } else if (action === "sync-now") {
          menuOpen = false;
          renderWidgets();
          syncNow();
        } else if (action === "signout") {
          signOut();
        }
        return;
      }

      if (menuOpen && !e.target.closest("[data-sync-widget]")) {
        menuOpen = false;
        renderWidgets();
      }
    });

    window.addEventListener("online", () => {
      if (currentUser) syncNow();
    });

    window.addEventListener("offline", () => {
      if (currentUser) {
        syncStatus = "offline";
        renderWidgets();
      }
    });
  }

  async function boot() {
    initDomEvents();
    renderWidgets();
    if (!isConfigured()) return;
    try {
      const f = await ensureFirebase();
      f.modAuth.onAuthStateChanged(f.auth, (user) => {
        handleAuthChange(user);
      });
    } catch (err) {
      lastErrorMsg = err && err.message ? err.message : "Firebase 載入失敗";
      syncStatus = "error";
      renderWidgets();
    }
  }

  window.NCHUCloudSync = {
    register(adapter) {
      if (!adapter || !adapter.appKey) return;
      adapters.set(adapter.appKey, adapter);
      if (currentUser && fb) {
        let prevOwner = "";
        try {
          prevOwner = localStorage.getItem(OWNER_UID_KEY) || "";
        } catch {
          prevOwner = "";
        }
        attachAndSyncAdapter(adapter, !prevOwner || prevOwner === currentUser.uid);
      }
    },
    notifyLocalChange(appKey) {
      scheduleUpload(appKey);
    },
    notifyThemeChange(theme) {
      try {
        localStorage.setItem(THEME_KEY, theme === "dark" ? "dark" : "light");
        localStorage.setItem(THEME_TS_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors
      }
      scheduleUpload("global");
    },
    syncNow,
    signIn,
    signOut,
    isApplyingRemote: () => isApplyingRemote,
    isConfigured,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
