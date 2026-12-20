# 語言治療遊戲庫

給語言治療師和小朋友一對一使用的 iPad 網頁遊戲。首頁列出所有遊戲，每個遊戲獨立。

放上 Surface 的步驟見 [docs/部署到Surface.md](docs/部署到Surface.md)。

## 資料夾

| 位置 | 內容 |
|---|---|
| `home/` | 首頁。只讀遊戲清單，不知道遊戲內部怎樣運作 |
| `games/<遊戲>/` | 每個遊戲的程式、圖片和資料 |
| `scripts/` | 建置整個網站、字體和離線快取 |
| `tools/prepare-images.py` | 把原圖裁切、縮小成遊戲用的 WebP |
| `dist/` | 建置結果，網站實際使用的就是這個資料夾 |

## 常用指令（需要 Node 20 或以上）

```bash
npm install
npm run build
npm run preview
```

`npm run preview` 在本機 http://localhost:4173 開啟建置好的版本。

## 修改「職業配對」的文字和題目

改 `games/occupation-matching/content/content.json`，再執行 `npm run build`。

- `zh`、`en`：中文和英文名稱。
- `color`：職員證的顏色，寫成 `#ee6f50` 這種格式。證件號碼按職業在檔案內的次序自動編排。
- `items`：這個職業的正確物品。
- `workplace`、`duty`：正確的場所和職責。
- `avoid`：不可以當干擾項的物品、場所或職責，例如獸醫的 `stethoscope`。

圖片檔名就是 id，例如物品 `hose` 用 `content/items/hose.webp`。缺圖或寫錯 id 時，建置會停止並列出錯誤，網站維持原來的版本。

### 加入新圖

把原圖放進 `people/`、`items/`、`workplaces/`、`duties/` 資料夾，然後執行（需要 `pip install pillow numpy scipy`）：

```bash
python3 tools/prepare-images.py <原圖資料夾> games/occupation-matching/content
```

資料夾內只放新圖，同名的舊圖會被覆蓋。人物要用白色背景的全身圖，工具會自動去背；如果手臂和身體之間仍有白色，要自己修掉。

### 字體

中文字用「昭源環方」（Chiron GoRound TC，OFL 授權，可免費使用）。建置時會自動抽出用到的字，新增文字後重新執行 `npm run build` 就可以。

## 加入新遊戲

在 `games/` 開一個新資料夾，首頁會自動出現新卡片，不用改首頁。每個遊戲只需要遵守四點：

1. 有 `game.json`：`name`、`description`、`cover`（封面檔名），可選 `color`（卡片的顏色）、`order`（排序）。
2. 有 `package.json`，執行 `npm run build` 會把可用的網頁輸出到自己的 `dist/`，入口是 `index.html`，封面也在裏面。
3. 網頁內所有路徑用相對路徑（Vite 設定 `base: "./"`）。
4. 有一個返回首頁的連結，指向 `../../`。

可以複製 `games/occupation-matching/` 作起點。用 `localStorage` 儲存資料時，名稱要加上遊戲自己的字首，避免和其他遊戲相撞。
