import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Standard search engine crawlers
        userAgent: '*',
        allow: '/',
        disallow: [
          // API endpoints return JSON, no SEO value; blocks crawl waste.
          '/api/',
          // NOTE (2026-12-07): `/_next/` used to be disallowed here. That also
          // blocked /_next/image?url=... (the image optimizer) and every JS/CSS
          // chunk Googlebot needs to render the page, which surfaced in GSC as
          // "Blocked by robots.txt". Static assets must stay crawlable.
          //
          // NOTE (2026-12-07): internal tool pages (/analytics, /product-upload)
          // used to be disallowed here. A robots-blocked page can still be
          // indexed URL-only, and GSC reports it as "Blocked by robots.txt".
          // They now rely on `noindex` from their own layout.tsx instead —
          // the correct way to keep a page out of the index.
        ],
      },
      {
        // AI/LLM crawlers - allow full access
        userAgent: 'GPTBot',
        allow: '/',
      },
      {
        userAgent: 'CCBot',
        allow: '/',
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
      },
      {
        userAgent: 'anthropic-ai',
        allow: '/',
      },

    ],
    sitemap: [
      'https://kk-electric.com/sitemap-index.xml',
      ...['en','zh','es','ar','fr','pt','ru','ja','de','hi'].map(l => `https://kk-electric.com/sitemap/${l}`),
    ],
  };
}
