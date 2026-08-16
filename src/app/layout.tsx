import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { OrganizationSchema } from '@/components/seo/JsonLd'
import { site } from '@/lib/site'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
  variable: '--font-mono-brand',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Technology Training & Enterprise Consulting`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'IT training',
    'AI and GenAI training',
    'IT consulting',
    'digital transformation',
    'cloud infrastructure services',
    'enterprise software development',
    'data and analytics consulting',
    'staff augmentation',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.legalName,
  formatDetection: { telephone: true, address: false, email: true },
  alternates: { canonical: '/' },
  /*
   * Shared social card. Every page inherits this and can override per-page via
   * its own `openGraph` / `twitter` metadata.
   *
   * INTERIM ASSET. `novel-tech-lockup.png` is 410×320 — it resolves and is
   * better than the bare text card that shipped before, but it is below the
   * 1200×630 that LinkedIn, Slack and X expect, so it will render small and
   * may be cropped. Replace with a purpose-made 1200×630 image and update the
   * width/height below. See the report for what is needed.
   */
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Technology Training & Enterprise Consulting`,
    description: site.description,
    images: [
      {
        url: '/novel-tech-lockup.png',
        width: 410,
        height: 320,
        alt: `${site.name} logo`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — Technology Training & Enterprise Consulting`,
    description: site.description,
    images: ['/novel-tech-lockup.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'technology',
}

export const viewport: Viewport = {
  themeColor: '#0A1A3C',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      // en-GB, not en-US: `lang` describes the content, and the prose is
      // consistently British (modernising, optimisation, programme,
      // organisation). The registered office is in Dover, Delaware, so this is
      // still flagged for a human decision — if the copy moves to US
      // spellings, this and the openGraph locale change with it.
      lang="en-GB"
      className={`${inter.variable} ${jetbrains.variable}`}
      // The script below adds a class to this element before React hydrates,
      // so the client's className legitimately differs from the server's.
      // This is the documented escape hatch for pre-hydration DOM mutation
      // (the same pattern theme scripts use). It suppresses the warning for
      // THIS element's own attributes only — one level deep — so real
      // mismatches anywhere in the tree are still reported.
      suppressHydrationWarning
    >
      <head>
        {/*
          Arms the scroll-reveal hidden state before first paint.

          Content is authored visible; this class is what hides it. So if
          JavaScript is disabled or fails, the class is never added and every
          section renders normally — rather than a blank page below the hero.
          Running it here (not in an effect) means no flash of visible content
          before it hides. Skipped entirely under reduced motion.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-reveal')}}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-base antialiased">
        <a
          href="#main"
          className="sr-only rounded-md focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-deep focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        {/* After <main> and <Footer> in the DOM so it comes last in the tab
            order — a floating control should not sit between the skip link and
            the page content. It is positioned, so source order costs nothing
            visually. */}
        <WhatsAppButton />
        <OrganizationSchema />
      </body>
    </html>
  )
}
