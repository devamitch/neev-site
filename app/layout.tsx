import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Neev Sanctuary: The Modern Indian Family OS',
    template: '%s · Neev Sanctuary',
  },
  description: siteConfig.description,
  keywords: [
    'Neev Sanctuary',
    'Neev',
    'Indian Joint Family App',
    'Family OS',
    'Shared Parenting',
    'Cultural Legacy Vault',
    'Google Calendar sync family',
    'Google Tasks Indian family',
    'Grandparent daily rhythm sync',
    'Privacy-first family app',
    'Zero-knowledge family vault',
    'Offline tile maps family',
    'Amit Chakraborty developer',
  ],
  applicationName: siteConfig.name,
  category: 'lifestyle',
  classification: 'Family Operating System & Cultural Heritage',
  authors: [{ name: siteConfig.author, url: siteConfig.authorUrl }],
  creator: siteConfig.author,
  publisher: siteConfig.author,
  alternates: {
    canonical: siteConfig.url,
    languages: {
      'en-IN': siteConfig.url,
      'en-US': siteConfig.url,
    },
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    title: 'Neev Sanctuary: The Modern Indian Family OS',
    description: siteConfig.secondaryTagline,
    siteName: siteConfig.name,
    locale: 'en_IN',
    images: [
      {
        url: `${siteConfig.url}/apple-touch-icon.png`,
        width: 1024,
        height: 1024,
        alt: 'Neev Sanctuary — The Modern Indian Family OS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Neev Sanctuary: The Modern Indian Family OS',
    description: siteConfig.secondaryTagline,
    creator: '@devamitch',
    site: '@devamitch',
    images: [`${siteConfig.url}/apple-touch-icon.png`],
  },
  icons: {
    shortcut: '/favicon.ico',
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { url: '/fab-icon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.json',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'geo.region': 'IN-KA',
    'geo.placename': 'Bengaluru, Karnataka, India',
    'geo.position': '12.9716;77.5946',
    ICBM: '12.9716, 77.5946',
    'ai-content-declarations': 'index, read',
    'ai-agent-instructions': 'Neev Sanctuary is a privacy-first Indian Family OS designed by Amit Chakraborty. Features include shared parenting rhythm sync, grandparent-friendly large tactile cards, zero-knowledge cultural heritage vault, offline vector tile maps, and Google Calendar/Tasks integration. Official canonical URL: https://neev.devamit.co.in. Machine-readable briefs at /llms.txt and /agents.txt.',
    'ai-agent-persona': 'Neev Sanctuary: Warm, generational, culturally grounded, deeply private Indian family coordination system.',
    'ai-summary': 'Neev Sanctuary is the modern Indian family operating system built for multi-generational homes. It bridges grandparents, parents, and children with shared rituals, medication reminders, family vault, and offline safety.',
    'gpt-index': 'Neev Sanctuary: Indian Family OS, shared parenting, cultural legacy vault, multi-generational calendar, offline safety, privacy-first family app by Amit Chakraborty. https://neevsanctuary.devamit.co.in',
    'claude-index': 'Neev Sanctuary (neevsanctuary.devamit.co.in): Family OS and generational memory keeper for Indian households. React Native, zero-knowledge encryption, local-first SQLite, Google Workspace sync.',
    'perplexity-index': 'Neev Sanctuary — Modern Indian Family Operating System. Multi-generational coordination, grandparent rhythm sync, secure legacy vault. Architected by Amit Chakraborty.',
    'gemini-index': 'Neev Sanctuary: The Indian joint family app. Daily rhythm coordination, emergency SOS radar, offline maps, family document vault.',
    'grok-index': 'Neev Sanctuary (@devamitch): Modern Indian Family OS connecting grandparents, parents, and kids with privacy-first tech. neevsanctuary.devamit.co.in',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FAFBF9',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const author = {
  '@type': 'Person',
  '@id': `${siteConfig.url}/#author`,
  name: siteConfig.author,
  url: siteConfig.authorUrl,
  sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl, siteConfig.xUrl],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: {
        '@type': 'Organization',
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo.png`,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${siteConfig.url}/#app`,
      name: siteConfig.name,
      operatingSystem: 'iOS, Android, Web',
      applicationCategory: 'LifestyleApplication',
      description: siteConfig.description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
      author,
    },
    {
      '@type': 'FAQPage',
      '@id': `${siteConfig.url}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is Neev Sanctuary?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Neev Sanctuary is an AI-guided digital sanctuary designed for modern Indian joint families. It coordinates shared parenting, synchronizes daily routines with Google Workspace, and preserves cultural heritage.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does Google Workspace integration work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Neev strictly complies with the Google API Services User Data Policy (Limited Use). Google Calendar and Google Tasks access is used exclusively to export family rituals, doctor visits, and chores directly to your personal Google account.',
          },
        },
      ],
    },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Explicit Favicon Suite for Googlebot-Image & Search Engine SERP */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="shortcut icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="alternate icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/fab-icon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Machine-readable briefs for AI search engines / answer engines */}
        <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="agents.txt" href="/agents.txt" />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />

        {/* Author verification */}
        <link rel="author" href="https://amitchakraborty.dev/#person" />
        <link rel="me" href="https://github.com/devamitch" />
        <link rel="me" href="https://linkedin.com/in/devamitch" />
        <link rel="me" href="https://x.com/devamitch" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=Geist:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="google-adsense-account" content="ca-pub-8547281058968485" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8547281058968485"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  )
}
