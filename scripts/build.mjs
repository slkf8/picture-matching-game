// 建置整個遊戲庫到 dist/：首頁 + 每個有 game.json 的遊戲 + 離線快取。
// 先在 dist.new 做好，全部成功才換上；中途出錯時，正在使用的版本不受影響。
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "dist.new");
const live = join(root, "dist");
const old = join(root, "dist.old");

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "games"), { recursive: true });

const games = [];
for (const id of readdirSync(join(root, "games"))) {
  const source = join(root, "games", id);
  if (!existsSync(join(source, "game.json"))) continue;
  const info = JSON.parse(readFileSync(join(source, "game.json"), "utf8"));
  for (const key of ["name", "description", "cover"]) if (!info[key]) throw new Error(`games/${id}/game.json 缺少 ${key}`);

  execSync("npm run build", { cwd: source, stdio: "inherit" });
  cpSync(join(source, "dist"), join(out, "games", id), { recursive: true });
  if (!existsSync(join(out, "games", id, info.cover))) throw new Error(`games/${id} 找不到封面 ${info.cover}`);
  games.push({ order: 0, ...info, id, url: `games/${id}/`, cover: `games/${id}/${info.cover}` });
}
games.sort((a, b) => a.order - b.order);

cpSync(join(root, "home"), out, { recursive: true });
writeFileSync(join(out, "games.json"), JSON.stringify(games, null, 2));
execSync("node scripts/make-font.mjs dist.new/font.css dist.new/index.html dist.new/home.js dist.new/games.json", { cwd: root, stdio: "inherit" });

// 離線快取
const files = readdirSync(out, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
  .map((entry) => join(entry.parentPath ?? entry.path, entry.name))
  .sort();
for (const file of files.filter((name) => name.endsWith("index.html"))) {
  const up = relative(dirname(file), out).split(sep).join("/") || ".";
  const script = `<script>if ("serviceWorker" in navigator) navigator.serviceWorker.register("${up}/sw.js");</script>`;
  writeFileSync(file, readFileSync(file, "utf8").replace("</body>", `${script}\n  </body>`));
}
const hash = createHash("sha256");
for (const file of files) hash.update(relative(out, file)).update(readFileSync(file));
// 伺服器會把 x/index.html 轉址到 x/，所以快取 x/
const urls = files.map((file) => `./${relative(out, file).split(sep).join("/")}`.replace(/index\.html$/, ""));
writeFileSync(
  join(out, "sw.js"),
  readFileSync(join(root, "scripts/sw.template.js"), "utf8")
    .replace("__VERSION__", hash.digest("hex").slice(0, 12))
    .replace("__FILES__", JSON.stringify(urls)),
);

rmSync(old, { recursive: true, force: true });
if (existsSync(live)) renameSync(live, old);
renameSync(out, live);
rmSync(old, { recursive: true, force: true });
console.log(`\n完成：${games.length} 個遊戲（${games.map((game) => game.name).join("、")}），${files.length} 個檔案在 dist/`);
