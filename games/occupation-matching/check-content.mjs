// 建置前檢查 content/：缺圖、寫錯 id 或題目不夠圖時停止，避免有問題的版本上線。
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "content");
const { occupations, items, workplaces, duties, distractorCount } = JSON.parse(readFileSync(join(root, "content.json"), "utf8"));
const errors = [];
const warnings = [];

function checkImages(kind, ids) {
  for (const id of ids) if (!existsSync(join(root, kind, `${id}.webp`))) errors.push(`缺少圖片 content/${kind}/${id}.webp`);
  for (const file of readdirSync(join(root, kind))) {
    if (!file.startsWith(".") && !ids.includes(file.replace(/\.webp$/, ""))) warnings.push(`content/${kind}/${file} 沒有在 content.json 使用`);
  }
}
checkImages("people", occupations.map((job) => job.id));
checkImages("items", Object.keys(items));
checkImages("workplaces", Object.keys(workplaces));
checkImages("duties", Object.keys(duties));

for (const [kind, table] of Object.entries({ items, workplaces, duties })) {
  for (const [id, words] of Object.entries(table)) if (!words.zh || !words.en) errors.push(`${kind} 的 ${id} 缺少 zh 或 en`);
}

// avoid 用同一個名單排除物品、場所和職責，所以 id 不可以重複
const allIds = [items, workplaces, duties].flatMap(Object.keys);
for (const id of new Set(allIds.filter((id, i) => allIds.indexOf(id) !== i))) errors.push(`id「${id}」重複使用`);

for (const job of occupations) {
  const name = job.zh || job.id;
  if (!job.zh || !job.en) errors.push(`${job.id} 缺少 zh 或 en`);
  if (!/^#[0-9a-f]{6}$/i.test(job.color ?? "")) errors.push(`${name}：color 要寫成 #ee6f50 這種格式`);
  if (occupations.filter((other) => other.id === job.id).length > 1) errors.push(`職業 id「${job.id}」重複`);
  for (const id of job.items) if (!items[id]) errors.push(`${name}：找不到物品「${id}」`);
  if (!workplaces[job.workplace]) errors.push(`${name}：找不到場所「${job.workplace}」`);
  if (!duties[job.duty]) errors.push(`${name}：找不到職責「${job.duty}」`);
  const own = [...job.items, job.workplace, job.duty];
  for (const id of job.avoid) {
    if (!allIds.includes(id)) errors.push(`${name}：avoid 找不到「${id}」`);
    if (own.includes(id)) errors.push(`${name}：「${id}」是正確答案，不可以放進 avoid`);
  }
  const left = (table) => Object.keys(table).filter((id) => !own.includes(id) && !job.avoid.includes(id)).length;
  if (left(items) < distractorCount) errors.push(`${name}：可用的干擾物品少於 ${distractorCount} 件`);
  if (left(workplaces) < 3) errors.push(`${name}：可用的干擾場所少於 3 個`);
  if (left(duties) < 3) errors.push(`${name}：可用的干擾職責少於 3 個`);
}

for (const line of warnings) console.warn(`提醒：${line}`);
if (errors.length) {
  console.error(`內容有 ${errors.length} 個錯誤：\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`內容檢查通過：${occupations.length} 個職業、${Object.keys(items).length} 件物品`);
