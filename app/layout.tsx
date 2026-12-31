import type { ReactNode } from 'react'
import type { Metadata, Viewport } from 'next'
import { Gochi_Hand, Stack_Sans_Headline, Stack_Sans_Notch, Stack_Sans_Text } from 'next/font/google'
import { links, site } from '@/content/site'
import { Nav } from '@/components/nav/Nav'
import { Footer } from '@/components/footer/Footer'
import { Cursor } from '@/components/ui/Cursor'
import { StickyCta } from '@/components/ui/StickyCta'
import { PageWatcher } from '@/components/ui/PageLink'
import AnalyticsScripts from './analytics'
import '@/styles/tokens.css'
import '@/styles/cursor.css'
import '@/styles/globals.css'

// latin-ext holds the rupee sign.
const notch = Stack_Sans_Notch({ subsets: ['latin'], weight: '500', variable: '--f-notch', display: 'swap', adjustFontFallback: false })
const head = Stack_Sans_Headline({ subsets: ['latin', 'latin-ext'], weight: 'variable', variable: '--f-head', display: 'swap', adjustFontFallback: false })
const text = Stack_Sans_Text({ subsets: ['latin', 'latin-ext'], weight: 'variable', variable: '--f-text', display: 'swap', adjustFontFallback: false })
const hand = Gochi_Hand({ subsets: ['latin'], weight: '400', variable: '--f-hand', display: 'swap', adjustFontFallback: false, preload: false })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // The preview stays out of search results.
  robots: process.env.NEXT_PUBLIC_BASE ? { index: false, follow: false } : undefined,
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/apple-icon.png' },
}
export const viewport: Viewport = { themeColor: '#fffcf8', colorScheme: 'light' }

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.fullName,
  alternateName: [site.otherSpelling, site.name],
  jobTitle: site.jobTitle,
  url: site.url,
  knowsAbout: ['UI/UX design', 'Web design', 'Landing page design', 'App design', 'Dashboard design', 'Logo design', 'Brand identity', 'Brochure design'],
  image: `${site.url}/img/riyan-at-psycon-690.webp`,
  worksFor: { '@type': 'Organization', name: 'Lumid AI', url: 'https://lumidai.in' },
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: 'Kerala', addressCountry: 'IN' },
  sameAs: [links.linkedin, links.github, links.dribbble, links.x, links.instagram, links.contra, links.freelancer],
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${notch.variable} ${head.variable} ${text.variable} ${hand.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Nav />
        <PageWatcher />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <StickyCta />
        <Cursor />
        <AnalyticsScripts />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  )
}
