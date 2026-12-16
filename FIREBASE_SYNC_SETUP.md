# 跨裝置進度同步設定指南（Firebase Auth + Firestore）

這套架構讓每個使用者用自己的 **Google 帳號**登入後，手機與電腦會**背景雙向即時同步**所有進度（電子學 Ch.6／期中一、古山吉兩科、深淺色主題），同時透過 Firestore Security Rules 將資料嚴格鎖在各自 UID (`users/{uid}/apps/{appKey}`) 下，**各用戶之間 100% 隔離、完全互不影響**。

---

## 步驟一：建立 Firebase 專案（3 分鐘・免費 Spark 方案）

1. 前往 [Firebase Console](https://console.firebase.google.com/)，點選 **Create a project（新增專案）**（例如命名 `nchu-quiz-sync`；Google Analytics 可關閉）。
2. **啟用 Google 登入**：
   - 左側選單 → **Build → Authentication** → **Get started**。
   - 在 **Sign-in method** 啟用 **Google**，填入專案支援電子郵件後儲存。
   - 在 **Authentication → Settings → Authorized domains** 點選 **Add domain**，加入：
     ```text
     app46542698-blip.github.io
     ```
     （`localhost` 預設已允許；若本機使用 `127.0.0.1` 測試也請一併加入。）
3. **建立 Cloud Firestore 資料庫與安全規則**：
   - 左側選單 → **Build → Firestore Database** → **Create database**。
   - 位置選 **`asia-east1`（台灣 / Changhua County）**，模式先選 Production mode。
   - 切到 **Rules** 分頁，貼上專案根目錄 `firestore.rules` 的內容後按 **Publish**：
     ```javascript
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /users/{uid}/apps/{appKey} {
           allow read, write: if request.auth != null && request.auth.uid == uid;
         }
       }
     }
     ```
4. **取得網頁 `firebaseConfig`**：
   - 左上角齒輪 → **Project settings（專案設定）** → 下滑 **Your apps** → 點選 **Web（`</>`）** 註冊 App（例如 `nchu-quiz-web`；Firebase Hosting 不用勾）。
   - 複製出現的 `firebaseConfig` 物件（包含 `apiKey`、`authDomain`、`projectId`、`storageBucket`、`messagingSenderId`、`appId`），貼到專案的 `shared/firebase-config.js` 中。

---

## 步驟二：安全機制與多裝置衝突處理說明

- **用戶隔離**：每位使用者只能存取 `/users/{自己的 UID}/apps/{科目}`；登入不同帳號時會比對 `nchu_sync_owner_uid`，登出時自動清空本機進度快取，防止共用裝置或換帳號誤混資料。
- **智慧合併（不丟資料）**：
  - **電子學**：依每題 `statusUpdatedAt[id]` 比較誰最後修改；未在雲端有紀錄的首次登入裝置會自動合併本機進度，不蓋掉任何已標記題目。桌機分割比例（`splitRatio`）與並排模式（`solutionLayout`）故意留在本機，避免電腦與手機版面互相影響。
  - **古山吉**：各科獨立比較題目更新時間（`itemUpdatedAt`）、複習書籤（`bookmarkUpdatedAt`）、測驗草稿（`sessionUpdatedAt`）與顯式重置時間（`resetAt`）。
- **未登入也可使用**：不登入完全維持原本 `localStorage` 本機離線模式。

---

## 步驟三：之後新增其他科目時怎麼接入同步？（只要 ~10 行）

1. 在新科目的 `index.html` 引入：
   - CSS：`../shared/cloud-sync.css`
   - 頂部欄放置容器：`<div data-sync-widget></div>`
   - JS（放在該科腳本前）：`../shared/firebase-config.js` 與 `../shared/cloud-sync.js`
2. 在新科目的 JS 初始化時註冊一組獨立的 `appKey`（例如 `"signals_ch3"`），並在存檔時通知同步：
   ```javascript
   window.NCHUCloudSync && window.NCHUCloudSync.register({
     appKey: "signals_ch3",
     storageKeys: ["nchu_signals_ch3_v1"],
     readLocal: () => persisted,
     merge: (local, remote) => (!local ? remote : !remote ? local : ((remote.updatedAt || 0) >= (local.updatedAt || 0) ? remote : local)),
     applyMerged: (merged) => { persisted = merged; localStorage.setItem("nchu_signals_ch3_v1", JSON.stringify(merged)); renderAll(); },
     clearLocal: () => { persisted = defaultState(); renderAll(); },
   });
   // 每次 saveState() 時呼叫：
   window.NCHUCloudSync && window.NCHUCloudSync.notifyLocalChange("signals_ch3");
   ```
   Firestore Security Rules 使用萬用字元 `apps/{appKey}`，新科目完全不需要再去修改後台規則！
