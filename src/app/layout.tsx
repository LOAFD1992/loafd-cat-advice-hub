import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://happycathub.co.uk'),
  title: {
    default: "Happy Cat Hub | UK Cat Wellbeing Advice by LOAFD",
    template: '%s | Happy Cat Hub by LOAFD',
  },
  description: "The UK's most comprehensive guide to cat stress, anxiety, and behaviour. Expert-informed advice to help your cat feel calm, settled, and at home.",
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
  description: "The UK's most comprehensive guide to cat wellbeing",
  parentOrganization: { '@type': 'Organization', name: 'LOAFD', url: 'https://www.getloafd.com' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={inter.variable}>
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
