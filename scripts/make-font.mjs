// 產生只含用到的字的字體檔（Chiron GoRound TC，昭源環方，OFL 授權）。
// 完整中文字體有幾 MB，這裏掃描指定的檔案，只抽出出現過的字，放進一個 CSS。
// 用法：node scripts/make-font.mjs <輸出.css> <檔案或資料夾>...
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join } from "node:path";
import subsetFont from "subset-font";

const [output, ...inputs] = process.argv.slice(2);
const TEXT_FILES = new Set([".ts", ".tsx", ".js", ".json", ".html"]);

function read(path) {
  if (statSync(path).isDirectory()) return readdirSync(path).map((name) => read(join(path, name))).join("");
  if (!TEXT_FILES.has(extname(path))) return "";
  const text = readFileSync(path, "utf8");
  return extname(path) === ".json" ? text : text.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "");
}

const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("");
const chars = new Set(ascii + inputs.map(read).join(""));

const cssPath = createRequire(import.meta.url).resolve("@fontsource-variable/chiron-goround-tc/index.css");
const css = readFileSync(cssPath, "utf8");
const left = new Set([...chars].filter((char) => char.codePointAt(0) > 31));
const faces = [];

for (const [face] of css.matchAll(/@font-face\s*{[^}]*}/g)) {
  const ranges = face.match(/unicode-range:\s*([^;]+);/)[1].split(",").map((range) => {
    const [start, end = start] = range.trim().slice(2).split("-").map((hex) => parseInt(hex, 16));
    return [start, end];
  });
  const mine = [...left].filter((char) => ranges.some(([start, end]) => char.codePointAt(0) >= start && char.codePointAt(0) <= end));
  if (!mine.length) continue;
  mine.forEach((char) => left.delete(char));
  const file = readFileSync(join(dirname(cssPath), face.match(/url\(([^)]+)\)/)[1]));
  const subset = await subsetFont(file, mine.join(""), { targetFormat: "woff2" });
  const unicodes = mine.map((char) => `U+${char.codePointAt(0).toString(16)}`).join(",");
  faces.push(
    `@font-face{font-family:"GoRound";font-weight:200 900;font-display:block;src:url(data:font/woff2;base64,${subset.toString("base64")}) format("woff2");unicode-range:${unicodes}}`,
  );
}

const result = faces.join("\n") + "\n";
writeFileSync(output, result);
console.log(`字體：${chars.size} 個字元，${Math.round(result.length / 1024)} KB${left.size ? `；字體沒有：${[...left].join("")}` : ""}`);
