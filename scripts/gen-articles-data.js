// 生成 src/lib/articles-data.json —— 把所有文章正文内联为静态 bundle 数据。
// Cloudflare Workers 运行时无法可靠读取打包文件，故构建期聚合，运行时零 fs。
// 用法：node scripts/gen-articles-data.mjs
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content", "articles");
const outPath = path.join(__dirname, "..", "src", "lib", "articles-data.json");

const map = {};
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith(".json")) continue;
  const slug = decodeURIComponent(f.replace(/\.json$/, ""));
  map[slug] = JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8"));
}

fs.writeFileSync(outPath, JSON.stringify(map));
console.log(`内联文章数: ${Object.keys(map).length} -> ${outPath}`);
