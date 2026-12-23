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

## 各遊戲的說明

- 職業配對（改題目、加圖）：[games/occupation-matching/README.md](games/occupation-matching/README.md)

## 字體

中文字用「昭源環方」（Chiron GoRound TC，OFL 授權，可免費使用）。建置時會自動抽出用到的字，新增文字後重新執行 `npm run build` 就可以。

## 加入新遊戲

在 `games/` 開一個新資料夾，首頁會自動出現新卡片，不用改首頁。每個遊戲只需要遵守四點：

1. 有 `game.json`：`name`、`description`、`cover`（封面檔名），可選 `color`（卡片的顏色）、`order`（排序）。
2. 有 `package.json`，執行 `npm run build` 會把可用的網頁輸出到自己的 `dist/`，入口是 `index.html`，封面也在裏面。
3. 網頁內所有路徑用相對路徑（Vite 設定 `base: "./"`）。
4. 有一個返回首頁的連結，指向 `../../`。

可以複製 `games/occupation-matching/` 作起點。用 `localStorage` 儲存資料時，名稱要加上遊戲自己的字首，避免和其他遊戲相撞。
