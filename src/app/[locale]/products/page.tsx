import { type Locale, t, locales } from '@/i18n'
import type { Metadata } from 'next'
import { allProducts } from '@/lib/products'
import MaterialsSection from '@/components/MaterialsSection'
import ProductSearchSection from '@/components/ProductSearchSection'
import ProductSchema from '@/components/ProductSchema'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'
import ProductsContentSection from '@/components/ProductsContentSection'
import StatisticsSection from '@/components/StatisticsSection'
import LocalInfoBlock from '@/components/LocalInfoBlock'

const productText: Record<string, Record<string, string>> = {
  en: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
  zh: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA高精度', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
  es: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
  ar: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
  fr: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
  pt: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
  ru: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
  ja: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
  de: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
  hi: { svc3000va: 'SVC-3000VA', tnd3000va: 'TND-SVC-3000VA', svc10kva: 'SVC-10KVA', svc30kva: 'SVC-30KVA', svc50kva: 'SVC-50KVA', svc60kva: 'SVC-60KVA' },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params
  const locale = (localeParam as Locale) || 'en'
  const siteUrl = 'https://kk-electric.com'
  
  const metaTitle = t(locale, 'products.title')
  const metaDescription = t(locale, 'products.subtitle')
  
  return {
    title: metaTitle,
    description: metaDescription,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${siteUrl}/${locale}/products`,
      type: 'website',
    },
    alternates: {
      canonical: `${siteUrl}/${locale}/products`,
      languages: Object.fromEntries([
        ['x-default', `${siteUrl}/en/products`],
        ...locales.map(l => [l, `${siteUrl}/${l}/products`]),
      ]),
    },
  }
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params
  const locale = (localeParam as Locale) || 'en'
  const texts = productText[locale] || productText.en

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-primary-800 to-primary-900 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{t(locale, 'products.allProducts')}</h1>
          <p className="text-primary-200 text-base md:text-lg max-w-2xl">{t(locale, 'products.subtitle')}</p>
          <ProductSearchSection
            products={allProducts}
            locale={locale}
            texts={texts}
          />
        </div>
      </section>

      <StatisticsSection locale={locale} />

      <ProductsContentSection locale={locale} />

      {locale !== 'en' && <div className="container mx-auto px-4 sm:px-6"><LocalInfoBlock locale={locale} /></div>}

      <ProductSchema products={allProducts} locale={locale} />

      <BreadcrumbSchema locale={locale} pageName={t(locale, 'nav.products')} pageUrl="/products" />

    </div>
  )
}
