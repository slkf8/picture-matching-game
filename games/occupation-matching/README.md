# 職業配對

整體的指令和部署方法見[外層的 README](../../README.md)。

## 修改文字和題目

改 `content/content.json`，再執行 `npm run build`。

- `zh`、`en`：中文和英文名稱。
- `color`：職員證的顏色，寫成 `#ee6f50` 這種格式。證件號碼按職業在檔案內的次序自動編排。
- `items`：這個職業的正確物品。
- `workplace`、`duty`：正確的場所和職責。
- `avoid`：不可以當干擾項的物品、場所或職責，例如獸醫的 `stethoscope`。

圖片檔名就是 id，例如物品 `hose` 用 `content/items/hose.webp`。缺圖或寫錯 id 時，建置會停止並列出錯誤，網站維持原來的版本。

## 加入新圖

把原圖放進 `people/`、`items/`、`workplaces/`、`duties/` 資料夾，然後在倉庫根目錄執行（需要 `pip install pillow numpy scipy`）：

```bash
python3 tools/prepare-images.py <原圖資料夾> games/occupation-matching/content
```

資料夾內只放新圖，同名的舊圖會被覆蓋。人物要用白色背景的全身圖，工具會自動去背；如果手臂和身體之間仍有白色，要自己修掉。
