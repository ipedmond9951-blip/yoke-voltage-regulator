// 生成 src/lib/article-slugs.ts
// 用途：Cloudflare Workers 运行时不支持 fs.readdirSync，故在构建期把文章 slug
// 清单固化成静态数组。增删 content/articles/*.json 后重跑本脚本即可。
//   node scripts/gen-article-slugs.mjs
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content", "articles");
const outPath = path.join(__dirname, "..", "src", "lib", "article-slugs.ts");

const slugs = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => decodeURIComponent(f.replace(/\.json$/, "")));

const header =
  "// 构建期自动生成的文章 slug 清单，用于替代运行时 fs.readdirSync（Cloudflare Workers 不支持目录列举）。\n" +
  "// 文章正文仍按需 readFileSync 读取已打包进 bundle 的 content/articles/<slug>.json。\n" +
  "// 增删文章后需重跑：node scripts/gen-article-slugs.mjs\n";

fs.writeFileSync(outPath, header + "export const ARTICLE_SLUGS: string[] = " + JSON.stringify(slugs) + ";\n");

console.log(`生成 slug 数: ${slugs.length} -> ${outPath}`);
