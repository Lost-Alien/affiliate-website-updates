import type { Metadata } from 'next'
import { Geist, Geist_Mono, Source_Serif_4 } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { JsonLd } from '@/components/json-ld'
import { DealsPopup } from '@/components/conversion/deals-popup'
import { TrafficTracker } from '@/components/conversion/traffic-tracker'
import { PwaRegister } from '@/components/pwa-register'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const sourceSerif = Source_Serif_4({
  variable: '--font-source-serif',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://techselect.blog'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'TechSelect India | Premium Tech Reviews & Buying Guides',
    template: '%s',
  },
  description:
    'Expert, hands-on product reviews and buying guides tailored for Indian buyers. Discover deep-dive tests of laptops, headphones, smartphones, and consumer tech.',
  authors: [{ name: 'abs6187', url: 'https://github.com/abs6187' }],
  creator: 'TechSelect Team',
  publisher: 'TechSelect India',
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: baseUrl,
    siteName: 'TechSelect India',
    title: 'TechSelect India | Expert Product Reviews & Buying Guides',
    description: 'Honest, expert product reviews and buying guides for Indian tech buyers.',
    images: [
      {
        url: `${baseUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: 'TechSelect Logo & Brand',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@techselect_blog',
    creator: '@techselect_blog',
    title: 'TechSelect India | Expert Tech Reviews & Buying Guides',
    description: 'Hands-on product testing and honest buying guides for tech enthusiasts in India.',
    images: [`${baseUrl}/logo.png`],
  },
  robots: {
    index: true,
follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'SiTDlTHQECqLLVCNUAmuObziz4ay4R2v3qcMWXlzLSk',
    other: {
      'business-profile-verification': '9pNYSxtefVEuonzXuR4Z99mxE04M9yZswg1cDoMNcDo',
      'p:domain_verify': '2e3150904658700f1d7491dda90c49af',
      'mitgo-verification': '425557e3-f99c-4af8-a23d-8f9dca239589',
    },
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TechSelect India',
  url: baseUrl,
  logo: `${baseUrl}/icon.svg`,
  sameAs: [
    'https://t.me/TechSelectDeals',
    'https://whatsapp.com/channel/0029Vb8ptNY545ux1D4rUA2E',
    'https://whatsapp.com/channel/0029VbDdnbkG3R3e7wu0g70C',
    'https://x.com/techselect_blog',
    'https://www.youtube.com/@TechSelect_blog',
    'https://www.instagram.com/support.techselect.blog/',
    'https://www.pinterest.com/supporttechselectblog/',
    'https://github.com/Lost-Alien/affiliate-website-updates',
  ],
  description: 'Independent technology review platform providing data-driven scores and buying guides for tech products in India.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} bg-background`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3694601959788233"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <JsonLd data={organizationSchema} />
        {children}
        <DealsPopup />
        <TrafficTracker />
        <PwaRegister />
        <Analytics />
      </body>
    </html>
  )
}

