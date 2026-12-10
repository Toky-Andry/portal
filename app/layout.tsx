import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import Navbar from '@/components/ui/Navbar'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
const title = 'Tokiniaina Andriamanantsoa — Fullstack Developer'
const description =
  'Portfolio de Tokiniaina Andriamanantsoa, développeur Fullstack et automatisation IA. Applications web, interfaces et systèmes.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'Fullstack developer',
    'Développeur Fullstack',
    'AI automation',
    'Automatisation IA',
    'Next.js',
    'React',
    'Node.js',
    'Portfolio',
    'Madagascar',
  ],
  authors: [{ name: 'Tokiniaina Andriamanantsoa', url: 'https://github.com/Toky-Andry' }],
  creator: 'Tokiniaina Andriamanantsoa',
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Tokiniaina — Developer\'s Room',
    title,
    description,
    url: '/',
    locale: 'fr_FR',
    alternateLocale: ['en_US'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export const viewport: Viewport = {
  themeColor: '#080810',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          {children}
        </main>
        {/* Visit counts without cookies. It only loads on Vercel. */}
        <Analytics />
      </body>
    </html>
  )
}
