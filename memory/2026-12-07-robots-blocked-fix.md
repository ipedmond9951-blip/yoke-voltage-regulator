# 2026-12-07 GSC「已被 robots.txt 屏蔽」排查与修复

## 触发
Gmail 收到 GSC 告警（2026-12-06 18:32 PST / 12-07 10:32 北京时间）：
`https://kk-electric.com/` 上的网页因**新原因**无法编入索引 —— 已被 robots.txt 屏蔽。
上一轮（11-29）同款告警的原因是「其他 4xx」，已修复上线（commit 268d3be）。

## 排查
1. 线上 `robots.txt` 200，规则（改动前）：
   ```
   User-Agent: *
   Allow: /
   Disallow: /api/
   Disallow: /_next/
   Disallow: /product-upload
   Disallow: /analytics
   ```
   20 天前建站后就没动过，所以不是「最近被改坏」，而是 Google 重新抓取后发现了匹配这些规则的新 URL。
2. Googlebot UA 抓取与普通 UA 一致，不存在按 UA 分流。
3. sitemap 10 语言共 3220 URL，**没有任何一条**落在上述 Disallow 前缀里 → 说明被屏蔽的 URL 不是 sitemap 提交的页面，而是 Google 从 HTML 里发现的资源/入口链接。
4. 抽样 40 个页面 HTML：页内只指向 `/_next/static/*`（517 处）和 `/_next/image?url=...`（371 处）——
   全部落在 `Disallow: /_next/` 里。`/_next/image` 是图片优化器，被 robots 挡住等于所有图片对 Google 不可抓；同时 `/_next/static/` 是渲染必需的 JS/CSS 分块。
5. `/en/analytics`、`/en/product-upload` 都是 200 且可索引（客户端组件、无 metadata），只是根路径 `/analytics`、`/product-upload` 被 Disallow。
   robots 屏蔽不等于不进索引——它仍可能以「仅 URL」形式进索引，GSC 就报这条原因。

## 修复（commit b7f3b36）
- `src/app/robots.ts`：删掉 `Disallow: /_next/`、`/product-upload`、`/analytics`，只保留 `Disallow: /api/`（JSON 接口无 SEO 价值）。
- 新增 `src/app/[locale]/analytics/layout.tsx`、`product-upload/layout.tsx`：`robots: { index: false, follow: false }`——用 noindex 正确地挡索引，而不是用 robots.txt。
- `scripts/gsc-monitor.py`：断言反转（不许再出现 `Disallow: /_next/` 等三条），并新增「内页 200 且带 noindex」检查。
- 备份：`memory/backup-20261207-robots.ts`；回滚点 6065b1e。

## 验证
- 本地 build 通过；`.next/server/app/robots.txt.body` 只剩 `Disallow: /api/`；10 语言的 analytics/product-upload 预渲染页均带 `noindex, nofollow`，正常页无 noindex。
- `vercel deploy --prod --yes` 上线，别名 kk-electric.com。
- 线上：robots.txt 已生效；`/en/analytics`、`/en/product-upload`、`/ar/product-upload` 200 + noindex；`/en/products` 为 `index, follow`。
- sitemap 3220 URL 全量 HEAD 复测：3218 个 200，2 个并发超时复测均 200（无 4xx/5xx）。
- `/_next/image?url=%2Fimages%2Favr-logistics.jpg&w=640&q=75` 现返回 200 image/jpeg（改动前被 robots 挡）。
- `scripts/gsc-monitor.py` 全绿（6 类检查）。

## GSC 验证（已代点，2026-12-07）
登录 GSC 后台（Chrome-Debug 配置 CDP 18800）核实：
- 「网页索引编制」共 1900 未编入索引 / 1360 已编入索引；7 个原因。
- **已被 robots.txt 屏蔽 = 1 页**，唯一示例 URL：
  `https://kk-electric.com/_next/static/chunks/0tfc.fsrysf72.js?dpl=dpl_7Zf7oD4FYzRWbyp4oy1vnVwe9QVV`
  （首次检测 2026/12/4，最后抓取 12/5）→ 精确坐实「Disallow: /_next/ 挡住了 JS 分块」这一病根。
- 「由于遇到其他 4xx 问题而被屏蔽了」已为 **0**（11-29 那轮修复确认生效）；「已发现 - 尚未编入索引」317 已通过。
- 已点该原因的「验证修正情况」，状态变为 **验证已开始，开始日期 2026/12/6（GSC 太平洋日期）**，受影响网页数 1。
- 证据截图：`logs/gsc-robots-validation-20261207.png`、`logs/gsc-index-report-20261207.png`（logs/ 不入库）。
- 复访路径：`https://search.google.com/search-console/index?resource_id=https%3A%2F%2Fkk-electric.com%2F` → 「已被 robots.txt 屏蔽」行。

## 遗留
- 验证结果需等 Google 重抓（通常几天到 2 周）；GSC 会发「已成功修正/尚未修正」邮件，收到后按邮件结论跟进。
- 报告里 `备用网页（有适当的规范标记）348`、`已抓取-尚未编入索引 1201`、`404 9` 仍存在，属内容/规范化层面的老问题，未在本轮处理；需要时单独立项。
- `/api/` 保持 Disallow 是有意的；若日后 GSC 仍报该原因，先看示例 URL 再判断。
