# 給 AI 的接手說明（整個遊戲庫）

動手前先讀這份和 [README.md](README.md)。回覆使用者用繁體中文（香港用字），簡潔直接。

**修改某個遊戲前，先讀該遊戲資料夾內的 `AGENTS.md`。**

| 遊戲 | 說明 |
|---|---|
| 職業配對 | [games/occupation-matching/AGENTS.md](games/occupation-matching/AGENTS.md) |

## 這是甚麼

語言治療遊戲庫：語言治療師和幼兒至小學生一對一使用，主要在 iPad Pro 的瀏覽器上玩。首頁每個遊戲一張卡，各遊戲獨立、互不依賴，日後會再加遊戲。網站放在一部 Surface Pro 7（Ubuntu），經 Tailscale 提供。

## 和使用者合作的方式

- 先討論清楚並得到同意，才開始實作。
- 外觀改動先做靜態草圖給使用者選。
- commit、push、部署、改伺服器設定之前先問。
- 使用者要客觀意見，有問題直接指出。

## 不可以做

- 不要推送到 `main`：會自動把公開的 GitHub Pages 網站換掉。開發在 `game-library` 分支。
- 不要刪除 `game-library` 分支，Surface 從它更新。
- 倉庫是公開的：不要寫入密碼、金鑰、伺服器地址、電郵或任何人的個人資料。

## 整體已決定的事

- 流程由首頁進入遊戲，遊戲內要有返回首頁的連結。
- 圖片內置在網站，沒有匯入 ZIP 功能。
- 暫時不做：語音、每位小朋友的紀錄、後台、更多統計。

## 外層結構

| 位置 | 內容 |
|---|---|
| `home/` | 首頁（「職員證」風格）。只讀遊戲清單，不知道遊戲內部怎樣運作 |
| `games/<遊戲>/` | 每個遊戲的程式、圖片、資料和說明 |
| `scripts/` | 建置整個網站、字體和離線快取，所有遊戲共用 |
| `docs/` | 部署說明 |

## 加新遊戲

按 README「加入新遊戲」的約定。另外：

- 在遊戲資料夾放自己的 `AGENTS.md` 和 `CLAUDE.md`（內容只寫 `@AGENTS.md`），並在上面的表加一行。
- 只屬於該遊戲的決定和注意事項寫在遊戲內，不要寫在這裏。

## 指令

```bash
npm ci
npm run build
npm run preview
```

## 所有遊戲都要注意

- **iPad Safari 觸控**：兩指幾乎同時點會丟掉 `click`。做可點的圖卡前，先看職業配對的處理方法。
- **離線快取**（`scripts/sw.template.js`）：`ignoreVary` 不可以拿走，否則離線失效。
- **更新**：iPad 第一次打開仍是舊版，再開一次才是新版，不是錯誤。
- **字體**：建置時自動產生，不提交；新增中文字後要重新建置。

## 驗證

`npm run build` 會建置全部遊戲。倉庫內沒有自動化的瀏覽器測試，改畫面後要實際打開檢查。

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
