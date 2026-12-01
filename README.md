# 快記 QuickLedger

大學生的快速記帳 PWA。手機打開、輸入金額、點一下分類就記好。

- 線上版：<https://jack060719.github.io/QuickLedger/>
- 技術：Vite + React + TypeScript + Tailwind CSS + React Router（HashRouter）+ TanStack Query + PWA

---

## 第一次在新電腦上跑起來

以下以 **Windows 11 + PowerShell** 為例（Mac 也一樣，指令相同）。

### 1. 安裝需要的工具（只要做一次）

| 工具            | 用途                 | 安裝方式                                                                              |
| --------------- | -------------------- | ------------------------------------------------------------------------------------- |
| Node.js 24      | 執行專案（內含 npm） | 到 <https://nodejs.org/en/download> 選 **v24.x** 版下載安裝（安裝時一路按 Next 即可） |
| Git             | 下載程式碼、版本控制 | <https://git-scm.com/> 或 `winget install Git.Git`                                    |
| VS Code（建議） | 寫程式               | <https://code.visualstudio.com/>                                                      |

裝完後**重新開一個 PowerShell 視窗**，確認版本：

```powershell
node -v   # 應該顯示 v24.x.x
npm -v
git --version
```

> 如果 PowerShell 說「因為這個系統上已停用指令碼執行，所以無法載入 npm.ps1」，執行一次：
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`，選 Y，再重開 PowerShell。

### 2. 下載程式碼

```powershell
cd D:\   # 換成你想放專案的資料夾
git clone https://github.com/Jack060719/QuickLedger.git
cd QuickLedger
```

### 3. 安裝套件

```powershell
npm install
```

第一次會花 1～2 分鐘，完成後會多一個 `node_modules` 資料夾（不會進 Git）。

### 4. 啟動開發伺服器

```powershell
npm run dev
```

看到 `Local: http://localhost:5173/QuickLedger/` 後，用瀏覽器打開這個網址就能看到 App。
改程式存檔後，瀏覽器會自動更新。按 `Ctrl + C` 停止。

> 想在手機上看：先執行 `npm run dev -- --host`，畫面會多一行 `Network: http://192.168.x.x:5173/QuickLedger/`，
> 手機連同一個 Wi-Fi，用手機瀏覽器打開那個網址即可。

### 5. 確認一切正常

```powershell
npm run verify
```

全部顯示通過（沒有紅字錯誤）就代表環境裝好了。

---

## 常用指令

| 指令                 | 做什麼                                                                         |
| -------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`        | 啟動開發伺服器（邊改邊看）                                                     |
| `npm run verify`     | **送 PR 前一定要跑**：lint → 格式檢查 → 型別檢查 → 測試 → 建置，全部通過才算過 |
| `npm run lint`       | ESLint 檢查常見錯誤                                                            |
| `npm run format`     | 用 Prettier 自動排版所有檔案（`verify` 說格式不對時跑這個）                    |
| `npm run typecheck`  | TypeScript 型別檢查                                                            |
| `npm test`           | 跑一次所有測試                                                                 |
| `npm run test:watch` | 測試監看模式：改程式就自動重跑                                                 |
| `npm run build`      | 建置正式版到 `dist/`                                                           |
| `npm run preview`    | 在本機預覽 `dist/` 的正式版（可以測 PWA）                                      |
| `npm run icons`      | 改了 `public/favicon.svg` 後，重新產生所有 App 圖示                            |

---

## 部署

部署是**全自動**的，不用手動上傳：

1. 在分支上開發，開 PR 到 `main`。
2. GitHub Actions 會自動跑 `npm run verify`（PR 頁面下方可以看到綠勾或紅叉）。
3. PR 合併到 `main` 後，GitHub Actions 會再跑一次 verify，通過後自動部署到 GitHub Pages。
4. 約 2～5 分鐘後打開 <https://jack060719.github.io/QuickLedger/> 就是新版。

部署進度可以在 repo 的 **Actions** 分頁看到。若要手動重新部署：Actions → CI → Run workflow（選 `main`）。

> Repo 設定（已設定好，只是記錄）：Settings → Pages → Source 選「GitHub Actions」。

### 加入 iPhone 主畫面

1. 用 iPhone 的 **Safari** 打開線上版網址。
2. 點下方的「分享」按鈕 → 「加入主畫面」。
3. 主畫面上會出現「快記」圖示，點開會以全螢幕（沒有網址列）開啟。

App 更新後，關掉再打開一次（有時要兩次）就會是新版。

---

## 專案結構

```text
.github/workflows/ci.yml   GitHub Actions：PR 檢查、main 自動部署
public/                    靜態檔案與 App 圖示（favicon.svg 是圖示原檔）
src/
  main.tsx                 程式進入點（Router、TanStack Query、PWA 註冊）
  App.tsx                  路由：哪個網址顯示哪一頁
  routes.ts                分頁的網址與名稱
  components/AppLayout.tsx App 外殼：標題列、設定入口、底部分頁
  pages/                   各頁面（記一筆、明細、統計、設定）
  test/setup.ts            測試共用設定
vite.config.ts             Vite、PWA、測試設定（base = /QuickLedger/）
```

## 開發約定

- 不直接改 `main`：每個任務開新分支 → PR → 審查 → 合併。
- 送 PR 前先跑 `npm run verify`。
- 介面用繁體中文；手機寬 375px 不能橫向捲動；按鈕至少 44×44px。
- 不要把任何金鑰寫進程式碼或 commit（`.env` 已在 `.gitignore`）。
