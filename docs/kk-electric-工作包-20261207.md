# kk-electric.com（YOKE 稳压器站）工作包

> 交付对象：OpenClaw（执行方）
> 出具日期：2026-12-07　｜　站长：ipedmond9951 / Edmond
> 目的：把 GSC 后台「1900 条未编入索引」的存量问题、内容质量、技术债一次性推进，并给出可复现的验收口径。

---

## 一、项目档案（先读，所有路径与 ID 以此为准）

| 项 | 值 |
|---|---|
| 站点 | `https://kk-electric.com`（无 www，别加 www） |
| 品牌 | YOKE AVR 自动稳压器；联系邮箱 `info@yoke-electric.com` |
| 目标市场 | 非洲（尼日利亚/加纳/肯尼亚等）+ 印度 + 拉美 + 全球英文区 |
| 本地仓库 | `~/Projects/kk-electric`（macOS，Mac mini） |
| 远端 | `https://github.com/ipedmond9951-blip/yoke-voltage-regulator`，生产分支 `main` |
| Vercel | projectId `prj_oOCW3C2f7quo3ruLres4ZuZgulNe`，teamId `team_zpNihQv4m6nG8EPZqu079v8k`，项目名 `yoke-voltage-regulator` |
| 部署方式 | **无 GitHub 自动部署**，必须 CLI：`vercel deploy --prod --yes` |
| Vercel token | 走仓库内 `scripts/vercel_auth.py` / `scripts/vercel-token.py`，勿直读 auth.json、勿把 token 写进代码 |
| 技术栈 | Next.js App Router + Tailwind，静态预渲染（SSG），构建 `npm run build` |
| 语言 | 10 个 locale：`en zh es ar fr pt ru ja de hi`，路由 `/{locale}/...` |
| 文章 | 311 篇，`content/articles/<slug>.json` |
| 作者 | 3 个：`oshan-zhang`、`anna-kim`、`kennedy-mutua` |
| 产品 slug | `svc-3000va`、`tnd-svc-3000va`、`svc-10kva`、`svc-30kva`、`svc-50kva`、`svc-60kva` |
| GSC token | `UTGkDx8G0Uk-u5s04dxGcT9Cb4jREmgBXJS5r3biwMw`（区分大小写，在 `src/app/layout.tsx`） |
| 定时任务 | 5 个 launchd：`com.kk-electric.{gsc-monitor,cwv-audit,hreflang-audit,indexnow-ping,schema-validator}`，日志在仓库 `logs/` |
| 巡检脚本 | `python3 scripts/gsc-monitor.py`，退出码 0 = 全部通过 |

---

## 二、红线（违反即打回，不要自行变通）

1. **robots.txt 不许恢复 `Disallow: /_next/`**，也不许屏蔽 `/analytics`、`/product-upload`。2026-12-06 GSC「已被 robots.txt 屏蔽」就是 `/_next/` 挡了 JS 分块和图片优化器导致的。内部页靠 `noindex`（各自目录的 `layout.tsx`）挡索引，不靠 robots。
2. **sitemap/robots 只允许一个生成者**：`src/app/sitemap/[lang]/route.ts` 与 `src/app/robots.ts`。禁止引入 `next-sitemap` 或任何 postbuild 二次生成。
3. **Next 动态段必须 `dynamicParams = false` + `notFound()`**（industry/products/team），否则未知 slug 返回 200 软 404。这是已经踩过的坑，不许为了"省事"改回去。
4. **不许编造事实**：认证只写 CE & CB；不写没做过的测试报告、不写具体价格、不写不存在的仓库/工厂地址；发货地口径不要伪造。
5. **不许把内部工具页暴露成公开内容**（analytics / product-upload 只能是 noindex，不进 sitemap）。
6. **改配置类操作先备份**（改前文件复制到 `memory/backup-YYYYMMDD-<主题>/` 并随提交入库），提交信息里写清回滚点。
7. **共享仓库改动必须立刻 commit 并 push**，工作区会被其他流水线 reset 冲掉。
8. 不许改 `archive/tradego-legacy/`（只读历史归档）。

---

## 三、当前基线（改动前后都用这组数对比）

GSC「网页索引编制」2026-12-07 读到的：

| 指标 | 现值 |
|---|---|
| 已编入索引 | 1360 |
| 未编入索引 | 1900 |
| 已抓取 - 尚未编入索引 | 1201 |
| 备用网页（有适当的规范标记） | 348 |
| 已发现 - 尚未编入索引 | 317（已通过） |
| 网页会自动重定向 | 15 |
| 未找到 (404) | 9 |
| 重复网页，Google 选的规范网页与用户指定不同 | 6 |
| 由于遇到其他 4xx 问题而被屏蔽 | 0（2026-11-29 修复已生效） |
| 已被 robots.txt 屏蔽 | 1（2026-12-07 已点「验证修正」，验证中） |
| sitemap 提交 URL 总数 | 403（en 322 / zh 11 / 其余 8–9） |

**基线结论**：站上 311 篇文章的 8 个非英语言正文是模板话（每节重复同一句 "This guide covers <英文slug>: growth opportunities..."，长度 ≈ 英文的 10%），命中 `isArticleThinContent()`，页面 canonical 指向英文版。sitemap 与 hreflang 已按 canonical 收窄（只提交自 canonical 的 403 条）。**剩下 1201 条「已抓取未索引」的根子是翻译质量，代码层无解。**

---

## 四、工作事项（按优先级，可并行）

### W1【P0，最大收益】补齐 8 语言正文翻译（311 篇 × 8 语言）

**背景**：这是 1201 条未索引的主因，也是多语言 SEO 唯一的真实增量。

**工作内容**
- 对 `content/articles/*.json` 逐文件、逐 section 翻译：`sections[].body`（HTML 字符串）、`sections[].heading`、`sections[].faqItems[].q/a`、`description`、`cta.text`、`cta.buttonText`。
- 语言优先级：`fr → es → pt → ar → hi → ru → de → ja`（按目标市场：非洲法语区、拉美、印度、俄语区；ja/de 最后）。
- 保留 HTML 结构：`<p>`、`<ul>/<li>`、`<strong>`、`<h3>` 等标签不变；内链必须**按语言改写**（`/en/products` → `/fr/products`，`/en/industry/<slug>` → `/fr/industry/<slug>`）；产品名、型号（SVC-3000VA / TND-SVC / AVR）、认证缩写（CE/CB）、单位（kVA/V/A/Hz）不翻译。
- 建术语表并全站一致：voltage regulator=稳压器/regulador/stabilisateur/munazzim…、three-phase、single-phase、buck-boost、surge、dye-sublimation 等固定译法先定表再翻。
- **不许**把英文段落原样留在目标语言里（除型号、品牌、专有名词）。

**工作标准**
- 逐段翻译，不许"改写要点"式简化；每段语义与英文一一对应。
- 目标语言正文总长度 ≥ 英文的 **60%**（判定门槛是 50%，留安全边际；日文/中文字符密度高，按字符数比即可，但内容不得少于原文段落数）。
- 每篇每个 section 都要有目标语言正文，不许只翻首节。
- 单篇翻译完后自检：段落数一致、标签闭合、内链语言正确、无残留英文整句。

**验收标准（硬指标，全部满足才算过）**
1. 脚本判定：对目标语言，`sum(len(body[locale])) / sum(len(body.en)) ≥ 0.6`，且 311 篇全部达标（不是抽样）。
2. 段落数一致率 100%：每个 section 的 `body[locale]` 非空。
3. 英文残留检测：目标语言正文中不含 ≥8 个连续英文单词的句子（型号/品牌白名单除外）。
4. 内链检测：`body[locale]` 里所有 `/` 开头的 href 都以 `/{locale}/` 开头。
5. 构建与线上：
   - `npm run build` 通过；
   - `vercel deploy --prod --yes` 上线；
   - 该语言页面 `https://kk-electric.com/{locale}/industry/<slug>` 的 `<link rel="canonical">` 变为自指（不再指向 `/en/`）；
   - `https://kk-electric.com/sitemap/{locale}` 自动包含该语言文章（数量从 8–9 涨到 ~319+），且 hreflang 双向声明（en 页出现该语言，该语言页出现 en）。
6. GSC 侧（2–4 周后观察，不作为当次打回条件，但需记录）：该语言「已抓取-尚未编入索引」下降、「已编入索引」上升。
7. 交付：每个语言一批，单独 commit（`content(i18n): translate 311 articles to fr`），提交前附一份自检报告 `memory/<date>-i18n-<locale>.md`（达标篇数、最长/最短比值、残留检测结果）。

**禁止**：机翻后不校对直接提交导致语义错乱；把 8 个语言塞进一个 commit 导致无法回滚单语种。

---

### W2【P1】文章质量提升（针对「已抓取-尚未编入索引」的英文部分）

**背景**：1201 条里有相当比例是英文页（如 `avr-domestic-vs-industrial`、`avr-market-competitive-landscape`），说明单靠 311 篇同模板生成的文章，Google 判定价值不足。

**工作内容**（按篇改，不要批量再生）
- 每篇补：1 个与主题相关的**具体数据或场景细节**（如某国电网电压波动区间、典型负载功率、现场故障现象），可核实、不编造；
- 补 1–2 条站内互链（相关产品页 + 2 篇同主题文章），锚文本自然；
- 补/完善 3 条 FAQ（`sections[].faqItems` 或独立 FAQ 段），问答要具体（含数值、型号、选型条件），不是"要不要买稳压器"这种废话；
- 每篇正文英文 ≥ 1200 词，H2 层级清晰，首段直接回答问题（GEO 可摘取性）；
- 至少 4 篇存在 schema 质量问题的先修：`en_links_5` 4 篇（内链不足 5 条）、`keywords_4_8` 3 篇（关键词 4–8 个）、`faq_3` 1 篇（FAQ 不足 3 条）、`no_future_date` 4 篇（日期写到未来）。

**工作标准**
- 一篇文章一次提交，提交信息写 `content(quality): <slug> — add data/FAQ/internal links`。
- 不许复制其他文章的段落凑字数。
- 事实性数据必须能给出出处（行业报告/标准/公开统计），在文章末尾或脚注注明来源；给不出出处的数字一律不写。

**验收标准**
1. 被改文章的 `keywords` 数量 4–8、内链 ≥5、FAQ ≥3、`date` 不晚于当天。
2. `python3 scripts/schema-validator.py --slug <slug>` 对该篇 0 issue。
3. 线上页面 200，canonical 自指，Article/FAQ schema 通过结构校验（全量 `python3 scripts/schema-validator.py` 报告比对）。
4. 全量跑 `schema-validator.py`，issue 数较基线只降不升（基线：`en_links_5` 4、`keywords_4_8` 3、`faq_3` 1、`no_future_date` 4）。

---

### W3【P1】404 残留清理与死链监控

**现状**：9 条 404 已逐条核对，**当前不需要改代码**：
- 7 条形如 `/{locale}function link() { [native code] }`：11-29 修复前的坏 CTA 遗留伪 URL，数据已干净，404 是正确信号，Google 会自行丢弃；
- 1 条 `/html/body//h1`：第三方解析器造的畸形 URL；
- 1 条 `/en/products/svc-3000va`：实测 200，GSC 数据陈旧。

**工作内容**
- 每周跑一次全站链接扫描：抓 10 个语言 sitemap 全部 URL + 各页内链，找 4xx/5xx；
- 新出现的 404 必须定位来源页（哪个页面的 href 指向它）并修来源，不要只加 redirect 兜底；
- 在 `scripts/` 下补一个 `link-audit.py`（或复用 `cwv-audit.py` 的模式），纳入 launchd 周跑。

**验收标准**
1. sitemap 内全部 URL 返回 200（允许 3xx 仅限显式设计的规范化跳转）。
2. 站内 href 无死链（抽样 100 页，0 个 4xx）。
3. GSC「未找到 (404)」数量不增长；出现新增立即在 `memory/` 记一条原因与修复。

---

### W4【P1】转化链路与 CRM 落地（业务风险项）

**现状**：`.env.local` 里 `CRM_API_URL` 指向本地 tunnel，线上表单提交依赖它；一旦 tunnel 断，询盘丢失。

**工作内容**
- 把询盘落库改成**生产可用的稳定入口**（Vercel 环境变量指向正式 CRM 域名，或写入 Supabase/飞书多维表作为中间落库）；
- 表单加失败兜底：接口失败时页面明确提示 + 同时发 Resend 邮件到 `info@yoke-electric.com`，不许静默失败；
- 落库字段口径固定：source=`tradego_website`（沿用现有口径）、页面 URL、locale、产品型号、留言、联系方式、时间戳；
- 加去重键，避免重复提交产生重复线索。

**验收标准**
1. 线上真实提交一次（测试数据），CRM/中间表能查到记录，字段齐全，`source` 正确。
2. 接口 500 时，页面有明确提示且邮件兜底成功（用错误注入验证）。
3. 同一内容重复提交 2 次，落库 1 条。

---

### W5【P2】GA4 与转化埋点核对

**现状**：`NEXT_PUBLIC_GA_MEASUREMENT_ID` 的归属（是否复用 TradeBrain 的 GA 属性）未核对；GA4 后台是否有数据未验证。

**工作内容**
- 确认测量 ID 归属哪个 GA4 属性，是否本站专用；若共用，建本站独立属性与数据流；
- 核对关键事件：`generate_lead`（表单成功）、`contact_click`（WhatsApp/邮件点击）、`product_view`、`language_switch`；
- 在 GA4 后台「实时」验证事件到达，**不要只看源码判断有没有埋码**（本机会拦 GA 域，源码看不出实际到达）。

**验收标准**
1. GA4 实时报告能看到上述 4 个事件，参数含 locale 与页面路径。
2. 与 CRM 落库条数对得上（同一天表单成功数一致，误差 ≤1）。

---

### W6【P2】CWV 与移动端体验

**工作内容**
- 跑 `python3 scripts/cwv-audit.py`，按报告修 LCP（首屏大图改用 `next/image` + 合适尺寸，避免 1920 宽图直出）、CLS（图片位预留尺寸）、INP（长任务拆分）；
- 关键资源 preload 按 locale 控制，不要把 10 个语言的资源都预加载。

**验收标准**
1. GSC「核心网页指标」移动端与桌面端「良好」比例 ≥90%（当前基线以报告为准）。
2. 首页与 5 个主力产品页 LCP < 2.5s（4G 模拟）、CLS < 0.1、INP < 200ms。

---

### W7【P2】结构化数据与 GEO 可摘取性

**工作内容**
- 校验 Organization / Product / Article / FAQ / Breadcrumb schema 的必填字段与一致性（不写价格、不写库存）；
- 每篇英文文章首段给"一句话结论"（40–60 词），便于 AI 搜索摘取；
- 关键页面提供 `llms.txt`（若采用），列站点结构与主力产品/文章，不堆关键词。

**验收标准**
1. `python3 scripts/schema-validator.py` 全量 0 issue（或较基线只降不升）。
2. 富媒体结果校验无 error，warning 可接受但需记录。
3. 随机 10 篇英文文章，首段均在 60 词内给出结论，无"本文将介绍…"式空转。

---

### W8【P2】多语言页面体验（与 W1 联动）

**工作内容**
- 语言切换器在任何页面都保持当前路径（`/fr/industry/x` ↔ `/en/industry/x`），不要回首页；
- 阿拉伯语页面 `dir="rtl"` 与排版检查；
- 非英语页面不要出现英文导航/按钮残留。

**验收标准**
1. 10 个语言 × 首页/产品列表/一篇文章，切换语言后停留在对应页面。
2. `/ar/*` 页面 `dir="rtl"` 生效，布局不错位。
3. 语言页面的按钮、导航、表单标签均为目标语言（W1 完成后）。

---

### W9【P3】监控与运营基建

**工作内容**
- 每周固定跑：`gsc-monitor.py`（站点健康）、`schema-validator.py`（内容质量）、`cwv-audit.py`（性能）、新增 `link-audit.py`（死链）；
- GSC 每周导出一次「网页索引编制」7 个原因的数量，写进 `memory/gsc-weekly.md` 累计趋势；
- 收到 GSC 邮件告警（`sc-noreply@google.com`）当日处理，处理后回写一条 `memory/` 记录。

**验收标准**
1. `logs/` 里每周有 4 类报告，launchd 退出码 0。
2. `memory/gsc-weekly.md` 有连续 4 周数据，能看出趋势。
3. 告警邮件 24 小时内有一条对应处理记录。

---

## 五、通用工作流程（每个事项都按这个走）

1. `cd ~/Projects/kk-electric && git pull`，确认工作区干净。
2. 改前备份：`mkdir -p memory/backup-$(date +%Y%m%d)-<主题> && cp <改动文件> memory/backup-.../`。
3. 小步改，本地验证：`npm run build`（必须过）；涉及 SEO 的再跑 `python3 scripts/gsc-monitor.py`。
4. 提交：`git add -A && git commit -m "<type>(<scope>): <说明>"`，立刻 `git push origin main`。
5. 部署：`cd ~/Projects/kk-electric && vercel deploy --prod --yes`（**没有 GitHub 自动部署**）。
6. 线上验证（见第六节命令），把结果写进 `memory/<date>-<主题>.md`。
7. 涉及 GSC 问题的，登录 GSC 后台核对数量变化；需要「验证修正」的点一下并在记录里写明。

**分支策略**：单人运营，直接 `main`；但每个事项必须独立 commit，保证可单点回滚（`git revert <sha>`）。

---

## 六、验收命令（可直接复制执行）

```bash
cd ~/Projects/kk-electric

# 1) 构建
npm run build

# 2) 站点健康（sitemap/robots/10 语言页/40 个 canonical）
python3 scripts/gsc-monitor.py; echo "exit=$?"

# 3) sitemap 条数（en 应 ≈322，其余语言按已翻译文章数增长）
for l in en zh es ar fr pt ru ja de hi; do printf "%s: " $l; curl -s "https://kk-electric.com/sitemap/$l" | grep -c "<loc>"; done

# 4) 瘦内容判定（W1 用；输出各语言达标篇数）
python3 - <<'EOF'
import json,glob,collections
L=['zh','es','ar','fr','pt','ru','ja','de','hi']
ok=collections.Counter()
for f in glob.glob('content/articles/*.json'):
    d=json.load(open(f)); s=d.get('sections',[])
    en=sum(len(x.get('body',{}).get('en','') or '') for x in s)
    for l in L:
        lb=sum(len(x.get('body',{}).get(l,'') or '') for x in s)
        if en and lb/en>=0.6: ok[l]+=1
print('达标/311：', dict(ok))
EOF

# 5) hreflang 双向（某篇已翻译文章应互指）
curl -s "https://kk-electric.com/en/industry/<slug>" | grep -oE '<link rel="alternate"[^>]*>'
curl -s "https://kk-electric.com/fr/industry/<slug>" | grep -oE '<link rel="alternate"[^>]*>'

# 6) canonical 自指
curl -s "https://kk-electric.com/fr/industry/<slug>" | grep -o '<link rel="canonical"[^>]*>'

# 7) 全站 200 扫描（读 sitemap 全部 URL）
for l in en zh es ar fr pt ru ja de hi; do curl -s "https://kk-electric.com/sitemap/$l"; done \
 | grep -oE "<loc>[^<]+" | sed 's/<loc>//' \
 | xargs -P 20 -I{} curl -s -o /dev/null -w "%{http_code} %{url_effective}\n" -m 20 {} \
 | awk '$1!=200{print}' | head -20

# 8) 结构化数据
python3 scripts/schema-validator.py 2>&1 | tail -20

# 9) 内容质量单篇
python3 scripts/schema-validator.py --slug <slug>
```

---

## 七、交付物与回写要求

每个事项完成后，在 `memory/` 留一份记录，格式：

```
# <日期> <事项编号> <一句话结论>
## 改了什么（文件 + 行为）
## 为什么（根因）
## 验证结果（贴命令输出关键行）
## 回滚点（commit sha）
## 遗留/下一步
```

并在 `memory/gsc-weekly.md` 追加当周 GSC 七类数量。

**不要**只汇报"已完成"，必须带验证输出；验收方会按第六节命令复跑。

---

## 八、优先级与建议节奏

| 周 | 事项 | 产出 |
|---|---|---|
| 第 1 周 | W3（死链监控）+ W4（CRM 兜底） | 转化链路不再丢单；死链有周报 |
| 第 2–3 周 | W1 法语 + 西语（622 篇） | sitemap/fr、sitemap/es 从 8–9 涨到 ~319；canonical 自指 |
| 第 4–5 周 | W1 葡语 + 阿语 + 印地语（933 篇） | 同上 |
| 第 6 周 | W1 俄语 + 德语 + 日语（933 篇）+ W2 首批 20 篇英文提质 | 全语言自 canonical；英文质量分提升 |
| 第 7 周 | W5 + W6 + W7 + W8 | 埋点闭环、CWV 良好、schema 0 issue、多语言体验 |
| 第 8 周 | W2 剩余 + W9 固化 | 周报机制成型，GSC 未索引数开始下降 |

**核心判断标准**：2–4 周后 GSC「已抓取-尚未编入索引」与「备用网页」两项合计应明显下降，「已编入索引」从 1360 上升；如果 W1 完成后这两个数不动，说明翻译仍被判为低价值，需回到 W2 的"具体数据 + 内链 + FAQ"标准加强，而不是继续堆语言。
