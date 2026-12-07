# 2026-12-07 GSC「备用网页 / 已抓取未编入索引 / 404」处理记录

## 后台实况（Chrome-Debug CDP 18800 登录 GSC 抓取）
未编入索引 1900 / 已编入索引 1360，共 7 个原因：

| 原因 | 数量 | 验证状态 | 本轮处理 |
|---|---|---|---|
| 已抓取 - 尚未编入索引 | 1201 | 未启动 | 结构性减噪（见下） |
| 备用网页（有适当的规范标记） | 348 | 未启动 | 结构性减噪（见下） |
| 已发现 - 尚未编入索引 | 317 | 已通过 | 不动 |
| 网页会自动重定向 | 15 | 未启动 | 正常 |
| 未找到 (404) | 9 | 未启动 | 无需改代码（见下） |
| 重复网页，Google 选的规范网页与用户指定不同 | 6 | 未启动 | 后续观察 |
| 由于遇到其他 4xx 问题而被屏蔽 | 0 | 不适用 | 11-29 修复已生效 |

## 根因：翻译是模板话，sitemap/hreflang 却把 10 语言都当独立可索引页
抽查 `content/articles/*.json`：8 个非英语言的 `sections[].body` 几乎是同一句模板
（"This guide covers <英文slug>: growth opportunities..."，连 slug 都没翻译），每节 280–515 字符，
而英文每节 3400–5400 字符。`isArticleThinContent()` 判定：**311 篇里非英语言几乎 100% 是瘦内容**
（zh 311/311、ja 311/311、其余 310/311），页面 canonical 全部指向英文版。

但 sitemap 与 hreflang 仍然：
- 把 10 语言 × 311 篇 = 3110 个文章 URL 全部提交；
- 每个页面都声明 10 个 hreflang + x-default。
→ 一边说「这个 URL 独立可索引」（sitemap/hreflang），一边说「它是英文版的副本」（canonical），
Google 只能按 canonical 处理：348 条落进「备用网页」，1201 条「抓取后判定低价值不索引」，
同时白白消耗抓取配额。

## 修复（commit 30646cb，已上线）
- 新增 `src/lib/locale-index.ts`：`articleIndexableLocales(slug)`（en + 未瘦语言，带缓存）、
  `STATIC_INDEXABLE_LOCALES`（team 页 = en/zh）、`languageAlternates()`。
- `src/app/sitemap/[lang]/route.ts`：只输出自 canonical 的 URL；hreflang 只列这些语言。
- `industry/[slug]`、`team`、`team/[slug]` 的 `alternates.languages` 同步收窄，不再与 canonical 打架。
- `scripts/gsc-monitor.py`：sitemap 断言改为 en ≥300、其他语言 ≥8（其余语言现在只有静态页），
  并把「不许出现 Disallow: /_next/」等守卫一并保留。
- 结果：sitemap 3220 → **403**（en 322 = 8 静态 + 311 文章 + 3 作者；zh 11；其余 8–9）。

## 验证
- 本地 build + tsc 通过；本地起 next start 逐语言核对条数。
- 线上 `https://kk-electric.com/sitemap/{lang}` 全部为预期条数，index 10 个子 sitemap。
- 双向 hreflang 抽验：
  - `/ja/industry/african-avr-market-analysis`：canonical→en，仅 en + x-default ✔
  - `/es/industry/central-africa-avr-trade`（该文西语正文 0.81，非瘦）：自 canonical，与 en 页互相声明 es/fr/pt/ru/de/hi ✔
- `gsc-monitor.py` 6 类检查全绿。

## 404 的 9 条为何不改代码
1. 7 条形如 `https://kk-electric.com/jafunction link() { [native code] }`
   —— 11-29 前坏 CTA（`article.cta.link` 取到 `String.prototype.link`）遗留的伪 URL；
   数据已修（全仓 311 篇 cta 均为对象，0 处 native code），线上抽查 9 个相关页面 0 处残留。
   现在是 404，属正确信号，Google 会自然丢弃；硬造 301 反而要多写中间件去匹配带空格/括号的垃圾路径。
2. `https://kk-electric.com/html/body//h1` —— 第三方解析器造出来的畸形 URL，非本站产出。
3. `https://kk-electric.com/en/products/svc-3000va` —— 实测 200，GSC 数据陈旧（最后抓取 2026-06-08）。

## 真正待办的下一步（未做，需决策）
非英语言的 311×8 篇正文是模板话，这是 1201 条「已抓取未编入索引」的主因，代码层无解，
只能靠**真翻译**：按 section 逐段翻 en→es/fr/pt/ru/ja/de/hi/ar（保留 HTML 内链与产品锚点），
译完正文长度超过英文 50% 后，`isArticleThinContent` 自动翻假，页面自动自 canonical、
自动回到 sitemap 与 hreflang，无需再改代码。成本约 2488 页 × 7 节，需确认走哪条通道与预算。
