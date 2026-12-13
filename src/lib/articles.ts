import { gunzipSync } from 'node:zlib'
import { ARTICLES_GZIP_B64 } from './articles-data-compressed'

export interface ArticleSection {
  id: string
  heading: Record<string, string>
  body?: Record<string, string>
  table?: {
    headers: string[]
    rows: string[][]
  }
  faqItems?: Array<{
    q: Record<string, string>
    a: Record<string, string>
  }>
}

export interface Article {
  slug: string
  category: string
  date: string
  readTime: number
  image: string
  title: Record<string, string>
  description: Record<string, string>
  keywords: string
  sections: ArticleSection[]
  relatedProducts: string[]
  relatedArticles?: Array<{ slug: string; title: string }>
  cta: {
    text: Record<string, string>
    buttonText: Record<string, string>
    link: string
  }
  // Optional E-E-A-T / routing fields present on a subset of articles
  authorSlug?: string
  author?: string | { name?: string }
  redirectTo?: string
  schema?: string
  updatedDate?: string
}

// 文章数据在构建期由 scripts/gen-articles-data.js 压缩内联（gzip+base64），
// 模块加载时解压到内存。构建期（Node）与生产运行时（Cloudflare Workers，
// nodejs_compat 提供 zlib）走同一份数据，零 fs 依赖。
// 增删文章后重跑 node scripts/gen-articles-data.js（npm run build 的 prebuild 自动执行）。
const DB: Record<string, Article> = (() => {
  try {
    const json = gunzipSync(Buffer.from(ARTICLES_GZIP_B64, 'base64')).toString('utf-8')
    return JSON.parse(json) as Record<string, Article>
  } catch (e) {
    console.error('Failed to decompress articles data:', e)
    return {}
  }
})()

export function getAllArticles(): Article[] {
  return Object.values(DB)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getArticleBySlug(slug: string): Article | null {
  // URL-encoded Chinese characters need to be decoded before lookup
  return DB[decodeURIComponent(slug)] ?? null
}

export function getAllSlugs(): string[] {
  return Object.keys(DB)
}

export function isArticleThinContent(article: Article, locale: string): boolean {
  if (locale === 'en') return false
  let enTotal = 0
  let locTotal = 0
  for (const s of article.sections) {
    const enBody = s.body?.en || ''
    const locBody = s.body?.[locale] || ''
    enTotal += enBody.length
    locTotal += locBody.length
  }
  if (enTotal === 0) return false
  return (locTotal / enTotal) < 0.5
}

export function getArticlesByAuthorSlug(authorSlug: string, excludeSlug?: string, limit: number = 4): Article[] {
  return getAllArticles()
    .filter(a => a.authorSlug === authorSlug && a.slug !== excludeSlug)
    .slice(0, limit)
}
