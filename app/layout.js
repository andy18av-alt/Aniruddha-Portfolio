import { Inter, Instrument_Serif } from 'next/font/google'
import { Analytics } from "@vercel/analytics/next"
import WhatsAppButton from '@/components/WhatsAppButton'
import MotionProvider from '@/components/MotionProvider'
import './globals.css'

// Self-hosted at build time by next/font: no request to Google Fonts, no layout shift.
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-instrument-serif',
})

const title = 'Aniruddha Vanshiv — Operations, Trust & Safety, AI-Enabled Business Leadership'
const description = '13+ years in operations and strategy, including 11 years at Flipkart, across E-commerce, Trust & Safety, Customer Experience, Marketplace Operations, Reverse Logistics, and AI-enabled transformation.'
const url = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.aniruddhavanshiv.com'

export const metadata = {
  metadataBase: new URL(url),
  title: {
    default: title,
    template: '%s · Aniruddha Vanshiv',
  },
  description,
  keywords: [
    'Aniruddha Vanshiv',
    'Associate Director',
    'Operations Leadership',
    'Trust & Safety',
    'Customer Experience',
    'Marketplace Operations',
    'Reverse Logistics',
    'AI-enabled Operations',
    'Flipkart',
    'E-commerce Leader',
    'Bengaluru',
  ],
  authors: [{ name: 'Aniruddha Vanshiv' }],
  creator: 'Aniruddha Vanshiv',
  publisher: 'Aniruddha Vanshiv',
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: 'Aniruddha Vanshiv',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'portfolio',
}

export const viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }) {
  // JSON-LD person schema for SEO
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Aniruddha Vanshiv',
    jobTitle: 'Operations, Trust & Safety and AI-Enabled Business Leader',
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Management Bangalore' },
      { '@type': 'CollegeOrUniversity', name: 'COEP Technological University' },
    ],
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
    email: 'aniruddha.vanshiv@gmail.com',
    telephone: '+91-9739299852',
    url,
    sameAs: ['https://www.linkedin.com/in/aniruddhavanshiv/'],
    knowsAbout: [
      'Operations', 'Trust & Safety', 'Customer Experience', 'Marketplace Operations',
      'Reverse Logistics', 'Fraud Prevention', 'AI-enabled Operations', 'Program Management',
    ],
  }

  return (
    <html lang="en" className={`dark ${inter.variable} ${instrumentSerif.variable}`}>
      <body className="antialiased bg-[#0a0a0a] text-neutral-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <MotionProvider>{children}</MotionProvider>
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
