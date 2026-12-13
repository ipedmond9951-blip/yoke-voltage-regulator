import fs from 'fs'
import path from 'path'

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

const articlesDir = path.join(process.cwd(), 'content', 'articles')

// 说明：以下 fs 读取只在「构建期」发生——
//   - 文章详情页是 dynamicParams=false 的纯 SSG，build 时 generateStaticParams 枚举 slug、
//     预渲染成静态 HTML 进 route cache，生产运行时直接 serve 预渲染结果，不再调用本模块。
//   - sitemap 也改为构建期静态生成（见 src/app/sitemap/[lang]/route.ts 的 force-static），
//     因此运行时（Cloudflare Workers）不会执行任何 fs 读取，规避 workerd 不支持 readdirSync
//     与 process.cwd 路径不一致的问题。
// 切勿在本模块引入运行时（请求期）调用路径，否则 Cloudflare Workers 会因 fs 不可用而失败。
export function getAllArticles(): Article[] {
  if (!fs.existsSync(articlesDir)) return []
  return fs.readdirSync(articlesDir)
    .filter(f => f.endsWith('.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(articlesDir, f), 'utf-8')) as Article)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getArticleBySlug(slug: string): Article | null {
  // URL-encoded Chinese characters need to be decoded before file lookup
  const decodedSlug = decodeURIComponent(slug)
  const filePath = path.join(articlesDir, `${decodedSlug}.json`)
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as Article
  } catch {
    return null
  }
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(articlesDir)) return []
  return fs.readdirSync(articlesDir)
    .filter(f => f.endsWith('.json'))
    .map(f => decodeURIComponent(f.replace('.json', '')))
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
  const all = getAllArticles()
  return all
    .filter(a => a.authorSlug === authorSlug && a.slug !== excludeSlug)
    .slice(0, limit)
}
