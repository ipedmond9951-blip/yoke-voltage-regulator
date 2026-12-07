import type { Metadata } from 'next'

// Internal upload tool — not public content.
// Kept out of the index with `noindex` (NOT robots.txt): a robots-blocked page
// can still be indexed URL-only and shows up in GSC as "Blocked by robots.txt".
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function ProductUploadLayout({ children }: { children: React.ReactNode }) {
  return children
}
