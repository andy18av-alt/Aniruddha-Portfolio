import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-500">404</p>
      <h1 className="text-3xl font-semibold tracking-tight text-white">This page could not be found.</h1>
      <Link
        href="/"
        className="inline-flex items-center h-10 px-5 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors"
      >
        Back to portfolio
      </Link>
    </main>
  )
}
