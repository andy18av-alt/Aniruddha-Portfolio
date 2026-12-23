import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Download, Mail, Play } from 'lucide-react'
import { APPLICATIONS, APPLICATION_MAP } from '@/lib/applications'
import { SOURCE_MAP } from '@/lib/sources'
import TrackView from './TrackView'

// Unlisted, per-application page. Only slugs listed in lib/applications.js exist.
export const dynamicParams = false

export function generateStaticParams() {
  return APPLICATIONS.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const app = APPLICATION_MAP[slug]
  if (!app) return {}
  return {
    title: `For ${app.company}: ${app.role}`,
    description: `How Aniruddha Vanshiv's record maps to the ${app.role} role.`,
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
    alternates: { canonical: null },
  }
}

const MATCH_STYLE = {
  Direct: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  Transferable: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  'Not documented': 'border-white/15 bg-white/[0.04] text-neutral-400',
}

const formatDate = (iso) => {
  const [y, m, d] = String(iso).split('-').map(Number)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return y && m && d ? `${d} ${months[m - 1]} ${y}` : ''
}

export default async function TailoredPage({ params }) {
  const { slug } = await params
  const app = APPLICATION_MAP[slug]
  if (!app) notFound()
  const hasResume = fs.existsSync(path.join(process.cwd(), 'public', 'Aniruddha_Vanshiv_Resume.pdf'))
  const counts = app.needs.reduce((acc, n) => ({ ...acc, [n.match]: (acc[n.match] || 0) + 1 }), {})

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-neutral-100">
      <TrackView slug={app.slug} />
      {app.example && (
        <div className="border-b border-amber-400/20 bg-amber-400/[0.06] px-6 py-2.5 text-center text-[12px] text-amber-200">
          Example page. It shows the format and has not been sent to any company.
        </div>
      )}
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
        <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-neutral-500">
          <span>Prepared for {app.company}</span>
          {app.prepared && <span className="tabular-nums normal-case tracking-normal">{formatDate(app.prepared)}</span>}
        </div>

        <h1 className="mt-6 font-display text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05] text-white">
          Aniruddha Vanshiv <span className="serif italic font-normal text-neutral-400">for</span> {app.role}
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-neutral-400">
          The {app.needs.length} things this role asks for most, each next to the proof on my site. Where my record only partly covers something, it says so.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {['Direct', 'Transferable', 'Not documented'].filter((m) => counts[m]).map((m) => (
            <span key={m} className={`inline-flex items-center gap-1.5 rounded-full border px-3 h-7 text-[11.5px] ${MATCH_STYLE[m]}`}>
              <span className="font-medium tabular-nums">{counts[m]}</span> {m}
            </span>
          ))}
        </div>

        <ol className="mt-12 space-y-4">
          {app.needs.map((n, i) => (
            <li key={n.need} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-[11px] tabular-nums text-neutral-600">{String(i + 1).padStart(2, '0')}</span>
                  <div className="text-[16px] font-medium leading-snug text-white">{n.need}</div>
                </div>
                <span className={`shrink-0 inline-flex items-center rounded-full border px-2.5 h-6 text-[10.5px] ${MATCH_STYLE[n.match]}`}>{n.match}</span>
              </div>
              {n.note && <p className="mt-3 pl-7 text-[14px] leading-relaxed text-neutral-300">{n.note}</p>}
              <div className="mt-4 pl-7 grid gap-2">
                {(n.sources || []).map((id) => SOURCE_MAP[id]).filter(Boolean).map((s) => (
                  <a key={s.id} href={s.href} className="group block rounded-xl border border-white/8 bg-black/30 p-3.5 hover:border-white/20 transition">
                    <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                      <span>{s.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-white transition" />
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-neutral-400 line-clamp-3">{s.text}</p>
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <div className="text-[13px] text-white font-medium">See it working</div>
          <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-400">Run a live Trust &amp; Safety investigation with the TrustOS agents, or take the résumé.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/#case-room" className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white text-black text-[13px] font-medium hover:bg-neutral-200 transition">
              <Play className="w-4 h-4" /> Try the TrustOS case room
            </Link>
            {hasResume && (
              <a href="/Aniruddha_Vanshiv_Resume.pdf" download className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/15 text-[13px] text-neutral-100 hover:border-white/35 transition">
                <Download className="w-4 h-4" /> Download résumé
              </a>
            )}
            <a href="mailto:aniruddha.vanshiv@gmail.com" className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/15 text-[13px] text-neutral-100 hover:border-white/35 transition">
              <Mail className="w-4 h-4" /> aniruddha.vanshiv@gmail.com
            </a>
          </div>
        </div>

        <p className="mt-10 text-[11.5px] leading-relaxed text-neutral-600">
          Every line of proof is quoted from <Link href="/" className="underline underline-offset-4 decoration-white/20 hover:text-neutral-300">aniruddhavanshiv.com</Link>. &ldquo;Not documented&rdquo; means the site doesn&apos;t show it.
        </p>
      </div>
    </main>
  )
}
