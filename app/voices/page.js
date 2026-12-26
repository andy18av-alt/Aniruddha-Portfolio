import Link from 'next/link'
import GoToVoices from './GoToVoices'

// A real page (not a redirect) so link previews such as LinkedIn keep this
// address: its own canonical and share URL point to /voices, not the home page.
// Visitors are sent straight on to the Voices section of the home page.
const title = 'Voices · 2nd Runner-up, Be10X AI Generalist Hackathon'
const description =
  'Awards, recommendations and a 1-minute interview clip about the Be10X AI Generalist Hackathon win.'

export const metadata = {
  title: { absolute: `${title} · Aniruddha Vanshiv` },
  description,
  alternates: { canonical: '/voices' },
  openGraph: {
    title,
    description,
    url: '/voices',
    siteName: 'Aniruddha Vanshiv',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  robots: { index: false, follow: true },
}

export default function VoicesPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <GoToVoices />
      <Link href="/#voices" className="text-white/70 underline underline-offset-4">
        Opening the Voices section…
      </Link>
    </main>
  )
}
