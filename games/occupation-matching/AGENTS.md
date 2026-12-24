# 職業配對：接手說明

整體規則（合作方式、分支、部署）見[外層的 AGENTS.md](../../AGENTS.md)，這裏只寫本遊戲的事。

## 已決定的事

- 流程：選玩法 → 選職業 → 練習；練習中可以換玩法。
- 兩種玩法：「物品和場所」（12 張物品卡中找 6 件，再從 4 個場所選 1 個）和「職責」（4 選 1）。
- 只有「物品和場所」記錄練習次數（存在 iPad 的 `localStorage`），「職責」不記錄。
- 儲存名稱 `picture-matching:v1:stats`、`picture-matching:v1:recent` 不要改，改了會失去舊紀錄。
- 視覺是「職員證」風格，圖片是水彩插畫。

## 程式結構

改文字、題目和圖片的方法見 [README.md](README.md)。

| 位置 | 內容 |
|---|---|
| `content/content.json` | 職業、物品、場所、職責、顏色、不可作干擾項的 `avoid` |
| `check-content.mjs` | 建置前檢查缺圖和錯誤 id |
| `src/route.ts` | 用網址 `#/玩法/職業` 決定畫面 |
| `src/components/` | 各畫面；`ItemsPractice`、`DutyPractice` 是兩種玩法 |
| `src/utils/` | 出題、計分、隨機、儲存 |
| `src/styles.css` | 外觀，包括橫放、直放和較矮螢幕 |

## 容易出錯的地方

- **圖卡觸控**（`src/components/useTap.ts`）：iPad Safari 會丟掉 `click`，所以用 pointer 事件。Safari 也會把觸控送到已停用的按鈕，要自己檢查 `disabled`。改動後要測試提交後答案不能再改。
- **版面**：畫面要剛好一頁不用捲動。改版面後檢查 1194×710、1366×900 和直放尺寸。

## 驗證

`npm run build`（在倉庫根目錄）會檢查內容和型別。改畫面或玩法後要實際打開，兩種玩法都試「答對」和「答錯」。
