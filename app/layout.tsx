import type { Metadata, Viewport } from 'next'
import './globals.css'
import '@fontsource/anton/latin-400.css'
import '@fontsource/caveat/latin-600.css'
import './space.css'
import './chapters.css'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource/space-mono/latin-400.css'
import { Analytics } from '@vercel/analytics/next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
const title = 'Tokiniaina Andriamanantsoa | Remote Fullstack Developer & AI Automation'
const description =
  'Hire a remote fullstack developer based in Madagascar. Explore React, Next.js, Node.js and AI automation projects by Tokiniaina Andriamanantsoa.'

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
    siteName: 'Tokiniaina — Clickman',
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
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
          if (localStorage.getItem('clickman-theme') === 'dark') document.documentElement.dataset.theme = 'dark'
        } catch {}`,
          }}
        />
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
              knowsAbout: ['React', 'Next.js', 'Node.js', 'AI automation'],
              workLocation: { '@type': 'Country', name: 'Madagascar' },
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

        <main id="main">{children}</main>
        {/* Visit counts without cookies. It only loads on Vercel. */}
        <Analytics />
      </body>
    </html>
  )
}
