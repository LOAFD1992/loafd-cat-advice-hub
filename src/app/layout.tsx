import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://happycathub.co.uk'),
  title: {
    default: "Happy Cat Hub | UK's Complete Guide to Calmer, Happier Cats",
    template: '%s | Happy Cat Hub',
  },
  description: "The UK's most comprehensive guide to understanding and helping stressed, anxious, or unsettled cats. Expert-informed advice for real cat owners.",
  keywords: ['cat stress', 'anxious cat', 'cat behaviour', 'cat calming', 'UK cat advice'],
  authors: [{ name: 'Happy Cat Hub by LOAFD' }],
  creator: 'LOAFD',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Happy Cat Hub',
  },
  robots: { index: true, follow: true },
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Happy Cat Hub',
  url: 'https://happycathub.co.uk',
  description: "UK's most comprehensive guide to calmer, happier cats",
  parentOrganization: { '@type': 'Organization', name: 'LOAFD', url: 'https://loafd.com' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
