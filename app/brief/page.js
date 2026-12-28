import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Download, Mail, Phone, Linkedin, Globe } from 'lucide-react'
import PrintButton from './PrintButton'

export const metadata = {
  title: 'Recruiter brief',
  description: 'Aniruddha Vanshiv on one page: role, proof points, two AI projects, résumé and contact.',
  alternates: { canonical: '/brief' },
  openGraph: { url: '/brief' },
}

// Every line below repeats content already on the site or in the documented career facts.
const PROOFS = [
  ['₹80Cr+', 'Business impact realized across programs'],
  ['250+ bps', 'Marketplace Gross-to-Net improvement'],
  ['100+ bps', 'Customer returns experience improvement'],
  ['1,200+ ppm', 'Reduction in customer returns imperfections'],
  ['7 days → 24 hours', 'Policy deployment turnaround'],
]

const PROJECTS = [
  {
    name: 'TrustOS',
    line: 'Multi-agent Trust & Safety investigation prototype with explainable, human-governed decisions. Built independently, end to end.',
    caseHref: '/case-studies/trustos',
    demo: 'https://risk-arbiter.lovable.app/',
  },
  {
    name: 'EVA',
    line: 'AI chief of staff for event operations: detects incidents, plans recovery and briefs organizers. 2nd Runner-up, Be10X AI Generalist Hackathon (July 2026).',
    caseHref: '/case-studies/eva',
    demo: 'https://eva-chief-of-staff.lovable.app',
  },
]

export default function BriefPage() {
  const hasResume = fs.existsSync(path.join(process.cwd(), 'public', 'Aniruddha_Vanshiv_Resume.pdf'))

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-neutral-100 px-5 py-8 sm:py-12">
      <div className="no-print mx-auto max-w-4xl flex items-center justify-between gap-3 mb-6">
        <Link href="/" className="inline-flex items-center gap-2 text-[13px] text-neutral-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Full portfolio
        </Link>
        <PrintButton />
      </div>

      <article className="brief-sheet mx-auto max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-7 sm:p-10">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 border-b border-white/10 pb-6">
          <div>
            <h1 className="font-display text-[32px] sm:text-[40px] leading-[1.05] tracking-[-0.035em] text-white">Aniruddha Vanshiv</h1>
            <p className="mt-2 text-[15px] text-neutral-300">Associate Director · Operations, Trust &amp; Safety, Customer Experience and AI-enabled transformation</p>
            <p className="mt-1 text-[13px] text-neutral-500">13+ years in operations and strategy · 11 years at Flipkart, July 2015 – July 2026 · Bengaluru, India</p>
          </div>
          {hasResume && (
            <a
              href="/Aniruddha_Vanshiv_Resume.pdf"
              download
              className="no-print inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-[13px] font-medium hover:bg-neutral-200 transition w-fit"
            >
              <Download className="w-4 h-4" /> Résumé (PDF)
            </a>
          )}
        </header>

        <section className="mt-7">
          <h2 className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">Proof</h2>
          <ul className="mt-3 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PROOFS.map(([v, l]) => (
              <li key={l} className="rounded-2xl border border-white/10 p-4">
                <div className="font-display text-[20px] tracking-[-0.02em] text-white">{v}</div>
                <div className="mt-1.5 text-[12px] leading-snug text-neutral-400">{l}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7 grid sm:grid-cols-2 gap-6">
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">Scope</h2>
            <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-neutral-300">
              <li>Trust &amp; Safety design, fraud and counterfeit reduction, marketplace policy and governance</li>
              <li>Returns and post-order customer experience</li>
              <li>Gross-to-Net optimization</li>
              <li>Governed seller contact and incident management for marketplace operations, a seller-support footprint of about 200 people</li>
              <li>Directly led a team of 7; cross-functional work with Product, Engineering, Analytics, Finance and Business</li>
            </ul>
          </div>
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">Education and awards</h2>
            <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-neutral-300">
              <li>MBA, IIM Bangalore (2013 – 2015)</li>
              <li>B.Tech, Mechanical Engineering, COEP (2006 – 2010)</li>
              <li>2nd Runner-up, Be10X AI Generalist Hackathon (July 2026)</li>
              <li>Mission Impossible Award and Captain Cool Award, Flipkart</li>
            </ul>
          </div>
        </section>

        <section className="mt-7">
          <h2 className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">AI projects</h2>
          <div className="mt-3 grid sm:grid-cols-2 gap-3">
            {PROJECTS.map((p) => (
              <div key={p.name} className="rounded-2xl border border-white/10 p-5">
                <div className="text-[15px] text-white font-medium">{p.name}</div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-400">{p.line}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-[12px]">
                  <Link href={p.caseHref} className="inline-flex items-center gap-1 text-neutral-200 underline underline-offset-4 decoration-white/30">Case study <ArrowUpRight className="w-3 h-3" /></Link>
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-neutral-200 underline underline-offset-4 decoration-white/30">Live demo <ArrowUpRight className="w-3 h-3" /></a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-7 pt-6 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-neutral-300">
          <a href="mailto:aniruddha.vanshiv@gmail.com" className="inline-flex items-center gap-2 hover:text-white"><Mail className="w-3.5 h-3.5" /> aniruddha.vanshiv@gmail.com</a>
          <a href="tel:+919739299852" className="inline-flex items-center gap-2 hover:text-white"><Phone className="w-3.5 h-3.5" /> +91 9739 299 852</a>
          <a href="https://www.linkedin.com/in/aniruddhavanshiv/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Linkedin className="w-3.5 h-3.5" /> linkedin.com/in/aniruddhavanshiv</a>
          <a href="https://www.aniruddhavanshiv.com" className="inline-flex items-center gap-2 hover:text-white"><Globe className="w-3.5 h-3.5" /> aniruddhavanshiv.com</a>
        </footer>
      </article>
    </main>
  )
}
