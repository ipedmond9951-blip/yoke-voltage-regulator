// 生成 src/lib/articles-data-compressed.ts —— 把全部文章 gzip+base64 内联进 bundle。
// Cloudflare Workers 运行时无法可靠读打包文件（readdirSync 不支持、cwd 路径不一致），
// 且 SSG cache 需 R2（开通需绑卡），故将数据压缩内联：17MB JSON → ~5MB base64(gzip)。
// 用法：node scripts/gen-articles-data.js
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const dir = path.join(__dirname, "..", "content", "articles");
const outPath = path.join(__dirname, "..", "src", "lib", "articles-data-compressed.ts");

const map = {};
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith(".json")) continue;
  const slug = decodeURIComponent(f.replace(/\.json$/, ""));
  map[slug] = JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8"));
}

const json = JSON.stringify(map);
const gz = zlib.gzipSync(json, { level: 9 });
const b64 = gz.toString("base64");

const header =
  "// 构建期自动生成（scripts/gen-articles-data.js）：全部文章 gzip+base64 内联数据。\n" +
  "// 运行时由 src/lib/articles.ts 解压到内存，零 fs 依赖，兼容 Cloudflare Workers。\n" +
  "// 增删文章后需重跑（npm run build 的 prebuild 会自动执行）。\n";

fs.writeFileSync(outPath, header + "export const ARTICLES_GZIP_B64 = \"" + b64 + "\";\n");

console.log(`文章数: ${Object.keys(map).length}`);
console.log(`JSON 原始: ${(json.length / 1024 / 1024).toFixed(1)}MB -> gzip+base64: ${(b64.length / 1024 / 1024).toFixed(1)}MB`);
