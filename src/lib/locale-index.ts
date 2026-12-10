import { locales } from '@/i18n'
import { getArticleBySlug, isArticleThinContent, type Article } from '@/lib/articles'

/**
 * 站点「可索引语言」判定 —— 单一事实源。
 *
 * 背景（2026-12-07 GSC 复核）：
 * - 311 篇文章的 8 个非英语言正文几乎是同一句模板话（每节重复 slug 原文），
 *   命中 isArticleThinContent（本地正文 < 英文 50%），页面 canonical 指向英文版。
 * - 但 sitemap 与 hreflang 却仍把 10 个语言全部声明为「独立可索引页」，
 *   与 canonical 自相矛盾 → GSC 报「备用网页（有适当的规范标记）」348 +
 *   「已抓取 - 尚未编入索引」1201，白白消耗抓取配额。
 * - 这里统一只声明「自 canonical、真正可索引」的语言，sitemap 与 hreflang 都以此为准。
 *
 * 翻译补齐后（某语言正文 ≥ 英文 50%），该语言会自动回到 sitemap/hreflang，无需改代码。
 */

/** team / about 这类静态页仍是手写模板的语言白名单（zh 有真实翻译，其余是英文兜底） */
export const THIN_STATIC_LOCALES = new Set(['es', 'ar', 'fr', 'pt', 'ru', 'ja', 'de', 'hi'])

/** 静态页（team 等）可索引语言 */
export const STATIC_INDEXABLE_LOCALES: string[] = locales.filter((l) => !THIN_STATIC_LOCALES.has(l))

/** 某篇文章在各语言下是否自 canonical（en 永远可索引） */
const cache = new Map<string, string[]>()

export function articleIndexableLocales(slug: string): string[] {
  const hit = cache.get(slug)
  if (hit) return hit
  const article = getArticleBySlug(slug) as Article | null
  const langs = !article || !article.sections
    ? ['en']
    : locales.filter((l) => l === 'en' || !isArticleThinContent(article, l))
  cache.set(slug, langs)
  return langs
}

/** 生成 hreflang 映射（只含可索引语言 + x-default → 英文） */
export function languageAlternates(
  langs: string[],
  make: (locale: string) => string,
): Record<string, string> {
  const map: Record<string, string> = { 'x-default': make('en') }
  for (const l of langs) map[l] = make(l)
  return map
}

/**
 * 静态页（home / products / faq / about / contact / terms 等）的
 * canonical + hreflang 单一口径。与文章页保持一致：
 * - 命中 THIN_STATIC_LOCALES 的语言是英文兜底，canonical 回指 /en/，
 *   避免「同一份英文内容 × 多个 locale URL」被 Google 判为重复 / 备用网页。
 * - hreflang 只声明 STATIC_INDEXABLE_LOCALES（真正有本地化的语言）。
 *
 * 某静态语言补出真实本地化后，把它移出 THIN_STATIC_LOCALES 即自动恢复独立收录。
 */
export function staticAlternates(
  baseUrl: string,
  locale: string,
  path: string,
): { canonical: string; languages: Record<string, string> } {
  const suffix = path === '' ? '' : path
  const selfCanonical = STATIC_INDEXABLE_LOCALES.includes(locale)
  const canonical = selfCanonical ? `${baseUrl}/${locale}${suffix}` : `${baseUrl}/en${suffix}`
  return {
    canonical,
    languages: languageAlternates(STATIC_INDEXABLE_LOCALES, (l) => `${baseUrl}/${l}${suffix}`),
  }
}
