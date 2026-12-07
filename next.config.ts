import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable static export for better SEO
  output: 'export',
  
  // Configure images
  images: {
    unoptimized: true,
  },
  
  // Internationalization
  i18n: {
    locales: ['en', 'zh', 'es', 'ar', 'fr', 'pt', 'ru', 'ja', 'de', 'hi'],
    defaultLocale: 'en',
  },
  
  // Generate static pages for all routes
  generateStaticParams: true,
}

export default nextConfig