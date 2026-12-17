import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Cormorant_Garamond, DM_Sans, Space_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Navbar from '@/components/ui/Navbar'

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '600'], variable: '--f-display', display: 'swap' })
const sans = DM_Sans({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--f-body', display: 'swap' })
const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--f-mono', display: 'swap' })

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
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="IM3hp7KhQmSwhe6ljw1dtWqJ1aCx6LCM_ejsbUA3f7U" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Tokiniaina Andriamanantsoa',
              url: siteUrl,
              jobTitle: 'Fullstack Developer',
              sameAs: ['https://github.com/Toky-Andry'],
              email: 'mailto:itclickmantoky@gmail.com',
            }),
          }}
        />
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
