# 給 AI 的接手說明

動手前先讀這份和 [README.md](README.md)。回覆使用者用繁體中文（香港用字），簡潔直接。

## 這是甚麼

語言治療遊戲庫：語言治療師和幼兒至小學生一對一使用，主要在 iPad Pro 的瀏覽器上玩。目前只有「職業配對」一個遊戲。網站放在一部 Surface Pro 7（Ubuntu），經 Tailscale 提供。

## 和使用者合作的方式

- 先討論清楚並得到同意，才開始實作。
- 外觀改動先做靜態草圖給使用者選。
- commit、push、部署、改伺服器設定之前先問。
- 使用者要客觀意見，有問題直接指出。

## 不可以做

- 不要推送到 `main`：會自動把公開的 GitHub Pages 網站換掉。開發在 `game-library` 分支。
- 不要刪除 `game-library` 分支，Surface 從它更新。
- 倉庫是公開的：不要寫入密碼、金鑰、伺服器地址、電郵或任何人的個人資料。

## 產品上已決定的事

- 流程：首頁 → 選玩法 → 選職業 → 練習；練習中可以換玩法。
- 兩種玩法：「物品和場所」（12 張物品卡中找 6 件，再從 4 個場所選 1 個）和「職責」（4 選 1）。
- 圖片內置在網站，沒有匯入 ZIP 功能。
- 只有「物品和場所」記錄練習次數（存在 iPad 的 `localStorage`），「職責」不記錄。
- 視覺是「職員證」風格，圖片是水彩插畫。
- 暫時不做：語音、每位小朋友的紀錄、後台、更多統計。

## 程式結構

資料夾和新增遊戲、圖片的方法見 README。「職業配對」在 `games/occupation-matching/`：

| 位置 | 內容 |
|---|---|
| `content/content.json` | 職業、物品、場所、職責、顏色、不可作干擾項的 `avoid` |
| `check-content.mjs` | 建置前檢查缺圖和錯誤 id |
| `src/route.ts` | 用網址 `#/玩法/職業` 決定畫面 |
| `src/components/` | 各畫面；`ItemsPractice`、`DutyPractice` 是兩種玩法 |
| `src/utils/` | 出題、計分、隨機、儲存 |
| `src/styles.css` | 外觀，包括橫放、直放和較矮螢幕 |

## 指令

```bash
npm ci
npm run build
npm run preview
```

## 容易出錯的地方

- **圖卡觸控**（`useTap.ts`）：iPad Safari 在兩指幾乎同時點時會丟掉 `click`，所以用 pointer 事件。Safari 也會把觸控送到已停用的按鈕，要自己檢查 `disabled`。改動後要測試提交後答案不能再改。
- **離線快取**（`scripts/sw.template.js`）：`ignoreVary` 不可以拿走，否則離線失效。
- **更新**：iPad 第一次打開仍是舊版，再開一次才是新版，不是錯誤。
- **字體**：`font.css` 在建置時自動產生，不提交；新增中文字後要重新建置。
- 畫面要剛好一頁不用捲動。改版面後檢查 1194×710、1366×900 和直放尺寸。

## 驗證

`npm run build` 會檢查內容和型別。倉庫內沒有自動化的瀏覽器測試，改畫面或玩法後要實際打開，兩種玩法都試「答對」和「答錯」。

## 部署

見 [docs/部署到Surface.md](docs/部署到Surface.md)。Surface 上的更新指令：

```bash
cd ~/game-library && git pull && npm ci && npm run build
```

Surface 上另有 `~/服務總覽.md`，記錄該機器的服務和操作守則。網站實際使用 8443 埠。

## 現況（2026-12-24）

- 新版已部署到 Surface，使用者在 iPad 打開正常。
- 朋友實際使用的回饋：未收到。
- 舊的 GitHub Pages 仍開着；朋友確認新版可用後才停用。
- 有一個 `game-library` → `main` 的 Pull request，未合併。
