# 部署到 Surface（Linux + Tailscale）

網站是一個靜態資料夾 `dist/`，由 Tailscale 直接提供，不需要另外開伺服器程式。

## 開始前

1. Surface 已安裝 Git 和 Node 20 或以上（`node -v` 檢查）。
2. 在 Tailscale 管理頁的 **DNS** 開啟 **MagicDNS** 和 **HTTPS Certificates**。開啟後，機器名稱會出現在公開的憑證紀錄，所以機器名稱不要用私人資料。
3. 朋友的 iPad 已裝 Tailscale，並能連到這部 Surface。

## 第一次安裝

下載程式（`game-library` 是新版分支）：

```bash
git clone -b game-library https://github.com/slkf8/picture-matching-game.git ~/game-library
```

```bash
cd ~/game-library && npm ci && npm run build
```

Surface 上可能已有其他服務用 Tailscale Serve，先檢查：

```bash
sudo tailscale serve status
```

**如果 443 沒有人使用**（顯示 No serve config）：

```bash
sudo tailscale serve --bg ~/game-library/dist
```

**如果 443 已有其他服務**，改用另一個埠，免得蓋過原有服務：

```bash
sudo tailscale serve --bg --https=8443 ~/game-library/dist
```

指令會顯示網址，例如 `https://機器名稱.xxxx.ts.net/`。用 8443 的話，網址後面要加 `:8443`。`--bg` 會讓它在背景運作，重開機後自動恢復。

## 在 iPad 上

1. 開啟 Tailscale，再用 Safari 開上面的網址。
2. 按「分享」→「加入主畫面」，之後可以像 App 一樣全螢幕開啟。
3. 第一次開啟後等大約一分鐘，讓圖片存進 iPad。之後 Surface 或網絡暫時斷線也能玩。

## 更新

```bash
cd ~/game-library && git pull && npm ci && npm run build
```

不用重設 Tailscale。建置失敗時，網站會維持原來的版本。

iPad 更新後第一次開啟可能仍是舊版，它會在背景下載新版，**再開一次**就是新版。

## 有問題時

| 情況 | 檢查 |
|---|---|
| iPad 開不到網址 | iPad 的 Tailscale 是否已連線；Surface 執行 `sudo tailscale serve status` |
| 出現憑證錯誤 | 管理頁的 HTTPS Certificates 是否已開啟 |
| 內容是舊的 | 關掉頁面再開一次；Surface 是否已執行 `npm run build` |
| 建置失敗 | 看錯誤訊息，通常是缺圖或寫錯 id |

停止提供網站（用 8443 的話把 443 改成 8443）：

```bash
sudo tailscale serve --https=443 off
```

練習紀錄存在 iPad 的瀏覽器內，不會傳到 Surface。清除 Safari 網站資料會一併清除紀錄。
