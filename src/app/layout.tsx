import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'YOKE AVR - Automatic Voltage Regulators',
  description: 'Professional Automatic Voltage Regulator manufacturer providing reliable power conditioning solutions worldwide.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}