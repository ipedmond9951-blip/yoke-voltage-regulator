import { notFound } from 'next/navigation'
import { Metadata } from 'next'

// Import article data
import articlesData from '@/data/articles.json'

interface ArticlePageProps {
  params: {
    locale: string
    slug: string
  }
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
  const { locale, slug } = params
  
  // Find article by slug
  const article = articlesData.articles.find(a => a.id === slug)
  
  if (!article) {
    return {
      title: 'Article Not Found',
      description: 'The requested article could not be found.'
    }
  }

  const title = `${article.title} | YOKE AVR`
  const description = article.content[locale as keyof typeof article.content]?.substring(0, 160) || 
                      article.content.en.substring(0, 160) || 
                      'YOKE Automatic Voltage Regulator - Power conditioning solutions'

  return {
    title,
    description,
    keywords: article.tags.join(', '),
    openGraph: {
      title,
      description,
      type: 'article',
      locale,
    },
    alternates: {
      canonical: `/${locale}/industry/${slug}`,
      languages: {
        'en': '/en/industry/' + slug,
        'zh': '/zh/industry/' + slug,
        'es': '/es/industry/' + slug,
        'ar': '/ar/industry/' + slug,
        'fr': '/fr/industry/' + slug,
        'pt': '/pt/industry/' + slug,
        'ru': '/ru/industry/' + slug,
        'ja': '/ja/industry/' + slug,
        'de': '/de/industry/' + slug,
        'hi': '/hi/industry/' + slug,
      }
    }
  }
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const { locale, slug } = params
  
  // Find article by slug
  const article = articlesData.articles.find(a => a.id === slug)
  
  if (!article) {
    notFound()
  }

  const content = article.content[locale as keyof typeof article.content] || 
                  article.content.en

  // Calculate English content percentage
  const englishPercentage = article.english_content_percentage[locale as keyof typeof article.english_content_percentage] || 0

  return (
    <article className="max-w-4xl mx-auto px-6 py-12">
      {/* Article Header */}
      <header className="mb-12">
        <div className="mb-4">
          <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">
            {article.category}
          </span>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {article.title}
        </h1>
        
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>English Content: {englishPercentage}%</span>
          <span>•</span>
          <span>Tags: {article.tags.join(', ')}</span>
        </div>
      </header>

      {/* Article Content */}
      <div className="prose prose-lg max-w-none">
        <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
          {content}
        </div>
      </div>

      {/* Related Articles Section */}
      <section className="mt-16 pt-16 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Articles</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articlesData.articles
            .filter(a => a.id !== slug && a.category === article.category)
            .slice(0, 4)
            .map((relatedArticle) => (
              <a
                key={relatedArticle.id}
                href={`/${locale}/industry/${relatedArticle.id}`}
                className="block p-6 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {relatedArticle.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {relatedArticle.content[locale as keyof typeof relatedArticle.content]?.substring(0, 100) || 
                   relatedArticle.content.en.substring(0, 100)}...
                </p>
              </a>
            ))}
        </div>
      </section>
    </article>
  )
}

// Generate static params for all articles and locales
export function generateStaticParams() {
  const locales = ['en', 'zh', 'es', 'ar', 'fr', 'pt', 'ru', 'ja', 'de', 'hi']
  
  return articlesData.articles.flatMap(article =>
    locales.map(locale => ({
      locale,
      slug: article.id,
    }))
  )
}