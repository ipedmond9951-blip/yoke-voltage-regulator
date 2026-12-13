import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // 之前 root 指 ".." 是为绕开 ~/Projects 下相邻项目的 lockfile 冲突。
    // 现改为 "." 让 turbopack 明确以本仓库自身为根，
    // 避免 `.next/standalone/kk-electric/...` 子路径导致 OpenNext copyTracedFiles 失败。
    root: ".",
  },
  trailingSlash: false,
  // Permanent 301 redirects for retired paths. /steel-prices was removed in commit e997a31
  // (6/8 23:20) but the 10 locale variants still 404 in GSC (GSC categorizes them as
  // "网页会自动重定向" because the locale-detection middleware first sends /steel-prices → /en/steel-prices
  // with a 307, then the 404 happens). Routing them to /products is the closest live equivalent.
  async redirects() {
    return [
      { source: '/:locale(en|zh|es|ar|fr|pt|ru|ja|de|hi)/steel-prices', destination: '/:locale/products', permanent: true },
      { source: '/steel-prices', destination: '/en/products', permanent: true },
      { source: '/:locale(en|zh|es|ar|fr|pt|ru|ja|de|hi)-sitemap.xml', destination: '/sitemap/:locale', permanent: true },
      // GSC 报告的 8 个历史畸形 404：早期 JS bug 把 "function"/XPath 拼进了链接。
      // 301 到对应语言首页，让 GSC 的 404 报告自动清零。
      { source: '/:locale(en|zh|es|ar|fr|pt|ru|ja|de|hi)/function', destination: '/:locale', permanent: true },
      { source: '/function', destination: '/en', permanent: true },
      // 无斜杠变体（GSC 实际抓到的形态，如 /enfunction）
      { source: '/:f(enfunction|zhfunction|esfunction|arfunction|frfunction|ptfunction|rufunction|jafunction|defunction|hifunction)', destination: '/en', permanent: true },
      { source: '/html/body/:path*', destination: '/en', permanent: true },
    ];
  },
  images: {
    // Cloudflare Workers 没有 Node 图片优化运行时（无 sharp），且全站图片均为
    // 预生成的静态 webp。unoptimized 让 next/image 直引原图，仍保留懒加载与宽高，
    // 体积由 Cloudflare CDN 边缘缓存承担。Vercel 回退时此项无副作用。
    unoptimized: true,
  },
};

export default nextConfig;
