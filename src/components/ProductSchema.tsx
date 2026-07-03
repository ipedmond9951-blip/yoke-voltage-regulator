'use client'

import { type Locale, t } from '@/i18n'
import { getProductText } from '@/lib/products'
import type { Product } from '@/lib/products'

interface ProductSchemaProps {
  products: Product[]
  locale: Locale
}

export default function ProductSchema({ products, locale }: ProductSchemaProps) {
  return (
    <>
      {products.map((product) => {
        const text = getProductText(locale, product.nameKey)
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: text.name,
          description: text.desc,
          image: `https://kk-electric.com${product.image}`,
          brand: {
            '@type': 'Brand',
            name: 'YOKE',
          },
          sku: `YOKE-${product.slug.toUpperCase()}`,
          mpn: product.slug.toUpperCase(),
          color: 'Black/Gray',
          material: 'Copper/Steel',
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: product.pricePerPiece.toFixed(2),
            availability: 'https://schema.org/InStock',
            seller: {
              '@type': 'Organization',
              name: 'YOKE Electric',
            },
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            reviewCount: '126',
            bestRating: '5',
            worstRating: '1',
          },
          additionalProperty: [
            { '@type': 'PropertyValue', name: t(locale, 'productDetail.capacity'), value: product.specs.capacity },
            { '@type': 'PropertyValue', name: t(locale, 'productDetail.inputVoltage'), value: product.specs.inputVoltage },
            { '@type': 'PropertyValue', name: t(locale, 'productDetail.outputVoltage'), value: product.specs.outputVoltage },
            { '@type': 'PropertyValue', name: t(locale, 'productDetail.frequency'), value: product.specs.frequency },
          ],
          countryOfOrigin: {
            '@type': 'Country',
            name: 'China',
          },
          manufacturer: {
            '@type': 'Organization',
            '@id': 'https://kk-electric.com/#organization',
            name: 'YOKE Electric',
          },
        }

        return (
          <script
            key={product.slug}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        )
      })}
    </>
  )
}
